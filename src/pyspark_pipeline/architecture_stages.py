"""Spark architecture stages for SentinelGraph:
1. Storage Layer verification (HDFS with explicit local-filesystem fallback).
2. Explicit Dependency Graph Construction (graph_nodes & graph_edges).
3. Distinct Vulnerability Matching (OSV) & Suspicious-Package Detection (heuristic triage).
4. Flagged-Seed Blast-Radius Analysis (3-hop reverse-dependency BFS from flagged packages only).
5. Separate Structural Risk Branch + Blast-Radius Branch -> Final Risk Scoring & Prioritization.
"""

from __future__ import annotations

import csv
import json
from pathlib import Path
from typing import Any, Dict, Tuple

from src.pyspark_pipeline.graph_analytics import compute_in_degree, compute_pagerank
from src.pyspark_pipeline.session import _ensure_pyspark_imported
from src.security.suspicious_package_detector import (
    CLASSIFICATION_FLAGGED,
    SuspiciousPackageDetector,
)
from src.storage.storage_backend import (
    HDFSStorageBackend,
    LocalStorageBackend,
    StorageConfig,
    StorageError,
    get_storage_backend,
)

_ensure_pyspark_imported()
from pyspark.sql import DataFrame, SparkSession
from pyspark.sql import functions as F


def verify_storage_layer(spark: SparkSession, out_dir: Path) -> Dict[str, Any]:
    """Verify configured storage backend (HDFS if configured & reachable, else local fallback)."""
    cfg = StorageConfig.from_env_and_dict()
    requested_backend = cfg.backend
    hdfs_configured = bool(cfg.hdfs_uri)
    hdfs_live_verified = False
    fallback_used = False
    fallback_reason = None

    probe_df = spark.createDataFrame(
        [("sentinelgraph_storage_probe", 1)],
        schema=["probe_key", "probe_value"],
    )

    if requested_backend == "hdfs" and hdfs_configured:
        try:
            hdfs_backend = get_storage_backend(cfg)
            assert isinstance(hdfs_backend, HDFSStorageBackend)
            hdfs_backend.mkdirs(spark, "probes")
            probe_rel = "probes/storage_roundtrip.parquet"
            hdfs_backend.write_dataframe(probe_df, probe_rel, fmt="parquet", mode="overwrite")
            read_back_df = hdfs_backend.read_dataframe(spark, probe_rel, fmt="parquet")
            read_back = read_back_df.count()
            hdfs_live_verified = read_back == 1
            return {
                "requested_backend": requested_backend,
                "active_backend": "hdfs",
                "hdfs_configured": True,
                "hdfs_uri": cfg.hdfs_uri,
                "hdfs_base_path": cfg.hdfs_base_path,
                "hdfs_live_verified": hdfs_live_verified,
                "hdfs_probe_uri": hdfs_backend.resolve_uri(probe_rel),
                "fallback_used": False,
                "fallback_reason": None,
                "roundtrip_rows": int(read_back),
            }
        except (StorageError, Exception) as exc:
            fallback_used = True
            fallback_reason = f"HDFS backend unavailable ({exc}); using LocalStorageBackend fallback."
    else:
        fallback_used = requested_backend == "hdfs"
        fallback_reason = (
            "No HDFS NameNode URI/daemon configured in current environment; using LocalStorageBackend."
        )

    local_backend = LocalStorageBackend(out_dir / "storage_probe")
    probe_rel = "storage_roundtrip.parquet"
    written_uri = local_backend.write_dataframe(probe_df, probe_rel, fmt="parquet", mode="overwrite")
    read_back = local_backend.read_dataframe(spark, probe_rel, fmt="parquet").count()
    return {
        "requested_backend": requested_backend,
        "active_backend": "local",
        "hdfs_configured": hdfs_configured,
        "hdfs_uri": cfg.hdfs_uri or None,
        "hdfs_live_verified": False,
        "fallback_used": fallback_used,
        "fallback_reason": fallback_reason,
        "local_probe_uri": written_uri,
        "roundtrip_rows": int(read_back),
    }


