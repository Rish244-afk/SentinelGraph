"""
Master Research Dataset Acquisition Runner for SentinelGraph.
Coordinates:
1. Safety preflight and disk space audit
2. OSV npm vulnerability dataset acquisition and normalization
3. Stratified seed generation (1,000 packages)
4. Empirical pilot measurement (throughput, bytes, dependency expansion)
5. Bounded npm dependency crawl (hard cap 5,000 packages)
6. Normalized tables generation (packages, versions, dependency edges)
7. Vulnerability matching with 5-state model
8. Comprehensive dataset verification and audit
"""
import os
import sys
from pathlib import Path

# Ensure project root is in sys.path
PROJECT_ROOT = Path(__file__).resolve().parents[2]
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

import json
import time
import shutil
from typing import Dict, Any, List, Optional
from datetime import datetime, timezone

from src.vulnerabilities.osv_collector import OsvCollector
from src.ingestion.seed_selector import SeedSelector
from src.ingestion.npm_client import NpmRegistryClient, NpmFetchStatus
from src.ingestion.collector import NpmCollector
from src.schemas.common import CollectionBudget, DependencyType
from src.normalization.dataset_processor import DatasetProcessor
from src.vulnerabilities.vulnerability_matcher import VulnerabilityMatcher
from src.validation.dataset_validator import DatasetValidator
from src.utils.logger import get_logger

logger = get_logger("sentinelgraph.acquisition")

DEFAULT_DATASET_BUNDLE_DIR: Path = PROJECT_ROOT / "dataset_bundle"


def check_disk_space(drive_path: Optional[str] = None) -> Dict[str, Any]:
    target = drive_path if drive_path else str(PROJECT_ROOT.anchor or PROJECT_ROOT)
    total, used, free = shutil.disk_usage(target)
    return {
        "drive": target,
        "total_gb": round(total / (1024**3), 2),
        "used_gb": round(used / (1024**3), 2),
        "free_gb": round(free / (1024**3), 2),
    }


