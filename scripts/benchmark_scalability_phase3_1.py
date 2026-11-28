"""SentinelGraph Phase 3.1: Fair, Stabilized Spark vs. NetworkX Scalability Benchmark.

Preserves historical Phase 3 artifacts in artifacts/benchmarks/ and writes new
Phase 3.1 results to artifacts/benchmarks/phase3_1/.

Separates:
  1. Disk Parquet read time (`parquet_read_sec`)
  2. Graph structure construction / Spark DF preparation (`prep_sec`)
  3. Pure algorithm execution time (`algo_exec_sec`)
  4. Result serialization / Py4J collection overhead (`collect_sec`)
"""

from __future__ import annotations

import gc
import json
import sys
import time
import tracemalloc
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional

import networkx as nx
import pandas as pd
import psutil
import pyarrow.parquet as pq
from scipy.stats import spearmanr

REPO_ROOT = Path(__file__).resolve().parents[1]
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from scripts.benchmark_scalability import (
    generate_synthetic_dag_parquet,
    prepare_real_npm_1k_parquet,
)
from src.graph.graph_analytics import compute_reversed_downstream_reach
from src.pyspark_pipeline.session import (
    _ensure_pyspark_imported,
    get_spark_session,
    stop_spark_session,
)

_ensure_pyspark_imported()

from pyspark.sql import SparkSession, functions as F
from src.pyspark_pipeline.graph_analytics import (
    compute_downstream_reachability,
    compute_in_degree,
    compute_pagerank,
)


def _get_total_rss_mb() -> float:
    proc = psutil.Process()
    total = proc.memory_info().rss
    for child in proc.children(recursive=True):
        try:
            total += child.memory_info().rss
        except psutil.NoSuchProcess:
            pass
    return round(total / (1024 * 1024), 2)


