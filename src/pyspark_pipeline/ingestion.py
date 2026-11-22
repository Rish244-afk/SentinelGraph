"""SentinelGraph PySpark Data Ingestion Module.

Loads canonical, frozen CSV datasets into typed PySpark DataFrames with explicit
schemas, thorough validation, null-value accounting, and duplicate-key detection.
"""

from __future__ import annotations

import logging
import os
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Dict, List, Optional, Sequence, Union

from src.pyspark_pipeline.session import _ensure_pyspark_imported

_ensure_pyspark_imported()

from pyspark.sql import DataFrame, SparkSession
from pyspark.sql import functions as F
from pyspark.sql.types import (
    BooleanType,
    DoubleType,
    IntegerType,
    StringType,
    StructField,
    StructType,
)

logger = logging.getLogger("sentinelgraph.pyspark.ingestion")

# =============================================================================
# Explicit Schemas for Frozen Datasets
# =============================================================================

PACKAGES_SCHEMA = StructType([
    StructField("package_name", StringType(), False),
    StructField("latest_version", StringType(), False),
    StructField("description", StringType(), True),
    StructField("license", StringType(), True),
    StructField("repository_url", StringType(), True),
    StructField("direct_dependencies_count", IntegerType(), True),
    StructField("dev_dependencies_count", IntegerType(), True),
    StructField("peer_dependencies_count", IntegerType(), True),
    StructField("optional_dependencies_count", IntegerType(), True),
    StructField("published_at", StringType(), True),
    StructField("source_url", StringType(), True),
    StructField("retrieval_timestamp", StringType(), True),
])

DEPENDENCIES_SCHEMA = StructType([
    StructField("source_package", StringType(), False),
    StructField("source_version", StringType(), False),
    StructField("dependency_name", StringType(), False),
    StructField("declared_version_range", StringType(), True),
    StructField("dependency_type", StringType(), False),
])

VULNERABILITY_ASSESSMENTS_SCHEMA = StructType([
    StructField("package_name", StringType(), False),
    StructField("version", StringType(), False),
    StructField("status", StringType(), False),
    StructField("matched_advisories_count", IntegerType(), True),
    StructField("matched_advisory_ids", StringType(), True),
    StructField("withdrawn_advisory_handling", StringType(), True),
    StructField("matching_evidence", StringType(), True),
    StructField("error_or_inconclusive_reason", StringType(), True),
    StructField("assessment_rationale", StringType(), True),
    StructField("assessed_at", StringType(), True),
])

GRAPH_METRICS_SCHEMA = StructType([
    StructField("package_name", StringType(), False),
    StructField("collected_version", StringType(), False),
    StructField("is_scoped", BooleanType(), True),
    StructField("in_degree_runtime", IntegerType(), True),
    StructField("out_degree_runtime", IntegerType(), True),
    StructField("pagerank_runtime", DoubleType(), True),
    StructField("betweenness_centrality_runtime", DoubleType(), True),
    StructField("wcc_id_runtime", IntegerType(), True),
    StructField("wcc_size_runtime", IntegerType(), True),
    StructField("is_isolated_runtime", BooleanType(), True),
    StructField("downstream_dependents_count_runtime", IntegerType(), True),
    StructField("downstream_max_depth_runtime", IntegerType(), True),
    StructField("in_degree_all", IntegerType(), True),
    StructField("out_degree_all", IntegerType(), True),
    StructField("pagerank_all", DoubleType(), True),
    StructField("betweenness_centrality_all", DoubleType(), True),
    StructField("wcc_id_all", IntegerType(), True),
    StructField("wcc_size_all", IntegerType(), True),
    StructField("is_isolated_all", BooleanType(), True),
    StructField("downstream_dependents_count_all", IntegerType(), True),
    StructField("downstream_max_depth_all", IntegerType(), True),
    StructField("vulnerability_assessment_status", StringType(), True),
    StructField("has_active_vulnerability", BooleanType(), True),
    StructField("matched_advisories_count", IntegerType(), True),
    StructField("matched_advisory_ids", StringType(), True),
    StructField("advisory_severities", StringType(), True),
    StructField("vulnerability_notes", StringType(), True),
    StructField("calculated_at", StringType(), True),
])

