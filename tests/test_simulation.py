"""
Unit and integration tests for SentinelGraph Phase 6.0 Simulation Engine.

Tests:
1. Correct edge orientation and downstream reachability traversal.
2. Hypothetical edge-removal effects, metrics, and deltas.
3. Hypothetical node-removal effects, incident edge pruning, and deltas.
4. Graph-copy isolation and preservation of baseline input graphs.
5. Informative exception handling for unknown nodes and edges.
6. Directed cycle handling and cycle severance.
7. Disconnected graphs, isolates, and empty graphs.
8. Deterministic reproducibility across repeated runs.
9. Scenario definition validation and error cases.
10. MultiDiGraph parallel edge removal semantics.
11. Production artifact existence, schema validation, and validation report PASS status.
"""

import csv
import json
import tempfile
import unittest
from pathlib import Path
from typing import Dict, List, Set, Tuple

import networkx as nx

from src.simulation.simulation_engine import (
    DependencySimulationEngine,
    ScenarioDefinition,
    ScenarioType,
    GraphStateMetrics,
    ScenarioDelta,
    AffectedNodeRecord,
    SimulationScenarioResult,
    SimulationError,
    NodeNotFoundError,
    EdgeNotFoundError,
    InvalidScenarioError,
)


class TestSimulationSynthetic(unittest.TestCase):
    """Unit tests using small, hand-constructed synthetic graphs."""

    def setUp(self) -> None:
        self.engine = DependencySimulationEngine()

    def test_synthetic_edge_orientation_and_reachability(self) -> None:
        """
        Tests edge orientation semantics:
        A -> B means A declares dependency on B.
        Downstream reachability of B must include A (A depends on B).
        """
        # Graph: A -> B -> C; D -> B
        G = nx.DiGraph()
        G.add_edge("A", "B")
        G.add_edge("B", "C")
        G.add_edge("D", "B")
        G.add_node("E")  # Isolate

        metrics = self.engine.calculate_graph_metrics(G, graph_view="test_synth")

        # In-degrees (who depends on node)
        self.assertEqual(metrics.node_metrics["A"]["in_degree"], 0)
        self.assertEqual(metrics.node_metrics["B"]["in_degree"], 2)  # A, D
        self.assertEqual(metrics.node_metrics["C"]["in_degree"], 1)  # B
        self.assertEqual(metrics.node_metrics["E"]["in_degree"], 0)

        # Out-degrees (dependencies declared)
        self.assertEqual(metrics.node_metrics["A"]["out_degree"], 1)
        self.assertEqual(metrics.node_metrics["B"]["out_degree"], 1)
        self.assertEqual(metrics.node_metrics["C"]["out_degree"], 0)

        # Downstream reachability:
        # C is depended upon by B (1 hop) and A, D (2 hops) -> 3 dependents
        self.assertEqual(metrics.node_metrics["C"]["downstream_reach"], 3)
        self.assertEqual(metrics.node_metrics["C"]["max_depth"], 2)
        self.assertEqual(metrics.node_metrics["C"]["direct_dependents"], ["B"])

        # B is depended upon by A and D -> 2 dependents
        self.assertEqual(metrics.node_metrics["B"]["downstream_reach"], 2)
        self.assertEqual(metrics.node_metrics["B"]["max_depth"], 1)
        self.assertEqual(sorted(metrics.node_metrics["B"]["direct_dependents"]), ["A", "D"])

        # A has no dependents -> 0
        self.assertEqual(metrics.node_metrics["A"]["downstream_reach"], 0)

        # Self-exclusion: origin node is never counted in its downstream reach
        for n in G.nodes():
            self.assertNotIn(n, metrics.node_metrics[n]["direct_dependents"])

    def test_synthetic_edge_removal_effects(self) -> None:
        """
        Tests hypothetical edge removal A -> B:
        - Node count is strictly invariant (delta_nodes == 0).
        - Edge count decreases by 1.
        - Out-degree of A drops by 1; in-degree of B drops by 1.
        - Reachability of downstream targets decreases accordingly.
        """
        # Chain: A -> B -> C -> D
        G = nx.DiGraph()
        G.add_edge("A", "B")
        G.add_edge("B", "C")
        G.add_edge("C", "D")

        # Prior to removal: D has downstream reach = 3 (A, B, C)
        pre_metrics = self.engine.calculate_graph_metrics(G)
        self.assertEqual(pre_metrics.node_metrics["D"]["downstream_reach"], 3)

        # Sever edge B -> C
        result = self.engine.simulate_edge_removal(
            base_graph=G,
            source_package="B",
            target_package="C",
            scenario_id="TEST_EDGE_B_C"
        )

        self.assertEqual(result.execution_status, "SUCCESS")
        self.assertEqual(result.deltas.delta_nodes, 0)
        self.assertEqual(result.deltas.delta_edges, -1)
        self.assertEqual(result.post_metrics.edge_count, 2)

        # In post state: D is only reachable from C -> reach = 1
        self.assertEqual(result.post_metrics.node_metrics["D"]["downstream_reach"], 1)
        # B out-degree dropped from 1 to 0
        self.assertEqual(result.post_metrics.node_metrics["B"]["out_degree"], 0)
        # C in-degree dropped from 1 to 0
        self.assertEqual(result.post_metrics.node_metrics["C"]["in_degree"], 0)

        # Affected nodes must include B, C, and D
        affected_names = {a.package_name for a in result.affected_nodes}
        self.assertIn("B", affected_names)
        self.assertIn("C", affected_names)
        self.assertIn("D", affected_names)

    def test_synthetic_node_removal_effects(self) -> None:
        """
        Tests hypothetical node removal of B from A -> B -> C and D -> B:
        - Node B and all 3 incident edges are removed.
        - delta_nodes == -1, delta_edges == -3.
        - Direct clients A and D lose their dependency.
        - Upstream provider C loses client B.
        """
        G = nx.DiGraph()
        G.add_edge("A", "B")
        G.add_edge("D", "B")
        G.add_edge("B", "C")
        G.add_edge("C", "E")

        result = self.engine.simulate_node_removal(
            base_graph=G,
            target_node="B",
            scenario_id="TEST_NODE_B"
        )

        self.assertEqual(result.execution_status, "SUCCESS")
        self.assertEqual(result.deltas.delta_nodes, -1)
        self.assertEqual(result.deltas.delta_edges, -3)
        self.assertNotIn("B", result.post_metrics.node_metrics)

        # Check affected nodes
        target_rec = next(a for a in result.affected_nodes if a.package_name == "B")
        self.assertEqual(target_rec.change_type, "TARGET_REMOVED")

        a_rec = next(a for a in result.affected_nodes if a.package_name == "A")
        self.assertEqual(a_rec.delta_out_degree, -1)
        self.assertEqual(a_rec.post_out_degree, 0)

        c_rec = next(a for a in result.affected_nodes if a.package_name == "C")
        self.assertEqual(c_rec.delta_in_degree, -1)

    def test_graph_copy_isolation(self) -> None:
        """
        Asserts that simulations never mutate the baseline input graph in place.
        """
        G = nx.DiGraph()
        G.add_edge("X", "Y")
        G.add_edge("Y", "Z")

        initial_nodes = list(G.nodes())
        initial_edges = list(G.edges())

        # Run 5 consecutive simulations
        for i in range(5):
            self.engine.simulate_node_removal(G, "Y", f"ISOLATION_TEST_{i}")
            self.engine.simulate_edge_removal(G, "X", "Y", f"ISOLATION_EDGE_{i}")

        # Baseline graph must be pristine
        self.assertEqual(list(G.nodes()), initial_nodes)
        self.assertEqual(list(G.edges()), initial_edges)
        self.assertEqual(G.number_of_nodes(), 3)
        self.assertEqual(G.number_of_edges(), 2)

    def test_unknown_node_and_edge_rejection(self) -> None:
        """
        Verifies informative exception raising for unknown nodes and edges.
        """
        G = nx.DiGraph()
        G.add_edge("P", "Q")

        # Unknown node removal
        with self.assertRaises(NodeNotFoundError) as ctx_node:
            self.engine.simulate_node_removal(G, "NONEXISTENT", "TEST_ERR_NODE")
        self.assertIn("NONEXISTENT", str(ctx_node.exception))

        # Unknown edge removal: source missing
        with self.assertRaises(NodeNotFoundError):
            self.engine.simulate_edge_removal(G, "MISSING_SRC", "Q", "TEST_ERR_SRC")

        # Unknown edge removal: target missing
        with self.assertRaises(NodeNotFoundError):
            self.engine.simulate_edge_removal(G, "P", "MISSING_TGT", "TEST_ERR_TGT")

        # Unknown edge removal: both nodes exist, but edge does not exist
        G.add_node("R")
        with self.assertRaises(EdgeNotFoundError) as ctx_edge:
            self.engine.simulate_edge_removal(G, "P", "R", "TEST_ERR_NO_EDGE")
        self.assertIn("P", str(ctx_edge.exception))
        self.assertIn("R", str(ctx_edge.exception))

    def test_directed_cycle_handling_and_severing(self) -> None:
        """
        Verifies cycle-safe traversal and behavior when severing a feedback loop:
        Cycle: X -> Y -> Z -> X
        Tributary: T -> X
        """
        G = nx.DiGraph()
        G.add_edge("X", "Y")
        G.add_edge("Y", "Z")
        G.add_edge("Z", "X")
        G.add_edge("T", "X")

        pre = self.engine.calculate_graph_metrics(G)
        # In cycle, Z is reachable by X, Y, and T -> 3 dependents
        self.assertEqual(pre.node_metrics["Z"]["downstream_reach"], 3)

        # Sever feedback edge Z -> X
        res = self.engine.simulate_edge_removal(G, "Z", "X", "TEST_SEVER_CYCLE")
        self.assertEqual(res.execution_status, "SUCCESS")

        # After severing Z -> X:
        # Chain is T -> X -> Y -> Z.
        # Z is reached by T, X, Y -> still 3 dependents.
        # But X is now only reached by T -> downstream reach drops from 3 (T, Y, Z) to 1 (T)!
        self.assertEqual(res.post_metrics.node_metrics["X"]["downstream_reach"], 1)

    def test_empty_and_isolated_graphs(self) -> None:
        """
        Verifies robust handling of empty graphs and isolated nodes.
        """
        # Empty graph
        G_empty = nx.DiGraph()
        metrics = self.engine.calculate_graph_metrics(G_empty)
        self.assertEqual(metrics.node_count, 0)
        self.assertEqual(metrics.edge_count, 0)
        self.assertEqual(metrics.wcc_count, 0)

        # Graph of 3 isolates
        G_iso = nx.DiGraph()
        G_iso.add_nodes_from(["ISO_1", "ISO_2", "ISO_3"])
        iso_metrics = self.engine.calculate_graph_metrics(G_iso)
        self.assertEqual(iso_metrics.isolated_node_count, 3)
        self.assertEqual(iso_metrics.wcc_count, 3)

        # Remove an isolate
        res = self.engine.simulate_node_removal(G_iso, "ISO_2", "TEST_DEL_ISO")
        self.assertEqual(res.deltas.delta_nodes, -1)
        self.assertEqual(res.deltas.delta_edges, 0)
        self.assertEqual(res.deltas.delta_isolates, -1)
        self.assertEqual(res.deltas.delta_wcc_count, -1)
        self.assertEqual(res.post_metrics.isolated_node_count, 2)

    def test_deterministic_reproducibility(self) -> None:
        """
        Asserts that identical inputs produce identical metric and delta values.
        """
        G = nx.DiGraph()
        G.add_edge("A", "B")
        G.add_edge("B", "C")
        G.add_edge("C", "D")

        res1 = self.engine.simulate_node_removal(G, "B", "DET_TEST")
        res2 = self.engine.simulate_node_removal(G, "B", "DET_TEST")

        self.assertEqual(res1.deltas, res2.deltas)
        self.assertEqual(len(res1.affected_nodes), len(res2.affected_nodes))
        for a1, a2 in zip(res1.affected_nodes, res2.affected_nodes):
            self.assertEqual(a1.package_name, a2.package_name)
            self.assertEqual(a1.delta_downstream_reach, a2.delta_downstream_reach)
            self.assertEqual(a1.change_type, a2.change_type)

    def test_scenario_definition_validation(self) -> None:
        """Verifies validation rules for ScenarioDefinition."""
        with self.assertRaises(InvalidScenarioError):
            ScenarioDefinition(scenario_id="", scenario_type=ScenarioType.NODE_REMOVAL, graph_view="runtime").validate()

        with self.assertRaises(InvalidScenarioError):
            ScenarioDefinition(scenario_id="S1", scenario_type=ScenarioType.NODE_REMOVAL, graph_view="runtime", target_node=None).validate()

        with self.assertRaises(InvalidScenarioError):
            ScenarioDefinition(scenario_id="S2", scenario_type=ScenarioType.EDGE_REMOVAL, graph_view="runtime", source_package="A", target_package=None).validate()

    def test_multidigraph_parallel_edge_removal(self) -> None:
        """
        Tests edge removal on MultiDiGraph with parallel declarations.
        """
        MG = nx.MultiDiGraph()
        MG.add_edge("src", "tgt", key=0, dependency_type="dependencies")
        MG.add_edge("src", "tgt", key=1, dependency_type="devDependencies")

        self.assertEqual(MG.number_of_edges(), 2)

        # Remove all parallel edges between src and tgt
        res = self.engine.simulate_edge_removal(
            base_graph=MG,
            source_package="src",
            target_package="tgt",
            scenario_id="TEST_MULTI_REMOVE",
            remove_all_parallel=True
        )

        self.assertEqual(res.deltas.delta_nodes, 0)
        self.assertEqual(res.deltas.delta_edges, -2)
        self.assertEqual(res.post_metrics.edge_count, 0)


