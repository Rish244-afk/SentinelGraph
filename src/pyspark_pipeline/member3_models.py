"""SentinelGraph Rishhav T (Team 21) Supervised Learning Classifiers.

Implements Rishhav T's three genuine machine learning models:
  7. Model 7 — Multilayer Perceptron Classifier (MLP, Feedforward Deep Neural Network)
  8. Model 8 — XGBoost Classifier (Extreme Gradient Tree Boosting)
  9. Model 9 — LightGBM Classifier (Light Gradient Boosting Machine)

All models adhere to the strict shared evaluation contract, using the exact same
proxy-exposure target, feature contract, and stratified 700/150/150 train/val/test partitions.
"""

from __future__ import annotations

import logging
import time
from dataclasses import dataclass
from typing import Any, Dict, List, Optional, Tuple

from src.pyspark_pipeline.session import _ensure_pyspark_imported

_ensure_pyspark_imported()

from pyspark.ml.classification import (
    MultilayerPerceptronClassificationModel,
    MultilayerPerceptronClassifier,
)
from pyspark.sql import DataFrame
from pyspark.sql import functions as F

from src.pyspark_pipeline.ml_pipeline import (
    ClassificationMetrics,
    evaluate_binary_classifier,
    select_validation_threshold_f1,
)

logger = logging.getLogger("sentinelgraph.pyspark.member3_models")


# =============================================================================
# Model 7: Multilayer Perceptron Classifier (PySpark Native MLlib)
# =============================================================================

class Member3MultilayerPerceptron:
    """Model 7: Multilayer Perceptron Classifier (MLP).

    Mathematical Formulation:
        Feedforward artificial neural network consisting of an input layer (11 manifest features),
        two hidden layers with sigmoid activations, and a softmax output layer (2 classes).
        Forward propagation:
            h^{(1)} = sigma( W^{(1)} x + b^{(1)} ),   W^{(1)} in R^{16 x 11}
            h^{(2)} = sigma( W^{(2)} h^{(1)} + b^{(2)} ),   W^{(2)} in R^{8 x 16}
            z = W^{(3)} h^{(2)} + b^{(3)},   W^{(3)} in R^{2 x 8}
            P(y = c | x) = exp(z_c) / (exp(z_0) + exp(z_1))
        Minimizes cross-entropy loss via L-BFGS optimization over mini-blocks.

    Hyperparameters:
        layers (List[int]): Layer topology [input=11, hidden1=16, hidden2=8, output=2].
        maxIter (int): Maximum L-BFGS optimization iterations (default: 100).
        blockSize (int): Mini-batch block size for stacked input vectors (default: 128).
        seed (int): Reproducibility seed (default: 42).
    """

    def __init__(
        self,
        layers: Optional[List[int]] = None,
        max_iter: int = 100,
        block_size: int = 128,
        seed: int = 42,
    ) -> None:
        self.layers = layers or [11, 16, 8, 2]
        self.max_iter = max_iter
        self.block_size = block_size
        self.seed = seed
        self.model: Optional[MultilayerPerceptronClassificationModel] = None
        self.training_time_seconds: float = 0.0

    @property
    def hyperparameters(self) -> Dict[str, Any]:
        return {
            "model_type": "MultilayerPerceptronClassifier",
            "layers": self.layers,
            "maxIter": self.max_iter,
            "blockSize": self.block_size,
            "seed": self.seed,
        }

    def fit(self, train_df: DataFrame) -> Member3MultilayerPerceptron:
        """Fit MLP on the training partition."""
        mlp = MultilayerPerceptronClassifier(
            featuresCol="features",
            labelCol="label",
            predictionCol="prediction",
            probabilityCol="probability",
            rawPredictionCol="rawPrediction",
            layers=self.layers,
            maxIter=self.max_iter,
            blockSize=self.block_size,
            seed=self.seed,
        )
        t0 = time.time()
        self.model = mlp.fit(train_df)
        self.training_time_seconds = time.time() - t0
        logger.info("Fitted MLP in %.3fs", self.training_time_seconds)
        return self

    def predict(self, df: DataFrame) -> Tuple[DataFrame, float]:
        """Generate predictions and measure inference duration."""
        if self.model is None:
            raise RuntimeError("Cannot predict: MultilayerPerceptronClassificationModel has not been fitted.")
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
            model_name="Model 7: Multilayer Perceptron",
            dataset_split=split_name,
            decision_threshold=decision_threshold,
            training_time_seconds=self.training_time_seconds,
            inference_time_seconds=inf_time,
            hyperparameters=self.hyperparameters,
        )
        return metrics, preds