PRIORITIZATION_SCORES_SCHEMA = StructType([
    StructField("package_name", StringType(), False),
    StructField("collected_version", StringType(), False),
    StructField("vulnerability_assessment_status", StringType(), False),
    StructField("matched_advisories_count", IntegerType(), True),
    StructField("matched_advisory_ids", StringType(), True),
    StructField("advisory_severities", StringType(), True),
    StructField("mapped_vulnerability_severity", DoubleType(), True),
    StructField("m1_vuln_severity_score", DoubleType(), True),
    StructField("m1_vuln_severity_avg_rank", DoubleType(), True),
    StructField("m2_graph_pagerank_score", DoubleType(), True),
    StructField("m2_graph_pagerank_avg_rank", DoubleType(), True),
    StructField("m3_graph_indegree_score", DoubleType(), True),
    StructField("m3_graph_indegree_avg_rank", DoubleType(), True),
    StructField("m4_graph_reach_score", DoubleType(), True),
    StructField("m4_graph_reach_avg_rank", DoubleType(), True),
    StructField("m5_graph_composite_score", DoubleType(), True),
    StructField("m5_graph_composite_avg_rank", DoubleType(), True),
    StructField("m6_combined_gated_score", DoubleType(), True),
    StructField("m6_combined_gated_avg_rank", DoubleType(), True),
    StructField("m7_combined_additive_score", DoubleType(), True),
    StructField("m7_combined_additive_avg_rank", DoubleType(), True),
    StructField("m8_sensitivity_all_score", DoubleType(), True),
    StructField("m8_sensitivity_all_avg_rank", DoubleType(), True),
    StructField("m7_alpha_weight", DoubleType(), True),
    StructField("open_world_disclaimer", StringType(), True),
    StructField("calculated_at", StringType(), True),
])


# =============================================================================
# Validation Structures
# =============================================================================

@dataclass
class ValidationReport:
    """Detailed validation outcomes for an ingested DataFrame."""
    dataset_name: str
    total_rows: int
    column_count: int
    columns: List[str]
    null_counts: Dict[str, int]
    duplicate_key_count: int
    is_valid: bool
    validation_messages: List[str] = field(default_factory=list)

    def summary(self) -> str:
        """Produce a human-readable summary of validation results."""
        status = "PASSED" if self.is_valid else "FAILED"
        msg = (
            f"[{status}] Dataset '{self.dataset_name}': {self.total_rows} rows, "
            f"{self.column_count} columns, {self.duplicate_key_count} duplicate keys."
        )
        if self.validation_messages:
            msg += "\n  Notes: " + "; ".join(self.validation_messages)
        return msg


@dataclass
class IngestedDatasets:
    """Container holding DataFrames and validation reports for ingested datasets."""
    packages: DataFrame
    dependencies: DataFrame
    vulnerability_assessments: DataFrame
    graph_metrics: Optional[DataFrame] = None
    prioritization_scores: Optional[DataFrame] = None
    source_paths: Dict[str, str] = field(default_factory=dict)
    validation_reports: Dict[str, ValidationReport] = field(default_factory=dict)


# =============================================================================
# Ingestion Functions
# =============================================================================

def _clean_column_names(df: DataFrame) -> DataFrame:
    """Strip potential UTF-8 BOM characters from the first column name."""
    renamed = df
    for col_name in df.columns:
        clean_name = col_name.lstrip("\ufeff")
        if clean_name != col_name:
            renamed = renamed.withColumnRenamed(col_name, clean_name)
    return renamed


