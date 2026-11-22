"""SentinelGraph Member 2 Supervised Learning Classifiers.

Implements Member 2's three genuine machine learning models:
  4. Model 4 — Linear Support Vector Machine (LinearSVC, Maximum-Margin Hyperplane)
  5. Model 5 — Random Forest Classifier (Bootstrap Aggregation Ensemble of Decision Trees)
  6. Model 6 — Gradient-Boosted Trees Classifier (Sequential Functional Gradient Boosting)

All models adhere to the strict shared evaluation contract, using the exact same
proxy-exposure target, feature contract, and stratified 700/150/150 train/val/test partitions.
"""

from __future__ import annotations

import logging
import math
import time
from dataclasses import dataclass
from typing import Any, Dict, List, Optional, Tuple

from src.pyspark_pipeline.session import _ensure_pyspark_imported

_ensure_pyspark_imported()

from pyspark.ml.classification import (
    GBTClassificationModel,
    GBTClassifier,
    LinearSVC,
    LinearSVCModel,
    RandomForestClassificationModel,
    RandomForestClassifier,
)
from pyspark.sql import DataFrame
from pyspark.sql import functions as F

from src.pyspark_pipeline.ml_pipeline import (
    ClassificationMetrics,
    evaluate_binary_classifier,
    select_validation_threshold_f1,
)

logger = logging.getLogger("sentinelgraph.pyspark.member2_models")


# =============================================================================
# Model 4: Linear Support Vector Machine (LinearSVC)
# =============================================================================

class Member2LinearSVC:
    """Model 4: Linear Support Vector Machine (LinearSVC).

    Mathematical Formulation:
        Finds the maximum-margin hyperplane w^T x + b = 0 that separates high-exposure
        from baseline-exposure packages. Solves soft-margin hinge loss optimization:
            min_{w, b} 0.5 * ||w||_2^2 + C * sum_i max(0, 1 - y_i (w^T x_i + b))
        where C = 1 / (regParam * N).

    Decision Scores & Thresholding:
        Spark's LinearSVC outputs rawPrediction = [-margin, +margin], where margin = w^T x + b.
        Standard sigmoid calibration maps raw margin to probability:
            p(y=1|x) = 1.0 / (1.0 + exp(-margin))
        At the default decision threshold 0.5, p >= 0.5 <==> margin >= 0 (the exact SVM boundary).
        Validation threshold tuning sweeps tau* on the sigmoid probability to maximize F1.

    Hyperparameters:
        maxIter (int): Maximum L-BFGS optimization iterations (default: 100).
        regParam (float): Regularization parameter (default: 0.01).
        standardization (bool): Whether to standardize features before fitting (default: True).
        threshold (float): Raw decision margin threshold (default: 0.0).
    """

    def __init__(
        self,
        max_iter: int = 100,
        reg_param: float = 0.01,
        standardization: bool = True,
        threshold: float = 0.0,
    ) -> None:
        self.max_iter = max_iter
        self.reg_param = reg_param
        self.standardization = standardization
        self.threshold = threshold
        self.model: Optional[LinearSVCModel] = None
        self.training_time_seconds: float = 0.0

    @property
    def hyperparameters(self) -> Dict[str, Any]:
        return {
            "model_type": "LinearSVC",
            "maxIter": self.max_iter,
            "regParam": self.reg_param,
            "standardization": self.standardization,
            "threshold": self.threshold,
        }

    def fit(self, train_df: DataFrame) -> Member2LinearSVC:
        """Fit LinearSVC on the training partition."""
        svc = LinearSVC(
            featuresCol="features",
            labelCol="label",
            predictionCol="prediction",
            rawPredictionCol="rawPrediction",
            maxIter=self.max_iter,
            regParam=self.reg_param,
            standardization=self.standardization,
            threshold=self.threshold,
        )
        t0 = time.time()
        self.model = svc.fit(train_df)
        self.training_time_seconds = time.time() - t0
        logger.info("Fitted LinearSVC in %.3fs", self.training_time_seconds)
        return self

    def predict(self, df: DataFrame) -> Tuple[DataFrame, float]:
        """Generate predictions, calibrate margin scores to probabilities, and measure latency."""
        if self.model is None:
            raise RuntimeError("Cannot predict: LinearSVCModel has not been fitted.")
        t0 = time.time()
        preds = self.model.transform(df)

        import math
        from pyspark.ml.linalg import Vectors, VectorUDT
        from pyspark.sql.functions import udf

        def _margin_to_prob(raw_val):
            margin = (
                float(raw_val[1])
                if hasattr(raw_val, "__getitem__") and len(raw_val) > 1
                else float(raw_val)
            )
            # Clip margin to prevent numerical overflow in exp(-margin)
            clamped = max(min(margin, 50.0), -50.0)
            p1 = 1.0 / (1.0 + math.exp(-clamped))
            return Vectors.dense([1.0 - p1, p1])

        margin_to_prob_udf = udf(_margin_to_prob, VectorUDT())
        preds = preds.withColumn("probability", margin_to_prob_udf(F.col("rawPrediction")))
        _ = preds.count()
        inference_time = time.time() - t0
        return preds, inference_time

    def evaluate(
        self, df: DataFrame, split_name: str = "test", decision_threshold: float = 0.5
    ) -> Tuple[ClassificationMetrics, DataFrame]:
        """Generate predictions and evaluate metrics."""
        preds, inf_time = self.predict(df)
        metrics = evaluate_binary_classifier(
            preds,
            model_name="Model 4: Linear SVM",
            dataset_split=split_name,
            probability_col="probability",  # Will fall back to rawPrediction margin seamlessly
            decision_threshold=decision_threshold,
            training_time_seconds=self.training_time_seconds,
            inference_time_seconds=inf_time,
            hyperparameters=self.hyperparameters,
        )
        return metrics, preds


