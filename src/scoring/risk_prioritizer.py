"""SentinelGraph Prioritization Scoring Engine (Phase 4.2).

Implements eight reproducible prioritization methods combining vulnerability
evidence and graph topological metrics across the collected 1,000-package
npm dependency graph.

Methods:
  - M1 (M1_VULN_SEV): Package-level maximum mapped OSV advisory severity.
  - M2 (M2_GRAPH_PR): Normalized runtime PageRank percentile rank.
  - M3 (M3_GRAPH_INDEG): Normalized runtime distinct in-degree percentile rank.
  - M4 (M4_GRAPH_REACH): Normalized runtime downstream-dependent-count percentile rank.
  - M5 (M5_GRAPH_COMPOSITE): Equal-weighted average of M2, M3, and M4 percentile scores.
  - M6 (M6_COMBINED_GATED): Remediation triage multiplier S_vuln * (1 + S_graph).
  - M7 (M7_COMBINED_ADDITIVE): Attack-surface monitoring hybrid alpha * S_vuln + (1 - alpha) * S_graph (default alpha=0.5).
  - M8 (M8_SENSITIVITY_ALL): All-declarations sensitivity comparison using all-edge graph metrics.

All ranking operations use tie-aware fractional mid-ranks and percentile normalization.
Deterministic secondary sort by package_name is used strictly for serialization/display
and is never interpreted as risk differentiation.
"""

from __future__ import annotations

import csv
import json
import logging
import math
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, Iterable, List, Optional, Sequence, Set, Tuple

from src.schemas.common import normalize_vulnerability_status

logger = logging.getLogger("sentinelgraph.scoring.risk_prioritizer")

# -----------------------------------------------------------------------------
# Severity Weights and Constants
# -----------------------------------------------------------------------------

# Proposed experimental ordinal severity mapping.
# NOTE: This is a proposed heuristic mapping for comparative ranking exploration;
# it is NOT a universal risk standard or calibrated actuarial exploit probability.
SEVERITY_WEIGHT_MAP: Dict[str, float] = {
    "CRITICAL": 1.0,
    "HIGH": 0.8,
    "MODERATE": 0.5,
    "MEDIUM": 0.5,
    "LOW": 0.2,
    "UNKNOWN": 0.35,
    "UNRATED": 0.35,
    "NONE": 0.0,
    "NO_KNOWN_MATCH": 0.0,
}

DEFAULT_UNKNOWN_SEVERITY_WEIGHT: float = 0.35
DEFAULT_M7_ALPHA: float = 0.5

OPEN_WORLD_DISCLAIMER: str = (
    "Absence of an OSV advisory (status NO_KNOWN_MATCH) strictly indicates no "
    "documented match in the queried OSV snapshot, NOT proof of security. "
    "M7 structural exposure score indicates attack-surface monitoring priority, "
    "NOT evidence of vulnerability presence or exploitability."
)


# -----------------------------------------------------------------------------
# Severity Mapping & Aggregation
# -----------------------------------------------------------------------------

def map_severity(severity_str: Optional[str]) -> float:
    """Map a qualitative OSV severity string to an experimental ordinal weight in [0, 1].

    Args:
        severity_str: Raw severity label from OSV/advisory metadata.

    Returns:
        Ordinal float weight between 0.0 and 1.0.
    """
    if severity_str is None:
        return 0.0
    cleaned = str(severity_str).strip().upper()
    if not cleaned or cleaned in ("NONE", "NO_KNOWN_MATCH", "NOT_APPLICABLE"):
        return 0.0
    if cleaned in SEVERITY_WEIGHT_MAP:
        return SEVERITY_WEIGHT_MAP[cleaned]
    # Unrecognized non-empty severity strings receive the unrated/unknown weight
    logger.debug("Unrecognized severity '%s' mapped to default unknown weight %s", severity_str, DEFAULT_UNKNOWN_SEVERITY_WEIGHT)
    return DEFAULT_UNKNOWN_SEVERITY_WEIGHT


def aggregate_max_severity(severities: Iterable[Optional[str]]) -> float:
    """Aggregate multiple advisory severities using the Maximum Severity Policy (max).

    Standard worst-case cybersecurity flaw triage convention: a package's vulnerability
    severity is governed by the highest-severity flaw present.

    Args:
        severities: Iterable of severity strings associated with active advisories.

    Returns:
        Maximum mapped severity weight in [0, 1], or 0.0 if empty.
    """
    weights = [map_severity(s) for s in severities if s is not None and str(s).strip()]
    return max(weights) if weights else 0.0


# -----------------------------------------------------------------------------
# Ranking & Percentile Normalization
# -----------------------------------------------------------------------------

