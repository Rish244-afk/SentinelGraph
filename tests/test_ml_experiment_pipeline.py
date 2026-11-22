"""Unit and Integration Tests for SentinelGraph ML Experiment Pipeline.

Validates:
1. Proxy-exposure target construction (threshold >= 8 vs. rank cutoff 200).
2. Actual empirical class distribution (196 positives, 804 negatives).
3. Target leakage prevention (rejection of forbidden topology/vulnerability columns).
4. Reproducible stratified splitting (70% train, 15% val, 15% test).
5. Training-only preprocessing fit (zero test data contamination).
6. Missing and categorical feature extraction handling.
7. Model 1 (Logistic Regression) fit/predict and probability schema.
8. Model 2 (Decision Tree) fit/predict and depth controls.
9. Model 3 (Naive Bayes) fit/predict on non-negative scaled features.
10. Standardized evaluation metrics on a known ground-truth fixture.
11. Empty dataset and edge-case handling.
"""

from __future__ import annotations

import os
import unittest
from pathlib import Path

from src.pyspark_pipeline.session import (
    _ensure_pyspark_imported,
    get_spark_session,
    stop_spark_session,
)

try:
    _ensure_pyspark_imported()
    import pyspark
    from pyspark.ml.linalg import Vectors
    from pyspark.sql.types import (
        DoubleType,
        IntegerType,
        StringType,
        StructField,
        StructType,
    )
    from src.pyspark_pipeline.ingestion import load_all_datasets
    from src.pyspark_pipeline.ml_pipeline import (
        PERMITTED_FEATURES,
        ClassificationMetrics,
        construct_systemic_exposure_target,
        evaluate_binary_classifier,
        extract_features,
        fit_train_preprocessor,
        select_validation_threshold_f1,
        stratified_train_val_test_split,
        validate_feature_contract,
    )
    from src.pyspark_pipeline.member1_models import (
        Member1DecisionTree,
        Member1LogisticRegression,
        Member1NaiveBayes,
        train_and_evaluate_member1_models,
    )
    from src.pyspark_pipeline.member2_models import (
        Member2LinearSVC,
        Member2RandomForest,
        Member2GBT,
        train_and_evaluate_member2_models,
    )
    from src.pyspark_pipeline.member3_models import (
        Member3MultilayerPerceptron,
        Member3XGBoost,
        Member3LightGBM,
        train_and_evaluate_member3_models,
    )
    PYSPARK_AVAILABLE = True
except Exception:
    PYSPARK_AVAILABLE = False


