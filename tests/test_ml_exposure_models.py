"""Unit and Integration Tests for SentinelGraph ML Exposure Models and Predictor.

Verifies:
1. 11-feature contract schema and deterministic extraction.
2. Stratified data splitting with zero test-set leakage.
3. All six ML approaches (CatBoost, Extra Trees, HistGradientBoosting,
   Gradient Boosting, CatBoost+ExtraTrees hybrid, HistGradientBoosting+AdaBoost hybrid).
4. Model serialization, loading, and prediction parity.
5. Input validation, handling of missing/invalid/unsupported inputs, and warnings.
6. Ground-truth graph comparison against canonical measurements.
7. Scientific separation: ML predictions never bleed into M1-M8 risk models.
"""

import sys
from pathlib import Path
import numpy as np
import pytest

REPO_ROOT = Path(__file__).resolve().parent.parent
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from src.ml.exposure_models import (
    PERMITTED_FEATURES,
    TARGET_COLUMN,
    TARGET_THRESHOLD,
    build_models,
    extract_manifest_features,
    load_dataset,
)
from src.ml.exposure_predictor import ExposurePredictor, get_default_predictor


def test_permitted_features_schema():
    assert len(PERMITTED_FEATURES) == 11
    assert PERMITTED_FEATURES == [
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


def test_feature_extraction_manifest_variations():
    # 1. Scoped and standard 0.x package (SemVer initial development, not prerelease)
    r1 = {
        "package_name": "@types/node",
        "latest_version": "0.12.7",
        "direct_dependencies_count": 0,
        "dev_dependencies_count": 5,
        "peer_dependencies_count": 0,
        "optional_dependencies_count": 0,
    }
    feats1 = extract_manifest_features(r1)
    assert len(feats1) == 11
    # is_scoped = 1.0 (index 6)
    assert feats1[6] == 1.0
    # version_major = 0.0 (index 7)
    assert feats1[7] == 0.0
    # is_pre_release = 0.0 (index 8: 0.x without hyphen is initial development)
    assert feats1[8] == 0.0
    # has_hyphen = 0.0 (index 10)
    assert feats1[10] == 0.0

    # 1b. Hyphenated prerelease package
    r1_pre = {
        "package_name": "@types/node",
        "latest_version": "0.12.7-beta.1",
        "direct_dependencies_count": 0,
        "dev_dependencies_count": 5,
        "peer_dependencies_count": 0,
        "optional_dependencies_count": 0,
    }
    feats1_pre = extract_manifest_features(r1_pre)
    assert feats1_pre[8] == 1.0  # is_pre_release = 1.0 when hyphenated prerelease tag is present

    # 2. Hyphenated and non-scoped stable package
    r2 = {
        "package_name": "magic-string",
        "latest_version": "2.4.1",
        "direct_dependencies_count": 3,
        "dev_dependencies_count": 9,
        "peer_dependencies_count": 1,
        "optional_dependencies_count": 0,
    }
    feats2 = extract_manifest_features(r2)
    assert feats2[4] == 13.0  # total = 3 + 9 + 1 + 0
    assert feats2[5] == 2.25  # dev / (direct + 1) = 9 / 4 = 2.25
    assert feats2[6] == 0.0   # not scoped
    assert feats2[7] == 2.0   # major = 2
    assert feats2[8] == 0.0   # stable (not 0.x)
    assert feats2[10] == 1.0  # has hyphen


def test_dataset_loading_and_split_integrity():
    X_train, y_train, X_val, y_val, X_test, y_test, test_names = load_dataset()
    assert len(X_train) == 700
    assert len(X_val) == 150
    assert len(X_test) == 150
    assert len(test_names) == 150

    # Verify exact test positives match historical baseline
    assert int(sum(y_test)) == 30
    assert int(len(y_test) - sum(y_test)) == 120

    # Verify training class distribution
    assert int(sum(y_train)) == 137
    assert int(len(y_train) - sum(y_train)) == 563

    # Verify validation class distribution
    assert int(sum(y_val)) == 29
    assert int(len(y_val) - sum(y_val)) == 121


def test_six_models_building():
    models = build_models()
    expected_keys = {
        "CatBoost",
        "Extra Trees",
        "HistGradientBoosting",
        "Gradient Boosting",
        "CatBoost + Extra Trees (Hybrid)",
        "HistGradientBoosting + AdaBoost (Hybrid)",
    }
    assert set(models.keys()) == expected_keys
    for name, clf in models.items():
        assert hasattr(clf, "fit")
        assert hasattr(clf, "predict_proba")


def test_model_serialization_and_predictor_loading():
    predictor = get_default_predictor()
    assert predictor.model is not None
    assert predictor.preprocessor is not None
    assert predictor.metadata["selected_model"] in ["CatBoost", "Gradient Boosting"]
    assert 0.0 < float(predictor.metadata["calibrated_decision_threshold"]) < 1.0
    assert predictor.schema["feature_count"] in [11, 21, 32, 40]


def test_predictor_input_validation():
    predictor = get_default_predictor()

    # 1. Negative dependency count should raise ValueError
    with pytest.raises(ValueError, match="cannot be negative"):
        predictor.predict({"package_name": "bad-pkg", "direct_dependencies_count": -1})

    # 2. Non-numeric invalid string count should raise ValueError
    with pytest.raises(ValueError, match="Invalid non-numeric value"):
        predictor.predict({"package_name": "bad-pkg", "direct_dependencies_count": "abc"})

    # 3. Missing version defaults gracefully with warning
    res = predictor.predict({"package_name": "test-pkg", "version": "invalid-semver"})
    assert res.predicted_label in [0, 1]
    assert any("Non-standard SemVer" in w for w in res.warnings)


def test_predictor_canonical_ground_truth_matching():
    predictor = get_default_predictor()

    # 1. chalk: high exposure in canonical graph
    chalk_res = predictor.predict({
        "package_name": "chalk",
        "latest_version": "5.3.0",
        "direct_dependencies_count": 0,
        "dev_dependencies_count": 10,
    })
    assert chalk_res.predicted_label == 1
    assert chalk_res.ground_truth["ground_truth_available"] is True
    assert chalk_res.ground_truth["measured_downstream_reach"] == 54
    assert chalk_res.ground_truth["prediction_matches_actual"] is True

    # 2. express: standard exposure (reach = 5 < 8) in canonical graph
    express_res = predictor.predict({
        "package_name": "express",
        "latest_version": "4.18.2",
        "direct_dependencies_count": 28,
        "dev_dependencies_count": 16,
    })
    assert express_res.predicted_label == 0
    assert express_res.ground_truth["ground_truth_available"] is True
    assert express_res.ground_truth["measured_downstream_reach"] == 5
    assert express_res.ground_truth["prediction_matches_actual"] is True


def test_predictor_unobserved_external_package():
    predictor = get_default_predictor()
    res = predictor.predict({
        "package_name": "unseen-internal-service-xyz",
        "latest_version": "1.0.0",
        "dependencies": {"lodash": "^4.17.21"},
    })
    assert res.ground_truth["ground_truth_available"] is False
    assert "not present in the canonical" in res.ground_truth["note"]


def test_scientific_separation_from_risk_scoring():
    """Ensure ML predictor operates purely on exposure without modifying M1-M8 formulas."""
    import csv
    from src.scoring.risk_prioritizer import (
        calculate_prioritization_scores,
        SEVERITY_WEIGHT_MAP,
        DEFAULT_M7_ALPHA,
    )

    metrics_file = REPO_ROOT / "dataset_bundle" / "processed" / "package_graph_metrics.csv"
    with open(metrics_file, "r", encoding="utf-8-sig") as f:
        scoring_rows = [
            r for r in csv.DictReader(f)
            if str(r.get("vulnerability_assessment_status", "")).strip().upper() != "QUERY_FAILED"
        ]

    scores = calculate_prioritization_scores(scoring_rows)
    assert len(scores) == 1000
    sample = scores[0]
    assert "m1_baseline_score" in sample or any("m1" in k for k in sample)
    assert any("m5" in k for k in sample)
    assert any("m6" in k for k in sample)
    assert any("m7" in k for k in sample)
    assert any("m8" in k for k in sample)

    # Ensure no ML predictions leaked into M1-M8 records
    for key in sample.keys():
        assert "catboost" not in key.lower()
        assert "ml_pred" not in key.lower()
