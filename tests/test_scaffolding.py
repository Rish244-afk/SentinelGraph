"""
Deterministic unit tests for SentinelGraph Phase 1 scaffolding & hardened components.
Validates configuration loading, path resolution, credential redaction,
child logger propagation, safe JSON serialization, and strict schema invariants.
Zero live external API calls; 100% deterministic and offline.
"""
import unittest
import json
import logging
import tempfile
import os
from pathlib import Path
from datetime import datetime, timezone

# Add project root to sys.path so modules resolve cleanly
import sys
project_root = Path(__file__).resolve().parent.parent
if str(project_root) not in sys.path:
    sys.path.insert(0, str(project_root))

from config.loader import load_config, get_project_root, SentinelGraphConfig, validate_config
from src.utils.logger import setup_logger, get_logger, JSONFormatter, SensitiveDataFilter, redact_text
from src.schemas.common import (
    QueryStatus,
    DependencyType,
    DependencyEdge,
    PackageMetadataRecord,
    VulnerabilityAdvisory,
    VulnerabilityQueryResult,
    GraphNodeMetrics,
    PackagePrioritizationRecord
)


class TestConfigurationLoading(unittest.TestCase):
    """Validates configuration parsing, default values, path anchoring, and schema validation."""

    def test_default_config_loading(self):
        config = load_config()
        self.assertIsInstance(config, SentinelGraphConfig)
        self.assertEqual(config.project.get("name"), "SentinelGraph")
        self.assertEqual(config.project.get("version"), "0.1.0")

    def test_remediation_property_access(self):
        config = load_config()
        self.assertIsInstance(config.remediation, dict)
        self.assertEqual(config.remediation.get("knapsack_budget_default"), 10)

    def test_storage_paths_are_anchored_to_root(self):
        config = load_config()
        storage = config.storage
        root = config.root_dir

        for key in ["raw_data_dir", "processed_data_dir", "results_tables_dir"]:
            self.assertIn(key, storage)
            self.assertTrue(storage[key].is_absolute())
            self.assertTrue(str(storage[key]).startswith(str(root)))

    def test_vulnerability_ecosystem_is_strictly_lowercase(self):
        config = load_config()
        ecosystem = config.vulnerability.get("osv", {}).get("ecosystem")
        self.assertEqual(ecosystem, "npm", "OSV ecosystem must be strictly lowercase 'npm'")

    def test_missing_config_raises_file_not_found(self):
        with self.assertRaises(FileNotFoundError):
            load_config("non_existent_config_file.yaml")

    def test_missing_mandatory_section_raises_value_error(self):
        config = load_config()
        raw = dict(config.get_raw())
        del raw["ingestion"]
        with self.assertRaises(ValueError) as ctx:
            validate_config(raw)
        self.assertIn("ingestion", str(ctx.exception))

    def test_invalid_setting_type_raises_value_error(self):
        config = load_config()
        raw = dict(config.get_raw())
        # Invalid negative timeout
        raw["ingestion"] = dict(raw["ingestion"])
        raw["ingestion"]["npm_registry"] = dict(raw["ingestion"]["npm_registry"])
        raw["ingestion"]["npm_registry"]["timeout_seconds"] = -10
        with self.assertRaises(ValueError) as ctx:
            validate_config(raw)
        self.assertIn("timeout_seconds", str(ctx.exception))

    def test_invalid_yaml_structure_raises_value_error(self):
        with self.assertRaises(ValueError):
            validate_config(["invalid", "list", "root"])


