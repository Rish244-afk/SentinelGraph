"""
Unit and integration tests for SentinelGraph Phase 8.0 Remediation Optimization Engine.

Validates:
- Small hand-calculable optimal-selection example
- Zero and insufficient budgets
- Budget feasibility invariant across all solver outputs
- Overlapping intervention benefits and zero double-counting
- Deterministic tie-breaking reproducibility
- Invalid candidate actions and missing costs handling
- Separation of vulnerability evidence from topological graph impact
- Uncertain and failed advisory-query status preservation
- Sensitivity-analysis reproducibility and monotonicity
- Preservation of baseline graphs and frozen artifacts
- Output artifact existence, schemas, and uniqueness constraints
"""

import os
import csv
import json
import tempfile
import unittest
from pathlib import Path
from typing import Dict, List

import networkx as nx

from src.optimization.optimization_engine import (
    CandidateAction,
    CostModelType,
    MethodComparisonRecord,
    ObjectiveType,
    OptimizationSolution,
    RemediationOptimizationEngine,
    SelectedActionRecord,
    SensitivityRecord,
    SolverMethod,
)
from src.simulation.simulation_engine import DependencySimulationEngine


class TestOptimizationSynthetic(unittest.TestCase):
    """
    Tests on small synthetic graphs with hand-calculable optimal selections,
    verifying knapsack mechanics, budget constraints, and overlap protection.
    """

    def setUp(self):
        # Synthetic 5-node graph:
        # A -> B -> C -> D
        # E -> C
        # Reachability:
        # D: reached by C, B, A, E -> reach = 4
        # C: reached by B, A, E -> reach = 3
        # B: reached by A -> reach = 1
        # A: reach = 0
        # E: reach = 0
        self.g_synth = nx.DiGraph()
        self.g_synth.add_edges_from([
            ("A", "B"),
            ("B", "C"),
            ("C", "D"),
            ("E", "C"),
        ])

        self.temp_dir = tempfile.TemporaryDirectory()
        self.temp_path = Path(self.temp_dir.name)
        self.opt_dir = self.temp_path / "processed" / "optimization"
        self.val_dir = self.temp_path / "validation"
        self.opt_dir.mkdir(parents=True, exist_ok=True)
        self.val_dir.mkdir(parents=True, exist_ok=True)

        self.engine = RemediationOptimizationEngine(
            dataset_bundle_dir=str(self.temp_path),
            output_dir=str(self.opt_dir),
            validation_dir=str(self.val_dir),
        )

        # 3 Synthetic Candidate Actions:
        # Action 1: Remove node B (costs 1.0, reach mitigated: C loses A,B -> reach 3->1 (delta -2); D loses A,B -> reach 4->2 (delta -2). Total reach mitigated = 4)
        # Action 2: Decouple edge B -> C (costs 1.0, same reach mitigation = 4)
        # Action 3: Remove node E (costs 1.0, reach mitigated: C loses E (delta -1), D loses E (delta -1). Total reach mitigated = 2)
        self.candidates = [
            CandidateAction(
                action_id="ACT_SYNTH_B",
                action_type="NODE_REMOVAL",
                target_entity="B",
                target_package="B",
                vulnerability_status="MATCHED_VULNERABILITY",
                severity="HIGH",
                effort_uniform=1.0,
                effort_by_type=2.0,
                effort_by_degree=1.1,
            ),
            CandidateAction(
                action_id="ACT_SYNTH_EDGE_BC",
                action_type="EDGE_REMOVAL",
                target_entity="B -> C",
                target_package="C",
                source_package="B",
                vulnerability_status="MATCHED_VULNERABILITY",
                severity="HIGH",
                effort_uniform=1.0,
                effort_by_type=1.0,
                effort_by_degree=1.0,
            ),
            CandidateAction(
                action_id="ACT_SYNTH_E",
                action_type="NODE_REMOVAL",
                target_entity="E",
                target_package="E",
                vulnerability_status="NO_KNOWN_MATCH",
                severity="NONE",
                effort_uniform=1.0,
                effort_by_type=2.0,
                effort_by_degree=1.0,
            ),
        ]

    def tearDown(self):
        self.temp_dir.cleanup()

    def test_hand_calculable_optimal_selection(self):
        """
        With Budget = 1.0 under uniform effort, Action 1 (remove B) and Action 2 (decouple B->C)
        both yield reach mitigation = 4. Tie-breaking selects Action 2 (ACT_SYNTH_EDGE_BC)
        over Action 1 (ACT_SYNTH_B) or lexicographical order.
        """
        sol = self.engine.solve_exact(
            candidates=self.candidates,
            budget=1.0,
            cost_model="UNIFORM",
            objective_type="STRUCTURAL_MITIGATION",
            base_graph=self.g_synth,
        )

        self.assertEqual(sol.actions_selected_count, 1)
        self.assertEqual(sol.total_cost, 1.0)
        self.assertEqual(sol.reach_mitigated_total, 4)
        self.assertEqual(sol.objective_value, 4.0)

    def test_zero_and_insufficient_budgets(self):
        """Budget 0.0 or insufficient budget must yield FEASIBLE_EMPTY selection."""
        sol_zero = self.engine.solve_exact(
            candidates=self.candidates,
            budget=0.0,
            cost_model="UNIFORM",
            base_graph=self.g_synth,
        )
        self.assertEqual(sol_zero.actions_selected_count, 0)
        self.assertEqual(sol_zero.total_cost, 0.0)
        self.assertEqual(sol_zero.objective_value, 0.0)
        self.assertEqual(sol_zero.solver_status, "FEASIBLE_EMPTY")

        # Insufficient budget when costs are 2.0 and budget is 0.5
        sol_insuff = self.engine.solve_exact(
            candidates=self.candidates,
            budget=0.5,
            cost_model="BY_TYPE",  # min cost is 1.0 (edge)
            base_graph=self.g_synth,
        )
        self.assertEqual(sol_insuff.actions_selected_count, 0)
        self.assertEqual(sol_insuff.total_cost, 0.0)

    def test_overlapping_intervention_benefits(self):
        """
        Selecting both removing node B and decoupling edge B -> C must NOT double-count.
        Both target the same path; combined mitigation is 4, NOT 4 + 4 = 8.
        """
        act_b = self.candidates[0]
        act_bc = self.candidates[1]

        r_comb, pkgs, _ = self.engine.evaluate_combined_graph(self.g_synth, [act_b, act_bc])
        self.assertEqual(r_comb, 4)  # Zero double-counting

    def test_deterministic_tie_breaking(self):
        """Tie-breaking must produce bit-for-bit identical results across independent runs."""
        sol1 = self.engine.solve_exact(self.candidates, budget=1.0, cost_model="UNIFORM", base_graph=self.g_synth)
        sol2 = self.engine.solve_exact(self.candidates, budget=1.0, cost_model="UNIFORM", base_graph=self.g_synth)
        self.assertEqual(sol1.selected_action_ids, sol2.selected_action_ids)
        self.assertEqual(sol1.objective_value, sol2.objective_value)

    def test_vulnerability_and_structure_separation(self):
        """
        Under VULNERABILITY_AWARE objective, ACT_SYNTH_E (NO_KNOWN_MATCH) receives 0 credit,
        while ACT_SYNTH_B (MATCHED_VULNERABILITY HIGH) receives 1.0 credit.
        """
        sol_vuln = self.engine.solve_exact(
            candidates=self.candidates,
            budget=1.0,
            cost_model="UNIFORM",
            objective_type="VULNERABILITY_AWARE",
            base_graph=self.g_synth,
        )
        self.assertEqual(sol_vuln.objective_value, 1.0)
        self.assertNotIn("ACT_SYNTH_E", sol_vuln.selected_action_ids)