# =============================================================================
# Model 5: Random Forest Classifier
# =============================================================================

class Member2RandomForest:
    """Model 5: Random Forest Classifier.

    Mathematical Formulation:
        Ensemble of B randomized bootstrap decision trees. For an input x, each tree
        T_b predicts a class distribution; the forest aggregates predictions:
            P(y = c | x) = (1 / B) * sum_{b=1}^B P_{T_b}(y = c | x)
        At each split, a random subset of m = sqrt(d) features is considered, decorrelating
        the individual trees and substantially reducing prediction variance.

    Hyperparameters:
        numTrees (int): Number of decision trees in the ensemble (default: 50).
        maxDepth (int): Maximum depth per tree to prevent overfitting (default: 5).
        featureSubsetStrategy (str): Feature sampling strategy (default: 'auto' -> sqrt(d)).
        seed (int): Reproducibility seed (default: 42).
    """

    def __init__(
        self,
        num_trees: int = 50,
        max_depth: int = 5,
        feature_subset_strategy: str = "auto",
        seed: int = 42,
    ) -> None:
        self.num_trees = num_trees
        self.max_depth = max_depth
        self.feature_subset_strategy = feature_subset_strategy
        self.seed = seed
        self.model: Optional[RandomForestClassificationModel] = None
        self.training_time_seconds: float = 0.0

    @property
    def hyperparameters(self) -> Dict[str, Any]:
        return {
            "model_type": "RandomForestClassifier",
            "numTrees": self.num_trees,
            "maxDepth": self.max_depth,
            "featureSubsetStrategy": self.feature_subset_strategy,
            "seed": self.seed,
        }

    def fit(self, train_df: DataFrame) -> Member2RandomForest:
        """Fit Random Forest on the training partition."""
        rf = RandomForestClassifier(
            featuresCol="features",
            labelCol="label",
            predictionCol="prediction",
            probabilityCol="probability",
            rawPredictionCol="rawPrediction",
            numTrees=self.num_trees,
            maxDepth=self.max_depth,
            featureSubsetStrategy=self.feature_subset_strategy,
            seed=self.seed,
        )
        t0 = time.time()
        self.model = rf.fit(train_df)
        self.training_time_seconds = time.time() - t0
        logger.info("Fitted Random Forest in %.3fs", self.training_time_seconds)
        return self

    def predict(self, df: DataFrame) -> Tuple[DataFrame, float]:
        """Generate predictions and measure inference duration."""
        if self.model is None:
            raise RuntimeError("Cannot predict: RandomForestClassificationModel has not been fitted.")
        t0 = time.time()
        preds = self.model.transform(df)
        _ = preds.count()
        inference_time = time.time() - t0
        return preds, inference_time

    def evaluate(
        self, df: DataFrame, split_name: str = "test", decision_threshold: float = 0.5
    ) -> Tuple[ClassificationMetrics, DataFrame]:
        """Generate predictions and evaluate metrics."""
        preds, inf_time = self.predict(df)
        metrics = evaluate_binary_classifier(
            preds,
            model_name="Model 5: Random Forest",
            dataset_split=split_name,
            decision_threshold=decision_threshold,
            training_time_seconds=self.training_time_seconds,
            inference_time_seconds=inf_time,
            hyperparameters=self.hyperparameters,
        )
        return metrics, preds


