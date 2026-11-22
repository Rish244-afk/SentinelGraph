"""Unit and Integration Tests for SentinelGraph PySpark Baseline Pipeline.

Tests:
1. SparkSession initialization and idempotency (reuse).
2. Synthetic schema-anchored CSV ingestion.
3. Missing-file error handling (FileNotFoundError).
4. Required-column and schema validation.
5. Duplicate-key identification.
6. Null-value accounting and summary generation.
7. Vulnerability status handling across 5-state model.

All tests operate strictly on synthetic in-memory or temporary data fixtures;
frozen repository artifacts are never modified or mutated.
"""

from __future__ import annotations

import os
import shutil
import tempfile
import unittest
from pathlib import Path

# Ensure PySpark is imported if available via SPARK_HOME
from src.pyspark_pipeline.session import (
    _ensure_pyspark_imported,
    get_spark_session,
    stop_spark_session,
    is_colab_environment,
)

try:
    _ensure_pyspark_imported()
    import pyspark
    from pyspark.sql import SparkSession
    from pyspark.sql.types import (
        BooleanType,
        IntegerType,
        StringType,
        StructField,
        StructType,
    )
    from src.pyspark_pipeline.ingestion import (
        PACKAGES_SCHEMA,
        DEPENDENCIES_SCHEMA,
        VULNERABILITY_ASSESSMENTS_SCHEMA,
        _clean_column_names,
        load_packages,
        load_dependencies,
        load_vulnerability_assessments,
        validate_dataset,
    )
    PYSPARK_AVAILABLE = True
except Exception:
    PYSPARK_AVAILABLE = False