def benchmark_tier_fair(
    tier_name: str,
    dataset_type: str,
    nodes_pq: Path,
    edges_pq: Path,
    spark: SparkSession,
    shuffle_partitions: int,
    run_pagerank: bool = True,
    run_reachability: bool = True,
) -> Dict[str, Any]:
    """Benchmark NetworkX vs PySpark with separated I/O, prep, execution, and collection."""
    n_nodes = pq.read_metadata(nodes_pq).num_rows
    n_edges = pq.read_metadata(edges_pq).num_rows

    result: Dict[str, Any] = {
        "tier_name": tier_name,
        "dataset_type": dataset_type,
        "nodes": n_nodes,
        "edges": n_edges,
        "shuffle_partitions": shuffle_partitions,
        "spark_master": spark.sparkContext.master,
        "spark_version": spark.version,
        "operations": {},
    }

    # --- Phase A: Separated Data Loading & Graph Construction (NetworkX then Spark, no simultaneous RAM contention) ---
    gc.collect()
    G = None
    nx_pq_sec, nx_build_sec, nx_build_peak_mb, nx_err = None, None, None, None
    nx_indeg, nx_indeg_sec, nx_indeg_peak = None, None, None
    nx_pr, nx_pr_sec, nx_pr_peak_mb, nx_pr_err = None, None, None, None
    nx_reach, nx_reach_sec, nx_reach_peak_mb = None, None, None

    use_tracemalloc = n_nodes < 1000000
    if use_tracemalloc:
        tracemalloc.start()
    try:
        t0 = time.perf_counter()
        nodes_tbl = pq.read_table(nodes_pq)
        edges_tbl = pq.read_table(edges_pq)
        node_list = nodes_tbl["package_name"].to_pylist()
        srcs = edges_tbl["source_package"].to_pylist()
        tgts = edges_tbl["dependency_name"].to_pylist()
        nx_pq_sec = round(time.perf_counter() - t0, 4)

        t1 = time.perf_counter()
        G = nx.DiGraph()
        G.add_nodes_from(node_list)
        G.add_edges_from(zip(srcs, tgts))
        nx_build_sec = round(time.perf_counter() - t1, 4)
        if use_tracemalloc:
            _, peak = tracemalloc.get_traced_memory()
            nx_build_peak_mb = round(peak / (1024 * 1024), 2)
        del nodes_tbl, edges_tbl, node_list, srcs, tgts
    except MemoryError as exc:
        nx_err = f"MemoryError: {exc}"
        G = None
    finally:
        if use_tracemalloc:
            tracemalloc.stop()

    if G is not None:
        if use_tracemalloc:
            tracemalloc.start()
        t0 = time.perf_counter()
        nx_indeg = dict(G.in_degree())
        nx_indeg_sec = round(time.perf_counter() - t0, 4)
        if use_tracemalloc:
            _, peak = tracemalloc.get_traced_memory()
            nx_indeg_peak = round(peak / (1024 * 1024), 2)
            tracemalloc.stop()

        if run_pagerank:
            if use_tracemalloc:
                tracemalloc.start()
            try:
                t0 = time.perf_counter()
                nx_pr = nx.pagerank(G, alpha=0.85, max_iter=100, tol=1e-6)
                nx_pr_sec = round(time.perf_counter() - t0, 4)
                if use_tracemalloc:
                    _, peak = tracemalloc.get_traced_memory()
                    nx_pr_peak_mb = round(peak / (1024 * 1024), 2)
            except MemoryError:
                nx_pr_err = "NX MemoryError in to_scipy_sparse_array"
                nx_pr = None
            finally:
                if use_tracemalloc:
                    tracemalloc.stop()

        if run_reachability:
            if use_tracemalloc:
                tracemalloc.start()
            t0 = time.perf_counter()
            nx_reach_raw = compute_reversed_downstream_reach(G)
            nx_reach_sec = round(time.perf_counter() - t0, 4)
            if use_tracemalloc:
                _, peak = tracemalloc.get_traced_memory()
                nx_reach_peak_mb = round(peak / (1024 * 1024), 2)
                tracemalloc.stop()
            nx_reach = {k: v[0] for k, v in nx_reach_raw.items()}
            del nx_reach_raw

        # Free NetworkX DiGraph before Spark execution to avoid artificial OS RAM contention
        del G
        G = None
        gc.collect()

    # Keep only compact top-100 / summary for >=100K to free Python RAM before Spark
    nx_indeg_total = sum(nx_indeg.values()) if nx_indeg is not None else n_edges
    nx_indeg_max = max(nx_indeg.values()) if nx_indeg is not None else None
    if nx_indeg is not None and n_nodes > 10000:
        nx_indeg_ref = dict(sorted(nx_indeg.items(), key=lambda kv: (-kv[1], kv[0]))[:100])
        del nx_indeg
        nx_indeg = None
    else:
        nx_indeg_ref = nx_indeg

    if nx_pr is not None and n_nodes > 10000:
        nx_pr_ref = dict(sorted(nx_pr.items(), key=lambda kv: (-kv[1], kv[0]))[:100])
        del nx_pr
        nx_pr = None
    else:
        nx_pr_ref = nx_pr
    gc.collect()

    t0 = time.perf_counter()
    nodes_raw = spark.read.parquet(str(nodes_pq))
    edges_raw = spark.read.parquet(str(edges_pq))
    spark_pq_sec = round(time.perf_counter() - t0, 4)

    t1 = time.perf_counter()
    nodes_df = nodes_raw.repartition(shuffle_partitions)
    edges_df = edges_raw.repartition(shuffle_partitions)
    if n_nodes < 100000:
        nodes_df = nodes_df.cache()
        edges_df = edges_df.cache()
    _ = nodes_df.count()
    _ = edges_df.count()
    spark_prep_sec = round(time.perf_counter() - t1, 4)

    result["operations"]["data_loading_and_prep"] = {
        "status": "COMPLETED" if nx_err is None else "NX_MEMORY_ERROR",
        "nx_parquet_read_sec": nx_pq_sec,
        "nx_graph_build_sec": nx_build_sec,
        "nx_peak_heap_mb": nx_build_peak_mb,
        "spark_parquet_read_sec": spark_pq_sec,
        "spark_df_prep_sec": spark_prep_sec,
        "total_rss_mb": _get_total_rss_mb(),
        "detail": nx_err or f"Prepared {n_nodes} nodes, {n_edges} edges",
    }

    # --- Phase B: In-Degree Centrality (Scalable Aggregation, include_rank=False) ---
    try:
        t0 = time.perf_counter()
        spark_indeg_df = compute_in_degree(nodes_df, edges_df, runtime_only=True, include_rank=False)
        agg_row = spark_indeg_df.agg(
            F.count("*").alias("cnt"),
            F.sum("in_degree").alias("total_deg"),
            F.max("in_degree").alias("max_deg"),
        ).collect()[0]
        spark_algo_sec = round(time.perf_counter() - t0, 4)

        t_col = time.perf_counter()
        if n_nodes <= 10000 and nx_indeg_ref is not None:
            rows = spark_indeg_df.collect()
            spark_collect_sec = round(time.perf_counter() - t_col, 4)
            sp_map = {r.package_name: r.in_degree for r in rows}
            max_diff = max(abs(nx_indeg_ref[k] - sp_map[k]) for k in nx_indeg_ref)
            corr_ok = max_diff == 0
            corr_detail = f"max_abs_diff={max_diff} across {n_nodes} nodes"
            del rows, sp_map
        elif nx_indeg_ref is not None:
            top_rows = spark_indeg_df.orderBy(F.col("in_degree").desc(), F.col("package_name").asc()).limit(100).collect()
            spark_collect_sec = round(time.perf_counter() - t_col, 4)
            top_diff = max(abs(r.in_degree - nx_indeg_ref[r.package_name]) for r in top_rows if r.package_name in nx_indeg_ref)
            corr_ok = (agg_row.cnt == n_nodes) and (agg_row.total_deg == nx_indeg_total) and (agg_row.max_deg == nx_indeg_max) and (top_diff == 0)
            corr_detail = f"cnt={agg_row.cnt}/{n_nodes}, sum={agg_row.total_deg}/{nx_indeg_total}, max={agg_row.max_deg}/{nx_indeg_max}, top100_diff={top_diff}"
        else:
            spark_collect_sec = 0.0
            corr_ok = (agg_row.cnt == n_nodes) and (agg_row.total_deg == n_edges)
            corr_detail = f"NX OOM; Spark verified cnt={agg_row.cnt}/{n_nodes}, sum={agg_row.total_deg}/{n_edges}, max={agg_row.max_deg}"

        result["operations"]["in_degree"] = {
            "status": "COMPLETED" if nx_indeg_sec is not None else "COMPLETED_SPARK_ONLY_NX_OOM",
            "nx_algo_sec": nx_indeg_sec,
            "nx_peak_heap_mb": nx_indeg_peak,
            "spark_algo_sec": spark_algo_sec,
            "spark_collect_sec": spark_collect_sec,
            "total_rss_mb": _get_total_rss_mb(),
            "correctness_passed": corr_ok,
            "correctness_detail": corr_detail,
        }
    except Exception as exc:
        err_msg = (str(exc).splitlines() or [""])[0][:180]
        result["operations"]["in_degree"] = {
            "status": "FAILED_RESOURCE_LIMIT",
            "nx_algo_sec": nx_indeg_sec,
            "spark_algo_sec": None,
            "spark_collect_sec": None,
            "total_rss_mb": _get_total_rss_mb(),
            "correctness_passed": False,
            "correctness_detail": f"PySpark failed: {type(exc).__name__}: {err_msg}",
        }
    gc.collect()

    # --- Phase C: DataFrame-Based Iterative PageRank (alpha=0.85, tol=1e-6, max_iter=100) ---
    if run_pagerank:
        try:
            t0 = time.perf_counter()
            spark_pr_df, pr_meta = compute_pagerank(
                nodes_df, edges_df, alpha=0.85, tol=1e-6, max_iter=100, runtime_only=True, include_rank=False
            )
            pr_sum = float(spark_pr_df.agg(F.sum("pagerank")).collect()[0][0])
            spark_pr_algo_sec = round(time.perf_counter() - t0, 4)

            t_col = time.perf_counter()
            if nx_pr_ref is not None and n_nodes <= 10000:
                rows = spark_pr_df.collect()
                spark_pr_collect_sec = round(time.perf_counter() - t_col, 4)
                sp_pr = {r.package_name: r.pagerank for r in rows}
                keys = list(nx_pr_ref.keys())
                rho = float(spearmanr([nx_pr_ref[k] for k in keys], [sp_pr[k] for k in keys])[0])
                corr_ok = abs(pr_sum - 1.0) < 1e-4 and rho >= 0.99
                corr_detail = f"sum_pr={pr_sum:.6f}, spearman_rho={rho:.6f}, iters={pr_meta['iterations_completed']}"
                del rows, sp_pr
            elif nx_pr_ref is not None:
                top_rows = spark_pr_df.orderBy(F.col("pagerank").desc(), F.col("package_name").asc()).limit(100).collect()
                spark_pr_collect_sec = round(time.perf_counter() - t_col, 4)
                common = [(nx_pr_ref[r.package_name], r.pagerank) for r in top_rows if r.package_name in nx_pr_ref]
                rho_top = float(spearmanr([c[0] for c in common], [c[1] for c in common])[0]) if len(common) >= 10 else 0.0
                corr_ok = abs(pr_sum - 1.0) < 1e-4 and rho_top >= 0.99
                corr_detail = f"sum_pr={pr_sum:.6f}, top100_rho={rho_top:.6f}, iters={pr_meta['iterations_completed']}"
            else:
                spark_pr_collect_sec = 0.0
                corr_ok = abs(pr_sum - 1.0) < 1e-4 and pr_meta.get("converged", False)
                corr_detail = f"{nx_pr_err or 'NX skipped'}; Spark sum_pr={pr_sum:.6f}, converged={pr_meta['converged']}, iters={pr_meta['iterations_completed']}"

            result["operations"]["pagerank"] = {
                "status": "COMPLETED" if nx_pr_ref is not None else "COMPLETED_SPARK_ONLY_NX_OOM",
                "nx_algo_sec": nx_pr_sec,
                "nx_peak_heap_mb": nx_pr_peak_mb,
                "spark_algo_sec": spark_pr_algo_sec,
                "spark_collect_sec": spark_pr_collect_sec,
                "total_rss_mb": _get_total_rss_mb(),
                "correctness_passed": corr_ok,
                "correctness_detail": corr_detail,
            }
        except Exception as exc:
            err_msg = (str(exc).splitlines() or [""])[0][:180]
            result["operations"]["pagerank"] = {
                "status": "FAILED_RESOURCE_LIMIT",
                "nx_algo_sec": nx_pr_sec,
                "nx_peak_heap_mb": nx_pr_peak_mb,
                "spark_algo_sec": None,
                "spark_collect_sec": None,
                "total_rss_mb": _get_total_rss_mb(),
                "correctness_passed": False,
                "correctness_detail": f"PySpark failed: {type(exc).__name__}: {err_msg}",
            }
        gc.collect()
    else:
        result["operations"]["pagerank"] = {
            "status": "SKIPPED",
            "correctness_detail": "Skipped at 1M nodes due to single-node local[4] iterative shuffle/checkpoint budget",
        }

    # --- Phase D: All-Pairs Downstream BFS Reachability (1K & 10K only) ---
    if run_reachability and nx_reach is not None:
        t0 = time.perf_counter()
        spark_reach_df, _ = compute_downstream_reachability(nodes_df, edges_df, max_depth=20, runtime_only=True)
        _ = spark_reach_df.count()
        spark_reach_sec = round(time.perf_counter() - t0, 4)

        t_col = time.perf_counter()
        rows = spark_reach_df.select("package_name", "downstream_reach").collect()
        spark_reach_collect_sec = round(time.perf_counter() - t_col, 4)
        sp_reach = {r.package_name: r.downstream_reach for r in rows}
        max_diff_r = max(abs(nx_reach[k] - sp_reach[k]) for k in nx_reach)

        result["operations"]["reachability_all_pairs"] = {
            "status": "COMPLETED",
            "nx_algo_sec": nx_reach_sec,
            "nx_peak_heap_mb": nx_reach_peak_mb,
            "spark_algo_sec": spark_reach_sec,
            "spark_collect_sec": spark_reach_collect_sec,
            "total_rss_mb": _get_total_rss_mb(),
            "correctness_passed": max_diff_r == 0,
            "correctness_detail": f"max_abs_diff={max_diff_r} across {n_nodes} nodes",
        }
        del nx_reach, rows, sp_reach
        gc.collect()
    else:
        result["operations"]["reachability_all_pairs"] = {
            "status": "SKIPPED",
            "correctness_detail": "O(V * (V + E)) all-pairs BFS exceeds single-workstation compute budget at >= 100K nodes",
        }

    try:
        if n_nodes < 100000:
            nodes_df.unpersist()
            edges_df.unpersist()
    except Exception:
        pass
    gc.collect()
    return result


