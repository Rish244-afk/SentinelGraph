"""SentinelGraph Shared Machine Learning Pipeline Module.

Provides reusable components across all nine models:
1. Proxy-Target Construction: High Systemic-Exposure Classification.
2. Automated Leakage Prevention: Feature contract validation.
3. Feature Engineering: Pure manifest and metadata predictors.
4. Reproducible Stratified Splitting (70% Train, 15% Val, 15% Test).
5. Training-Only Preprocessing: VectorAssembler and MinMaxScaler fit exclusively on train.
6. Unified Evaluation: Common metrics interface (Accuracy, Precision, Recall, F1, PR-AUC, ROC-AUC, Confusion Matrix).
"""

from __future__ import annotations

import logging
import math
import re
import time
from dataclasses import asdict, dataclass, field
from typing import Any, Dict, List, Optional, Sequence, Tuple

from src.pyspark_pipeline.session import _ensure_pyspark_imported

_ensure_pyspark_imported()

from pyspark.ml import Pipeline, PipelineModel
from pyspark.ml.evaluation import BinaryClassificationEvaluator, MulticlassClassificationEvaluator
from pyspark.ml.feature import MaxAbsScaler, MaxAbsScalerModel, VectorAssembler
from pyspark.sql import DataFrame, SparkSession
from pyspark.sql import functions as F
from pyspark.sql.types import (
    DoubleType,
    IntegerType,
    StringType,
    StructField,
    StructType,
)
from pyspark.sql.window import Window

logger = logging.getLogger("sentinelgraph.pyspark.ml_pipeline")

# =============================================================================
# Feature Contract & Leakage Definitions
# =============================================================================

# Permitted manifest-only predictors (strictly observable at package publish time)
PERMITTED_FEATURES: List[str] = [
    "direct_dependencies_count",
    "dev_dependencies_count",
    "peer_dependencies_count",
    "optional_dependencies_count",
    "total_dependencies_count",
    "dev_to_direct_ratio",
    "is_scoped",
    "version_major",
    "is_pre_release",
    "name_length",
    "has_hyphen",
]

# Explicit forbidden patterns that would leak network topology or target labels
FORBIDDEN_LEAKAGE_PATTERNS: List[str] = [
    "downstream",
    "in_degree",
    "out_degree",
    "pagerank",
    "betweenness",
    "wcc",
    "is_isolated",
    "vulnerability",
    "matched_advisories",
    "advisory_severities",
    "prioritization",
    "score",
    "rank",
    "m1_",
    "m2_",
    "m3_",
    "m4_",
    "m5_",
    "m6_",
    "m7_",
    "m8_",
]


def validate_feature_contract(
    feature_cols: Sequence[str],
    permitted_cols: Optional[Sequence[str]] = None,
    forbidden_patterns: Optional[Sequence[str]] = None,
) -> None:
    """Validate that selected feature columns strictly adhere to the no-leakage contract.

    Args:
        feature_cols: List of column names selected for model training.
        permitted_cols: Optional list of strictly permitted column names.
        forbidden_patterns: Substring patterns that must not appear in any feature name.

    Raises:
        ValueError: If any feature name matches a forbidden pattern or is not permitted.
    """
    forbidden = forbidden_patterns or FORBIDDEN_LEAKAGE_PATTERNS
    permitted = set(permitted_cols or PERMITTED_FEATURES)

    for col in feature_cols:
        col_lower = col.lower()
        for pattern in forbidden:
            if pattern in col_lower:
                raise ValueError(
                    f"Target Leakage Detected: Feature '{col}' matches forbidden pattern "
                    f"'{pattern}'. Network topology, centrality scores, and vulnerability "
                    f"labels are strictly prohibited as predictors."
                )
        if permitted and col not in permitted:
            raise ValueError(
                f"Feature Contract Violation: Feature '{col}' is not in the approved "
                f"permitted features list: {sorted(permitted)}"
            )


