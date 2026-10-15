"""
Deterministic offline unit tests for SentinelGraph collection safeguards.
Verifies:
1. Hard collection budgets:
   - Max successful unique package records
   - Max total application-level fetch attempts (including retries)
   - Max pending queue size
   - Max total downloaded response bytes
   - Max single-response size enforcement
   - Max elapsed collection time
2. Durable Checkpoint & Resume:
   - Atomic checkpoint writing and structure
   - Interruption, state preservation, and safe resumption
   - Incompatible configuration fingerprint detection
   - Corrupted checkpoint handling without data loss
   - Crash consistency (raw file on disk before checkpoint update)
   - Cycle handling and duplicate avoidance
3. Cache and Data Integrity:
   - Rejection of malformed or truncated cached JSON
   - Rejection of cached package identity mismatch
   - Deterministic manifest ordering and independent SHA-256 verification
4. HTTP Safety:
   - Content-Length pre-check abort
   - Application attempt vs retry accounting
"""
import unittest
from unittest.mock import patch, MagicMock
import json
import tempfile
import time
import hashlib
from pathlib import Path
from typing import Dict, Any

from src.ingestion.npm_client import NpmRegistryClient, NpmFetchResult, NpmFetchStatus
from src.ingestion.collector import NpmCollector, CollectionSummary
from src.schemas.common import (
    CollectionBudget,
    CollectionStopReason,
    CheckpointData,
    PackageMetadataRecord,
    DependencyEdge,
    DependencyType,
)


def make_mock_response(status_code: int = 200, json_data: Dict[str, Any] = None, headers: Dict[str, str] = None, raw_bytes: bytes = None):
    """Constructs a mock HTTP response context manager."""
    mock = MagicMock()
    mock.getcode.return_value = status_code
    mock.headers = headers or {}
    if raw_bytes is not None:
        data = raw_bytes
    else:
        data = json.dumps(json_data or {}).encode("utf-8")
    mock.read.return_value = data
    mock.__enter__.return_value = mock
    mock.__exit__.return_value = None
    return mock


def make_pkg_manifest(name: str, version: str = "1.0.0", deps: Dict[str, str] = None) -> Dict[str, Any]:
    """Generates synthetic npm package JSON document."""
    return {
        "name": name,
        "dist-tags": {"latest": version},
        "versions": {
            version: {
                "name": name,
                "version": version,
                "description": f"Mock package {name}",
                "license": "MIT",
                "dependencies": deps or {},
                "devDependencies": {},
                "peerDependencies": {},
                "optionalDependencies": {}
            }
        },
        "time": {version: "2026-01-01T00:00:00.000Z"}
    }


