"""
Unit and integration tests for SentinelGraph Phase 7.0 Counterfactual Analysis Engine.

Validates:
- Synthetic graph intervention mechanics and directional classifications
- Strict reach classification partition (REMOVED, REDUCED, INCREASED, UNCHANGED)
- Invariant conservation laws (nodes, edges, partition sum)
- Real-world induced runtime graph counterfactual evaluations
- Topological masking and alternative path redundancy
- Scenario-to-scenario comparative trade-off contrasts
- Compliance with scientific safety boundaries and non-remediation rules
- Error handling (NodeNotFoundError, EdgeNotFoundError)
- Output artifact export integrity and test isolation
"""

import os
import csv
import json
import tempfile
import unittest
from pathlib import Path
from typing import Dict, List

import networkx as nx

from src.counterfactual.counterfactual_engine import (
    CounterfactualComparisonResult,
    CounterfactualEngine,
    CounterfactualScenario,
    PackageReachDelta,
    ReachDirection,
    ScenarioContrastResult,
)
from src.simulation.simulation_engine import (
    DependencySimulationEngine,
    EdgeNotFoundError,
    NodeNotFoundError,
)


class TestCounterfactualSynthetic(unittest.TestCase):
    """
    Fast, deterministic tests on synthetic graph topologies with mathematically
    known reachability and intervention outcomes.
    """

    def setUp(self):
        # Build synthetic diamond graph:
        # A -> B -> D
        # A -> C -> D
        # Orientation: A depends on B and C; B depends on D; C depends on D.
        # Downstream reach:
        # D is reached by B, C, A -> reach = 3
        # B is reached by A -> reach = 1
        # C is reached by A -> reach = 1
        # A is reached by none -> reach = 0
        self.g_diamond = nx.DiGraph()
        self.g_diamond.add_edges_from([
            ("A", "B"),
            ("A", "C"),
            ("B", "D"),
            ("C", "D"),
        ])

        # Isolated temp dir for testing
        self.temp_dir = tempfile.TemporaryDirectory()
        self.temp_path = Path(self.temp_dir.name)
        self.cf_dir = self.temp_path / "processed" / "counterfactual"
        self.val_dir = self.temp_path / "validation"
        self.cf_dir.mkdir(parents=True, exist_ok=True)
        self.val_dir.mkdir(parents=True, exist_ok=True)

        self.engine = CounterfactualEngine(
            dataset_bundle_dir=str(self.temp_path),
            output_dir=str(self.cf_dir),
            validation_dir=str(self.val_dir),
        )

    def tearDown(self):
        self.temp_dir.cleanup()

    def test_synthetic_node_removal_conservation(self):
        """Eliminating node B from diamond graph removes 1 node and 2 incident edges."""
        comp, deltas, sim = self.engine.evaluate_node_intervention(
            base_graph=self.g_diamond,
            target_node="B",
            counterfactual_id="CF_TEST_B",
            scenario_id="SC_TEST_B",
            graph_view="synthetic_diamond",
        )

        self.assertEqual(comp.baseline_nodes, 4)
        self.assertEqual(comp.post_nodes, 3)
        self.assertEqual(comp.delta_nodes, -1)
        self.assertEqual(comp.baseline_edges, 4)
        self.assertEqual(comp.post_edges, 2)  # A->B and B->D removed, A->C and C->D remain
        self.assertEqual(comp.delta_edges, -2)

        # Target node classification
        self.assertIn("B", deltas)
        self.assertEqual(deltas["B"].reach_direction, ReachDirection.REMOVED.value)

        # Surviving partition invariant: N_reduced + N_increased + N_unchanged == 3
        self.assertEqual(
            comp.packages_reach_reduced + comp.packages_reach_increased + comp.packages_reach_unchanged,
            3
        )

    def test_synthetic_topological_masking(self):
        """
        In diamond graph, severing A -> B leaves D's reach unchanged because
        A still reaches D via A -> C -> D.
        """
        comp, deltas, sim = self.engine.evaluate_edge_intervention(
            base_graph=self.g_diamond,
            source_package="A",
            target_package="B",
            counterfactual_id="CF_TEST_EDGE_AB",
            scenario_id="SC_TEST_EDGE_AB",
            graph_view="synthetic_diamond",
        )

        self.assertEqual(comp.delta_nodes, 0)
        self.assertEqual(comp.delta_edges, -1)

        # D's downstream reach was 3 (B, C, A)
        # Without A->B, D is reached by B (direct), C (direct), and A (via C) -> still 3!
        self.assertEqual(deltas["D"].delta_downstream_reach, 0)
        self.assertEqual(deltas["D"].reach_direction, ReachDirection.UNCHANGED.value)

        # B's downstream reach was 1 (A). Without A->B, B is reached by none -> reach becomes 0!
        self.assertEqual(deltas["B"].pre_downstream_reach, 1)
        self.assertEqual(deltas["B"].post_downstream_reach, 0)
        self.assertEqual(deltas["B"].delta_downstream_reach, -1)
        self.assertEqual(deltas["B"].reach_direction, ReachDirection.REDUCED.value)

        # A's downstream reach was 0 -> remains 0
        self.assertEqual(deltas["A"].reach_direction, ReachDirection.UNCHANGED.value)

        self.assertEqual(comp.packages_reach_reduced, 1)
        self.assertEqual(comp.total_downstream_reach_mitigated, 1)

    def test_synthetic_cycle_breaking(self):
        """Node removal on a directed cycle breaks cycle cleanly without infinite recursion."""
        g_cycle = nx.DiGraph()
        g_cycle.add_edges_from([("A", "B"), ("B", "C"), ("C", "A")])

        comp, deltas, sim = self.engine.evaluate_node_intervention(
            base_graph=g_cycle,
            target_node="B",
            counterfactual_id="CF_TEST_CYCLE",
            scenario_id="SC_TEST_CYCLE",
            graph_view="synthetic_cycle",
        )

        self.assertEqual(comp.delta_nodes, -1)
        self.assertEqual(comp.delta_edges, -2)  # A->B and B->C eliminated, C->A survives
        self.assertEqual(deltas["B"].reach_direction, ReachDirection.REMOVED.value)
        self.assertEqual(deltas["C"].post_downstream_reach, 0)
        self.assertEqual(deltas["A"].post_downstream_reach, 1)  # C reaches A

    def test_synthetic_error_handling(self):
        """Unknown nodes and edges must raise strict domain exceptions."""
        with self.assertRaises(NodeNotFoundError):
            self.engine.evaluate_node_intervention(
                base_graph=self.g_diamond,
                target_node="NON_EXISTENT_NODE",
                counterfactual_id="CF_ERR_1",
                scenario_id="SC_ERR_1",
            )

        with self.assertRaises(EdgeNotFoundError):
            self.engine.evaluate_edge_intervention(
                base_graph=self.g_diamond,
                source_package="B",
                target_package="A",  # A -> B exists, but B -> A does not
                counterfactual_id="CF_ERR_2",
                scenario_id="SC_ERR_2",
            )


