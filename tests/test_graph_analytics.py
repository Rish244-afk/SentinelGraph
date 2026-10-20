"""
Unit and integration tests for SentinelGraph Phase 3 Baseline Graph Analytics.
Validates:
- Edge direction and degree calculations on synthetic graphs
- Cycle-safe downstream impact traversal and self-exclusion
- Disconnected and isolated node metrics
- Deterministic PageRank reproducibility and sum conservation
- 1:1 join integrity with collected package versions and OSV vulnerability labels
- Separation of collection failures (QUERY_FAILED) from the 1,000 metrics table
- Production artifacts integrity and validation report PASS status
"""
import os
import csv
import unittest
from pathlib import Path
import networkx as nx
from src.graph.pagerank import compute_pagerank, compute_pagerank_with_metadata
from src.graph.graph_analytics import (
    GraphAnalyticsEngine,
    run_graph_analytics,
    compute_reversed_downstream_reach,
    calculate_distribution_percentiles,
    categorize_reachability_tier
)


class TestGraphAnalyticsSynthetic(unittest.TestCase):
    """Synthetic unit tests for deterministic graph algorithms."""

    def test_synthetic_edge_direction_and_degrees(self):
        """A -> B means A declares dependency on B. Verifies in/out degree interpretation."""
        G = nx.DiGraph()
        # A depends on B and C; B depends on C; D is isolated
        G.add_edge("A", "B")
        G.add_edge("A", "C")
        G.add_edge("B", "C")
        G.add_node("D")

        # In-degree (who depends on node)
        self.assertEqual(G.in_degree("A"), 0)
        self.assertEqual(G.in_degree("B"), 1)  # A depends on B
        self.assertEqual(G.in_degree("C"), 2)  # A and B depend on C
        self.assertEqual(G.in_degree("D"), 0)

        # Out-degree (who node depends on)
        self.assertEqual(G.out_degree("A"), 2)
        self.assertEqual(G.out_degree("B"), 1)
        self.assertEqual(G.out_degree("C"), 0)
        self.assertEqual(G.out_degree("D"), 0)

    def test_synthetic_downstream_reach_and_cycle_handling(self):
        """
        Cycle-safe traversal: reversed BFS terminates on cycles and excludes the target itself.
        Graph structure:
          Cycle: X -> Y -> Z -> X
          Upstream chain: T -> W -> X
        """
        G = nx.DiGraph()
        G.add_edge("X", "Y")
        G.add_edge("Y", "Z")
        G.add_edge("Z", "X")
        G.add_edge("W", "X")
        G.add_edge("T", "W")

        reach_results = compute_reversed_downstream_reach(G)

        # For node Z:
        # Since X depends on Z (via Z -> X in reverse), Y depends on Z,
        # W depends on X, T depends on W:
        # Upstream dependents of Z: X, Y, W, T (4 nodes).
        # Self Z is strictly excluded.
        z_count, z_depth, direct_z = reach_results["Z"]
        self.assertEqual(z_count, 4)
        self.assertNotIn("Z", direct_z)

        # For node W:
        # Only T depends on W
        w_count, w_depth, direct_w = reach_results["W"]
        self.assertEqual(w_count, 1)
        self.assertEqual(w_depth, 1)
        self.assertEqual(direct_w, ["T"])

        # For node T:
        # No package depends on T
        t_count, t_depth, direct_t = reach_results["T"]
        self.assertEqual(t_count, 0)
        self.assertEqual(t_depth, 0)
        self.assertEqual(direct_t, [])

    def test_synthetic_isolated_nodes(self):
        """Isolated nodes must have 0 degrees and 0 downstream reach."""
        G = nx.DiGraph()
        G.add_node("ISOLATED_A")
        G.add_node("ISOLATED_B")

        reach = compute_reversed_downstream_reach(G)
        self.assertEqual(reach["ISOLATED_A"], (0, 0, []))
        self.assertEqual(reach["ISOLATED_B"], (0, 0, []))

    def test_synthetic_pagerank_determinism_and_positivity(self):
        """PageRank must be strictly deterministic, positive, and sum to 1.0."""
        G = nx.DiGraph()
        G.add_edges_from([("A", "B"), ("B", "C"), ("C", "A"), ("D", "A")])

        pr1 = compute_pagerank(G, alpha=0.85, max_iter=200, tol=1e-06)
        pr2 = compute_pagerank(G, alpha=0.85, max_iter=200, tol=1e-06)

        for k in pr1:
            self.assertEqual(pr1[k], pr2[k])
            self.assertGreater(pr1[k], 0.0)

        self.assertAlmostEqual(sum(pr1.values()), 1.0, places=6)

    def test_pagerank_convergence_and_failure(self):
        """PageRank converges within max_iter and raises PowerIterationFailedConvergence when exhausted."""
        G = nx.DiGraph()
        G.add_edges_from([("A", "B"), ("B", "C"), ("C", "A")])

        scores, meta = compute_pagerank_with_metadata(G, alpha=0.85, max_iter=200, tol=1e-06)
        self.assertTrue(meta["converged"])
        self.assertLess(meta["iterations_completed"], 200)
        self.assertLess(meta["final_l1_error"], len(G) * 1e-06)

        # Force failure on asymmetric graph with max_iter=1 and tight tol
        G_asym = nx.DiGraph([("A", "B"), ("B", "C")])
        with self.assertRaises(nx.PowerIterationFailedConvergence):
            compute_pagerank(G_asym, alpha=0.85, max_iter=1, tol=1e-12)

    def test_pagerank_dangling_nodes_mass_conservation(self):
        """Dangling nodes (out_degree=0) redistribute mass properly and conserve total probability = 1.0."""
        G = nx.DiGraph()
        # A and B point to C; C has out-degree 0 (dangling)
        G.add_edge("A", "C")
        G.add_edge("B", "C")

        scores, meta = compute_pagerank_with_metadata(G, alpha=0.85, max_iter=200, tol=1e-06)
        self.assertEqual(meta["dangling_node_count"], 1)
        self.assertAlmostEqual(sum(scores.values()), 1.0, places=6)
        # All nodes must receive non-zero score due to dangling teleportation
        for node in ("A", "B", "C"):
            self.assertGreater(scores[node], 0.0)

    def test_pagerank_directionality_citation_flow(self):
        """
        Edge directionality semantics:
        Edge A -> B signifies A depends on B.
        PageRank mass flows from A to B; therefore, dependee B accumulates higher score than dependent A.
        """
        G = nx.DiGraph()
        # 10 packages depend on CORE_LIB; CORE_LIB depends on nothing
        for i in range(10):
            G.add_edge(f"pkg_{i}", "CORE_LIB")

        scores = compute_pagerank(G, alpha=0.85, max_iter=200, tol=1e-06)
        self.assertAlmostEqual(sum(scores.values()), 1.0, places=6)
        for i in range(10):
            self.assertGreater(scores["CORE_LIB"], scores[f"pkg_{i}"])

    def test_pagerank_analytical_small_graph_ground_truth(self):
        """
        Compares compute_pagerank against exact analytical solution on asymmetric dangling graph.
        Graph: A -> B, C -> B (B is dangling). N = 3, alpha = 0.85.
        Analytical steady state:
          x_A = 1 / (3 + 2*alpha) = 1 / 4.7 = 10 / 47 ≈ 0.21276596
          x_C = 1 / (3 + 2*alpha) = 10 / 47 ≈ 0.21276596
          x_B = 1 - 2*x_A = 27 / 47 ≈ 0.57446809
        """
        G = nx.DiGraph()
        G.add_edge("A", "B")
        G.add_edge("C", "B")

        scores = compute_pagerank(G, alpha=0.85, max_iter=200, tol=1e-06)
        exact_A = 10.0 / 47.0
        exact_B = 27.0 / 47.0
        exact_C = 10.0 / 47.0

        # At default tol=1e-6 (L1 residual < 3e-6), values agree within 1e-5
        self.assertAlmostEqual(scores["A"], exact_A, places=5)
        self.assertAlmostEqual(scores["B"], exact_B, places=5)
        self.assertAlmostEqual(scores["C"], exact_C, places=5)
        self.assertAlmostEqual(sum(scores.values()), 1.0, places=6)

        # High precision check with tighter tolerance
        scores_tight = compute_pagerank(G, alpha=0.85, max_iter=200, tol=1e-10)
        self.assertAlmostEqual(scores_tight["A"], exact_A, places=9)
        self.assertAlmostEqual(scores_tight["B"], exact_B, places=9)
        self.assertAlmostEqual(scores_tight["C"], exact_C, places=9)

    def test_reachability_tier_boundaries_heuristic(self):
        """
        Boundary tests for categorize_reachability_tier:
        Verifies:
        - zero reach: (0, 0) -> ZERO
        - direct-only reach: (5, 5), (15, 15) -> DIRECT_ONLY
        - boundary 10: (10, 2) -> CASCADE_LOW
        - boundary 11: (11, 2) -> CASCADE_MEDIUM
        - boundary 50: (50, 5) -> CASCADE_MEDIUM
        - boundary 51: (51, 5) -> CASCADE_HIGH

        NOTE: These thresholds are heuristic structural groupings, NOT validated security severity ratings.
        """
        # 1. Zero reach (no dependent packages)
        self.assertEqual(categorize_reachability_tier(0, 0), "ZERO")
        self.assertEqual(categorize_reachability_tier(0, 5), "ZERO")

        # 2. Direct-only reach (reach equals direct in-degree)
        self.assertEqual(categorize_reachability_tier(1, 1), "DIRECT_ONLY")
        self.assertEqual(categorize_reachability_tier(5, 5), "DIRECT_ONLY")
        self.assertEqual(categorize_reachability_tier(10, 10), "DIRECT_ONLY")
        self.assertEqual(categorize_reachability_tier(15, 15), "DIRECT_ONLY")
        self.assertEqual(categorize_reachability_tier(60, 60), "DIRECT_ONLY")

        # 3. Boundary 10 (reach > direct and reach <= 10 -> CASCADE_LOW)
        self.assertEqual(categorize_reachability_tier(10, 2), "CASCADE_LOW")
        self.assertEqual(categorize_reachability_tier(10, 9), "CASCADE_LOW")
        self.assertEqual(categorize_reachability_tier(2, 1), "CASCADE_LOW")

        # 4. Boundary 11 (reach > direct and reach == 11 -> CASCADE_MEDIUM)
        self.assertEqual(categorize_reachability_tier(11, 2), "CASCADE_MEDIUM")
        self.assertEqual(categorize_reachability_tier(11, 10), "CASCADE_MEDIUM")

        # 5. Boundary 50 (reach > direct and reach == 50 -> CASCADE_MEDIUM)
        self.assertEqual(categorize_reachability_tier(50, 5), "CASCADE_MEDIUM")
        self.assertEqual(categorize_reachability_tier(50, 49), "CASCADE_MEDIUM")

        # 6. Boundary 51 (reach > direct and reach == 51 -> CASCADE_HIGH)
        self.assertEqual(categorize_reachability_tier(51, 5), "CASCADE_HIGH")
        self.assertEqual(categorize_reachability_tier(100, 10), "CASCADE_HIGH")

    def test_distribution_percentiles_calculation(self):
        """Percentile helper calculates min, median, and max correctly."""
        vals = [10.0, 20.0, 30.0, 40.0, 50.0]
        res = calculate_distribution_percentiles(vals)
        self.assertEqual(res["min"], 10.0)
        self.assertEqual(res["median"], 30.0)
        self.assertEqual(res["mean"], 30.0)
        self.assertEqual(res["max"], 50.0)