def calculate_fractional_ranks(values: Sequence[float], descending: bool = True) -> List[float]:
    """Calculate analytical tie-aware fractional mid-ranks for a sequence of values.

    Formula:
        For element x_i:
          n_greater = count(x_j > x_i)  [or x_j < x_i if descending=False]
          n_equal   = count(x_j == x_i)
          r_avg(x_i) = 1 + n_greater + (n_equal - 1) / 2.0

    Guarantees:
        - 1-indexed ranks where rank 1 corresponds to the highest priority (largest value if descending=True).
        - Sum of ranks across N elements equals N * (N + 1) / 2.
        - Identical values receive identical fractional ranks.

    Args:
        values: Sequence of numeric values to rank.
        descending: True for standard descending sort (larger value -> lower rank number).

    Returns:
        List of fractional average ranks of length equal to values.
    """
    n = len(values)
    if n == 0:
        return []
    if n == 1:
        return [1.0]

    # Sort to determine first position (n_greater) and count (n_equal) in O(N log N)
    sorted_vals = sorted(values, reverse=descending)

    first_index: Dict[float, int] = {}
    counts: Dict[float, int] = {}
    for idx, v in enumerate(sorted_vals):
        if v not in first_index:
            first_index[v] = idx
            counts[v] = 0
        counts[v] += 1

    ranks: List[float] = []
    for v in values:
        n_greater = first_index[v]
        n_equal = counts[v]
        r_avg = 1.0 + n_greater + (n_equal - 1) / 2.0
        ranks.append(r_avg)

    return ranks


def calculate_percentile_scores(values: Sequence[float], descending: bool = True) -> List[float]:
    """Normalize numeric values to percentile scores in [0, 1] using tie-aware fractional mid-ranks.

    Formula:
        PctRank(x_i) = (N - r_avg(x_i)) / (N - 1.0) for N > 1.

    Properties:
        - Strict monotonicity: if x_a > x_b, PctRank(x_a) >= PctRank(x_b) (when descending=True).
        - Unique maximum receives 1.0; unique minimum receives 0.0.
        - All-equal values convention: when all N values are equal, n_greater = 0, n_equal = N,
          yielding r_avg = (N + 1) / 2, which gives PctRank = ((N - 1) / 2) / (N - 1) = 0.5.
        - Boundary case N = 1 returns [0.5].

    Args:
        values: Sequence of numeric values.
        descending: True if larger raw values represent higher priority/prestige.

    Returns:
        List of normalized percentile scores in [0.0, 1.0].
    """
    n = len(values)
    if n == 0:
        return []
    if n == 1:
        return [0.5]

    ranks = calculate_fractional_ranks(values, descending=descending)
    return [(float(n) - r) / (float(n) - 1.0) for r in ranks]


# -----------------------------------------------------------------------------
# Top-k Set Construction and Cutoff Boundary Handling
# -----------------------------------------------------------------------------

def determine_top_k_cutoff(scores: Sequence[float], k: int) -> float:
    """Determine the exact cutoff score at 1-based position k from descending sorted scores.

    Args:
        scores: Sequence of scores across all packages.
        k: 1-based threshold (1 <= k <= N).

    Returns:
        Score at position k in descending sorted order.
    """
    n = len(scores)
    if n == 0 or k <= 0:
        raise ValueError("scores sequence must be non-empty and k must be positive")
    clamped_k = min(k, n)
    sorted_scores = sorted(scores, reverse=True)
    return float(sorted_scores[clamped_k - 1])


def get_top_k_strict(
    records: Sequence[Dict[str, Any]],
    score_key: str,
    k: int,
    name_key: str = "package_name",
) -> List[str]:
    """Extract strict top-k package names using deterministic display ordering.

    NOTE: Packages sharing identical scores at the k-th boundary may be arbitrarily
    separated based solely on the alphabetical secondary sort key. This strict set is
    provided for serialization and display purposes only and must NOT be interpreted
    as risk differentiation among tied packages.

    Args:
        records: List of package records.
        score_key: Dictionary key for the numeric score.
        k: Cutoff size.
        name_key: Key for package identifier.

    Returns:
        List of package names of length min(k, len(records)).
    """
    n = len(records)
    if n == 0 or k <= 0:
        return []
    clamped_k = min(k, n)
    sorted_records = sorted(
        records,
        key=lambda r: (-float(r[score_key]), str(r[name_key])),
    )
    return [str(r[name_key]) for r in sorted_records[:clamped_k]]


