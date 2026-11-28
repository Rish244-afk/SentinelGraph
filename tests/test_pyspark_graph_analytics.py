"""Unit and Integration Tests for SentinelGraph PySpark Graph Analytics.

Validates:
1. Simple directed chain graph metrics (in-degree, PageRank, downstream reach).
2. Branching graph metrics.
3. Isolated node handling (zero degrees, zero reach, uniform dangling mass).
4. Cycle-safe downstream reachability on directed cycles.
5. Duplicate dependency edge collapsing.
6. Empty graph handling (0 nodes, 0 edges).
7. Deterministic tie-breaking on package_name ASC.
8. PageRank conservation (sum == 1.0, non-negative, finite).
9. Empirical parity verification against frozen NetworkX baseline (package_graph_metrics.csv).
"""

from __future__ import annotations

import os
import unittest
from pathlib import Path

from src.pyspark_pipeline.session import (
    _ensure_pyspark_imported,
    get_spark_session,
    stop_spark_session,
)

try:
    _ensure_pyspark_imported()
    import pyspark
    from pyspark.sql.types import (
        StringType,
        StructField,
        StructType,
    )
    from src.pyspark_pipeline.ingestion import load_all_datasets
    from src.pyspark_pipeline.graph_analytics import (
        compute_in_degree,
        compute_pagerank,
        compute_downstream_reachability,
        run_all_graph_analytics,
    )
    PYSPARK_AVAILABLE = True
except Exception:
    PYSPARK_AVAILABLE = False