# =============================================================================
# Model 6: Gradient-Boosted Trees Classifier (GBTClassifier)
# =============================================================================

class Member2GBT:
    """Model 6: Gradient-Boosted Trees Classifier (GBTClassifier).

    Mathematical Formulation:
        Sequential additive ensemble that minimizes logistic loss in function space.
        At iteration m, computes the negative gradient (pseudo-residuals) of the loss:
            r_{im} = - [ d L(y_i, F_{m-1}(x_i)) / d F_{m-1}(x_i) ] = y_i - p_{m-1}(x_i)
        Fits a regression tree h_m(x) to pseudo-residuals and updates the model:
            F_m(x) = F_{m-1}(x) + eta * h_m(x)
        where eta is the learning rate (stepSize).

    Hyperparameters:
        maxIter (int): Number of sequential boosting iterations (default: 30).
        maxDepth (int): Maximum depth per base tree (default: 5).
        stepSize (float): Learning rate shrinkage factor (default: 0.1).
        seed (int): Reproducibility seed (default: 42).
    """

    def __init__(
        self,
        max_iter: int = 30,
        max_depth: int = 5,
        step_size: float = 0.1,
        seed: int = 42,
    ) -> None:
        self.max_iter = max_iter
        self.max_depth = max_depth
        self.step_size = step_size
        self.seed = seed
        self.model: Optional[GBTClassificationModel] = None
        self.training_time_seconds: float = 0.0

    @property
    def hyperparameters(self) -> Dict[str, Any]:
        return {
            "model_type": "GBTClassifier",
            "maxIter": self.max_iter,
            "maxDepth": self.max_depth,
            "stepSize": self.step_size,
            "seed": self.seed,
        }

    def fit(self, train_df: DataFrame) -> Member2GBT:
        """Fit GBT on the training partition."""
        gbt = GBTClassifier(
            featuresCol="features",
            labelCol="label",
            predictionCol="prediction",
            maxIter=self.max_iter,
            maxDepth=self.max_depth,
            stepSize=self.step_size,
            seed=self.seed,
        )
        t0 = time.time()
        self.model = gbt.fit(train_df)
        self.training_time_seconds = time.time() - t0
        logger.info("Fitted GBT in %.3fs", self.training_time_seconds)
        return self

    def predict(self, df: DataFrame) -> Tuple[DataFrame, float]:
        """Generate predictions and measure inference duration."""
        if self.model is None:
            raise RuntimeError("Cannot predict: GBTClassificationModel has not been fitted.")
        t0 = time.time()
        preds = self.model.transform(df)
        _ = preds.count()
        inference_time = time.time() - t0
        return preds, inference_time

    def evaluate(
        self, df: DataFrame, split_name: str = "test", decision_threshold: float = 0.5
    ) -> Tuple[ClassificationMetrics, DataFrame]:
        """Generate predictions and evaluate metrics."""
        preds, inf_time = self.predict(df)
        metrics = evaluate_binary_classifier(
            preds,
            model_name="Model 6: Gradient-Boosted Trees",
            dataset_split=split_name,
            decision_threshold=decision_threshold,
            training_time_seconds=self.training_time_seconds,
            inference_time_seconds=inf_time,
            hyperparameters=self.hyperparameters,
        )
        return metrics, preds


# =============================================================================
# Member 2 Comprehensive Experiment Runner
# =============================================================================

@dataclass
class Member2ExperimentResults:
    """Container holding metrics and prediction DataFrames for Member 2 models."""
    metrics: List[ClassificationMetrics]
    linear_svc_preds: DataFrame
    random_forest_preds: DataFrame
    gbt_preds: DataFrame
    linear_svc_metrics_default: ClassificationMetrics
    linear_svc_metrics_tuned: ClassificationMetrics
    random_forest_metrics_default: ClassificationMetrics
    random_forest_metrics_tuned: ClassificationMetrics
    gbt_metrics_default: ClassificationMetrics
    gbt_metrics_tuned: ClassificationMetrics
    selected_thresholds: Dict[str, float]


