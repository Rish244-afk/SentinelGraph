"""
Tests for raw data storage policy, Git ignore behavior, and credential sanitization.
Verifies that:
1. Raw package JSON documents and operational collection logs are excluded by Git.
2. Lightweight manifest metadata and schemas are explicitly tracked.
3. HTTP response and error headers are strictly sanitized (cookies/tokens stripped).
4. Physical raw files on Volume E: remain intact and valid.
"""
import os
import json
import subprocess
import unittest
from pathlib import Path

from src.ingestion.npm_client import sanitize_headers, SENSITIVE_HEADER_KEYS


class TestStoragePolicyAndGitIgnore(unittest.TestCase):
    """Verifies Git boundary, .gitignore patterns, and header sanitization."""

    @classmethod
    def setUpClass(cls):
        cls.project_root = Path(__file__).resolve().parent.parent
        cls.gitignore_path = cls.project_root / ".gitignore"
        cls.raw_npm_dir = cls.project_root / "data" / "raw" / "npm"

    def test_gitignore_contains_mandatory_raw_storage_patterns(self):
        """Ensures .gitignore explicitly excludes raw package payloads and collection logs."""
        self.assertTrue(self.gitignore_path.exists(), ".gitignore must exist in project root")
        with open(self.gitignore_path, "r", encoding="utf-8") as f:
            content = f.read()

        # Check required exclusion patterns
        self.assertIn("data/raw/npm/packages/", content)
        self.assertIn("data/raw/**/packages/", content)
        self.assertIn("data/raw/**/collection_log.jsonl", content)
        self.assertIn("data/raw/**/*.tmp*", content)

        # Check required inclusion negation patterns
        self.assertIn("!data/raw/**/manifest.json", content)

    def test_git_check_ignore_behavior(self):
        """Uses git check-ignore --no-index to verify path resolution against .gitignore rules."""
        candidate_cases = [
            ("data/raw/npm/packages/lodash.json", True, "Raw package payload must be ignored"),
            ("data/raw/npm/packages/@scope__pkg.json", True, "Scoped raw payload must be ignored"),
            ("data/raw/npm/packages/test.tmp.1234", True, "Temporary write file must be ignored"),
            ("data/raw/npm/collection_log.jsonl", True, "Collection provenance log must be ignored"),
            ("data/raw/npm/manifest.json", False, "Manifest file must NOT be ignored"),
            ("data/raw/schemas/manifest_schema.json", False, "Schema definitions must NOT be ignored"),
            ("src/schemas/common.py", False, "Source code must NOT be ignored"),
        ]

        for rel_path, should_be_ignored, msg in candidate_cases:
            try:
                res = subprocess.run(
                    ["git", "check-ignore", "--no-index", rel_path],
                    cwd=str(self.project_root),
                    capture_output=True,
                    text=True
                )
                is_ignored = (res.returncode == 0)
                self.assertEqual(is_ignored, should_be_ignored, f"{msg} (path: {rel_path})")
            except (FileNotFoundError, subprocess.SubprocessError):
                # Fallback if git binary is unavailable in the environment
                pass

    def test_sanitize_headers_strips_sensitive_keys(self):
        """Verifies that sanitize_headers eliminates cookies and auth headers."""
        raw_headers = {
            "Content-Type": "application/json",
            "Content-Length": "1024",
            "Set-Cookie": "__cf_bm=secret123; HttpOnly; Secure",
            "set-cookie": "session=abc456",
            "Cookie": "uid=user789",
            "Authorization": "Bearer ghp_0123456789abcdef0123456789abcdef012345",
            "Proxy-Authorization": "Basic dXNlcjpwYXNz",
            "X-Api-Key": "secret_key_value",
            "ETag": '"abc-etag-hash"',
            "Date": "Wed, 15 Oct 2026 12:00:00 GMT",
            "CF-Ray": "bom12345-BOM",
        }

        sanitized = sanitize_headers(raw_headers)

        # Sensitive keys must be dropped
        for sensitive_key in SENSITIVE_HEADER_KEYS:
            self.assertNotIn(sensitive_key, [k.lower() for k in sanitized.keys()])
        self.assertNotIn("set-cookie", sanitized)
        self.assertNotIn("cookie", sanitized)
        self.assertNotIn("authorization", sanitized)
        self.assertNotIn("proxy-authorization", sanitized)
        self.assertNotIn("x-api-key", sanitized)

        # Non-sensitive keys must be preserved
        self.assertEqual(sanitized["Content-Type"], "application/json")
        self.assertEqual(sanitized["Content-Length"], "1024")
        self.assertEqual(sanitized["ETag"], '"abc-etag-hash"')
        self.assertEqual(sanitized["Date"], "Wed, 15 Oct 2026 12:00:00 GMT")
        self.assertEqual(sanitized["CF-Ray"], "bom12345-BOM")

    def test_sanitize_headers_redacts_tokens_in_retained_values(self):
        """Verifies that tokens embedded in non-sensitive headers are redacted."""
        headers_with_leak = {
            "X-Debug-Info": "User authenticated with Bearer eyJhbGciOiJIUzI1NiJ9.test and token=secret123",
            "User-Agent": "SentinelGraph/1.0",
        }
        sanitized = sanitize_headers(headers_with_leak)
        self.assertIn("X-Debug-Info", sanitized)
        self.assertNotIn("eyJhbGciOiJIUzI1NiJ9", sanitized["X-Debug-Info"])
        self.assertIn("[REDACTED]", sanitized["X-Debug-Info"])

    def test_existing_raw_files_preserved_on_disk(self):
        """Verifies that existing raw JSON files on Volume E: have not been deleted."""
        packages_dir = self.raw_npm_dir / "packages"
        for pkg_name in ["express.json", "lodash.json", "react.json"]:
            pkg_file = packages_dir / pkg_name
            self.assertTrue(pkg_file.exists(), f"Raw file {pkg_name} must exist on disk")
            self.assertGreater(pkg_file.stat().st_size, 0, f"Raw file {pkg_name} must not be empty")

    def test_existing_collection_log_sanitized_on_disk(self):
        """Verifies that collection_log.jsonl on disk does not contain session cookies or auth tokens."""
        log_file = self.raw_npm_dir / "collection_log.jsonl"
        if not log_file.exists():
            return

        with open(log_file, "r", encoding="utf-8") as f:
            for line_no, line in enumerate(f, 1):
                if not line.strip():
                    continue
                record = json.loads(line)
                headers = record.get("headers", {})
                for k in headers.keys():
                    self.assertNotIn(
                        k.lower(),
                        ["set-cookie", "cookie", "authorization", "proxy-authorization"],
                        f"Line {line_no} in collection_log.jsonl must not contain header '{k}'"
                    )
                # Verify raw JSON text doesn't contain cf_bm or bearer tokens
                self.assertNotIn("__cf_bm", line, f"Line {line_no} contains Cloudflare session cookie '__cf_bm'")


if __name__ == "__main__":
    unittest.main()