def get_top_k_expanded(
    records: Sequence[Dict[str, Any]],
    score_key: str,
    k: int,
    name_key: str = "package_name",
    tolerance: float = 1e-12,
) -> Tuple[float, Set[str], List[str]]:
    """Determine the tie-expanded top-k set and cutoff score according to Stage A specifications.

    Specification:
        1. Sort scores in descending order.
        2. Determine score s_k at the k-th position.
        3. Strict top-k set: first min(k, N) packages in deterministic display order (score desc, name asc).
        4. Tie-expanded top-k set: ALL packages whose score is greater than or equal to s_k:
           Top_k_expanded = { p in V | score(p) >= s_k }
        5. In all-equal-score case: cutoff score is s, strict size is min(k, N), tie-expanded set contains all N packages.

    Args:
        records: Sequence of package records.
        score_key: Field containing the numeric score.
        k: Threshold rank index (1-indexed).
        name_key: Field containing package name.
        tolerance: Numeric epsilon for floating-point comparisons.

    Returns:
        Tuple of (cutoff_score, tie_expanded_set, strict_list).
    """
    n = len(records)
    if n == 0 or k <= 0:
        return 0.0, set(), []

    clamped_k = min(k, n)
    sorted_records = sorted(
        records,
        key=lambda r: (-float(r[score_key]), str(r[name_key])),
    )
    cutoff_score = float(sorted_records[clamped_k - 1][score_key])

    strict_list = [str(r[name_key]) for r in sorted_records[:clamped_k]]
    expanded_set = {
        str(r[name_key])
        for r in records
        if float(r[score_key]) >= (cutoff_score - tolerance)
    }

    return cutoff_score, expanded_set, strict_list


def compute_jaccard_similarity(set_a: Set[str], set_b: Set[str]) -> float:
    """Calculate Jaccard set similarity: |A cap B| / |A cup B|.

    Args:
        set_a: First set of package names.
        set_b: Second set of package names.

    Returns:
        Jaccard similarity float in [0.0, 1.0]. Returns 1.0 if both sets are empty.
    """
    if not set_a and not set_b:
        return 1.0
    union = set_a | set_b
    if not union:
        return 1.0
    return len(set_a & set_b) / float(len(union))


# -----------------------------------------------------------------------------
# Prioritization Engine Pipeline
# -----------------------------------------------------------------------------

