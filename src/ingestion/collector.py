"""
Collection orchestrator for npm dependency metadata in SentinelGraph.
Manages seed queues, collection depth, safe resumption, duplicate avoidance,
and generates cryptographic manifest.json for data preservation.
Does not launch broad uncontrolled crawls by default.
"""
import os
import json
import hashlib
from collections import deque
from pathlib import Path
from typing import List, Set, Dict, Any, Optional, Tuple
from dataclasses import dataclass, field, asdict
from datetime import datetime, timezone

from src.ingestion.npm_client import NpmRegistryClient, NpmFetchResult, NpmFetchStatus
from src.schemas.common import PackageMetadataRecord, DependencyEdge, DependencyType
from src.utils.logger import get_logger


@dataclass
class CollectionSummary:
    """Summary statistics for an npm collection execution."""
    start_time: str
    end_time: str
    seed_packages: List[str]
    max_packages_limit: int
    max_depth_limit: int
    total_attempted: int = 0
    total_successful: int = 0
    total_cached: int = 0
    total_failed: int = 0
    total_edges_extracted: int = 0
    status_counts: Dict[str, int] = field(default_factory=dict)
    manifest_file: Optional[str] = None
    failures: List[Dict[str, Any]] = field(default_factory=list)

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


class NpmCollector:
    """Orchestrates controlled breadth-first collection of npm dependency manifests."""

    def __init__(
        self,
        client: Optional[NpmRegistryClient] = None,
        max_packages: int = 10,
        max_depth: int = 1,
        include_dev_deps: bool = False,
        include_peer_deps: bool = False,
        include_optional_deps: bool = False,
    ):
        self.client = client or NpmRegistryClient()
        self.max_packages = max_packages
        self.max_depth = max_depth
        self.include_dev_deps = include_dev_deps
        self.include_peer_deps = include_peer_deps
        self.include_optional_deps = include_optional_deps

        self.logger = get_logger("sentinelgraph.ingestion")

    def _calculate_file_sha256(self, filepath: Path) -> str:
        """Calculates SHA-256 hash of a file for cryptographic integrity manifests."""
        h = hashlib.sha256()
        with open(filepath, "rb") as f:
            while chunk := f.read(65536):
                h.update(chunk)
        return h.hexdigest()

    def generate_manifest(self, summary: CollectionSummary) -> Path:
        """
        Generates data/raw/npm/manifest.json containing record counts and SHA-256 hashes
        in accordance with docs/data_preservation_policy.md.
        """
        raw_dir = self.client.raw_storage_dir
        manifest_path = raw_dir / "manifest.json"

        package_files = list(self.client.packages_dir.glob("*.json"))
        file_hashes: Dict[str, str] = {}
        for pfile in package_files:
            file_hashes[pfile.name] = self._calculate_file_sha256(pfile)

        manifest_data = {
            "project": "SentinelGraph",
            "dataset": "npm_raw_manifests",
            "generated_at": datetime.now(timezone.utc).isoformat(),
            "summary": summary.to_dict(),
            "total_files": len(package_files),
            "file_sha256_hashes": file_hashes
        }

        temp_manifest = manifest_path.with_suffix(".tmp")
        with open(temp_manifest, "w", encoding="utf-8") as f:
            json.dump(manifest_data, f, indent=2)
            f.flush()
            os.fsync(f.fileno())
        os.replace(temp_manifest, manifest_path)

        summary.manifest_file = str(manifest_path)
        self.logger.info(f"Generated raw data manifest with {len(file_hashes)} file hashes at {manifest_path}")
        return manifest_path

    def collect(
        self,
        seed_packages: List[str],
        allow_cached: bool = True
    ) -> Tuple[List[PackageMetadataRecord], List[DependencyEdge], CollectionSummary]:
        """
        Collects packages starting from seeds up to max_packages and max_depth.
        Returns extracted metadata records, dependency edges, and execution summary.
        """
        start_time_iso = datetime.now(timezone.utc).isoformat()
        self.logger.info(
            f"Starting controlled collection: {len(seed_packages)} seeds, "
            f"limit={self.max_packages}, max_depth={self.max_depth}"
        )

        visited: Set[str] = set()
        queue: deque = deque()

        for seed in seed_packages:
            cleaned = seed.strip()
            if cleaned:
                queue.append((cleaned, 0))

        records: List[PackageMetadataRecord] = []
        edges: List[DependencyEdge] = []
        status_counts: Dict[str, int] = {}
        failures: List[Dict[str, Any]] = []

        total_attempted = 0
        total_successful = 0
        total_cached = 0
        total_failed = 0

        while queue and len(records) < self.max_packages:
            current_pkg, current_depth = queue.popleft()

            if current_pkg in visited:
                continue
            visited.add(current_pkg)
            total_attempted += 1

            fetch_res: NpmFetchResult = self.client.fetch_package(
                current_pkg,
                allow_cached=allow_cached
            )

            status_str = fetch_res.status.value
            status_counts[status_str] = status_counts.get(status_str, 0) + 1

            if fetch_res.status in (NpmFetchStatus.SUCCESS, NpmFetchStatus.ALREADY_INGESTED):
                if fetch_res.status == NpmFetchStatus.ALREADY_INGESTED:
                    total_cached += 1
                else:
                    total_successful += 1

                meta = fetch_res.metadata
                if meta:
                    records.append(meta)

                    # Extract Direct Dependency Edges
                    for dep_name, specifier in meta.direct_dependencies.items():
                        edge = DependencyEdge(
                            source_package=meta.name,
                            target_package=dep_name,
                            declared_specifier=specifier,
                            dependency_type=DependencyType.DEPENDENCIES,
                            source_version=meta.version
                        )
                        edges.append(edge)

                        # Enqueue downstream dependency if depth permits
                        if current_depth + 1 <= self.max_depth and dep_name not in visited:
                            queue.append((dep_name, current_depth + 1))

                    # Extract Optional / Peer / Dev dependencies if configured
                    if self.include_dev_deps:
                        for dep_name, specifier in meta.dev_dependencies.items():
                            edges.append(DependencyEdge(
                                source_package=meta.name,
                                target_package=dep_name,
                                declared_specifier=specifier,
                                dependency_type=DependencyType.DEV_DEPENDENCIES,
                                source_version=meta.version
                            ))

                    if self.include_peer_deps:
                        for dep_name, specifier in meta.peer_dependencies.items():
                            edges.append(DependencyEdge(
                                source_package=meta.name,
                                target_package=dep_name,
                                declared_specifier=specifier,
                                dependency_type=DependencyType.PEER_DEPENDENCIES,
                                source_version=meta.version
                            ))

                    if self.include_optional_deps:
                        for dep_name, specifier in meta.optional_dependencies.items():
                            edges.append(DependencyEdge(
                                source_package=meta.name,
                                target_package=dep_name,
                                declared_specifier=specifier,
                                dependency_type=DependencyType.OPTIONAL_DEPENDENCIES,
                                source_version=meta.version
                            ))

            else:
                total_failed += 1
                failures.append({
                    "package": current_pkg,
                    "status": status_str,
                    "http_status": fetch_res.http_status_code,
                    "error": fetch_res.error_message
                })
                self.logger.warning(
                    f"Collection failed for '{current_pkg}': {fetch_res.status} ({fetch_res.error_message})"
                )

        end_time_iso = datetime.now(timezone.utc).isoformat()

        summary = CollectionSummary(
            start_time=start_time_iso,
            end_time=end_time_iso,
            seed_packages=seed_packages,
            max_packages_limit=self.max_packages,
            max_depth_limit=self.max_depth,
            total_attempted=total_attempted,
            total_successful=total_successful,
            total_cached=total_cached,
            total_failed=total_failed,
            total_edges_extracted=len(edges),
            status_counts=status_counts,
            failures=failures
        )

        # Generate cryptographic manifest
        self.generate_manifest(summary)

        self.logger.info(
            f"Collection complete: {len(records)} packages ingested ({total_cached} cached, {total_successful} fresh, "
            f"{total_failed} failed), {len(edges)} declared edges extracted."
        )

        return records, edges, summary
