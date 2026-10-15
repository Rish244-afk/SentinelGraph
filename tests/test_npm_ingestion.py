"""
Deterministic offline unit tests for SentinelGraph npm Registry ingestion.
Tests HTTP 200 success, 404 Not Found, 429 Rate Limiting, 503 Server Errors,
timeouts, malformed JSON, missing fields, scoped packages, resumption, and depth limits.
Zero external network calls; 100% mocked and deterministic.
"""
import unittest
from unittest.mock import patch, MagicMock
import json
import tempfile
import io
import urllib.error
from pathlib import Path
from typing import Dict, Any

import sys
project_root = Path(__file__).resolve().parent.parent
if str(project_root) not in sys.path:
    sys.path.insert(0, str(project_root))

from src.ingestion.npm_client import NpmRegistryClient, NpmFetchResult, NpmFetchStatus
from src.ingestion.collector import NpmCollector, CollectionSummary
from src.schemas.common import PackageMetadataRecord, DependencyType


def create_mock_response(status_code: int = 200, json_data: Dict[str, Any] = None, headers: Dict[str, str] = None, raw_bytes: bytes = None):
    """Helper to construct a mock urllib.request response context manager."""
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


SAMPLE_EXPRESS_MANIFEST = {
    "name": "express",
    "description": "Fast, unopinionated, minimalist web framework",
    "dist-tags": {"latest": "4.18.2"},
    "versions": {
        "4.18.2": {
            "name": "express",
            "version": "4.18.2",
            "description": "Fast, unopinionated, minimalist web framework",
            "license": "MIT",
            "repository": {"type": "git", "url": "git+https://github.com/expressjs/express.git"},
            "dependencies": {
                "accepts": "~1.3.8",
                "depd": "2.0.0",
                "send": "0.18.0"
            },
            "devDependencies": {
                "mocha": "^10.0.0"
            },
            "peerDependencies": {},
            "optionalDependencies": {}
        }
    },
    "time": {
        "4.18.2": "2022-10-08T00:00:00.000Z"
    }
}


