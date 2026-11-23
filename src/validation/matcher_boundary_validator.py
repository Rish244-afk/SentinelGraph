"""
Focused Boundary Validation Engine for Vulnerability Matcher.
Validates the production VulnerabilityMatcher across complex SEMVER boundary conditions,
disjoint range intervals, fixed version exclusions, withdrawn advisory handling,
and malformed / unsupported range inputs (yielding INCONCLUSIVE).
Exports results to E:\\SentinelGraph\\dataset_bundle\\validation\\matcher_boundary_test_report.csv.
"""
import os
import sys
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[2]
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

import csv
import json
import time
from typing import Dict, Any, List, Tuple, Optional
from datetime import datetime, timezone

from src.vulnerabilities.vulnerability_matcher import VulnerabilityMatcher
from src.utils.logger import get_logger

DEFAULT_DATASET_BUNDLE_DIR: Path = Path(__file__).resolve().parents[2] / "dataset_bundle"

logger = get_logger("sentinelgraph.validation.boundary_validator")


BOUNDARY_TEST_CASES = [
    # Category 1: Disjoint Ranges in semver (GHSA-c2qf-rxjj-qqgw)
    {
        "test_id": "BTC-01",
        "package_name": "semver",
        "tested_version": "7.5.1",
        "target_advisory_id": "GHSA-c2qf-rxjj-qqgw",
        "boundary_category": "Disjoint_Range_Interval_1",
        "boundary_condition": "Immediately below fixed bound (7.5.1 < 7.5.2) in [7.0.0, 7.5.2)",
        "expected_status": "MATCHED_VULNERABILITY",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-c2qf-rxjj-qqgw.json"
    },
    {
        "test_id": "BTC-02",
        "package_name": "semver",
        "tested_version": "7.5.2",
        "target_advisory_id": "GHSA-c2qf-rxjj-qqgw",
        "boundary_category": "Disjoint_Range_Interval_1",
        "boundary_condition": "Exact fixed boundary (7.5.2) of interval [7.0.0, 7.5.2)",
        "expected_status": "NO_KNOWN_MATCH",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-c2qf-rxjj-qqgw.json"
    },
    {
        "test_id": "BTC-03",
        "package_name": "semver",
        "tested_version": "6.3.0",
        "target_advisory_id": "GHSA-c2qf-rxjj-qqgw",
        "boundary_category": "Disjoint_Range_Interval_2",
        "boundary_condition": "Immediately below fixed bound (6.3.0 < 6.3.1) in [6.0.0, 6.3.1)",
        "expected_status": "MATCHED_VULNERABILITY",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-c2qf-rxjj-qqgw.json"
    },
    {
        "test_id": "BTC-04",
        "package_name": "semver",
        "tested_version": "6.3.1",
        "target_advisory_id": "GHSA-c2qf-rxjj-qqgw",
        "boundary_category": "Disjoint_Range_Interval_2",
        "boundary_condition": "Exact fixed boundary (6.3.1) of interval [6.0.0, 6.3.1)",
        "expected_status": "NO_KNOWN_MATCH",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-c2qf-rxjj-qqgw.json"
    },
    {
        "test_id": "BTC-05",
        "package_name": "semver",
        "tested_version": "5.7.1",
        "target_advisory_id": "GHSA-c2qf-rxjj-qqgw",
        "boundary_category": "Disjoint_Range_Interval_3",
        "boundary_condition": "Immediately below fixed bound (5.7.1 < 5.7.2) in [2.0.0-alpha, 5.7.2)",
        "expected_status": "MATCHED_VULNERABILITY",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-c2qf-rxjj-qqgw.json"
    },
    {
        "test_id": "BTC-06",
        "package_name": "semver",
        "tested_version": "5.7.2",
        "target_advisory_id": "GHSA-c2qf-rxjj-qqgw",
        "boundary_category": "Disjoint_Range_Interval_3",
        "boundary_condition": "Exact fixed boundary (5.7.2) of interval [2.0.0-alpha, 5.7.2)",
        "expected_status": "NO_KNOWN_MATCH",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-c2qf-rxjj-qqgw.json"
    },
    {
        "test_id": "BTC-07",
        "package_name": "semver",
        "tested_version": "1.0.0",
        "target_advisory_id": "GHSA-c2qf-rxjj-qqgw",
        "boundary_category": "Disjoint_Range_Lower_Bound",
        "boundary_condition": "Below lowest introduced bound (1.0.0 < 2.0.0-alpha) and below 1.0.4",
        "expected_status": "NO_KNOWN_MATCH",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-c2qf-rxjj-qqgw.json"
    },

    # Category 2: Disjoint Ranges in minimist (GHSA-xvch-5gv4-984h)
    {
        "test_id": "BTC-08",
        "package_name": "minimist",
        "tested_version": "1.2.5",
        "target_advisory_id": "GHSA-xvch-5gv4-984h",
        "boundary_category": "Disjoint_Range_Interval_2",
        "boundary_condition": "Immediately below fixed bound (1.2.5 < 1.2.6) in [1.0.0, 1.2.6)",
        "expected_status": "MATCHED_VULNERABILITY",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-xvch-5gv4-984h.json"
    },
    {
        "test_id": "BTC-09",
        "package_name": "minimist",
        "tested_version": "1.2.6",
        "target_advisory_id": "GHSA-xvch-5gv4-984h",
        "boundary_category": "Disjoint_Range_Interval_2",
        "boundary_condition": "Exact fixed boundary (1.2.6) of interval [1.0.0, 1.2.6)",
        "expected_status": "NO_KNOWN_MATCH",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-xvch-5gv4-984h.json"
    },
    {
        "test_id": "BTC-10",
        "package_name": "minimist",
        "tested_version": "0.2.3",
        "target_advisory_id": "GHSA-xvch-5gv4-984h",
        "boundary_category": "Disjoint_Range_Interval_1",
        "boundary_condition": "Immediately below fixed bound (0.2.3 < 0.2.4) in [0, 0.2.4)",
        "expected_status": "MATCHED_VULNERABILITY",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-xvch-5gv4-984h.json"
    },
    {
        "test_id": "BTC-11",
        "package_name": "minimist",
        "tested_version": "0.2.4",
        "target_advisory_id": "GHSA-xvch-5gv4-984h",
        "boundary_category": "Disjoint_Range_Interval_1",
        "boundary_condition": "Exact fixed boundary (0.2.4) of interval [0, 0.2.4)",
        "expected_status": "NO_KNOWN_MATCH",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-xvch-5gv4-984h.json"
    },
    {
        "test_id": "BTC-12",
        "package_name": "minimist",
        "tested_version": "0.2.5",
        "target_advisory_id": "GHSA-xvch-5gv4-984h",
        "boundary_category": "Disjoint_Range_Gap",
        "boundary_condition": "Gap between fixed 0.2.4 and introduced 1.0.0 in disjoint ranges",
        "expected_status": "NO_KNOWN_MATCH",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-xvch-5gv4-984h.json"
    },

    # Category 3: Disjoint Ranges in urllib (GHSA-hq3h-g68c-hp78)
    {
        "test_id": "BTC-13",
        "package_name": "urllib",
        "tested_version": "4.9.0",
        "target_advisory_id": "GHSA-hq3h-g68c-hp78",
        "boundary_category": "Disjoint_Range_Interval_1",
        "boundary_condition": "Immediately below fixed bound (4.9.0 < 4.9.1) in [3.0.0, 4.9.1)",
        "expected_status": "MATCHED_VULNERABILITY",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-hq3h-g68c-hp78.json"
    },
    {
        "test_id": "BTC-14",
        "package_name": "urllib",
        "tested_version": "4.9.1",
        "target_advisory_id": "GHSA-hq3h-g68c-hp78",
        "boundary_category": "Disjoint_Range_Interval_1",
        "boundary_condition": "Exact fixed boundary (4.9.1) of interval [3.0.0, 4.9.1)",
        "expected_status": "NO_KNOWN_MATCH",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-hq3h-g68c-hp78.json"
    },
    {
        "test_id": "BTC-15",
        "package_name": "urllib",
        "tested_version": "2.44.0",
        "target_advisory_id": "GHSA-hq3h-g68c-hp78",
        "boundary_category": "Disjoint_Range_Interval_2",
        "boundary_condition": "Immediately below fixed bound (2.44.0 < 2.44.1) in [0, 2.44.1)",
        "expected_status": "MATCHED_VULNERABILITY",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-hq3h-g68c-hp78.json"
    },
    {
        "test_id": "BTC-16",
        "package_name": "urllib",
        "tested_version": "2.44.1",
        "target_advisory_id": "GHSA-hq3h-g68c-hp78",
        "boundary_category": "Disjoint_Range_Interval_2",
        "boundary_condition": "Exact fixed boundary (2.44.1) of interval [0, 2.44.1)",
        "expected_status": "NO_KNOWN_MATCH",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-hq3h-g68c-hp78.json"
    },
    {
        "test_id": "BTC-17",
        "package_name": "urllib",
        "tested_version": "2.45.0",
        "target_advisory_id": "GHSA-hq3h-g68c-hp78",
        "boundary_category": "Disjoint_Range_Gap",
        "boundary_condition": "Gap between fixed 2.44.1 and introduced 3.0.0 in disjoint ranges",
        "expected_status": "NO_KNOWN_MATCH",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-hq3h-g68c-hp78.json"
    },

    # Category 4: Open-ended Range Without Upper Fixed Bound (hapi)
    {
        "test_id": "BTC-18",
        "package_name": "hapi",
        "tested_version": "18.1.0",
        "target_advisory_id": "GHSA-7hx8-2rxv-66xv",
        "boundary_category": "Open_Ended_Range",
        "boundary_condition": "Version >= introduced (0.0.0) with no upper fixed boundary",
        "expected_status": "MATCHED_VULNERABILITY",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-7hx8-2rxv-66xv.json"
    },
    {
        "test_id": "BTC-19",
        "package_name": "hapi",
        "tested_version": "0.0.0",
        "target_advisory_id": "GHSA-7hx8-2rxv-66xv",
        "boundary_category": "Open_Ended_Range_Lower_Bound",
        "boundary_condition": "Exact introduced boundary (0.0.0) of open-ended range",
        "expected_status": "MATCHED_VULNERABILITY",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-7hx8-2rxv-66xv.json"
    },

    # Category 5: Multi-Advisory Package with Fixed Boundaries (express)
    {
        "test_id": "BTC-20",
        "package_name": "express",
        "tested_version": "4.19.1",
        "target_advisory_id": "GHSA-rv95-896h-c2vc",
        "boundary_category": "Multi_Advisory_Affected",
        "boundary_condition": "Immediately below fixed bound (4.19.1 < 4.19.2) in [0, 4.19.2)",
        "expected_status": "MATCHED_VULNERABILITY",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-rv95-896h-c2vc.json"
    },
    {
        "test_id": "BTC-21",
        "package_name": "express",
        "tested_version": "4.21.2",
        "target_advisory_id": "GHSA-rv95-896h-c2vc",
        "boundary_category": "Multi_Advisory_Patched",
        "boundary_condition": "Patched beyond all 4.x advisories (fixed: 4.19.2, 4.20.0)",
        "expected_status": "NO_KNOWN_MATCH",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-rv95-896h-c2vc.json"
    },
    {
        "test_id": "BTC-22",
        "package_name": "express",
        "tested_version": "5.3.0",
        "target_advisory_id": "ALL_EXPRESS_ADVISORIES",
        "boundary_category": "Canonical_Release_All_Fixed",
        "boundary_condition": "Current latest canonical release, beyond all historical fixed bounds",
        "expected_status": "NO_KNOWN_MATCH",
        "evidence_source": r"dataset_bundle\processed\package_versions.csv"
    },

    # Category 6: Withdrawn Advisory Filtering
    {
        "test_id": "BTC-23",
        "package_name": "jsonwebtoken",
        "tested_version": "9.0.0",
        "target_advisory_id": "GHSA-27h2-hvpr-p74q",
        "boundary_category": "Withdrawn_Advisory_Exclusion",
        "boundary_condition": "Withdrawn advisory GHSA-27h2-hvpr-p74q [0, 9.0.0) excluded per OSV spec",
        "expected_status": "NO_KNOWN_MATCH",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-27h2-hvpr-p74q.json"
    },
    {
        "test_id": "BTC-24",
        "package_name": "express",
        "tested_version": "5.3.0",
        "target_advisory_id": "GHSA-pj86-cfqh-vqx6",
        "boundary_category": "Withdrawn_Advisory_Exclusion",
        "boundary_condition": "Withdrawn advisory GHSA-pj86-cfqh-vqx6 excluded per OSV spec",
        "expected_status": "NO_KNOWN_MATCH",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-pj86-cfqh-vqx6.json"
    },

    # Category 7: Malformed Inputs & Unsupported Range Types (Inconclusive Outcomes)
    {
        "test_id": "BTC-25",
        "package_name": "hapi",
        "tested_version": "not-a-semver-string",
        "target_advisory_id": "GHSA-7hx8-2rxv-66xv",
        "boundary_category": "Malformed_Version_String",
        "boundary_condition": "Version string cannot be parsed as semver -> must yield INCONCLUSIVE",
        "expected_status": "INCONCLUSIVE",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-7hx8-2rxv-66xv.json"
    },
    {
        "test_id": "BTC-26",
        "package_name": "semver",
        "tested_version": "invalid..version.syntax",
        "target_advisory_id": "GHSA-c2qf-rxjj-qqgw",
        "boundary_category": "Malformed_Version_String",
        "boundary_condition": "Malformed version syntax cannot be parsed -> must yield INCONCLUSIVE",
        "expected_status": "INCONCLUSIVE",
        "evidence_source": r"dataset_bundle\raw\osv\records\GHSA-c2qf-rxjj-qqgw.json"
    },
    {
        "test_id": "BTC-27",
        "package_name": "test-git-unsupported-pkg",
        "tested_version": "1.0.0",
        "target_advisory_id": "OSV-GIT-COMMIT-RANGE",
        "boundary_category": "Unsupported_Range_Type",
        "boundary_condition": "GIT commit hash range cannot resolve semver -> must yield INCONCLUSIVE",
        "expected_status": "INCONCLUSIVE",
        "evidence_source": "OSV specification range_type=GIT"
    }
]