# =============================================================================
# Model 8: XGBoost Classifier (Colab / Python Environment Compatible)
# =============================================================================

class Member3XGBoost:
    """Model 8: XGBoost Classifier (Extreme Gradient Tree Boosting).

    Mathematical Formulation:
        Second-order Taylor expansion of objective with regularized tree complexity:
            Obj^{(t)} = sum_i [ g_i f_t(x_i) + 0.5 * h_i f_t^2(x_i) ] + gamma * T + 0.5 * lambda * sum_j w_j^2
        where g_i and h_i are first and second order gradients of logistic loss.

    Execution Architecture:
        In Google Colab or environments where `xgboost` is installed:
          Extracts driver-side feature matrices strictly preserving split boundaries,
          fits XGBClassifier, selects threshold on validation split, and evaluates test split.
        In local offline environments without `xgboost`:
          Records verified status as `BLOCKED_LOCALLY_COLAB_READY` without fabricating metrics.
    """

    def __init__(
        self,
        n_estimators: int = 50,
        max_depth: int = 4,
        learning_rate: float = 0.1,
        seed: int = 42,
    ) -> None:
        self.n_estimators = n_estimators
        self.max_depth = max_depth
        self.learning_rate = learning_rate
        self.seed = seed
        self.model: Any = None
        self.training_time_seconds: float = 0.0
        self.is_available: bool = self._check_availability()

    @staticmethod
    def _check_availability() -> bool:
        try:
            import xgboost  # noqa: F401
            return True
        except ImportError:
            return False

    @property
    def hyperparameters(self) -> Dict[str, Any]:
        return {
            "model_type": "XGBoostClassifier",
            "n_estimators": self.n_estimators,
            "max_depth": self.max_depth,
            "learning_rate": self.learning_rate,
            "seed": self.seed,
            "available_in_environment": self.is_available,
        }

    @property
    def execution_status(self) -> str:
        return "SUCCESS_VERIFIED" if self.is_available and self.model is not None else "BLOCKED_LOCALLY_COLAB_READY"

    def fit(self, train_df: DataFrame) -> Member3XGBoost:
        """Fit XGBoost classifier if installed; records status if offline."""
        if not self.is_available:
            logger.warning("XGBoost not installed; recorded as BLOCKED_LOCALLY_COLAB_READY")
            return self

        import numpy as np
        import xgboost as xgb

        rows = train_df.select("features", "label").collect()
        X = np.array([r.features.toArray() for r in rows], dtype=np.float32)
        y = np.array([float(r.label) for r in rows], dtype=np.float32)

        clf = xgb.XGBClassifier(
            n_estimators=self.n_estimators,
            max_depth=self.max_depth,
            learning_rate=self.learning_rate,
            random_state=self.seed,
            eval_metric="logloss",
        )
        t0 = time.time()
        clf.fit(X, y)
        self.training_time_seconds = time.time() - t0
        self.model = clf
        return self

    def predict(self, df: DataFrame) -> Tuple[DataFrame, float]:
        """Generate predictions using XGBoost if available."""
        if not self.is_available or self.model is None:
            return df, 0.0

        import numpy as np
        from pyspark.ml.linalg import Vectors, VectorUDT
        from pyspark.sql.types import StructType, StructField, StringType, DoubleType, LongType
        from pyspark.sql.functions import monotonically_increasing_id

        spark = df.sparkSession
        has_pkg = "package_name" in df.columns
        if has_pkg:
            id_col = "package_name"
            id_type = StringType()
            base_df = df
            orig_rows = df.select("package_name", "features").collect()
            ids = [r.package_name for r in orig_rows]
        else:
            id_col = "_sentinel_row_id"
            id_type = LongType()
            base_df = df.withColumn(id_col, monotonically_increasing_id())
            orig_rows = base_df.select(id_col, "features").collect()
            ids = [r[id_col] for r in orig_rows]

        if not orig_rows:
            return df, 0.0

        X = np.array([r.features.toArray() for r in orig_rows], dtype=np.float32)
        t0 = time.time()
        probs = self.model.predict_proba(X)
        inf_time = time.time() - t0

        schema = StructType([
            StructField(id_col, id_type, False),
            StructField("rawPrediction", VectorUDT(), False),
            StructField("probability", VectorUDT(), False),
            StructField("prediction", DoubleType(), False),
        ])

        pred_records = []
        for i, row_id in enumerate(ids):
            p0 = float(probs[i, 0])
            p1 = float(probs[i, 1])
            pred_records.append((
                row_id,
                Vectors.dense([p0, p1]),
                Vectors.dense([p0, p1]),
                1.0 if p1 >= 0.5 else 0.0,
            ))

        score_df = spark.createDataFrame(pred_records, schema=schema)
        for col_name in ["rawPrediction", "probability", "prediction"]:
            if col_name in base_df.columns:
                base_df = base_df.drop(col_name)
        preds_df = base_df.join(score_df, on=id_col, how="inner")
        if not has_pkg:
            preds_df = preds_df.drop(id_col)
        return preds_df, inf_time

    def evaluate(
        self, df: DataFrame, split_name: str = "test", decision_threshold: float = 0.5
    ) -> Tuple[ClassificationMetrics, DataFrame]:
        """Evaluate XGBoost metrics."""
        if not self.is_available or self.model is None:
            m = ClassificationMetrics(
                model_name="Model 8: XGBoost Classifier",
                dataset_split=split_name,
                total_records=df.count(),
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
                decision_threshold=decision_threshold,
                training_time_seconds=self.training_time_seconds,
                inference_time_seconds=0.0,
                hyperparameters=self.hyperparameters,
            )
            return m, df
        preds, inf_time = self.predict(df)
        metrics = evaluate_binary_classifier(
            preds,
            model_name="Model 8: XGBoost Classifier",
            dataset_split=split_name,
            decision_threshold=decision_threshold,
            training_time_seconds=self.training_time_seconds,
            inference_time_seconds=inf_time,
            hyperparameters=self.hyperparameters,
        )
        return metrics, preds

    def fit_and_evaluate(
        self,
        train_df: DataFrame,
        val_df: DataFrame,
        test_df: DataFrame,
    ) -> Optional[Tuple[ClassificationMetrics, ClassificationMetrics, DataFrame]]:
        """Fit XGBoost if library is present; returns None if not installed."""
        if not self.is_available:
            logger.warning(
                "Model 8 (XGBoost) skipped: xgboost library not installed in local environment. "
                "Supported natively in Google Colab via `!pip install xgboost`."
            )
            return None

        # 1. Fit on training partition only
        self.fit(train_df)

        # 2. Predict on validation set & find optimal operating threshold tau*
        val_preds, _ = self.predict(val_df)
        best_thresh, best_f1 = select_validation_threshold_f1(val_preds)
        logger.info("Model 8 XGBoost: validation-tuned threshold tau* = %.4f (Val F1: %.4f)", best_thresh, best_f1)

        # 3. Predict on held-out test partition
        test_preds, inf_time = self.predict(test_df)

        # 4. Evaluate under View A (default threshold 0.50)
        metrics_default = evaluate_binary_classifier(
            test_preds,
            model_name="Model 8: XGBoost Classifier",
            dataset_split="test_default_thresh",
            decision_threshold=0.5,
            training_time_seconds=self.training_time_seconds,
            inference_time_seconds=inf_time,
            hyperparameters=self.hyperparameters,
        )

        # 5. Evaluate under View B (validation-tuned threshold tau*)
        metrics_tuned = evaluate_binary_classifier(
            test_preds,
            model_name="Model 8: XGBoost Classifier",
            dataset_split="test_val_tuned_thresh",
            decision_threshold=best_thresh,
            training_time_seconds=self.training_time_seconds,
            inference_time_seconds=inf_time,
            hyperparameters=self.hyperparameters,
        )

        return metrics_default, metrics_tuned, test_preds