class TestCounterfactualProductionIntegration(unittest.TestCase):
    """
    Integration tests on the production SentinelGraph frozen baseline graphs.
    """

    @classmethod
    def setUpClass(cls):
        cls.bundle_dir = Path(r"E:\SentinelGraph\dataset_bundle")
        cls.sim_engine = DependencySimulationEngine(dataset_bundle_dir=str(cls.bundle_dir))
        cls.g_runtime = cls.sim_engine.load_runtime_graph()

        # Isolate all test output exports in a temp dir
        cls.temp_dir = tempfile.TemporaryDirectory()
        cls.temp_path = Path(cls.temp_dir.name)
        cls.cf_dir = cls.temp_path / "processed" / "counterfactual"
        cls.val_dir = cls.temp_path / "validation"
        cls.cf_dir.mkdir(parents=True, exist_ok=True)
        cls.val_dir.mkdir(parents=True, exist_ok=True)

        cls.engine = CounterfactualEngine(
            dataset_bundle_dir=str(cls.bundle_dir),
            sim_engine=cls.sim_engine,
            output_dir=str(cls.cf_dir),
            validation_dir=str(cls.val_dir),
        )

    @classmethod
    def tearDownClass(cls):
        cls.temp_dir.cleanup()

    def test_hoek_node_removal_counterfactual(self):
        """Eliminating hoek removes 1 node, 8 incident edges, and zero surviving reach reduction."""
        comp, deltas, sim = self.engine.evaluate_node_intervention(
            base_graph=self.g_runtime,
            target_node="hoek",
            counterfactual_id="CF_NODE_HOEK",
            scenario_id="SIM_CF_HOEK",
        )

        self.assertEqual(comp.baseline_nodes, 1000)
        self.assertEqual(comp.post_nodes, 999)
        self.assertEqual(comp.delta_nodes, -1)
        self.assertEqual(comp.delta_edges, -8)  # hoek has in-degree 8, out-degree 0
        self.assertEqual(deltas["hoek"].reach_direction, ReachDirection.REMOVED.value)

        # hoek had out-degree 0, so removing hoek does not reduce reach for any surviving package
        self.assertEqual(comp.packages_reach_reduced, 0)
        self.assertEqual(comp.total_downstream_reach_mitigated, 0)

        # Invariant: 0 + 0 + 999 == 999
        self.assertEqual(comp.packages_reach_unchanged, 999)

    def test_ammo_node_vs_edge_contrast(self):
        """
        COMP_AMMO_NODE_VS_EDGE:
        Removing node ammo eliminates 1 node and 2 edges (hapi->ammo and ammo->hoek).
        Decoupling edge hapi->ammo eliminates 0 nodes and 1 edge (hapi->ammo).
        Both achieve reach reduction for ammo (reach reduced by 1).
        """
        comp_node, _, _ = self.engine.evaluate_node_intervention(
            base_graph=self.g_runtime,
            target_node="ammo",
            counterfactual_id="CF_NODE_AMMO",
            scenario_id="SIM_CF_AMMO",
        )
        comp_edge, _, _ = self.engine.evaluate_edge_intervention(
            base_graph=self.g_runtime,
            source_package="hapi",
            target_package="ammo",
            counterfactual_id="CF_EDGE_HAPI_AMMO",
            scenario_id="SIM_CF_HAPI_AMMO",
        )

        contrast = self.engine.contrast_scenarios(
            contrast_id="COMP_AMMO_NODE_VS_EDGE",
            result_a=comp_node,
            result_b=comp_edge,
        )

        # Edge removal preserves 1 node and 1 edge relative to node removal
        self.assertEqual(contrast.delta_nodes_b - contrast.delta_nodes_a, 1)
        self.assertEqual(contrast.delta_edges_b - contrast.delta_edges_a, 1)
        self.assertEqual(contrast.reach_mitigated_a, 1)  # hoek reach dropped by 1
        self.assertEqual(contrast.reach_mitigated_b, 1)  # ammo reach dropped by 1

    def test_coveralls_request_transitive_decoupling(self):
        """Decoupling coveralls -> request mitigates downstream reach for 18 packages."""
        comp, deltas, _ = self.engine.evaluate_edge_intervention(
            base_graph=self.g_runtime,
            source_package="coveralls",
            target_package="request",
            counterfactual_id="CF_EDGE_COVERALLS_REQUEST",
            scenario_id="SIM_CF_EDGE_COV_REQ",
        )

        self.assertEqual(comp.delta_nodes, 0)
        self.assertEqual(comp.delta_edges, -1)
        self.assertEqual(comp.packages_reach_reduced, 18)
        self.assertEqual(comp.total_downstream_reach_mitigated, 18)

        # Check request and transitive provider
        self.assertEqual(deltas["request"].reach_direction, ReachDirection.REDUCED.value)
        self.assertEqual(deltas["form-data"].reach_direction, ReachDirection.REDUCED.value)

    def test_debug_bridge_hub_reach_mitigation(self):
        """Eliminating debug severs bridge to ms, mitigating 67 downstream citations."""
        comp, deltas, _ = self.engine.evaluate_node_intervention(
            base_graph=self.g_runtime,
            target_node="debug",
            counterfactual_id="CF_NODE_DEBUG",
            scenario_id="SIM_CF_DEBUG",
        )

        self.assertEqual(comp.delta_nodes, -1)
        self.assertEqual(comp.delta_edges, -43)  # in 42 + out 1 (to ms)
        self.assertEqual(comp.packages_reach_reduced, 1)  # ms
        self.assertEqual(comp.total_downstream_reach_mitigated, 67)
        self.assertEqual(deltas["ms"].delta_downstream_reach, -67)

    def test_scientific_boundary_enforcement(self):
        """Generated explanations must include mandatory disclosure and no forbidden words."""
        comp, _, _ = self.engine.evaluate_node_intervention(
            base_graph=self.g_runtime,
            target_node="hoek",
            counterfactual_id="CF_NODE_HOEK",
            scenario_id="SIM_CF_HOEK",
        )

        expl = comp.structured_explanation
        self.assertIn("Note:", expl)
        self.assertNotIn("remediates", expl.lower())
        self.assertNotIn("fixes the vulnerability", expl.lower())
        self.assertNotIn("secures", expl.lower())

    def test_suite_export_and_isolation(self):
        """
        Running the full suite in the isolated directory produces all 4 valid CSV
        tables, JSON summary, and passes all 12 validation checks.
        """
        suite_res = self.engine.run_standard_suite()
        artifacts = self.engine.export_artifacts(suite_res)

        self.assertEqual(len(artifacts), 4)
        for name, path_str in artifacts.items():
            p = Path(path_str)
            self.assertTrue(p.exists(), f"Missing artifact: {p}")
            self.assertGreater(p.stat().st_size, 100, f"Artifact empty: {p}")

        val_summary = self.engine.validate_results(suite_res, mirror_to_root=False)
        self.assertEqual(val_summary["total_checks"], 12)
        self.assertEqual(val_summary["passed_checks"], 12)
        self.assertEqual(val_summary["failed_checks"], 0)
        self.assertEqual(val_summary["validation_status"], "ALL_PASS")


if __name__ == "__main__":
    unittest.main()