def build_explicit_dependency_graph(
    spark: SparkSession,
    packages_clean_df: DataFrame,
    dependencies_raw_df: DataFrame,
) -> Tuple[DataFrame, DataFrame, Dict[str, Any]]:
    """Construct explicit package nodes and directed dependency edges in Spark."""
    packages_clean_df.createOrReplaceTempView("packages_clean")
    dependencies_raw_df.createOrReplaceTempView("dependencies_raw")

    graph_nodes_df = (
        spark.sql("""
            SELECT
                package_name AS node_id,
                package_name,
                latest_version,
                direct_dependencies_count,
                dev_dependencies_count,
                peer_dependencies_count,
                optional_dependencies_count,
                is_scoped,
                name_length,
                has_hyphen
            FROM packages_clean
        """)
        .repartition(4)
        .cache()
    )
    graph_nodes_df.createOrReplaceTempView("graph_nodes")

    graph_edges_df = (
        spark.sql("""
            SELECT DISTINCT
                TRIM(d.source_package) AS source_package,
                TRIM(d.dependency_name) AS dependency_name,
                TRIM(d.dependency_type) AS dependency_type,
                'source_depends_on_target' AS edge_semantics
            FROM dependencies_raw d
            INNER JOIN graph_nodes s ON TRIM(d.source_package) = s.package_name
            INNER JOIN graph_nodes t ON TRIM(d.dependency_name) = t.package_name
            WHERE d.dependency_type = 'dependencies'
              AND TRIM(d.source_package) != TRIM(d.dependency_name)
        """)
        .repartition(4)
        .cache()
    )
    graph_edges_df.createOrReplaceTempView("graph_edges")

    node_count = graph_nodes_df.count()
    edge_count = graph_edges_df.count()
    edge_stats = spark.sql("""
        SELECT
            COUNT(DISTINCT source_package) AS unique_source_nodes,
            COUNT(DISTINCT dependency_name) AS unique_target_nodes
        FROM graph_edges
    """).collect()[0].asDict()

    return graph_nodes_df, graph_edges_df, {
        "node_count": int(node_count),
        "runtime_edge_count": int(edge_count),
        "unique_source_nodes": int(edge_stats["unique_source_nodes"]),
        "unique_target_nodes": int(edge_stats["unique_target_nodes"]),
        "edge_semantics": "source_package -> dependency_name (runtime dependencies, self-loops removed)",
    }


def run_vulnerability_matching_and_suspicious_detection(
    spark: SparkSession,
    vulnerabilities_raw_df: DataFrame,
    graph_nodes_df: DataFrame,
) -> Tuple[DataFrame, DataFrame, DataFrame, Dict[str, Any]]:
    """Run distinct OSV vulnerability matching and evidence-based suspicious-package detection.

    Packages with NO_KNOWN_MATCH and NO_HEURISTIC_FLAGS are never marked suspicious or flagged.
    """
    vulnerabilities_raw_df.createOrReplaceTempView("vulnerabilities_raw")
    graph_nodes_df.createOrReplaceTempView("graph_nodes")

    vuln_matches_df = (
        spark.sql("""
            SELECT
                n.package_name,
                COALESCE(v.status, 'NO_KNOWN_MATCH') AS vulnerability_status,
                COALESCE(v.matched_advisories_count, 0) AS matched_advisories_count,
                COALESCE(v.matched_advisory_ids, '') AS matched_advisory_ids,
                CASE
                    WHEN v.status = 'MATCHED_VULNERABILITY' AND COALESCE(v.matched_advisories_count, 0) > 0
                    THEN 1 ELSE 0
                END AS is_vuln_matched
            FROM graph_nodes n
            LEFT JOIN vulnerabilities_raw v ON n.package_name = TRIM(v.package_name)
        """)
        .cache()
    )
    vuln_matches_df.createOrReplaceTempView("vulnerability_matches")

    detector = SuspiciousPackageDetector()
    scan_report = detector.scan_canonical_corpus()
    suspicious_rows = [
        (
            rec["package_name"],
            rec["classification"],
            float(rec["heuristic_indicator_score"]),
            int(rec["indicator_count"]),
            1 if rec["classification"] == CLASSIFICATION_FLAGGED else 0,
            "; ".join(ind["indicator"] for ind in rec["indicators"]),
        )
        for rec in scan_report["records"]
    ]
    suspicious_flags_df = (
        spark.createDataFrame(
            suspicious_rows,
            schema=[
                "package_name",
                "heuristic_classification",
                "heuristic_indicator_score",
                "indicator_count",
                "is_heuristic_flagged",
                "matched_indicators",
            ],
        )
        .cache()
    )
    suspicious_flags_df.createOrReplaceTempView("suspicious_package_flags")

    flagged_packages_df = (
        spark.sql("""
            SELECT
                v.package_name,
                v.vulnerability_status,
                v.matched_advisories_count,
                v.is_vuln_matched,
                COALESCE(s.heuristic_classification, 'NO_HEURISTIC_FLAGS') AS heuristic_classification,
                COALESCE(s.heuristic_indicator_score, 0.0) AS heuristic_indicator_score,
                COALESCE(s.is_heuristic_flagged, 0) AS is_heuristic_flagged,
                COALESCE(s.matched_indicators, '') AS matched_indicators,
                CASE
                    WHEN v.is_vuln_matched = 1 AND COALESCE(s.is_heuristic_flagged, 0) = 1 THEN 'BOTH'
                    WHEN v.is_vuln_matched = 1 THEN 'VULNERABILITY_MATCH'
                    WHEN COALESCE(s.is_heuristic_flagged, 0) = 1 THEN 'SUSPICIOUS_HEURISTIC'
                    ELSE 'NONE'
                END AS flag_source
            FROM vulnerability_matches v
            LEFT JOIN suspicious_package_flags s ON v.package_name = s.package_name
            WHERE v.is_vuln_matched = 1 OR COALESCE(s.is_heuristic_flagged, 0) = 1
        """)
        .cache()
    )
    flagged_packages_df.createOrReplaceTempView("flagged_packages")

    osv_counts = {
        r["vulnerability_status"]: int(r["cnt"])
        for r in spark.sql(
            "SELECT vulnerability_status, COUNT(*) AS cnt FROM vulnerability_matches GROUP BY vulnerability_status"
        ).collect()
    }
    flag_counts = {
        r["flag_source"]: int(r["cnt"])
        for r in spark.sql(
            "SELECT flag_source, COUNT(*) AS cnt FROM flagged_packages GROUP BY flag_source"
        ).collect()
    }
    total_flagged = flagged_packages_df.count()
    suspicious_count = suspicious_flags_df.filter(F.col("is_heuristic_flagged") == 1).count()

    return vuln_matches_df, suspicious_flags_df, flagged_packages_df, {
        "osv_status_counts": osv_counts,
        "suspicious_heuristic_flagged_count": int(suspicious_count),
        "total_flagged_packages": int(total_flagged),
        "flag_source_breakdown": flag_counts,
        "no_osv_match_auto_suspicious": False,
    }


