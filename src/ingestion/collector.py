"""
Collection orchestrator for npm dependency metadata in SentinelGraph.
Enforces hard safety budgets (package records, application attempts, queue size,
downloaded bytes, elapsed wall-clock time), durable crash-consistent checkpoints,
configuration fingerprinting, and deterministic cryptographic manifests.
"""
import os
import json
import time
import uuid
import hashlib
from collections import deque
from pathlib import Path
from typing import List, Set, Dict, Any, Optional, Tuple
from dataclasses import dataclass, field, asdict
from datetime import datetime, timezone

from src.ingestion.npm_client import NpmRegistryClient, NpmFetchResult, NpmFetchStatus
from src.schemas.common import (
    PackageMetadataRecord,
    DependencyEdge,
    DependencyType,
    CollectionBudget,
    CollectionStopReason,
    CheckpointData,
)
from src.utils.logger import get_logger


@dataclass
class CollectionSummary:
    """Summary statistics for an npm collection execution."""
    start_time: str
    end_time: str
    seed_packages: List[str]
    max_packages_limit: int
    max_depth_limit: int
    stop_reason: str = CollectionStopReason.TARGET_REACHED.value
    config_fingerprint: str = ""
    snapshot_timestamp: str = ""
    total_attempted: int = 0
    total_application_attempts: int = 0
    total_successful: int = 0
    total_cached: int = 0
    total_failed: int = 0
    total_bytes_downloaded: int = 0
    total_edges_extracted: int = 0
    status_counts: Dict[str, int] = field(default_factory=dict)
    manifest_file: Optional[str] = None
    checkpoint_file: Optional[str] = None
    failures: List[Dict[str, Any]] = field(default_factory=list)

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