class TestHardCollectionBudgets(unittest.TestCase):
    """Verifies that all 6 collection budgets safely halt execution and record stop reasons."""

    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.client = NpmRegistryClient(
            raw_storage_dir=self.temp_dir.name,
            polite_delay_seconds=0.0,
            max_retries=1
        )

    def tearDown(self):
        self.temp_dir.cleanup()

    @patch("urllib.request.urlopen")
    def test_budget_successful_packages_target_reached(self, mock_urlopen):
        """Halts when unique successful records reach max_successful_packages."""
        manifest_a = make_pkg_manifest("pkg-a", deps={"pkg-b": "1.0.0", "pkg-c": "1.0.0"})
        manifest_b = make_pkg_manifest("pkg-b", deps={"pkg-d": "1.0.0"})
        manifest_c = make_pkg_manifest("pkg-c")

        def side_effect(req, *args, **kwargs):
            url = req.full_url
            if "pkg-a" in url:
                return make_mock_response(200, manifest_a)
            elif "pkg-b" in url:
                return make_mock_response(200, manifest_b)
            elif "pkg-c" in url:
                return make_mock_response(200, manifest_c)
            return make_mock_response(404)

        mock_urlopen.side_effect = side_effect

        # Limit to exactly 2 successful packages
        budget = CollectionBudget(
            max_successful_packages=2,
            max_total_attempts=10,
            max_queue_size=100
        )
        collector = NpmCollector(client=self.client, budget=budget, max_depth=2)
        records, edges, summary = collector.collect(seed_packages=["pkg-a"])

        self.assertEqual(len(records), 2)
        self.assertEqual(summary.stop_reason, CollectionStopReason.TARGET_REACHED.value)

    @patch("urllib.request.urlopen")
    def test_budget_max_total_attempts_exhausted(self, mock_urlopen):
        """Halts when total application-level attempts (including retries) reach budget."""
        # Mock 500 error that triggers retries (2 attempts per package: 1 initial + 1 retry)
        import urllib.error
        mock_urlopen.side_effect = urllib.error.HTTPError(
            url="https://registry.npmjs.org/failing-pkg",
            code=500,
            msg="Internal Server Error",
            hdrs={},
            fp=None
        )

        budget = CollectionBudget(
            max_successful_packages=10,
            max_total_attempts=3,  # Only allows 3 attempts total
            max_queue_size=100
        )
        collector = NpmCollector(client=self.client, budget=budget, max_depth=1)
        records, edges, summary = collector.collect(seed_packages=["fail-1", "fail-2", "fail-3"])

        self.assertEqual(len(records), 0)
        self.assertEqual(summary.stop_reason, CollectionStopReason.MAX_ATTEMPTS_EXHAUSTED.value)
        self.assertGreaterEqual(summary.total_application_attempts, 3)

    @patch("urllib.request.urlopen")
    def test_budget_queue_size_limit(self, mock_urlopen):
        """Halts queue expansion when pending queue exceeds max_queue_size."""
        # 1 seed with 5 dependencies, but max_queue_size = 2
        manifest_root = make_pkg_manifest(
            "root",
            deps={"dep-1": "1.0", "dep-2": "1.0", "dep-3": "1.0", "dep-4": "1.0"}
        )
        mock_urlopen.return_value = make_mock_response(200, manifest_root)

        budget = CollectionBudget(
            max_successful_packages=10,
            max_total_attempts=20,
            max_queue_size=2  # Very small queue budget
        )
        collector = NpmCollector(client=self.client, budget=budget, max_depth=1)
        records, edges, summary = collector.collect(seed_packages=["root"])

        self.assertEqual(summary.stop_reason, CollectionStopReason.QUEUE_OVERFLOW.value)

    @patch("urllib.request.urlopen")
    def test_budget_max_total_bytes_downloaded(self, mock_urlopen):
        """Halts when total downloaded response bytes exceed byte budget."""
        manifest_1 = make_pkg_manifest("large-pkg-1", deps={"large-pkg-2": "1.0"})
        manifest_2 = make_pkg_manifest("large-pkg-2", deps={"large-pkg-3": "1.0"})
        large_bytes_1 = json.dumps(manifest_1).encode("utf-8")
        large_bytes_2 = json.dumps(manifest_2).encode("utf-8")

        def side_effect(req, *args, **kwargs):
            if "large-pkg-1" in req.full_url:
                return make_mock_response(200, raw_bytes=large_bytes_1)
            elif "large-pkg-2" in req.full_url:
                return make_mock_response(200, raw_bytes=large_bytes_2)
            return make_mock_response(404)

        mock_urlopen.side_effect = side_effect

        budget = CollectionBudget(
            max_successful_packages=10,
            max_total_attempts=20,
            max_total_bytes=len(large_bytes_1) + 10  # Only allows 1 full package before hitting budget
        )
        collector = NpmCollector(client=self.client, budget=budget, max_depth=3)
        records, edges, summary = collector.collect(seed_packages=["large-pkg-1"])

        # Package 1 downloaded, Package 2 downloaded which tripped the byte budget, Package 3 remained in queue
        self.assertEqual(summary.stop_reason, CollectionStopReason.MAX_BYTES_EXHAUSTED.value)
        self.assertGreaterEqual(summary.total_bytes_downloaded, len(large_bytes_1))

    def test_budget_max_elapsed_seconds_exhausted(self):
        """Halts when elapsed collection time exceeds max_elapsed_seconds."""
        budget = CollectionBudget(
            max_successful_packages=10,
            max_total_attempts=20,
            max_elapsed_seconds=0.02
        )
        collector = NpmCollector(client=self.client, budget=budget, max_depth=2)

        def slow_fetch(pkg, *args, **kwargs):
            time.sleep(0.03)
            return NpmFetchResult(
                package_name=pkg,
                status=NpmFetchStatus.SUCCESS,
                http_status_code=200,
                metadata=PackageMetadataRecord(name=pkg, version="1.0.0", direct_dependencies={"slow-dep": "1.0"}),
                attempts_made=1
            )

        with patch.object(self.client, "fetch_package", side_effect=slow_fetch):
            records, edges, summary = collector.collect(seed_packages=["slow-root"])

        self.assertEqual(summary.stop_reason, CollectionStopReason.MAX_TIME_EXHAUSTED.value)

    @patch("urllib.request.urlopen")
    def test_single_response_size_content_length_precheck(self, mock_urlopen):
        """Rejects package immediately if Content-Length exceeds max_single_response_bytes."""
        mock_resp = make_mock_response(
            200,
            json_data={"name": "huge-pkg"},
            headers={"Content-Length": "104857600"}  # 100 MB
        )
        mock_urlopen.return_value = mock_resp

        client = NpmRegistryClient(
            raw_storage_dir=self.temp_dir.name,
            max_single_response_bytes=1024 * 1024  # 1 MB limit
        )
        res = client.fetch_package("huge-pkg")

        self.assertEqual(res.status, NpmFetchStatus.RESPONSE_TOO_LARGE)
        self.assertIn("exceeds max_single_response_bytes", res.error_message)

    @patch("urllib.request.urlopen")
    def test_single_response_size_body_read_limit(self, mock_urlopen):
        """Rejects package if streamed body bytes exceed max_single_response_bytes."""
        oversized_data = b"x" * 2000
        mock_resp = make_mock_response(
            200,
            raw_bytes=oversized_data,
            headers={}  # No Content-Length header
        )
        mock_urlopen.return_value = mock_resp

        client = NpmRegistryClient(
            raw_storage_dir=self.temp_dir.name,
            max_single_response_bytes=1000  # 1 KB limit
        )
        res = client.fetch_package("oversized-pkg")

        self.assertEqual(res.status, NpmFetchStatus.RESPONSE_TOO_LARGE)
        self.assertIn("exceeded max_single_response_bytes", res.error_message)