def train_and_evaluate_member2_models(
    train_df: DataFrame,
    val_df: DataFrame,
    test_df: DataFrame,
) -> Member2ExperimentResults:
    """Train Member 2's three models and evaluate under both default and tuned thresholds.

    Workflow:
      1. Train Model 4 (LinearSVC), Model 5 (RandomForest), Model 6 (GBT) on train_df.
      2. Generate validation predictions and evaluate at default threshold 0.50.
      3. Sweep candidate thresholds on validation partition to find tau* that maximizes F1.
      4. Freeze tau* and evaluate on held-out test_df at both default 0.50 and tau*.
      5. Verify zero test-set leakage: test labels are never accessed during threshold selection.

    Args:
        train_df: Preprocessed training partition (700 rows).
        val_df: Preprocessed validation partition (150 rows).
        test_df: Preprocessed test partition (150 rows).

    Returns:
        Member2ExperimentResults containing all metrics and predictions.
    """
    logger.info("--- Fitting Member 2 Model 4: Linear Support Vector Machine ---")
    svc = Member2LinearSVC().fit(train_df)
    val_svc_raw, _ = svc.predict(val_df)
    svc_thresh, svc_val_f1 = select_validation_threshold_f1(val_svc_raw)
    logger.info("Model 4 LinearSVC: validation-tuned threshold tau* = %.4f (Val F1: %.4f)", svc_thresh, svc_val_f1)
    svc_val_default, _ = svc.evaluate(val_df, split_name="validation", decision_threshold=0.5)
    svc_test_default, svc_test_preds = svc.evaluate(test_df, split_name="test_default_thresh", decision_threshold=0.5)
    svc_test_tuned, _ = svc.evaluate(test_df, split_name="test_val_tuned_thresh", decision_threshold=svc_thresh)

    logger.info("--- Fitting Member 2 Model 5: Random Forest Classifier ---")
    rf = Member2RandomForest().fit(train_df)
    val_rf_raw, _ = rf.predict(val_df)
    rf_thresh, rf_val_f1 = select_validation_threshold_f1(val_rf_raw)
    logger.info("Model 5 Random Forest: validation-tuned threshold tau* = %.4f (Val F1: %.4f)", rf_thresh, rf_val_f1)
    rf_val_default, _ = rf.evaluate(val_df, split_name="validation", decision_threshold=0.5)
    rf_test_default, rf_test_preds = rf.evaluate(test_df, split_name="test_default_thresh", decision_threshold=0.5)
    rf_test_tuned, _ = rf.evaluate(test_df, split_name="test_val_tuned_thresh", decision_threshold=rf_thresh)

    logger.info("--- Fitting Member 2 Model 6: Gradient-Boosted Trees Classifier ---")
    gbt = Member2GBT().fit(train_df)
    val_gbt_raw, _ = gbt.predict(val_df)
    gbt_thresh, gbt_val_f1 = select_validation_threshold_f1(val_gbt_raw)
    logger.info("Model 6 GBT: validation-tuned threshold tau* = %.4f (Val F1: %.4f)", gbt_thresh, gbt_val_f1)
    gbt_val_default, _ = gbt.evaluate(val_df, split_name="validation", decision_threshold=0.5)
    gbt_test_default, gbt_test_preds = gbt.evaluate(test_df, split_name="test_default_thresh", decision_threshold=0.5)
    gbt_test_tuned, _ = gbt.evaluate(test_df, split_name="test_val_tuned_thresh", decision_threshold=gbt_thresh)

    all_metrics = [
        svc_val_default,
        svc_test_default,
        svc_test_tuned,
        rf_val_default,
        rf_test_default,
        rf_test_tuned,
        gbt_val_default,
        gbt_test_default,
        gbt_test_tuned,
    ]

    selected_thresholds = {
        "Model 4: Linear SVM": svc_thresh,
        "Model 5: Random Forest": rf_thresh,
        "Model 6: Gradient-Boosted Trees": gbt_thresh,
    }

    return Member2ExperimentResults(
        metrics=all_metrics,
        linear_svc_preds=svc_test_preds,
        random_forest_preds=rf_test_preds,
        gbt_preds=gbt_test_preds,
        linear_svc_metrics_default=svc_test_default,
        linear_svc_metrics_tuned=svc_test_tuned,
        random_forest_metrics_default=rf_test_default,
        random_forest_metrics_tuned=rf_test_tuned,
        gbt_metrics_default=gbt_test_default,
        gbt_metrics_tuned=gbt_test_tuned,
        selected_thresholds=selected_thresholds,
    )