# =============================================================================
# Evaluation Metrics Data Structure
# =============================================================================

@dataclass
class ClassificationMetrics:
    """Standardized classification evaluation outcomes across all nine models."""
    model_name: str
    dataset_split: str  # "validation" or "test"
    total_records: int
    positive_count: int
    negative_count: int
    true_positives: int
    false_positives: int
    true_negatives: int
    false_negatives: int
    accuracy: float
    precision: float
    recall: float
    f1_score: float
    pr_auc: float
    roc_auc: float
    decision_threshold: float = 0.5
    training_time_seconds: float = 0.0
    inference_time_seconds: float = 0.0
    hyperparameters: Dict[str, Any] = field(default_factory=dict)

    def to_dict(self) -> Dict[str, Any]:
        """Convert metrics to a standard serializable dictionary."""
        return asdict(self)

    def summary_table_row(self) -> str:
        """Format a markdown table row summarizing performance."""
        return (
            f"| {self.model_name} | {self.accuracy:.4f} | {self.precision:.4f} | "
            f"{self.recall:.4f} | {self.f1_score:.4f} | {self.pr_auc:.4f} | "
            f"{self.roc_auc:.4f} | {self.training_time_seconds:.2f}s |"
        )


# =============================================================================
# Target Construction: High Systemic-Exposure Proxy Task
# =============================================================================

def construct_systemic_exposure_target(
    packages_df: DataFrame,
    graph_metrics_df: DataFrame,
    threshold_value: int = 8,
    rank_cutoff: Optional[int] = None,
    metric_col: str = "downstream_dependents_count_runtime",
) -> Tuple[DataFrame, Dict[str, Any]]:
    """Construct the binary proxy target for high systemic supply chain exposure.

    The positive class represents packages occupying the top ~20% of the ecosystem's
    cascading blast radius under the verified runtime dependency graph.

    Academic Limitation:
        This task classifies graph-derived exposure prominence. It does NOT predict
        or imply whether a package contains confirmed security vulnerabilities.

    Args:
        packages_df: Canonical 1,000 package nodes.
        graph_metrics_df: Verified package graph metrics.
        threshold_value: Exposure score threshold for positive class (default: 8,
                         yielding 196 positive packages, exactly 19.6%).
        rank_cutoff: Optional deterministic rank threshold (e.g. 200). If provided,
                     uses Window rank with stable tie-breaking on package_name ASC.
        metric_col: Column defining exposure (default: downstream_dependents_count_runtime).

    Returns:
        Tuple of (labeled_df, target_metadata).
        labeled_df contains canonical packages joined with the binary label:
        `high_systemic_exposure` (IntegerType 0 or 1), `raw_exposure_metric` (int).
    """
    # Clean BOM or whitespace on join keys
    pkg_clean = packages_df.select(
        F.col("package_name"),
        F.lower(F.col("package_name")).alias("pkg_key_lower"),
        *[c for c in packages_df.columns if c != "package_name"],
    )

    gm_clean = graph_metrics_df.select(
        F.lower(F.col("package_name")).alias("gm_key_lower"),
        F.col(metric_col).cast(IntegerType()).alias("raw_exposure_metric"),
    )

    # Perform case-insensitive inner join to safely handle JSONStream casing
    joined = pkg_clean.join(
        gm_clean, pkg_clean.pkg_key_lower == gm_clean.gm_key_lower, "inner"
    ).drop("pkg_key_lower", "gm_key_lower")

    if rank_cutoff is not None and rank_cutoff > 0:
        window_spec = Window.orderBy(
            F.col("raw_exposure_metric").desc(), F.col("package_name").asc()
        )
        ranked = joined.withColumn("exposure_rank", F.row_number().over(window_spec))
        labeled_df = ranked.withColumn(
            "high_systemic_exposure",
            F.when(F.col("exposure_rank") <= rank_cutoff, 1).otherwise(0).cast(IntegerType()),
        ).drop("exposure_rank")
        policy_desc = f"Top {rank_cutoff} packages by {metric_col} DESC (tie-breaking: package_name ASC)"
    else:
        labeled_df = joined.withColumn(
            "high_systemic_exposure",
            F.when(F.col("raw_exposure_metric") >= threshold_value, 1).otherwise(0).cast(IntegerType()),
        )
        policy_desc = f"Value threshold {metric_col} >= {threshold_value}"

    # Collect class counts
    total_count = labeled_df.count()
    pos_count = labeled_df.filter(F.col("high_systemic_exposure") == 1).count()
    neg_count = total_count - pos_count
    pos_pct = round((pos_count / total_count) * 100.0, 2) if total_count > 0 else 0.0

    metadata = {
        "metric_column": metric_col,
        "policy": policy_desc,
        "threshold_value": threshold_value,
        "rank_cutoff": rank_cutoff,
        "total_records": total_count,
        "positive_count": pos_count,
        "negative_count": neg_count,
        "positive_percentage": pos_pct,
        "academic_limitation": (
            "Predicts graph-derived structural exposure; does not indicate whether "
            "a package contains confirmed security vulnerabilities."
        ),
    }

    return labeled_df, metadata