class NpmCollector:
    """
    Orchestrates controlled breadth-first collection of npm dependency manifests
    subject to strict hard budgets and durable checkpointing.
    """

    def __init__(
        self,
        client: Optional[NpmRegistryClient] = None,
        budget: Optional[CollectionBudget] = None,
        max_packages: Optional[int] = None,
        max_depth: int = 1,
        include_dev_deps: bool = False,
        include_peer_deps: bool = False,
        include_optional_deps: bool = False,
        checkpoint_path: Optional[str] = None,
    ):
        self.client = client or NpmRegistryClient()
        self.max_depth = max_depth
        self.include_dev_deps = include_dev_deps
        self.include_peer_deps = include_peer_deps
        self.include_optional_deps = include_optional_deps

        # Configure hard collection budgets
        if budget is not None:
            self.budget = budget
        else:
            pkg_limit = max_packages if max_packages is not None else 10
            self.budget = CollectionBudget(
                max_successful_packages=pkg_limit,
                max_total_attempts=max(pkg_limit * 3, 100),
                max_queue_size=50000,
                max_total_bytes=10 * 1024 * 1024 * 1024,
                max_single_response_bytes=self.client.max_single_response_bytes,
                max_elapsed_seconds=43200.0,
                checkpoint_interval=100
            )

        self.max_packages = self.budget.max_successful_packages

        if checkpoint_path:
            self.checkpoint_path = Path(checkpoint_path)
        else:
            self.checkpoint_path = self.client.raw_storage_dir / "checkpoint.json"

        self.logger = get_logger("sentinelgraph.ingestion")

    def _calculate_file_sha256(self, filepath: Path) -> str:
        """Calculates SHA-256 hash of a file for cryptographic integrity manifests."""
        h = hashlib.sha256()
        with open(filepath, "rb") as f:
            while chunk := f.read(65536):
                h.update(chunk)
        return h.hexdigest()

    def compute_config_fingerprint(self, seed_packages: List[str]) -> str:
        """Computes deterministic SHA-256 hash of collection parameters and budgets."""
        cfg_dict = {
            "seed_packages": sorted([s.strip() for s in seed_packages if s.strip()]),
            "max_depth": self.max_depth,
            "include_dev_deps": self.include_dev_deps,
            "include_peer_deps": self.include_peer_deps,
            "include_optional_deps": self.include_optional_deps,
            "budget": self.budget.to_dict(),
        }
        canonical_json = json.dumps(cfg_dict, sort_keys=True)
        return hashlib.sha256(canonical_json.encode("utf-8")).hexdigest()

    def save_checkpoint(self, checkpoint: CheckpointData) -> Path:
        """Atomically saves checkpoint to disk using a temporary file and rename."""
        self.checkpoint_path.parent.mkdir(parents=True, exist_ok=True)
        temp_path = self.checkpoint_path.with_suffix(f".tmp.{os.getpid()}")
        try:
            with open(temp_path, "w", encoding="utf-8") as f:
                json.dump(checkpoint.to_dict(), f, indent=2, sort_keys=True)
                f.flush()
                os.fsync(f.fileno())
            os.replace(temp_path, self.checkpoint_path)
            return self.checkpoint_path
        finally:
            if temp_path.exists():
                try:
                    temp_path.unlink()
                except OSError:
                    pass

    def load_checkpoint(self, expected_fingerprint: Optional[str] = None) -> Optional[CheckpointData]:
        """
        Loads and validates existing checkpoint.
        Ensures corrupted checkpoints fail clearly without destroying existing data.
        Validates configuration fingerprint compatibility.
        """
        if not self.checkpoint_path.exists():
            return None

        try:
            with open(self.checkpoint_path, "r", encoding="utf-8") as f:
                data = json.load(f)
            checkpoint = CheckpointData.from_dict(data)
        except Exception as e:
            raise ValueError(f"Corrupted or invalid checkpoint at '{self.checkpoint_path}': {e}")

        if expected_fingerprint and checkpoint.config_fingerprint != expected_fingerprint:
            raise ValueError(
                f"Checkpoint configuration fingerprint mismatch: checkpoint has "
                f"'{checkpoint.config_fingerprint}', expected '{expected_fingerprint}'."
            )

        return checkpoint

    def generate_manifest(self, summary: CollectionSummary) -> Path:
        """
        Generates deterministic data/raw/npm/manifest.json containing record counts
        and SHA-256 hashes in accordance with docs/data_preservation_policy.md.
        Files are sorted by filename for deterministic serialization across platforms.
        """
        raw_dir = self.client.raw_storage_dir
        manifest_path = raw_dir / "manifest.json"

        # Deterministic file sorting
        package_files = sorted(
            list(self.client.packages_dir.glob("*.json")),
            key=lambda p: p.name
        )
        file_hashes: Dict[str, str] = {}
        for pfile in package_files:
            file_hashes[pfile.name] = self._calculate_file_sha256(pfile)

        manifest_data = {
            "project": "SentinelGraph",
            "dataset": "npm_raw_manifests",
            "manifest_version": "1.0.0",
            "collector_version": "0.1.0",
            "generated_at": datetime.now(timezone.utc).isoformat(),
            "snapshot_timestamp": summary.snapshot_timestamp,
            "config_fingerprint": summary.config_fingerprint,
            "stop_reason": summary.stop_reason,
            "summary": summary.to_dict(),
            "total_files": len(package_files),
            "file_sha256_hashes": file_hashes
        }

        temp_manifest = manifest_path.with_suffix(f".tmp.{os.getpid()}")
        try:
            with open(temp_manifest, "w", encoding="utf-8") as f:
                json.dump(manifest_data, f, indent=2, sort_keys=True)
                f.flush()
                os.fsync(f.fileno())
            os.replace(temp_manifest, manifest_path)
        finally:
            if temp_manifest.exists():
                try:
                    temp_manifest.unlink()
                except OSError:
                    pass

        summary.manifest_file = str(manifest_path)
        self.logger.info(
            f"Generated raw data manifest with {len(file_hashes)} file hashes at {manifest_path}"
        )
        return manifest_path

    def collect(
        self,
        seed_packages: List[str],
        allow_cached: bool = True,
        resume: bool = False
    ) -> Tuple[List[PackageMetadataRecord], List[DependencyEdge], CollectionSummary]:
        """
        Executes controlled collection starting from seeds up to configured budgets.
        Safely halts when any hard budget is exhausted and records exact stop reason.
        Supports durable crash-consistent checkpoint resumption.
        """
        start_time_sec = time.time()
        start_time_iso = datetime.now(timezone.utc).isoformat()
        config_fingerprint = self.compute_config_fingerprint(seed_packages)

        queue: deque = deque()
        visited: Dict[str, str] = {}
        records: List[PackageMetadataRecord] = []
        edges: List[DependencyEdge] = []
        status_counts: Dict[str, int] = {}
        failures: List[Dict[str, Any]] = []

        total_attempted = 0
        total_application_attempts = 0
        total_successful = 0
        total_cached = 0
        total_failed = 0
        total_bytes_downloaded = 0

        run_id = uuid.uuid4().hex
        stop_reason: Optional[CollectionStopReason] = None

        # Checkpoint Resumption Handling
        if resume and self.checkpoint_path.exists():
            checkpoint = self.load_checkpoint(expected_fingerprint=config_fingerprint)
            if checkpoint:
                self.logger.info(
                    f"Resuming collection from durable checkpoint: run_id={checkpoint.run_id}, "
                    f"pending_queue={len(checkpoint.pending_queue)}, completed={checkpoint.completed_packages_count}"
                )
                run_id = checkpoint.run_id
                for item in checkpoint.pending_queue:
                    queue.append((item[0], item[1]))
                visited = dict(checkpoint.visited_packages)
                total_application_attempts = checkpoint.total_attempts_count
                total_bytes_downloaded = checkpoint.total_bytes_downloaded

                # Reconstruct records and edges for already visited packages from local cache
                for pkg_name, outcome in visited.items():
                    if outcome in (NpmFetchStatus.SUCCESS.value, NpmFetchStatus.ALREADY_INGESTED.value):
                        cached_res = self.client.load_cached_package(pkg_name)
                        if cached_res and cached_res.metadata:
                            records.append(cached_res.metadata)
                            total_cached += 1
                            # Re-extract edges
                            meta = cached_res.metadata
                            for dep_name, specifier in meta.direct_dependencies.items():
                                edges.append(DependencyEdge(
                                    source_package=meta.name,
                                    target_package=dep_name,
                                    declared_specifier=specifier,
                                    dependency_type=DependencyType.DEPENDENCIES,
                                    source_version=meta.version
                                ))
                    else:
                        total_failed += 1
        else:
            for seed in seed_packages:
                cleaned = seed.strip()
                if cleaned:
                    queue.append((cleaned, 0))

        self.logger.info(
            f"Starting collection: seeds={len(seed_packages)}, target={self.budget.max_successful_packages}, "
            f"max_attempts={self.budget.max_total_attempts}, max_depth={self.max_depth}, "
            f"fingerprint={config_fingerprint[:12]}..."
        )

        while queue:
            # 1. HARD BUDGET CHECKS (evaluated before each package)
            current_completed = total_successful + total_cached

            # Budget 1: Successful package records
            if current_completed >= self.budget.max_successful_packages:
                stop_reason = CollectionStopReason.TARGET_REACHED
                self.logger.info(
                    f"Collection halted: Target reached ({current_completed}/{self.budget.max_successful_packages})."
                )
                break

            # Budget 2: Total application-level fetch attempts
            if total_application_attempts >= self.budget.max_total_attempts:
                stop_reason = CollectionStopReason.MAX_ATTEMPTS_EXHAUSTED
                self.logger.warning(
                    f"Collection halted: Max application attempts exhausted "
                    f"({total_application_attempts}/{self.budget.max_total_attempts})."
                )
                break

            # Budget 3: Elapsed wall-clock collection time
            elapsed = time.time() - start_time_sec
            if elapsed >= self.budget.max_elapsed_seconds:
                stop_reason = CollectionStopReason.MAX_TIME_EXHAUSTED
                self.logger.warning(
                    f"Collection halted: Max elapsed time reached "
                    f"({elapsed:.1f}s >= {self.budget.max_elapsed_seconds}s)."
                )
                break

            # Budget 4: Downloaded bytes limit
            if total_bytes_downloaded >= self.budget.max_total_bytes:
                stop_reason = CollectionStopReason.MAX_BYTES_EXHAUSTED
                self.logger.warning(
                    f"Collection halted: Total downloaded bytes exceeded budget "
                    f"({total_bytes_downloaded} >= {self.budget.max_total_bytes})."
                )
                break

            current_pkg, current_depth = queue.popleft()

            # Duplicate / Cycle check
            if current_pkg in visited:
                continue

            total_attempted += 1

            # Fetch package (transparent cache check + network fetch with retries)
            fetch_res: NpmFetchResult = self.client.fetch_package(
                current_pkg,
                allow_cached=allow_cached
            )

            total_application_attempts += fetch_res.attempts_made
            total_bytes_downloaded += fetch_res.bytes_downloaded
            status_str = fetch_res.status.value
            status_counts[status_str] = status_counts.get(status_str, 0) + 1

            # Check if byte budget was exceeded by this download
            if total_bytes_downloaded >= self.budget.max_total_bytes:
                stop_reason = CollectionStopReason.MAX_BYTES_EXHAUSTED
                self.logger.warning(
                    f"Collection halted: Total downloaded bytes exceeded budget "
                    f"({total_bytes_downloaded} >= {self.budget.max_total_bytes})."
                )

            if fetch_res.status in (NpmFetchStatus.SUCCESS, NpmFetchStatus.ALREADY_INGESTED):
                if fetch_res.status == NpmFetchStatus.ALREADY_INGESTED:
                    total_cached += 1
                else:
                    total_successful += 1

                visited[current_pkg] = status_str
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

                        # Enqueue downstream dependency if depth permits and queue budget allows
                        if current_depth + 1 <= self.max_depth and dep_name not in visited:
                            # Budget 5: Queue size limit
                            if len(queue) >= self.budget.max_queue_size:
                                self.logger.warning(
                                    f"Pending queue size hit budget limit ({len(queue)} >= {self.budget.max_queue_size}). "
                                    f"Halting queue expansion."
                                )
                                stop_reason = CollectionStopReason.QUEUE_OVERFLOW
                                break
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

                    if stop_reason == CollectionStopReason.QUEUE_OVERFLOW:
                        break

            else:
                total_failed += 1
                visited[current_pkg] = status_str
                failures.append({
                    "package": current_pkg,
                    "status": status_str,
                    "http_status": fetch_res.http_status_code,
                    "error": fetch_res.error_message,
                    "attempts": fetch_res.attempts_made
                })
                self.logger.warning(
                    f"Collection failed for '{current_pkg}': {fetch_res.status} ({fetch_res.error_message})"
                )

            # Periodic Checkpoint Gate
            total_handled = total_successful + total_cached + total_failed
            if total_handled > 0 and total_handled % self.budget.checkpoint_interval == 0:
                ckpt = CheckpointData(
                    schema_version="1.0.0",
                    run_id=run_id,
                    config_fingerprint=config_fingerprint,
                    seed_packages=seed_packages,
                    max_depth=self.max_depth,
                    pending_queue=list(queue),
                    visited_packages=visited,
                    completed_packages_count=len(records),
                    total_attempts_count=total_application_attempts,
                    total_bytes_downloaded=total_bytes_downloaded,
                    total_edges_extracted=len(edges),
                    stop_reason=None
                )
                self.save_checkpoint(ckpt)
                self.logger.info(
                    f"Progress checkpoint: {total_handled}/{self.budget.max_successful_packages} packages handled "
                    f"({len(records)} successful, {total_failed} failed, {len(edges)} edges, "
                    f"{total_bytes_downloaded/(1024*1024):.2f} MB). Pending queue: {len(queue):,}."
                )

        # Determine Final Stop Reason
        if stop_reason is None:
            if total_bytes_downloaded >= self.budget.max_total_bytes:
                stop_reason = CollectionStopReason.MAX_BYTES_EXHAUSTED
            elif total_application_attempts >= self.budget.max_total_attempts:
                stop_reason = CollectionStopReason.MAX_ATTEMPTS_EXHAUSTED
            elif (total_successful + total_cached) >= self.budget.max_successful_packages:
                stop_reason = CollectionStopReason.TARGET_REACHED
            elif not queue:
                stop_reason = CollectionStopReason.QUEUE_EMPTY
            else:
                stop_reason = CollectionStopReason.TARGET_REACHED

        end_time_iso = datetime.now(timezone.utc).isoformat()

        # Save Final Checkpoint
        final_ckpt = CheckpointData(
            schema_version="1.0.0",
            run_id=run_id,
            config_fingerprint=config_fingerprint,
            seed_packages=seed_packages,
            max_depth=self.max_depth,
            pending_queue=list(queue),
            visited_packages=visited,
            completed_packages_count=len(records),
            total_attempts_count=total_application_attempts,
            total_bytes_downloaded=total_bytes_downloaded,
            total_edges_extracted=len(edges),
            stop_reason=stop_reason.value
        )
        self.save_checkpoint(final_ckpt)

        summary = CollectionSummary(
            start_time=start_time_iso,
            end_time=end_time_iso,
            seed_packages=seed_packages,
            max_packages_limit=self.budget.max_successful_packages,
            max_depth_limit=self.max_depth,
            stop_reason=stop_reason.value,
            config_fingerprint=config_fingerprint,
            snapshot_timestamp=start_time_iso,
            total_attempted=total_attempted,
            total_application_attempts=total_application_attempts,
            total_successful=total_successful,
            total_cached=total_cached,
            total_failed=total_failed,
            total_bytes_downloaded=total_bytes_downloaded,
            total_edges_extracted=len(edges),
            status_counts=status_counts,
            checkpoint_file=str(self.checkpoint_path),
            failures=failures
        )

        # Generate cryptographic manifest
        self.generate_manifest(summary)

        self.logger.info(
            f"Collection finished: reason={stop_reason.value}, completed={len(records)}, "
            f"cached={total_cached}, fresh={total_successful}, failed={total_failed}, "
            f"attempts={total_application_attempts}, bytes={total_bytes_downloaded}, edges={len(edges)}."
        )

        return records, edges, summary