class TestLoggingInfrastructure(unittest.TestCase):
    """Validates rotating text, structured JSON logging, redaction, and child propagation."""

    def setUp(self):
        self.loggers_to_clean = ["test_logger", "test_redact_logger", "sentinelgraph_test_root"]
        for name in self.loggers_to_clean:
            lg = logging.getLogger(name)
            for handler in list(lg.handlers):
                handler.close()
                lg.removeHandler(handler)
        self.temp_dir = tempfile.TemporaryDirectory()
        self.text_log = Path(self.temp_dir.name) / "test.log"
        self.json_log = Path(self.temp_dir.name) / "test_structured.jsonl"

    def tearDown(self):
        for name in self.loggers_to_clean:
            lg = logging.getLogger(name)
            for handler in list(lg.handlers):
                handler.close()
                lg.removeHandler(handler)
        self.temp_dir.cleanup()

    def test_text_and_json_logging(self):
        logger = setup_logger(
            name="test_logger",
            level="DEBUG",
            log_file=str(self.text_log),
            json_log_file=str(self.json_log),
            console_output=False
        )

        test_msg = "Scaffolding verification event"
        logger.info(test_msg)

        for handler in logger.handlers:
            handler.flush()

        self.assertTrue(self.text_log.exists())
        with open(self.text_log, "r", encoding="utf-8") as f:
            text_content = f.read()
            self.assertIn(test_msg, text_content)
            self.assertIn("INFO", text_content)

        self.assertTrue(self.json_log.exists())
        with open(self.json_log, "r", encoding="utf-8") as f:
            lines = [json.loads(line) for line in f if line.strip()]
            self.assertGreaterEqual(len(lines), 1)
            record = lines[-1]
            self.assertEqual(record["message"], test_msg)
            self.assertEqual(record["level"], "INFO")
            self.assertIn("timestamp", record)

    def test_credential_redaction_across_text_and_json(self):
        logger = setup_logger(
            name="test_redact_logger",
            level="DEBUG",
            log_file=str(self.text_log),
            json_log_file=str(self.json_log),
            console_output=False
        )

        # Synthetic test tokens (never real credentials)
        raw_secret_bearer = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummyPayload"
        raw_gh_pat = "ghp_111122223333444455556666777788889999"
        raw_url_with_token = "https://api.github.com/advisories?token=secretQueryParamToken12345"

        logger.info(f"Connecting with {raw_secret_bearer}")
        logger.warning(f"Found PAT: {raw_gh_pat} in URL: {raw_url_with_token}")

        for handler in logger.handlers:
            handler.flush()

        # Verify plaintext log does not leak secrets
        with open(self.text_log, "r", encoding="utf-8") as f:
            text_content = f.read()
            self.assertNotIn("dummyPayload", text_content)
            self.assertNotIn(raw_gh_pat, text_content)
            self.assertNotIn("secretQueryParamToken12345", text_content)
            self.assertIn("[REDACTED]", text_content)
            self.assertIn("[REDACTED_GH_TOKEN]", text_content)

        # Verify JSON log does not leak secrets
        with open(self.json_log, "r", encoding="utf-8") as f:
            json_content = f.read()
            self.assertNotIn("dummyPayload", json_content)
            self.assertNotIn(raw_gh_pat, json_content)
            self.assertNotIn("secretQueryParamToken12345", json_content)

    def test_safe_json_serialization_of_non_primitives(self):
        logger = setup_logger(
            name="test_logger",
            level="DEBUG",
            log_file=str(self.text_log),
            json_log_file=str(self.json_log),
            console_output=False
        )

        # Log with non-primitive fields (Path, datetime, set, Enum) that usually break json.dumps
        logger.info(
            "Non-primitive logging test",
            extra={
                "extra_data": {
                    "path_val": Path("E:/SentinelGraph/data"),
                    "time_val": datetime.now(timezone.utc),
                    "set_val": {"npm", "vulnerability"},
                    "enum_val": QueryStatus.SUCCESS_NO_MATCH
                }
            }
        )

        for handler in logger.handlers:
            handler.flush()

        with open(self.json_log, "r", encoding="utf-8") as f:
            lines = [json.loads(line) for line in f if line.strip()]
            self.assertGreaterEqual(len(lines), 1)
            record = lines[-1]
            self.assertIn("data", record)
            self.assertIn("path_val", record["data"])
            self.assertIn("enum_val", record["data"])

    def test_exception_traceback_redaction_in_text_and_json(self):
        logger = setup_logger(
            name="test_exc_logger",
            level="DEBUG",
            log_file=str(self.text_log),
            json_log_file=str(self.json_log),
            console_output=False
        )
        self.loggers_to_clean.append("test_exc_logger")

        secret_token = "ghp_999988887777666655554444333322221111"
        try:
            raise RuntimeError(f"Connection failed to endpoint using token {secret_token}")
        except Exception:
            logger.error("An error occurred during network operation", exc_info=True)

        for handler in logger.handlers:
            handler.flush()

        with open(self.text_log, "r", encoding="utf-8") as f:
            text_content = f.read()
            self.assertNotIn(secret_token, text_content)
            self.assertIn("[REDACTED_GH_TOKEN]", text_content)

        with open(self.json_log, "r", encoding="utf-8") as f:
            json_content = f.read()
            self.assertNotIn(secret_token, json_content)
            self.assertIn("[REDACTED_GH_TOKEN]", json_content)

    def test_child_logger_emits_exactly_once(self):
        root_logger = setup_logger(
            name="sentinelgraph_test_root",
            level="DEBUG",
            log_file=str(self.text_log),
            json_log_file=str(self.json_log),
            console_output=False
        )
        child = get_logger("sentinelgraph_test_root.collector")

        child.info("Unique event from child logger")

        for handler in root_logger.handlers:
            handler.flush()

        with open(self.text_log, "r", encoding="utf-8") as f:
            lines = [l for l in f if "Unique event from child logger" in l]
            self.assertEqual(len(lines), 1, "Child logger event must be emitted exactly once in text log")

        with open(self.json_log, "r", encoding="utf-8") as f:
            json_lines = [json.loads(l) for l in f if "Unique event from child logger" in l]
            self.assertEqual(len(json_lines), 1, "Child logger event must be emitted exactly once in JSON log")

    def test_repeated_logger_setup_no_duplicate_handlers(self):
        lg1 = setup_logger(name="test_logger", console_output=True)
        handler_count_1 = len(lg1.handlers)
        lg2 = setup_logger(name="test_logger", console_output=True)
        handler_count_2 = len(lg2.handlers)
        self.assertEqual(handler_count_1, handler_count_2)