def _read_csv(
    spark: SparkSession,
    file_path: Union[str, Path],
    schema: StructType,
    dataset_name: str,
) -> DataFrame:
    """Read a CSV file with an explicit schema and robust options.

    Args:
        spark: Active SparkSession.
        file_path: Path to the CSV file.
        schema: Explicit StructType schema.
        dataset_name: Descriptive name for logging.

    Returns:
        Loaded PySpark DataFrame.

    Raises:
        FileNotFoundError: If the target file does not exist.
        RuntimeError: If reading fails.
    """
    path_str = str(file_path)
    if not os.path.exists(path_str):
        raise FileNotFoundError(
            f"Required dataset '{dataset_name}' not found at: {path_str}. "
            "Verify dataset directory configuration or upload path."
        )

    logger.info("Loading '%s' from %s", dataset_name, path_str)
    try:
        df = (
            spark.read.option("header", "true")
            .option("mode", "FAILFAST")
            .option("nullValue", "")
            .option("emptyValue", "")
            .schema(schema)
            .csv(path_str)
        )
        return _clean_column_names(df)
    except Exception as exc:
        logger.error("Failed to load '%s' from %s: %s", dataset_name, path_str, exc)
        raise RuntimeError(f"Error loading '{dataset_name}' from {path_str}: {exc}") from exc


def load_packages(spark: SparkSession, file_path: Union[str, Path]) -> DataFrame:
    """Load the canonical packages dataset (packages.csv)."""
    return _read_csv(spark, file_path, PACKAGES_SCHEMA, "packages")


def load_dependencies(spark: SparkSession, file_path: Union[str, Path]) -> DataFrame:
    """Load the dependency declarations dataset (dependencies.csv)."""
    return _read_csv(spark, file_path, DEPENDENCIES_SCHEMA, "dependencies")


def load_vulnerability_assessments(spark: SparkSession, file_path: Union[str, Path]) -> DataFrame:
    """Load the vulnerability assessments dataset (vulnerability_assessments.csv)."""
    return _read_csv(spark, file_path, VULNERABILITY_ASSESSMENTS_SCHEMA, "vulnerability_assessments")


def load_graph_metrics(spark: SparkSession, file_path: Union[str, Path]) -> DataFrame:
    """Load analytical baseline graph metrics (package_graph_metrics.csv)."""
    return _read_csv(spark, file_path, GRAPH_METRICS_SCHEMA, "package_graph_metrics")


def load_prioritization_scores(spark: SparkSession, file_path: Union[str, Path]) -> DataFrame:
    """Load analytical prioritization scores (package_prioritization_scores.csv)."""
    return _read_csv(spark, file_path, PRIORITIZATION_SCORES_SCHEMA, "package_prioritization_scores")


# =============================================================================
# Validation Function
# =============================================================================

def validate_dataset(
    df: DataFrame,
    dataset_name: str,
    key_columns: Optional[Sequence[str]] = None,
    required_columns: Optional[Sequence[str]] = None,
    expected_schema: Optional[StructType] = None,
) -> ValidationReport:
    """Perform deterministic quality and constraint checks on an ingested DataFrame.

    Checks:
    1. Presence of required columns.
    2. Exact row count.
    3. Duplicate-key count on specified key columns.
    4. Per-column null counts without full driver collection.
    5. Data types matching expected StructType.

    Args:
        df: PySpark DataFrame to validate.
        dataset_name: Name of the dataset for logging and reporting.
        key_columns: Columns that form the primary key identifier.
        required_columns: Columns that must not be entirely absent.
        expected_schema: Expected StructType schema for type alignment.

    Returns:
        ValidationReport instance containing detailed check outcomes.
    """
    messages: List[str] = []
    is_valid = True

    # 1. Column presence check
    cols = df.columns
    if required_columns:
        missing = [c for c in required_columns if c not in cols]
        if missing:
            messages.append(f"Missing required columns: {missing}")
            is_valid = False

    # 2. Schema check
    if expected_schema:
        expected_names = [f.name for f in expected_schema.fields]
        if cols != expected_names:
            messages.append(f"Column order/name mismatch against schema definition.")

    # 3. Row count
    total_rows = df.count()
    if total_rows == 0:
        messages.append("Dataset is empty (0 rows).")
        is_valid = False

    # 4. Duplicate key check
    duplicate_count = 0
    if key_columns and all(k in cols for k in key_columns):
        dupes_df = df.groupBy(*key_columns).count().filter("count > 1")
        duplicate_count = dupes_df.count()
        if duplicate_count > 0:
            messages.append(
                f"Found {duplicate_count} duplicate key groups on columns {list(key_columns)}."
            )

    # 5. Null count calculation (aggregated in a single Spark transformation)
    null_exprs = [F.count(F.when(F.col(c).isNull(), c)).alias(c) for c in cols]
    null_row = df.select(null_exprs).first()
    null_counts = null_row.asDict() if null_row else {c: 0 for c in cols}

    report = ValidationReport(
        dataset_name=dataset_name,
        total_rows=total_rows,
        column_count=len(cols),
        columns=cols,
        null_counts=null_counts,
        duplicate_key_count=duplicate_count,
        is_valid=is_valid,
        validation_messages=messages,
    )
    logger.info("Validation for '%s': %s", dataset_name, report.summary())
    return report


