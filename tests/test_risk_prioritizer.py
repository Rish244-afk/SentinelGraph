"""Unit tests for SentinelGraph Prioritization Scoring Engine (Phase 4.2).

Verifies:
  - Percentile scores and fractional average ranks with ties.
  - All-equal inputs and boundary cases.
  - Monotonicity of percentile normalization.
  - Severity mapping and multi-advisory maximum aggregation.
  - Missing and unknown severity handling.
  - M6 gating and preservation of vulnerability assessment status.
  - M7 non-zero structural monitoring scores for unlabelled packages.
  - Deterministic results and output row uniqueness.
  - Correct strict and tie-expanded top-k set construction.
  - Jaccard overlap when tie-expanded set sizes differ.
  - No mutation of frozen Phase 3 baseline artifacts.
"""

import csv
import json
import os
import unittest
from pathlib import Path

from src.scoring.risk_prioritizer import (
    SEVERITY_WEIGHT_MAP,
    DEFAULT_UNKNOWN_SEVERITY_WEIGHT,
    DEFAULT_M7_ALPHA,
    map_severity,
    aggregate_max_severity,
    calculate_fractional_ranks,
    calculate_percentile_scores,
    determine_top_k_cutoff,
    get_top_k_strict,
    get_top_k_expanded,
    compute_jaccard_similarity,
    calculate_prioritization_scores,
    analyze_graph_collinearity_and_alternatives,
)

BASE_DIR = Path("E:/SentinelGraph")
DATASET_DIR = BASE_DIR / "dataset_bundle"
PROCESSED_DIR = DATASET_DIR / "processed"
VALIDATION_DIR = DATASET_DIR / "validation"


class TestRankingAndPercentiles(unittest.TestCase):
    """Test tie-aware fractional mid-ranking and percentile normalization."""

    def test_fractional_ranks_empty_and_single(self):
        self.assertEqual(calculate_fractional_ranks([]), [])
        self.assertEqual(calculate_fractional_ranks([42.0]), [1.0])

    def test_fractional_ranks_unique(self):
        # Descending: largest value gets rank 1
        vals = [10.0, 8.0, 5.0, 2.0]
        ranks = calculate_fractional_ranks(vals, descending=True)
        self.assertEqual(ranks, [1.0, 2.0, 3.0, 4.0])

    def test_fractional_ranks_with_ties(self):
        # Two 10s (span positions 1, 2 -> 1.5)
        # Three 5s (span positions 3, 4, 5 -> 4.0)
        # One 1 (position 6 -> 6.0)
        vals = [10.0, 10.0, 5.0, 5.0, 5.0, 1.0]
        ranks = calculate_fractional_ranks(vals, descending=True)
        self.assertEqual(ranks, [1.5, 1.5, 4.0, 4.0, 4.0, 6.0])

    def test_fractional_ranks_all_equal(self):
        # 4 identical elements span positions 1, 2, 3, 4 -> average rank 2.5
        vals = [7.0, 7.0, 7.0, 7.0]
        ranks = calculate_fractional_ranks(vals, descending=True)
        self.assertEqual(ranks, [2.5, 2.5, 2.5, 2.5])
        self.assertEqual(sum(ranks), 4 * 5 / 2.0)

    def test_rank_sum_invariant(self):
        # Sum of ranks across N elements must always equal N * (N + 1) / 2
        import random
        rng = random.Random(42)
        for n in [2, 5, 10, 50, 100]:
            vals = [rng.choice([1, 2, 3, 5, 8, 13]) for _ in range(n)]
            ranks = calculate_fractional_ranks(vals, descending=True)
            expected_sum = n * (n + 1) / 2.0
            self.assertAlmostEqual(sum(ranks), expected_sum, places=6)

    def test_percentile_scores_empty_and_single(self):
        self.assertEqual(calculate_percentile_scores([]), [])
        self.assertEqual(calculate_percentile_scores([10.0]), [0.5])

    def test_percentile_scores_unique(self):
        vals = [10.0, 6.0, 2.0]
        pcts = calculate_percentile_scores(vals, descending=True)
        self.assertAlmostEqual(pcts[0], 1.0)
        self.assertAlmostEqual(pcts[1], 0.5)
        self.assertAlmostEqual(pcts[2], 0.0)

    def test_percentile_scores_all_equal(self):
        vals = [3.14, 3.14, 3.14, 3.14, 3.14]
        pcts = calculate_percentile_scores(vals, descending=True)
        for p in pcts:
            self.assertAlmostEqual(p, 0.5)

    def test_percentile_monotonicity(self):
        vals = [100.0, 80.0, 80.0, 50.0, 20.0, 0.0]
        pcts = calculate_percentile_scores(vals, descending=True)
        for i in range(len(vals) - 1):
            if vals[i] > vals[i + 1]:
                self.assertGreater(pcts[i], pcts[i + 1])
            elif vals[i] == vals[i + 1]:
                self.assertAlmostEqual(pcts[i], pcts[i + 1])


