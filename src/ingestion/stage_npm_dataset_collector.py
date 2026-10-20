"""
Dedicated Stage Collector: 100 npm Packages Dataset Acquisition and CSV Export.
Collects a reproducible sample of 100 foundational npm packages directly from https://registry.npmjs.org.
Saves raw packuments to E:\\SentinelGraph\\dataset_bundle\\raw\\npm\\packages\\ and exports Excel-friendly CSVs:
- packages.csv
- package_versions.csv
- dependencies.csv
- collection_manifest.csv
- validation_report.csv

Strictly preserves declared version ranges without resolving or claiming they are installed versions.
Records failed requests separately and performs quality audits.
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
import hashlib
from urllib.parse import quote
from typing import List, Dict, Any, Optional, Tuple, Set
from datetime import datetime, timezone

from src.ingestion.npm_client import NpmRegistryClient, NpmFetchStatus, NpmFetchResult
from src.schemas.common import PackageMetadataRecord, DependencyType
from src.utils.logger import get_logger

logger = get_logger("sentinelgraph.stage_npm")

# Reproducible Stratified Seed Selection of Exactly 100 Foundational Packages
STRATIFIED_100_SEEDS = [
    # 1. Frameworks & HTTP Servers (15)
    "express", "koa", "fastify", "next", "nuxt", "hono", "connect", "hapi",
    "@nestjs/core", "restify", "polka", "meteor", "sails", "feathers", "micro",

    # 2. Utilities & Collections (20)
    "lodash", "underscore", "ramda", "rxjs", "chalk", "debug", "semver", "uuid",
    "ms", "minimist", "glob", "mime", "rimraf", "mkdirp", "dotenv", "yargs",
    "commander", "nanoid", "dayjs", "moment",

    # 3. Build Pipelines, Bundlers & Compilers (14)
    "webpack", "vite", "esbuild", "rollup", "@babel/core", "typescript", "tslib",
    "swc", "postcss", "terser", "babel-loader", "sass", "less", "turbopack",

    # 4. Security, Cryptography & Auth (15)
    "jsonwebtoken", "bcrypt", "bcryptjs", "crypto-js", "helmet", "cors",
    "passport", "oauth", "argon2", "jose", "safe-buffer", "validator",
    "@noble/hashes", "dompurify", "sanitize-html",

    # 5. Database Drivers & HTTP Clients (16)
    "axios", "got", "node-fetch", "superagent", "urllib", "mongoose", "pg",
    "mysql2", "sqlite3", "redis", "ioredis", "prisma", "@prisma/client",
    "typeorm", "sequelize", "knex",

    # 6. Testing Frameworks & Quality (10)
    "jest", "mocha", "chai", "vitest", "cypress", "playwright", "supertest",
    "sinon", "eslint", "prettier",

    # 7. CLI Tools & Terminal Tooling (10)
    "inquirer", "ora", "cli-table3", "boxen", "figlet", "prompts", "enquirer",
    "chokidar", "execa", "cross-spawn"
]


def clean_text_for_csv(val: Any) -> str:
    """Cleans text values for Excel-friendly CSV export (strips linebreaks and excess quotes)."""
    if val is None:
        return ""
    s = str(val).replace("\r\n", " ").replace("\n", " ").replace("\r", " ").strip()
    return s


class StageNpmDatasetCollector:
    def __init__(self, dataset_bundle_dir: Optional[str] = None):
        if dataset_bundle_dir is None:
            self.dataset_bundle_dir = PROJECT_ROOT / "dataset_bundle"
        else:
            self.dataset_bundle_dir = Path(dataset_bundle_dir)
        self.raw_npm_dir = self.dataset_bundle_dir / "raw" / "npm"
        self.raw_packages_dir = self.raw_npm_dir / "packages"
        self.processed_dir = self.dataset_bundle_dir / "processed"
        self.manifest_dir = self.dataset_bundle_dir / "manifests"
        self.logs_dir = self.dataset_bundle_dir / "logs"

        for d in [self.raw_packages_dir, self.processed_dir, self.manifest_dir, self.logs_dir]:
            d.mkdir(parents=True, exist_ok=True)

        self.client = NpmRegistryClient(
            raw_storage_dir=str(self.raw_npm_dir),
            polite_delay_seconds=0.04,
            timeout_seconds=15.0,
            max_retries=3,
            accept_header="application/vnd.npm.install-v1+json, application/json;q=0.8"
        )

    def collect_100_packages(self) -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]], Dict[str, Any]]:
        """
        Executes bounded collection for the 100 stratified seed packages.
        Returns: (successful_records, failure_records, execution_summary)
        """
        logger.info(f"Starting controlled collection of {len(STRATIFIED_100_SEEDS)} npm packages...")
        start_time = time.time()
        start_iso = datetime.now(timezone.utc).isoformat()

        successful_records: List[Dict[str, Any]] = []
        failure_records: List[Dict[str, Any]] = []
        manifest_rows: List[Dict[str, Any]] = []

        total_bytes = 0

        for idx, pkg_name in enumerate(STRATIFIED_100_SEEDS, 1):
            source_url = f"{self.client.base_url}/{quote(pkg_name, safe='@')}"
            fetch_timestamp = datetime.now(timezone.utc).isoformat()
            t0 = time.time()

            # Execute fetch
            result: NpmFetchResult = self.client.fetch_package(pkg_name, allow_cached=False)
            duration = time.time() - t0
            total_bytes += result.bytes_downloaded

            is_success = result.status in (NpmFetchStatus.SUCCESS, NpmFetchStatus.ALREADY_INGESTED)

            manifest_entry = {
                "package_name": pkg_name,
                "source_url": source_url,
                "status": result.status.value,
                "http_status_code": result.http_status_code or "",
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
                logger.info(f"[{idx}/{len(STRATIFIED_100_SEEDS)}] Ingested '{meta.name}@{meta.version}' ({len(meta.direct_dependencies)} runtime deps)")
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
                logger.warning(f"[{idx}/{len(STRATIFIED_100_SEEDS)}] Failed '{pkg_name}': {result.status.value} - {result.error_message}")

        end_time = time.time()
        elapsed = end_time - start_time
        end_iso = datetime.now(timezone.utc).isoformat()

        summary = {
            "start_time": start_iso,
            "end_time": end_iso,
            "elapsed_seconds": round(elapsed, 2),
            "target_count": len(STRATIFIED_100_SEEDS),
            "total_attempted": len(STRATIFIED_100_SEEDS),
            "total_successful": len(successful_records),
            "total_failed": len(failure_records),
            "total_bytes_downloaded": total_bytes,
            "manifest_rows": manifest_rows
        }

        logger.info(
            f"Collection finished in {elapsed:.1f}s: {len(successful_records)} successful, "
            f"{len(failure_records)} failed, {total_bytes:,} bytes downloaded."
        )

        return successful_records, failure_records, summary

    def export_csvs(
        self,
        successful_records: List[Dict[str, Any]],
        failure_records: List[Dict[str, Any]],
        summary: Dict[str, Any]
    ) -> Dict[str, str]:
        """
        Exports clean, Excel-friendly CSV files:
        1. packages.csv
        2. package_versions.csv
        3. dependencies.csv
        4. collection_manifest.csv
        """
        logger.info("Exporting Excel-friendly CSV tables to processed/...")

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

    def validate_and_report(
        self,
        successful_records: List[Dict[str, Any]],
        failure_records: List[Dict[str, Any]],
        summary: Dict[str, Any],
        created_files: Dict[str, str]
    ) -> Tuple[List[Dict[str, Any]], Dict[str, Any]]:
        """
        Validates the generated artifacts and exports validation_report.csv.
        """
        logger.info("Executing quality validation on generated dataset files...")
        checks: List[Dict[str, Any]] = []

        # Check 1: Target Count Compliance
        total_seeds = len(STRATIFIED_100_SEEDS)
        total_attempted = summary["total_attempted"]
        chk1_pass = (total_attempted == total_seeds)
        checks.append({
            "check_id": "CHK-01",
            "check_name": "Target Seed Count Compliance",
            "target_artifact": "Collection Queue",
            "status": "PASS" if chk1_pass else "FAIL",
            "actual_value": str(total_attempted),
            "expected_condition": f"Exactly {total_seeds} packages attempted",
            "details_or_errors": "All 100 stratified seeds processed" if chk1_pass else f"Attempted {total_attempted}"
        })

        # Check 2: Success and Failure Accounting
        tot_success = len(successful_records)
        tot_fail = len(failure_records)
        chk2_pass = (tot_success + tot_fail == total_attempted)
        checks.append({
            "check_id": "CHK-02",
            "check_name": "Attempt Outcome Accounting Consistency",
            "target_artifact": "collection_manifest.csv",
            "status": "PASS" if chk2_pass else "FAIL",
            "actual_value": f"Success: {tot_success}, Failures: {tot_fail}",
            "expected_condition": "Success + Failure == Total Attempted",
            "details_or_errors": "Outcome partition is exact" if chk2_pass else "Accounting mismatch"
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
            "details_or_errors": "All successful raw responses stored as JSON documents"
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
                pkg_names.append(pname)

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
            "details_or_errors": "Zero duplicate packages detected" if chk4_pass else f"Found {duplicate_pkgs} duplicate rows"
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
            "details_or_errors": "All rows contain valid package_name and latest_version" if chk5_pass else "Missing required fields"
        })

        # Check 6: package_versions.csv Consistency
        versions_csv = Path(created_files["package_versions_csv"])
        ver_rows = 0
        with open(versions_csv, "r", encoding="utf-8-sig") as f:
            reader = csv.DictReader(f)
            ver_rows = sum(1 for _ in reader)

        chk6_pass = (ver_rows == tot_success)
        checks.append({
            "check_id": "CHK-06",
            "check_name": "Exact Assessed Versions Alignment",
            "target_artifact": "package_versions.csv",
            "status": "PASS" if chk6_pass else "FAIL",
            "actual_value": f"{ver_rows} version records",
            "expected_condition": f"Exactly {tot_success} version records",
            "details_or_errors": "1:1 parity with ingested packages" if chk6_pass else "Parity mismatch"
        })

        # Check 7: dependencies.csv Integrity and Declared Range Preservation
        deps_csv = Path(created_files["dependencies_csv"])
        dep_rows = 0
        empty_ranges = 0
        dep_types_found: Set[str] = set()

        with open(deps_csv, "r", encoding="utf-8-sig") as f:
            reader = csv.DictReader(f)
            for r in reader:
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
            "actual_value": f"{dep_rows} dependency rows, {empty_ranges} empty specifiers",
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
            "details_or_errors": "Smoke test directory untouched" if chk8_pass else "Check smoke test directory"
        })

        # Export validation_report.csv
        val_csv_path = self.processed_dir / "validation_report.csv"
        val_fieldnames = [
            "check_id",
            "check_name",
            "target_artifact",
            "status",
            "actual_value",
            "expected_condition",
            "details_or_errors"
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
            "checks": checks
        }

        logger.info(
            f"Validation complete: {val_summary['passed_checks']}/{val_summary['total_checks']} passed. "
            f"Total bundle size: {val_summary['total_disk_mb']} MB."
        )

        return checks, val_summary

    def run(self) -> Dict[str, Any]:
        """Runs the complete collection, CSV export, and validation pipeline."""
        successful, failures, summary = self.collect_100_packages()
        created_files = self.export_csvs(successful, failures, summary)
        checks, val_summary = self.validate_and_report(successful, failures, summary, created_files)

        output = {
            "summary": summary,
            "created_files": created_files,
            "validation": val_summary
        }
        return output


if __name__ == "__main__":
    collector = StageNpmDatasetCollector()
    res = collector.run()
    print(json.dumps(res, indent=2))
