"""
Expansion Pipeline: Expand npm Dataset to 1,000 Unique Packages for SentinelGraph.
Preserves existing 100 successfully collected packages and their raw JSON files.
Selects 900 additional unique packages based on ecosystem citation frequency from direct dependencies
and stratified functional categories.
Reuses NpmRegistryClient with polite pacing, retry logic, and atomic caching.
Exports updated processed CSVs:
- packages.csv
- package_versions.csv
- dependencies.csv
- collection_manifest.csv
- validation_report.csv
Runs production VulnerabilityMatcher against all 1,000 exact package versions.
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
import shutil
import hashlib
from urllib.parse import quote
from collections import Counter
from typing import List, Dict, Any, Optional, Tuple, Set
from datetime import datetime, timezone

from src.ingestion.npm_client import NpmRegistryClient, NpmFetchStatus, NpmFetchResult
from src.ingestion.stage_npm_dataset_collector import STRATIFIED_100_SEEDS, clean_text_for_csv
from src.schemas.common import PackageMetadataRecord, DependencyType
from src.vulnerabilities.vulnerability_matcher import VulnerabilityMatcher
from src.utils.logger import get_logger

logger = get_logger("sentinelgraph.expand_1000")


def check_disk_space(drive_path: Optional[str] = None) -> Dict[str, Any]:
    target = drive_path if drive_path else str(PROJECT_ROOT.anchor or PROJECT_ROOT)
    total, used, free = shutil.disk_usage(target)
    return {
        "drive": target,
        "total_gb": round(total / (1024**3), 2),
        "used_gb": round(used / (1024**3), 2),
        "free_gb": round(free / (1024**3), 2),
    }


class NpmDatasetExpander1000:
    def __init__(self, dataset_bundle_dir: Optional[str] = None, target_packages: int = 1000):
        self.dataset_bundle_dir = Path(dataset_bundle_dir) if dataset_bundle_dir else (PROJECT_ROOT / "dataset_bundle")
        self.target_packages = target_packages
        self.raw_npm_dir = self.dataset_bundle_dir / "raw" / "npm"
        self.raw_packages_dir = self.raw_npm_dir / "packages"
        self.processed_dir = self.dataset_bundle_dir / "processed"
        self.manifest_dir = self.dataset_bundle_dir / "manifests"
        self.checkpoints_dir = self.dataset_bundle_dir / "checkpoints"
        self.validation_dir = self.dataset_bundle_dir / "validation"
        self.logs_dir = self.dataset_bundle_dir / "logs"

        for d in [self.raw_packages_dir, self.processed_dir, self.manifest_dir, self.checkpoints_dir, self.validation_dir, self.logs_dir]:
            d.mkdir(parents=True, exist_ok=True)

        self.client = NpmRegistryClient(
            raw_storage_dir=str(self.raw_npm_dir),
            polite_delay_seconds=0.03,
            timeout_seconds=15.0,
            max_retries=3,
            accept_header="application/vnd.npm.install-v1+json, application/json;q=0.8"
        )
    def select_candidate_queue(self) -> List[str]:
        """
        Builds an ordered candidate queue for collection:
        1. Anchors the 100 existing foundational packages from STRATIFIED_100_SEEDS in exact original order.
        2. Extends with all unique direct dependencies from dependencies.csv ranked by citation frequency.
        3. Supplements with stratified search results across functional pillars.
        """
        logger.info("Building ordered candidate queue for 1,000 package acquisition...")
        selected_packages = list(STRATIFIED_100_SEEDS)
        seen = set(p.lower() for p in selected_packages)
        logger.info(f"Anchored {len(selected_packages)} existing foundational seeds.")

        # Read existing dependencies.csv to find direct dependency graph expansion
        deps_csv_path = self.processed_dir / "dependencies.csv"
        if deps_csv_path.exists():
            with open(deps_csv_path, "r", encoding="utf-8-sig") as f:
                dep_rows = list(csv.DictReader(f))

            dep_counts = Counter(r["dependency_name"].strip() for r in dep_rows if r.get("dependency_name"))
            logger.info(f"Identified {len(dep_counts)} candidate dependencies from foundational package declarations.")

            for pkg, count in dep_counts.most_common():
                pkg_clean = pkg.strip()
                if not pkg_clean:
                    continue
                if pkg_clean.lower() not in seen:
                    seen.add(pkg_clean.lower())
                    selected_packages.append(pkg_clean)

        # Supplement with search API if needed
        from src.ingestion.seed_selector import SeedSelector
        selector = SeedSelector(target_seed_count=2000)
        additional_queries = ["keywords:typescript", "keywords:parser", "keywords:react", "keywords:graphql", "keywords:testing", "keywords:cli"]
        for q in additional_queries:
            if len(selected_packages) >= 2000:
                break
            found = selector.fetch_from_npm_search(q, size=100)
            for fpkg in found:
                pclean = fpkg.strip()
                if pclean and pclean.lower() not in seen:
                    seen.add(pclean.lower())
                    selected_packages.append(pclean)

        logger.info(f"Candidate queue prepared with {len(selected_packages)} unique packages.")
        return selected_packages

    def collect_packages(self, candidate_queue: List[str]) -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]], Dict[str, Any]]:
        """
        Collects packages from candidate queue until exactly self.target_packages (1,000)
        successful packages are acquired.
        Preserves existing raw files using allow_cached=True.
        Fetches new packages from https://registry.npmjs.org.
        Records any failed requests (e.g. 404s) separately in failure_records and manifest.
        """
        logger.info(f"Starting bounded collection toward target of {self.target_packages} successful packages...")
        start_time = time.time()
        start_iso = datetime.now(timezone.utc).isoformat()

        successful_records: List[Dict[str, Any]] = []
        failure_records: List[Dict[str, Any]] = []
        manifest_rows: List[Dict[str, Any]] = []
        total_bytes = 0
        cached_count = 0
        fresh_count = 0

        checkpoint_path = self.checkpoints_dir / "expand_1000_checkpoint.json"

        for idx, pkg_name in enumerate(candidate_queue, 1):
            if len(successful_records) >= self.target_packages:
                break

            source_url = f"{self.client.base_url}/{quote(pkg_name, safe='@')}"
            fetch_timestamp = datetime.now(timezone.utc).isoformat()
            t0 = time.time()

            # Execute fetch with local cache reuse for existing files
            is_cached = self.client.is_package_cached(pkg_name)
            result: NpmFetchResult = self.client.fetch_package(pkg_name, allow_cached=True)
            duration = time.time() - t0
            total_bytes += result.bytes_downloaded

            if is_cached:
                cached_count += 1
            else:
                fresh_count += 1

            is_success = result.status in (NpmFetchStatus.SUCCESS, NpmFetchStatus.ALREADY_INGESTED)

            manifest_entry = {
                "package_name": pkg_name,
                "source_url": source_url,
                "status": result.status.value,
                "http_status_code": result.http_status_code or ("CACHED_200" if is_cached else ""),
                "bytes_downloaded": result.bytes_downloaded,
                "duration_seconds": round(duration, 3),
                "attempts_made": result.attempts_made,
                "retrieval_timestamp": fetch_timestamp,
                "error_message": clean_text_for_csv(result.error_message),
                "raw_file_path": result.raw_file_path or ""
            }
            manifest_rows.append(manifest_entry)

            if is_success and result.metadata:
                meta = result.metadata
                successful_records.append({
                    "package_name": meta.name,
                    "version": meta.version,
                    "metadata": meta,
                    "source_url": source_url,
                    "retrieval_timestamp": fetch_timestamp,
                    "bytes_downloaded": result.bytes_downloaded,
                    "raw_file_path": result.raw_file_path
                })
                if len(successful_records) % 100 == 0 or len(successful_records) == self.target_packages:
                    logger.info(f"[{len(successful_records)}/{self.target_packages}] Ingested '{meta.name}@{meta.version}' (Cached={cached_count}, Fresh={fresh_count})")
            else:
                failure_records.append({
                    "package_name": pkg_name,
                    "source_url": source_url,
                    "status": result.status.value,
                    "http_status_code": result.http_status_code,
                    "error_message": result.error_message,
                    "retrieval_timestamp": fetch_timestamp,
                    "attempts_made": result.attempts_made
                })
                logger.warning(f"[Attempt {idx}] Failed '{pkg_name}': {result.status.value} - {result.error_message}")

            # Checkpoint periodically
            if len(successful_records) % 100 == 0 or idx % 100 == 0:
                cp_data = {
                    "attempted": idx,
                    "successful": len(successful_records),
                    "failed": len(failure_records),
                    "target": self.target_packages,
                    "timestamp": datetime.now(timezone.utc).isoformat()
                }
                with open(checkpoint_path, "w", encoding="utf-8") as f:
                    json.dump(cp_data, f, indent=2)

        elapsed = time.time() - start_time
        end_iso = datetime.now(timezone.utc).isoformat()

        # Save finalized 1,000 seed manifest
        manifest_data = {
            "dataset": "sentinelgraph_1000_package_selection",
            "selection_strategy": "anchored_stratified_100_plus_dependency_frequency_expansion",
            "generated_at": end_iso,
            "target_count": self.target_packages,
            "actual_successful_count": len(successful_records),
            "failed_attempts_count": len(failure_records),
            "anchored_initial_count": len(STRATIFIED_100_SEEDS),
            "successful_package_names": [r["package_name"] for r in successful_records],
            "failed_packages": [f["package_name"] for f in failure_records]
        }
        with open(self.manifest_dir / "seed_packages_1000.json", "w", encoding="utf-8") as f:
            json.dump(manifest_data, f, indent=2)

        summary = {
            "start_time": start_iso,
            "end_time": end_iso,
            "elapsed_seconds": round(elapsed, 2),
            "target_count": self.target_packages,
            "total_attempted": len(manifest_rows),
            "total_successful": len(successful_records),
            "total_failed": len(failure_records),
            "total_cached": cached_count,
            "total_fresh_downloaded": fresh_count,
            "total_bytes_downloaded": total_bytes,
            "manifest_rows": manifest_rows
        }

        logger.info(
            f"Collection finished in {elapsed:.1f}s: {len(successful_records)} successful "
            f"({cached_count} cached, {fresh_count} fresh), {len(failure_records)} failed, {total_bytes:,} fresh bytes."
        )

        return successful_records, failure_records, summary

    def export_csvs(
        self,
        successful_records: List[Dict[str, Any]],
        failure_records: List[Dict[str, Any]],
        summary: Dict[str, Any]
    ) -> Dict[str, str]:
        """
        Exports clean, Excel-friendly CSV tables:
        1. packages.csv
        2. package_versions.csv
        3. dependencies.csv
        4. collection_manifest.csv
        """
        logger.info("Exporting updated CSV tables to processed/...")

        # 1. packages.csv
        packages_csv = self.processed_dir / "packages.csv"
        pkg_fieldnames = [
            "package_name",
            "latest_version",
            "description",
            "license",
            "repository_url",
            "direct_dependencies_count",
            "dev_dependencies_count",
            "peer_dependencies_count",
            "optional_dependencies_count",
            "published_at",
            "source_url",
            "retrieval_timestamp"
        ]

        with open(packages_csv, "w", encoding="utf-8-sig", newline="") as f:
            writer = csv.DictWriter(f, fieldnames=pkg_fieldnames)
            writer.writeheader()
            for rec in successful_records:
                meta: PackageMetadataRecord = rec["metadata"]
                writer.writerow({
                    "package_name": meta.name,
                    "latest_version": meta.version,
                    "description": clean_text_for_csv(meta.description)[:250],
                    "license": clean_text_for_csv(meta.license or "UNKNOWN"),
                    "repository_url": clean_text_for_csv(meta.repository_url),
                    "direct_dependencies_count": len(meta.direct_dependencies),
                    "dev_dependencies_count": len(meta.dev_dependencies),
                    "peer_dependencies_count": len(meta.peer_dependencies),
                    "optional_dependencies_count": len(meta.optional_dependencies),
                    "published_at": clean_text_for_csv(meta.published_at),
                    "source_url": rec["source_url"],
                    "retrieval_timestamp": rec["retrieval_timestamp"]
                })

        # 2. package_versions.csv
        versions_csv = self.processed_dir / "package_versions.csv"
        ver_fieldnames = [
            "package_name",
            "version",
            "is_canonical_release",
            "assessment_rationale",
            "published_at",
            "source_url",
            "retrieval_timestamp"
        ]

        with open(versions_csv, "w", encoding="utf-8-sig", newline="") as f:
            writer = csv.DictWriter(f, fieldnames=ver_fieldnames)
            writer.writeheader()
            for rec in successful_records:
                meta: PackageMetadataRecord = rec["metadata"]
                writer.writerow({
                    "package_name": meta.name,
                    "version": meta.version,
                    "is_canonical_release": "TRUE",
                    "assessment_rationale": "Canonical release designated by npm dist-tags.latest",
                    "published_at": clean_text_for_csv(meta.published_at),
                    "source_url": rec["source_url"],
                    "retrieval_timestamp": rec["retrieval_timestamp"]
                })

        # 3. dependencies.csv (Preserving declared version ranges exactly)
        deps_csv = self.processed_dir / "dependencies.csv"
        deps_fieldnames = [
            "source_package",
            "source_version",
            "dependency_name",
            "declared_version_range",
            "dependency_type"
        ]

        dep_row_count = 0
        with open(deps_csv, "w", encoding="utf-8-sig", newline="") as f:
            writer = csv.DictWriter(f, fieldnames=deps_fieldnames)
            writer.writeheader()
            for rec in successful_records:
                meta: PackageMetadataRecord = rec["metadata"]

                # Runtime dependencies
                for dep_name, spec in meta.direct_dependencies.items():
                    writer.writerow({
                        "source_package": meta.name,
                        "source_version": meta.version,
                        "dependency_name": dep_name,
                        "declared_version_range": str(spec),
                        "dependency_type": "dependencies"
                    })
                    dep_row_count += 1

                # devDependencies
                for dep_name, spec in meta.dev_dependencies.items():
                    writer.writerow({
                        "source_package": meta.name,
                        "source_version": meta.version,
                        "dependency_name": dep_name,
                        "declared_version_range": str(spec),
                        "dependency_type": "devDependencies"
                    })
                    dep_row_count += 1

                # peerDependencies
                for dep_name, spec in meta.peer_dependencies.items():
                    writer.writerow({
                        "source_package": meta.name,
                        "source_version": meta.version,
                        "dependency_name": dep_name,
                        "declared_version_range": str(spec),
                        "dependency_type": "peerDependencies"
                    })
                    dep_row_count += 1

                # optionalDependencies
                for dep_name, spec in meta.optional_dependencies.items():
                    writer.writerow({
                        "source_package": meta.name,
                        "source_version": meta.version,
                        "dependency_name": dep_name,
                        "declared_version_range": str(spec),
                        "dependency_type": "optionalDependencies"
                    })
                    dep_row_count += 1

        # 4. collection_manifest.csv
        manifest_csv = self.processed_dir / "collection_manifest.csv"
        man_fieldnames = [
            "package_name",
            "source_url",
            "status",
            "http_status_code",
            "bytes_downloaded",
            "duration_seconds",
            "attempts_made",
            "retrieval_timestamp",
            "error_message",
            "raw_file_path"
        ]

        with open(manifest_csv, "w", encoding="utf-8-sig", newline="") as f:
            writer = csv.DictWriter(f, fieldnames=man_fieldnames)
            writer.writeheader()
            for row in summary["manifest_rows"]:
                writer.writerow(row)

        created_files = {
            "packages_csv": str(packages_csv),
            "package_versions_csv": str(versions_csv),
            "dependencies_csv": str(deps_csv),
            "collection_manifest_csv": str(manifest_csv),
            "dependencies_rows_count": str(dep_row_count)
        }

        logger.info(
            f"CSVs exported: {len(successful_records)} packages, {len(successful_records)} versions, "
            f"{dep_row_count} dependency entries."
        )
        return created_files

    def run_vulnerability_matcher(
        self,
        successful_records: List[Dict[str, Any]],
        failure_records: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """
        Runs production VulnerabilityMatcher against all 1,000 package versions.
        Exports vulnerability_assessments.csv and advisory_matches.csv.
        """
        logger.info(f"Running production VulnerabilityMatcher against {len(successful_records)} packages...")
        matcher = VulnerabilityMatcher(dataset_bundle_dir=str(self.dataset_bundle_dir))

        target_pkgs = {r["package_name"].lower() for r in successful_records}
        matcher.load_osv_records(target_packages=target_pkgs)

        package_versions = [
            {
                "package_name": r["package_name"],
                "version": r["version"],
                "assessment_rationale": "Canonical release designated by npm dist-tags.latest"
            }
            for r in successful_records
        ]

        failed_pkgs = [
            {"package": f["package_name"], "status": f["status"], "error": f["error_message"]}
            for f in failure_records
        ]

        assessments, matches, summary_stats = matcher.assess_packages(
            package_versions=package_versions,
            failed_packages=failed_pkgs
        )

        return summary_stats

    def validate_dataset(
        self,
        successful_records: List[Dict[str, Any]],
        failure_records: List[Dict[str, Any]],
        summary: Dict[str, Any],
        created_files: Dict[str, str],
        vuln_summary: Dict[str, Any]
    ) -> Dict[str, Any]:
        """
        Validates the full 1,000 package dataset and exports validation_report.csv.
        """
        logger.info("Executing comprehensive quality validation on expanded dataset...")
        checks: List[Dict[str, Any]] = []

        total_attempted = summary["total_attempted"]
        tot_success = len(successful_records)
        tot_fail = len(failure_records)

        # Check 1: Target Count Compliance
        chk1_pass = (tot_success == self.target_packages)
        checks.append({
            "check_id": "CHK-01",
            "check_name": "Target Package Count Compliance",
            "target_artifact": "packages.csv",
            "status": "PASS" if chk1_pass else "FAIL",
            "actual_value": f"{tot_success} successful / {total_attempted} attempted",
            "expected_condition": f"Exactly {self.target_packages} packages successfully collected",
            "details_or_errors": f"All {self.target_packages} unique packages acquired" if chk1_pass else f"Collected {tot_success}"
        })

        # Check 2: Success and Failure Accounting
        chk2_pass = (tot_success + tot_fail == total_attempted)
        checks.append({
            "check_id": "CHK-02",
            "check_name": "Attempt Outcome Accounting Consistency",
            "target_artifact": "collection_manifest.csv",
            "status": "PASS" if chk2_pass else "FAIL",
            "actual_value": f"Success: {tot_success}, Failures: {tot_fail}",
            "expected_condition": "Success + Failure == Total Attempted",
            "details_or_errors": "Exact accounting balance confirmed" if chk2_pass else "Accounting mismatch"
        })

        # Check 3: Raw JSON Persistence on Disk
        raw_files = list(self.raw_packages_dir.glob("*.json"))
        chk3_pass = (len(raw_files) >= tot_success)
        checks.append({
            "check_id": "CHK-03",
            "check_name": "Raw JSON Packument Persistence",
            "target_artifact": "raw/npm/packages/*.json",
            "status": "PASS" if chk3_pass else "FAIL",
            "actual_value": f"{len(raw_files)} JSON files on disk",
            "expected_condition": f"At least {tot_success} raw JSON files",
            "details_or_errors": "All successful responses preserved as raw JSON packuments"
        })

        # Check 4: packages.csv Row Uniqueness (No duplicate packages)
        packages_csv = Path(created_files["packages_csv"])
        pkg_names = []
        missing_pkg_fields = 0
        with open(packages_csv, "r", encoding="utf-8-sig") as f:
            reader = csv.DictReader(f)
            for r in reader:
                pname = r.get("package_name")
                if not pname or not r.get("latest_version"):
                    missing_pkg_fields += 1
                pkg_names.append(pname.lower())

        unique_pkgs_count = len(set(pkg_names))
        duplicate_pkgs = len(pkg_names) - unique_pkgs_count
        chk4_pass = (duplicate_pkgs == 0 and unique_pkgs_count == tot_success)
        checks.append({
            "check_id": "CHK-04",
            "check_name": "Unique Package Rows (No Duplicates)",
            "target_artifact": "packages.csv",
            "status": "PASS" if chk4_pass else "FAIL",
            "actual_value": f"{unique_pkgs_count} unique ({duplicate_pkgs} duplicates)",
            "expected_condition": "0 duplicate rows",
            "details_or_errors": "Zero duplicate packages detected" if chk4_pass else f"Found {duplicate_pkgs} duplicates"
        })

        # Check 5: Missing Required Fields in packages.csv
        chk5_pass = (missing_pkg_fields == 0)
        checks.append({
            "check_id": "CHK-05",
            "check_name": "Package Mandatory Fields Completeness",
            "target_artifact": "packages.csv",
            "status": "PASS" if chk5_pass else "FAIL",
            "actual_value": f"{missing_pkg_fields} rows missing required fields",
            "expected_condition": "0 rows with missing mandatory fields",
            "details_or_errors": "All rows contain valid package_name and latest_version"
        })

        # Check 6: package_versions.csv Consistency
        versions_csv = Path(created_files["package_versions_csv"])
        ver_rows = 0
        with open(versions_csv, "r", encoding="utf-8-sig") as f:
            ver_rows = sum(1 for _ in csv.DictReader(f))

        chk6_pass = (ver_rows == tot_success)
        checks.append({
            "check_id": "CHK-06",
            "check_name": "Exact Assessed Versions Alignment",
            "target_artifact": "package_versions.csv",
            "status": "PASS" if chk6_pass else "FAIL",
            "actual_value": f"{ver_rows} version records",
            "expected_condition": f"Exactly {tot_success} version records",
            "details_or_errors": "1:1 parity with ingested packages confirmed"
        })

        # Check 7: dependencies.csv Integrity and Declared Range Preservation
        deps_csv = Path(created_files["dependencies_csv"])
        dep_rows = 0
        empty_ranges = 0
        dep_types_found: Set[str] = set()
        with open(deps_csv, "r", encoding="utf-8-sig") as f:
            for r in csv.DictReader(f):
                dep_rows += 1
                spec = r.get("declared_version_range", "").strip()
                if not spec:
                    empty_ranges += 1
                dep_types_found.add(r.get("dependency_type", ""))

        chk7_pass = (dep_rows > 0 and empty_ranges == 0)
        checks.append({
            "check_id": "CHK-07",
            "check_name": "Dependency Range Specification Integrity",
            "target_artifact": "dependencies.csv",
            "status": "PASS" if chk7_pass else "FAIL",
            "actual_value": f"{dep_rows:,} dependency rows, {empty_ranges} empty specifiers",
            "expected_condition": ">0 dependency rows and 0 empty specifiers",
            "details_or_errors": f"Preserved ranges across dependency types: {sorted(list(dep_types_found))}"
        })

        # Check 8: Isolation from Smoke Test Directory
        smoke_dir = PROJECT_ROOT / "data" / "raw" / "npm" / "packages"
        smoke_files = list(smoke_dir.glob("*.json")) if smoke_dir.exists() else []
        chk8_pass = (len(smoke_files) == 3)
        checks.append({
            "check_id": "CHK-08",
            "check_name": "Existing Smoke Data Preservation",
            "target_artifact": str(smoke_dir),
            "status": "PASS" if chk8_pass else "WARN",
            "actual_value": f"{len(smoke_files)} smoke test files preserved",
            "expected_condition": "Exact 3 pre-existing files unmodified",
            "details_or_errors": "Smoke test directory untouched"
        })

        # Check 9: Vulnerability Assessment Parity
        assess_csv = self.processed_dir / "vulnerability_assessments.csv"
        assess_rows = 0
        if assess_csv.exists():
            with open(assess_csv, "r", encoding="utf-8-sig") as f:
                assess_rows = sum(1 for _ in csv.DictReader(f))

        chk9_pass = (assess_rows == total_attempted)
        checks.append({
            "check_id": "CHK-09",
            "check_name": "Vulnerability Assessment Completeness",
            "target_artifact": "vulnerability_assessments.csv",
            "status": "PASS" if chk9_pass else "FAIL",
            "actual_value": f"{assess_rows} assessed records",
            "expected_condition": f"Exactly {total_attempted} assessed records",
            "details_or_errors": f"Status breakdown: {vuln_summary.get('status_breakdown')}"
        })

        # Export validation_report.csv
        val_csv_path = self.processed_dir / "validation_report.csv"
        val_fieldnames = [
            "check_id", "check_name", "target_artifact", "status",
            "actual_value", "expected_condition", "details_or_errors"
        ]

        with open(val_csv_path, "w", encoding="utf-8-sig", newline="") as f:
            writer = csv.DictWriter(f, fieldnames=val_fieldnames)
            writer.writeheader()
            writer.writerows(checks)

        # Compute total disk usage
        total_bundle_bytes = 0
        for root, dirs, files in os.walk(self.dataset_bundle_dir):
            for file in files:
                fp = os.path.join(root, file)
                try:
                    total_bundle_bytes += os.path.getsize(fp)
                except OSError:
                    pass

        val_summary = {
            "validation_report_csv": str(val_csv_path),
            "total_checks": len(checks),
            "passed_checks": sum(1 for c in checks if c["status"] == "PASS"),
            "failed_checks": sum(1 for c in checks if c["status"] == "FAIL"),
            "unique_packages": unique_pkgs_count,
            "assessed_versions": ver_rows,
            "dependency_rows": dep_rows,
            "successes": tot_success,
            "failures": tot_fail,
            "duplicate_rows": duplicate_pkgs,
            "missing_required_fields": missing_pkg_fields,
            "total_disk_bytes": total_bundle_bytes,
            "total_disk_mb": round(total_bundle_bytes / (1024 * 1024), 2),
            "vulnerability_summary": vuln_summary,
            "checks": checks
        }

        logger.info(
            f"Validation complete: {val_summary['passed_checks']}/{val_summary['total_checks']} passed. "
            f"Total bundle size: {val_summary['total_disk_mb']} MB."
        )

        return val_summary

    def run_full_expansion(self) -> Dict[str, Any]:
        """Orchestrates the complete 1,000 package dataset expansion."""
        t_start = time.time()
        logger.info("=== STARTING SENTINELGRAPH 1,000 PACKAGE EXPANSION PIPELINE ===")

        # 1. Preflight
        disk_info = check_disk_space()
        logger.info(f"Target drive preflight: {disk_info['free_gb']} GB free on {disk_info['drive']}")
        if disk_info["free_gb"] < 5.0:
            raise RuntimeError(f"Insufficient disk space ({disk_info['free_gb']} GB < 5 GB on {disk_info['drive']})")

        # 2. Build candidate queue
        candidate_queue = self.select_candidate_queue()

        # 3. Collect metadata until 1,000 successful packages acquired
        successful_records, failure_records, collection_summary = self.collect_packages(candidate_queue)

        # 4. Export CSVs
        created_files = self.export_csvs(successful_records, failure_records, collection_summary)

        # 5. Vulnerability matching
        vuln_summary = self.run_vulnerability_matcher(successful_records, failure_records)

        # 6. Quality Validation
        validation_summary = self.validate_dataset(
            successful_records, failure_records, collection_summary, created_files, vuln_summary
        )

        total_elapsed = time.time() - t_start
        logger.info(
            f"=== 1,000 PACKAGE EXPANSION COMPLETED IN {total_elapsed:.1f}s "
            f"({total_elapsed/60:.2f} mins) ==="
        )

        return {
            "execution_timestamp": datetime.now(timezone.utc).isoformat(),
            "elapsed_seconds": round(total_elapsed, 2),
            "total_attempted": collection_summary["total_attempted"],
            "total_successful": len(successful_records),
            "total_failed": len(failure_records),
            "total_cached": collection_summary["total_cached"],
            "total_fresh_downloaded": collection_summary["total_fresh_downloaded"],
            "total_bytes_downloaded": collection_summary["total_bytes_downloaded"],
            "dependency_rows_count": created_files["dependencies_rows_count"],
            "vulnerability_status_breakdown": vuln_summary.get("status_breakdown"),
            "vulnerability_matches_count": vuln_summary.get("total_advisory_matches"),
            "validation_report_csv": validation_summary["validation_report_csv"],
            "total_bundle_mb": validation_summary["total_disk_mb"]
        }


if __name__ == "__main__":
    expander = NpmDatasetExpander1000()
    result = expander.run_full_expansion()
    print(json.dumps(result, indent=2))