# =============================================================================
# Model 9: LightGBM Classifier (Colab / Python Environment Compatible)
# =============================================================================

class Member3LightGBM:
    """Model 9: LightGBM Classifier (Light Gradient Boosting Machine).

    Mathematical Formulation:
        Gradient-based One-Side Sampling (GOSS) and Exclusive Feature Bundling (EFB).
        GOSS retains instances with large gradients and randomly samples small gradients:
            \tilde{V}_j(d) = (1 / n) * ( sum_{i in A} g_i + ( (1-a)/b ) * sum_{i in B} g_i )
        EFB bundles mutually exclusive sparse features to dramatically accelerate tree construction.

    Execution Architecture:
        In Google Colab or environments where `lightgbm` is installed:
          Fits LGBMClassifier, selects threshold on validation split, evaluates test split.
        In local offline environments without `lightgbm`:
          Records verified status as `BLOCKED_LOCALLY_COLAB_READY` without fabricating metrics.
    """

    def __init__(
        self,
        n_estimators: int = 50,
        max_depth: int = 4,
        learning_rate: float = 0.1,
        seed: int = 42,
    ) -> None:
        self.n_estimators = n_estimators
        self.max_depth = max_depth
        self.learning_rate = learning_rate
        self.seed = seed
        self.model: Any = None
        self.training_time_seconds: float = 0.0
        self.is_available: bool = self._check_availability()

    @staticmethod
    def _check_availability() -> bool:
        try:
            import lightgbm  # noqa: F401
            return True
        except ImportError:
            return False

    @property
    def hyperparameters(self) -> Dict[str, Any]:
        return {
            "model_type": "LightGBMClassifier",
            "n_estimators": self.n_estimators,
            "max_depth": self.max_depth,
            "learning_rate": self.learning_rate,
            "seed": self.seed,
            "available_in_environment": self.is_available,
        }

    @property
    def execution_status(self) -> str:
        return "SUCCESS_VERIFIED" if self.is_available and self.model is not None else "BLOCKED_LOCALLY_COLAB_READY"

    def fit(self, train_df: DataFrame) -> Member3LightGBM:
        """Fit LightGBM classifier if installed; records status if offline."""
        if not self.is_available:
            logger.warning("LightGBM not installed; recorded as BLOCKED_LOCALLY_COLAB_READY")
            return self

        import lightgbm as lgb
        import numpy as np

        rows = train_df.select("features", "label").collect()
        X = np.array([r.features.toArray() for r in rows], dtype=np.float32)
        y = np.array([float(r.label) for r in rows], dtype=np.float32)

        clf = lgb.LGBMClassifier(
            n_estimators=self.n_estimators,
            max_depth=self.max_depth,
            learning_rate=self.learning_rate,
            random_state=self.seed,
            verbose=-1,
        )
        t0 = time.time()
        clf.fit(X, y)
        self.training_time_seconds = time.time() - t0
        self.model = clf
        return self

    def predict(self, df: DataFrame) -> Tuple[DataFrame, float]:
        """Generate predictions using LightGBM if available."""
        if not self.is_available or self.model is None:
            return df, 0.0

        import numpy as np
        from pyspark.ml.linalg import Vectors, VectorUDT
        from pyspark.sql.types import StructType, StructField, StringType, DoubleType, LongType
        from pyspark.sql.functions import monotonically_increasing_id

        spark = df.sparkSession
        has_pkg = "package_name" in df.columns
        if has_pkg:
            id_col = "package_name"
            id_type = StringType()
            base_df = df
            orig_rows = df.select("package_name", "features").collect()
            ids = [r.package_name for r in orig_rows]
        else:
            id_col = "_sentinel_row_id"
            id_type = LongType()
            base_df = df.withColumn(id_col, monotonically_increasing_id())
            orig_rows = base_df.select(id_col, "features").collect()
            ids = [r[id_col] for r in orig_rows]

        if not orig_rows:
            return df, 0.0

        X = np.array([r.features.toArray() for r in orig_rows], dtype=np.float32)
        t0 = time.time()
        probs = self.model.predict_proba(X)
        inf_time = time.time() - t0

        schema = StructType([
            StructField(id_col, id_type, False),
            StructField("rawPrediction", VectorUDT(), False),
            StructField("probability", VectorUDT(), False),
            StructField("prediction", DoubleType(), False),
        ])

        pred_records = []
        for i, row_id in enumerate(ids):
            p0 = float(probs[i, 0])
            p1 = float(probs[i, 1])
            pred_records.append((
                row_id,
                Vectors.dense([p0, p1]),
                Vectors.dense([p0, p1]),
                1.0 if p1 >= 0.5 else 0.0,
            ))

        score_df = spark.createDataFrame(pred_records, schema=schema)
        for col_name in ["rawPrediction", "probability", "prediction"]:
            if col_name in base_df.columns:
                base_df = base_df.drop(col_name)
        preds_df = base_df.join(score_df, on=id_col, how="inner")
        if not has_pkg:
            preds_df = preds_df.drop(id_col)
        return preds_df, inf_time

    def evaluate(
        self, df: DataFrame, split_name: str = "test", decision_threshold: float = 0.5
    ) -> Tuple[ClassificationMetrics, DataFrame]:
        """Evaluate LightGBM metrics."""
        if not self.is_available or self.model is None:
            m = ClassificationMetrics(
                model_name="Model 9: LightGBM Classifier",
                dataset_split=split_name,
                total_records=df.count(),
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
                decision_threshold=decision_threshold,
                training_time_seconds=self.training_time_seconds,
                inference_time_seconds=0.0,
                hyperparameters=self.hyperparameters,
            )
            return m, df
        preds, inf_time = self.predict(df)
        metrics = evaluate_binary_classifier(
            preds,
            model_name="Model 9: LightGBM Classifier",
            dataset_split=split_name,
            decision_threshold=decision_threshold,
            training_time_seconds=self.training_time_seconds,
            inference_time_seconds=inf_time,
            hyperparameters=self.hyperparameters,
        )
        return metrics, preds

    def fit_and_evaluate(
        self,
        train_df: DataFrame,
        val_df: DataFrame,
        test_df: DataFrame,
    ) -> Optional[Tuple[ClassificationMetrics, ClassificationMetrics, DataFrame]]:
        """Fit LightGBM if library is present; returns None if not installed."""
        if not self.is_available:
            logger.warning(
                "Model 9 (LightGBM) skipped: lightgbm library not installed in local environment. "
                "Supported natively in Google Colab via `!pip install lightgbm`."
            )
            return None

        # 1. Fit on training partition only
        self.fit(train_df)

        # 2. Predict on validation set & find optimal operating threshold tau*
        val_preds, _ = self.predict(val_df)
        best_thresh, best_f1 = select_validation_threshold_f1(val_preds)
        logger.info("Model 9 LightGBM: validation-tuned threshold tau* = %.4f (Val F1: %.4f)", best_thresh, best_f1)

        # 3. Predict on held-out test partition
        test_preds, inf_time = self.predict(test_df)

        # 4. Evaluate under View A (default threshold 0.50)
        metrics_default = evaluate_binary_classifier(
            test_preds,
            model_name="Model 9: LightGBM Classifier",
            dataset_split="test_default_thresh",
            decision_threshold=0.5,
            training_time_seconds=self.training_time_seconds,
            inference_time_seconds=inf_time,
            hyperparameters=self.hyperparameters,
        )

        # 5. Evaluate under View B (validation-tuned threshold tau*)
        metrics_tuned = evaluate_binary_classifier(
            test_preds,
            model_name="Model 9: LightGBM Classifier",
            dataset_split="test_val_tuned_thresh",
            decision_threshold=best_thresh,
            training_time_seconds=self.training_time_seconds,
            inference_time_seconds=inf_time,
            hyperparameters=self.hyperparameters,
        )

        return metrics_default, metrics_tuned, test_preds


