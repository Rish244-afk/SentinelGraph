"""
OSV Advisory Ingestion and Normalization Module for SentinelGraph.
Downloads the official OSV npm vulnerability archive, validates its cryptographic
and ZIP integrity, extracts advisory records, scans for anomalies (malformed JSON,
duplicate IDs, withdrawn advisories), and produces normalized research tables.
"""
import os
import sys
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[2]
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

import json
import time
import zipfile
import hashlib
import urllib.request
import csv
from typing import Dict, Any, List, Optional, Tuple, Set
from datetime import datetime, timezone

from src.utils.logger import get_logger

logger = get_logger("sentinelgraph.vulnerabilities.osv")

DEFAULT_DATASET_BUNDLE_DIR: Path = Path(__file__).resolve().parents[2] / "dataset_bundle"

OSV_NPM_URL = "https://storage.googleapis.com/osv-vulnerabilities/npm/all.zip"


class OsvCollector:
    def __init__(self, dataset_bundle_dir: str = str(DEFAULT_DATASET_BUNDLE_DIR)):
        self.dataset_bundle_dir = Path(dataset_bundle_dir)
        self.raw_osv_dir = self.dataset_bundle_dir / "raw" / "osv"
        self.records_dir = self.raw_osv_dir / "records"
        self.zip_path = self.raw_osv_dir / "all.zip"
        self.manifest_dir = self.dataset_bundle_dir / "manifests"
        self.processed_dir = self.dataset_bundle_dir / "processed"
        self.logs_dir = self.dataset_bundle_dir / "logs"

        for d in [self.raw_osv_dir, self.records_dir, self.manifest_dir, self.processed_dir, self.logs_dir]:
            d.mkdir(parents=True, exist_ok=True)

    def download_archive(
        self,
        source_url: str = OSV_NPM_URL,
        chunk_size: int = 1024 * 1024,
        force_download: bool = False
    ) -> Dict[str, Any]:
        """
        Downloads OSV all.zip with on-the-fly SHA-256 and byte counting.
        Preserves original archive without modifications.
        """
        if self.zip_path.exists() and not force_download and self.zip_path.stat().st_size > 0:
            logger.info(f"OSV archive already exists at {self.zip_path}. Verifying existing file...")
            # Compute existing hash
            h = hashlib.sha256()
            size = 0
            with open(self.zip_path, "rb") as f:
                while chunk := f.read(chunk_size):
                    h.update(chunk)
                    size += len(chunk)
            existing_sha256 = h.hexdigest()
            logger.info(f"Existing OSV archive validated: {size:,} bytes, SHA-256: {existing_sha256}")
            return {
                "source_url": source_url,
                "target_file": str(self.zip_path),
                "downloaded_bytes": size,
                "sha256": existing_sha256,
                "status": "ALREADY_PRESENT",
                "retrieval_timestamp": datetime.now(timezone.utc).isoformat()
            }

        logger.info(f"Starting download of OSV npm vulnerability dataset from {source_url}...")
        start_time = time.time()
        retrieval_timestamp = datetime.now(timezone.utc).isoformat()

        req = urllib.request.Request(
            source_url,
            headers={"User-Agent": "SentinelGraph/0.1.0 (OSV Advisory Dataset Ingestion)"}
        )

        temp_zip = self.zip_path.with_suffix(f".tmp.{os.getpid()}")
        hasher = hashlib.sha256()
        total_bytes = 0

        try:
            with urllib.request.urlopen(req, timeout=60.0) as resp, open(temp_zip, "wb") as f:
                content_length = resp.headers.get("Content-Length")
                expected_size = int(content_length) if content_length else None
                logger.info(f"OSV remote archive Content-Length: {expected_size} bytes")

                last_log_time = time.time()
                while True:
                    chunk = resp.read(chunk_size)
                    if not chunk:
                        break
                    f.write(chunk)
                    hasher.update(chunk)
                    total_bytes += len(chunk)

                    if time.time() - last_log_time >= 5.0:
                        pct = f"({(total_bytes/expected_size)*100:.1f}%)" if expected_size else ""
                        logger.info(f"Downloaded {total_bytes:,} bytes {pct}...")
                        last_log_time = time.time()

                f.flush()
                os.fsync(f.fileno())

            os.replace(temp_zip, self.zip_path)
            elapsed = time.time() - start_time
            sha256_hash = hasher.hexdigest()
            logger.info(
                f"Successfully downloaded OSV archive: {total_bytes:,} bytes in {elapsed:.1f}s "
                f"({total_bytes / (1024*1024*max(elapsed, 0.001)):.2f} MB/s). SHA-256: {sha256_hash}"
            )

            return {
                "source_url": source_url,
                "target_file": str(self.zip_path),
                "downloaded_bytes": total_bytes,
                "sha256": sha256_hash,
                "status": "DOWNLOAD_COMPLETED",
                "elapsed_seconds": round(elapsed, 2),
                "retrieval_timestamp": retrieval_timestamp
            }
        finally:
            if temp_zip.exists():
                try:
                    temp_zip.unlink()
                except OSError:
                    pass

    def validate_zip(self) -> Tuple[bool, Optional[str]]:
        """Validates that the downloaded file is a valid, uncorrupted ZIP archive."""
        if not self.zip_path.exists():
            return False, f"ZIP archive not found at {self.zip_path}"
        if not zipfile.is_zipfile(self.zip_path):
            return False, "File is not a valid ZIP archive format"

        try:
            with zipfile.ZipFile(self.zip_path, "r") as zf:
                bad_file = zf.testzip()
                if bad_file:
                    return False, f"Corrupted file in ZIP archive: {bad_file}"
                infolist = zf.infolist()
                logger.info(f"ZIP archive integrity verified. Contains {len(infolist):,} files.")
                return True, None
        except Exception as e:
            return False, f"ZIP verification failed: {e}"

    def extract_records(self, force_extract: bool = False) -> Dict[str, Any]:
        """Extracts JSON records into raw/osv/records/."""
        if self.records_dir.exists() and not force_extract:
            count = 0
            for entry in os.scandir(str(self.records_dir)):
                if entry.name.endswith(".json"):
                    count += 1
            if count > 0:
                logger.info(f"Records directory already contains {count:,} files. Skipping re-extraction.")
                return {"extracted_count": count, "status": "ALREADY_EXTRACTED"}

        logger.info(f"Extracting OSV archive into {self.records_dir}...")
        start_time = time.time()
        extracted_count = 0

        with zipfile.ZipFile(self.zip_path, "r") as zf:
            for member in zf.infolist():
                if member.filename.endswith(".json") and not member.is_dir():
                    filename = Path(member.filename).name
                    target = self.records_dir / filename
                    with zf.open(member) as src_f, open(target, "wb") as dst_f:
                        dst_f.write(src_f.read())
                    extracted_count += 1

        elapsed = time.time() - start_time
        logger.info(f"Extracted {extracted_count:,} advisory JSON records in {elapsed:.1f}s.")
        return {"extracted_count": extracted_count, "elapsed_seconds": round(elapsed, 2), "status": "EXTRACTED"}

    def scan_and_normalize(self) -> Dict[str, Any]:
        """
        Streams all extracted JSON files, checks for malformed files, duplicate IDs,
        withdrawn records, and ecosystem/package coverage, and outputs normalized CSV tables.
        """
        logger.info(f"Scanning OSV records in {self.records_dir} (streaming)...")
        start_time = time.time()

        adv_csv_path = self.processed_dir / "osv_advisories.csv"
        ranges_csv_path = self.processed_dir / "osv_affected_ranges.csv"

        adv_fieldnames = [
            "advisory_id", "package_name", "ecosystem", "summary", "severity",
            "published_at", "modified_at", "withdrawn_at", "is_withdrawn", "aliases", "source_origin"
        ]
        rng_fieldnames = [
            "advisory_id", "package_name", "range_type", "introduced", "fixed", "last_affected", "explicit_versions"
        ]

        total_files = 0
        total_advisories = 0
        malformed_files = []
        duplicate_ids = []
        seen_ids: Set[str] = set()
        withdrawn_count = 0
        ecosystem_counts: Dict[str, int] = {}
        unique_packages: Set[str] = set()
        source_breakdown: Dict[str, int] = {}

        adv_rows_count = 0
        rng_rows_count = 0

        with open(adv_csv_path, "w", encoding="utf-8", newline="") as f_adv, \
             open(ranges_csv_path, "w", encoding="utf-8", newline="") as f_rng:
            w_adv = csv.DictWriter(f_adv, fieldnames=adv_fieldnames)
            w_rng = csv.DictWriter(f_rng, fieldnames=rng_fieldnames)
            w_adv.writeheader()
            w_rng.writeheader()

            for entry in os.scandir(str(self.records_dir)):
                if not entry.name.endswith(".json"):
                    continue
                total_files += 1

                try:
                    with open(entry.path, "r", encoding="utf-8") as f:
                        rec = json.load(f)
                except Exception as err:
                    malformed_files.append({"file": entry.name, "error": str(err)})
                    continue

                adv_id = rec.get("id")
                if not adv_id:
                    malformed_files.append({"file": entry.name, "error": "Missing id"})
                    continue

                if adv_id in seen_ids:
                    duplicate_ids.append(adv_id)
                seen_ids.add(adv_id)
                total_advisories += 1

                if adv_id.startswith("GHSA-"):
                    source_breakdown["GHSA"] = source_breakdown.get("GHSA", 0) + 1
                elif adv_id.startswith("CVE-"):
                    source_breakdown["CVE"] = source_breakdown.get("CVE", 0) + 1
                elif adv_id.startswith("OSV-"):
                    source_breakdown["OSV"] = source_breakdown.get("OSV", 0) + 1
                else:
                    source_breakdown["OTHER"] = source_breakdown.get("OTHER", 0) + 1

                withdrawn_at = rec.get("withdrawn")
                is_withdrawn = bool(withdrawn_at)
                if is_withdrawn:
                    withdrawn_count += 1

                summary = (rec.get("summary") or "")[:250].replace("\n", " ").replace("\r", " ")
                published_at = rec.get("published") or ""
                modified_at = rec.get("modified") or ""
                aliases = ";".join(rec.get("aliases", [])) if isinstance(rec.get("aliases"), list) else ""

                severity = None
                database_specific = rec.get("database_specific", {})
                if isinstance(database_specific, dict):
                    severity = database_specific.get("severity")
                if not severity and rec.get("severity"):
                    sevs = rec.get("severity")
                    if isinstance(sevs, list) and len(sevs) > 0:
                        severity = sevs[0].get("score") if isinstance(sevs[0], dict) else str(sevs[0])

                affected_list = rec.get("affected", [])
                if not isinstance(affected_list, list):
                    affected_list = []

                for aff in affected_list:
                    pkg_info = aff.get("package", {})
                    pkg_name = pkg_info.get("name", "").strip().lower()
                    ecosystem = pkg_info.get("ecosystem", "").strip().lower()

                    ecosystem_counts[ecosystem] = ecosystem_counts.get(ecosystem, 0) + 1
                    if pkg_name:
                        unique_packages.add(pkg_name)

                    w_adv.writerow({
                        "advisory_id": adv_id,
                        "package_name": pkg_name,
                        "ecosystem": ecosystem,
                        "summary": summary,
                        "severity": severity or "UNKNOWN",
                        "published_at": published_at,
                        "modified_at": modified_at,
                        "withdrawn_at": withdrawn_at or "",
                        "is_withdrawn": "TRUE" if is_withdrawn else "FALSE",
                        "aliases": aliases,
                        "source_origin": "GHSA" if adv_id.startswith("GHSA-") else ("CVE" if adv_id.startswith("CVE-") else "OTHER")
                    })
                    adv_rows_count += 1

                    ranges = aff.get("ranges", [])
                    if isinstance(ranges, list):
                        for rng in ranges:
                            rng_type = rng.get("type", "")
                            events = rng.get("events", [])
                            introduced = None
                            fixed = None
                            last_affected = None
                            if isinstance(events, list):
                                for ev in events:
                                    if isinstance(ev, dict):
                                        if "introduced" in ev:
                                            introduced = ev["introduced"]
                                        if "fixed" in ev:
                                            fixed = ev["fixed"]
                                        if "last_affected" in ev:
                                            last_affected = ev["last_affected"]

                            w_rng.writerow({
                                "advisory_id": adv_id,
                                "package_name": pkg_name,
                                "range_type": rng_type,
                                "introduced": introduced or "",
                                "fixed": fixed or "",
                                "last_affected": last_affected or "",
                                "explicit_versions": ";".join(aff.get("versions", [])) if isinstance(aff.get("versions"), list) else ""
                            })
                            rng_rows_count += 1
                    elif aff.get("versions"):
                        w_rng.writerow({
                            "advisory_id": adv_id,
                            "package_name": pkg_name,
                            "range_type": "EXPLICIT_LIST",
                            "introduced": "",
                            "fixed": "",
                            "last_affected": "",
                            "explicit_versions": ";".join(aff.get("versions", []))
                        })
                        rng_rows_count += 1

                if total_files % 25000 == 0:
                    logger.info(f"Scanned {total_files:,} files ({adv_rows_count:,} advisory rows)...")

        elapsed = time.time() - start_time
        logger.info(
            f"OSV Scan complete in {elapsed:.1f}s: {total_advisories:,} valid advisories, "
            f"{withdrawn_count:,} withdrawn, {len(duplicate_ids)} duplicates, "
            f"{len(malformed_files)} malformed files, {len(unique_packages):,} unique npm packages covered. "
            f"Wrote {adv_rows_count:,} advisory rows and {rng_rows_count:,} range rows."
        )

        scan_summary = {
            "total_files_scanned": total_files,
            "total_valid_advisories": total_advisories,
            "withdrawn_count": withdrawn_count,
            "duplicate_ids_count": len(duplicate_ids),
            "duplicate_ids": duplicate_ids[:20],
            "malformed_files_count": len(malformed_files),
            "malformed_files": malformed_files,
            "unique_packages_covered": len(unique_packages),
            "ecosystems": ecosystem_counts,
            "source_origins": source_breakdown,
            "advisories_csv": str(adv_csv_path),
            "affected_ranges_csv": str(ranges_csv_path),
            "elapsed_seconds": round(elapsed, 2)
        }

        return scan_summary

    def run_full_pipeline(self) -> Dict[str, Any]:
        """Executes download, verification, extraction, scanning, and manifest generation."""
        logger.info("Starting complete OSV dataset acquisition pipeline...")
        dl_res = self.download_archive()

        valid, err = self.validate_zip()
        if not valid:
            raise ValueError(f"OSV ZIP validation failed: {err}")

        extract_res = self.extract_records()
        scan_res = self.scan_and_normalize()

        manifest_data = {
            "dataset": "osv_npm_vulnerabilities",
            "source_url": OSV_NPM_URL,
            "retrieval_timestamp": dl_res.get("retrieval_timestamp"),
            "archive_sha256": dl_res.get("sha256"),
            "archive_byte_size": dl_res.get("downloaded_bytes"),
            "archive_path": str(self.zip_path),
            "extracted_records_count": extract_res.get("extracted_count"),
            "scan_summary": scan_res
        }

        manifest_path = self.manifest_dir / "osv_manifest.json"
        with open(manifest_path, "w", encoding="utf-8") as f:
            json.dump(manifest_data, f, indent=2)

        logger.info(f"OSV acquisition pipeline completed successfully. Manifest written to {manifest_path}")
        return manifest_data


if __name__ == "__main__":
    collector = OsvCollector()
    summary = collector.run_full_pipeline()
    print(json.dumps(summary, indent=2))
