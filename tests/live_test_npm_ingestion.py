"""
Phase 2 Bounded Live Verification Script for SentinelGraph.
Fetches exactly 3 seed packages ('express', 'lodash', 'react') at depth 0,
with max_retries=0 (guaranteeing at most 3 HTTP requests total).
Verifies atomic raw JSON persistence, collection log provenance, and manifest SHA-256 integrity.
"""
import sys
import os
import json
import hashlib
from pathlib import Path

# Add project root to sys.path
sys.path.insert(0, r"E:\SentinelGraph")

from src.ingestion.npm_client import NpmRegistryClient, NpmFetchResult, NpmFetchStatus
from src.ingestion.collector import NpmCollector, CollectionSummary
from src.utils.logger import setup_logger

def calculate_sha256(filepath: Path) -> str:
    h = hashlib.sha256()
    with open(filepath, "rb") as f:
        while chunk := f.read(65536):
            h.update(chunk)
    return h.hexdigest()

def main():
    target_dir = Path(r"E:\SentinelGraph\data\raw\npm")
    print(f"Target raw storage directory: {target_dir}")
    print(f"Pre-existing files in target: {list(target_dir.glob('*')) if target_dir.exists() else 'Directory does not exist yet'}")

    # Configure client with max_retries=0 to strictly guarantee <= 3 HTTP requests total
    client = NpmRegistryClient(
        raw_storage_dir=str(target_dir),
        polite_delay_seconds=0.2,
        max_retries=0,
        timeout_seconds=15.0
    )

    collector = NpmCollector(
        client=client,
        max_packages=3,
        max_depth=0,
        include_dev_deps=False,
        include_peer_deps=False,
        include_optional_deps=False
    )

    seeds = ["express", "lodash", "react"]
    print(f"Executing bounded live collection for seeds: {seeds} (max_depth=0, max_retries=0)...")

    records, edges, summary = collector.collect(seed_packages=seeds, allow_cached=False)

    print("\n" + "="*60)
    print("LIVE VERIFICATION EXECUTION RESULTS")
    print("="*60)
    print(f"Total Attempted: {summary.total_attempted}")
    print(f"Total Successful: {summary.total_successful}")
    print(f"Total Cached: {summary.total_cached}")
    print(f"Total Failed: {summary.total_failed}")
    print(f"Total Edges Extracted: {summary.total_edges_extracted}")
    print(f"Status Breakdown: {summary.status_counts}")

    print("\n--- Package Details ---")
    for r in records:
        print(f"  * {r.name} @ {r.version}: {len(r.direct_dependencies)} direct dependencies declared (License: {r.license})")

    print("\n--- Manifest & File Integrity Audit ---")
    manifest_path = Path(summary.manifest_file) if summary.manifest_file else None
    if not manifest_path or not manifest_path.exists():
        print("ERROR: Manifest file was not created!")
        sys.exit(1)

    print(f"Manifest created at: {manifest_path}")
    with open(manifest_path, "r", encoding="utf-8") as f:
        manifest_data = json.load(f)

    manifest_hashes = manifest_data.get("file_sha256_hashes", {})
    print(f"Files recorded in manifest: {len(manifest_hashes)}")

    mismatches = []
    packages_dir = target_dir / "packages"
    for fname, expected_hash in manifest_hashes.items():
        actual_file = packages_dir / fname
        if not actual_file.exists():
            mismatches.append(f"MISSING: {fname}")
            continue
        actual_hash = calculate_sha256(actual_file)
        if actual_hash == expected_hash:
            print(f"  [OK] {fname}: SHA-256 {actual_hash[:16]}... matched manifest")
        else:
            mismatches.append(f"HASH MISMATCH for {fname}: expected {expected_hash}, got {actual_hash}")

    if mismatches:
        print(f"\nCRITICAL: Found {len(mismatches)} hash verification errors:")
        for m in mismatches:
            print(f"  - {m}")
        sys.exit(1)
    else:
        print("\nSUCCESS: All files match independent SHA-256 verification with zero discrepancies.")

    # Check provenance log
    log_file = target_dir / "collection_log.jsonl"
    if log_file.exists():
        with open(log_file, "r", encoding="utf-8") as f:
            lines = [json.loads(l) for l in f if l.strip()]
        print(f"\nProvenance log records verified: {len(lines)} entries in {log_file}")
        for entry in lines:
            print(f"  - {entry['package_name']}: HTTP {entry.get('http_status_code')} ({entry['status']}) - {entry.get('duration_seconds', 0):.2f}s")
    else:
        print("WARNING: Collection log file not found!")

if __name__ == "__main__":
    main()