def compute_flagged_blast_radius(
    spark: SparkSession,
    flagged_packages_df: DataFrame,
    graph_edges_df: DataFrame,
    max_hops: int = 3,
) -> Tuple[DataFrame, DataFrame, Dict[str, Any]]:
    """Compute bounded reverse-dependency blast radius starting strictly from flagged packages.

    Reverse edge: if source_package depends on dependency_name, then compromise/risk in
    dependency_name cascades to source_package (seed = dependency_name -> affected = source_package).
    """
    rev_edges = graph_edges_df.select(
        F.col("dependency_name").alias("parent"),
        F.col("source_package").alias("affected_node"),
    ).distinct().cache()

    # Seed frontier: (seed_package, affected_node, hop)
    seeds = flagged_packages_df.select(
        F.col("package_name").alias("seed_package"),
        F.col("flag_source"),
    )

    visited = (
        seeds.join(rev_edges, seeds.seed_package == rev_edges.parent, "inner")
        .select(
            F.col("seed_package"),
            F.col("affected_node"),
            F.lit(1).alias("hop"),
        )
        .filter(F.col("seed_package") != F.col("affected_node"))
        .distinct()
        .cache()
    )

    frontier = visited.select("seed_package", F.col("affected_node").alias("current_node"))
    for hop in range(2, max_hops + 1):
        next_hop = (
            frontier.join(rev_edges, frontier.current_node == rev_edges.parent, "inner")
            .select(
                F.col("seed_package"),
                F.col("affected_node"),
                F.lit(hop).alias("hop"),
            )
            .filter(F.col("seed_package") != F.col("affected_node"))
            .distinct()
        )
        new_nodes = next_hop.join(
            visited.select("seed_package", "affected_node"),
            on=["seed_package", "affected_node"],
            how="left_anti",
        )
        if new_nodes.limit(1).count() == 0:
            break
        visited = visited.unionByName(new_nodes).localCheckpoint(eager=True)
        frontier = new_nodes.select("seed_package", F.col("affected_node").alias("current_node"))

    blast_per_seed_df = (
        seeds.join(
            visited.withColumnRenamed("seed_package", "v_seed_package"),
            seeds.seed_package == F.col("v_seed_package"),
            "left",
        )
        .groupBy(F.col("seed_package"), F.col("flag_source"))
        .agg(
            F.sum(F.when(F.col("hop") == 1, 1).otherwise(0)).alias("blast_radius_1hop"),
            F.count("affected_node").alias("blast_radius_3hop"),
        )
        .withColumnRenamed("seed_package", "package_name")
        .localCheckpoint(eager=True)
        .cache()
    )
    blast_per_seed_df.createOrReplaceTempView("blast_radius_per_flagged_seed")

    blast_node_impact_df = (
        visited.groupBy(F.col("affected_node").alias("package_name"))
        .agg(
            F.countDistinct("seed_package").alias("upstream_flagged_seeds_count"),
            F.min("hop").alias("min_hop_from_flagged_seed"),
        )
        .localCheckpoint(eager=True)
        .cache()
    )
    blast_node_impact_df.createOrReplaceTempView("blast_radius_node_impact")

    seed_count = blast_per_seed_df.count()
    impacted_nodes_count = blast_node_impact_df.count()
    max_blast = blast_per_seed_df.agg(F.max("blast_radius_3hop")).collect()[0][0] or 0

    return blast_per_seed_df, blast_node_impact_df, {
        "flagged_seed_count": int(seed_count),
        "total_downstream_impacted_nodes": int(impacted_nodes_count),
        "max_3hop_blast_radius_from_flagged": int(max_blast),
        "max_hops": max_hops,
        "starts_from_flagged_only": True,
    }