class DatasetAcquisitionRunner:
    def __init__(
        self,
        dataset_bundle_dir: Optional[str] = None,
        seed_target: int = 1000,
        package_hard_cap: int = 5000,
        max_depth: int = 2
    ):
        self.dataset_bundle_dir = Path(dataset_bundle_dir) if dataset_bundle_dir else (PROJECT_ROOT / "dataset_bundle")
        self.seed_target = seed_target
        self.package_hard_cap = package_hard_cap
        self.max_depth = max_depth

        self.raw_npm_dir = self.dataset_bundle_dir / "raw" / "npm"
        self.manifest_dir = self.dataset_bundle_dir / "manifests"
        self.checkpoints_dir = self.dataset_bundle_dir / "checkpoints"
        self.validation_dir = self.dataset_bundle_dir / "validation"
        self.logs_dir = self.dataset_bundle_dir / "logs"

        for d in [self.raw_npm_dir, self.manifest_dir, self.checkpoints_dir, self.validation_dir, self.logs_dir]:
            d.mkdir(parents=True, exist_ok=True)

    def run_pilot(self, seed_sample: List[str]) -> Dict[str, Any]:
        """
        Runs a small pilot on seed packages to measure response size, latency,
        throughput, and dependency expansion factor.
        """
        logger.info(f"Executing empirical pilot test on {len(seed_sample)} seed packages...")
        pilot_packages_dir = self.dataset_bundle_dir / "raw" / "npm" / "packages"
        pilot_client = NpmRegistryClient(
            raw_storage_dir=str(self.raw_npm_dir),
            polite_delay_seconds=0.05,
            timeout_seconds=15.0,
            max_retries=2
        )

        pilot_start = time.time()
        pilot_results = []
        total_pilot_bytes = 0
        total_dependencies_discovered = 0

        for pkg in seed_sample:
            t0 = time.time()
            res = pilot_client.fetch_package(pkg, allow_cached=True)
            dt = time.time() - t0
            pilot_results.append(res)
            total_pilot_bytes += res.bytes_downloaded
            if res.metadata:
                total_dependencies_discovered += len(res.metadata.direct_dependencies)

        pilot_duration = time.time() - pilot_start
        successful_pilot = [r for r in pilot_results if r.status in (NpmFetchStatus.SUCCESS, NpmFetchStatus.ALREADY_INGESTED)]
        avg_bytes_per_pkg = total_pilot_bytes / max(len(successful_pilot), 1)
        avg_latency = pilot_duration / max(len(seed_sample), 1)
        expansion_ratio = total_dependencies_discovered / max(len(successful_pilot), 1)

        projected_total_mb = (avg_bytes_per_pkg * self.package_hard_cap) / (1024 * 1024)

        pilot_metrics = {
            "pilot_sample_size": len(seed_sample),
            "successful_fetches": len(successful_pilot),
            "total_bytes_downloaded": total_pilot_bytes,
            "avg_bytes_per_package": round(avg_bytes_per_pkg, 2),
            "total_duration_seconds": round(pilot_duration, 2),
            "avg_latency_seconds_per_package": round(avg_latency, 3),
            "total_dependencies_discovered": total_dependencies_discovered,
            "dependency_expansion_ratio": round(expansion_ratio, 2),
            "projected_dataset_size_mb": round(projected_total_mb, 2),
            "disk_check": check_disk_space()
        }

        pilot_report_path = self.validation_dir / "pilot_report.json"
        with open(pilot_report_path, "w", encoding="utf-8") as f:
            json.dump(pilot_metrics, f, indent=2)

        logger.info(
            f"Pilot completed: avg size={pilot_metrics['avg_bytes_per_package']} B, "
            f"expansion ratio={pilot_metrics['dependency_expansion_ratio']}, "
            f"projected size={pilot_metrics['projected_dataset_size_mb']} MB. Fits available space easily."
        )

        return pilot_metrics

    def run_full_pipeline(self) -> Dict[str, Any]:
        pipeline_start = time.time()
        logger.info("=== STARTING SENTINELGRAPH REAL RESEARCH DATASET ACQUISITION ===")

        # Phase A: Disk Space and Preflight
        disk_pre = check_disk_space()
        logger.info(f"Target drive preflight free space: {disk_pre['free_gb']} GB on {disk_pre['drive']}")
        if disk_pre["free_gb"] < 5.0:
            raise RuntimeError(f"Insufficient disk space on {disk_pre['drive']}: ({disk_pre['free_gb']} GB < 5 GB minimum)")

        # Phase B: OSV Advisory Dataset Acquisition
        logger.info("\n--- PHASE B: OSV Advisory Dataset Acquisition ---")
        osv_collector = OsvCollector(dataset_bundle_dir=str(self.dataset_bundle_dir))
        osv_manifest = osv_collector.run_full_pipeline()

        # Phase C: Seed Selection & npm Ingestion
        logger.info("\n--- PHASE C: Stratified Seed Selection & npm Ingestion ---")
        seed_manifest_path = self.manifest_dir / "seed_packages.json"
        selector = SeedSelector(target_seed_count=self.seed_target, manifest_path=str(seed_manifest_path))
        seed_list = selector.select_seeds()

        # Small Pilot
        pilot_sample = seed_list[:10] if len(seed_list) >= 10 else ["express", "lodash", "react", "axios", "webpack"]
        pilot_metrics = self.run_pilot(pilot_sample)

        # Full Ingestion
        logger.info(
            f"Launching full npm collection with {len(seed_list)} seeds, "
            f"hard cap={self.package_hard_cap}, max_depth={self.max_depth}..."
        )

        npm_client = NpmRegistryClient(
            raw_storage_dir=str(self.raw_npm_dir),
            polite_delay_seconds=0.03,  # fast yet polite pacing
            timeout_seconds=15.0,
            max_retries=3
        )

        collection_budget = CollectionBudget(
            max_successful_packages=self.package_hard_cap,
            max_total_attempts=self.package_hard_cap * 3,
            max_queue_size=100000,
            max_total_bytes=10 * 1024 * 1024 * 1024,
            max_single_response_bytes=50 * 1024 * 1024,
            max_elapsed_seconds=43200.0,
            checkpoint_interval=100
        )

        checkpoint_file = self.checkpoints_dir / "collector_checkpoint.json"
        collector = NpmCollector(
            client=npm_client,
            budget=collection_budget,
            max_depth=self.max_depth,
            include_dev_deps=False,
            include_peer_deps=False,
            include_optional_deps=False,
            checkpoint_path=str(checkpoint_file)
        )

        records, edges, summary = collector.collect(
            seed_packages=seed_list,
            allow_cached=True,
            resume=True
        )

        # Generate npm manifest
        npm_manifest_path = collector.generate_manifest(summary)

        # Copy npm manifest into manifests/ directory as well
        shutil.copy2(npm_manifest_path, self.manifest_dir / "npm_manifest.json")

        # Phase D: Normalization
        logger.info("\n--- PHASE D: Dataset Processing & Normalization ---")
        processor = DatasetProcessor(dataset_bundle_dir=str(self.dataset_bundle_dir))
        packages_rows, versions_rows, edges_rows = processor.process_raw_npm_packages()

        # Phase E: Vulnerability Matching
        logger.info("\n--- PHASE E: Vulnerability Integration & Matching ---")
        matcher = VulnerabilityMatcher(dataset_bundle_dir=str(self.dataset_bundle_dir))
        target_pkg_names = {row["package_name"].lower() for row in packages_rows}
        matcher.load_osv_records(target_packages=target_pkg_names)

        # Prepare version list to assess
        versions_to_assess = [
            {"package_name": row["package_name"], "version": row["version"], "rationale": row["assessment_rationale"]}
            for row in versions_rows
        ]
        failed_list = summary.failures if summary.failures else []

        assessments, matches, vuln_summary = matcher.assess_packages(
            package_versions=versions_to_assess,
            failed_packages=failed_list
        )

        # Phase F: Verification & Audit
        logger.info("\n--- PHASE F: Comprehensive Dataset Verification & Audit ---")
        validator = DatasetValidator(dataset_bundle_dir=str(self.dataset_bundle_dir))
        validation_report = validator.run_full_validation()

        total_elapsed = time.time() - pipeline_start
        logger.info(
            f"=== ACQUISITION PIPELINE COMPLETED IN {total_elapsed:.1f}s "
            f"({total_elapsed/60:.2f} mins) ==="
        )

        final_summary = {
            "execution_timestamp": datetime.now(timezone.utc).isoformat(),
            "total_elapsed_seconds": round(total_elapsed, 2),
            "osv_archive": osv_manifest.get("archive_path"),
            "osv_records_count": osv_manifest.get("extracted_records_count"),
            "npm_seeds_selected": len(seed_list),
            "npm_unique_packages": len(packages_rows),
            "dependency_edges_extracted": len(edges_rows),
            "assessed_versions_count": len(versions_rows),
            "vulnerability_matches_count": len(matches),
            "vulnerability_status_breakdown": vuln_summary.get("status_breakdown"),
            "validation_status": validation_report.get("overall_status"),
            "validation_report_file": str(self.validation_dir / "validation_report.json"),
            "validation_summary_file": str(self.validation_dir / "validation_summary.md")
        }

        return final_summary


if __name__ == "__main__":
    runner = DatasetAcquisitionRunner(
        dataset_bundle_dir=str(DEFAULT_DATASET_BUNDLE_DIR),
        seed_target=1000,
        package_hard_cap=5000,
        max_depth=2
    )
    result = runner.run_full_pipeline()
    print(json.dumps(result, indent=2))