class TestSchemaValidation(unittest.TestCase):
    """Validates data classes, immutability, failure handling, and consistency checks."""

    def test_query_status_five_states_exist(self):
        expected_states = {
            "SUCCESS_WITH_MATCHES",
            "SUCCESS_NO_MATCH",
            "REQUEST_FAILED",
            "INVALID_INPUT",
            "INCONCLUSIVE"
        }
        actual_states = {status.value for status in QueryStatus}
        self.assertEqual(expected_states, actual_states)

    def test_query_status_helper_properties(self):
        s_vuln = QueryStatus.SUCCESS_WITH_MATCHES
        self.assertTrue(s_vuln.is_confirmed_vulnerable)
        self.assertFalse(s_vuln.is_confirmed_no_advisory)
        self.assertFalse(s_vuln.is_failure_or_inconclusive)

        s_safe = QueryStatus.SUCCESS_NO_MATCH
        self.assertFalse(s_safe.is_confirmed_vulnerable)
        self.assertTrue(s_safe.is_confirmed_no_advisory)
        self.assertFalse(s_safe.is_failure_or_inconclusive)

        for failed_status in [QueryStatus.REQUEST_FAILED, QueryStatus.INVALID_INPUT, QueryStatus.INCONCLUSIVE]:
            self.assertFalse(failed_status.is_confirmed_vulnerable)
            self.assertFalse(failed_status.is_confirmed_no_advisory)
            self.assertTrue(failed_status.is_failure_or_inconclusive)

    def test_dependency_edge_immutability_and_validation(self):
        edge = DependencyEdge(
            source_package="express",
            target_package="accepts",
            declared_specifier="~1.3.8",
            dependency_type=DependencyType.DEPENDENCIES,
            source_version="4.18.2"
        )
        self.assertEqual(edge.source_package, "express")
        self.assertEqual(edge.declared_specifier, "~1.3.8")

        with self.assertRaises(AttributeError):
            edge.target_package = "tampered"

        # Rejects empty package name
        with self.assertRaises(ValueError):
            DependencyEdge(source_package="", target_package="pkg", declared_specifier="^1.0.0")

        d = edge.to_dict()
        self.assertEqual(d["source_package"], "express")
        self.assertEqual(d["dependency_type"], "dependencies")

    def test_package_metadata_record_serialization(self):
        record = PackageMetadataRecord(
            name="express",
            version="4.18.2",
            description="Fast, unopinionated, minimalist web framework",
            license="MIT",
            direct_dependencies={"accepts": "~1.3.8", "depd": "2.0.0"}
        )
        self.assertEqual(record.name, "express")
        d = record.to_dict()
        self.assertIn("direct_dependencies", d)
        self.assertEqual(d["direct_dependencies"]["accepts"], "~1.3.8")

        # Empty name or version must raise ValueError
        with self.assertRaises(ValueError):
            PackageMetadataRecord(name="", version="1.0.0")
        with self.assertRaises(ValueError):
            PackageMetadataRecord(name="pkg", version="")

    def test_vulnerability_query_result_guards_against_uppercase_ecosystem(self):
        with self.assertRaises(ValueError) as ctx:
            VulnerabilityQueryResult(
                package_name="test-pkg",
                ecosystem="NPM",  # Invalid uppercase
                queried_version="1.0.0",
                status=QueryStatus.SUCCESS_NO_MATCH,
                http_status_code=400
            )
        self.assertIn("lowercase", str(ctx.exception).lower())

    def test_vulnerability_query_result_guards_against_contradictory_states(self):
        # SUCCESS_WITH_MATCHES without advisories must raise ValueError
        with self.assertRaises(ValueError):
            VulnerabilityQueryResult(
                package_name="test-pkg",
                ecosystem="npm",
                queried_version="1.0.0",
                status=QueryStatus.SUCCESS_WITH_MATCHES,
                advisories=[]
            )

        sample_advisory = VulnerabilityAdvisory(
            advisory_id="GHSA-test-001",
            source="OSV",
            summary="Sample synthetic advisory for test fixture"
        )

        # SUCCESS_NO_MATCH with advisories must raise ValueError
        with self.assertRaises(ValueError):
            VulnerabilityQueryResult(
                package_name="test-pkg",
                ecosystem="npm",
                queried_version="1.0.0",
                status=QueryStatus.SUCCESS_NO_MATCH,
                advisories=[sample_advisory]
            )

        # REQUEST_FAILED with advisories must raise ValueError (failed query cannot hold confirmed findings)
        with self.assertRaises(ValueError):
            VulnerabilityQueryResult(
                package_name="test-pkg",
                ecosystem="npm",
                queried_version="1.0.0",
                status=QueryStatus.REQUEST_FAILED,
                advisories=[sample_advisory]
            )

        # INVALID_INPUT with advisories must raise ValueError
        with self.assertRaises(ValueError):
            VulnerabilityQueryResult(
                package_name="test-pkg",
                ecosystem="npm",
                queried_version="",
                status=QueryStatus.INVALID_INPUT,
                advisories=[sample_advisory]
            )

        # SUCCESS states require non-empty queried_version
        with self.assertRaises(ValueError):
            VulnerabilityQueryResult(
                package_name="test-pkg",
                ecosystem="npm",
                queried_version="",
                status=QueryStatus.SUCCESS_NO_MATCH
            )

    def test_prioritization_record_composition(self):
        metrics = GraphNodeMetrics(
            package_name="lodash",
            in_degree=120,
            out_degree=0,
            pagerank=0.015,
            downstream_dependents_count=450,
            downstream_reach_depth=4
        )
        vuln_res = VulnerabilityQueryResult(
            package_name="lodash",
            ecosystem="npm",
            queried_version="4.17.15",
            status=QueryStatus.SUCCESS_WITH_MATCHES,
            http_status_code=200,
            advisories=[
                VulnerabilityAdvisory(
                    advisory_id="GHSA-29mw-wpgm-hmr9",
                    source="OSV",
                    summary="ReDoS in lodash",
                    severity="HIGH"
                )
            ]
        )
        record = PackagePrioritizationRecord(
            package_name="lodash",
            queried_version="4.17.15",
            structural_metrics=metrics,
            vulnerability_result=vuln_res,
            normalized_pagerank=0.85,
            normalized_downstream_impact=0.75,
            normalized_vulnerability_severity=0.80,
            composite_priority_score=0.805,
            prioritization_rationale="High PageRank (0.85) with confirmed HIGH severity vulnerability"
        )
        self.assertEqual(record.package_name, "lodash")
        self.assertAlmostEqual(record.composite_priority_score, 0.805)
        d = record.to_dict()
        self.assertIn("structural_metrics", d)
        self.assertIn("vulnerability_result", d)
        self.assertEqual(d["structural_metrics"]["in_degree"], 120)


