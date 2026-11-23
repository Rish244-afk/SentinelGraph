"""
Read-Only Dataset Audit Module for SentinelGraph.
Audits all artifacts in E:\\SentinelGraph\\dataset_bundle\\:
1. File counts and row counts across raw and processed CSVs.
2. 1:1 validation of packages.csv and package_versions.csv against raw npm JSON packuments.
3. dependencies.csv audit (duplicate edges, missing references, empty ranges, dependency-type distribution).
4. OSV archive audit (files, unique IDs, npm ecosystem advisories, withdrawn status, usable version ranges).
5. Cross-reference of 100 collected packages and exact versions against OSV advisories.
6. Documentation of OSV normalization limitations.
7. Saves comprehensive audit metrics to E:\\SentinelGraph\\dataset_bundle\\validation\\dataset_audit_report.csv.
"""
import os
import sys
from pathlib import Path

# Ensure project root is in sys.path
PROJECT_ROOT = Path(__file__).resolve().parents[2]
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

import json
import csv
import time
from typing import Dict, Any, List, Set, Tuple, Optional
from datetime import datetime, timezone

import semver
from packaging.version import Version, InvalidVersion

from src.utils.logger import get_logger

logger = get_logger("sentinelgraph.audit")

DEFAULT_DATASET_BUNDLE_DIR: Path = PROJECT_ROOT / "dataset_bundle"


def parse_semver_lenient(v_str: str):
    if not v_str or not str(v_str).strip():
        return None
    cleaned = str(v_str).strip().lstrip("v")
    parts = cleaned.split("-")[0].split("+")[0].split(".")
    normalized = cleaned
    if len(parts) == 1 and parts[0].isdigit():
        normalized = f"{parts[0]}.0.0"
    elif len(parts) == 2 and parts[0].isdigit() and parts[1].isdigit():
        normalized = f"{parts[0]}.{parts[1]}.0"

    try:
        return semver.Version.parse(normalized)
    except ValueError:
        try:
            return Version(cleaned)
        except InvalidVersion:
            return None


def is_version_affected(
    version_str: str,
    range_type: str,
    introduced: Optional[str],
    fixed: Optional[str],
    last_affected: Optional[str],
    explicit_versions: Optional[List[str]] = None
) -> Tuple[bool, bool, str]:
    """
    Returns: (is_affected, is_conclusive, reason)
    """
    v_clean = version_str.strip().lstrip("v")

    # 1. Check explicit versions list
    if explicit_versions:
        cleaned_explicit = [e.strip().lstrip("v") for e in explicit_versions if e.strip()]
        if v_clean in cleaned_explicit:
            return True, True, f"Matched explicit version list ({v_clean})"

    # If range_type is GIT or commit hashes, it is inconclusive for npm semver
    if range_type.upper() == "GIT":
        return False, False, "Git commit hash range cannot be resolved against semver version"

    if not introduced and not fixed and not last_affected:
        if explicit_versions:
            return False, True, "Not in explicit affected versions list"
        return False, False, "Range has no introduced, fixed, last_affected, or explicit versions"

    v_obj = parse_semver_lenient(v_clean)
    if v_obj is None:
        return False, False, f"Could not parse collected version '{version_str}' as semver"

    # Introduced check
    if introduced:
        intro_obj = parse_semver_lenient(introduced)
        if intro_obj is None:
            return False, False, f"Could not parse introduced version '{introduced}'"
        try:
            if v_obj < intro_obj:
                return False, True, f"Collected version {v_clean} < introduced {introduced}"
        except TypeError:
            return False, False, f"Incompatible comparison: {v_clean} vs {introduced}"

    # Fixed check
    if fixed:
        fix_obj = parse_semver_lenient(fixed)
        if fix_obj is None:
            return False, False, f"Could not parse fixed version '{fixed}'"
        try:
            if v_obj >= fix_obj:
                return False, True, f"Collected version {v_clean} >= fixed {fixed}"
        except TypeError:
            return False, False, f"Incompatible comparison: {v_clean} vs {fixed}"

    # Last affected check
    if last_affected:
        last_obj = parse_semver_lenient(last_affected)
        if last_obj is None:
            return False, False, f"Could not parse last_affected version '{last_affected}'"
        try:
            if v_obj > last_obj:
                return False, True, f"Collected version {v_clean} > last_affected {last_affected}"
        except TypeError:
            return False, False, f"Incompatible comparison: {v_clean} vs {last_affected}"

    evidence_parts = []
    if introduced: evidence_parts.append(f">= {introduced}")
    if fixed: evidence_parts.append(f"< {fixed}")
    if last_affected: evidence_parts.append(f"<= {last_affected}")
    return True, True, f"Version {v_clean} satisfies range: {' and '.join(evidence_parts)}"


