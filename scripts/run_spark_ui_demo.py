"""SentinelGraph Apache Spark Web UI & History Server Demonstration Runner.

Executes real SentinelGraph Big Data processing organized into clearly named Spark Job Groups
and SQL queries so the native Apache Spark Web UI (http://127.0.0.1:4040) and Spark History
Server (http://127.0.0.1:18080) display authentic Jobs, Stages, DAGs, SQL physical plans,
Storage-tab cached DataFrames, Executors, and Environment telemetry.

Preserves finalized six-model evaluation metrics untouched (does not retrain or recalculate).
"""

from __future__ import annotations

import argparse
import json
import logging
import time
from pathlib import Path
from typing import Any, Dict

from src.pyspark_pipeline.session import _ensure_pyspark_imported, get_spark_session, stop_spark_session

_ensure_pyspark_imported()

from pyspark.ml.feature import MaxAbsScaler, VectorAssembler
from pyspark.sql import functions as F
from pyspark.sql.types import DoubleType

from src.pyspark_pipeline.graph_analytics import (
    compute_bounded_reachability,
    compute_in_degree,
    compute_pagerank,
)
from src.pyspark_pipeline.ingestion import (
    DEPENDENCIES_SCHEMA,
    PACKAGES_SCHEMA,
    PRIORITIZATION_SCORES_SCHEMA,
    VULNERABILITY_ASSESSMENTS_SCHEMA,
)

REPO_ROOT = Path(__file__).resolve().parents[1]
DATA_DIR = REPO_ROOT / "dataset_bundle" / "processed"
EVENT_LOG_DIR = REPO_ROOT / "logs" / "spark-events"
OUT_DIR = REPO_ROOT / "artifacts" / "spark_ui_demo"

logger = logging.getLogger("sentinelgraph.spark_ui_demo")