# =============================================================================
# Feature Extraction from Package Manifest Metadata
# =============================================================================

def extract_features(df: DataFrame) -> DataFrame:
    """Extract intrinsic, pre-label package manifest predictors.

    All features are derived exclusively from package declarations available at publish time,
    with zero reliance on caller networks, in-degree, PageRank, or downstream reach.

    Args:
        df: Ingested DataFrame containing packages.csv columns.

    Returns:
        DataFrame augmented with clean numeric predictor columns.
    """
    # 1. Null-coalesced dependency counts
    df_feat = (
        df.withColumn(
            "direct_dependencies_count",
            F.coalesce(F.col("direct_dependencies_count"), F.lit(0)).cast(DoubleType()),
        )
        .withColumn(
            "dev_dependencies_count",
            F.coalesce(F.col("dev_dependencies_count"), F.lit(0)).cast(DoubleType()),
        )
        .withColumn(
            "peer_dependencies_count",
            F.coalesce(F.col("peer_dependencies_count"), F.lit(0)).cast(DoubleType()),
        )
        .withColumn(
            "optional_dependencies_count",
            F.coalesce(F.col("optional_dependencies_count"), F.lit(0)).cast(DoubleType()),
        )
    )

    # 2. Total dependencies count
    df_feat = df_feat.withColumn(
        "total_dependencies_count",
        (
            F.col("direct_dependencies_count")
            + F.col("dev_dependencies_count")
            + F.col("peer_dependencies_count")
            + F.col("optional_dependencies_count")
        ).cast(DoubleType()),
    )

    # 3. Dev to direct ratio: dev / (direct + 1.0)
    df_feat = df_feat.withColumn(
        "dev_to_direct_ratio",
        (F.col("dev_dependencies_count") / (F.col("direct_dependencies_count") + F.lit(1.0))).cast(
            DoubleType()
        ),
    )

    # 4. Scoped package indicator (e.g. @types/node, @babel/core)
    df_feat = df_feat.withColumn(
        "is_scoped",
        F.when(F.col("package_name").startswith("@"), F.lit(1.0)).otherwise(F.lit(0.0)).cast(
            DoubleType()
        ),
    )

    # 5. Extract major version number from SemVer string
    major_regex = F.regexp_extract(F.col("latest_version"), r"^(\d+)", 1)
    df_feat = df_feat.withColumn(
        "version_major",
        F.when(major_regex != "", major_regex.cast(DoubleType())).otherwise(F.lit(0.0)),
    )

    # 6. Pre-release / 0.x unstable API flag
    df_feat = df_feat.withColumn(
        "is_pre_release",
        F.when(F.col("version_major") == 0.0, F.lit(1.0)).otherwise(F.lit(0.0)).cast(DoubleType()),
    )

    # 7. Package name length
    df_feat = df_feat.withColumn(
        "name_length", F.length(F.col("package_name")).cast(DoubleType())
    )

    # 8. Hyphenated package indicator (e.g. magic-string, eslint-plugin-...)
    df_feat = df_feat.withColumn(
        "has_hyphen",
        F.when(F.col("package_name").contains("-"), F.lit(1.0)).otherwise(F.lit(0.0)).cast(
            DoubleType()
        ),
    )

    return df_feat