class TestSeverityMappingAndAggregation(unittest.TestCase):
    """Test severity mapping, unknown handling, and multi-advisory max aggregation."""

    def test_canonical_severity_mapping(self):
        self.assertEqual(map_severity("CRITICAL"), 1.0)
        self.assertEqual(map_severity("HIGH"), 0.8)
        self.assertEqual(map_severity("MODERATE"), 0.5)
        self.assertEqual(map_severity("MEDIUM"), 0.5)
        self.assertEqual(map_severity("LOW"), 0.2)
        self.assertEqual(map_severity("UNKNOWN"), 0.35)
        self.assertEqual(map_severity("UNRATED"), 0.35)
        self.assertEqual(map_severity("NONE"), 0.0)
        self.assertEqual(map_severity("NO_KNOWN_MATCH"), 0.0)

    def test_severity_case_and_whitespace(self):
        self.assertEqual(map_severity("  high  "), 0.8)
        self.assertEqual(map_severity("critical"), 1.0)
        self.assertEqual(map_severity("mEdIuM"), 0.5)

    def test_missing_and_unknown_severity_handling(self):
        self.assertEqual(map_severity(None), 0.0)
        self.assertEqual(map_severity(""), 0.0)
        self.assertEqual(map_severity("   "), 0.0)
        # Unrecognized severity receives default unknown weight
        self.assertEqual(map_severity("CUSTOM_UNRATED_SEVERITY"), DEFAULT_UNKNOWN_SEVERITY_WEIGHT)

    def test_multi_advisory_max_aggregation(self):
        self.assertEqual(aggregate_max_severity(["LOW", "HIGH", "MODERATE"]), 0.8)
        self.assertEqual(aggregate_max_severity(["LOW", "CRITICAL"]), 1.0)
        self.assertEqual(aggregate_max_severity(["LOW", "LOW"]), 0.2)
        self.assertEqual(aggregate_max_severity([]), 0.0)
        self.assertEqual(aggregate_max_severity([None, ""]), 0.0)


class TestTopKTieBoundariesAndJaccard(unittest.TestCase):
    """Test top-k cutoff determination, strict vs expanded sets, and Jaccard overlap."""

    def test_top_k_cutoff_determination(self):
        scores = [1.0, 0.8, 0.8, 0.5, 0.2]
        self.assertAlmostEqual(determine_top_k_cutoff(scores, 1), 1.0)
        self.assertAlmostEqual(determine_top_k_cutoff(scores, 2), 0.8)
        self.assertAlmostEqual(determine_top_k_cutoff(scores, 3), 0.8)
        self.assertAlmostEqual(determine_top_k_cutoff(scores, 4), 0.5)
        self.assertAlmostEqual(determine_top_k_cutoff(scores, 5), 0.2)

    def test_top_k_strict_ordering(self):
        records = [
            {"package_name": "pkg_b", "score": 0.8},
            {"package_name": "pkg_a", "score": 0.8},
            {"package_name": "pkg_c", "score": 1.0},
        ]
        strict = get_top_k_strict(records, score_key="score", k=2)
        # pkg_c is highest (1.0); between pkg_a and pkg_b tied at 0.8, pkg_a comes first alphabetically
        self.assertEqual(strict, ["pkg_c", "pkg_a"])

    def test_top_k_expanded_with_boundary_tie(self):
        records = [
            {"package_name": "p1", "score": 1.0},
            {"package_name": "p2", "score": 0.8},
            {"package_name": "p3", "score": 0.8},
            {"package_name": "p4", "score": 0.8},
            {"package_name": "p5", "score": 0.3},
        ]
        # At k=2, cutoff score is 0.8.
        # Strict top-2 has size 2 (p1 and p2).
        # Tie-expanded top-2 includes ALL records with score >= 0.8: p1, p2, p3, p4 (size 4).
        cutoff, expanded, strict = get_top_k_expanded(records, score_key="score", k=2)
        self.assertAlmostEqual(cutoff, 0.8)
        self.assertEqual(len(strict), 2)
        self.assertEqual(len(expanded), 4)
        self.assertEqual(expanded, {"p1", "p2", "p3", "p4"})

    def test_top_k_all_equal_case(self):
        records = [{"package_name": f"pkg_{i}", "score": 0.5} for i in range(10)]
        cutoff, expanded, strict = get_top_k_expanded(records, score_key="score", k=4)
        self.assertAlmostEqual(cutoff, 0.5)
        self.assertEqual(len(strict), 4)
        self.assertEqual(len(expanded), 10)  # All 10 packages included in tie-expanded set

    def test_jaccard_similarity(self):
        set_a = {"pkg_1", "pkg_2", "pkg_3"}
        set_b = {"pkg_2", "pkg_3", "pkg_4"}
        # Intersection: 2 (pkg_2, pkg_3); Union: 4 (pkg_1, pkg_2, pkg_3, pkg_4) -> 2/4 = 0.5
        self.assertAlmostEqual(compute_jaccard_similarity(set_a, set_b), 0.5)
        self.assertAlmostEqual(compute_jaccard_similarity(set_a, set_a), 1.0)
        self.assertAlmostEqual(compute_jaccard_similarity(set(), set()), 1.0)
        self.assertAlmostEqual(compute_jaccard_similarity(set_a, {"pkg_9"}), 0.0)