class TestNpmRegistryClient(unittest.TestCase):
    """Offline unit tests for NpmRegistryClient."""

    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.client = NpmRegistryClient(
            raw_storage_dir=self.temp_dir.name,
            polite_delay_seconds=0.0,  # Zero delay for instant test execution
            max_retries=2,
            retry_backoff_factor=1.1,
            timeout_seconds=2.0
        )

    def tearDown(self):
        self.temp_dir.cleanup()

    @patch("urllib.request.urlopen")
    def test_fetch_success_parses_metadata_and_dependencies(self, mock_urlopen):
        mock_urlopen.return_value = create_mock_response(200, SAMPLE_EXPRESS_MANIFEST)

        result = self.client.fetch_package("express")

        self.assertEqual(result.status, NpmFetchStatus.SUCCESS)
        self.assertEqual(result.http_status_code, 200)
        self.assertIsNotNone(result.metadata)
        self.assertEqual(result.metadata.name, "express")
        self.assertEqual(result.metadata.version, "4.18.2")
        self.assertEqual(result.metadata.license, "MIT")
        self.assertEqual(result.metadata.published_at, "2022-10-08T00:00:00.000Z")
        self.assertIn("accepts", result.metadata.direct_dependencies)
        self.assertIn("mocha", result.metadata.dev_dependencies)

        # Check raw JSON file written
        raw_file = Path(result.raw_file_path)
        self.assertTrue(raw_file.exists())
        with open(raw_file, "r", encoding="utf-8") as f:
            saved_json = json.load(f)
            self.assertEqual(saved_json["name"], "express")

        # Check provenance log
        self.assertTrue(self.client.collection_log_file.exists())

    @patch("urllib.request.urlopen")
    def test_fetch_http_404_not_found_does_not_retry_or_fabricate_metadata(self, mock_urlopen):
        err = urllib.error.HTTPError(
            url="https://registry.npmjs.org/nonexistent-package-xyz",
            code=404,
            msg="Not Found",
            hdrs={},
            fp=io.BytesIO(b'{"error": "Not found"}')
        )
        mock_urlopen.side_effect = err

        result = self.client.fetch_package("nonexistent-package-xyz")

        self.assertEqual(result.status, NpmFetchStatus.NOT_FOUND)
        self.assertEqual(result.http_status_code, 404)
        self.assertIsNone(result.metadata, "Metadata must NOT be fabricated for 404")
        self.assertEqual(result.retry_count, 0, "404 must not be retried")
        self.assertEqual(mock_urlopen.call_count, 1)

    @patch("urllib.request.urlopen")
    def test_fetch_http_429_rate_limit_with_retry_after(self, mock_urlopen):
        # First call 429 with Retry-After: 0.01, second call 200 OK
        err_429 = urllib.error.HTTPError(
            url="https://registry.npmjs.org/rate-limited-pkg",
            code=429,
            msg="Too Many Requests",
            hdrs={"Retry-After": "0.01"},
            fp=io.BytesIO(b'{"error": "Too Many Requests"}')
        )
        success_resp = create_mock_response(200, SAMPLE_EXPRESS_MANIFEST)
        mock_urlopen.side_effect = [err_429, success_resp]

        result = self.client.fetch_package("rate-limited-pkg")

        self.assertEqual(result.status, NpmFetchStatus.SUCCESS)
        self.assertEqual(result.retry_count, 1)
        self.assertEqual(mock_urlopen.call_count, 2)

    @patch("urllib.request.urlopen")
    def test_fetch_server_error_503_retries_and_fails(self, mock_urlopen):
        err_503 = urllib.error.HTTPError(
            url="https://registry.npmjs.org/flaky-server-pkg",
            code=503,
            msg="Service Unavailable",
            hdrs={},
            fp=io.BytesIO(b'{"error": "Service Unavailable"}')
        )
        mock_urlopen.side_effect = err_503

        result = self.client.fetch_package("flaky-server-pkg")

        self.assertEqual(result.status, NpmFetchStatus.SERVER_ERROR)
        self.assertEqual(result.http_status_code, 503)
        self.assertEqual(result.retry_count, 2)  # max_retries = 2
        self.assertEqual(mock_urlopen.call_count, 3)
        self.assertIsNone(result.metadata)

    @patch("urllib.request.urlopen")
    def test_fetch_timeout_handling(self, mock_urlopen):
        mock_urlopen.side_effect = TimeoutError("Connection timed out")

        result = self.client.fetch_package("slow-pkg")

        self.assertEqual(result.status, NpmFetchStatus.TIMEOUT)
        self.assertIsNone(result.metadata)
        self.assertEqual(result.retry_count, 2)

    @patch("urllib.request.urlopen")
    def test_fetch_malformed_json_returns_error_status(self, mock_urlopen):
        mock_urlopen.return_value = create_mock_response(
            status_code=200,
            raw_bytes=b"<html><head><title>Corrupted</title></head><body>Invalid JSON</body></html>"
        )

        result = self.client.fetch_package("corrupted-pkg")

        self.assertEqual(result.status, NpmFetchStatus.MALFORMED_JSON)
        self.assertIsNone(result.metadata)
        self.assertEqual(result.retry_count, 0, "Malformed JSON must not be retried")

    @patch("urllib.request.urlopen")
    def test_fetch_missing_optional_fields_defaults_gracefully(self, mock_urlopen):
        minimal_manifest = {
            "name": "bare-minimum",
            "version": "1.0.0"
        }
        mock_urlopen.return_value = create_mock_response(200, minimal_manifest)

        result = self.client.fetch_package("bare-minimum")

        self.assertEqual(result.status, NpmFetchStatus.SUCCESS)
        self.assertEqual(result.metadata.name, "bare-minimum")
        self.assertEqual(result.metadata.version, "1.0.0")
        self.assertIsNone(result.metadata.description)
        self.assertIsNone(result.metadata.license)
        self.assertEqual(result.metadata.direct_dependencies, {})

    @patch("urllib.request.urlopen")
    def test_scoped_package_sanitization(self, mock_urlopen):
        scoped_manifest = {
            "name": "@angular/core",
            "dist-tags": {"latest": "16.0.0"},
            "versions": {"16.0.0": {"name": "@angular/core", "version": "16.0.0", "dependencies": {"tslib": "^2.3.0"}}}
        }
        mock_urlopen.return_value = create_mock_response(200, scoped_manifest)

        result = self.client.fetch_package("@angular/core")

        self.assertEqual(result.status, NpmFetchStatus.SUCCESS)
        self.assertIn("@angular__core.json", result.raw_file_path)
        self.assertTrue(Path(result.raw_file_path).exists())

    @patch("urllib.request.urlopen")
    def test_duplicate_handling_and_safe_resumption(self, mock_urlopen):
        mock_urlopen.return_value = create_mock_response(200, SAMPLE_EXPRESS_MANIFEST)

        # 1. First fetch: performs network request
        res1 = self.client.fetch_package("express", allow_cached=True)
        self.assertEqual(res1.status, NpmFetchStatus.SUCCESS)
        self.assertEqual(mock_urlopen.call_count, 1)

        # 2. Second fetch with allow_cached=True: loads local file, zero network calls
        res2 = self.client.fetch_package("express", allow_cached=True)
        self.assertEqual(res2.status, NpmFetchStatus.ALREADY_INGESTED)
        self.assertEqual(mock_urlopen.call_count, 1, "Cached package must not make network request")
        self.assertEqual(res2.metadata.version, "4.18.2")


