"""Phase 5 Scalability Benchmark: Distributed In-Degree, PageRank, and Bounded Multi-Hop Reachability.

Preserves all historical benchmark artifacts in artifacts/benchmarks/ and artifacts/benchmarks/phase3_1/.
Writes new results to artifacts/benchmarks/phase5/.
"""

from __future__ import annotations

import json
import logging
import os
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List

import networkx as nx
import psutil

from src.pyspark_pipeline.graph_analytics import (
    compute_bounded_reachability,
    compute_in_degree,
    compute_pagerank,
)
from src.pyspark_pipeline.session import get_spark_session, stop_spark_session

REPO_ROOT = Path(__file__).resolve().parents[1]
PHASE3_1_DATASETS = REPO_ROOT / "artifacts" / "benchmarks" / "datasets"
OUT_DIR = REPO_ROOT / "artifacts" / "benchmarks" / "phase5"

logger = logging.getLogger("sentinelgraph.benchmark_phase5")


def _rss_mb() -> float:
    return round(psutil.Process(os.getpid()).memory_info().rss / (1024 * 1024), 2)


def _nx_bounded_reach(g: nx.DiGraph, max_hops: int) -> Dict[str, int]:
    rev = g.reverse(copy=False)
    out: Dict[str, int] = {}
    for n in rev.nodes():
        lengths = nx.single_source_shortest_path_length(rev, n, cutoff=max_hops)
        out[n] = len(lengths) - 1
    return out


def run_tier(tier_name: str, dataset_type: str, parquet_dir: Path, partitions: int, max_hops: int = 3, run_nx: bool = True) -> Dict[str, Any]:
    nodes_pq = str(parquet_dir / "nodes.parquet")
    edges_pq = str(parquet_dir / "edges.parquet")

    spark = get_spark_session(
        app_name=f"SentinelGraph-Phase5-{tier_name}",
        master="local[4]",
        driver_memory="1g",
        extra_configs={
            "spark.sql.shuffle.partitions": str(partitions),
            "spark.driver.extraJavaOptions": "-XX:+UseSerialGC",
        },
        log_level="ERROR",
    )

    tier_res: Dict[str, Any] = {
        "tier_name": tier_name,
        "dataset_type": dataset_type,
        "execution_engine": "PySpark local[4] (1g driver)",
        "partitions": partitions,
        "max_hops_bounded_reach": max_hops,
        "operations": {},
    }

    try:
        nodes_df = spark.read.parquet(nodes_pq).cache()
        edges_df = spark.read.parquet(edges_pq).cache()
        n_nodes = nodes_df.count()
        n_edges = edges_df.count()
        tier_res["nodes"] = n_nodes
        tier_res["edges"] = n_edges

        nx_g = None
        if run_nx:
            g = nx.DiGraph()
            for r in nodes_df.select("package_name").toLocalIterator():
                g.add_node(r.package_name)
            for r in edges_df.select("source_package", "dependency_name").toLocalIterator():
                g.add_edge(r.source_package, r.dependency_name)
            nx_g = g

        # 1. In-degree (distributed groupBy/join, include_rank=False)
        t0 = time.perf_counter()
        indeg_df = compute_in_degree(nodes_df, edges_df, runtime_only=False, include_rank=False)
        indeg_count = indeg_df.count()
        t_indeg = round(time.perf_counter() - t0, 4)
        parity_indeg = "N/A (NX skipped)"
        if nx_g is not None:
            sp_map = {r.package_name: r.in_degree for r in indeg_df.collect()}
            max_diff = max(abs(sp_map[n] - nx_g.in_degree(n)) for n in nx_g.nodes())
            parity_indeg = f"max_abs_diff={max_diff}"
        tier_res["operations"]["in_degree"] = {
            "status": "COMPLETED",
            "rows": indeg_count,
            "execution_time_s": t_indeg,
            "python_rss_mb": _rss_mb(),
            "correctness": parity_indeg,
        }

        # 2. PageRank (max_iter=15, include_rank=False)
        t0 = time.perf_counter()
        pr_df, pr_meta = compute_pagerank(nodes_df, edges_df, max_iter=15, runtime_only=False, include_rank=False)
        pr_count = pr_df.count()
        t_pr = round(time.perf_counter() - t0, 4)
        tier_res["operations"]["pagerank"] = {
            "status": "COMPLETED",
            "rows": pr_count,
            "iterations": pr_meta["iterations_completed"],
            "execution_time_s": t_pr,
            "python_rss_mb": _rss_mb(),
        }

        # 3. Bounded multi-hop reachability (max_hops=3)
        t0 = time.perf_counter()
        br_df, br_meta = compute_bounded_reachability(
            nodes_df, edges_df, max_hops=max_hops, runtime_only=False, include_rank=False
        )
        br_count = br_df.count()
        t_br = round(time.perf_counter() - t0, 4)
        parity_br = "N/A (NX skipped)"
        if nx_g is not None:
            nx_br = _nx_bounded_reach(nx_g, max_hops)
            sp_br = {r.package_name: r.bounded_reach for r in br_df.collect()}
            max_diff = max(abs(sp_br[n] - nx_br[n]) for n in nx_g.nodes())
            parity_br = f"max_abs_diff={max_diff} (exact within {max_hops} hops)"
        tier_res["operations"]["bounded_reachability"] = {
            "status": "COMPLETED",
            "rows": br_count,
            "max_hops": max_hops,
            "hops_executed": br_meta["hops_executed"],
            "execution_time_s": t_br,
            "python_rss_mb": _rss_mb(),
            "correctness": parity_br,
        }
    finally:
        stop_spark_session(spark)

    return tier_res


def main() -> None:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    tiers: List[Dict[str, Any]] = []
    configs = [
        ("real_npm_1k", "REAL", PHASE3_1_DATASETS / "real_npm_1k", 4, True),
        ("synthetic_10k", "SYNTHETIC", PHASE3_1_DATASETS / "synthetic_10k", 4, True),
        ("synthetic_100k", "SYNTHETIC", PHASE3_1_DATASETS / "synthetic_100k", 8, False),
    ]
    for name, dtype, pdir, parts, run_nx in configs:
        if not (pdir / "nodes.parquet").exists():
            logger.warning("Skipping %s: parquet not found at %s", name, pdir)
            continue
        logger.info("Running Phase 5 benchmark tier: %s", name)
        res = run_tier(name, dtype, pdir, parts, max_hops=3, run_nx=run_nx)
        tiers.append(res)

    out = {
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "execution_mode": "local[4] (Single-machine multi-core; NOT a multi-node cluster)",
        "memory_metric_note": "python_rss_mb measures psutil Python driver RSS; JVM heap is configured at 1g.",
        "tiers": tiers,
    }
    out_path = OUT_DIR / "phase5_scalability_results.json"
    out_path.write_text(json.dumps(out, indent=2), encoding="utf-8")
    print(json.dumps(out, indent=2))


if __name__ == "__main__":
    main()
