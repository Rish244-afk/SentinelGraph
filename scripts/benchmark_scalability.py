"""SentinelGraph Phase 3: Reproducible Spark vs. NetworkX Scalability Benchmark.

Compares NetworkX and PySpark (local[*]) on IDENTICAL graph inputs across:
  1. Real canonical npm runtime graph (1,000 nodes, 2,223 edges) [REAL]
  2. Controlled synthetic scale-free DAGs at 1K, 10K, 100K, and 1M nodes [SYNTHETIC]

Records execution time, process/JVM RSS memory, graph dimensions, edge counts,
Spark partitions, Spark configuration, and automated correctness parity checks.
"""

from __future__ import annotations

import csv
import gc
import json
import sys
import time
import tracemalloc
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import networkx as nx
import numpy as np
import pandas as pd
import psutil
import pyarrow as pa
import pyarrow.parquet as pq
from scipy.stats import spearmanr

REPO_ROOT = Path(__file__).resolve().parents[1]
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from src.graph.graph_analytics import compute_reversed_downstream_reach
from src.pyspark_pipeline.session import (
    _ensure_pyspark_imported,
    get_spark_session,
    stop_spark_session,
)

_ensure_pyspark_imported()

from pyspark.sql import SparkSession
from src.pyspark_pipeline.graph_analytics import (
    compute_downstream_reachability,
    compute_in_degree,
    compute_pagerank,
)


def _get_total_rss_mb() -> float:
    """Return total RSS memory (MB) of current Python process and all child processes (including JVM)."""
    proc = psutil.Process()
    total = proc.memory_info().rss
    for child in proc.children(recursive=True):
        try:
            total += child.memory_info().rss
        except psutil.NoSuchProcess:
            pass
    return round(total / (1024 * 1024), 2)


def prepare_real_npm_1k_parquet(out_dir: Path) -> Tuple[Path, Path, int, int]:
    """Export the canonical 1,000-node real npm runtime graph to Parquet for identical ingestion."""
    out_dir.mkdir(parents=True, exist_ok=True)
    nodes_pq = out_dir / "nodes.parquet"
    edges_pq = out_dir / "edges.parquet"

    processed_dir = REPO_ROOT / "dataset_bundle" / "processed"
    with open(processed_dir / "packages.csv", "r", encoding="utf-8-sig") as f:
        pkg_names = sorted({r["package_name"].strip() for r in csv.DictReader(f)})
    pkg_set = set(pkg_names)

    edge_set = set()
    with open(processed_dir / "dependencies.csv", "r", encoding="utf-8-sig") as f:
        for r in csv.DictReader(f):
            if r.get("dependency_type", "").strip() == "dependencies":
                src = r["source_package"].strip()
                tgt = r["dependency_name"].strip()
                if src in pkg_set and tgt in pkg_set and src != tgt:
                    edge_set.add((src, tgt, "dependencies"))

    nodes_df = pd.DataFrame({"package_name": pkg_names})
    edges_df = pd.DataFrame(sorted(edge_set), columns=["source_package", "dependency_name", "dependency_type"])

    pq.write_table(pa.Table.from_pandas(nodes_df, preserve_index=False), nodes_pq)
    pq.write_table(pa.Table.from_pandas(edges_df, preserve_index=False), edges_pq)
    return nodes_pq, edges_pq, len(nodes_df), len(edges_df)