class TestGraphAnalyticsProduction(unittest.TestCase):
    """Integration tests on actual production artifacts generated for SentinelGraph."""

    @classmethod
    def setUpClass(cls):
        cls.bundle_dir = Path(r"E:\SentinelGraph\dataset_bundle")
        cls.engine = GraphAnalyticsEngine(dataset_bundle_dir=str(cls.bundle_dir))
        cls.engine.load_inputs()
        cls.engine.run_analytics()
        cls.engine.compute_summary()

    def test_package_graph_metrics_row_count(self):
        """Exactly 1,000 package rows in package_graph_metrics.csv matching 1:1 with package_versions.csv."""
        self.assertEqual(len(self.engine.package_metrics_rows), 1000)

        versions_path = self.bundle_dir / "processed" / "package_versions.csv"
        with open(versions_path, "r", encoding="utf-8-sig") as f:
            expected_pkgs = {r["package_name"].lower(): r["version"] for r in csv.DictReader(f)}

        for r in self.engine.package_metrics_rows:
            pkg = r["package_name"]
            self.assertIn(pkg, expected_pkgs)
            self.assertEqual(r["collected_version"], expected_pkgs[pkg])

    def test_vulnerability_join_integrity(self):
        """Vulnerability assessment join must preserve exactly 6 positive matches without altering row count."""
        matched = [r for r in self.engine.package_metrics_rows if r["vulnerability_assessment_status"] == "MATCHED_VULNERABILITY"]
        no_match = [r for r in self.engine.package_metrics_rows if r["vulnerability_assessment_status"] == "NO_KNOWN_MATCH"]

        self.assertEqual(len(matched), 6)
        self.assertEqual(len(no_match), 994)

        matched_names = {r["package_name"] for r in matched}
        expected_vuln = {"hapi", "urllib", "hoek", "request", "node-forge", "ammo"}
        self.assertEqual(matched_names, expected_vuln)

        # Confirm 404 query failures are excluded from this 1,000 collected packages table
        failed_names = {"@typescript/native", "@repo/tsconfig"}
        for r in self.engine.package_metrics_rows:
            self.assertNotIn(r["package_name"], failed_names)

    def test_downstream_monotonicity_over_in_degree(self):
        """For every node, downstream reach count must be >= direct in-degree."""
        for r in self.engine.package_metrics_rows:
            pkg = r["package_name"]
            in_deg = r["in_degree_runtime"]
            downstream = r["downstream_dependents_count_runtime"]
            self.assertGreaterEqual(
                downstream, in_deg,
                f"Downstream count {downstream} is less than direct in-degree {in_deg} for {pkg}"
            )

    def test_pagerank_conservation_and_positivity(self):
        """PageRank runtime scores must be strictly positive and sum to 1.0 within tolerance."""
        pr_sum = sum(r["pagerank_runtime"] for r in self.engine.package_metrics_rows)
        self.assertAlmostEqual(pr_sum, 1.0, places=4)

        for r in self.engine.package_metrics_rows:
            self.assertGreater(r["pagerank_runtime"], 0.0)
            self.assertGreaterEqual(r["betweenness_centrality_runtime"], 0.0)

    def test_downstream_impact_table_parity(self):
        """downstream_impact.csv has exactly 1,000 rows and matches metrics table."""
        self.assertEqual(len(self.engine.downstream_impact_rows), 1000)

        for m_row, d_row in zip(self.engine.package_metrics_rows, self.engine.downstream_impact_rows):
            self.assertEqual(m_row["package_name"], d_row["package_name"])
            self.assertEqual(m_row["downstream_dependents_count_runtime"], d_row["downstream_dependents_count_runtime"])
            self.assertEqual(m_row["downstream_max_depth_runtime"], d_row["downstream_max_depth_runtime"])

    def test_analytics_validation_report_all_pass(self):
        """All 11 checks in graph_analytics_validation_report.csv must have status PASS."""
        val_summary = self.engine.validate_analytics()
        self.assertEqual(val_summary["total_checks"], 11)
        self.assertEqual(val_summary["failed_checks"], 0)
        self.assertEqual(val_summary["passed_checks"], 11)


if __name__ == "__main__":
    unittest.main()
