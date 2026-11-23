"""
Regression and robust unit tests for SentinelGraph Project Analyzer Router.

Tests:
1. Canonical package with confirmed vulnerability (e.g. hapi, request).
2. Canonical package with no known match (e.g. express, chalk).
3. External package (outside canonical 1,000 corpus) marked UNASSESSED_EXTERNAL.
4. Parsing of package.json alone (version unresolved range).
5. Companion package-lock.json (lockfile v1, v2, v3) version resolution.
6. Optional dependencies extraction.
7. Malformed / invalid JSON error handling.
"""

import json
import unittest
from fastapi.testclient import TestClient
from application.backend.main import app
from application.backend.routers.project import parse_lockfile_packages


class TestProjectScannerRobustness(unittest.TestCase):
    """Test suite for /api/project/analyze router."""

    @classmethod
    def setUpClass(cls):
        cls.client = TestClient(app)

    def test_analyze_canonical_vulnerable(self):
        """Project containing a canonical vulnerable package like 'request' and 'hapi'."""
        manifest = {
            "name": "test-vulnerable-app",
            "version": "1.0.0",
            "dependencies": {
                "request": "2.88.2",
                "express": "^4.18.2"
            }
        }
        res = self.client.post("/api/project/analyze", json={"manifest_content": json.dumps(manifest)})
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertEqual(data["status"], "ANALYSIS_SUCCESS")
        self.assertEqual(data["summary"]["vulnerable_dependencies_count"], 1)

        vuln_pkgs = [p["package_name"] for p in data["vulnerable_packages"]]
        self.assertIn("request", vuln_pkgs)

    def test_analyze_external_unassessed_package(self):
        """External packages not in canonical 1,000 corpus must remain UNASSESSED_EXTERNAL."""
        manifest = {
            "name": "test-external-app",
            "version": "1.0.0",
            "dependencies": {
                "some-random-external-package-xyz": "^1.0.0",
                "chalk": "^5.0.0"
            }
        }
        res = self.client.post("/api/project/analyze", json={"manifest_content": json.dumps(manifest)})
        self.assertEqual(res.status_code, 200)
        data = res.json()

        deps = {d["package_name"]: d for d in data["dependencies"]}
        ext = deps["some-random-external-package-xyz"]
        self.assertFalse(ext["in_canonical_baseline"])
        self.assertEqual(ext["status"], "UNASSESSED_EXTERNAL")
        self.assertFalse(ext["is_vulnerable"])

    def test_analyze_with_companion_lockfile(self):
        """Verify lockfile v2/v3 package version resolution."""
        manifest = {
            "name": "test-lockfile-app",
            "version": "1.0.0",
            "dependencies": {
                "express": "^4.18.0"
            }
        }
        lockfile = {
            "name": "test-lockfile-app",
            "version": "1.0.0",
            "lockfileVersion": 3,
            "packages": {
                "": {"name": "test-lockfile-app", "version": "1.0.0"},
                "node_modules/express": {"version": "4.18.2"}
            }
        }
        res = self.client.post("/api/project/analyze", json={
            "manifest_content": json.dumps(manifest),
            "lockfile_content": json.dumps(lockfile)
        })
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertTrue(data["summary"]["lockfile_resolved"])

        deps = {d["package_name"]: d for d in data["dependencies"]}
        self.assertTrue(deps["express"]["is_version_resolved"])
        self.assertEqual(deps["express"]["installed_version_resolved"], "4.18.2")

    def test_parse_lockfile_v1(self):
        """Test v1 lockfile resolution logic."""
        lock_v1 = {
            "name": "legacy-app",
            "lockfileVersion": 1,
            "dependencies": {
                "lodash": {"version": "4.17.21"},
                "nested-pkg": {
                    "version": "1.0.0",
                    "dependencies": {
                        "sub-dep": {"version": "2.0.0"}
                    }
                }
            }
        }
        resolved = parse_lockfile_packages(lock_v1)
        self.assertEqual(resolved.get("lodash"), "4.17.21")
        self.assertEqual(resolved.get("nested-pkg"), "1.0.0")
        self.assertEqual(resolved.get("sub-dep"), "2.0.0")

    def test_parse_lockfile_v2_v3_multi_version_and_scoped(self):
        """Test v2/v3 lockfile multi-version resolution, root precedence, and scoped packages."""
        lock_v3 = {
            "name": "multi-version-app",
            "lockfileVersion": 3,
            "packages": {
                "": {"name": "multi-version-app", "version": "1.0.0"},
                "node_modules/foo": {"version": "1.0.0"},
                "node_modules/bar/node_modules/foo": {"version": "2.0.0"},
                "node_modules/@babel/core": {"version": "7.20.0"},
                "node_modules/my-alias": {"name": "chalk", "version": "4.1.2"}
            }
        }
        resolved = parse_lockfile_packages(lock_v3)
        # Root-level precedence for flat package name
        self.assertEqual(resolved.get("foo"), "1.0.0")
        # Scoped package resolved
        self.assertEqual(resolved.get("@babel/core"), "7.20.0")
        # Exact path keys preserved for multi-version identification
        self.assertEqual(resolved.get("node_modules/foo"), "1.0.0")
        self.assertEqual(resolved.get("node_modules/bar/node_modules/foo"), "2.0.0")
        # Alias resolved to target package name
        self.assertEqual(resolved.get("chalk"), "4.1.2")

    def test_analyze_invalid_json(self):
        """Invalid JSON input must raise HTTP 400."""
        res = self.client.post("/api/project/analyze", json={"manifest_content": "{invalid_json: true"})
        self.assertEqual(res.status_code, 400)


if __name__ == "__main__":
    unittest.main()