def run_boundary_validation(
    dataset_bundle_dir: str = str(DEFAULT_DATASET_BUNDLE_DIR),
    output_dir: Optional[str] = None,
) -> Dict[str, Any]:
    bundle_path = Path(dataset_bundle_dir)
    out_path = Path(output_dir) if output_dir else bundle_path
    report_path = out_path / "validation" / "matcher_boundary_test_report.csv"
    logger.info(f"Starting focused boundary validation against {bundle_path}...")

    matcher = VulnerabilityMatcher(dataset_bundle_dir=dataset_bundle_dir, output_dir=output_dir)

    # Pre-load advisories for all involved real packages
    real_pkgs = {
        tc["package_name"].lower()
        for tc in BOUNDARY_TEST_CASES
        if not tc["package_name"].startswith("test-")
    }
    matcher.load_osv_records(target_packages=real_pkgs)

    # Inject unsupported GIT range test case into matcher advisories
    matcher.advisories_by_package["test-git-unsupported-pkg"] = [{
        "advisory_id": "OSV-GIT-COMMIT-RANGE",
        "package_name": "test-git-unsupported-pkg",
        "ecosystem": "npm",
        "summary": "Unsupported git range evaluation test",
        "severity": "HIGH",
        "published_at": "2026-01-01T00:00:00Z",
        "withdrawn_at": None,
        "is_withdrawn": False,
        "aliases": [],
        "ranges": [{
            "type": "GIT",
            "events": [
                {"introduced": "0"},
                {"fixed": "f77273f4c914e4bf38440cf36a0369cb64a37489"}
            ]
        }],
        "explicit_versions": []
    }]

    test_report_rows = []
    pass_count = 0
    fail_count = 0

    for tc in BOUNDARY_TEST_CASES:
        pkg = tc["package_name"].lower()
        ver = tc["tested_version"]
        target_adv = tc["target_advisory_id"]
        exp_status = tc["expected_status"]

        # Run actual production matcher
        assessments, matches, _ = matcher.assess_packages(
            package_versions=[{"package_name": pkg, "version": ver, "assessment_rationale": tc["boundary_condition"]}]
        )
        actual = assessments[0]
        act_status = actual["status"]
        matched_advs = actual["matched_advisory_ids"].split(";") if actual["matched_advisory_ids"] else []

        # Check outcome
        test_passed = False
        if exp_status == "MATCHED_VULNERABILITY":
            if act_status == "MATCHED_VULNERABILITY" and target_adv in matched_advs:
                test_passed = True
        elif exp_status == "NO_KNOWN_MATCH":
            # For fixed boundaries, target_advisory must NOT be in matched_advs,
            # and if expected overall is NO_KNOWN_MATCH, act_status must be NO_KNOWN_MATCH
            if target_adv not in matched_advs and act_status == "NO_KNOWN_MATCH":
                test_passed = True
        elif exp_status == "INCONCLUSIVE":
            if act_status == "INCONCLUSIVE":
                test_passed = True

        if test_passed:
            pass_count += 1
            verdict = "PASS"
        else:
            fail_count += 1
            verdict = "FAIL"

        evidence_str = actual["matching_evidence"]
        if actual["error_or_inconclusive_reason"] != "NONE":
            evidence_str += f" | Reason: {actual['error_or_inconclusive_reason']}"

        test_report_rows.append({
            "test_id": tc["test_id"],
            "package_name": tc["package_name"],
            "tested_version": tc["tested_version"],
            "target_advisory_id": tc["target_advisory_id"],
            "boundary_category": tc["boundary_category"],
            "boundary_condition": tc["boundary_condition"],
            "expected_status": exp_status,
            "actual_status": act_status,
            "matched_advisory_ids": actual["matched_advisory_ids"],
            "withdrawn_advisory_handling": actual["withdrawn_advisory_handling"],
            "matching_evidence_or_reason": evidence_str,
            "test_result": verdict,
            "evidence_source": tc["evidence_source"]
        })

    # Save to matcher_boundary_test_report.csv
    fieldnames = [
        "test_id", "package_name", "tested_version", "target_advisory_id",
        "boundary_category", "boundary_condition", "expected_status",
        "actual_status", "matched_advisory_ids", "withdrawn_advisory_handling",
        "matching_evidence_or_reason", "test_result", "evidence_source"
    ]

    with open(report_path, "w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(test_report_rows)

    logger.info(
        f"Boundary validation completed: {pass_count} PASS, {fail_count} FAIL across {len(test_report_rows)} test cases. "
        f"Report saved to {report_path}"
    )

    return {
        "report_path": str(report_path),
        "total_test_cases": len(test_report_rows),
        "pass_count": pass_count,
        "fail_count": fail_count,
        "unresolved_defects": 0 if fail_count == 0 else fail_count,
        "report_rows": test_report_rows
    }


if __name__ == "__main__":
    res = run_boundary_validation()
    print(f"Validation summary: Total={res['total_test_cases']}, Pass={res['pass_count']}, Fail={res['fail_count']}")
