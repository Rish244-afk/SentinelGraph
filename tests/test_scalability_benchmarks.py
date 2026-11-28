"""Unit and integration tests for SentinelGraph Phase 3 Scalability Benchmarks."""

from __future__ import annotations

import json
import sys
import tempfile
import unittest
from pathlib import Path

import pyarrow.parquet as pq

REPO_ROOT = Path(__file__).resolve().parents[1]
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from scripts.benchmark_scalability import (
    benchmark_tier,
    generate_synthetic_dag_parquet,
    prepare_real_npm_1k_parquet,
)
from src.pyspark_pipeline.session import (
    _ensure_pyspark_imported,
    get_spark_session,
    stop_spark_session,
)

try:
    _ensure_pyspark_imported()
    PYSPARK_AVAILABLE = True
except Exception:
    PYSPARK_AVAILABLE = False


class TestScalabilityBenchmarkGenerators(unittest.TestCase):
    """Test real and synthetic Parquet graph generators."""

    def test_real_npm_1k_parquet_exact_dimensions(self):
        with tempfile.TemporaryDirectory() as tmp:
            nodes_pq, edges_pq, n_nodes, n_edges = prepare_real_npm_1k_parquet(Path(tmp))
            self.assertTrue(nodes_pq.exists())
            self.assertTrue(edges_pq.exists())
            self.assertEqual(n_nodes, 1000)
            self.assertEqual(n_edges, 2223)

    def test_synthetic_dag_parquet_determinism_and_acyclic(self):
        with tempfile.TemporaryDirectory() as tmp1, tempfile.TemporaryDirectory() as tmp2:
            _, edges_pq1, n1, e1 = generate_synthetic_dag_parquet(500, Path(tmp1), seed=42)
            _, edges_pq2, n2, e2 = generate_synthetic_dag_parquet(500, Path(tmp2), seed=42)
            self.assertEqual(n1, 500)
            self.assertEqual(n2, 500)
            self.assertEqual(e1, e2)
            tbl1 = pq.read_table(edges_pq1)
            srcs = tbl1["source_package"].to_pylist()
            tgts = tbl1["dependency_name"].to_pylist()
            for s, t in zip(srcs, tgts):
                self.assertNotEqual(s, t)
                self.assertGreater(s, t)  # Acyclic DAG property


@unittest.skipUnless(PYSPARK_AVAILABLE, "PySpark not available")
class TestScalabilityBenchmarkExecution(unittest.TestCase):
    """Test end-to-end NetworkX vs PySpark benchmark parity on a small synthetic graph."""

    @classmethod
    def setUpClass(cls):
        cls.spark = get_spark_session(
            app_name="SentinelGraph-Test-Bench",
            master="local[2]",
            driver_memory="1g",
            extra_configs={"spark.sql.shuffle.partitions": "2"},
            log_level="ERROR",
        )

    @classmethod
    def tearDownClass(cls):
        stop_spark_session(cls.spark)

    def test_benchmark_tier_parity_small(self):
        with tempfile.TemporaryDirectory() as tmp:
            nodes_pq, edges_pq, n_nodes, n_edges = generate_synthetic_dag_parquet(150, Path(tmp), seed=7)
            res = benchmark_tier(
                tier_name="test_syn_150",
                dataset_type="SYNTHETIC",
                nodes_pq=nodes_pq,
                edges_pq=edges_pq,
                spark=self.spark,
                shuffle_partitions=2,
                run_pagerank=True,
                run_reachability=True,
            )
            self.assertEqual(res["dataset_type"], "SYNTHETIC")
            self.assertEqual(res["nodes"], 150)
            self.assertEqual(res["edges"], n_edges)
            self.assertTrue(res["operations"]["in_degree"]["correctness_passed"])
            self.assertTrue(res["operations"]["pagerank"]["correctness_passed"])
            self.assertTrue(res["operations"]["reachability_all_pairs"]["correctness_passed"])


if __name__ == "__main__":
    unittest.main()