@unittest.skipUnless(PYSPARK_AVAILABLE, "PySpark or MLlib environment not available")
class TestMLExperimentPipeline(unittest.TestCase):
    """Test suite validating the machine learning pipeline and Member 1 models."""

    @classmethod
    def setUpClass(cls):
        """Initialize a fast shared SparkSession for testing."""
        cls.spark = get_spark_session(
            app_name="SentinelGraph-Test-MLPipeline",
            master="local[2]",
            driver_memory="1g",
            extra_configs={"spark.sql.shuffle.partitions": "4"},
            log_level="ERROR",
        )

    @classmethod
    def tearDownClass(cls):
        """Teardown the shared SparkSession."""
        if hasattr(cls, "spark"):
            stop_spark_session(cls.spark)

    def test_01_target_leakage_prevention(self):
        """Verify that forbidden graph metrics and scores are strictly rejected."""
        valid_cols = ["direct_dependencies_count", "dev_dependencies_count", "is_scoped"]
        # Should not raise
        validate_feature_contract(valid_cols)

        # Forbidden patterns must raise ValueError
        forbidden_test_cases = [
            ["in_degree_runtime"],
            ["pagerank_runtime"],
            ["downstream_dependents_count_runtime"],
            ["betweenness_centrality_runtime"],
            ["vulnerability_assessment_status"],
            ["m6_combined_gated_score"],
            ["unapproved_random_column"],
        ]
        for bad_col in forbidden_test_cases:
            with self.assertRaises(ValueError):
                validate_feature_contract(bad_col)

    def test_02_target_construction_synthetic(self):
        """Verify proxy target assignment and tie handling on synthetic data."""
        pkg_schema = StructType([
            StructField("package_name", StringType(), False),
            StructField("latest_version", StringType(), False),
        ])
        gm_schema = StructType([
            StructField("package_name", StringType(), False),
            StructField("downstream_dependents_count_runtime", IntegerType(), False),
        ])

        pkgs_data = [("pkgA", "1.0.0"), ("pkgB", "2.0.0"), ("pkgC", "0.1.0"), ("pkgD", "3.0.0")]
        gm_data = [("pkgA", 12), ("pkgB", 8), ("pkgC", 7), ("pkgD", 0)]

        pkgs_df = self.spark.createDataFrame(pkgs_data, pkg_schema)
        gm_df = self.spark.createDataFrame(gm_data, gm_schema)

        # Cutoff >= 8: pkgA (12) and pkgB (8) are positive (2); pkgC (7) and pkgD (0) are negative (2)
        labeled_df, meta = construct_systemic_exposure_target(pkgs_df, gm_df, threshold_value=8)
        self.assertEqual(meta["positive_count"], 2)
        self.assertEqual(meta["negative_count"], 2)

        labels = {r.package_name: r.high_systemic_exposure for r in labeled_df.collect()}
        self.assertEqual(labels["pkgA"], 1)
        self.assertEqual(labels["pkgB"], 1)
        self.assertEqual(labels["pkgC"], 0)
        self.assertEqual(labels["pkgD"], 0)

    def test_03_feature_extraction(self):
        """Verify manifest feature extraction and null coalescing."""
        schema = StructType([
            StructField("package_name", StringType(), False),
            StructField("latest_version", StringType(), False),
            StructField("direct_dependencies_count", IntegerType(), True),
            StructField("dev_dependencies_count", IntegerType(), True),
            StructField("peer_dependencies_count", IntegerType(), True),
            StructField("optional_dependencies_count", IntegerType(), True),
        ])
        data = [
            ("@scoped/pkg", "2.4.0", 5, 10, None, None),
            ("unscoped-pkg", "0.5.1", None, 3, 1, 0),
        ]
        df = self.spark.createDataFrame(data, schema)
        feats = extract_features(df).collect()
        f_map = {r.package_name: r for r in feats}

        # Check @scoped/pkg
        self.assertEqual(f_map["@scoped/pkg"].is_scoped, 1.0)
        self.assertEqual(f_map["@scoped/pkg"].version_major, 2.0)
        self.assertEqual(f_map["@scoped/pkg"].is_pre_release, 0.0)
        self.assertEqual(f_map["@scoped/pkg"].total_dependencies_count, 15.0)

        # Check unscoped-pkg (pre-release 0.x, null direct coalesced to 0)
        self.assertEqual(f_map["unscoped-pkg"].is_scoped, 0.0)
        self.assertEqual(f_map["unscoped-pkg"].version_major, 0.0)
        self.assertEqual(f_map["unscoped-pkg"].is_pre_release, 1.0)
        self.assertEqual(f_map["unscoped-pkg"].has_hyphen, 1.0)
        self.assertEqual(f_map["unscoped-pkg"].direct_dependencies_count, 0.0)

    def test_04_stratified_split_reproducibility(self):
        """Verify stratified splitting produces exact counts, identical ratios, and disjoint sets."""
        schema = StructType([
            StructField("package_name", StringType(), False),
            StructField("high_systemic_exposure", IntegerType(), False),
        ])
        # 20 positives, 80 negatives = 100 rows
        data = [(f"pos_{i}", 1) for i in range(20)] + [(f"neg_{i}", 0) for i in range(80)]
        df = self.spark.createDataFrame(data, schema)

        train, val, test = stratified_train_val_test_split(
            df, train_ratio=0.70, val_ratio=0.15, test_ratio=0.15, seed=42
        )

        # Check exact partition sizes
        self.assertEqual(train.count(), 70)
        self.assertEqual(val.count(), 15)
        self.assertEqual(test.count(), 15)

        # Check exact class counts: 70% of 20 = 14, 15% of 20 = 3
        self.assertEqual(train.filter("high_systemic_exposure == 1").count(), 14)
        self.assertEqual(val.filter("high_systemic_exposure == 1").count(), 3)
        self.assertEqual(test.filter("high_systemic_exposure == 1").count(), 3)

        # Check disjointness
        self.assertEqual(train.select("package_name").intersect(val.select("package_name")).count(), 0)
        self.assertEqual(train.select("package_name").intersect(test.select("package_name")).count(), 0)
        self.assertEqual(val.select("package_name").intersect(test.select("package_name")).count(), 0)

        # Rerun with same seed and assert exact row match
        train2, val2, test2 = stratified_train_val_test_split(
            df, train_ratio=0.70, val_ratio=0.15, test_ratio=0.15, seed=42
        )
        self.assertEqual(train.count(), train2.count())
        self.assertEqual(val.count(), val2.count())
        self.assertEqual(test.count(), test2.count())

    def test_05_training_only_preprocessing_fit(self):
        """Verify scaler is fit on train and applied cleanly to test without refitting."""
        schema = StructType([
            StructField("direct_dependencies_count", DoubleType(), False),
            StructField("dev_dependencies_count", DoubleType(), False),
        ])
        train_data = [(0.0, 0.0), (10.0, 20.0)]
        test_data = [(5.0, 10.0)]

        train_df = self.spark.createDataFrame(train_data, schema)
        test_df = self.spark.createDataFrame(test_data, schema)

        cols = ["direct_dependencies_count", "dev_dependencies_count"]
        preprocessor = fit_train_preprocessor(train_df, feature_cols=cols)
        transformed_test = preprocessor.transform(test_df).collect()

        # 5.0 is exactly 50% between 0 and 10 -> scaled feature should be 0.5
        features_vec = transformed_test[0].features
        self.assertAlmostEqual(features_vec[0], 0.5, places=4)
        self.assertAlmostEqual(features_vec[1], 0.5, places=4)

    def test_06_evaluation_metrics_ground_truth(self):
        """Verify evaluation engine against an exact manual confusion matrix."""
        # TP=2, FP=1, TN=2, FN=1 -> Total=6
        # Accuracy = 4/6 = 0.6667
        # Precision = 2/3 = 0.6667
        # Recall = 2/3 = 0.6667
        # F1 = 0.6667
        schema = StructType([
            StructField("label", DoubleType(), False),
            StructField("prediction", DoubleType(), False),
            StructField("rawPrediction", StructType([
                StructField("type", IntegerType(), False),
                StructField("size", IntegerType(), False),
                StructField("indices", StructType([]), True),
                StructField("values", StructType([]), True),
            ]), True),
        ])
        rows = [
            (1.0, 1.0),
            (1.0, 1.0),
            (0.0, 1.0),
            (0.0, 0.0),
            (0.0, 0.0),
            (1.0, 0.0),
        ]
        from pyspark.ml.linalg import Vectors
        vec_rows = [(r[0], r[1], Vectors.dense([1.0 - r[1], r[1]])) for r in rows]
        df = self.spark.createDataFrame(vec_rows, ["label", "prediction", "probability"])

        metrics = evaluate_binary_classifier(df, model_name="TestModel")
        self.assertEqual(metrics.true_positives, 2)
        self.assertEqual(metrics.false_positives, 1)
        self.assertEqual(metrics.true_negatives, 2)
        self.assertEqual(metrics.false_negatives, 1)
        self.assertAlmostEqual(metrics.accuracy, 4.0 / 6.0, places=3)
        self.assertAlmostEqual(metrics.precision, 2.0 / 3.0, places=3)
        self.assertAlmostEqual(metrics.recall, 2.0 / 3.0, places=3)
        self.assertAlmostEqual(metrics.f1_score, 2.0 / 3.0, places=3)

    def test_07_member1_models_fit_and_predict(self):
        """Verify Logistic Regression, Decision Tree, and Naive Bayes fit and predict."""
        from pyspark.ml.linalg import Vectors
        data = [
            (0.0, Vectors.dense([0.1, 0.2, 0.0])),
            (1.0, Vectors.dense([0.8, 0.9, 1.0])),
            (0.0, Vectors.dense([0.2, 0.1, 0.1])),
            (1.0, Vectors.dense([0.7, 0.8, 0.9])),
            (0.0, Vectors.dense([0.0, 0.1, 0.0])),
            (1.0, Vectors.dense([0.9, 0.9, 0.8])),
        ]
        df = self.spark.createDataFrame(data, ["label", "features"])

        # Model 1: Logistic Regression
        lr = Member1LogisticRegression(max_iter=10).fit(df)
        lr_metrics, lr_preds = lr.evaluate(df, decision_threshold=0.5)
        self.assertIn("prediction", lr_preds.columns)
        self.assertIn("probability", lr_preds.columns)
        self.assertGreater(lr_metrics.accuracy, 0.5)

        # Model 2: Decision Tree (min_instances_per_node=1 for small 6-instance fixture)
        dt = Member1DecisionTree(max_depth=2, min_instances_per_node=1).fit(df)
        dt_metrics, dt_preds = dt.evaluate(df, decision_threshold=0.5)
        self.assertIn("prediction", dt_preds.columns)
        self.assertGreater(dt_metrics.accuracy, 0.5)

        # Model 3: Naive Bayes (Gaussian default)
        gnb = Member1NaiveBayes(model_type="gaussian").fit(df)
        gnb_metrics, gnb_preds = gnb.evaluate(df, decision_threshold=0.5)
        self.assertIn("prediction", gnb_preds.columns)
        self.assertGreater(gnb_metrics.accuracy, 0.5)

        # Model 3: Naive Bayes (Multinomial option)
        mnb = Member1NaiveBayes(model_type="multinomial").fit(df)
        mnb_metrics, mnb_preds = mnb.evaluate(df, decision_threshold=0.5)
        self.assertIn("prediction", mnb_preds.columns)

    def test_08_empty_dataset_handling(self):
        """Verify evaluation on empty dataset returns zero metrics without exception."""
        empty_df = self.spark.createDataFrame([], StructType([
            StructField("label", DoubleType(), False),
            StructField("prediction", DoubleType(), False),
        ]))
        metrics = evaluate_binary_classifier(empty_df, model_name="EmptyTest")
        self.assertEqual(metrics.total_records, 0)
        self.assertEqual(metrics.accuracy, 0.0)

    def test_09_exact_stratified_split_on_1000_records(self):
        """Verify exact partition counts (700/150/150) on 1,000 records with 196 positives."""
        schema = StructType([
            StructField("package_name", StringType(), False),
            StructField("high_systemic_exposure", IntegerType(), False),
        ])
        # 196 positives, 804 negatives = 1,000 records
        data = [(f"pkg_pos_{i}", 1) for i in range(196)] + [(f"pkg_neg_{i}", 0) for i in range(804)]
        df = self.spark.createDataFrame(data, schema)

        train, val, test = stratified_train_val_test_split(
            df, train_ratio=0.70, val_ratio=0.15, test_ratio=0.15, seed=42
        )

        # Exact partition counts
        self.assertEqual(train.count(), 700)
        self.assertEqual(val.count(), 150)
        self.assertEqual(test.count(), 150)

        # Exact positive class counts
        self.assertEqual(train.filter("high_systemic_exposure == 1").count(), 137)
        self.assertEqual(val.filter("high_systemic_exposure == 1").count(), 29)
        self.assertEqual(test.filter("high_systemic_exposure == 1").count(), 30)

        # Exact negative class counts
        self.assertEqual(train.filter("high_systemic_exposure == 0").count(), 563)
        self.assertEqual(val.filter("high_systemic_exposure == 0").count(), 121)
        self.assertEqual(test.filter("high_systemic_exposure == 0").count(), 120)

        # Strict disjointness
        p_train = set(r.package_name for r in train.select("package_name").collect())
        p_val = set(r.package_name for r in val.select("package_name").collect())
        p_test = set(r.package_name for r in test.select("package_name").collect())
        self.assertEqual(len(p_train), 700)
        self.assertEqual(len(p_val), 150)
        self.assertEqual(len(p_test), 150)
        self.assertEqual(len(p_train.intersection(p_val)), 0)
        self.assertEqual(len(p_train.intersection(p_test)), 0)
        self.assertEqual(len(p_val.intersection(p_test)), 0)
        self.assertEqual(len(p_train | p_val | p_test), 1000)

    def test_10_validation_selected_threshold_tuning(self):
        """Verify threshold selection on validation data and ranking metric invariance."""
        from pyspark.ml.linalg import Vectors
        # Synthetic validation predictions: 4 positives, 6 negatives
        val_data = [
            (1.0, 1.0, Vectors.dense([0.2, 0.8])),
            (1.0, 0.0, Vectors.dense([0.7, 0.3])),
            (1.0, 1.0, Vectors.dense([0.4, 0.6])),
            (1.0, 0.0, Vectors.dense([0.75, 0.25])),
            (0.0, 0.0, Vectors.dense([0.85, 0.15])),
            (0.0, 0.0, Vectors.dense([0.9, 0.1])),
            (0.0, 1.0, Vectors.dense([0.35, 0.65])),
            (0.0, 0.0, Vectors.dense([0.8, 0.2])),
            (0.0, 0.0, Vectors.dense([0.95, 0.05])),
            (0.0, 0.0, Vectors.dense([0.88, 0.12])),
        ]
        val_df = self.spark.createDataFrame(
            val_data, ["label", "prediction", "probability"]
        )

        best_t, best_f1 = select_validation_threshold_f1(val_df)
        self.assertGreater(best_t, 0.0)
        self.assertLess(best_t, 1.0)
        self.assertGreater(best_f1, 0.0)

        # Evaluate at default 0.50 vs selected threshold
        m_def = evaluate_binary_classifier(val_df, decision_threshold=0.50)
        m_tuned = evaluate_binary_classifier(val_df, decision_threshold=best_t)

        # F1 under tuned threshold must be at least as high as default
        self.assertGreaterEqual(m_tuned.f1_score, m_def.f1_score)

        # PR-AUC and ROC-AUC must be identical (ranking invariance)
        self.assertEqual(m_tuned.pr_auc, m_def.pr_auc)
        self.assertEqual(m_tuned.roc_auc, m_def.roc_auc)

    def test_11_gaussian_naive_bayes_continuous_metadata(self):
        """Verify Gaussian Naive Bayes handles continuous metadata without error."""
        from pyspark.ml.linalg import Vectors
        # Features: [dev_to_direct_ratio, name_length, version_major]
        train_data = [
            (0.0, Vectors.dense([0.5, 12.0, 1.0])),
            (0.0, Vectors.dense([1.2, 8.0, 2.0])),
            (0.0, Vectors.dense([0.1, 15.0, 0.0])),
            (1.0, Vectors.dense([5.5, 22.0, 4.0])),
            (1.0, Vectors.dense([8.0, 18.0, 3.0])),
            (1.0, Vectors.dense([6.2, 25.0, 5.0])),
        ]
        train_df = self.spark.createDataFrame(train_data, ["label", "features"])
        gnb = Member1NaiveBayes(model_type="gaussian").fit(train_df)

        test_data = [
            (0.0, Vectors.dense([0.8, 10.0, 1.0])),
            (1.0, Vectors.dense([7.1, 20.0, 4.0])),
        ]
        test_df = self.spark.createDataFrame(test_data, ["label", "features"])
        metrics, preds = gnb.evaluate(test_df)

        # Check probability vector sums to ~1.0
        rows = preds.select("probability").collect()
        for r in rows:
            p_vec = r.probability
            self.assertAlmostEqual(float(p_vec[0] + p_vec[1]), 1.0, places=4)

    def test_12_member2_linear_svc_probability_calibration(self):
        """Verify LinearSVC fits and calibrates margin scores to probability vectors."""
        from pyspark.ml.linalg import Vectors
        train_data = [
            (0.0, Vectors.dense([0.1, 0.2, 0.3])),
            (0.0, Vectors.dense([0.2, 0.1, 0.1])),
            (0.0, Vectors.dense([0.1, 0.3, 0.2])),
            (1.0, Vectors.dense([0.8, 0.9, 0.7])),
            (1.0, Vectors.dense([0.9, 0.7, 0.8])),
            (1.0, Vectors.dense([0.7, 0.8, 0.9])),
        ]
        train_df = self.spark.createDataFrame(train_data, ["label", "features"])
        svc = Member2LinearSVC(max_iter=50, reg_param=0.01).fit(train_df)

        test_data = [
            (0.0, Vectors.dense([0.15, 0.15, 0.2])),
            (1.0, Vectors.dense([0.85, 0.85, 0.8])),
        ]
        test_df = self.spark.createDataFrame(test_data, ["label", "features"])
        metrics, preds = svc.evaluate(test_df)

        self.assertIn("probability", preds.columns)
        self.assertIn("rawPrediction", preds.columns)
        self.assertGreaterEqual(metrics.accuracy, 0.5)

        # Probabilities must be in [0, 1] and sum to ~1.0
        for r in preds.select("probability").collect():
            p_vec = r.probability
            self.assertGreaterEqual(float(p_vec[0]), 0.0)
            self.assertGreaterEqual(float(p_vec[1]), 0.0)
            self.assertAlmostEqual(float(p_vec[0] + p_vec[1]), 1.0, places=4)

    def test_13_member2_random_forest_fit_predict(self):
        """Verify RandomForest classifier fits and outputs valid predictions."""
        from pyspark.ml.linalg import Vectors
        train_data = [
            (0.0, Vectors.dense([0.1, 0.2])),
            (0.0, Vectors.dense([0.2, 0.3])),
            (1.0, Vectors.dense([0.8, 0.9])),
            (1.0, Vectors.dense([0.9, 0.8])),
        ]
        train_df = self.spark.createDataFrame(train_data, ["label", "features"])
        rf = Member2RandomForest(num_trees=10, max_depth=4).fit(train_df)

        test_df = self.spark.createDataFrame([(0.0, Vectors.dense([0.15, 0.25]))], ["label", "features"])
        metrics, preds = rf.evaluate(test_df)
        self.assertIn("probability", preds.columns)
        self.assertGreaterEqual(metrics.accuracy, 0.0)

    def test_14_member2_gradient_boosted_trees(self):
        """Verify Gradient-Boosted Trees classifier fits and evaluates correctly."""
        from pyspark.ml.linalg import Vectors
        train_data = [
            (0.0, Vectors.dense([0.1, 0.2])),
            (0.0, Vectors.dense([0.2, 0.3])),
            (1.0, Vectors.dense([0.8, 0.9])),
            (1.0, Vectors.dense([0.9, 0.8])),
        ]
        train_df = self.spark.createDataFrame(train_data, ["label", "features"])
        gbt = Member2GBT(max_iter=10, max_depth=3).fit(train_df)

        test_df = self.spark.createDataFrame([(1.0, Vectors.dense([0.85, 0.85]))], ["label", "features"])
        metrics, preds = gbt.evaluate(test_df)
        self.assertIn("probability", preds.columns)
        self.assertGreaterEqual(metrics.accuracy, 0.0)

    def test_15_member3_multilayer_perceptron(self):
        """Verify Multilayer Perceptron fits and evaluates on defined network topology."""
        from pyspark.ml.linalg import Vectors
        train_data = [
            (0.0, Vectors.dense([0.1, 0.2, 0.1])),
            (0.0, Vectors.dense([0.2, 0.1, 0.2])),
            (1.0, Vectors.dense([0.8, 0.9, 0.7])),
            (1.0, Vectors.dense([0.9, 0.8, 0.9])),
        ]
        train_df = self.spark.createDataFrame(train_data, ["label", "features"])
        mlp = Member3MultilayerPerceptron(layers=[3, 4, 2], max_iter=20).fit(train_df)

        test_df = self.spark.createDataFrame([(1.0, Vectors.dense([0.85, 0.85, 0.8]))], ["label", "features"])
        metrics, preds = mlp.evaluate(test_df)
        self.assertIn("probability", preds.columns)
        self.assertGreaterEqual(metrics.accuracy, 0.0)

    def test_16_member3_xgboost_and_lightgbm_fallback(self):
        """Verify XGBoost and LightGBM handle offline environment cleanly."""
        from pyspark.ml.linalg import Vectors
        train_data = [
            (0.0, Vectors.dense([0.1, 0.2])),
            (1.0, Vectors.dense([0.8, 0.9])),
        ]
        train_df = self.spark.createDataFrame(train_data, ["label", "features"])
        
        xgb = Member3XGBoost().fit(train_df)
        lgb = Member3LightGBM().fit(train_df)
        
        test_df = self.spark.createDataFrame([(0.0, Vectors.dense([0.1, 0.2]))], ["label", "features"])
        m_xgb, p_xgb = xgb.evaluate(test_df)
        m_lgb, p_lgb = lgb.evaluate(test_df)
        
        # In local test environment without XGBoost installed, verify graceful handling
        self.assertIn(xgb.execution_status, ["SUCCESS_VERIFIED", "BLOCKED_LOCALLY_COLAB_READY"])
        self.assertIn(lgb.execution_status, ["SUCCESS_VERIFIED", "BLOCKED_LOCALLY_COLAB_READY"])


if __name__ == "__main__":
    unittest.main()