@unittest.skipUnless(PYSPARK_AVAILABLE, "PySpark or Java environment not available")
class TestPySparkGraphAnalytics(unittest.TestCase):
    """Test suite validating PySpark graph analytics algorithms."""

    @classmethod
    def setUpClass(cls):
        """Create a shared SparkSession with local threading for fast test runs."""
        cls.spark = get_spark_session(
            app_name="SentinelGraph-Test-GraphAnalytics",
            master="local[2]",
            driver_memory="1g",
            extra_configs={"spark.sql.shuffle.partitions": "4"},
            log_level="ERROR",
        )
        cls.node_schema = StructType([StructField("package_name", StringType(), False)])
        cls.edge_schema = StructType([
            StructField("source_package", StringType(), False),
            StructField("dependency_name", StringType(), False),
            StructField("dependency_type", StringType(), False),
        ])

    @classmethod
    def tearDownClass(cls):
        """Stop the shared SparkSession."""
        if hasattr(cls, "spark"):
            stop_spark_session(cls.spark)

    def _create_synthetic_data(self, nodes, edges):
        """Helper to create small synthetic DataFrames."""
        nodes_df = self.spark.createDataFrame([(n,) for n in nodes], self.node_schema)
        edges_data = [(src, tgt, "dependencies") for src, tgt in edges]
        edges_df = self.spark.createDataFrame(edges_data, self.edge_schema)
        return nodes_df, edges_df

    def test_01_directed_chain(self):
        """A -> B -> C: A depends on B, B depends on C."""
        nodes = ["A", "B", "C"]
        edges = [("A", "B"), ("B", "C")]
        nodes_df, edges_df = self._create_synthetic_data(nodes, edges)

        # In-Degree: A=0, B=1, C=1
        in_deg = {r.package_name: r.in_degree for r in compute_in_degree(nodes_df, edges_df).collect()}
        self.assertEqual(in_deg["A"], 0)
        self.assertEqual(in_deg["B"], 1)
        self.assertEqual(in_deg["C"], 1)

        # Downstream Reach: A=0, B=1 (A reaches B), C=2 (A and B reach C)
        reach_df, meta = compute_downstream_reachability(nodes_df, edges_df)
        reach = {r.package_name: r.downstream_reach for r in reach_df.collect()}
        self.assertEqual(reach["A"], 0)
        self.assertEqual(reach["B"], 1)
        self.assertEqual(reach["C"], 2)

        # PageRank: mass flows from A -> B -> C, so C > B > A
        pr_df, pr_meta = compute_pagerank(nodes_df, edges_df, alpha=0.85, tol=1e-6)
        pr = {r.package_name: r.pagerank for r in pr_df.collect()}
        self.assertGreater(pr["C"], pr["B"])
        self.assertGreater(pr["B"], pr["A"])
        self.assertAlmostEqual(sum(pr.values()), 1.0, places=5)
        self.assertTrue(pr_meta["converged"])

    def test_02_branching_graph(self):
        """A -> C, B -> C: Both A and B depend directly on C."""
        nodes = ["A", "B", "C"]
        edges = [("A", "C"), ("B", "C")]
        nodes_df, edges_df = self._create_synthetic_data(nodes, edges)

        in_deg = {r.package_name: r.in_degree for r in compute_in_degree(nodes_df, edges_df).collect()}
        self.assertEqual(in_deg["C"], 2)
        self.assertEqual(in_deg["A"], 0)
        self.assertEqual(in_deg["B"], 0)

        reach_df, _ = compute_downstream_reachability(nodes_df, edges_df)
        reach = {r.package_name: r.downstream_reach for r in reach_df.collect()}
        self.assertEqual(reach["C"], 2)
        self.assertEqual(reach["A"], 0)
        self.assertEqual(reach["B"], 0)

    def test_03_isolated_nodes(self):
        """Verify isolated node D receives zero in-degree, zero reach, and valid PageRank."""
        nodes = ["A", "B", "D"]
        edges = [("A", "B")]
        nodes_df, edges_df = self._create_synthetic_data(nodes, edges)

        in_deg = {r.package_name: r.in_degree for r in compute_in_degree(nodes_df, edges_df).collect()}
        self.assertEqual(in_deg["D"], 0)

        reach_df, _ = compute_downstream_reachability(nodes_df, edges_df)
        reach = {r.package_name: r.downstream_reach for r in reach_df.collect()}
        self.assertEqual(reach["D"], 0)

        pr_df, _ = compute_pagerank(nodes_df, edges_df)
        pr = {r.package_name: r.pagerank for r in pr_df.collect()}
        self.assertGreater(pr["D"], 0.0)
        self.assertAlmostEqual(sum(pr.values()), 1.0, places=5)

    def test_04_cycle_safety_in_reachability(self):
        """Cycle: X -> Y -> Z -> X, with upstream branch W -> X."""
        nodes = ["W", "X", "Y", "Z"]
        edges = [("X", "Y"), ("Y", "Z"), ("Z", "X"), ("W", "X")]
        nodes_df, edges_df = self._create_synthetic_data(nodes, edges)

        reach_df, meta = compute_downstream_reachability(nodes_df, edges_df, max_depth=10)
        reach = {r.package_name: r.downstream_reach for r in reach_df.collect()}

        # For Z: X, Y, W reach Z. Z itself is strictly excluded. Total reach = 3.
        self.assertEqual(reach["Z"], 3)
        # For X: Y, Z, W reach X. Self excluded. Total reach = 3.
        self.assertEqual(reach["X"], 3)
        # For W: No package depends on W. Total reach = 0.
        self.assertEqual(reach["W"], 0)

    def test_05_duplicate_edges_collapsed(self):
        """Duplicate edges (A -> B declared twice) must be counted as 1 distinct edge."""
        nodes = ["A", "B"]
        edges = [("A", "B"), ("A", "B")]
        nodes_df, edges_df = self._create_synthetic_data(nodes, edges)

        in_deg = {r.package_name: r.in_degree for r in compute_in_degree(nodes_df, edges_df).collect()}
        self.assertEqual(in_deg["B"], 1)

    def test_06_empty_graph(self):
        """Empty graph (0 nodes) must return empty DataFrames without raising errors."""
        nodes_df = self.spark.createDataFrame([], self.node_schema)
        edges_df = self.spark.createDataFrame([], self.edge_schema)

        in_deg = compute_in_degree(nodes_df, edges_df)
        self.assertEqual(in_deg.count(), 0)

        pr_df, pr_meta = compute_pagerank(nodes_df, edges_df)
        self.assertEqual(pr_df.count(), 0)
        self.assertEqual(pr_meta["node_count"], 0)

        reach_df, reach_meta = compute_downstream_reachability(nodes_df, edges_df)
        self.assertEqual(reach_df.count(), 0)

    def test_07_deterministic_tie_breaking(self):
        """Packages with identical scores must break ties alphabetically by package_name ASC."""
        nodes = ["beta", "alpha", "gamma"]
        # All have 0 edges -> identical score 0
        nodes_df, edges_df = self._create_synthetic_data(nodes, [])

        in_deg_ranks = {
            r.package_name: r.rank_in_degree
            for r in compute_in_degree(nodes_df, edges_df).collect()
        }
        self.assertEqual(in_deg_ranks["alpha"], 1)
        self.assertEqual(in_deg_ranks["beta"], 2)
        self.assertEqual(in_deg_ranks["gamma"], 3)

    def test_08_empirical_baseline_parity(self):
        """Verify computed metrics on the 1,000-package corpus match frozen baseline top-5."""
        data_dir = Path("dataset_bundle/processed")
        if not (data_dir / "packages.csv").exists():
            self.skipTest("Frozen dataset_bundle not accessible for empirical test.")

        data = load_all_datasets(self.spark, data_dir, load_optional=True)
        res = run_all_graph_analytics(data.packages, data.dependencies, runtime_only=True)

        # Baseline In-Degree Top 5
        top_in = [
            (r.package_name, r.in_degree)
            for r in res.in_degree_df.orderBy("rank_in_degree").limit(5).collect()
        ]
        expected_in = [
            ("semver", 49),
            ("debug", 42),
            ("chalk", 41),
            ("minimatch", 29),
            ("commander", 25),
        ]
        self.assertEqual(top_in, expected_in)

        # Baseline Reach Top 5
        top_reach = [
            (r.package_name, r.downstream_reach)
            for r in res.reachability_df.orderBy("rank_downstream_reach").limit(5).collect()
        ]
        expected_reach = [
            ("picomatch", 96),
            ("ms", 84),
            ("minimatch", 82),
            ("debug", 81),
            ("semver", 67),
        ]
        self.assertEqual(top_reach, expected_reach)

        # Baseline PageRank Top 1
        top_pr = res.pagerank_df.orderBy("rank_pagerank").first()
        self.assertEqual(top_pr.package_name, "picomatch")
        self.assertAlmostEqual(top_pr.pagerank, 0.00861753, places=5)

    def test_09_scalable_in_degree_without_global_rank(self):
        """Verify compute_in_degree(..., include_rank=False) omits global Window ranking."""
        nodes = ["A", "B", "C", "D"]
        edges = [("A", "C"), ("B", "C"), ("C", "D")]
        nodes_df, edges_df = self._create_synthetic_data(nodes, edges)

        df = compute_in_degree(nodes_df, edges_df, include_rank=False)
        self.assertEqual(df.columns, ["package_name", "in_degree"])
        res = {r.package_name: r.in_degree for r in df.collect()}
        self.assertEqual(res, {"A": 0, "B": 0, "C": 2, "D": 1})

    def test_10_dataframe_pagerank_metadata_and_parity(self):
        """Verify DataFrame-based iterative PageRank metadata and NetworkX parity."""
        import networkx as nx
        nodes = ["A", "B", "C", "D"]
        edges = [("A", "B"), ("B", "C"), ("C", "A"), ("D", "A")]
        nodes_df, edges_df = self._create_synthetic_data(nodes, edges)

        pr_df, meta = compute_pagerank(nodes_df, edges_df, alpha=0.85, tol=1e-6, max_iter=100, include_rank=False)
        self.assertEqual(pr_df.columns, ["package_name", "pagerank"])
        self.assertEqual(meta["implementation"], "dataframe_iterative_local_checkpoint")
        self.assertTrue(meta["converged"])

        sp_pr = {r.package_name: r.pagerank for r in pr_df.collect()}
        G = nx.DiGraph()
        G.add_nodes_from(nodes)
        G.add_edges_from(edges)
        nx_pr = nx.pagerank(G, alpha=0.85, tol=1e-6, max_iter=100)
        for n in nodes:
            self.assertAlmostEqual(sp_pr[n], nx_pr[n], places=4)

    def test_11_bounded_multi_hop_reachability_vs_networkx(self):
        """Verify distributed DataFrame bounded multi-hop reachability matches exact NetworkX cutoff BFS."""
        import networkx as nx
        from src.pyspark_pipeline.graph_analytics import compute_bounded_reachability

        # Chain: N4 -> N3 -> N2 -> N1 -> N0 (plus cycle N1 -> N2)
        nodes = ["N0", "N1", "N2", "N3", "N4", "ISO"]
        edges = [("N4", "N3"), ("N3", "N2"), ("N2", "N1"), ("N1", "N0"), ("N1", "N2")]
        nodes_df, edges_df = self._create_synthetic_data(nodes, edges)

        br_df, meta = compute_bounded_reachability(nodes_df, edges_df, max_hops=3, include_rank=False)
        self.assertEqual(br_df.columns, ["package_name", "bounded_reach"])
        self.assertEqual(meta["implementation"], "dataframe_distributed_bounded_bfs")
        self.assertEqual(meta["max_hops"], 3)

        sp_map = {r.package_name: r.bounded_reach for r in br_df.collect()}
        # N0 reaches N1(1), N2(2), N3(3) -> 3; N4 is 4 hops away -> excluded!
        self.assertEqual(sp_map["N0"], 3)
        self.assertEqual(sp_map["ISO"], 0)

        g = nx.DiGraph()
        g.add_nodes_from(nodes)
        g.add_edges_from(edges)
        rev = g.reverse(copy=False)
        for n in nodes:
            nx_cnt = len(nx.single_source_shortest_path_length(rev, n, cutoff=3)) - 1
            self.assertEqual(sp_map[n], nx_cnt)


if __name__ == "__main__":
    unittest.main()