def calculate_prioritization_scores(
    metrics_records: Sequence[Dict[str, Any]],
    alpha: float = DEFAULT_M7_ALPHA,
) -> List[Dict[str, Any]]:
    """Execute the full Phase 4.2 scoring engine across collected package records.

    Calculates scores and analytical tie-aware average ranks for methods M1 through M8:
      - M1 (M1_VULN_SEV): max OSV mapped severity.
      - M2 (M2_GRAPH_PR): runtime PageRank percentile rank.
      - M3 (M3_GRAPH_INDEG): runtime distinct in-degree percentile rank.
      - M4 (M4_GRAPH_REACH): runtime downstream reachability percentile rank.
      - M5 (M5_GRAPH_COMPOSITE): equal-weighted average of M2, M3, M4 percentiles.
      - M6 (M6_COMBINED_GATED): S_vuln * (1 + S_graph) (0.0 for unlabelled packages).
      - M7 (M7_COMBINED_ADDITIVE): alpha * S_vuln + (1 - alpha) * S_graph (structural monitoring).
      - M8 (M8_SENSITIVITY_ALL): all-declarations sensitivity comparison using all-graph percentiles.

    Args:
        metrics_records: List of dictionary records loaded from package_graph_metrics.csv.
        alpha: Weighting parameter for M7 (default 0.5).

    Returns:
        List of 1,000 scored records with all analytical scores and ranks.
    """
    # Exclude any collection failure records that might be accidentally passed
    valid_records = [
        r for r in metrics_records
        if str(r.get("vulnerability_assessment_status", "")).strip().upper() != "QUERY_FAILED"
    ]

    n = len(valid_records)
    if n != 1000:
        logger.warning("Scoring population size is %d (expected 1,000 canonical packages)", n)

    # Validate required fields
    required_fields = [
        "package_name",
        "collected_version",
        "vulnerability_assessment_status",
        "in_degree_runtime",
        "pagerank_runtime",
        "downstream_dependents_count_runtime",
        "in_degree_all",
        "pagerank_all",
        "downstream_dependents_count_all",
    ]
    for field in required_fields:
        for r in valid_records:
            if field not in r or r[field] is None:
                raise ValueError(f"Required field '{field}' missing from package record '{r.get('package_name')}'")

    # Extract raw structural metrics
    pr_runtime_raw = [float(r["pagerank_runtime"]) for r in valid_records]
    indeg_runtime_raw = [float(r["in_degree_runtime"]) for r in valid_records]
    reach_runtime_raw = [float(r["downstream_dependents_count_runtime"]) for r in valid_records]

    pr_all_raw = [float(r["pagerank_all"]) for r in valid_records]
    indeg_all_raw = [float(r["in_degree_all"]) for r in valid_records]
    reach_all_raw = [float(r["downstream_dependents_count_all"]) for r in valid_records]

    # Compute percentile ranks for components across population
    pr_runtime_pct = calculate_percentile_scores(pr_runtime_raw, descending=True)
    indeg_runtime_pct = calculate_percentile_scores(indeg_runtime_raw, descending=True)
    reach_runtime_pct = calculate_percentile_scores(reach_runtime_raw, descending=True)

    pr_all_pct = calculate_percentile_scores(pr_all_raw, descending=True)
    indeg_all_pct = calculate_percentile_scores(indeg_all_raw, descending=True)
    reach_all_pct = calculate_percentile_scores(reach_all_raw, descending=True)

    # Compute M1: Vulnerability Severity
    m1_scores: List[float] = []
    for r in valid_records:
        status = normalize_vulnerability_status(r.get("vulnerability_assessment_status"), default_for_missing="INCONCLUSIVE")
        if status in ("MATCHED_VULNERABILITY", "SUCCESS_WITH_MATCHES"):
            raw_sevs = str(r.get("advisory_severities", "")).split(";")
            sev_list = [s.strip() for s in raw_sevs if s.strip()]
            m1_scores.append(aggregate_max_severity(sev_list))
        else:
            # NO_KNOWN_MATCH or unlabelled/inconclusive
            m1_scores.append(0.0)

    # Compute M2, M3, M4
    m2_scores = list(pr_runtime_pct)
    m3_scores = list(indeg_runtime_pct)
    m4_scores = list(reach_runtime_pct)

    # Compute M5: Composite Graph Baseline (equal-weighted average of M2, M3, M4)
    m5_scores = [
        (p + i + rc) / 3.0
        for p, i, rc in zip(m2_scores, m3_scores, m4_scores)
    ]

    # Compute M6: Gated Remediation Triage
    # S_gated = S_vuln * (1 + S_graph). If S_vuln == 0.0, score is strictly 0.0.
    m6_scores = [
        v * (1.0 + g)
        for v, g in zip(m1_scores, m5_scores)
    ]

    # Compute M7: Additive Attack-Surface Monitoring
    # S_additive = alpha * S_vuln + (1 - alpha) * S_graph
    m7_scores = [
        alpha * v + (1.0 - alpha) * g
        for v, g in zip(m1_scores, m5_scores)
    ]

    # Compute M8: All-Declarations Sensitivity Model
    m8_graph_scores = [
        (p + i + rc) / 3.0
        for p, i, rc in zip(pr_all_pct, indeg_all_pct, reach_all_pct)
    ]
    m8_scores = [
        v * (1.0 + g)
        for v, g in zip(m1_scores, m8_graph_scores)
    ]

    # Compute analytical tie-aware fractional mid-ranks for each method
    m1_ranks = calculate_fractional_ranks(m1_scores, descending=True)
    m2_ranks = calculate_fractional_ranks(m2_scores, descending=True)
    m3_ranks = calculate_fractional_ranks(m3_scores, descending=True)
    m4_ranks = calculate_fractional_ranks(m4_scores, descending=True)
    m5_ranks = calculate_fractional_ranks(m5_scores, descending=True)
    m6_ranks = calculate_fractional_ranks(m6_scores, descending=True)
    m7_ranks = calculate_fractional_ranks(m7_scores, descending=True)
    m8_ranks = calculate_fractional_ranks(m8_scores, descending=True)

    timestamp = datetime.now(timezone.utc).isoformat()

    # Construct scored output records
    scored_records: List[Dict[str, Any]] = []
    for idx, r in enumerate(valid_records):
        rec: Dict[str, Any] = {
            "package_name": r["package_name"],
            "collected_version": r["collected_version"],
            "vulnerability_assessment_status": normalize_vulnerability_status(
                r.get("vulnerability_assessment_status"), default_for_missing="INCONCLUSIVE"
            ),
            "matched_advisories_count": int(r.get("matched_advisories_count", 0)),
            "matched_advisory_ids": r.get("matched_advisory_ids", ""),
            "advisory_severities": r.get("advisory_severities", ""),
            "mapped_vulnerability_severity": round(m1_scores[idx], 4),
            "m1_vuln_severity_score": round(m1_scores[idx], 4),
            "m1_vuln_severity_avg_rank": round(m1_ranks[idx], 2),
            "m2_graph_pagerank_score": round(m2_scores[idx], 6),
            "m2_graph_pagerank_avg_rank": round(m2_ranks[idx], 2),
            "m3_graph_indegree_score": round(m3_scores[idx], 6),
            "m3_graph_indegree_avg_rank": round(m3_ranks[idx], 2),
            "m4_graph_reach_score": round(m4_scores[idx], 6),
            "m4_graph_reach_avg_rank": round(m4_ranks[idx], 2),
            "m5_graph_composite_score": round(m5_scores[idx], 6),
            "m5_graph_composite_avg_rank": round(m5_ranks[idx], 2),
            "m6_combined_gated_score": round(m6_scores[idx], 6),
            "m6_combined_gated_avg_rank": round(m6_ranks[idx], 2),
            "m7_combined_additive_score": round(m7_scores[idx], 6),
            "m7_combined_additive_avg_rank": round(m7_ranks[idx], 2),
            "m8_sensitivity_all_score": round(m8_scores[idx], 6),
            "m8_sensitivity_all_avg_rank": round(m8_ranks[idx], 2),
            "m7_alpha_weight": alpha,
            "open_world_disclaimer": OPEN_WORLD_DISCLAIMER,
            "calculated_at": timestamp,
        }
        scored_records.append(rec)

    # Sort output deterministically: primary key M6 score desc, secondary package_name asc
    scored_records.sort(key=lambda item: (-float(item["m6_combined_gated_score"]), str(item["package_name"])))

    return scored_records


