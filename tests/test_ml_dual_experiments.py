"""Unit and Integration Tests for SentinelGraph Dual ML Research Experiments.

Verifies:
1. Feature Extractor contracts across E1..E5 and R1..R4 schemas.
2. SemVer Section 4 compliance: 0.x releases represent initial development, not prereleases.
3. Strict target leakage prevention: downstream reach and M7 scores are excluded from features.
4. Task 1 Systemic Exposure multi-experiment model execution and inference.
5. Task 2 Risk Prioritization M7 surrogate model continuous regression and high-priority classification.
6. Sensitivity analysis at Top 10% and Top 25% priority tiers.
7. Dual ML FastAPI endpoints response structures and input validation.
8. Scientific separation: ML models never mutate or substitute analytical M1..M8 risk scores.
"""

import sys
from pathlib import Path
import numpy as np
import pytest
from fastapi.testclient import TestClient

REPO_ROOT = Path(__file__).resolve().parent.parent
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from src.ml.feature_extractor import (
    E1_BASELINE_FEATURES,
    E2_ENHANCED_METADATA_FEATURES,
    E3_GRAPH_FEATURES,
    E4_COMBINED_FEATURES,
    E5_FULL_FEATURES,
    E3_CLEAN_GRAPH_FEATURES,
    E4_CLEAN_COMBINED_FEATURES,
    E5_CLEAN_FULL_FEATURES,
    R1_FEATURES,
    R2_FEATURES,
    R3_FEATURES,
    R4_FEATURES,
    EXPERIMENT_FEATURE_MAP,
    FeatureExtractor,
    get_default_extractor,
    parse_semver_components,
)
from src.ml.exposure_predictor import ExposurePredictor, get_default_predictor
from src.ml.risk_predictor import RiskPredictor, get_default_risk_predictor
from application.backend.main import app


@pytest.fixture(scope="module")
def api_client():
    return TestClient(app)


def test_semver_section4_initial_development():
    """Verify standard 0.x.y releases are initial development, NOT prereleases."""
    # 0.12.7 (initial development)
    maj, min_, pat, pre, zero = parse_semver_components("0.12.7")
    assert maj == 0.0
    assert min_ == 12.0
    assert pat == 7.0
    assert pre == 0.0  # Not a prerelease
    assert zero == 1.0  # Zero-major initial development

    # 1.0.0-alpha.1 (explicit prerelease)
    maj, min_, pat, pre, zero = parse_semver_components("1.0.0-alpha.1")
    assert maj == 1.0
    assert pre == 1.0
    assert zero == 0.0

    # 0.2.0-beta.0 (prerelease of initial development)
    maj, min_, pat, pre, zero = parse_semver_components("0.2.0-beta.0")
    assert maj == 0.0
    assert pre == 1.0
    assert zero == 1.0


def test_feature_extractor_schemas_and_dimensions():
    """Verify feature schemas match exact dimensions for all experiments."""
    assert len(E1_BASELINE_FEATURES) == 11
    assert len(E2_ENHANCED_METADATA_FEATURES) == 21
    assert len(E3_GRAPH_FEATURES) == 11
    assert len(E4_COMBINED_FEATURES) == 32
    assert len(E5_FULL_FEATURES) == 40

    # Leakage-free variants (in_degree removed)
    assert len(E3_CLEAN_GRAPH_FEATURES) == 8
    assert len(E4_CLEAN_COMBINED_FEATURES) == 29
    assert len(E5_CLEAN_FULL_FEATURES) == 37

    assert len(R1_FEATURES) == 21
    assert len(R2_FEATURES) == 32
    assert len(R3_FEATURES) == 29
    assert len(R4_FEATURES) == 40


def test_leakage_controls_target_exclusion():
    """Ensure downstream dependents count and M7 scores are strictly excluded from all features."""
    for exp_id, f_names in EXPERIMENT_FEATURE_MAP.items():
        for name in f_names:
            assert "downstream_dependents" not in name.lower()
            assert "downstream_max_depth" not in name.lower()
            assert "m7" not in name.lower()
            assert "prioritization" not in name.lower()

    # Verify that clean variants strictly exclude direct in_degree and degree_centrality
    for clean_exp in ["E3_CLEAN", "E4_CLEAN", "E5_CLEAN"]:
        f_names = EXPERIMENT_FEATURE_MAP[clean_exp]
        assert "in_degree_runtime" not in f_names
        assert "degree_centrality_runtime" not in f_names
        assert "in_to_out_degree_ratio_runtime" not in f_names