def compute_structural_risk_and_prioritize(
    spark: SparkSession,
    graph_nodes_df: DataFrame,
    graph_edges_df: DataFrame,
    vuln_matches_df: DataFrame,
    suspicious_flags_df: DataFrame,
    blast_per_seed_df: DataFrame,
    blast_node_impact_df: DataFrame,
    prioritization_scores_df: DataFrame,
    out_dir: Path,
) -> Tuple[DataFrame, DataFrame, Dict[str, Any]]:
    """Run Structural Risk branch separately, combine with Blast-Radius branch, and prioritize."""
    in_deg_df = compute_in_degree(graph_nodes_df, graph_edges_df, runtime_only=False, include_rank=False)
    pr_df, pr_meta = compute_pagerank(graph_nodes_df, graph_edges_df, max_iter=15, runtime_only=False, include_rank=False)

    max_vals = (
        in_deg_df.join(pr_df, "package_name")
        .agg(
            F.max("in_degree").alias("max_in_deg"),
            F.max("pagerank").alias("max_pr"),
        )
        .collect()[0]
    )
    max_in_deg = float(max_vals["max_in_deg"] or 1.0)
    max_pr = float(max_vals["max_pr"] or 1.0)

    structural_risk_df = (
        in_deg_df.join(pr_df, "package_name")
        .withColumn(
            "structural_risk_score",
            F.round(
                50.0 * (F.col("in_degree") / F.lit(max_in_deg))
                + 50.0 * (F.col("pagerank") / F.lit(max_pr)),
                4,
            ),
        )
        .localCheckpoint(eager=True)
        .cache()
    )
    structural_risk_df.createOrReplaceTempView("structural_risk_branch")

    vuln_matches_df.createOrReplaceTempView("vulnerability_matches")
    suspicious_flags_df.createOrReplaceTempView("suspicious_package_flags")
    blast_per_seed_df.createOrReplaceTempView("blast_radius_per_flagged_seed")
    blast_node_impact_df.createOrReplaceTempView("blast_radius_node_impact")
    prioritization_scores_df.createOrReplaceTempView("prioritization_scores")

    final_prioritization_df = (
        spark.sql("""
            SELECT
                s.package_name,
                v.vulnerability_status,
                v.is_vuln_matched,
                v.matched_advisories_count,
                h.heuristic_classification,
                h.is_heuristic_flagged,
                h.heuristic_indicator_score,
                s.in_degree,
                ROUND(s.pagerank, 6) AS pagerank,
                s.structural_risk_score,
                COALESCE(bs.blast_radius_3hop, 0) AS seed_blast_radius_3hop,
                COALESCE(bi.upstream_flagged_seeds_count, 0) AS upstream_flagged_seeds_count,
                ROUND(
                    0.40 * (CASE WHEN v.is_vuln_matched = 1 THEN 100.0 ELSE 0.0 END)
                    + 0.25 * h.heuristic_indicator_score
                    + 0.20 * s.structural_risk_score
                    + 0.15 * LEAST(100.0, COALESCE(bs.blast_radius_3hop, 0) * 10.0),
                    4
                ) AS integrated_risk_score,
                ROUND(COALESCE(p.m7_combined_additive_score, 0.0) * 100.0, 4) AS m7_reference_score_100
            FROM structural_risk_branch s
            INNER JOIN vulnerability_matches v ON s.package_name = v.package_name
            INNER JOIN suspicious_package_flags h ON s.package_name = h.package_name
            LEFT JOIN blast_radius_per_flagged_seed bs ON s.package_name = bs.package_name
            LEFT JOIN blast_radius_node_impact bi ON s.package_name = bi.package_name
            LEFT JOIN prioritization_scores p ON s.package_name = p.package_name
            ORDER BY integrated_risk_score DESC, s.structural_risk_score DESC, s.package_name ASC
        """)
        .cache()
    )
    final_prioritization_df.createOrReplaceTempView("final_risk_prioritization")

    top_20 = [r.asDict() for r in final_prioritization_df.limit(20).collect()]
    flagged_rows = [
        r.asDict()
        for r in spark.sql("SELECT * FROM flagged_packages ORDER BY heuristic_indicator_score DESC, package_name ASC").collect()
    ]
    blast_rows = [
        r.asDict()
        for r in spark.sql("SELECT * FROM blast_radius_per_flagged_seed ORDER BY blast_radius_3hop DESC, package_name ASC").collect()
    ]

    out_dir.mkdir(parents=True, exist_ok=True)
    flagged_csv = out_dir / "flagged_packages.csv"
    if flagged_rows:
        with flagged_csv.open("w", newline="", encoding="utf-8") as fh:
            w = csv.DictWriter(fh, fieldnames=list(flagged_rows[0].keys()))
            w.writeheader()
            w.writerows(flagged_rows)

    blast_csv = out_dir / "blast_radius_from_flagged.csv"
    if blast_rows:
        with blast_csv.open("w", newline="", encoding="utf-8") as fh:
            w = csv.DictWriter(fh, fieldnames=list(blast_rows[0].keys()))
            w.writeheader()
            w.writerows(blast_rows)

    final_rows = [r.asDict() for r in final_prioritization_df.collect()]
    prio_csv = out_dir / "final_risk_prioritization.csv"
    if final_rows:
        with prio_csv.open("w", newline="", encoding="utf-8") as fh:
            w = csv.DictWriter(fh, fieldnames=list(final_rows[0].keys()))
            w.writeheader()
            w.writerows(final_rows)

    risk_json = out_dir / "risk_analysis_results.json"
    risk_payload = {
        "pagerank_meta": pr_meta,
        "structural_branch_rows": int(structural_risk_df.count()),
        "prioritized_rows": len(final_rows),
        "top_10_integrated_priority": top_20[:10],
        "ml_branch_coupled_to_risk_ranking": False,
        "exported_files": {
            "flagged_packages_csv": str(flagged_csv),
            "blast_radius_from_flagged_csv": str(blast_csv),
            "final_risk_prioritization_csv": str(prio_csv),
        },
    }
    risk_json.write_text(json.dumps(risk_payload, indent=2), encoding="utf-8")

    return structural_risk_df, final_prioritization_df, risk_payload