class TestNpmCollector(unittest.TestCase):
    """Offline unit tests for NpmCollector orchestrator."""

    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.client = NpmRegistryClient(
            raw_storage_dir=self.temp_dir.name,
            polite_delay_seconds=0.0
        )
        self.collector = NpmCollector(
            client=self.client,
            max_packages=3,
            max_depth=1
        )

    def tearDown(self):
        self.temp_dir.cleanup()

    @patch("urllib.request.urlopen")
    def test_collector_depth_and_max_packages_limits(self, mock_urlopen):
        # Seed package A depends on B and C; B depends on D and E
        pkg_A = {
            "name": "pkg-a",
            "dist-tags": {"latest": "1.0.0"},
            "versions": {"1.0.0": {"name": "pkg-a", "version": "1.0.0", "dependencies": {"pkg-b": "^1.0.0", "pkg-c": "^1.0.0"}}}
        }
        pkg_B = {
            "name": "pkg-b",
            "dist-tags": {"latest": "1.0.0"},
            "versions": {"1.0.0": {"name": "pkg-b", "version": "1.0.0", "dependencies": {"pkg-d": "^1.0.0"}}}
        }
        pkg_C = {
            "name": "pkg-c",
            "dist-tags": {"latest": "1.0.0"},
            "versions": {"1.0.0": {"name": "pkg-c", "version": "1.0.0", "dependencies": {}}}
        }

        def mock_fetch(req, *args, **kwargs):
            url = req.full_url
            if "pkg-a" in url:
                return create_mock_response(200, pkg_A)
            elif "pkg-b" in url:
                return create_mock_response(200, pkg_B)
            elif "pkg-c" in url:
                return create_mock_response(200, pkg_C)
            return create_mock_response(404, {"error": "Not found"})

        mock_urlopen.side_effect = mock_fetch

        records, edges, summary = self.collector.collect(seed_packages=["pkg-a"])

        # Max packages is 3: should collect pkg-a, pkg-b, pkg-c and stop before pkg-d
        self.assertEqual(len(records), 3)
        self.assertLessEqual(len(records), self.collector.max_packages)
        self.assertEqual(summary.total_attempted, 3)
        self.assertEqual(summary.total_successful, 3)
        self.assertEqual(summary.total_failed, 0)

        # Check cryptographic manifest generated
        self.assertIsNotNone(summary.manifest_file)
        manifest_path = Path(summary.manifest_file)
        self.assertTrue(manifest_path.exists())
        with open(manifest_path, "r", encoding="utf-8") as f:
            manifest = json.load(f)
            self.assertIn("file_sha256_hashes", manifest)
            self.assertEqual(len(manifest["file_sha256_hashes"]), 3)


if __name__ == "__main__":
    unittest.main()