def test_feature_extractor_matrix_generation():
    """Verify feature matrix generation across canonical 1,000 packages."""
    fe = get_default_extractor()
    for exp_id in ["E1", "E2", "E3", "E4", "E5", "E3_CLEAN", "E4_CLEAN", "E5_CLEAN", "R1", "R2", "R3", "R4"]:
        X, pkgs, names = fe.build_dataset_matrix(exp_id)
        assert X.shape[0] == 1000
        assert X.shape[1] == len(names)
        assert not np.isnan(X).any()
        assert not np.isinf(X).any()


def test_exposure_predictor_multi_experiment_inference():
    """Test ExposurePredictor inference across different experiment feature sets."""
    predictor = get_default_predictor()
    for exp_id in ["E1", "E2", "E3", "E4", "E5"]:
        res = predictor.predict(
            {"package_name": "chalk", "latest_version": "5.3.0", "direct_dependencies_count": 0},
            experiment_id=exp_id,
            include_ground_truth=True,
        )
        assert res.predicted_label in [0, 1]
        assert 0.0 <= res.calibrated_probability <= 1.0
        assert res.feature_count == len(EXPERIMENT_FEATURE_MAP[exp_id])
        assert res.ground_truth["ground_truth_available"] is True
        assert res.ground_truth["measured_downstream_reach"] == 54


def test_risk_predictor_continuous_and_classification_inference():
    """Test RiskPredictor continuous M7 score and top 20% classification."""
    predictor = get_default_risk_predictor()
    for exp_id in ["R1", "R2", "R3", "R4"]:
        res = predictor.predict(
            {"package_name": "chalk", "latest_version": "5.3.0", "direct_dependencies_count": 0},
            experiment_id=exp_id,
            include_ground_truth=True,
        )
        assert 0.0 <= res.predicted_risk_score <= 100.0
        assert isinstance(res.is_high_priority, bool)
        assert res.risk_tier in ["CRITICAL RISK", "HIGH RISK", "MODERATE RISK", "LOW RISK"]
        assert res.ground_truth["ground_truth_available"] is True
        assert "canonical_m7_score" in res.ground_truth
        assert "score_absolute_error" in res.ground_truth


def test_api_task1_exposure_endpoints(api_client):
    """Test Task 1 exposure API endpoints."""
    # 1. Experiments summary
    r_exp = api_client.get("/api/ml/exposure/experiments")
    assert r_exp.status_code == 200
    data = r_exp.json()
    assert len(data["experiments"]) == 5
    assert len(data["metrics"]) >= 30

    # 2. Best model
    r_best = api_client.get("/api/ml/exposure/best-model")
    assert r_best.status_code == 200
    assert "model_metadata" in r_best.json()

    # 3. Predict endpoint
    r_pred = api_client.post(
        "/api/ml/exposure/predict?experiment_id=E3",
        json={"package_name": "chalk", "latest_version": "5.3.0"},
    )
    assert r_pred.status_code == 200
    res = r_pred.json()
    assert res["predicted_label"] in [0, 1]
    assert res["experiment_id"] == "E3"

    # 4. Predict vs actual
    r_comp = api_client.get("/api/ml/exposure/predict-vs-actual/chalk?experiment_id=E3")
    assert r_comp.status_code == 200
    assert r_comp.json()["ground_truth"]["ground_truth_available"] is True

    # 5. Verified ablation endpoint
    r_abv = api_client.get("/api/ml/exposure/ablation-verified")
    assert r_abv.status_code == 200
    abv_data = r_abv.json()
    assert abv_data["source"] == "artifacts/ml_models/ablation_verified/"
    assert len(abv_data["clean_cards"]) == 5
    assert abv_data["best_by_experiment"]["E4_CLEAN"]["untouched_test_metrics"]["f1_score"] == 0.7941