class TestProjectRootAndPathResolution(unittest.TestCase):
    """Validates dynamic project root resolution, disk space checks, and collector directory defaults."""

    def test_get_project_root_resolves_expected_structure(self):
        root = get_project_root()
        self.assertTrue(root.exists(), "Project root directory must exist")
        self.assertTrue((root / "config").exists(), "Project root must contain 'config' directory")
        self.assertTrue((root / "src").exists(), "Project root must contain 'src' directory")

    def test_dataset_acquisition_runner_check_disk_space_default(self):
        from src.ingestion.dataset_acquisition_runner import check_disk_space
        disk_info = check_disk_space(None)
        self.assertIsInstance(disk_info, dict)
        self.assertIn("free_gb", disk_info)
        self.assertIn("drive", disk_info)
        self.assertGreaterEqual(disk_info["free_gb"], 0.0)

    def test_expand_npm_check_disk_space_default(self):
        from src.ingestion.expand_npm_dataset_1000 import check_disk_space
        disk_info = check_disk_space(None)
        self.assertIsInstance(disk_info, dict)
        self.assertIn("free_gb", disk_info)
        self.assertIn("drive", disk_info)
        self.assertGreaterEqual(disk_info["free_gb"], 0.0)

    def test_collector_defaults_anchor_to_project_root(self):
        from src.ingestion.stage_npm_dataset_collector import StageNpmDatasetCollector
        collector = StageNpmDatasetCollector()
        self.assertEqual(collector.dataset_bundle_dir, get_project_root() / "dataset_bundle")


if __name__ == "__main__":
    unittest.main()