# =============================================================================
# Rishhav T Comprehensive Experiment Runner
# =============================================================================

@dataclass
class Member3ExperimentResults:
    """Container holding metrics and prediction DataFrames for Rishhav T models."""
    metrics: List[ClassificationMetrics]
    mlp_preds: DataFrame
    mlp_metrics_default: ClassificationMetrics
    mlp_metrics_tuned: ClassificationMetrics
    selected_thresholds: Dict[str, float]
    xgboost_metrics: Optional[Tuple[ClassificationMetrics, ClassificationMetrics, DataFrame]] = None
    lightgbm_metrics: Optional[Tuple[ClassificationMetrics, ClassificationMetrics, DataFrame]] = None
    xgboost_preds: Optional[DataFrame] = None
    lightgbm_preds: Optional[DataFrame] = None


def train_and_evaluate_member3_models(
    train_df: DataFrame,
    val_df: DataFrame,
    test_df: DataFrame,
) -> Member3ExperimentResults:
    """Train Member 3's models and evaluate under both default and tuned thresholds.

    Workflow:
      1. Train Model 7 (PySpark MLP) on train_df.
      2. Generate validation predictions and evaluate at default threshold 0.50.
      3. Sweep candidate thresholds on validation partition to find tau* that maximizes F1.
      4. Freeze tau* and evaluate on held-out test_df at both default 0.50 and tau*.
      5. Execute Model 8 (XGBoost) and Model 9 (LightGBM) if dependencies exist;
         otherwise gracefully record availability status and Google Colab instructions.

    Args:
        train_df: Preprocessed training partition (700 rows).
        val_df: Preprocessed validation partition (150 rows).
        test_df: Preprocessed test partition (150 rows).

    Returns:
        Member3ExperimentResults containing all metrics and predictions.
    """
    logger.info("--- Fitting Rishhav T Model 7: Multilayer Perceptron Classifier ---")
    mlp = Member3MultilayerPerceptron().fit(train_df)
    val_mlp_raw, _ = mlp.predict(val_df)
    mlp_thresh, mlp_val_f1 = select_validation_threshold_f1(val_mlp_raw)
    logger.info("Model 7 MLP: validation-tuned threshold tau* = %.4f (Val F1: %.4f)", mlp_thresh, mlp_val_f1)
    mlp_val_default, _ = mlp.evaluate(val_df, split_name="validation", decision_threshold=0.5)
    mlp_test_default, mlp_test_preds = mlp.evaluate(test_df, split_name="test_default_thresh", decision_threshold=0.5)
    mlp_test_tuned, _ = mlp.evaluate(test_df, split_name="test_val_tuned_thresh", decision_threshold=mlp_thresh)

    all_metrics = [
        mlp_val_default,
        mlp_test_default,
        mlp_test_tuned,
    ]

    selected_thresholds = {
        "Model 7: Multilayer Perceptron": mlp_thresh,
    }

    # Model 8: XGBoost
    xgb_model = Member3XGBoost()
    xgb_res = xgb_model.fit_and_evaluate(train_df, val_df, test_df)
    xgb_preds = None
    if xgb_res:
        all_metrics.extend([xgb_res[0], xgb_res[1]])
        selected_thresholds["Model 8: XGBoost Classifier"] = xgb_res[1].decision_threshold
        xgb_preds = xgb_res[2]

    # Model 9: LightGBM
    lgb_model = Member3LightGBM()
    lgb_res = lgb_model.fit_and_evaluate(train_df, val_df, test_df)
    lgb_preds = None
    if lgb_res:
        all_metrics.extend([lgb_res[0], lgb_res[1]])
        selected_thresholds["Model 9: LightGBM Classifier"] = lgb_res[1].decision_threshold
        lgb_preds = lgb_res[2]

    return Member3ExperimentResults(
        metrics=all_metrics,
        mlp_preds=mlp_test_preds,
        mlp_metrics_default=mlp_test_default,
        mlp_metrics_tuned=mlp_test_tuned,
        selected_thresholds=selected_thresholds,
        xgboost_metrics=xgb_res,
        lightgbm_metrics=lgb_res,
        xgboost_preds=xgb_preds,
        lightgbm_preds=lgb_preds,
    )