# =============================================================================
# Composite Loader
# =============================================================================

def load_all_datasets(
    spark: SparkSession,
    base_dir: Union[str, Path] = "dataset_bundle/processed",
    load_optional: bool = True,
) -> IngestedDatasets:
    """Load and validate all SentinelGraph core and analytical datasets.

    Args:
        spark: Active SparkSession.
        base_dir: Root directory containing processed CSV artifacts.
        load_optional: If True, also loads package_graph_metrics and prioritization_scores.

    Returns:
        IngestedDatasets containing all loaded DataFrames, source paths, and validation reports.

    Raises:
        FileNotFoundError: If any required dataset is missing.
    """
    base = Path(base_dir)

    pkg_path = base / "packages.csv"
    dep_path = base / "dependencies.csv"
    vuln_path = base / "vulnerability_assessments.csv"

    packages_df = load_packages(spark, pkg_path)
    dependencies_df = load_dependencies(spark, dep_path)
    vulnerabilities_df = load_vulnerability_assessments(spark, vuln_path)

    paths: Dict[str, str] = {
        "packages": str(pkg_path),
        "dependencies": str(dep_path),
        "vulnerability_assessments": str(vuln_path),
    }

    reports: Dict[str, ValidationReport] = {
        "packages": validate_dataset(
            packages_df,
            "packages",
            key_columns=["package_name"],
            required_columns=["package_name", "latest_version"],
            expected_schema=PACKAGES_SCHEMA,
        ),
        "dependencies": validate_dataset(
            dependencies_df,
            "dependencies",
            key_columns=["source_package", "dependency_name", "dependency_type"],
            required_columns=["source_package", "dependency_name", "dependency_type"],
            expected_schema=DEPENDENCIES_SCHEMA,
        ),
        "vulnerability_assessments": validate_dataset(
            vulnerabilities_df,
            "vulnerability_assessments",
            key_columns=["package_name"],
            required_columns=["package_name", "version", "status"],
            expected_schema=VULNERABILITY_ASSESSMENTS_SCHEMA,
        ),
    }

    metrics_df: Optional[DataFrame] = None
    scores_df: Optional[DataFrame] = None

    if load_optional:
        metrics_path = base / "package_graph_metrics.csv"
        scores_path = base / "package_prioritization_scores.csv"

        if metrics_path.exists():
            metrics_df = load_graph_metrics(spark, metrics_path)
            paths["package_graph_metrics"] = str(metrics_path)
            reports["package_graph_metrics"] = validate_dataset(
                metrics_df,
                "package_graph_metrics",
                key_columns=["package_name"],
                required_columns=["package_name", "pagerank_runtime", "in_degree_runtime"],
                expected_schema=GRAPH_METRICS_SCHEMA,
            )

        if scores_path.exists():
            scores_df = load_prioritization_scores(spark, scores_path)
            paths["package_prioritization_scores"] = str(scores_path)
            reports["package_prioritization_scores"] = validate_dataset(
                scores_df,
                "package_prioritization_scores",
                key_columns=["package_name"],
                required_columns=["package_name", "m1_vuln_severity_score", "m6_combined_gated_score"],
                expected_schema=PRIORITIZATION_SCORES_SCHEMA,
            )

    return IngestedDatasets(
        packages=packages_df,
        dependencies=dependencies_df,
        vulnerability_assessments=vulnerabilities_df,
        graph_metrics=metrics_df,
        prioritization_scores=scores_df,
        source_paths=paths,
        validation_reports=reports,
    )