class TestPrioritizationScoringPipeline(unittest.TestCase):
    """Test output artifacts, invariants, and trajectory of the 6 positive matches."""

    @classmethod
    def setUpClass(cls):
        cls.scores_csv_path = PROCESSED_DIR / "package_prioritization_scores.csv"
        cls.validation_csv_path = VALIDATION_DIR / "phase4_scoring_validation_report.csv"
        cls.summary_json_path = VALIDATION_DIR / "phase4_scoring_summary.json"

        # Load scores CSV
        with open(cls.scores_csv_path, "r", encoding="utf-8-sig") as f:
            cls.scores_rows = list(csv.DictReader(f))

        # Load summary JSON
        with open(cls.summary_json_path, "r", encoding="utf-8") as f:
            cls.summary = json.load(f)

    def test_scores_csv_exact_count_and_uniqueness(self):
        self.assertEqual(len(self.scores_rows), 1000)
        names = [r["package_name"] for r in self.scores_rows]
        self.assertEqual(len(set(names)), 1000)

    def test_collection_failures_segregated(self):
        names = {r["package_name"] for r in self.scores_rows}
        self.assertNotIn("@typescript/native", names)
        self.assertNotIn("@repo/tsconfig", names)

    def test_rank_sum_invariants_across_all_methods(self):
        expected_sum = 1000.0 * 1001.0 / 2.0  # 500,500.0
        method_cols = [
            "m1_vuln_severity_avg_rank",
            "m2_graph_pagerank_avg_rank",
            "m3_graph_indegree_avg_rank",
            "m4_graph_reach_avg_rank",
            "m5_graph_composite_avg_rank",
            "m6_combined_gated_avg_rank",
            "m7_combined_additive_avg_rank",
            "m8_sensitivity_all_avg_rank",
        ]
        for col in method_cols:
            actual_sum = sum(float(r[col]) for r in self.scores_rows)
            self.assertAlmostEqual(actual_sum, expected_sum, places=1, msg=f"Rank sum failed for {col}")

    def test_m6_gating_and_unlabelled_scores(self):
        for r in self.scores_rows:
            if r["vulnerability_assessment_status"] == "MATCHED_VULNERABILITY":
                self.assertGreater(float(r["m6_combined_gated_score"]), 0.0)
            else:
                self.assertEqual(float(r["m6_combined_gated_score"]), 0.0)
                self.assertEqual(r["vulnerability_assessment_status"], "NO_KNOWN_MATCH")
                self.assertAlmostEqual(float(r["m6_combined_gated_avg_rank"]), 503.5)

    def test_m7_structural_monitoring_exposure(self):
        # In M7, unlabelled packages receive non-zero structural monitoring scores
        unlabelled_m7 = [
            float(r["m7_combined_additive_score"])
            for r in self.scores_rows
            if r["vulnerability_assessment_status"] == "NO_KNOWN_MATCH"
        ]
        self.assertEqual(len(unlabelled_m7), 994)
        self.assertTrue(all(s > 0.0 for s in unlabelled_m7))
        # Verify open world disclaimer is present
        self.assertTrue(all("NO_KNOWN_MATCH" in r["open_world_disclaimer"] for r in self.scores_rows))

    def test_trajectory_of_six_known_positives(self):
        pos_map = {r["package_name"]: r for r in self.scores_rows if r["vulnerability_assessment_status"] == "MATCHED_VULNERABILITY"}
        self.assertEqual(len(pos_map), 6)

        # 1. Under M1, all 5 HIGH packages tie at rank 3.0; request at rank 6.0
        self.assertAlmostEqual(float(pos_map["hoek"]["m1_vuln_severity_avg_rank"]), 3.0)
        self.assertAlmostEqual(float(pos_map["ammo"]["m1_vuln_severity_avg_rank"]), 3.0)
        self.assertAlmostEqual(float(pos_map["hapi"]["m1_vuln_severity_avg_rank"]), 3.0)
        self.assertAlmostEqual(float(pos_map["node-forge"]["m1_vuln_severity_avg_rank"]), 3.0)
        self.assertAlmostEqual(float(pos_map["urllib"]["m1_vuln_severity_avg_rank"]), 3.0)
        self.assertAlmostEqual(float(pos_map["request"]["m1_vuln_severity_avg_rank"]), 6.0)

        # 2. Under M6, hoek is #1, ammo is #2, hapi/node-forge/urllib tie at #4.0, request is #6
        self.assertAlmostEqual(float(pos_map["hoek"]["m6_combined_gated_avg_rank"]), 1.0)
        self.assertAlmostEqual(float(pos_map["ammo"]["m6_combined_gated_avg_rank"]), 2.0)
        self.assertAlmostEqual(float(pos_map["hapi"]["m6_combined_gated_avg_rank"]), 4.0)
        self.assertAlmostEqual(float(pos_map["node-forge"]["m6_combined_gated_avg_rank"]), 4.0)
        self.assertAlmostEqual(float(pos_map["urllib"]["m6_combined_gated_avg_rank"]), 4.0)
        self.assertAlmostEqual(float(pos_map["request"]["m6_combined_gated_avg_rank"]), 6.0)

        # 3. Under M8 (all-declarations sensitivity), node-forge jumps to rank 2.0 due to giant SCC reach
        self.assertAlmostEqual(float(pos_map["node-forge"]["m8_sensitivity_all_avg_rank"]), 2.0)

    def test_top_k_m1_saturation_at_k10(self):
        # M1 at k=10 must expand to all 1000 packages due to zero-score tie block
        top10_m1 = self.summary["top_k_summary"]["top_10"]["M1"]
        self.assertEqual(top10_m1["cutoff_score"], 0.0)
        self.assertEqual(top10_m1["strict_size"], 10)
        self.assertEqual(top10_m1["tie_expanded_size"], 1000)

    def test_validation_report_has_all_passing_checks(self):
        with open(self.validation_csv_path, "r", encoding="utf-8-sig") as f:
            checks = list(csv.DictReader(f))
        self.assertEqual(len(checks), 10)
        for c in checks:
            self.assertEqual(c["status"], "PASS", msg=f"Check {c['check_id']} failed: {c['details']}")

    def test_no_mutation_of_phase3_artifacts(self):
        # Confirm that Phase 3 baseline tables exist and have not been deleted or emptied
        baseline_files = [
            PROCESSED_DIR / "package_graph_metrics.csv",
            PROCESSED_DIR / "downstream_impact.csv",
            PROCESSED_DIR / "vulnerability_assessments.csv",
            PROCESSED_DIR / "advisory_matches.csv",
            PROCESSED_DIR / "dependency_graph_induced_runtime.graphml",
            PROCESSED_DIR / "dependency_graph_induced.graphml",
        ]
        for f in baseline_files:
            self.assertTrue(f.exists(), msg=f"Frozen baseline file missing: {f}")
            self.assertGreater(f.stat().st_size, 0, msg=f"Frozen baseline file empty: {f}")

    def test_collinearity_and_alternative_formulations_diagnostic(self):
        with open(PROCESSED_DIR / "package_graph_metrics.csv", "r", encoding="utf-8-sig") as f:
            metrics_rows = list(csv.DictReader(f))
        diag = analyze_graph_collinearity_and_alternatives(metrics_rows, self.scores_rows)
        self.assertEqual(diag["population_size"], 1000)
        # M3 and M4 are strongly collinear (> 0.95)
        self.assertGreater(diag["correlations"]["m3_vs_m4"]["pearson_r"], 0.95)
        # Transitive excess still retains substantial correlation (> 0.65) with M3 and M4
        self.assertGreater(diag["correlations"]["m3_vs_m_excess"]["pearson_r"], 0.65)
        self.assertGreater(diag["correlations"]["m4_vs_m_excess"]["pearson_r"], 0.65)
        # Baseline M5 has exact 1.0 agreement with itself
        self.assertEqual(diag["alternative_formulations"]["baseline_m5"]["top_k_overlap"], 200)
        self.assertIn("drop_m3", diag["alternative_formulations"])
        self.assertIn("transitive_excess", diag["alternative_formulations"])
        self.assertIn("max_exposure", diag["alternative_formulations"])


if __name__ == "__main__":
    unittest.main()