# -----------------------------------------------------------------------------
# Pipeline Execution & Validation Export
# -----------------------------------------------------------------------------

def run_scoring_pipeline(
    input_metrics_path: Path,
    output_scores_path: Path,
    output_validation_report_path: Path,
    output_summary_json_path: Path,
    alpha: float = DEFAULT_M7_ALPHA,
) -> Dict[str, Any]:
    """Execute the end-to-end prioritization scoring and export pipeline.

    Args:
        input_metrics_path: Path to dataset_bundle/processed/package_graph_metrics.csv.
        output_scores_path: Path to dataset_bundle/processed/package_prioritization_scores.csv.
        output_validation_report_path: Path to dataset_bundle/validation/phase4_scoring_validation_report.csv.
        output_summary_json_path: Path to dataset_bundle/validation/phase4_scoring_summary.json.
        alpha: M7 combination weight.

    Returns:
        Dictionary containing pipeline execution summary and invariant validation results.
    """
    logger.info("Starting SentinelGraph Phase 4.2 scoring pipeline...")

    # 1. Load input graph metrics
    if not input_metrics_path.exists():
        raise FileNotFoundError(f"Input file not found: {input_metrics_path}")

    with open(input_metrics_path, "r", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        raw_rows = list(reader)

    logger.info("Loaded %d rows from %s", len(raw_rows), input_metrics_path)

    # 2. Filter collection failures
    scoring_rows = [
        r for r in raw_rows
        if str(r.get("vulnerability_assessment_status", "")).strip().upper() != "QUERY_FAILED"
    ]
    failed_rows = [
        r for r in raw_rows
        if str(r.get("vulnerability_assessment_status", "")).strip().upper() == "QUERY_FAILED"
    ]

    if len(scoring_rows) != 1000:
        raise ValueError(f"Expected exactly 1,000 canonical package records for scoring, found {len(scoring_rows)}")

    # 3. Compute prioritization scores
    scored_records = calculate_prioritization_scores(scoring_rows, alpha=alpha)

    # 4. Export package_prioritization_scores.csv
    fieldnames = list(scored_records[0].keys())
    output_scores_path.parent.mkdir(parents=True, exist_ok=True)
    with open(output_scores_path, "w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(scored_records)

    logger.info("Exported %d scored records to %s", len(scored_records), output_scores_path)

    # 5. Perform Invariant Checks
    validation_checks: List[Dict[str, Any]] = []

    def add_check(check_id: str, area: str, description: str, passed: bool, details: str) -> None:
        validation_checks.append({
            "check_id": check_id,
            "area": area,
            "description": description,
            "status": "PASS" if passed else "FAIL",
            "details": details,
        })

    # Check 1: Record count
    add_check(
        "CHK-01", "Integrity", "Canonical scoring population count equals 1,000",
        len(scored_records) == 1000,
        f"Actual count: {len(scored_records)}"
    )

    # Check 2: Excluded failures
    add_check(
        "CHK-02", "Integrity", "Failed collection records segregated outside scoring table",
        len(failed_rows) == 0 or all(r["package_name"] in {"@typescript/native", "@repo/tsconfig"} for r in failed_rows),
        f"Segregated failures: {len(failed_rows)}"
    )

    # Check 3: Unique package names
    names = [r["package_name"] for r in scored_records]
    add_check(
        "CHK-03", "Integrity", "All 1,000 package names are unique",
        len(set(names)) == 1000,
        f"Unique names: {len(set(names))}"
    )

    # Check 4: Rank sums invariant: sum(ranks) == N*(N+1)/2 = 500,500.0
    expected_sum = 1000.0 * 1001.0 / 2.0  # 500500.0
    method_keys = [
        ("m1", "m1_vuln_severity_avg_rank"),
        ("m2", "m2_graph_pagerank_avg_rank"),
        ("m3", "m3_graph_indegree_avg_rank"),
        ("m4", "m4_graph_reach_avg_rank"),
        ("m5", "m5_graph_composite_avg_rank"),
        ("m6", "m6_combined_gated_avg_rank"),
        ("m7", "m7_combined_additive_avg_rank"),
        ("m8", "m8_sensitivity_all_avg_rank"),
    ]
    rank_sum_passes = True
    rank_sum_details = []
    for m_label, col in method_keys:
        col_sum = sum(float(r[col]) for r in scored_records)
        diff = abs(col_sum - expected_sum)
        if diff > 1e-3:
            rank_sum_passes = False
        rank_sum_details.append(f"{m_label}: {col_sum:.1f}")

    add_check(
        "CHK-04", "Mathematical Invariants", "Analytical rank sums equal N*(N+1)/2 = 500,500.0",
        rank_sum_passes,
        ", ".join(rank_sum_details)
    )

    # Check 5: Score bounds
    bounds_pass = True
    for r in scored_records:
        for m in ["m1", "m2", "m3", "m4", "m5", "m7"]:
            score_val = float(r[f"{m}_{'vuln_severity' if m=='m1' else 'graph_pagerank' if m=='m2' else 'graph_indegree' if m=='m3' else 'graph_reach' if m=='m4' else 'graph_composite' if m=='m5' else 'combined_additive'}_score"])
            if not (0.0 <= score_val <= 1.0):
                bounds_pass = False
        # M6 and M8 are in [0, 2.0]
        m6_val = float(r["m6_combined_gated_score"])
        m8_val = float(r["m8_sensitivity_all_score"])
        if not (0.0 <= m6_val <= 2.0) or not (0.0 <= m8_val <= 2.0):
            bounds_pass = False

    add_check(
        "CHK-05", "Mathematical Invariants", "All method scores within valid mathematical bounds",
        bounds_pass,
        "M1-M5, M7 in [0, 1]; M6, M8 in [0, 2]"
    )

    # Check 6: Known positives verification
    pos_map = {r["package_name"]: r for r in scored_records if r["vulnerability_assessment_status"] == "MATCHED_VULNERABILITY"}
    add_check(
        "CHK-06", "Case Study", "Exactly 6 verified positive matches present",
        len(pos_map) == 6,
        f"Matches: {list(pos_map.keys())}"
    )

    # Check 7: M6 order of positives: hoek #1, ammo #2, hapi/node-forge/urllib tied #3-5 (avg rank 4.0), request #6
    pos_order_pass = (
        float(pos_map["hoek"]["m6_combined_gated_avg_rank"]) == 1.0 and
        float(pos_map["ammo"]["m6_combined_gated_avg_rank"]) == 2.0 and
        float(pos_map["hapi"]["m6_combined_gated_avg_rank"]) == 4.0 and
        float(pos_map["node-forge"]["m6_combined_gated_avg_rank"]) == 4.0 and
        float(pos_map["urllib"]["m6_combined_gated_avg_rank"]) == 4.0 and
        float(pos_map["request"]["m6_combined_gated_avg_rank"]) == 6.0
    )
    add_check(
        "CHK-07", "Case Study", "M6 correctly differentiates positives: hoek=1, ammo=2, hapi/node-forge/urllib=4, request=6",
        pos_order_pass,
        f"hoek={pos_map['hoek']['m6_combined_gated_avg_rank']}, ammo={pos_map['ammo']['m6_combined_gated_avg_rank']}, "
        f"hapi={pos_map['hapi']['m6_combined_gated_avg_rank']}, node-forge={pos_map['node-forge']['m6_combined_gated_avg_rank']}, "
        f"urllib={pos_map['urllib']['m6_combined_gated_avg_rank']}, request={pos_map['request']['m6_combined_gated_avg_rank']}"
    )

    # Check 8: M6 Gating: unlabelled packages strictly have score 0.0
    unlabelled_zero = all(
        float(r["m6_combined_gated_score"]) == 0.0
        for r in scored_records
        if r["vulnerability_assessment_status"] != "MATCHED_VULNERABILITY"
    )
    add_check(
        "CHK-08", "Gating Invariant", "All 994 unlabelled packages receive exactly 0.0 in M6",
        unlabelled_zero,
        "Confirmed strictly zero score for unlabelled packages in M6"
    )

    # Check 9: M7 Non-zero exposure: structural score reflects monitoring priority without declaring vulnerability
    m7_nonzero_unlabelled = sum(
        1 for r in scored_records
        if r["vulnerability_assessment_status"] != "MATCHED_VULNERABILITY" and float(r["m7_combined_additive_score"]) > 0.0
    )
    add_check(
        "CHK-09", "Monitoring Invariant", "M7 assigns non-zero structural monitoring scores to unlabelled packages",
        m7_nonzero_unlabelled == 994,
        f"{m7_nonzero_unlabelled}/994 unlabelled packages have non-zero structural monitoring scores"
    )

    # Check 10: Top-k tie expansion evaluation
    top_k_summary: Dict[str, Any] = {}
    topk_thresholds = [10, 25, 50, 100]
    methods_for_topk = [
        ("M1", "m1_vuln_severity_score"),
        ("M5", "m5_graph_composite_score"),
        ("M6", "m6_combined_gated_score"),
        ("M7", "m7_combined_additive_score"),
        ("M8", "m8_sensitivity_all_score"),
    ]

    for k in topk_thresholds:
        k_str = f"top_{k}"
        top_k_summary[k_str] = {}
        for m_name, score_col in methods_for_topk:
            cutoff, exp_set, strict_list = get_top_k_expanded(scored_records, score_col, k)
            top_k_summary[k_str][m_name] = {
                "cutoff_score": round(cutoff, 6),
                "strict_size": len(strict_list),
                "tie_expanded_size": len(exp_set),
            }

    add_check(
        "CHK-10", "Top-k Protocol", "Top-k tie boundaries evaluated across k in {10, 25, 50, 100}",
        True,
        f"M1 tie-expanded at k=10: {top_k_summary['top_10']['M1']['tie_expanded_size']} (expanded to all 1000 zero-score nodes)"
    )

    # 6. Export Validation Report CSV
    output_validation_report_path.parent.mkdir(parents=True, exist_ok=True)
    with open(output_validation_report_path, "w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=["check_id", "area", "description", "status", "details"])
        writer.writeheader()
        writer.writerows(validation_checks)

    logger.info("Exported validation report to %s", output_validation_report_path)

    # 7. Generate Summary JSON
    timestamp = datetime.now(timezone.utc).isoformat()
    summary_data = {
        "execution_metadata": {
            "phase": "Phase 4.2: Prioritization Scoring Engine Implementation",
            "executed_at": timestamp,
            "population_size": len(scored_records),
            "excluded_collection_failures": len(failed_rows),
            "methods_implemented": ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8"],
            "m7_default_alpha": alpha,
        },
        "positives_trajectory": {
            pname: {
                "version": p["collected_version"],
                "status": p["vulnerability_assessment_status"],
                "advisories": p["matched_advisory_ids"],
                "severity": p["advisory_severities"],
                "m1_score": float(p["m1_vuln_severity_score"]),
                "m1_avg_rank": float(p["m1_vuln_severity_avg_rank"]),
                "m2_score": float(p["m2_graph_pagerank_score"]),
                "m2_avg_rank": float(p["m2_graph_pagerank_avg_rank"]),
                "m3_score": float(p["m3_graph_indegree_score"]),
                "m3_avg_rank": float(p["m3_graph_indegree_avg_rank"]),
                "m4_score": float(p["m4_graph_reach_score"]),
                "m4_avg_rank": float(p["m4_graph_reach_avg_rank"]),
                "m5_score": float(p["m5_graph_composite_score"]),
                "m5_avg_rank": float(p["m5_graph_composite_avg_rank"]),
                "m6_score": float(p["m6_combined_gated_score"]),
                "m6_avg_rank": float(p["m6_combined_gated_avg_rank"]),
                "m7_score": float(p["m7_combined_additive_score"]),
                "m7_avg_rank": float(p["m7_combined_additive_avg_rank"]),
                "m8_score": float(p["m8_sensitivity_all_score"]),
                "m8_avg_rank": float(p["m8_sensitivity_all_avg_rank"]),
            }
            for pname, p in pos_map.items()
        },
        "top_k_summary": top_k_summary,
        "validation_checks_summary": {
            "total_checks": len(validation_checks),
            "passed": sum(1 for c in validation_checks if c["status"] == "PASS"),
            "failed": sum(1 for c in validation_checks if c["status"] == "FAIL"),
        },
    }

    output_summary_json_path.parent.mkdir(parents=True, exist_ok=True)
    with open(output_summary_json_path, "w", encoding="utf-8") as f:
        json.dump(summary_data, f, indent=2)

    logger.info("Exported summary JSON to %s", output_summary_json_path)

    return summary_data


def analyze_graph_collinearity_and_alternatives(
    metrics_records: Sequence[Dict[str, Any]],
    scored_records: Optional[Sequence[Dict[str, Any]]] = None,
    alpha: float = DEFAULT_M7_ALPHA,
    top_k: int = 200,
) -> Dict[str, Any]:
    """Quantify M2/M3/M4 collinearity and experimentally evaluate alternative M5/M7 formulations.

    Preserves the canonical M1-M8 scoring outputs while providing an empirical diagnostic
    comparing alternative graph composite formulations against baseline M7.
    """
    from scipy.stats import kendalltau, pearsonr, spearmanr

    valid_metrics = [
        r for r in metrics_records
        if str(r.get("vulnerability_assessment_status", "")).strip().upper() != "QUERY_FAILED"
    ]
    if scored_records is None:
        scored_records = calculate_prioritization_scores(valid_metrics, alpha=alpha)

    scores_by_pkg = {str(r["package_name"]): r for r in scored_records}
    ordered_metrics = [r for r in valid_metrics if str(r["package_name"]) in scores_by_pkg]

    m1 = [float(scores_by_pkg[r["package_name"]]["m1_vuln_severity_score"]) for r in ordered_metrics]
    m2 = [float(scores_by_pkg[r["package_name"]]["m2_graph_pagerank_score"]) for r in ordered_metrics]
    m3 = [float(scores_by_pkg[r["package_name"]]["m3_graph_indegree_score"]) for r in ordered_metrics]
    m4 = [float(scores_by_pkg[r["package_name"]]["m4_graph_reach_score"]) for r in ordered_metrics]
    m5 = [float(scores_by_pkg[r["package_name"]]["m5_graph_composite_score"]) for r in ordered_metrics]
    m7 = [float(scores_by_pkg[r["package_name"]]["m7_combined_additive_score"]) for r in ordered_metrics]

    indeg_raw = [float(r["in_degree_runtime"]) for r in ordered_metrics]
    reach_raw = [float(r["downstream_dependents_count_runtime"]) for r in ordered_metrics]
    excess_raw = [max(0.0, rc - ind) for rc, ind in zip(reach_raw, indeg_raw)]
    m_excess = calculate_percentile_scores(excess_raw, descending=True)

    def _corr_pair(a: Sequence[float], b: Sequence[float]) -> Dict[str, float]:
        return {
            "pearson_r": round(float(pearsonr(a, b)[0]), 6),
            "spearman_rho": round(float(spearmanr(a, b)[0]), 6),
            "kendall_tau": round(float(kendalltau(a, b)[0]), 6),
        }

    n = len(ordered_metrics)
    k = min(top_k, n)
    base_top_k = {
        ordered_metrics[i]["package_name"]
        for i in sorted(range(n), key=lambda idx: (-m7[idx], ordered_metrics[idx]["package_name"]))[:k]
    }

    alternatives_g = {
        "baseline_m5": m5,
        "drop_m3": [(p + rc) / 2.0 for p, rc in zip(m2, m4)],
        "transitive_excess": [(p + ind + ex) / 3.0 for p, ind, ex in zip(m2, m3, m_excess)],
        "max_exposure": [(p + max(ind, rc)) / 2.0 for p, ind, rc in zip(m2, m3, m4)],
        "reweighted_pagerank": [0.5 * p + 0.25 * ind + 0.25 * rc for p, ind, rc in zip(m2, m3, m4)],
        "reach_only": m4,
    }

    alternative_results: Dict[str, Any] = {}
    for name, g_vals in alternatives_g.items():
        m7_alt = [alpha * v + (1.0 - alpha) * g for v, g in zip(m1, g_vals)]
        alt_top_k = {
            ordered_metrics[i]["package_name"]
            for i in sorted(range(n), key=lambda idx: (-m7_alt[idx], ordered_metrics[idx]["package_name"]))[:k]
        }
        overlap = len(base_top_k & alt_top_k)
        union = len(base_top_k | alt_top_k)
        alternative_results[name] = {
            "spearman_vs_baseline_m7": round(float(spearmanr(m7, m7_alt)[0]), 6),
            "pearson_vs_baseline_m7": round(float(pearsonr(m7, m7_alt)[0]), 6),
            "top_k_overlap": overlap,
            "top_k_size": k,
            "top_k_jaccard": round(overlap / float(union) if union else 1.0, 4),
        }

    return {
        "population_size": n,
        "correlations": {
            "m3_vs_m4": _corr_pair(m3, m4),
            "m2_vs_m3": _corr_pair(m2, m3),
            "m2_vs_m4": _corr_pair(m2, m4),
            "m3_vs_m_excess": _corr_pair(m3, m_excess),
            "m4_vs_m_excess": _corr_pair(m4, m_excess),
            "m2_vs_m_excess": _corr_pair(m2, m_excess),
        },
        "alternative_formulations": alternative_results,
    }


if __name__ == "__main__":
    from config.loader import get_project_root
    logging.basicConfig(level=logging.INFO, format="[%(asctime)s] [%(levelname)s] [%(name)s]: %(message)s")
    base_dir = get_project_root()
    metrics_path = base_dir / "dataset_bundle" / "processed" / "package_graph_metrics.csv"
    scores_out = base_dir / "dataset_bundle" / "processed" / "package_prioritization_scores.csv"
    report_out = base_dir / "dataset_bundle" / "validation" / "phase4_scoring_validation_report.csv"
    summary_out = base_dir / "dataset_bundle" / "validation" / "phase4_scoring_summary.json"

    run_scoring_pipeline(
        input_metrics_path=metrics_path,
        output_scores_path=scores_out,
        output_validation_report_path=report_out,
        output_summary_json_path=summary_out,
    )