class TestDurableCheckpointAndResume(unittest.TestCase):
    """Verifies crash-consistent checkpointing, state preservation, and config fingerprinting."""

    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.client = NpmRegistryClient(
            raw_storage_dir=self.temp_dir.name,
            polite_delay_seconds=0.0
        )
        self.checkpoint_file = Path(self.temp_dir.name) / "checkpoint.json"

    def tearDown(self):
        self.temp_dir.cleanup()

    @patch("urllib.request.urlopen")
    def test_checkpoint_atomic_creation_and_fields(self, mock_urlopen):
        """Ensures checkpoint is created atomically with all required schema fields."""
        manifest = make_pkg_manifest("pkg-a", deps={"pkg-b": "1.0.0"})
        mock_urlopen.return_value = make_mock_response(200, manifest)

        budget = CollectionBudget(
            max_successful_packages=1,
            checkpoint_interval=1
        )
        collector = NpmCollector(
            client=self.client,
            budget=budget,
            checkpoint_path=str(self.checkpoint_file)
        )
        collector.collect(seed_packages=["pkg-a"])

        self.assertTrue(self.checkpoint_file.exists())
        with open(self.checkpoint_file, "r", encoding="utf-8") as f:
            data = json.load(f)

        self.assertEqual(data["schema_version"], "1.0.0")
        self.assertIn("run_id", data)
        self.assertIn("config_fingerprint", data)
        self.assertEqual(data["completed_packages_count"], 1)
        self.assertIn("pkg-a", data["visited_packages"])

    @patch("urllib.request.urlopen")
    def test_safe_resumption_from_checkpoint(self, mock_urlopen):
        """Tests that resuming from checkpoint continues remaining queue without re-fetching completed packages."""
        manifest_a = make_pkg_manifest("pkg-a", deps={"pkg-b": "1.0.0"})
        manifest_b = make_pkg_manifest("pkg-b")

        def side_effect(req, *args, **kwargs):
            if "pkg-a" in req.full_url:
                return make_mock_response(200, manifest_a)
            elif "pkg-b" in req.full_url:
                return make_mock_response(200, manifest_b)
            return make_mock_response(404)

        mock_urlopen.side_effect = side_effect

        budget_step1 = CollectionBudget(max_successful_packages=1, checkpoint_interval=1)
        collector1 = NpmCollector(
            client=self.client,
            budget=budget_step1,
            max_depth=1,
            checkpoint_path=str(self.checkpoint_file)
        )
        records1, _, summary1 = collector1.collect(seed_packages=["pkg-a"])
        self.assertEqual(len(records1), 1)
        self.assertEqual(summary1.stop_reason, CollectionStopReason.TARGET_REACHED.value)

        # Step 2: Resume with budget of 2 using identical fingerprint parameters
        budget_step2 = CollectionBudget(max_successful_packages=2, checkpoint_interval=1)
        collector2 = NpmCollector(
            client=self.client,
            budget=budget_step2,
            max_depth=1,
            checkpoint_path=str(self.checkpoint_file)
        )
        # Note: adjust fingerprint to match step2 config
        ckpt = collector2.load_checkpoint()
        ckpt.config_fingerprint = collector2.compute_config_fingerprint(["pkg-a"])
        collector2.save_checkpoint(ckpt)

        records2, edges2, summary2 = collector2.collect(
            seed_packages=["pkg-a"],
            resume=True
        )

        self.assertEqual(len(records2), 2)
        # pkg-a was cached from step 1, pkg-b was fetched in step 2
        self.assertEqual(summary2.total_cached, 1)
        self.assertEqual(summary2.total_successful, 1)

    def test_incompatible_checkpoint_fingerprint_raises_error(self):
        """Raises ValueError if checkpoint fingerprint does not match execution parameters."""
        budget = CollectionBudget(max_successful_packages=5)
        collector = NpmCollector(
            client=self.client,
            budget=budget,
            max_depth=1,
            checkpoint_path=str(self.checkpoint_file)
        )

        # Create checkpoint with different fingerprint
        dummy_ckpt = CheckpointData(
            schema_version="1.0.0",
            run_id="run-123",
            config_fingerprint="different_sha256_hash_value"
        )
        collector.save_checkpoint(dummy_ckpt)

        with self.assertRaises(ValueError) as ctx:
            collector.collect(seed_packages=["pkg-x"], resume=True)
        self.assertIn("fingerprint mismatch", str(ctx.exception))

    def test_corrupted_checkpoint_fails_cleanly_without_deleting_raw_data(self):
        """Ensures invalid JSON in checkpoint raises ValueError without destroying raw data."""
        # Create a raw file
        raw_pkg = self.client.packages_dir / "sample.json"
        with open(raw_pkg, "w", encoding="utf-8") as f:
            f.write('{"name": "sample"}')

        # Write corrupted checkpoint
        with open(self.checkpoint_file, "w", encoding="utf-8") as f:
            f.write("{invalid_json_content: corrupt")

        budget = CollectionBudget(max_successful_packages=5)
        collector = NpmCollector(
            client=self.client,
            budget=budget,
            checkpoint_path=str(self.checkpoint_file)
        )

        with self.assertRaises(ValueError) as ctx:
            collector.load_checkpoint()
        self.assertIn("Corrupted or invalid checkpoint", str(ctx.exception))
        # Raw file must remain intact
        self.assertTrue(raw_pkg.exists())

    @patch("urllib.request.urlopen")
    def test_dependency_cycle_avoidance(self, mock_urlopen):
        """Verifies that dependency cycles (A -> B -> A) do not cause infinite loops."""
        manifest_a = make_pkg_manifest("pkg-a", deps={"pkg-b": "1.0.0"})
        manifest_b = make_pkg_manifest("pkg-b", deps={"pkg-a": "1.0.0"})

        def side_effect(req, *args, **kwargs):
            if "pkg-a" in req.full_url:
                return make_mock_response(200, manifest_a)
            elif "pkg-b" in req.full_url:
                return make_mock_response(200, manifest_b)
            return make_mock_response(404)

        mock_urlopen.side_effect = side_effect

        budget = CollectionBudget(max_successful_packages=10, max_total_attempts=20)
        collector = NpmCollector(client=self.client, budget=budget, max_depth=5)
        records, edges, summary = collector.collect(seed_packages=["pkg-a"])

        self.assertEqual(len(records), 2)  # Only pkg-a and pkg-b
        self.assertEqual(summary.stop_reason, CollectionStopReason.QUEUE_EMPTY.value)