class TestSimulationProductionIntegration(unittest.TestCase):
    """Integration tests verifying production artifacts and baseline graph execution."""

    @classmethod
    def setUpClass(cls) -> None:
        cls.engine = DependencySimulationEngine()

    def test_production_artifacts_exist(self) -> None:
        """Verifies all Phase 6.0 output artifacts exist on disk."""
        proc_sim_dir = Path(r"E:\SentinelGraph\dataset_bundle\processed\simulation")
        val_dir = Path(r"E:\SentinelGraph\dataset_bundle\validation")

        self.assertTrue((proc_sim_dir / "simulation_scenarios.csv").exists())
        self.assertTrue((proc_sim_dir / "simulation_results.csv").exists())
        self.assertTrue((proc_sim_dir / "simulation_affected_nodes.csv").exists())
        self.assertTrue((val_dir / "phase6_simulation_validation_report.csv").exists())
        self.assertTrue((val_dir / "phase6_simulation_summary.json").exists())

    def test_validation_report_all_pass(self) -> None:
        """Verifies that all validation checks in the report have status == PASS."""
        val_csv = Path(r"E:\SentinelGraph\dataset_bundle\validation\phase6_simulation_validation_report.csv")
        with open(val_csv, "r", encoding="utf-8-sig") as f:
            reader = csv.DictReader(f)
            checks = list(reader)

        self.assertGreaterEqual(len(checks), 7)
        for c in checks:
            self.assertEqual(c["status"], "PASS", f"Check {c['check_id']} failed: {c['details']}")

    def test_production_results_data_integrity(self) -> None:
        """Verifies mathematical consistency of production simulation results."""
        results_csv = Path(r"E:\SentinelGraph\dataset_bundle\processed\simulation\simulation_results.csv")
        with open(results_csv, "r", encoding="utf-8-sig") as f:
            reader = csv.DictReader(f)
            rows = list(reader)

        self.assertEqual(len(rows), 15)
        for r in rows:
            self.assertEqual(r["execution_status"], "SUCCESS")
            sc_type = r["scenario_type"]
            d_nodes = int(r["delta_nodes"])
            d_edges = int(r["delta_edges"])

            if sc_type == "NODE_REMOVAL":
                self.assertEqual(d_nodes, -1)
                self.assertLessEqual(d_edges, 0)
            elif sc_type == "EDGE_REMOVAL":
                self.assertEqual(d_nodes, 0)
                self.assertLess(d_edges, 0)