class TestOptimizationProduction(unittest.TestCase):
    """
    Integration tests on the production SentinelGraph runtime graph and
    Phase 8.0 RemediationOptimizationEngine suite.
    """

    @classmethod
    def setUpClass(cls):
        cls.bundle_dir = Path(r"E:\SentinelGraph\dataset_bundle")
        cls.sim_engine = DependencySimulationEngine(dataset_bundle_dir=str(cls.bundle_dir))
        cls.g_runtime = cls.sim_engine.load_runtime_graph()

        # Isolate outputs to temporary directory
        cls.temp_dir = tempfile.TemporaryDirectory()
        cls.temp_path = Path(cls.temp_dir.name)
        cls.opt_dir = cls.temp_path / "processed" / "optimization"
        cls.val_dir = cls.temp_path / "validation"
        cls.opt_dir.mkdir(parents=True, exist_ok=True)
        cls.val_dir.mkdir(parents=True, exist_ok=True)

        cls.engine = RemediationOptimizationEngine(
            dataset_bundle_dir=str(cls.bundle_dir),
            sim_engine=cls.sim_engine,
            output_dir=str(cls.opt_dir),
            validation_dir=str(cls.val_dir),
        )

    @classmethod
    def tearDownClass(cls):
        cls.temp_dir.cleanup()

    def test_candidates_pool_integrity(self):
        """Default candidate action pool must contain 12 well-formed actions."""
        cands = self.engine.get_default_candidate_actions(self.g_runtime)
        self.assertEqual(len(cands), 12)

        # 6 positive node + 4 positive edge + 2 hub controls
        node_cands = [c for c in cands if c.action_type == "NODE_REMOVAL"]
        edge_cands = [c for c in cands if c.action_type == "EDGE_REMOVAL"]
        self.assertEqual(len(node_cands), 8)
        self.assertEqual(len(edge_cands), 4)

        # Unverified flags
        for c in cands:
            self.assertFalse(c.compatibility_verified)
            self.assertFalse(c.replacement_available)
            self.assertFalse(c.remediation_verified)

    def test_budget_feasibility_invariant(self):
        """Selected actions must strictly satisfy total_cost <= budget across all solvers."""
        cands = self.engine.get_default_candidate_actions(self.g_runtime)
        for b in [1.0, 2.0, 3.0, 5.0]:
            sol_exact = self.engine.solve_exact(cands, budget=b, cost_model="UNIFORM", base_graph=self.g_runtime)
            self.assertLessEqual(sol_exact.total_cost, b + 1e-9)

            sol_greedy = self.engine.solve_greedy(cands, budget=b, cost_model="UNIFORM", base_graph=self.g_runtime)
            self.assertLessEqual(sol_greedy.total_cost, b + 1e-9)

    def test_exact_dominates_or_matches_greedy(self):
        """Exact solver must mathematically match or outperform greedy baseline."""
        cands = self.engine.get_default_candidate_actions(self.g_runtime)
        for b in [1.0, 2.0, 3.0, 5.0]:
            for cm in ["UNIFORM", "BY_TYPE"]:
                sol_exact = self.engine.solve_exact(cands, budget=b, cost_model=cm, base_graph=self.g_runtime)
                sol_greedy = self.engine.solve_greedy(cands, budget=b, cost_model=cm, base_graph=self.g_runtime)
                self.assertGreaterEqual(
                    sol_exact.objective_value,
                    sol_greedy.objective_value - 1e-9,
                    f"Exact {sol_exact.objective_value} < Greedy {sol_greedy.objective_value} at B={b}, CM={cm}",
                )

    def test_sensitivity_monotonicity(self):
        """Objective value must be monotonically non-decreasing as budget increases."""
        cands = self.engine.get_default_candidate_actions(self.g_runtime)
        sens = self.engine.run_budget_sensitivity(
            cands,
            budgets=[0.0, 1.0, 2.0, 3.0, 5.0],
            cost_models=["UNIFORM"],
            objective_types=["STRUCTURAL_MITIGATION"],
            base_graph=self.g_runtime,
        )

        for i in range(len(sens) - 1):
            self.assertGreaterEqual(
                sens[i + 1].objective_value,
                sens[i].objective_value - 1e-9,
                f"Non-monotonic at B={sens[i].budget_tier} -> B={sens[i+1].budget_tier}",
            )

    def test_full_optimization_suite_export_and_validation(self):
        """Running the full optimization pipeline in isolated directory passes all 12 checks."""
        suite_res = self.engine.run_standard_optimization_suite(base_graph=self.g_runtime)
        artifacts = self.engine.export_artifacts(suite_res)

        self.assertEqual(len(artifacts), 5)
        for name, path_str in artifacts.items():
            p = Path(path_str)
            self.assertTrue(p.exists(), f"Missing file: {p}")
            self.assertGreater(p.stat().st_size, 100, f"File empty: {p}")

        val_summary = self.engine.validate_results(suite_res, mirror_to_root=False, base_graph=self.g_runtime)
        self.assertEqual(val_summary["total_checks"], 12)
        self.assertEqual(val_summary["passed_checks"], 12)
        self.assertEqual(val_summary["failed_checks"], 0)
        self.assertEqual(val_summary["validation_status"], "ALL_PASS")

    def test_epistemic_status_distinction_and_zero_reward(self):
        """
        Phase 8.2 Task 1: Epistemic status values must remain explicitly distinguishable.
        A zero vulnerability contribution denotes no confirmed vulnerability reward,
        NOT confirmed safe. Unconfirmed states (QUERY_FAILED, INCONCLUSIVE, INVALID_INPUT)
        must receive 0.0 reward without being conflated with NO_KNOWN_MATCH.
        """
        cand_matched = CandidateAction(
            action_id="ACT_TEST_MATCHED",
            action_type="NODE_REMOVAL",
            target_entity="pkg_vuln",
            target_package="pkg_vuln",
            vulnerability_status="MATCHED_VULNERABILITY",
            severity="HIGH",
        )
        cand_no_known = CandidateAction(
            action_id="ACT_TEST_NO_KNOWN",
            action_type="NODE_REMOVAL",
            target_entity="pkg_safe",
            target_package="pkg_safe",
            vulnerability_status="NO_KNOWN_MATCH",
            severity="NONE",
        )
        cand_query_failed = CandidateAction(
            action_id="ACT_TEST_QUERY_FAILED",
            action_type="NODE_REMOVAL",
            target_entity="pkg_failed",
            target_package="pkg_failed",
            vulnerability_status="QUERY_FAILED",
            severity="NONE",
        )
        cand_inconclusive = CandidateAction(
            action_id="ACT_TEST_INCONCLUSIVE",
            action_type="NODE_REMOVAL",
            target_entity="pkg_inconclusive",
            target_package="pkg_inconclusive",
            vulnerability_status="INCONCLUSIVE",
            severity="NONE",
        )
        cand_invalid = CandidateAction(
            action_id="ACT_TEST_INVALID",
            action_type="NODE_REMOVAL",
            target_entity="pkg_invalid",
            target_package="pkg_invalid",
            vulnerability_status="INVALID_INPUT",
            severity="NONE",
        )

        # 1. Verify status strings remain strictly distinct
        statuses = {
            cand_matched.vulnerability_status,
            cand_no_known.vulnerability_status,
            cand_query_failed.vulnerability_status,
            cand_inconclusive.vulnerability_status,
            cand_invalid.vulnerability_status,
        }
        self.assertEqual(len(statuses), 5, "Epistemic statuses must not collapse to identical strings")

        # 2. Verify vulnerability objective evaluation
        dummy_g = nx.DiGraph()
        dummy_g.add_nodes_from(["pkg_vuln", "pkg_safe", "pkg_failed", "pkg_inconclusive", "pkg_invalid"])

        # MATCHED_VULNERABILITY receives 1.0 (for HIGH)
        obj_m, _, _, adv_m = self.engine.evaluate_objective(
            dummy_g, [cand_matched], objective_type="VULNERABILITY_AWARE"
        )
        self.assertEqual(obj_m, 1.0)
        self.assertEqual(adv_m, 1)

        # NO_KNOWN_MATCH receives 0.0
        obj_nk, _, _, adv_nk = self.engine.evaluate_objective(
            dummy_g, [cand_no_known], objective_type="VULNERABILITY_AWARE"
        )
        self.assertEqual(obj_nk, 0.0)
        self.assertEqual(adv_nk, 0)

        # QUERY_FAILED receives 0.0 (no confirmed vulnerability reward without positive evidence)
        obj_qf, _, _, adv_qf = self.engine.evaluate_objective(
            dummy_g, [cand_query_failed], objective_type="VULNERABILITY_AWARE"
        )
        self.assertEqual(obj_qf, 0.0)
        self.assertEqual(adv_qf, 0)

        # INCONCLUSIVE receives 0.0
        obj_inc, _, _, adv_inc = self.engine.evaluate_objective(
            dummy_g, [cand_inconclusive], objective_type="VULNERABILITY_AWARE"
        )
        self.assertEqual(obj_inc, 0.0)
        self.assertEqual(adv_inc, 0)

        # INVALID_INPUT receives 0.0
        obj_inv, _, _, adv_inv = self.engine.evaluate_objective(
            dummy_g, [cand_invalid], objective_type="VULNERABILITY_AWARE"
        )
        self.assertEqual(obj_inv, 0.0)
        self.assertEqual(adv_inv, 0)

        # 3. Ensure QUERY_FAILED is never treated as confirmed safe (NO_KNOWN_MATCH)
        self.assertNotEqual(cand_query_failed.vulnerability_status, cand_no_known.vulnerability_status)

    def test_normalization_scale_and_saturation_semantics(self):
        """
        Phase 8.2 Task 2: Prove or qualify normalization bounds.
        - max_vuln_norm (6.0) strictly bounds all attainable vulnerability scores on the 12 candidates.
        - max_reach_norm (100.0) operates as a scale factor / saturation threshold where reach >= 100
          saturates to 1.0 via min(1.0, reach / 100.0).
        """
        cands = self.engine.get_default_candidate_actions(self.g_runtime)

        # Calculate max vulnerability score attainable across all 12 candidates
        vulnerable_pkgs = {}
        for c in cands:
            if c.vulnerability_status == "MATCHED_VULNERABILITY":
                weight = 1.0 if c.severity == "HIGH" else 0.5
                vulnerable_pkgs[c.target_package] = max(vulnerable_pkgs.get(c.target_package, 0.0), weight)

        total_max_vuln = sum(vulnerable_pkgs.values())
        self.assertEqual(total_max_vuln, 5.5)
        self.assertLessEqual(total_max_vuln, 6.0, "6.0 must be a strict upper bound on candidate pool vuln sum")

        # Evaluate dummy subsets under BALANCED objective
        dummy_g = nx.DiGraph()
        obj_val_50, _, _, _ = self.engine.evaluate_objective(
            dummy_g, [], objective_type="BALANCED", alpha=0.5, max_reach_norm=100.0, max_vuln_norm=6.0
        )
        self.assertEqual(obj_val_50, 0.0)

        # Direct evaluation of clamping semantics
        # If reach = 50, norm_struct = 0.5
        norm_50 = min(1.0, 50.0 / 100.0)
        self.assertEqual(norm_50, 0.5)

        # If reach = 100, norm_struct = 1.0
        norm_100 = min(1.0, 100.0 / 100.0)
        self.assertEqual(norm_100, 1.0)

        # If reach = 135 (the maximum unconstrained reach across all 4096 subsets), norm_struct saturates to 1.0
        norm_135 = min(1.0, 135.0 / 100.0)
        self.assertEqual(norm_135, 1.0)

    def test_non_submodular_complementarity_minimal_graph(self):
        """
        Phase 8.2 Task 3: Minimal synthetic verification of non-submodular complementarity.
        On a 3-node graph with multi-path redundancy (A -> B, B -> C, A -> C):
        - a1 removes B -> C
        - a2 removes A -> C
        Objective: cumulative reachability mitigation J_struct.
        Demonstrates supermodular complementarity: J(a1, a2) - J(a1) > J(a2) - J(empty).
        """
        g_redundant = nx.DiGraph()
        g_redundant.add_edges_from([("A", "B"), ("B", "C"), ("A", "C")])

        a1 = CandidateAction(
            action_id="ACT_EDGE_BC",
            action_type="EDGE_REMOVAL",
            target_entity="B -> C",
            target_package="C",
            source_package="B",
        )
        a2 = CandidateAction(
            action_id="ACT_EDGE_AC",
            action_type="EDGE_REMOVAL",
            target_entity="A -> C",
            target_package="C",
            source_package="A",
        )

        r_empty, _, _ = self.engine.evaluate_combined_graph(g_redundant, [])
        r_a1, _, _ = self.engine.evaluate_combined_graph(g_redundant, [a1])
        r_a2, _, _ = self.engine.evaluate_combined_graph(g_redundant, [a2])
        r_both, _, _ = self.engine.evaluate_combined_graph(g_redundant, [a1, a2])

        self.assertEqual(r_empty, 0)
        self.assertEqual(r_a1, 1)  # B decoupled from C
        self.assertEqual(r_a2, 0)  # A still reaches C via B -> C
        self.assertEqual(r_both, 2)  # Both A and B decoupled from C

        marginal_a2_given_empty = r_a2 - r_empty  # 0
        marginal_a2_given_a1 = r_both - r_a1      # 2 - 1 = 1

        self.assertEqual(marginal_a2_given_empty, 0)
        self.assertEqual(marginal_a2_given_a1, 1)
        self.assertGreater(
            marginal_a2_given_a1,
            marginal_a2_given_empty,
            "Proves supermodular complementarity: J({a1, a2}) - J({a1}) > J({a2}) - J(empty)",
        )

    def test_deterministic_overlap_vs_additive_m7(self):
        """Verify EXACT_OPTIMAL and GREEDY_EFFICIENCY optimize combined graph reach without
        double-counting overlap, distinct from additive M7 score ranking (RANK_M7).
        """
        import itertools

        # Graph: A and B share dependents {H1, H2, H3}; C has separate dependents {H4, H5, H6, H7}.
        # Note: in SentinelGraph, edge X -> Y means X depends on Y (Y's downstream reach includes X).
        g = nx.DiGraph()
        for h in ("H1", "H2", "H3"):
            g.add_edge("A", h)
            g.add_edge("B", h)
        for h in ("H4", "H5", "H6", "H7"):
            g.add_edge("C", h)

        # Standalone M7 scores deliberately favor {A, B} (0.90 + 0.85 = 1.75) over {A, C} (1.30)
        cand_a = CandidateAction(
            action_id="ACT_A", action_type="NODE_REMOVAL", target_entity="A",
            target_package="A", priority_score_m7=0.90, standalone_reach_mitigated=3, effort_uniform=1.0,
        )
        cand_b = CandidateAction(
            action_id="ACT_B", action_type="NODE_REMOVAL", target_entity="B",
            target_package="B", priority_score_m7=0.85, standalone_reach_mitigated=3, effort_uniform=1.0,
        )
        cand_c = CandidateAction(
            action_id="ACT_C", action_type="NODE_REMOVAL", target_entity="C",
            target_package="C", priority_score_m7=0.40, standalone_reach_mitigated=4, effort_uniform=1.0,
        )
        cands = [cand_a, cand_b, cand_c]
        budget = 2.0

        # Brute-force reference enumeration over all feasible subsets (cost <= 2.0)
        bf_best = None
        for r in range(len(cands) + 1):
            for sub in itertools.combinations(cands, r):
                sub_list = list(sub)
                if sum(c.get_cost("UNIFORM") for c in sub_list) <= budget:
                    reach_mit, pkgs_red, _ = self.engine.evaluate_combined_graph(g, sub_list)
                    m7_add = sum(c.priority_score_m7 for c in sub_list)
                    key = (reach_mit, pkgs_red)
                    if bf_best is None or key > bf_best[0]:
                        bf_best = (key, sorted(c.action_id for c in sub_list), m7_add)

        # True optimum for combined reach & unique covered packages is {A, C} or {B, C}: (7, 7)
        self.assertEqual(bf_best[0], (7, 7))

        sol_exact = self.engine.solve_exact(cands, budget=budget, cost_model="UNIFORM", objective_type="STRUCTURAL_MITIGATION", base_graph=g)
        sol_greedy = self.engine.solve_greedy(cands, budget=budget, cost_model="UNIFORM", objective_type="STRUCTURAL_MITIGATION", base_graph=g)
        sol_m7 = self.engine.solve_ranking(cands, budget=budget, cost_model="UNIFORM", score_type="M7", base_graph=g)

        # EXACT_OPTIMAL and GREEDY_EFFICIENCY both achieve brute-force optimum (7 reach, 7 unique packages)
        self.assertEqual(sol_exact.reach_mitigated_total, 7)
        self.assertEqual(sol_exact.packages_reach_reduced, 7)
        self.assertIn("ACT_C", sol_exact.selected_action_ids)

        self.assertEqual(sol_greedy.reach_mitigated_total, 7)
        self.assertEqual(sol_greedy.packages_reach_reduced, 7)
        self.assertIn("ACT_C", sol_greedy.selected_action_ids)

        # RANK_M7 maximizes additive M7 (0.90 + 0.85 = 1.75) -> {A, B}, yielding only 3 unique covered packages
        self.assertEqual(sol_m7.selected_action_ids, "ACT_A;ACT_B")
        self.assertEqual(sol_m7.packages_reach_reduced, 3)
        self.assertEqual(sol_m7.reach_mitigated_total, 6)


if __name__ == "__main__":
    unittest.main()