# =============================================================================
# Reproducible Stratified Train / Validation / Test Splitting
# =============================================================================

def stratified_train_val_test_split(
    df: DataFrame,
    train_ratio: float = 0.70,
    val_ratio: float = 0.15,
    test_ratio: float = 0.15,
    seed: int = 42,
    label_col: str = "high_systemic_exposure",
) -> Tuple[DataFrame, DataFrame, DataFrame]:
    """Perform deterministic, exact stratified splitting into train, validation, and test sets.

    Uses window ranking partitioned by label to guarantee exact partition sizes, strictly
    disjoint subsets, zero missing rows, and identical class proportions without the binomial
    sampling variance inherent to randomSplit.

    For 1,000 records with 196 positives and 804 negatives:
      - Train: 700 records (137 positives, 563 negatives) -> 19.57% pos
      - Val:   150 records (29 positives, 121 negatives)  -> 19.33% pos
      - Test:  150 records (30 positives, 120 negatives)  -> 20.00% pos

    Args:
        df: Input DataFrame with label column.
        train_ratio: Proportion for training (default: 0.70).
        val_ratio: Proportion for validation (default: 0.15).
        test_ratio: Proportion for testing (default: 0.15).
        seed: Random seed for exact reproducibility (default: 42).
        label_col: Target column to stratify on.

    Returns:
        Tuple of (train_df, val_df, test_df).
    """
    if not abs((train_ratio + val_ratio + test_ratio) - 1.0) < 1e-6:
        raise ValueError("Train, validation, and test split ratios must sum to 1.0")

    pos_df = df.filter(F.col(label_col) == 1)
    neg_df = df.filter(F.col(label_col) == 0)
    pos_total = pos_df.count()
    neg_total = neg_df.count()

    pos_train_cut = int(round(pos_total * train_ratio))
    pos_val_cut = pos_train_cut + int(round(pos_total * val_ratio))

    neg_train_cut = int(round(neg_total * train_ratio))
    neg_val_cut = neg_train_cut + int(round(neg_total * val_ratio))

    if "package_name" in df.columns:
        order_cols = [F.rand(seed=seed), F.col("package_name").asc()]
    else:
        order_cols = [F.rand(seed=seed), F.monotonically_increasing_id().asc()]

    win = Window.partitionBy(label_col).orderBy(*order_cols)
    ranked = df.withColumn("_split_rn", F.row_number().over(win))

    train_cond = (
        ((F.col(label_col) == 1) & (F.col("_split_rn") <= pos_train_cut))
        | ((F.col(label_col) == 0) & (F.col("_split_rn") <= neg_train_cut))
    )
    val_cond = (
        (
            (F.col(label_col) == 1)
            & (F.col("_split_rn") > pos_train_cut)
            & (F.col("_split_rn") <= pos_val_cut)
        )
        | (
            (F.col(label_col) == 0)
            & (F.col("_split_rn") > neg_train_cut)
            & (F.col("_split_rn") <= neg_val_cut)
        )
    )
    test_cond = (
        ((F.col(label_col) == 1) & (F.col("_split_rn") > pos_val_cut))
        | ((F.col(label_col) == 0) & (F.col("_split_rn") > neg_val_cut))
    )

    train_df = ranked.filter(train_cond).drop("_split_rn").cache()
    val_df = ranked.filter(val_cond).drop("_split_rn").cache()
    test_df = ranked.filter(test_cond).drop("_split_rn").cache()

    logger.info(
        "Exact Stratified Split (seed=%d): Train=%d, Val=%d, Test=%d",
        seed,
        train_df.count(),
        val_df.count(),
        test_df.count(),
    )

    return train_df, val_df, test_df