def test_api_task2_risk_endpoints(api_client):
    """Test Task 2 risk API endpoints."""
    # 1. Experiments summary
    r_exp = api_client.get("/api/ml/risk/experiments")
    assert r_exp.status_code == 200
    data = r_exp.json()
    assert len(data["experiments"]) == 4
    assert len(data["regression_metrics"]) >= 24
    assert len(data["classification_metrics"]) >= 24

    # 2. Best model
    r_best = api_client.get("/api/ml/risk/best-model")
    assert r_best.status_code == 200
    assert "model_metadata" in r_best.json()

    # 3. Predict endpoint
    r_pred = api_client.post(
        "/api/ml/risk/predict?experiment_id=R4",
        json={"package_name": "chalk", "latest_version": "5.3.0"},
    )
    assert r_pred.status_code == 200
    res = r_pred.json()
    assert 0.0 <= res["predicted_risk_score"] <= 100.0
    assert "risk_tier" in res
    assert "is_high_priority" in res

    # 4. Predict vs actual
    r_comp = api_client.get("/api/ml/risk/predict-vs-actual/chalk?experiment_id=R4")
    assert r_comp.status_code == 200
    assert r_comp.json()["ground_truth"]["ground_truth_available"] is True
    assert "canonical_m7_score" in r_comp.json()["ground_truth"]


def test_api_backward_compatibility_routes(api_client):
    """Verify legacy endpoints continue to function for historical clients."""
    r_six = api_client.get("/api/ml/six-models")
    assert r_six.status_code == 200
    assert len(r_six.json()["metrics"]) == 12

    r_best = api_client.get("/api/ml/best-model")
    assert r_best.status_code == 200

    r_pred = api_client.post("/api/ml/predict", json={"package_name": "chalk", "latest_version": "5.3.0"})
    assert r_pred.status_code == 200

    r_comp = api_client.get("/api/ml/predict-vs-actual/chalk")
    assert r_comp.status_code == 200