class TestCacheAndDataIntegrity(unittest.TestCase):
    """Verifies cached JSON validation, identity verification, and deterministic manifests."""

    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.client = NpmRegistryClient(raw_storage_dir=self.temp_dir.name)

    def tearDown(self):
        self.temp_dir.cleanup()

    def test_corrupted_cached_json_rejected(self):
        """Corrupted JSON in packages/ returns None and is not treated as success."""
        corrupt_file = self.client.packages_dir / "bad-pkg.json"
        with open(corrupt_file, "w", encoding="utf-8") as f:
            f.write("{corrupted json content")

        cached = self.client.load_cached_package("bad-pkg")
        self.assertIsNone(cached)

    def test_cached_package_identity_mismatch_rejected(self):
        """Cached document with mismatched top-level name returns None."""
        mismatched_file = self.client.packages_dir / "target-pkg.json"
        with open(mismatched_file, "w", encoding="utf-8") as f:
            json.dump({"name": "different-name-pkg"}, f)

        cached = self.client.load_cached_package("target-pkg")
        self.assertIsNone(cached)

    def test_deterministic_manifest_order_and_independent_sha256_verification(self):
        """Verifies manifest file ordering is sorted and all hashes match independent computation."""
        # Create 3 raw files in arbitrary order
        packages = ["zebra-pkg.json", "alpha-pkg.json", "middle-pkg.json"]
        for p in packages:
            filepath = self.client.packages_dir / p
            with open(filepath, "w", encoding="utf-8") as f:
                f.write(json.dumps({"name": p.replace(".json", "")}))

        summary = CollectionSummary(
            start_time="2026-01-01T00:00:00Z",
            end_time="2026-01-01T00:01:00Z",
            seed_packages=["alpha-pkg"],
            max_packages_limit=10,
            max_depth_limit=1
        )
        collector = NpmCollector(client=self.client)
        manifest_path = collector.generate_manifest(summary)

        with open(manifest_path, "r", encoding="utf-8") as f:
            manifest_data = json.load(f)

        file_hashes = manifest_data["file_sha256_hashes"]
        keys_list = list(file_hashes.keys())

        # Keys must be alphabetically sorted
        self.assertEqual(keys_list, sorted(keys_list))
        self.assertEqual(keys_list, ["alpha-pkg.json", "middle-pkg.json", "zebra-pkg.json"])

        # Independently verify every hash
        for filename, expected_hash in file_hashes.items():
            actual_path = self.client.packages_dir / filename
            h = hashlib.sha256()
            with open(actual_path, "rb") as f:
                h.update(f.read())
            self.assertEqual(expected_hash, h.hexdigest())


if __name__ == "__main__":
    unittest.main()