def stage_local_csvs_to_hdfs(
    spark: SparkSession,
    hdfs_backend: HDFSStorageBackend,
    local_data_dir: Path,
    filenames: Tuple[str, ...],
) -> Dict[str, str]:
    """Copy canonical local CSV inputs into HDFS input/ directory via Hadoop FileSystem."""
    hdfs_backend.mkdirs(spark, "input")
    jvm = spark._jvm
    conf = spark._jsc.hadoopConfiguration()
    conf.setBoolean("dfs.client.use.datanode.hostname", True)
    staged: Dict[str, str] = {}
    for fname in filenames:
        local_src = (local_data_dir / fname).resolve()
        dst_uri = hdfs_backend.resolve_uri(f"input/{fname}")
        h_dst = jvm.org.apache.hadoop.fs.Path(dst_uri)
        fs = h_dst.getFileSystem(conf)
        out = fs.create(h_dst, True)
        try:
            jvm.java.nio.file.Files.copy(jvm.java.io.File(str(local_src)).toPath(), out)
        finally:
            out.close()
        staged[fname] = dst_uri
    return staged


def write_pipeline_outputs_to_hdfs(
    spark: SparkSession,
    hdfs_backend: HDFSStorageBackend,
    outputs: Dict[str, DataFrame],
) -> Dict[str, Any]:
    """Write processed Spark DataFrames as Parquet to HDFS and verify read-back."""
    hdfs_backend.mkdirs(spark, "output")
    written: Dict[str, Any] = {}
    for name, df in outputs.items():
        rel_path = f"output/{name}.parquet"
        uri = hdfs_backend.write_dataframe(df, rel_path, fmt="parquet", mode="overwrite")
        read_back_df = hdfs_backend.read_dataframe(spark, rel_path, fmt="parquet")
        written[name] = {
            "hdfs_uri": uri,
            "verified_rows": int(read_back_df.count()),
            "columns": list(read_back_df.columns),
        }
    return written