def run_single_tier_worker(tier_name: str) -> Dict[str, Any]:
    """Execute a single benchmark tier in an isolated process and write its tier JSON."""
    out_dir = REPO_ROOT / "artifacts" / "benchmarks" / "phase3_1"
    data_tmp_dir = REPO_ROOT / "artifacts" / "benchmarks" / "datasets"
    out_dir.mkdir(parents=True, exist_ok=True)

    tier_defs = {
        "real_npm_1k": ("REAL", 1000, 4, True, True),
        "synthetic_1k": ("SYNTHETIC", 1000, 4, True, True),
        "synthetic_10k": ("SYNTHETIC", 10000, 4, True, True),
        "synthetic_100k": ("SYNTHETIC", 100000, 8, True, False),
        "synthetic_1m": ("SYNTHETIC", 1000000, 16, False, False),
    }
    dtype, n_nodes, parts, do_pr, do_reach = tier_defs[tier_name]

    spark = None
    try:
        spark = get_spark_session(
            app_name=f"SentinelGraph-Phase3_1-{tier_name}",
            master="local[4]",
            driver_memory="512m",
            extra_configs={
                "spark.sql.shuffle.partitions": str(parts),
                "spark.memory.fraction": "0.5",
                "spark.driver.extraJavaOptions": "-Dfile.encoding=UTF-8 -XX:+UseSerialGC",
            },
            log_level="ERROR",
        )
        print(f"\n>>> [Phase 3.1] Benchmarking {tier_name} ({dtype}, N={n_nodes}, partitions={parts})...")
        t_dir = data_tmp_dir / tier_name
        if not (t_dir / "nodes.parquet").exists() or not (t_dir / "edges.parquet").exists():
            if dtype == "REAL":
                nodes_pq, edges_pq, _, _ = prepare_real_npm_1k_parquet(t_dir)
            else:
                nodes_pq, edges_pq, _, _ = generate_synthetic_dag_parquet(n_nodes, t_dir)
        else:
            nodes_pq, edges_pq = t_dir / "nodes.parquet", t_dir / "edges.parquet"

        res = benchmark_tier_fair(
            tier_name=tier_name,
            dataset_type=dtype,
            nodes_pq=nodes_pq,
            edges_pq=edges_pq,
            spark=spark,
            shuffle_partitions=parts,
            run_pagerank=do_pr,
            run_reachability=do_reach,
        )
        for op, info in res["operations"].items():
            print(f"    - {op}: status={info.get('status')} | {info.get('correctness_detail', info.get('detail', ''))}")
    except Exception as exc:
        err_msg = (str(exc).splitlines() or [""])[0][:180]
        print(f"    [RESOURCE LIMIT] {tier_name} failed: {type(exc).__name__}: {err_msg}")
        res = {
            "tier_name": tier_name,
            "dataset_type": dtype,
            "nodes": n_nodes,
            "edges": int(round(n_nodes * 2.223)),
            "shuffle_partitions": parts,
            "operations": {
                "tier_execution": {
                    "status": "FAILED_HOST_MEMORY_LIMIT",
                    "correctness_passed": False,
                    "correctness_detail": f"{type(exc).__name__}: {err_msg}",
                }
            },
        }
    finally:
        if spark is not None:
            stop_spark_session(spark)

    with open(out_dir / f"tier_{tier_name}.json", "w", encoding="utf-8") as f:
        json.dump(res, f, indent=2)
    return res


