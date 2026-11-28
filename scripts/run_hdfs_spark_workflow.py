"""End-to-end HDFS <-> PySpark graph analytics workflow for SentinelGraph.

Demonstrates:
1. Writing canonical dependency graph inputs (nodes & edges) to configured storage (HDFS or local).
2. Reading them back with PySpark.
3. Executing distributed graph analytics (in-degree, PageRank, bounded multi-hop reachability).
4. Writing resulting metrics back to storage in Parquet format.
5. Reading back and verifying the persisted output.

Usage (HDFS):
    $env:SENTINELGRAPH_STORAGE_BACKEND = "hdfs"
    $env:SENTINELGRAPH_HDFS_URI = "hdfs://localhost:9000"
    python scripts/run_hdfs_spark_workflow.py
"""

from __future__ import annotations

import argparse
import json
import logging
from pathlib import Path
from typing import Any, Dict

from src.pyspark_pipeline.graph_analytics import (
    compute_bounded_reachability,
    compute_in_degree,
    compute_pagerank,
)
from src.pyspark_pipeline.ingestion import DEPENDENCIES_SCHEMA, PACKAGES_SCHEMA
from src.pyspark_pipeline.session import get_spark_session, stop_spark_session
from src.storage import StorageConfig, get_storage_backend

REPO_ROOT = Path(__file__).resolve().parents[1]
logger = logging.getLogger("sentinelgraph.hdfs_workflow")


def run_workflow(
    data_dir: Path,
    max_hops: int = 3,
    output_prefix: str = "analytics_demo",
) -> Dict[str, Any]:
    cfg = StorageConfig.from_env_and_dict()
    backend = get_storage_backend(cfg)

    spark = get_spark_session(
        app_name="SentinelGraph-Storage-Workflow",
        master="local[2]",
        driver_memory="512m",
        extra_configs={"spark.sql.shuffle.partitions": "4"},
        log_level="ERROR",
    )

    try:
        # 1. Load local canonical CSVs and write representative dataset to configured backend as Parquet
        pkg_csv = str(data_dir / "packages.csv")
        dep_csv = str(data_dir / "dependencies.csv")
        pkgs_local = spark.read.option("header", "true").schema(PACKAGES_SCHEMA).csv(pkg_csv)
        deps_local = spark.read.option("header", "true").schema(DEPENDENCIES_SCHEMA).csv(dep_csv)

        nodes_rel = f"{output_prefix}/input/packages.parquet"
        edges_rel = f"{output_prefix}/input/dependencies.parquet"
        nodes_uri = backend.write_dataframe(pkgs_local, nodes_rel, fmt="parquet", mode="overwrite")
        edges_uri = backend.write_dataframe(deps_local, edges_rel, fmt="parquet", mode="overwrite")

        # 2. Read back from configured backend using Spark
        pkgs_df = backend.read_dataframe(spark, nodes_rel, fmt="parquet")
        deps_df = backend.read_dataframe(spark, edges_rel, fmt="parquet")

        # 3. Perform graph analytics
        in_deg_df = compute_in_degree(pkgs_df, deps_df, include_rank=False)
        pr_df, pr_meta = compute_pagerank(pkgs_df, deps_df, max_iter=20, include_rank=False)
        reach_df, reach_meta = compute_bounded_reachability(
            pkgs_df, deps_df, max_hops=max_hops, include_rank=False
        )

        combined = (
            in_deg_df.join(pr_df, "package_name")
            .join(reach_df, "package_name")
        )

        # 4. Write resulting dataset back to storage
        out_rel = f"{output_prefix}/output/graph_metrics.parquet"
        out_uri = backend.write_dataframe(combined, out_rel, fmt="parquet", mode="overwrite")

        # 5. Read back output and verify contents
        verified_df = backend.read_dataframe(spark, out_rel, fmt="parquet")
        row_count = verified_df.count()
        top_rows = [r.asDict() for r in verified_df.orderBy(verified_df.in_degree.desc()).limit(5).collect()]

        return {
            "backend": backend.backend_name,
            "nodes_uri": nodes_uri,
            "edges_uri": edges_uri,
            "output_uri": out_uri,
            "verified_row_count": row_count,
            "pagerank_meta": pr_meta,
            "bounded_reach_meta": reach_meta,
            "top_5_by_in_degree": top_rows,
        }
    finally:
        stop_spark_session(spark)


def main() -> None:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
    parser = argparse.ArgumentParser(description="SentinelGraph HDFS/Local Spark workflow")
    parser.add_argument("--data-dir", type=Path, default=REPO_ROOT / "dataset_bundle" / "processed")
    parser.add_argument("--max-hops", type=int, default=3)
    parser.add_argument("--output-prefix", type=str, default="analytics_demo")
    args = parser.parse_args()

    result = run_workflow(args.data_dir, max_hops=args.max_hops, output_prefix=args.output_prefix)
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