def generate_synthetic_dag_parquet(
    n_nodes: int,
    out_dir: Path,
    avg_edges_per_node: float = 2.223,
    seed: int = 42,
) -> Tuple[Path, Path, int, int]:
    """Generate a controlled synthetic power-law DAG matching npm runtime density (~2.22 edges/node).

    Explicitly labelled SYNTHETIC. Uses vectorized preferential-style sampling where node u
    connects to earlier nodes v < u (guaranteeing a DAG with 0 self-loops).
    """
    out_dir.mkdir(parents=True, exist_ok=True)
    nodes_pq = out_dir / "nodes.parquet"
    edges_pq = out_dir / "edges.parquet"

    rng = np.random.default_rng(seed)
    nodes = np.array([f"syn_{i:07d}" for i in range(n_nodes)])

    target_edges = int(round(n_nodes * avg_edges_per_node))
    # Generate source indices u in [1, n_nodes-1] and target indices v < u with skew toward hubs (smaller indices)
    src_idx = rng.integers(1, n_nodes, size=target_edges + int(target_edges * 0.05))
    # Power-law skew on target index: u * (rand ^ 2.5) gives realistic hub concentration
    u_rand = rng.random(size=len(src_idx)) ** 2.5
    tgt_idx = np.floor(src_idx * u_rand).astype(np.int64)
    tgt_idx = np.minimum(tgt_idx, src_idx - 1)

    # Deduplicate edges cleanly via 64-bit packed key
    packed = src_idx.astype(np.int64) * n_nodes + tgt_idx
    _, unique_pos = np.unique(packed, return_index=True)
    unique_pos = unique_pos[:target_edges]
    src_u = src_idx[unique_pos]
    tgt_u = tgt_idx[unique_pos]

    nodes_table = pa.table({"package_name": pa.array(nodes)})
    edges_table = pa.table({
        "source_package": pa.array(nodes[src_u]),
        "dependency_name": pa.array(nodes[tgt_u]),
        "dependency_type": pa.array(["dependencies"] * len(src_u)),
    })

    pq.write_table(nodes_table, nodes_pq)
    pq.write_table(edges_table, edges_pq)
    return nodes_pq, edges_pq, n_nodes, len(src_u)


def _build_nx_graph_from_parquet(nodes_pq: Path, edges_pq: Path) -> nx.DiGraph:
    nodes_tbl = pq.read_table(nodes_pq)
    edges_tbl = pq.read_table(edges_pq)
    G = nx.DiGraph()
    G.add_nodes_from(nodes_tbl["package_name"].to_pylist())
    srcs = edges_tbl["source_package"].to_pylist()
    tgts = edges_tbl["dependency_name"].to_pylist()
    G.add_edges_from(zip(srcs, tgts))
    return G