def run_phase3_1_benchmarks(include_1m: bool = True) -> Dict[str, Any]:
    """Run each Phase 3.1 benchmark tier in a fresh subprocess and aggregate results."""
    import subprocess
    out_dir = REPO_ROOT / "artifacts" / "benchmarks" / "phase3_1"
    out_dir.mkdir(parents=True, exist_ok=True)

    tiers = ["real_npm_1k", "synthetic_1k", "synthetic_10k", "synthetic_100k"]
    if include_1m:
        tiers.append("synthetic_1m")

    all_results: List[Dict[str, Any]] = []
    for tier_name in tiers:
        cmd = [sys.executable, str(Path(__file__).resolve()), "--tier", tier_name]
        proc = subprocess.run(cmd, cwd=str(REPO_ROOT))
        tier_file = out_dir / f"tier_{tier_name}.json"
        if tier_file.exists():
            with open(tier_file, "r", encoding="utf-8") as f:
                all_results.append(json.load(f))
        else:
            all_results.append({
                "tier_name": tier_name,
                "dataset_type": "REAL" if tier_name == "real_npm_1k" else "SYNTHETIC",
                "nodes": 0,
                "edges": 0,
                "shuffle_partitions": 0,
                "operations": {
                    "tier_execution": {
                        "status": "FAILED_SUBPROCESS_CRASH",
                        "correctness_passed": False,
                        "correctness_detail": f"Subprocess exited with code {proc.returncode} without writing JSON",
                    }
                },
            })

    summary = {
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "milestone": "Phase 3.1 Stabilization",
        "execution_mode": "local[4] (Single-machine 4-thread local mode; NOT a multi-node distributed cluster)",
        "spark_driver_memory": "512m (-XX:+UseSerialGC)",
        "tiers": all_results,
    }

    with open(out_dir / "scalability_benchmark_phase3_1.json", "w", encoding="utf-8") as f:
        json.dump(summary, f, indent=2)

    csv_rows = []
    for t in all_results:
        for op, info in t["operations"].items():
            row = {
                "tier_name": t["tier_name"],
                "dataset_type": t["dataset_type"],
                "nodes": t["nodes"],
                "edges": t["edges"],
                "partitions": t["shuffle_partitions"],
                "operation": op,
                "status": info.get("status", ""),
                "nx_algo_sec": info.get("nx_algo_sec", info.get("nx_graph_build_sec", "")),
                "spark_algo_sec": info.get("spark_algo_sec", info.get("spark_df_prep_sec", "")),
                "spark_collect_sec": info.get("spark_collect_sec", ""),
                "nx_peak_heap_mb": info.get("nx_peak_heap_mb", ""),
                "total_rss_mb": info.get("total_rss_mb", ""),
                "correctness_passed": info.get("correctness_passed", ""),
                "detail": info.get("correctness_detail", info.get("detail", "")),
            }
            csv_rows.append(row)
    pd.DataFrame(csv_rows).to_csv(out_dir / "scalability_benchmark_phase3_1.csv", index=False)
    print(f"\nSaved Phase 3.1 benchmark results to {out_dir}")
    return summary