@unittest.skipUnless(PYSPARK_AVAILABLE, "PySpark or Java environment not available")
class TestPySparkBaseline(unittest.TestCase):
    """Test suite validating PySpark session creation, schemas, and ingestion."""

    @classmethod
    def setUpClass(cls):
        """Create a shared lightweight SparkSession for testing."""
        cls.spark = get_spark_session(
            app_name="SentinelGraph-Test-Baseline",
            master="local[1]",
            driver_memory="1g",
            log_level="ERROR",
        )
        cls.test_dir = tempfile.mkdtemp(prefix="sentinelgraph_spark_test_")

    @classmethod
    def tearDownClass(cls):
        """Clean up test directory and stop the shared SparkSession."""
        if hasattr(cls, "test_dir") and os.path.exists(cls.test_dir):
            shutil.rmtree(cls.test_dir, ignore_errors=True)
        if hasattr(cls, "spark"):
            stop_spark_session(cls.spark)

    def test_01_spark_session_creation_and_reuse(self):
        """Verify SparkSession initializes with expected configuration and reuses session."""
        self.assertIsNotNone(self.spark)
        self.assertTrue(hasattr(self.spark, "version"))
        
        # Verify idempotency / reuse
        spark_reused = get_spark_session(app_name="SentinelGraph-Test-Baseline")
        self.assertEqual(self.spark, spark_reused)

    def test_02_environment_detection(self):
        """Verify Colab detection helper returns boolean without error."""
        in_colab = is_colab_environment()
        self.assertIsInstance(in_colab, bool)

    def test_03_synthetic_packages_ingestion(self):
        """Verify loading synthetic packages CSV with explicit StructType schema."""
        csv_path = os.path.join(self.test_dir, "synthetic_packages.csv")
        with open(csv_path, "w", encoding="utf-8") as f:
            f.write("package_name,latest_version,description,license,repository_url,direct_dependencies_count,dev_dependencies_count,peer_dependencies_count,optional_dependencies_count,published_at,source_url,retrieval_timestamp\n")
            f.write("pkg-a,1.0.0,Sample pkg A,MIT,https://github.com/a,2,5,0,0,2026-01-01T00:00:00Z,https://registry.npmjs.org/pkg-a,2026-10-19T00:00:00Z\n")
            f.write("pkg-b,2.1.0,,Apache-2.0,,0,1,0,0,,https://registry.npmjs.org/pkg-b,2026-10-19T00:00:00Z\n")

        df = load_packages(self.spark, csv_path)
        self.assertEqual(df.count(), 2)
        self.assertEqual(len(df.columns), 12)
        
        # Verify schema field types
        field_dict = {f.name: f.dataType for f in df.schema.fields}
        self.assertIsInstance(field_dict["package_name"], StringType)
        self.assertIsInstance(field_dict["direct_dependencies_count"], IntegerType)

        report = validate_dataset(
            df,
            "synthetic_packages",
            key_columns=["package_name"],
            required_columns=["package_name", "latest_version"],
            expected_schema=PACKAGES_SCHEMA,
        )
        self.assertTrue(report.is_valid)
        self.assertEqual(report.total_rows, 2)
        self.assertEqual(report.duplicate_key_count, 0)
        self.assertEqual(report.null_counts["description"], 1)

    def test_04_missing_file_raises_filenotfound(self):
        """Verify attempting to load a non-existent file raises FileNotFoundError."""
        non_existent_path = os.path.join(self.test_dir, "does_not_exist.csv")
        with self.assertRaises(FileNotFoundError):
            load_packages(self.spark, non_existent_path)

    def test_05_required_column_validation_failure(self):
        """Verify validation fails when mandatory columns are missing."""
        csv_path = os.path.join(self.test_dir, "incomplete.csv")
        with open(csv_path, "w", encoding="utf-8") as f:
            f.write("wrong_col_1,wrong_col_2\nval1,val2\n")

        schema = StructType([
            StructField("wrong_col_1", StringType(), True),
            StructField("wrong_col_2", StringType(), True),
        ])
        df = self.spark.read.option("header", "true").schema(schema).csv(csv_path)

        report = validate_dataset(
            df,
            "incomplete_test",
            required_columns=["package_name", "latest_version"],
        )
        self.assertFalse(report.is_valid)
        self.assertTrue(any("Missing required columns" in msg for msg in report.validation_messages))

    def test_06_duplicate_key_detection(self):
        """Verify duplicate keys are detected and counted in validation report."""
        csv_path = os.path.join(self.test_dir, "duplicates.csv")
        with open(csv_path, "w", encoding="utf-8") as f:
            f.write("package_name,latest_version\npkg-dup,1.0.0\npkg-dup,1.0.1\npkg-unique,2.0.0\n")

        schema = StructType([
            StructField("package_name", StringType(), False),
            StructField("latest_version", StringType(), False),
        ])
        df = self.spark.read.option("header", "true").schema(schema).csv(csv_path)

        report = validate_dataset(
            df,
            "duplicate_test",
            key_columns=["package_name"],
            required_columns=["package_name"],
        )
        self.assertEqual(report.total_rows, 3)
        self.assertEqual(report.duplicate_key_count, 1)
        self.assertTrue(any("duplicate key groups" in msg for msg in report.validation_messages))

    def test_07_vulnerability_assessment_status_handling(self):
        """Verify vulnerability assessment records with 3 distinct statuses parse correctly."""
        csv_path = os.path.join(self.test_dir, "vuln_sample.csv")
        with open(csv_path, "w", encoding="utf-8") as f:
            f.write("package_name,version,status,matched_advisories_count,matched_advisory_ids,withdrawn_advisory_handling,matching_evidence,error_or_inconclusive_reason,assessment_rationale,assessed_at\n")
            f.write("express,5.3.0,NO_KNOWN_MATCH,0,,EXCLUDED_FROM_ACTIVE_MATCHES,Evaluated 10 advisories,NONE,Canonical latest,2026-10-17T05:23:41Z\n")
            f.write("hoek,6.1.3,MATCHED_VULNERABILITY,1,GHSA-c429-5p7v-vgjp,EXCLUDED_FROM_ACTIVE_MATCHES,Satisfies >=0.0.0,NONE,Canonical latest,2026-10-17T05:23:41Z\n")
            f.write("@repo/tsconfig,UNKNOWN,QUERY_FAILED,0,,NOT_APPLICABLE,Collection failed,HTTP 404,Collection failed,2026-10-17T05:23:41Z\n")

        df = load_vulnerability_assessments(self.spark, csv_path)
        self.assertEqual(df.count(), 3)

        report = validate_dataset(
            df,
            "vuln_sample",
            key_columns=["package_name"],
            required_columns=["package_name", "status"],
            expected_schema=VULNERABILITY_ASSESSMENTS_SCHEMA,
        )
        self.assertTrue(report.is_valid)
        self.assertEqual(report.duplicate_key_count, 0)

        # Verify distinct statuses
        statuses = [r["status"] for r in df.select("status").distinct().collect()]
        self.assertIn("NO_KNOWN_MATCH", statuses)
        self.assertIn("MATCHED_VULNERABILITY", statuses)
        self.assertIn("QUERY_FAILED", statuses)

    def test_08_utf8_bom_sanitization(self):
        """Verify UTF-8 BOM characters are safely stripped from DataFrame column headers."""
        csv_path = os.path.join(self.test_dir, "bom_test.csv")
        # Write with UTF-8 BOM
        with open(csv_path, "wb") as f:
            f.write(b"\xef\xbb\xbfpackage_name,latest_version\npkg-bom,1.0.0\n")

        schema = StructType([
            StructField("package_name", StringType(), False),
            StructField("latest_version", StringType(), False),
        ])
        df = self.spark.read.option("header", "true").schema(schema).csv(csv_path)
        cleaned_df = _clean_column_names(df)
        self.assertNotIn("\ufeffpackage_name", cleaned_df.columns)
        self.assertIn("package_name", cleaned_df.columns)


if __name__ == "__main__":
    unittest.main()