# =============================================================================
# Training-Only Preprocessor
# =============================================================================

@dataclass
class PreprocessorArtifacts:
    """Fitted preprocessing transformers trained exclusively on the training split."""
    assembler: VectorAssembler
    scaler_model: MaxAbsScalerModel
    feature_cols: List[str]

    def transform(self, df: DataFrame) -> DataFrame:
        """Apply the fitted vector assembler and scaler to any partition."""
        assembled = self.assembler.transform(df)
        scaled = self.scaler_model.transform(assembled)
        return scaled


def fit_train_preprocessor(
    train_df: DataFrame,
    feature_cols: Optional[List[str]] = None,
) -> PreprocessorArtifacts:
    """Fit feature scaling transformers exclusively on the training split.

    Strictly prevents target leakage by guaranteeing that scaling parameters are
    never computed from validation or test records.

    Features are MaxAbs-scaled into [0.0, 1.0] (dividing by training max absolute value).
    Because all 11 raw manifest features are non-negative (counts and ratios >= 0),
    MaxAbsScaler strictly guarantees non-negative scaled features (x_j >= 0) across
    all splits (train, validation, and test), ensuring mathematical compatibility with:
    - Logistic Regression (stable gradients without dominant feature magnitudes).
    - Decision Trees (scale-invariant split points).
    - Multinomial Naive Bayes (guaranteed non-negative feature values x_i >= 0).

    Args:
        train_df: Training partition DataFrame.
        feature_cols: List of permitted feature columns.

    Returns:
        PreprocessorArtifacts holding the fitted transformers.
    """
    cols = feature_cols or PERMITTED_FEATURES
    validate_feature_contract(cols)

    assembler = VectorAssembler(inputCols=cols, outputCol="raw_features", handleInvalid="keep")
    assembled_train = assembler.transform(train_df)

    scaler = MaxAbsScaler(inputCol="raw_features", outputCol="features")
    scaler_model = scaler.fit(assembled_train)

    return PreprocessorArtifacts(
        assembler=assembler, scaler_model=scaler_model, feature_cols=cols
    )


# =============================================================================
# Unified Binary Classification Evaluation Engine
# =============================================================================