def benchmark_tier(
    tier_name: str,
    dataset_type: str,
    nodes_pq: Path,
    edges_pq: Path,
    spark: SparkSession,
    shuffle_partitions: int,
    run_pagerank: bool = True,
    run_reachability: bool = True,
) -> Dict[str, Any]:
    """Run NetworkX vs PySpark benchmarks on identical Parquet graph inputs."""
    result: Dict[str, Any] = {
        "tier_name": tier_name,
        "dataset_type": dataset_type,
        "spark_master": spark.sparkContext.master,
        "spark_version": spark.version,
        "shuffle_partitions": shuffle_partitions,
        "default_parallelism": spark.sparkContext.defaultParallelism,
        "operations": {},
    }

    # --- 1. Load Identical Inputs ---
    gc.collect()
    G = None
    nx_load_sec = None
    nx_load_peak = 0
    nx_error = None
    tracemalloc.start()
    try:
        t0 = time.perf_counter()
        G = _build_nx_graph_from_parquet(nodes_pq, edges_pq)
        nx_load_sec = round(time.perf_counter() - t0, 4)
        _, nx_load_peak = tracemalloc.get_traced_memory()
    except MemoryError as exc:
        nx_error = f"MemoryError: {exc}"
        G = None
    finally:
        tracemalloc.stop()

    n_nodes = pq.read_metadata(nodes_pq).num_rows
    n_edges = pq.read_metadata(edges_pq).num_rows
    result["nodes"] = n_nodes
    result["edges"] = n_edges

    t0 = time.perf_counter()
    nodes_df = spark.read.parquet(str(nodes_pq)).repartition(shuffle_partitions)
    edges_df = spark.read.parquet(str(edges_pq)).repartition(shuffle_partitions)
    if n_nodes < 100000:
        nodes_df = nodes_df.cache()
        edges_df = edges_df.cache()
    _ = nodes_df.count()
    _ = edges_df.count()
    spark_load_sec = round(time.perf_counter() - t0, 4)

    result["operations"]["ingest_load"] = {
        "status": "COMPLETED" if nx_error is None else "NX_MEMORY_ERROR",
        "nx_time_sec": nx_load_sec,
        "nx_peak_heap_mb": round(nx_load_peak / (1024 * 1024), 2) if nx_load_peak else None,
        "spark_time_sec": spark_load_sec,
        "total_rss_mb": _get_total_rss_mb(),
        "correctness_detail": nx_error or f"Loaded {n_nodes} nodes, {n_edges} edges",
    }

    # --- 2. In-Degree Centrality (O(V + E)) ---
    nx_indeg = None
    nx_indeg_sec = None
    nx_indeg_peak = 0
    if G is not None:
        tracemalloc.start()
        t0 = time.perf_counter()
        nx_indeg = dict(G.in_degree())
        nx_indeg_sec = round(time.perf_counter() - t0, 4)
        _, nx_indeg_peak = tracemalloc.get_traced_memory()
        tracemalloc.stop()

    try:
        t0 = time.perf_counter()
        spark_indeg_df = compute_in_degree(nodes_df, edges_df, runtime_only=True)
        if n_nodes <= 10000 and nx_indeg is not None:
            spark_indeg_rows = spark_indeg_df.select("package_name", "in_degree").collect()
            spark_indeg_sec = round(time.perf_counter() - t0, 4)
            spark_indeg = {r.package_name: r.in_degree for r in spark_indeg_rows}
            max_diff = max(abs(nx_indeg[k] - spark_indeg[k]) for k in nx_indeg)
            corr_ok = max_diff == 0
            corr_detail = f"max_abs_diff={max_diff} across {n_nodes} nodes"
            del spark_indeg_rows, spark_indeg
        else:
            from pyspark.sql import functions as F
            agg_row = spark_indeg_df.agg(
                F.count("*").alias("cnt"),
                F.sum("in_degree").alias("total_deg"),
                F.max("in_degree").alias("max_deg"),
            ).collect()[0]
            spark_indeg_sec = round(time.perf_counter() - t0, 4)
            if nx_indeg is not None:
                top_rows = spark_indeg_df.orderBy(F.col("in_degree").desc(), F.col("package_name").asc()).limit(100).collect()
                nx_total = sum(nx_indeg.values())
                nx_max = max(nx_indeg.values())
                top_diff = max(abs(r.in_degree - nx_indeg[r.package_name]) for r in top_rows)
                corr_ok = (agg_row.cnt == n_nodes) and (agg_row.total_deg == nx_total) and (agg_row.max_deg == nx_max) and (top_diff == 0)
                corr_detail = f"cnt={agg_row.cnt}/{n_nodes}, sum={agg_row.total_deg}/{nx_total}, max={agg_row.max_deg}/{nx_max}, top100_diff={top_diff}"
            else:
                corr_ok = (agg_row.cnt == n_nodes) and (agg_row.total_deg == n_edges)
                corr_detail = f"NX OOM; Spark verified cnt={agg_row.cnt}/{n_nodes}, sum={agg_row.total_deg}/{n_edges}, max={agg_row.max_deg}"

        result["operations"]["in_degree"] = {
            "status": "COMPLETED" if nx_indeg is not None else "COMPLETED_SPARK_ONLY_NX_OOM",
            "nx_time_sec": nx_indeg_sec,
            "nx_peak_heap_mb": round(nx_indeg_peak / (1024 * 1024), 2) if nx_indeg_peak else None,
            "spark_time_sec": spark_indeg_sec,
            "total_rss_mb": _get_total_rss_mb(),
            "correctness_passed": corr_ok,
            "correctness_detail": corr_detail,
        }
    except Exception as exc:
        result["operations"]["in_degree"] = {
            "status": "FAILED_RESOURCE_LIMIT",
            "nx_time_sec": nx_indeg_sec,
            "nx_peak_heap_mb": round(nx_indeg_peak / (1024 * 1024), 2) if nx_indeg_peak else None,
            "spark_time_sec": None,
            "total_rss_mb": _get_total_rss_mb(),
            "correctness_passed": False,
            "correctness_detail": f"PySpark failed: {type(exc).__name__}: {str(exc).splitlines()[0][:180]}",
        }
    del nx_indeg
    gc.collect()

    # --- 3. PageRank Centrality (alpha=0.85, tol=1e-6, max_iter=100) ---
    if run_pagerank:
        tracemalloc.start()
        t0 = time.perf_counter()
        nx_pr = nx.pagerank(G, alpha=0.85, max_iter=100, tol=1e-6)
        nx_pr_sec = round(time.perf_counter() - t0, 4)
        _, nx_pr_peak = tracemalloc.get_traced_memory()
        tracemalloc.stop()

        try:
            t0 = time.perf_counter()
            spark_pr_df, pr_meta = compute_pagerank(
                nodes_df, edges_df, alpha=0.85, tol=1e-6, max_iter=100, runtime_only=True
            )
            spark_pr_rows = spark_pr_df.select("package_name", "pagerank").collect()
            spark_pr_sec = round(time.perf_counter() - t0, 4)
            spark_pr = {r.package_name: r.pagerank for r in spark_pr_rows}

            pr_sum = sum(spark_pr.values())
            keys = list(nx_pr.keys())
            rho = float(spearmanr([nx_pr[k] for k in keys], [spark_pr[k] for k in keys])[0])
            result["operations"]["pagerank"] = {
                "status": "COMPLETED",
                "nx_time_sec": nx_pr_sec,
                "nx_peak_heap_mb": round(nx_pr_peak / (1024 * 1024), 2),
                "spark_time_sec": spark_pr_sec,
                "spark_iterations": pr_meta.get("iterations_completed"),
                "total_rss_mb": _get_total_rss_mb(),
                "correctness_passed": abs(pr_sum - 1.0) < 1e-4 and rho >= 0.99,
                "correctness_detail": f"sum_pr={pr_sum:.6f}, spearman_rho={rho:.6f}",
            }
            del spark_pr_rows, spark_pr
        except Exception as exc:
            result["operations"]["pagerank"] = {
                "status": "FAILED_RESOURCE_LIMIT",
                "nx_time_sec": nx_pr_sec,
                "nx_peak_heap_mb": round(nx_pr_peak / (1024 * 1024), 2),
                "spark_time_sec": None,
                "total_rss_mb": _get_total_rss_mb(),
                "correctness_passed": False,
                "correctness_detail": f"PySpark worker failed: {type(exc).__name__}: {str(exc).splitlines()[0][:180]}",
            }
        del nx_pr
        gc.collect()
    else:
        result["operations"]["pagerank"] = {
            "status": "SKIPPED",
            "reason": "Skipped due to driver-broadcast memory/time limit on single-node local[*] at this scale",
        }

    # --- 4. All-Pairs Downstream BFS Reachability (O(V * (V + E))) ---
    if run_reachability:
        tracemalloc.start()
        t0 = time.perf_counter()
        nx_reach_raw = compute_reversed_downstream_reach(G)
        nx_reach_sec = round(time.perf_counter() - t0, 4)
        _, nx_reach_peak = tracemalloc.get_traced_memory()
        tracemalloc.stop()
        nx_reach = {k: v[0] for k, v in nx_reach_raw.items()}

        t0 = time.perf_counter()
        spark_reach_df, _ = compute_downstream_reachability(
            nodes_df, edges_df, max_depth=20, runtime_only=True
        )
        spark_reach_rows = spark_reach_df.select("package_name", "downstream_reach").collect()
        spark_reach_sec = round(time.perf_counter() - t0, 4)
        spark_reach = {r.package_name: r.downstream_reach for r in spark_reach_rows}

        max_diff_r = max(abs(nx_reach[k] - spark_reach[k]) for k in nx_reach)
        result["operations"]["reachability_all_pairs"] = {
            "status": "COMPLETED",
            "nx_time_sec": nx_reach_sec,
            "nx_peak_heap_mb": round(nx_reach_peak / (1024 * 1024), 2),
            "spark_time_sec": spark_reach_sec,
            "total_rss_mb": _get_total_rss_mb(),
            "correctness_passed": max_diff_r == 0,
            "correctness_detail": f"max_abs_diff={max_diff_r} across {n_nodes} nodes",
        }
        del nx_reach_raw, nx_reach, spark_reach_rows, spark_reach
        gc.collect()
    else:
        result["operations"]["reachability_all_pairs"] = {
            "status": "SKIPPED",
            "reason": "O(V * (V + E)) all-pairs BFS exceeds single-workstation compute budget at >= 100K nodes",
        }

    try:
        nodes_df.unpersist()
        edges_df.unpersist()
    except Exception:
        pass
    del G
    gc.collect()
    return result