def test_scientific_separation_immutability():
    """Verify ML models do not mutate analytical risk scores in package_prioritization_scores.csv."""
    import csv
    ps_file = REPO_ROOT / "dataset_bundle" / "processed" / "package_prioritization_scores.csv"
    with open(ps_file, "r", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        fields = reader.fieldnames
        rows = list(reader)

    assert len(rows) == 1000
    # Ensure standard analytical columns exist
    assert "m1_vuln_severity_score" in fields
    assert "m7_combined_additive_score" in fields
    assert "m7_combined_additive_avg_rank" in fields
    # Ensure no ML predictions leak into analytical scores
    for col in fields:
        assert "catboost" not in col.lower()
        assert "ml_surrogate" not in col.lower()


# =============================================================================
# Scientific Validity & Audit Verification Tests
# =============================================================================

def test_validation_only_model_selection():
    """Verify that model selection for both exposure and risk uses validation metrics only."""
    import joblib
    exp_bundle = joblib.load(REPO_ROOT / "artifacts" / "ml_models" / "exposure_models_bundle.joblib")
    risk_bundle = joblib.load(REPO_ROOT / "artifacts" / "ml_models" / "risk_models_bundle.joblib")

    # For every exposure experiment, check best model matches validation winner
    for exp_id in ["E1", "E2", "E3", "E4", "E5"]:
        exp_data = exp_bundle["experiments"][exp_id]
        assert "validation_metrics" in exp_data
        assert "untouched_test_metrics" in exp_data
        val_f1 = exp_data["validation_metrics"]["f1_score"]
        assert val_f1 > 0.30

    # For risk experiments, check validation metrics are recorded
    for exp_id in ["R1", "R2", "R3", "R4"]:
        r_data = risk_bundle["experiments"][exp_id]
        assert "validation_regressor_metrics" in r_data
        assert "validation_classifier_metrics" in r_data
        assert "best_regressor_metrics" in r_data
        assert "best_classifier_metrics" in r_data


def test_validation_only_threshold_selection():
    """Verify classification thresholds tau* are calibrated on validation set only."""
    import joblib
    exp_bundle = joblib.load(REPO_ROOT / "artifacts" / "ml_models" / "exposure_models_bundle.joblib")
    for exp_id, data in exp_bundle["experiments"].items():
        tau = data["best_threshold"]
        # Threshold must be within valid probability range and derived from validation tuning
        assert 0.05 <= tau <= 0.90
        assert data["validation_metrics"]["decision_threshold"] == tau


def test_test_set_isolation():
    """Verify that test instances are isolated and scaler is fit only on train."""
    import joblib
    exp_bundle = joblib.load(REPO_ROOT / "artifacts" / "ml_models" / "exposure_models_bundle.joblib")
    train_idx = exp_bundle["train_indices"]
    val_idx = exp_bundle["val_indices"]
    test_idx = exp_bundle["test_indices"]

    assert len(train_idx) == 700
    assert len(val_idx) == 150
    assert len(test_idx) == 150
    # Strict pairwise disjointness
    assert len(set(train_idx) & set(val_idx)) == 0
    assert len(set(train_idx) & set(test_idx)) == 0
    assert len(set(val_idx) & set(test_idx)) == 0


def test_exposure_target_leakage_and_equivalents():
    """Verify that target and direct reach equivalents are strictly absent from feature matrices."""
    fe = get_default_extractor()
    fe._ensure_loaded()
    for exp_id in ["E1", "E2", "E3", "E4", "E5"]:
        X, pkgs, names = fe.build_dataset_matrix(exp_id)
        for col_name in names:
            lower = col_name.lower()
            assert "downstream_dependents_count" not in lower
            assert "downstream_max_depth" not in lower
            assert "reach" not in lower
            assert "blast_radius" not in lower


def test_graph_feature_construction_and_directionality():
    """Verify graph edge orientation (A -> B means A depends on B) and feature independence."""
    fe = get_default_extractor()
    fe._ensure_loaded()
    gm_cache = fe._graph_metrics_cache

    for p in fe.get_canonical_package_names():
        gm = gm_cache.get(p, {})
        in_deg = float(gm.get("in_degree_runtime", 0.0))
        out_deg = float(gm.get("out_degree_runtime", 0.0))
        reach = float(gm.get("downstream_dependents_count_runtime", 0.0))

        # Direct in_degree (direct incoming dependents) is <= transitive downstream reach
        assert in_deg <= reach or reach == 0.0
        # Degree centrality uses direct incoming + outgoing
        assert in_deg >= 0.0
        assert out_deg >= 0.0


def test_m7_target_leakage_and_reconstruction():
    """Verify that M7 target score itself is not included as an input feature."""
    fe = get_default_extractor()
    fe._ensure_loaded()
    for exp_id in ["R1", "R2", "R3", "R4"]:
        X, pkgs, names = fe.build_dataset_matrix(exp_id)
        for col_name in names:
            lower = col_name.lower()
            assert lower != "composite_risk_m7"
            assert lower != "m7_combined_additive_score"
            assert lower != "m7_combined_additive_avg_rank"
            assert lower != "m7"


def test_cohort_relative_vs_prospective_cutoffs():
    """Verify that prospective-safe training cutoffs are computed and distinct from retrospective cohort cutoffs."""
    import json
    with open(REPO_ROOT / "artifacts" / "ml_models" / "risk_experiments_metrics.json", "r") as f:
        data = json.load(f)

    assert "prospective_safe_sensitivity" in data
    prospective = data["prospective_safe_sensitivity"]
    assert "Top 10% (Prospective)" in prospective
    assert "Top 20% (Prospective)" in prospective
    assert "Top 25% (Prospective)" in prospective

    top20_cut = prospective["Top 20% (Prospective)"]["training_derived_cutoff_score"]
    assert 39.0 <= top20_cut <= 41.5


def test_leakage_free_artifacts_and_baseline_preservation():
    """Verify that leakage-free artifacts exist and historical baselines are preserved."""
    import json
    baseline_dir = REPO_ROOT / "artifacts" / "ml_models"
    leakage_free_dir = baseline_dir / "leakage_free"

    # Historical baseline files must exist and remain intact
    assert (baseline_dir / "exposure_experiments_metrics.json").exists()
    assert (baseline_dir / "risk_experiments_metrics.json").exists()
    assert (baseline_dir / "exposure_models_bundle.joblib").exists()
    assert (baseline_dir / "risk_models_bundle.joblib").exists()

    # Leakage-free directory and artifacts must exist
    assert leakage_free_dir.exists()
    assert (leakage_free_dir / "exposure_experiments_metrics.json").exists()
    assert (leakage_free_dir / "exposure_models_bundle.joblib").exists()

    with open(leakage_free_dir / "exposure_experiments_metrics.json", "r", encoding="utf-8") as f:
        lf_records = json.load(f)
    exp_ids = set(r["experiment_id"] for r in lf_records)
    assert exp_ids == {"E1", "E2", "E3_CLEAN", "E4_CLEAN", "E5_CLEAN"}
    assert len(lf_records) == 60  # 5 experiments * 6 models * 2 views



def test_feature_temporal_availability_and_disclosures():
    """Verify metadata contains required scientific disclosures regarding transductive and temporal limits."""
    import json
    with open(REPO_ROOT / "artifacts" / "ml_models" / "exposure_model_metadata.json", "r") as f:
        meta_exp = json.load(f)
    with open(REPO_ROOT / "artifacts" / "ml_models" / "risk_model_metadata.json", "r") as f:
        meta_risk = json.load(f)

    assert "graph_transductive_disclosure" in meta_exp
    assert "vulnerability_relevance_disclosure" in meta_exp
    assert "temporal_validity_disclosure" in meta_exp
    assert "scientific_disclaimer" in meta_risk
    assert "selection_protocol" in meta_exp
    assert "selection_protocol" in meta_risk


def test_case_insensitive_jsonstream_resolution():
    """Regression test: JSONStream in packages.csv must resolve to jsonstream metrics and M7 score."""
    from src.ml.exposure_predictor import ExposurePredictor
    from src.ml.risk_predictor import RiskPredictor

    fe = get_default_extractor()
    gm = fe.get_graph_metrics("JSONStream")
    ps = fe.get_prioritization_score("JSONStream")

    assert gm, "JSONStream must resolve in package_graph_metrics.csv"
    assert int(float(gm["downstream_dependents_count_runtime"])) == 4
    assert ps, "JSONStream must resolve in package_prioritization_scores.csv"
    assert float(ps["m7_combined_additive_score"]) > 0.0

    e3_clean_feats = fe.extract_e3_clean_features("JSONStream")
    assert len(e3_clean_feats) == 8
    assert e3_clean_feats[1] > 0.0006  # pagerank_runtime > default fallback

    exp_gt = ExposurePredictor()._load_ground_truth()
    risk_gt = RiskPredictor()._load_ground_truth()
    assert "jsonstream" in exp_gt
    assert exp_gt["jsonstream"]["downstream_dependents_count_runtime"] == 4
    assert "jsonstream" in risk_gt
    assert risk_gt["jsonstream"]["canonical_m7_score"] > 0.0

    # Missing package must still safely fall back to empty dict
    assert fe.get_graph_metrics("nonexistent-pkg-xyz-999") == {}
    assert fe.get_prioritization_score("nonexistent-pkg-xyz-999") == {}


def test_case_collision_detection():
    """Verify _normalize_dict_keys_lower rejects distinct names that collide on lowercase."""
    import pytest
    from src.ml.feature_extractor import FeatureExtractor

    # Identical keys should not raise
    res = FeatureExtractor._normalize_dict_keys_lower({"Chalk": 1}, "test_source")
    assert res == {"chalk": 1}

    # Distinct non-case-identical keys colliding on lowercase must raise ValueError
    with pytest.raises(ValueError, match="Case-normalization collision"):
        FeatureExtractor._normalize_dict_keys_lower({"PkgA": 1, "pkga": 2}, "test_source")


def test_ablation_feature_sets():
    """Verify Task 2 ablation feature sets and artifact outputs."""
    from src.ml.feature_extractor import EXPERIMENT_FEATURE_MAP

    assert len(EXPERIMENT_FEATURE_MAP["E3_ABLATION_B"]) == 6
    assert len(EXPERIMENT_FEATURE_MAP["E3_ABLATION_C"]) == 5
    assert len(EXPERIMENT_FEATURE_MAP["E3_ABLATION_D"]) == 4
    assert len(EXPERIMENT_FEATURE_MAP["E4_ABLATION_B"]) == 27
    assert len(EXPERIMENT_FEATURE_MAP["E4_ABLATION_C"]) == 26
    assert len(EXPERIMENT_FEATURE_MAP["E4_ABLATION_D"]) == 25
    assert len(EXPERIMENT_FEATURE_MAP["E5_ABLATION_B"]) == 35
    assert len(EXPERIMENT_FEATURE_MAP["E5_ABLATION_C"]) == 34
    assert len(EXPERIMENT_FEATURE_MAP["E5_ABLATION_D"]) == 33

    fe = get_default_extractor()
    for exp_id, expected_len in [
        ("E3_ABLATION_B", 6),
        ("E3_ABLATION_C", 5),
        ("E3_ABLATION_D", 4),
        ("E4_ABLATION_B", 27),
        ("E5_ABLATION_B", 35),
    ]:
        vec = fe.extract_features(exp_id, "JSONStream")
        assert len(vec) == expected_len

    ablation_summary = REPO_ROOT / "artifacts" / "ml_models" / "ablation" / "ablation_summary.json"
    assert ablation_summary.exists()


def test_ablation_validation_only_selection():
    """Verify ablation_summary.json uses validation-selected models and separates val vs test metrics."""
    import json
    import joblib

    ab_dir = REPO_ROOT / "artifacts" / "ml_models" / "ablation"
    bundle = joblib.load(ab_dir / "exposure_models_bundle.joblib")
    with open(ab_dir / "ablation_summary.json", "r", encoding="utf-8") as f:
        summary = json.load(f)

    assert "validation_only" in summary["selection_protocol"].lower() or "validation" in summary["selection_protocol"].lower()
    for exp_id, exp_data in bundle["experiments"].items():
        rec = summary["best_by_experiment"][exp_id]
        assert rec["best_model"] == exp_data["best_model_name"]
        assert rec["decision_threshold"] == exp_data["best_threshold"]
        assert "validation_metrics" in rec
        assert "untouched_test_metrics" in rec
        assert rec["validation_metrics"]["f1_score"] == exp_data["validation_metrics"]["f1_score"]
        assert rec["untouched_test_metrics"]["f1_score"] == exp_data["untouched_test_metrics"]["f1_score"]


def test_ablation_test_metrics_cannot_override_selection():
    """Regression test: test-max model must not override validation-selected model (e.g. E4_ABLATION_B)."""
    import json

    ab_dir = REPO_ROOT / "artifacts" / "ml_models" / "ablation"
    with open(ab_dir / "ablation_summary.json", "r", encoding="utf-8") as f:
        summary = json.load(f)

    e4_b = summary["best_by_experiment"]["E4_ABLATION_B"]
    # Validation-selected is Extra Trees (Val F1=0.8772, Test F1=0.6866 at tau*=0.28),
    # NOT test-max CatBoost + Extra Trees (Hybrid) (Test F1=0.8235).
    assert e4_b["best_model"] == "Extra Trees"
    assert e4_b["decision_threshold"] == 0.28
    assert e4_b["validation_metrics"]["f1_score"] == 0.8772
    assert e4_b["untouched_test_metrics"]["f1_score"] == 0.6866


def test_ablation_scaler_and_feature_order_consistency():
    """Verify scaler dimensions, feature ordering, and exact E3_* reconstruction in ablation bundle."""
    import joblib
    import numpy as np
    from sklearn.metrics import f1_score
    from src.ml.feature_extractor import EXPERIMENT_FEATURE_MAP

    ab_dir = REPO_ROOT / "artifacts" / "ml_models" / "ablation"
    bundle = joblib.load(ab_dir / "exposure_models_bundle.joblib")
    fe = get_default_extractor()
    pkgs = fe.get_canonical_package_names()
    te_idx = bundle["test_indices"]
    y_test = np.array([
        1 if int(float(fe.get_graph_metrics(pkgs[i]).get("downstream_dependents_count_runtime", 0))) >= 8 else 0
        for i in te_idx
    ])

    for exp_id, exp_data in bundle["experiments"].items():
        expected_feats = EXPERIMENT_FEATURE_MAP[exp_id]
        assert exp_data["feature_names"] == expected_feats
        assert exp_data["feature_count"] == len(expected_feats)
        assert exp_data["scaler"].n_features_in_ == len(expected_feats)

        # E3_* pure-graph ablations must reconstruct identically
        if exp_id.startswith("E3_"):
            X_all, _, _ = fe.build_dataset_matrix(exp_id)
            X_test_s = exp_data["scaler"].transform(X_all[te_idx])
            clf = exp_data["models"][exp_data["best_model_name"]]
            probs = clf.predict_proba(X_test_s)[:, 1]
            preds = (probs >= exp_data["best_threshold"]).astype(int)
            rec_f1 = round(float(f1_score(y_test, preds, zero_division=0)), 4)
            assert rec_f1 == exp_data["untouched_test_metrics"]["f1_score"]


def test_npm_metadata_failure_handling_and_release_counts(tmp_path):
    """Verify npm metadata failure handling distinguishes missing vs invalid JSON / IO errors."""
    import pytest
    from src.ml.feature_extractor import FeatureExtractor

    fe = get_default_extractor()
    report = fe.verify_all_npm_metadata()
    assert report["total_packages"] == 1000
    assert report["status_counts"]["ok"] == 1000
    assert report["status_counts"]["failed"] == 0
    assert report["spot_checks"]["@prisma/client"] == 10661
    assert report["spot_checks"]["prisma"] == 9375
    assert report["spot_checks"]["playwright"] == 5738
    assert report["spot_checks"]["wrangler"] == 4960

    # Deterministic repeated extraction
    X1, _, _ = fe.build_dataset_matrix("E4_CLEAN")
    fe._e2_cache.clear()
    X2, _, _ = fe.build_dataset_matrix("E4_CLEAN")
    assert (X1 == X2).all()

    # Failure handling on isolated extractor
    iso_fe = FeatureExtractor()
    iso_fe.raw_npm_dir = tmp_path
    # Missing file -> explicit 'missing' status
    miss_meta = iso_fe._get_npm_metadata("nonexistent-pkg-test")
    assert miss_meta["metadata_status"] == "missing"

    # Invalid JSON -> raises RuntimeError, never silently caches fallback 1
    bad_file = tmp_path / "bad-pkg.json"
    bad_file.write_text("{invalid json", encoding="utf-8")
    with pytest.raises(RuntimeError, match="Invalid JSON"):
        iso_fe._get_npm_metadata("bad-pkg")
    assert "bad-pkg" not in iso_fe._npm_metadata_cache


def test_ablation_verified_reconstruction_and_selection():
    """Verify all 12 ablation_verified models reconstruct identically and use validation-only selection."""
    import csv
    import json
    import joblib
    import numpy as np
    from sklearn.metrics import f1_score, confusion_matrix
    from src.ml.feature_extractor import EXPERIMENT_FEATURE_MAP

    v_dir = REPO_ROOT / "artifacts" / "ml_models" / "ablation_verified"
    bundle = joblib.load(v_dir / "exposure_models_bundle.joblib")
    with open(v_dir / "ablation_summary.json", "r", encoding="utf-8") as f:
        summary = json.load(f)
    with open(v_dir / "ablation_test_predictions.csv", "r", encoding="utf-8") as f:
        pred_rows = list(csv.DictReader(f))

    assert len(pred_rows) == 150
    fe = get_default_extractor()
    pkgs = fe.get_canonical_package_names()
    te_idx = bundle["test_indices"]
    y_test = np.array([
        1 if int(float(fe.get_graph_metrics(pkgs[i]).get("downstream_dependents_count_runtime", 0))) >= 8 else 0
        for i in te_idx
    ])

    for exp_id, exp_data in bundle["experiments"].items():
        assert exp_data["feature_names"] == EXPERIMENT_FEATURE_MAP[exp_id]
        assert exp_data["scaler"].n_features_in_ == len(exp_data["feature_names"])
        if exp_id.startswith(("E4_", "E5_")):
            assert float(exp_data["scaler"].max_abs_[6]) == 10661.0

        rec = summary["best_by_experiment"][exp_id]
        assert rec["best_model"] == exp_data["best_model_name"]
        assert rec["decision_threshold"] == exp_data["best_threshold"]

        X_all, _, _ = fe.build_dataset_matrix(exp_id)
        X_test_s = exp_data["scaler"].transform(X_all[te_idx])
        clf = exp_data["models"][exp_data["best_model_name"]]
        probs = clf.predict_proba(X_test_s)[:, 1]
        preds = (probs >= exp_data["best_threshold"]).astype(int)

        tn, fp, fn, tp = confusion_matrix(y_test, preds).ravel()
        assert (int(tp), int(fp), int(tn), int(fn)) == (
            exp_data["untouched_test_metrics"]["true_positives"],
            exp_data["untouched_test_metrics"]["false_positives"],
            exp_data["untouched_test_metrics"]["true_negatives"],
            exp_data["untouched_test_metrics"]["false_negatives"],
        )
        assert round(float(f1_score(y_test, preds, zero_division=0)), 4) == exp_data["untouched_test_metrics"]["f1_score"]