if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser()
    parser.add_argument("--tier", type=str, default=None)
    parser.add_argument("--aggregate", action="store_true")
    args = parser.parse_args()
    if args.tier:
        run_single_tier_worker(args.tier)
    elif args.aggregate:
        out_dir = REPO_ROOT / "artifacts" / "benchmarks" / "phase3_1"
        tiers = ["real_npm_1k", "synthetic_1k", "synthetic_10k", "synthetic_100k", "synthetic_1m"]
        all_results = [json.loads((out_dir / f"tier_{t}.json").read_text(encoding="utf-8")) for t in tiers]
        summary = {
            "generated_at_utc": datetime.now(timezone.utc).isoformat(),
            "milestone": "Phase 3.1 Stabilization",
            "execution_mode": "local[*] (Single-machine multi-core; NOT a multi-node distributed cluster)",
            "spark_driver_memory": "1g",
            "tiers": all_results,
        }
        (out_dir / "scalability_benchmark_phase3_1.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")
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
                    "status": info.get("status", ""),
                    "nx_algo_sec": info.get("nx_algo_sec", info.get("nx_graph_build_sec", "")),
                    "spark_algo_sec": info.get("spark_algo_sec", info.get("spark_df_prep_sec", "")),
                    "spark_collect_sec": info.get("spark_collect_sec", ""),
                    "nx_peak_heap_mb": info.get("nx_peak_heap_mb", ""),
                    "total_rss_mb": info.get("total_rss_mb", ""),
                    "correctness_passed": info.get("correctness_passed", ""),
                    "detail": info.get("correctness_detail", info.get("detail", "")),
                })
        pd.DataFrame(csv_rows).to_csv(out_dir / "scalability_benchmark_phase3_1.csv", index=False)
        print(f"Aggregated {len(csv_rows)} rows into {out_dir}")
    else:
        run_phase3_1_benchmarks(include_1m=True)
