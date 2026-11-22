"""SentinelGraph PySpark Pipeline Package.

Provides a modular, reproducible PySpark foundation for large-scale dependency
graph analytics and software supply chain risk prioritization.

Submodules:
    session: Reusable SparkSession initialization and lifecycle management.
    ingestion: Schema-anchored ingestion and validation of canonical datasets.
"""

from src.pyspark_pipeline.session import (
    _ensure_pyspark_imported,
    get_spark_session,
    stop_spark_session,
    is_colab_environment,
)

# Ensure PySpark is importable before importing modules that depend on pyspark.sql
_ensure_pyspark_imported()

from src.pyspark_pipeline.ingestion import (
    load_all_datasets,
    validate_dataset,
    PACKAGES_SCHEMA,
    DEPENDENCIES_SCHEMA,
    VULNERABILITY_ASSESSMENTS_SCHEMA,
    GRAPH_METRICS_SCHEMA,
    PRIORITIZATION_SCORES_SCHEMA,
    IngestedDatasets,
    ValidationReport,
)
from src.pyspark_pipeline.graph_analytics import (
    compute_in_degree,
    compute_pagerank,
    compute_downstream_reachability,
    run_all_graph_analytics,
    GraphAnalyticsResult,
    IN_DEGREE_SCHEMA,
    PAGERANK_SCHEMA,
    REACHABILITY_SCHEMA,
)

from src.pyspark_pipeline.ml_pipeline import (
    PERMITTED_FEATURES,
    FORBIDDEN_LEAKAGE_PATTERNS,
    ClassificationMetrics,
    validate_feature_contract,
    construct_systemic_exposure_target,
    extract_features,
    stratified_train_val_test_split,
    fit_train_preprocessor,
    evaluate_binary_classifier,
)
from src.pyspark_pipeline.member1_models import (
    Member1LogisticRegression,
    Member1DecisionTree,
    Member1NaiveBayes,
    Member1ExperimentResults,
    train_and_evaluate_member1_models,
)

__all__ = [
    "get_spark_session",
    "stop_spark_session",
    "is_colab_environment",
    "load_all_datasets",
    "validate_dataset",
    "PACKAGES_SCHEMA",
    "DEPENDENCIES_SCHEMA",
    "VULNERABILITY_ASSESSMENTS_SCHEMA",
    "GRAPH_METRICS_SCHEMA",
    "PRIORITIZATION_SCORES_SCHEMA",
    "IngestedDatasets",
    "ValidationReport",
    "compute_in_degree",
    "compute_pagerank",
    "compute_downstream_reachability",
    "run_all_graph_analytics",
    "GraphAnalyticsResult",
    "IN_DEGREE_SCHEMA",
    "PAGERANK_SCHEMA",
    "REACHABILITY_SCHEMA",
    "PERMITTED_FEATURES",
    "FORBIDDEN_LEAKAGE_PATTERNS",
    "ClassificationMetrics",
    "validate_feature_contract",
    "construct_systemic_exposure_target",
    "extract_features",
    "stratified_train_val_test_split",
    "fit_train_preprocessor",
    "evaluate_binary_classifier",
    "Member1LogisticRegression",
    "Member1DecisionTree",
    "Member1NaiveBayes",
    "Member1ExperimentResults",
    "train_and_evaluate_member1_models",
]