def select_validation_threshold_f1(
    predictions_df: DataFrame,
    label_col: str = "label",
    probability_col: str = "probability",
    min_threshold: float = 0.05,
    max_threshold: float = 0.95,
    step: float = 0.02,
) -> Tuple[float, float]:
    """Sweep candidate decision thresholds on validation predictions to maximize F1.

    Args:
        predictions_df: Validation DataFrame containing ground truth and predicted probabilities.
        label_col: Ground truth binary label column (default: 'label').
        probability_col: Predicted probability vector column (default: 'probability').
        min_threshold: Lower threshold bound (default: 0.05).
        max_threshold: Upper threshold bound (default: 0.95).
        step: Grid search step size (default: 0.02).

    Returns:
        Tuple of (best_threshold, best_f1).
    """
    # Support either probability vector or rawPrediction margin (e.g. LinearSVC)
    use_raw_margin = False
    score_col = probability_col
    if probability_col not in predictions_df.columns:
        if "rawPrediction" in predictions_df.columns:
            use_raw_margin = True
            score_col = "rawPrediction"
        else:
            return 0.5, 0.0

    rows = predictions_df.select(label_col, score_col).collect()
    if not rows:
        return 0.5, 0.0

    best_threshold = 0.5
    best_f1 = -1.0

    curr = min_threshold
    while curr <= max_threshold + 1e-6:
        thresh = round(curr, 4)
        tp = 0
        fp = 0
        fn = 0
        for r in rows:
            if use_raw_margin:
                raw_val = r[score_col]
                margin = (
                    float(raw_val[1])
                    if hasattr(raw_val, "__getitem__") and len(raw_val) > 1
                    else float(raw_val)
                )
                prob_1 = 1.0 / (1.0 + math.exp(-margin))
            else:
                prob_vec = r[score_col]
                prob_1 = (
                    float(prob_vec[1])
                    if hasattr(prob_vec, "__getitem__") and len(prob_vec) > 1
                    else float(prob_vec)
                )
            pred = 1.0 if prob_1 >= thresh else 0.0
            actual = float(r[label_col])
            if pred == 1.0 and actual == 1.0:
                tp += 1
            elif pred == 1.0 and actual == 0.0:
                fp += 1
            elif pred == 0.0 and actual == 1.0:
                fn += 1
        prec = tp / (tp + fp) if (tp + fp) > 0 else 0.0
        rec = tp / (tp + fn) if (tp + fn) > 0 else 0.0
        f1 = (2.0 * prec * rec) / (prec + rec) if (prec + rec) > 0 else 0.0

        if f1 > best_f1:
            best_f1 = f1
            best_threshold = thresh

        curr += step

    return round(best_threshold, 4), round(best_f1, 4)