def run_all_benchmarks(include_1m: bool = True) -> Dict[str, Any]:
    """Execute the full Phase 3 benchmark suite across real and synthetic scales."""
    bench_dir = REPO_ROOT / "artifacts" / "benchmarks"
    data_tmp_dir = bench_dir / "datasets"
    bench_dir.mkdir(parents=True, exist_ok=True)

    tiers_config = [
        ("real_npm_1k", "REAL", 1000, 4, True, True),
        ("synthetic_1k", "SYNTHETIC", 1000, 4, True, True),
        ("synthetic_10k", "SYNTHETIC", 10000, 4, True, True),
        ("synthetic_100k", "SYNTHETIC", 100000, 8, False, False),
    ]
    if include_1m:
        tiers_config.append(("synthetic_1m", "SYNTHETIC", 1000000, 16, False, False))

    all_results: List[Dict[str, Any]] = []
    for tier_name, dtype, n_nodes, parts, do_pr, do_reach in tiers_config:
        spark = get_spark_session(
            app_name=f"SentinelGraph-Phase3-{tier_name}",
            master="local[*]",
            driver_memory="1g",
            extra_configs={"spark.sql.shuffle.partitions": str(parts)},
            log_level="ERROR",
        )
        try:
            print(f"\n>>> Benchmarking {tier_name} ({dtype}, N={n_nodes}, partitions={parts})...")
            t_dir = data_tmp_dir / tier_name
            if dtype == "REAL":
                nodes_pq, edges_pq, actual_n, actual_e = prepare_real_npm_1k_parquet(t_dir)
            else:
                nodes_pq, edges_pq, actual_n, actual_e = generate_synthetic_dag_parquet(n_nodes, t_dir)

            res = benchmark_tier(
                tier_name=tier_name,
                dataset_type=dtype,
                nodes_pq=nodes_pq,
                edges_pq=edges_pq,
                spark=spark,
                shuffle_partitions=parts,
                run_pagerank=do_pr,
                run_reachability=do_reach,
            )
            all_results.append(res)
            print(f"    Completed {tier_name}: N={res['nodes']}, E={res['edges']}")
            for op, info in res["operations"].items():
                if info.get("status") == "SKIPPED":
                    print(f"      - {op}: SKIPPED ({info['reason']})")
                elif info.get("status") == "FAILED_RESOURCE_LIMIT":
                    print(f"      - {op}: NX={info.get('nx_time_sec')}s | Spark=FAILED ({info.get('correctness_detail')})")
                elif "nx_time_sec" in info:
                    corr = info.get("correctness_detail", "")
                    nx_str = f"{info['nx_time_sec']:.4f}s" if info["nx_time_sec"] is not None else "OOM"
                    sp_str = f"{info['spark_time_sec']:.4f}s" if info.get("spark_time_sec") is not None else "FAILED"
                    print(
                        f"      - {op}: NX={nx_str} | Spark={sp_str} | "
                        f"RSS={info['total_rss_mb']}MB | {corr}"
                    )
        except Exception as exc:
            print(f"    [RESOURCE LIMIT] {tier_name} failed: {type(exc).__name__}: {str(exc).splitlines()[0][:180]}")
            all_results.append({
                "tier_name": tier_name,
                "dataset_type": dtype,
                "nodes": n_nodes,
                "edges": int(round(n_nodes * 2.223)),
                "shuffle_partitions": parts,
                "operations": {
                    "tier_execution": {
                        "status": "FAILED_HOST_MEMORY_LIMIT",
                        "correctness_passed": False,
                        "correctness_detail": f"{type(exc).__name__}: {str(exc).splitlines()[0][:180]}",
                    }
                },
            })
        finally:
            stop_spark_session(spark)

    summary = {
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "execution_mode": "local[*] (Single-machine multi-core; NOT a multi-node distributed cluster)",
        "spark_driver_memory": "1g",
        "tiers": all_results,
    }

    with open(bench_dir / "scalability_benchmark_results.json", "w", encoding="utf-8") as f:
        json.dump(summary, f, indent=2)

    # Also write flat CSV for easy inspection
    csv_rows = []
    for t in all_results:
        for op, info in t["operations"].items():
            csv_rows.append({
                "tier_name": t["tier_name"],
                "dataset_type": t["dataset_type"],
                "nodes": t["nodes"],
                "edges": t["edges"],
                "partitions": t["shuffle_partitions"],
                "operation": op,
                "status": info.get("status", "COMPLETED"),
                "nx_time_sec": info.get("nx_time_sec", ""),
                "spark_time_sec": info.get("spark_time_sec", ""),
                "nx_peak_heap_mb": info.get("nx_peak_heap_mb", ""),
                "total_rss_mb": info.get("total_rss_mb", ""),
                "correctness_passed": info.get("correctness_passed", ""),
                "correctness_detail": info.get("correctness_detail", info.get("reason", "")),
            })
    pd.DataFrame(csv_rows).to_csv(bench_dir / "scalability_benchmark_results.csv", index=False)
    print(f"\nSaved benchmark results to {bench_dir}")
    return summary


if __name__ == "__main__":
    run_all_benchmarks(include_1m=True)