def run_audit(dataset_bundle_dir: str = str(DEFAULT_DATASET_BUNDLE_DIR)) -> Dict[str, Any]:
    base = Path(dataset_bundle_dir)
    raw_npm_packages = base / "raw" / "npm" / "packages"
    raw_osv_records = base / "raw" / "osv" / "records"
    raw_osv_zip = base / "raw" / "osv" / "all.zip"
    processed_dir = base / "processed"
    validation_dir = base / "validation"
    validation_dir.mkdir(parents=True, exist_ok=True)

    audit_rows: List[Dict[str, str]] = []

    def record_audit(category: str, check_name: str, metric_value: Any, status: str, notes: str):
        audit_rows.append({
            "category": category,
            "check_name": check_name,
            "metric_value": str(metric_value),
            "status": status,
            "notes": notes
        })

    logger.info("=== STEP 1: INDEPENDENT RECOUNT OF RAW FILES & PROCESSED CSV ROWS ===")
    # 1. Count raw npm JSON files
    raw_npm_count = 0
    if raw_npm_packages.exists():
        for entry in os.scandir(str(raw_npm_packages)):
            if entry.name.endswith(".json"):
                raw_npm_count += 1
    record_audit("1_Counts", "raw_npm_json_files", raw_npm_count, "INFO", "Raw packuments in raw/npm/packages/")

    # Count rows in processed CSVs
    def count_csv(path: Path) -> int:
        if not path.exists():
            return -1
        with open(path, "r", encoding="utf-8-sig") as f:
            reader = csv.reader(f)
            header = next(reader, None)
            return sum(1 for _ in reader)

    csv_paths = {
        "packages.csv": processed_dir / "packages.csv",
        "package_versions.csv": processed_dir / "package_versions.csv",
        "dependencies.csv": processed_dir / "dependencies.csv",
        "collection_manifest.csv": processed_dir / "collection_manifest.csv",
        "validation_report.csv": processed_dir / "validation_report.csv",
        "osv_advisories.csv": processed_dir / "osv_advisories.csv",
        "osv_affected_ranges.csv": processed_dir / "osv_affected_ranges.csv",
    }

    csv_counts = {}
    for name, p in csv_paths.items():
        cnt = count_csv(p)
        csv_counts[name] = cnt
        record_audit("1_Counts", f"{name}_rows", cnt, "INFO", f"Data rows in processed/{name}")

    logger.info("=== STEP 2: VERIFICATION OF PACKAGES.CSV AGAINST RAW JSON PACKUMENTS ===")
    packages_csv_path = csv_paths["packages.csv"]
    versions_csv_path = csv_paths["package_versions.csv"]

    pkg_records: List[Dict[str, str]] = []
    with open(packages_csv_path, "r", encoding="utf-8-sig") as f:
        pkg_records = list(csv.DictReader(f))

    ver_records: List[Dict[str, str]] = []
    with open(versions_csv_path, "r", encoding="utf-8-sig") as f:
        ver_records = list(csv.DictReader(f))

    pkg_mismatches = []
    raw_json_parity_count = 0
    versions_parity_count = 0

    ver_map = {r["package_name"]: r["version"] for r in ver_records}

    for prec in pkg_records:
        pkg_name = prec["package_name"]
        pkg_ver = prec["latest_version"]

        # Filename on disk
        sanitized_name = pkg_name.replace("/", "__").replace("\\", "__") + ".json"
        raw_file = raw_npm_packages / sanitized_name

        if not raw_file.exists():
            pkg_mismatches.append(f"Missing raw JSON file for {pkg_name} ({sanitized_name})")
            continue

        with open(raw_file, "r", encoding="utf-8") as f:
            raw_data = json.load(f)

        raw_name = raw_data.get("name")
        dist_tags = raw_data.get("dist-tags", {})
        versions_dict = raw_data.get("versions", {})

        raw_latest = dist_tags.get("latest")
        if not raw_latest and versions_dict:
            raw_latest = list(versions_dict.keys())[-1]

        if raw_name != pkg_name:
            pkg_mismatches.append(f"Name mismatch for {pkg_name}: raw JSON has '{raw_name}'")
        elif raw_latest != pkg_ver:
            pkg_mismatches.append(f"Version mismatch for {pkg_name}: CSV has '{pkg_ver}', raw JSON latest has '{raw_latest}'")
        else:
            raw_json_parity_count += 1

        # Check version parity in package_versions.csv
        if ver_map.get(pkg_name) == pkg_ver:
            versions_parity_count += 1
        else:
            pkg_mismatches.append(f"Version alignment mismatch for {pkg_name} in package_versions.csv")

    record_audit(
        "2_Integrity", "packages_raw_json_parity", f"{raw_json_parity_count}/{len(pkg_records)}",
        "PASS" if raw_json_parity_count == len(pkg_records) else "FAIL",
        "Exact 1:1 match between packages.csv and raw JSON documents on disk"
    )
    record_audit(
        "2_Integrity", "package_versions_parity", f"{versions_parity_count}/{len(pkg_records)}",
        "PASS" if versions_parity_count == len(pkg_records) else "FAIL",
        "Exact 1:1 version parity between packages.csv and package_versions.csv"
    )
    record_audit(
        "2_Integrity", "packages_mismatches_detected", len(pkg_mismatches),
        "PASS" if len(pkg_mismatches) == 0 else "FAIL",
        "; ".join(pkg_mismatches[:5]) if pkg_mismatches else "0 discrepancies"
    )

    logger.info("=== STEP 3: AUDIT DEPENDENCIES.CSV ===")
    deps_csv_path = csv_paths["dependencies.csv"]
    dep_rows = []
    with open(deps_csv_path, "r", encoding="utf-8-sig") as f:
        dep_rows = list(csv.DictReader(f))

    seen_edges: Set[Tuple[str, str, str, str]] = set()
    duplicate_edges = 0
    missing_references = 0
    empty_declared_ranges = 0
    dep_type_counts: Dict[str, int] = {}

    for d in dep_rows:
        src = d.get("source_package", "").strip()
        sver = d.get("source_version", "").strip()
        dep = d.get("dependency_name", "").strip()
        rng = d.get("declared_version_range", "").strip()
        dtype = d.get("dependency_type", "").strip()

        if not src or not sver or not dep:
            missing_references += 1
        if not rng:
            empty_declared_ranges += 1

        dep_type_counts[dtype] = dep_type_counts.get(dtype, 0) + 1

        edge_key = (src, sver, dep, dtype)
        if edge_key in seen_edges:
            duplicate_edges += 1
        seen_edges.add(edge_key)

    record_audit("3_Dependencies", "total_dependency_rows", len(dep_rows), "INFO", "Total rows in dependencies.csv")
    record_audit("3_Dependencies", "duplicate_edges_count", duplicate_edges, "PASS" if duplicate_edges == 0 else "FAIL", "Duplicate (source, version, target, type) tuples")
    record_audit("3_Dependencies", "missing_package_references", missing_references, "PASS" if missing_references == 0 else "FAIL", "Rows missing source or target identifiers")
    record_audit("3_Dependencies", "empty_declared_version_ranges", empty_declared_ranges, "PASS" if empty_declared_ranges == 0 else "FAIL", "Rows with empty version specifiers")
    for dt, cnt in sorted(dep_type_counts.items()):
        record_audit("3_Dependencies", f"dependency_type_{dt}", cnt, "INFO", f"Count of {dt} rows")

    logger.info("=== STEP 4: AUDIT OSV ARCHIVE & NORMALIZED ADVISORIES ===")
    osv_files_count = 0
    if raw_osv_records.exists():
        for entry in os.scandir(str(raw_osv_records)):
            if entry.name.endswith(".json"):
                osv_files_count += 1

    osv_adv_path = csv_paths["osv_advisories.csv"]
    osv_ranges_path = csv_paths["osv_affected_ranges.csv"]

    osv_advisories: List[Dict[str, str]] = []
    with open(osv_adv_path, "r", encoding="utf-8") as f:
        osv_advisories = list(csv.DictReader(f))

    osv_ranges: List[Dict[str, str]] = []
    with open(osv_ranges_path, "r", encoding="utf-8") as f:
        osv_ranges = list(csv.DictReader(f))

    total_advisories_rows = len(osv_advisories)
    unique_advisory_ids = set()
    npm_ecosystem_rows = 0
    npm_unique_advisory_ids = set()
    withdrawn_advisories_count = 0
    unique_packages_in_osv = set()

    for a in osv_advisories:
        adv_id = a.get("advisory_id")
        unique_advisory_ids.add(adv_id)
        eco = (a.get("ecosystem") or "").strip().lower()
        pkg = (a.get("package_name") or "").strip().lower()
        if eco == "npm":
            npm_ecosystem_rows += 1
            npm_unique_advisory_ids.add(adv_id)
            if pkg:
                unique_packages_in_osv.add(pkg)
        if a.get("is_withdrawn") == "TRUE":
            withdrawn_advisories_count += 1

    # Audit affected ranges
    ranges_with_usable_info = 0
    ranges_git_only = 0
    ranges_semver = 0

    # Index ranges by advisory_id and package_name
    ranges_by_pkg: Dict[str, List[Dict[str, str]]] = {}

    for r in osv_ranges:
        adv_id = r.get("advisory_id")
        pkg = (r.get("package_name") or "").strip().lower()
        rtype = r.get("range_type", "").upper()
        intro = r.get("introduced", "").strip()
        fix = r.get("fixed", "").strip()
        last = r.get("last_affected", "").strip()
        expl = r.get("explicit_versions", "").strip()

        has_range = bool(intro or fix or last)
        has_expl = bool(expl)

        if rtype == "GIT":
            ranges_git_only += 1
        elif rtype in ("SEMVER", "ECOSYSTEM") or has_range or has_expl:
            ranges_semver += 1
            ranges_with_usable_info += 1

        if pkg:
            if pkg not in ranges_by_pkg:
                ranges_by_pkg[pkg] = []
            ranges_by_pkg[pkg].append(r)

    record_audit("4_OSV", "osv_raw_json_files_extracted", osv_files_count, "INFO", "Total JSON files extracted from all.zip")
    record_audit("4_OSV", "osv_advisories_table_rows", total_advisories_rows, "INFO", "Package-advisory rows in osv_advisories.csv")
    record_audit("4_OSV", "osv_unique_advisory_ids", len(unique_advisory_ids), "INFO", "Distinct advisory IDs across all rows")
    record_audit("4_OSV", "osv_npm_ecosystem_rows", npm_ecosystem_rows, "INFO", "Rows with ecosystem == 'npm'")
    record_audit("4_OSV", "osv_npm_unique_advisories", len(npm_unique_advisory_ids), "INFO", "Distinct advisory IDs affecting npm ecosystem")
    record_audit("4_OSV", "osv_npm_unique_packages", len(unique_packages_in_osv), "INFO", "Distinct npm packages referenced in advisories")
    record_audit("4_OSV", "osv_withdrawn_advisories_count", withdrawn_advisories_count, "INFO", "Advisories marked withdrawn")
    record_audit("4_OSV", "osv_affected_ranges_rows", len(osv_ranges), "INFO", "Total rows in osv_affected_ranges.csv")
    record_audit("4_OSV", "osv_usable_semver_ranges", ranges_with_usable_info, "INFO", "Range rows containing semver/explicit version boundaries")
    record_audit("4_OSV", "osv_git_only_ranges", ranges_git_only, "INFO", "Range rows using git commit hashes instead of semver")

    logger.info("=== STEP 5: CROSS-REFERENCE 100 PACKAGES & EXACT VERSIONS AGAINST OSV ===")
    # Build advisory lookup: package_name -> list of advisories
    advs_by_pkg: Dict[str, List[Dict[str, str]]] = {}
    for a in osv_advisories:
        pkg = (a.get("package_name") or "").strip().lower()
        if not pkg or (a.get("ecosystem") or "").strip().lower() != "npm":
            continue
        if pkg not in advs_by_pkg:
            advs_by_pkg[pkg] = []
        advs_by_pkg[pkg].append(a)

    packages_with_any_advisory = 0
    exact_versions_affected = 0
    exact_versions_unaffected_with_history = 0
    uncertain_or_inconclusive = 0
    no_known_advisories_count = 0

    vulnerable_matches_examples = []
    unaffected_examples = []
    inconclusive_examples = []

    for prec in pkg_records:
        pkg_name = prec["package_name"].strip().lower()
        pkg_ver = prec["latest_version"].strip()

        pkg_advs = advs_by_pkg.get(pkg_name, [])
        if not pkg_advs:
            no_known_advisories_count += 1
            continue

        packages_with_any_advisory += 1
        pkg_ranges = ranges_by_pkg.get(pkg_name, [])

        is_affected = False
        has_inconclusive = False
        matched_details = []

        # Check each active advisory
        for adv in pkg_advs:
            if adv.get("is_withdrawn") == "TRUE":
                continue
            adv_id = adv.get("advisory_id")

            # Look for matching range rows
            relevant_ranges = [r for r in pkg_ranges if r.get("advisory_id") == adv_id]

            if not relevant_ranges:
                # Advisory exists with no range row in osv_affected_ranges.csv
                has_inconclusive = True
                continue

            for r in relevant_ranges:
                rtype = r.get("range_type", "")
                intro = r.get("introduced", "")
                fix = r.get("fixed", "")
                last = r.get("last_affected", "")
                expl = [v.strip() for v in r.get("explicit_versions", "").split(";") if v.strip()]

                aff, conc, reason = is_version_affected(
                    version_str=pkg_ver,
                    range_type=rtype,
                    introduced=intro,
                    fixed=fix,
                    last_affected=last,
                    explicit_versions=expl
                )

                if aff:
                    is_affected = True
                    matched_details.append({
                        "advisory_id": adv_id,
                        "severity": adv.get("severity"),
                        "reason": reason,
                        "summary": adv.get("summary", "")[:120]
                    })
                    break
                elif not conc:
                    has_inconclusive = True

        if is_affected:
            exact_versions_affected += 1
            vulnerable_matches_examples.append({
                "package_name": pkg_name,
                "version": pkg_ver,
                "matches": matched_details
            })
        elif has_inconclusive:
            uncertain_or_inconclusive += 1
            inconclusive_examples.append({
                "package_name": pkg_name,
                "version": pkg_ver
            })
        else:
            exact_versions_unaffected_with_history += 1
            unaffected_examples.append({
                "package_name": pkg_name,
                "version": pkg_ver,
                "total_advisories": len(pkg_advs)
            })

    record_audit("5_CrossReference", "packages_with_osv_advisories", packages_with_any_advisory, "INFO", "Collected packages having >=1 npm advisory in OSV")
    record_audit("5_CrossReference", "exact_versions_affected", exact_versions_affected, "INFO", "Exact canonical versions falling within an affected range")
    record_audit("5_CrossReference", "exact_versions_unaffected_with_history", exact_versions_unaffected_with_history, "INFO", "Packages with OSV history but canonical version is outside affected ranges")
    record_audit("5_CrossReference", "packages_with_no_known_advisories", no_known_advisories_count, "INFO", "Packages with 0 advisories in OSV")
    record_audit("5_CrossReference", "uncertain_or_inconclusive_evaluations", uncertain_or_inconclusive, "INFO", "Evaluations that could not be conclusively determined")

    logger.info("=== STEP 6: OSV NORMALIZATION LIMITATIONS AUDIT ===")
    limitations = [
        "1. GIT commit-hash ranges: OSV contains range_type='GIT' with git hashes (e.g. EEF-CVE-2026-56812) that cannot be directly evaluated against semver versions without git history resolution.",
        "2. Empty package_name in commit-only records: Some advisories declare repository commits rather than package names, leading to blank package_name entries in range tables.",
        "3. Flat range event collapsing: When an advisory has multiple disjunctive affected version intervals (e.g. introduced 1.0 < fixed 1.5, introduced 2.0 < fixed 2.5), each interval is a separate row. Semver evaluation must check interval union rather than assuming a single contiguous interval.",
        "4. Withdrawn advisories: 13 withdrawn advisories must be filtered out to prevent false positive matches.",
        "5. Pre-release semver semantics: Complex pre-release versions (e.g. 8.0.0-rc.23) require lenient semver parsing to prevent false-negative range comparisons."
    ]

    for idx, lim in enumerate(limitations, 1):
        record_audit("6_Limitations", f"normalization_limitation_{idx}", lim, "WARN", "Observed limitation of flat CSV range normalization")

    # Save to dataset_audit_report.csv
    audit_csv_path = validation_dir / "dataset_audit_report.csv"
    with open(audit_csv_path, "w", encoding="utf-8-sig", newline="") as f:
        fieldnames = ["category", "check_name", "metric_value", "status", "notes"]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(audit_rows)

    logger.info(f"Audit completed. Wrote {len(audit_rows)} rows to {audit_csv_path}")

    return {
        "audit_csv_path": str(audit_csv_path),
        "total_audit_rows": len(audit_rows),
        "raw_npm_count": raw_npm_count,
        "csv_counts": csv_counts,
        "raw_json_parity": f"{raw_json_parity_count}/{len(pkg_records)}",
        "duplicate_edges": duplicate_edges,
        "missing_references": missing_references,
        "empty_declared_ranges": empty_declared_ranges,
        "dep_type_counts": dep_type_counts,
        "osv_files_count": osv_files_count,
        "total_advisories_rows": total_advisories_rows,
        "unique_advisory_ids": len(unique_advisory_ids),
        "npm_unique_advisories": len(npm_unique_advisory_ids),
        "npm_unique_packages_in_osv": len(unique_packages_in_osv),
        "packages_with_any_advisory": packages_with_any_advisory,
        "exact_versions_affected": exact_versions_affected,
        "exact_versions_unaffected_with_history": exact_versions_unaffected_with_history,
        "no_known_advisories_count": no_known_advisories_count,
        "uncertain_or_inconclusive": uncertain_or_inconclusive,
        "vulnerable_matches_examples": vulnerable_matches_examples[:5],
        "unaffected_examples": unaffected_examples[:5],
        "limitations": limitations
    }


if __name__ == "__main__":
    res = run_audit()
    print(json.dumps(res, indent=2))