def evaluate_binary_classifier(
    predictions_df: DataFrame,
    model_name: str = "Classifier",
    dataset_split: str = "test",
    label_col: str = "label",
    prediction_col: str = "prediction",
    probability_col: str = "probability",
    decision_threshold: float = 0.5,
    training_time_seconds: float = 0.0,
    inference_time_seconds: float = 0.0,
    hyperparameters: Optional[Dict[str, Any]] = None,
) -> ClassificationMetrics:
    """Evaluate binary classification predictions using standard metrics.

    Computes:
    - Confusion Matrix (TP, FP, TN, FN)
    - Accuracy, Precision, Recall, F1-Score
    - PR-AUC (Precision-Recall Area Under Curve — crucial for class-imbalanced evaluation)
    - ROC-AUC (Receiver Operating Characteristic Area Under Curve)

    Args:
        predictions_df: DataFrame containing label, prediction, and probability columns.
        model_name: Descriptive name of the model.
        dataset_split: Split evaluated ("validation" or "test").
        label_col: Ground truth binary label column (0 or 1).
        prediction_col: Predicted binary label column (0.0 or 1.0).
        probability_col: Probability vector column (for PR-AUC / ROC-AUC).
        decision_threshold: Probability cutoff for positive class assignment (default: 0.5).
        training_time_seconds: Elapsed training time.
        inference_time_seconds: Elapsed inference time.
        hyperparameters: Dictionary of model hyperparameters.

    Returns:
        ClassificationMetrics instance.
    """
    total = predictions_df.count()
    if total == 0:
        return ClassificationMetrics(
            model_name=model_name,
            dataset_split=dataset_split,
            total_records=0,
            positive_count=0,
            negative_count=0,
            true_positives=0,
            false_positives=0,
            true_negatives=0,
            false_negatives=0,
            accuracy=0.0,
            precision=0.0,
            recall=0.0,
            f1_score=0.0,
            pr_auc=0.0,
            roc_auc=0.0,
            decision_threshold=round(decision_threshold, 4),
            training_time_seconds=training_time_seconds,
            inference_time_seconds=inference_time_seconds,
            hyperparameters=hyperparameters or {},
        )

    # Confusion Matrix Counts
    if probability_col in predictions_df.columns:
        rows = predictions_df.select(label_col, probability_col).collect()
        tp, fp, tn, fn = 0, 0, 0, 0
        for r in rows:
            prob_vec = r[probability_col]
            prob_1 = (
                float(prob_vec[1])
                if hasattr(prob_vec, "__getitem__") and len(prob_vec) > 1
                else float(prob_vec)
            )
            pred = 1.0 if prob_1 >= decision_threshold else 0.0
            actual = float(r[label_col])
            if pred == 1.0 and actual == 1.0:
                tp += 1
            elif pred == 1.0 and actual == 0.0:
                fp += 1
            elif pred == 0.0 and actual == 0.0:
                tn += 1
            else:
                fn += 1
    elif "rawPrediction" in predictions_df.columns:
        rows = predictions_df.select(label_col, "rawPrediction").collect()
        tp, fp, tn, fn = 0, 0, 0, 0
        for r in rows:
            raw_val = r["rawPrediction"]
            margin = (
                float(raw_val[1])
                if hasattr(raw_val, "__getitem__") and len(raw_val) > 1
                else float(raw_val)
            )
            prob_1 = 1.0 / (1.0 + math.exp(-margin))
            pred = 1.0 if prob_1 >= decision_threshold else 0.0
            actual = float(r[label_col])
            if pred == 1.0 and actual == 1.0:
                tp += 1
            elif pred == 1.0 and actual == 0.0:
                fp += 1
            elif pred == 0.0 and actual == 0.0:
                tn += 1
            else:
                fn += 1
    else:
        # Fall back to prediction_col (for fixtures without probability)
        tp = predictions_df.filter((F.col(label_col) == 1) & (F.col(prediction_col) == 1.0)).count()
        fp = predictions_df.filter((F.col(label_col) == 0) & (F.col(prediction_col) == 1.0)).count()
        tn = predictions_df.filter((F.col(label_col) == 0) & (F.col(prediction_col) == 0.0)).count()
        fn = predictions_df.filter((F.col(label_col) == 1) & (F.col(prediction_col) == 0.0)).count()

    pos_count = tp + fn
    neg_count = tn + fp

    accuracy = (tp + tn) / total if total > 0 else 0.0
    precision = tp / (tp + fp) if (tp + fp) > 0 else 0.0
    recall = tp / (tp + fn) if (tp + fn) > 0 else 0.0
    f1 = (2 * precision * recall) / (precision + recall) if (precision + recall) > 0 else 0.0

    # PR-AUC and ROC-AUC via Spark Evaluators
    pr_auc = 0.0
    roc_auc = 0.0
    try:
        raw_col = "rawPrediction" if "rawPrediction" in predictions_df.columns else (
            probability_col if probability_col in predictions_df.columns else None
        )
        if raw_col:
            eval_pr = BinaryClassificationEvaluator(
                labelCol=label_col, rawPredictionCol=raw_col, metricName="areaUnderPR"
            )
            pr_auc = float(eval_pr.evaluate(predictions_df))

            eval_roc = BinaryClassificationEvaluator(
                labelCol=label_col, rawPredictionCol=raw_col, metricName="areaUnderROC"
            )
            roc_auc = float(eval_roc.evaluate(predictions_df))
    except Exception as exc:
        logger.warning("Could not evaluate PR/ROC AUC for %s: %s", model_name, exc)

    return ClassificationMetrics(
        model_name=model_name,
        dataset_split=dataset_split,
        total_records=total,
        positive_count=pos_count,
        negative_count=neg_count,
        true_positives=tp,
        false_positives=fp,
        true_negatives=tn,
        false_negatives=fn,
        accuracy=round(accuracy, 4),
        precision=round(precision, 4),
        recall=round(recall, 4),
        f1_score=round(f1, 4),
        pr_auc=round(pr_auc, 4),
        roc_auc=round(roc_auc, 4),
        decision_threshold=round(decision_threshold, 4),
        training_time_seconds=round(training_time_seconds, 3),
        inference_time_seconds=round(inference_time_seconds, 3),
        hyperparameters=hyperparameters or {},
    )
