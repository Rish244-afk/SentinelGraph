"""
Dataset Normalization and Processing Module for SentinelGraph.
Processes raw npm JSON documents and produces clean, research-grade CSV tables:
1. packages.csv: Unique package entities with latest metadata, dependencies counts, license, repository.
2. package_versions.csv: Concrete package versions assessed, publication dates, assessment rationale.
3. dependency_edges.csv: Directed dependency declarations, preserving declared ranges and dependency types.
"""
import os
import sys
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[2]
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

import json
import csv
import time
from typing import Dict, Any, List, Optional, Tuple, Set
from datetime import datetime, timezone

from src.utils.logger import get_logger

DEFAULT_DATASET_BUNDLE_DIR: Path = Path(__file__).resolve().parents[2] / "dataset_bundle"

logger = get_logger("sentinelgraph.normalization.processor")


class DatasetProcessor:
    def __init__(self, dataset_bundle_dir: str = str(DEFAULT_DATASET_BUNDLE_DIR)):
        self.dataset_bundle_dir = Path(dataset_bundle_dir)
        self.raw_npm_packages_dir = self.dataset_bundle_dir / "raw" / "npm" / "packages"
        self.processed_dir = self.dataset_bundle_dir / "processed"
        self.processed_dir.mkdir(parents=True, exist_ok=True)

    def process_raw_npm_packages(self) -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]], List[Dict[str, Any]]]:
        """
        Parses all raw npm packuments in raw/npm/packages/, extracting normalized tables.
        """
        logger.info(f"Processing raw npm packages from {self.raw_npm_packages_dir}...")
        start_time = time.time()

        package_files = sorted(list(self.raw_npm_packages_dir.glob("*.json")), key=lambda p: p.name)
        packages_rows: List[Dict[str, Any]] = []
        versions_rows: List[Dict[str, Any]] = []
        edges_rows: List[Dict[str, Any]] = []

        seen_packages: Set[str] = set()

        for pfile in package_files:
            try:
                with open(pfile, "r", encoding="utf-8") as f:
                    doc = json.load(f)
            except Exception as e:
                logger.warning(f"Skipping unparseable JSON file {pfile.name}: {e}")
                continue

            pkg_name = doc.get("name")
            if not pkg_name:
                continue

            pkg_clean = pkg_name.strip().lower()
            if pkg_clean in seen_packages:
                continue
            seen_packages.add(pkg_clean)

            # Determine latest version
            dist_tags = doc.get("dist-tags", {})
            versions_dict = doc.get("versions", {})
            latest_version = dist_tags.get("latest")
            if not latest_version and versions_dict:
                latest_version = list(versions_dict.keys())[-1]
            elif not latest_version:
                latest_version = doc.get("version", "0.0.0")

            ver_doc = versions_dict.get(latest_version, doc)

            # Dependencies
            direct_deps = dict(ver_doc.get("dependencies", {}))
            dev_deps = dict(ver_doc.get("devDependencies", {}))
            peer_deps = dict(ver_doc.get("peerDependencies", {}))
            optional_deps = dict(ver_doc.get("optionalDependencies", {}))

            # License & Repo
            license_val = ver_doc.get("license") or doc.get("license")
            if isinstance(license_val, dict):
                license_val = license_val.get("type", "UNKNOWN")

            repo_val = ver_doc.get("repository") or doc.get("repository")
            if isinstance(repo_val, dict):
                repo_val = repo_val.get("url")

            time_dict = doc.get("time", {})
            published_at = time_dict.get(latest_version) or doc.get("modified")

            # 1. Package table row
            packages_rows.append({
                "package_name": pkg_clean,
                "latest_version": latest_version,
                "description": (ver_doc.get("description") or doc.get("description") or "")[:200],
                "license": str(license_val) if license_val else "UNKNOWN",
                "repository_url": str(repo_val) if repo_val else "",
                "direct_dependencies_count": len(direct_deps),
                "dev_dependencies_count": len(dev_deps),
                "peer_dependencies_count": len(peer_deps),
                "optional_dependencies_count": len(optional_deps),
                "published_at": str(published_at) if published_at else "",
                "data_source": "npm_registry"
            })

            # 2. Package version table row (concrete assessed version)
            versions_rows.append({
                "package_name": pkg_clean,
                "version": latest_version,
                "is_assessed_version": "TRUE",
                "assessment_rationale": "Canonical release designated by npm dist-tags.latest",
                "published_at": str(published_at) if published_at else ""
            })

            # 3. Dependency edges rows
            # Direct runtime dependencies
            for dep_name, specifier in direct_deps.items():
                edges_rows.append({
                    "source_package": pkg_clean,
                    "source_version": latest_version,
                    "target_package": dep_name.strip().lower(),
                    "declared_specifier": specifier,
                    "dependency_type": "dependencies"
                })

            # Dev dependencies
            for dep_name, specifier in dev_deps.items():
                edges_rows.append({
                    "source_package": pkg_clean,
                    "source_version": latest_version,
                    "target_package": dep_name.strip().lower(),
                    "declared_specifier": specifier,
                    "dependency_type": "devDependencies"
                })

            # Peer dependencies
            for dep_name, specifier in peer_deps.items():
                edges_rows.append({
                    "source_package": pkg_clean,
                    "source_version": latest_version,
                    "target_package": dep_name.strip().lower(),
                    "declared_specifier": specifier,
                    "dependency_type": "peerDependencies"
                })

            # Optional dependencies
            for dep_name, specifier in optional_deps.items():
                edges_rows.append({
                    "source_package": pkg_clean,
                    "source_version": latest_version,
                    "target_package": dep_name.strip().lower(),
                    "declared_specifier": specifier,
                    "dependency_type": "optionalDependencies"
                })

        # Save packages.csv
        pkg_csv = self.processed_dir / "packages.csv"
        with open(pkg_csv, "w", encoding="utf-8", newline="") as f:
            fieldnames = [
                "package_name", "latest_version", "description", "license",
                "repository_url", "direct_dependencies_count", "dev_dependencies_count",
                "peer_dependencies_count", "optional_dependencies_count", "published_at", "data_source"
            ]
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(packages_rows)

        # Save package_versions.csv
        ver_csv = self.processed_dir / "package_versions.csv"
        with open(ver_csv, "w", encoding="utf-8", newline="") as f:
            fieldnames = [
                "package_name", "version", "is_assessed_version",
                "assessment_rationale", "published_at"
            ]
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(versions_rows)

        # Save dependency_edges.csv
        edges_csv = self.processed_dir / "dependency_edges.csv"
        with open(edges_csv, "w", encoding="utf-8", newline="") as f:
            fieldnames = [
                "source_package", "source_version", "target_package",
                "declared_specifier", "dependency_type"
            ]
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(edges_rows)

        elapsed = time.time() - start_time
        logger.info(
            f"Normalized tables exported in {elapsed:.1f}s: "
            f"{len(packages_rows):,} packages -> {pkg_csv}, "
            f"{len(versions_rows):,} versions -> {ver_csv}, "
            f"{len(edges_rows):,} edges -> {edges_csv}"
        )

        return packages_rows, versions_rows, edges_rows


if __name__ == "__main__":
    processor = DatasetProcessor()
    processor.process_raw_npm_packages()