class TestSimulationIsolatedPipelineIntegration(unittest.TestCase):
    """
    Integration tests verifying dynamic execution of run_production_pipeline()
    inside an isolated temporary output directory without mutating the frozen baseline.
    """

    def setUp(self) -> None:
        self.temp_dir = tempfile.TemporaryDirectory()
        self.temp_path = Path(self.temp_dir.name)
        self.isolated_sim_dir = self.temp_path / "processed" / "simulation"
        self.isolated_val_dir = self.temp_path / "validation"
        self.engine = DependencySimulationEngine(
            output_dir=str(self.isolated_sim_dir),
            validation_dir=str(self.isolated_val_dir),
        )

    def tearDown(self) -> None:
        self.temp_dir.cleanup()

    def test_configured_output_directories_respected(self) -> None:
        """Verifies that the simulation engine strictly directs outputs to injected directories."""
        self.assertEqual(self.engine.simulation_dir, self.isolated_sim_dir)
        self.assertEqual(self.engine.validation_dir, self.isolated_val_dir)
        self.assertFalse(self.engine.mirror_to_root_validation)

    def test_isolated_production_pipeline_execution(self) -> None:
        """
        Executes run_production_pipeline() dynamically against real baseline GraphML models
        and asserts:
        1. All 15 scenarios execute to completion with SUCCESS.
        2. All 5 output artifacts are created in the isolated temp directories.
        3. All deterministic validation checks evaluate to PASS.
        4. Zero writes occur to the frozen production dataset or root validation directory.
        """
        prod_sim_csv = Path(r"E:\SentinelGraph\dataset_bundle\processed\simulation\simulation_scenarios.csv")
        prod_mtime_before = prod_sim_csv.stat().st_mtime if prod_sim_csv.exists() else 0.0

        summary = self.engine.run_production_pipeline()

        # Invariant 1: Scenario count
        self.assertEqual(summary["scenarios_count"], 15)

        # Invariant 2: Isolated artifacts exist
        expected_files = [
            self.isolated_sim_dir / "simulation_scenarios.csv",
            self.isolated_sim_dir / "simulation_results.csv",
            self.isolated_sim_dir / "simulation_affected_nodes.csv",
            self.isolated_val_dir / "phase6_simulation_validation_report.csv",
            self.isolated_val_dir / "phase6_simulation_summary.json"
        ]
        for ef in expected_files:
            self.assertTrue(ef.exists(), f"Expected isolated artifact missing: {ef}")

        # Invariant 3: Validation report in temp dir passes 100%
        val_csv = self.isolated_val_dir / "phase6_simulation_validation_report.csv"
        with open(val_csv, "r", encoding="utf-8-sig") as f:
            checks = list(csv.DictReader(f))
        self.assertGreaterEqual(len(checks), 7)
        for c in checks:
            self.assertEqual(c["status"], "PASS", f"Check {c['check_id']} failed: {c.get('details')}")

        # Invariant 4: Mathematical consistency of isolated results
        results_csv = self.isolated_sim_dir / "simulation_results.csv"
        with open(results_csv, "r", encoding="utf-8-sig") as f:
            rows = list(csv.DictReader(f))
        self.assertEqual(len(rows), 15)
        for r in rows:
            self.assertEqual(r["execution_status"], "SUCCESS")

        # Invariant 5: Production file was completely untouched
        if prod_sim_csv.exists():
            self.assertEqual(
                prod_sim_csv.stat().st_mtime,
                prod_mtime_before,
                "Production simulation_scenarios.csv was modified during isolated test execution!"
            )


if __name__ == "__main__":
    unittest.main()