def run_demo(hold_seconds: int = 120) -> Dict[str, Any]:
    EVENT_LOG_DIR.mkdir(parents=True, exist_ok=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    import os
    win_fs_jar = REPO_ROOT / "src" / "pyspark_pipeline" / "win_local_fs" / "win-local-fs.jar"
    has_winutils = (os.name != "nt") or bool(
        os.environ.get("HADOOP_HOME") and (Path(os.environ["HADOOP_HOME"]) / "bin" / "winutils.exe").exists()
    )
    event_log_uri = EVENT_LOG_DIR.as_uri()
    extra_cfg = {
        "spark.ui.enabled": "true",
        "spark.ui.port": "4040",
        "spark.driver.bindAddress": "127.0.0.1",
        "spark.sql.shuffle.partitions": "4",
        "spark.driver.extraJavaOptions": "-Dfile.encoding=UTF-8 -XX:TieredStopAtLevel=1",
    }
    if has_winutils:
        extra_cfg["spark.eventLog.enabled"] = "true"
        extra_cfg["spark.eventLog.dir"] = event_log_uri
    elif win_fs_jar.exists():
        extra_cfg["spark.driver.extraClassPath"] = str(win_fs_jar)
        extra_cfg["spark.hadoop.fs.file.impl"] = "org.sentinelgraph.hadoop.WindowsNoWinutilsLocalFileSystem"
        extra_cfg["spark.eventLog.enabled"] = "true"
        extra_cfg["spark.eventLog.dir"] = event_log_uri
        logger.info("Using WindowsNoWinutilsLocalFileSystem (%s) for Spark event logging.", win_fs_jar)
    else:
        logger.warning(
            "Windows HADOOP_HOME/bin/winutils.exe and win-local-fs.jar not found; "
            "disabling spark.eventLog.enabled (live Spark Web UI at http://127.0.0.1:4040 remains active)."
        )

    spark = get_spark_session(
        app_name="SentinelGraph-BDA-Spark-Analytics",
        master="local[4]",
        driver_memory="512m",
        extra_configs=extra_cfg,
        log_level="WARN",
    )
    sc = spark.sparkContext
    ui_url = sc.uiWebUrl or "http://127.0.0.1:4040"
    logger.info("Spark Web UI active at: %s", ui_url)

    summary: Dict[str, Any] = {
        "app_id": sc.applicationId,
        "spark_ui_url": ui_url,
        "event_log_dir": str(EVENT_LOG_DIR),
        "jobs": {},
    }

    try:
        from src.pyspark_pipeline.architecture_stages import (
            build_explicit_dependency_graph,
            compute_flagged_blast_radius,
            compute_structural_risk_and_prioritize,
            run_vulnerability_matching_and_suspicious_detection,
            stage_local_csvs_to_hdfs,
            verify_storage_layer,
            write_pipeline_outputs_to_hdfs,
        )
        from src.storage.storage_backend import HDFSStorageBackend, StorageConfig

        # 0. Storage Layer Verification (HDFS with explicit local-filesystem fallback)
        sc.setJobGroup("00-Storage-Layer-Verification", "Verify HDFS or LocalStorageBackend Parquet round-trip")
        storage_info = verify_storage_layer(spark=spark, out_dir=OUT_DIR)
        summary["storage_layer"] = storage_info

        # 1. Dependency Dataset Loading (from HDFS when active_backend == 'hdfs', else local CSVs)
        sc.setJobGroup("01-Dependency-Dataset-Loading", "Load canonical npm packages, dependencies, OSV & M1-M8 scores")
        hdfs_backend = None
        if storage_info.get("active_backend") == "hdfs" and storage_info.get("hdfs_live_verified"):
            cfg = StorageConfig.from_env_and_dict()
            hdfs_backend = HDFSStorageBackend(hdfs_uri=cfg.hdfs_uri, base_path=cfg.hdfs_base_path)
            staged_inputs = stage_local_csvs_to_hdfs(
                spark=spark,
                hdfs_backend=hdfs_backend,
                local_data_dir=DATA_DIR,
                filenames=(
                    "packages.csv",
                    "dependencies.csv",
                    "vulnerability_assessments.csv",
                    "package_prioritization_scores.csv",
                ),
            )
            pkgs_raw = hdfs_backend.read_dataframe(spark, "input/packages.csv", fmt="csv", schema=PACKAGES_SCHEMA)
            deps_raw = hdfs_backend.read_dataframe(spark, "input/dependencies.csv", fmt="csv", schema=DEPENDENCIES_SCHEMA)
            vuln_raw = hdfs_backend.read_dataframe(spark, "input/vulnerability_assessments.csv", fmt="csv", schema=VULNERABILITY_ASSESSMENTS_SCHEMA)
            prio_raw = hdfs_backend.read_dataframe(spark, "input/package_prioritization_scores.csv", fmt="csv", schema=PRIORITIZATION_SCORES_SCHEMA)
            input_source = "hdfs"
            input_uris = staged_inputs
        else:
            pkgs_raw = spark.read.option("header", "true").schema(PACKAGES_SCHEMA).csv(str(DATA_DIR / "packages.csv"))
            deps_raw = spark.read.option("header", "true").schema(DEPENDENCIES_SCHEMA).csv(str(DATA_DIR / "dependencies.csv"))
            vuln_raw = spark.read.option("header", "true").schema(VULNERABILITY_ASSESSMENTS_SCHEMA).csv(str(DATA_DIR / "vulnerability_assessments.csv"))
            prio_raw = spark.read.option("header", "true").schema(PRIORITIZATION_SCORES_SCHEMA).csv(str(DATA_DIR / "package_prioritization_scores.csv"))
            input_source = "local"
            input_uris = {"local_dir": str(DATA_DIR)}

        pkgs_raw.createOrReplaceTempView("packages_raw")
        deps_raw.createOrReplaceTempView("dependencies_raw")
        vuln_raw.createOrReplaceTempView("vulnerabilities_raw")
        prio_raw.createOrReplaceTempView("prioritization_scores")

        n_pkgs = pkgs_raw.count()
        n_deps = deps_raw.count()
        summary["jobs"]["01_loading"] = {
            "packages": n_pkgs,
            "dependencies": n_deps,
            "input_source": input_source,
            "input_uris": input_uris,
        }

        # 2. Package Data Cleaning & Caching (appears in Storage tab)
        sc.setJobGroup("02-Package-Data-Cleaning", "Clean package metadata, parse SemVer & cache canonical packages")
        pkgs_clean = (
            spark.sql("""
                SELECT
                    TRIM(package_name) AS package_name,
                    TRIM(latest_version) AS latest_version,
                    COALESCE(direct_dependencies_count, 0) AS direct_dependencies_count,
                    COALESCE(dev_dependencies_count, 0) AS dev_dependencies_count,
                    COALESCE(peer_dependencies_count, 0) AS peer_dependencies_count,
                    COALESCE(optional_dependencies_count, 0) AS optional_dependencies_count,
                    CASE WHEN package_name LIKE '@%' THEN 1 ELSE 0 END AS is_scoped,
                    LENGTH(TRIM(package_name)) AS name_length,
                    CASE WHEN package_name LIKE '%-%' THEN 1 ELSE 0 END AS has_hyphen
                FROM packages_raw
                WHERE package_name IS NOT NULL
            """)
            .repartition(4)
            .cache()
        )
        pkgs_clean.setName("SentinelGraph_Cleaned_Packages") if hasattr(pkgs_clean, "setName") else None
        n_clean = pkgs_clean.count()
        pkgs_clean.createOrReplaceTempView("packages_clean")
        summary["jobs"]["02_cleaning"] = {"cleaned_packages": n_clean}

        # 3. Explicit Dependency Graph Construction (Nodes & Edges)
        sc.setJobGroup("03-Dependency-Graph-Construction", "Construct explicit graph_nodes and directed graph_edges")
        graph_nodes_df, graph_edges_df, graph_meta = build_explicit_dependency_graph(
            spark=spark,
            packages_clean_df=pkgs_clean,
            dependencies_raw_df=deps_raw,
        )
        summary["jobs"]["03_dependency_graph_construction"] = graph_meta

        # 4. Distinct Vulnerability Matching & Suspicious-Package Detection
        sc.setJobGroup("04-Vulnerability-and-Suspicious-Detection", "Run OSV matching and heuristic suspicious-package detection")
        vuln_matches_df, suspicious_flags_df, flagged_packages_df, detection_meta = (
            run_vulnerability_matching_and_suspicious_detection(
                spark=spark,
                vulnerabilities_raw_df=vuln_raw,
                graph_nodes_df=graph_nodes_df,
            )
        )
        summary["jobs"]["04_vulnerability_and_suspicious_detection"] = detection_meta

        # 5. Blast-Radius Analysis (Starting strictly from Flagged Packages)
        sc.setJobGroup("05-Blast-Radius-Analysis", "Compute 3-hop reverse-dependency blast radius from flagged packages")
        blast_seed_df, blast_node_impact_df, blast_meta = compute_flagged_blast_radius(
            spark=spark,
            flagged_packages_df=flagged_packages_df,
            graph_edges_df=graph_edges_df,
            max_hops=3,
        )
        summary["jobs"]["05_blast_radius_analysis"] = blast_meta

        # 6. Structural Risk Branch & Final Risk Scoring / Prioritization
        sc.setJobGroup("06-Structural-Risk-and-Prioritization", "Compute Structural Risk branch and combine with Blast-Radius for final priority")
        structural_risk_df, final_prio_df, risk_meta = compute_structural_risk_and_prioritize(
            spark=spark,
            graph_nodes_df=graph_nodes_df,
            graph_edges_df=graph_edges_df,
            vuln_matches_df=vuln_matches_df,
            suspicious_flags_df=suspicious_flags_df,
            blast_per_seed_df=blast_seed_df,
            blast_node_impact_df=blast_node_impact_df,
            prioritization_scores_df=prio_raw,
            out_dir=OUT_DIR,
        )
        summary["jobs"]["06_structural_risk_and_prioritization"] = risk_meta
        if hdfs_backend is not None:
            summary["hdfs_outputs"] = write_pipeline_outputs_to_hdfs(
                spark=spark,
                hdfs_backend=hdfs_backend,
                outputs={
                    "graph_nodes": graph_nodes_df,
                    "graph_edges": graph_edges_df,
                    "flagged_packages": flagged_packages_df,
                    "blast_radius_from_flagged": blast_seed_df,
                    "final_risk_prioritization": final_prio_df,
                },
            )

        # 7. Risk Prioritization SQL Inspection (SQL Tab)
        sc.setJobGroup("07-Risk-Prioritization-SQL", "Execute Spark SQL queries for Top-20 integrated priority & OSV breakdown")
        top_integrated = spark.sql("""
            SELECT
                package_name,
                vulnerability_status,
                heuristic_classification,
                in_degree,
                pagerank,
                structural_risk_score,
                seed_blast_radius_3hop,
                integrated_risk_score,
                m7_reference_score_100
            FROM final_risk_prioritization
            ORDER BY integrated_risk_score DESC, structural_risk_score DESC
            LIMIT 20
        """).collect()
        summary["jobs"]["07_prioritization_sql"] = {
            "top_5_integrated": [r.asDict() for r in top_integrated[:5]],
            "osv_status_counts": detection_meta["osv_status_counts"],
        }

        # 8. Model Feature Preparation (11 Manifest Features + MaxAbsScaler)
        sc.setJobGroup("08-Model-Feature-Preparation", "Assemble & scale 9 manifest features via Spark VectorAssembler + MaxAbsScaler")
        feat_df = spark.sql("""
            SELECT
                p.package_name,
                CAST(p.direct_dependencies_count AS DOUBLE) AS direct_dependencies_count,
                CAST(p.dev_dependencies_count AS DOUBLE) AS dev_dependencies_count,
                CAST(p.peer_dependencies_count AS DOUBLE) AS peer_dependencies_count,
                CAST(p.optional_dependencies_count AS DOUBLE) AS optional_dependencies_count,
                CAST(p.direct_dependencies_count + p.dev_dependencies_count + p.peer_dependencies_count + p.optional_dependencies_count AS DOUBLE) AS total_dependencies_count,
                CAST(p.dev_dependencies_count / (p.direct_dependencies_count + 1.0) AS DOUBLE) AS dev_to_direct_ratio,
                CAST(p.is_scoped AS DOUBLE) AS is_scoped,
                CAST(p.name_length AS DOUBLE) AS name_length,
                CAST(p.has_hyphen AS DOUBLE) AS has_hyphen
            FROM packages_clean p
        """)
        assembler = VectorAssembler(
            inputCols=[
                "direct_dependencies_count",
                "dev_dependencies_count",
                "peer_dependencies_count",
                "optional_dependencies_count",
                "total_dependencies_count",
                "dev_to_direct_ratio",
                "is_scoped",
                "name_length",
                "has_hyphen",
            ],
            outputCol="raw_features",
        )
        assembled = assembler.transform(feat_df)
        scaler = MaxAbsScaler(inputCol="raw_features", outputCol="scaled_features")
        scaled_df = scaler.fit(assembled).transform(assembled).cache()
        n_feat_rows = scaled_df.count()
        summary["jobs"]["08_feature_prep"] = {"feature_rows": n_feat_rows}

        # 9. Live Six-Model Training, Timed Inference, and Spark SQL Evaluation
        import gc
        for _df in (
            pkgs_clean,
            graph_nodes_df,
            graph_edges_df,
            vuln_matches_df,
            suspicious_flags_df,
            flagged_packages_df,
            blast_seed_df,
            blast_node_impact_df,
            structural_risk_df,
            final_prio_df,
            scaled_df,
        ):
            try:
                _df.unpersist(blocking=False)
            except Exception:
                pass
        gc.collect()

        sc.setJobGroup(
            "09-Six-Model-Training-Inference",
            "Execute 6-model E4_CLEAN pipeline (driver fit/inference) and Spark SQL prediction aggregation",
        )
        from src.ml.spark_demo_six_model import run_live_six_model_spark_evaluation

        six_model_summary = run_live_six_model_spark_evaluation(spark=spark, out_dir=OUT_DIR)
        summary["jobs"]["09_six_model_evaluation"] = six_model_summary

        # 10. Results Export
        sc.setJobGroup("10-Results-Export", "Export Spark Web UI demonstration summary to artifacts/spark_ui_demo/")
        summary_json_path = OUT_DIR / "spark_ui_demo_summary.json"
        summary_json_path.write_text(json.dumps(summary, indent=2), encoding="utf-8")

        logger.info("All 10 Spark Web UI demonstration job groups completed.")
        logger.info("Inspect live Spark Web UI at: %s", ui_url)
        if hold_seconds > 0:
            logger.info("Holding SparkContext open for %d seconds for live Spark Web UI inspection (Ctrl+C to exit)...", hold_seconds)
            try:
                time.sleep(hold_seconds)
            except KeyboardInterrupt:
                logger.info("KeyboardInterrupt received; closing SparkContext and flushing event logs.")

        return summary
    finally:
        pkgs_clean.unpersist() if "pkgs_clean" in locals() else None
        deps_runtime.unpersist() if "deps_runtime" in locals() else None
        structural_df.unpersist() if "structural_df" in locals() else None
        scaled_df.unpersist() if "scaled_df" in locals() else None
        stop_spark_session(spark)


def main() -> None:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
    parser = argparse.ArgumentParser(description="SentinelGraph Apache Spark Web UI Demo")
    parser.add_argument("--hold-seconds", type=int, default=120, help="Seconds to keep live Spark UI (4040) open after jobs complete (0 to exit immediately)")
    args = parser.parse_args()
    res = run_demo(hold_seconds=args.hold_seconds)
    print(json.dumps(res, indent=2))


if __name__ == "__main__":
    main()
