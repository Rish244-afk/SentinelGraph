"""
SentinelGraph API Automated Test Suite.

Verifies all backend read-only endpoints, schema compliance,
data accuracy, status counts, and error handling.
"""

import sys
from pathlib import Path
import pytest
from fastapi.testclient import TestClient

REPO_ROOT = Path(__file__).resolve().parent.parent.parent.parent
sys.path.insert(0, str(REPO_ROOT))

from application.backend.main import app

client = TestClient(app)


def test_api_root():
    response = client.get("/api")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ONLINE"
    assert "SentinelGraph" in data["platform"]
    assert data["baseline_commit"] == "2c045c9"


def test_overview_kpis():
    response = client.get("/api/overview")
    assert response.status_code == 200
    data = response.json()
    assert data["canonical_packages_count"] == 1000
    assert data["runtime_induced_nodes"] == 1000
    assert data["runtime_induced_edges"] == 2223
    assert data["status_counts"]["MATCHED_VULNERABILITY"] == 6
    assert data["status_counts"]["NO_KNOWN_MATCH"] == 994
    assert data["status_counts"]["QUERY_FAILED"] == 2
    assert data["known_advisories_count"] == 6
    assert data["giant_component_fraction"] == 0.985
    assert len(data["top_packages_pagerank"]) == 10
    assert len(data["top_packages_indegree"]) == 10


def test_graph_data():
    response = client.get("/api/graph/data?view=runtime_induced&limit=250")
    assert response.status_code == 200
    data = response.json()
    assert data["view"] == "runtime_induced"
    assert data["total_graph_nodes"] == 1000
    assert data["total_graph_edges"] == 2223
    assert len(data["nodes"]) == 250
    assert len(data["links"]) > 0
    # Verify link structure
    link = data["links"][0]
    assert "source" in link
    assert "target" in link


def test_package_detail_positive():
    response = client.get("/api/graph/package/hoek")
    assert response.status_code == 200
    data = response.json()
    assert data["package_name"] == "hoek"
    assert data["status"] == "MATCHED_VULNERABILITY"
    assert data["matched_advisories_count"] == 1
    assert data["dependents_count"] == 8
    assert "ego_network" in data
    assert len(data["ego_network"]["nodes"]) > 1


def test_package_detail_negative_not_found():
    response = client.get("/api/graph/package/non_existent_package_xyz_999")
    assert response.status_code == 404


def test_package_search():
    response = client.get("/api/graph/search?q=chalk")
    assert response.status_code == 200
    data = response.json()
    assert data["count"] >= 1
    assert "chalk" in data["results"]


def test_vulnerabilities_list():
    response = client.get("/api/vulnerabilities?page=1&page_size=20")
    assert response.status_code == 200
    data = response.json()
    assert data["total"] == 1002
    assert len(data["items"]) == 20
    # Positive packages should be sorted first
    first_item = data["items"][0]
    assert first_item["status"] == "MATCHED_VULNERABILITY"


def test_vulnerabilities_positives():
    response = client.get("/api/vulnerabilities/positives")
    assert response.status_code == 200
    data = response.json()
    assert data["count"] == 6
    names = {p["package_name"] for p in data["positive_packages"]}
    assert names == {"hoek", "ammo", "hapi", "node-forge", "urllib", "request"}


def test_prioritization_scores():
    response = client.get("/api/prioritization/scores?model=M7&page=1&page_size=25")
    assert response.status_code == 200
    data = response.json()
    assert data["model"] == "M7"
    assert data["total"] == 1000
    assert len(data["items"]) == 25
    # Check score ordering
    scores = [it["active_model_score"] for it in data["items"]]
    assert scores == sorted(scores, reverse=True)


def test_prioritization_dynamic_alpha():
    response = client.get("/api/prioritization/scores?model=M7&alpha=0.8&page=1&page_size=10")
    assert response.status_code == 200
    data = response.json()
    assert data["alpha_applied"] == 0.8
    assert len(data["items"]) == 10


def test_prioritization_correlations():
    response = client.get("/api/prioritization/correlations")
    assert response.status_code == 200
    data = response.json()
    assert len(data["correlations"]) > 0


def test_simulation_scenarios():
    response = client.get("/api/simulation/scenarios")
    assert response.status_code == 200
    data = response.json()
    assert data["count"] == 15
    assert len(data["scenarios"]) == 15


def test_simulation_scenario_detail():
    response = client.get("/api/simulation/scenarios/SCEN_NODE_HOEK")
    assert response.status_code == 200
    data = response.json()
    assert data["scenario_id"] == "SCEN_NODE_HOEK"
    assert "metrics" in data
    assert "affected_nodes" in data


def test_optimization_solutions():
    response = client.get("/api/optimization/solutions")
    assert response.status_code == 200
    data = response.json()
    assert data["count"] == 16
    assert len(data["solutions"]) == 16
    # Check that actions are included
    assert len(data["solutions"][0]["actions"]) > 0


def test_about_methodology():
    response = client.get("/api/about")
    assert response.status_code == 200
    data = response.json()
    assert "SentinelGraph" in data["project_title"]
    assert "conventions" in data["graph_conventions"]["edge_orientation"] or "A -> B" in data["graph_conventions"]["edge_orientation"]


def test_interactive_simulation_node_removal():
    payload = {
        "graph_view": "runtime_induced",
        "action_type": "REMOVE_NODE",
        "target_node": "request",
    }
    response = client.post("/api/simulation/run", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "SIMULATION_SUCCESS"
    assert data["metrics"]["delta_nodes"] == -1
    assert data["metrics"]["delta_edges"] < 0
    assert len(data["affected_nodes"]) > 0


def test_interactive_simulation_invalid_node():
    payload = {
        "graph_view": "runtime_induced",
        "action_type": "REMOVE_NODE",
        "target_node": "nonexistent-pkg-xyz-999",
    }
    response = client.post("/api/simulation/run", json=payload)
    assert response.status_code == 404


def test_interactive_simulation_edge_removal():
    payload = {
        "graph_view": "runtime_induced",
        "action_type": "REMOVE_EDGE",
        "source_package": "ammo",
        "target_package": "hoek",
    }
    response = client.post("/api/simulation/run", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "SIMULATION_SUCCESS"
    assert data["metrics"]["delta_nodes"] == 0
    assert data["metrics"]["delta_edges"] == -1
    assert len(data["affected_nodes"]) == 2


def test_project_analyzer_manifest():
    manifest = """
    {
        "name": "enterprise-test-app",
        "version": "1.0.0",
        "dependencies": {
            "express": "^4.18.2",
            "request": "2.88.2",
            "lodash": "^4.17.21"
        },
        "devDependencies": {
            "jest": "^29.0.0"
        }
    }
    """
    response = client.post("/api/project/analyze", json={"manifest_content": manifest})
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ANALYSIS_SUCCESS"
    assert data["project_name"] == "enterprise-test-app"
    assert data["summary"]["total_dependencies"] == 4
    assert data["summary"]["vulnerable_dependencies_count"] >= 1
    assert any(p["package_name"] == "request" for p in data["vulnerable_packages"])


def test_project_analyzer_invalid_json():
    response = client.post("/api/project/analyze", json={"manifest_content": "{ invalid json"})
    assert response.status_code == 400


def test_live_osv_lookup_response():
    response = client.post("/api/vulnerabilities/live-lookup", json={"package_name": "request", "version": "2.88.2"})
    assert response.status_code == 200
    data = response.json()
    assert data["status"] in ["MATCHED_VULNERABILITY", "NO_KNOWN_MATCH", "NETWORK_UNAVAILABLE"]
    assert "advisories" in data


def test_ml_metrics_response_shape_and_metadata():
    response = client.get("/api/ml/metrics")
    assert response.status_code == 200
    data = response.json()
    assert "metadata" in data
    assert "metrics" in data
    assert data["model_count"] == 9
    assert data["metadata"]["target"] == "downstream_dependents_count_runtime >= 8"
    assert data["metadata"]["positive_negative_distribution"] == "196/804"
    assert data["metadata"]["split"] == "700/150/150 (Train/Validation/Test)"
    assert data["metadata"]["cohort_size"] == 1000
    assert "offline experiment" in data["metadata"]["status"].lower()
    assert "Weak but real signal" in data["metadata"]["framing"]


def test_ml_metrics_nine_models_and_threshold_views():
    response = client.get("/api/ml/metrics")
    assert response.status_code == 200
    data = response.json()
    metrics = data["metrics"]
    assert len(metrics) == 18  # 9 models x 2 views

    model_ids = set(m["model_id"] for m in metrics)
    assert model_ids == set(range(1, 10))

    views = set(m["evaluation_view"] for m in metrics)
    assert "View A (Default 0.50)" in views
    assert "View B (Validation-Tuned)" in views

    # Each model has exactly one View A and one View B record
    for mid in range(1, 10):
        model_records = [m for m in metrics if m["model_id"] == mid]
        assert len(model_records) == 2
        rec_a = next(r for r in model_records if "Default 0.50" in r["evaluation_view"])
        rec_b = next(r for r in model_records if "Validation-Tuned" in r["evaluation_view"])
        assert rec_a["decision_threshold"] == 0.50
        assert 0.0 < rec_b["decision_threshold"] < 1.0
        assert rec_a["roc_auc"] == rec_b["roc_auc"]
        assert rec_a["pr_auc"] == rec_b["pr_auc"]



def test_six_models_benchmark():
    response = client.get("/api/ml/six-models")
    assert response.status_code == 200
    data = response.json()
    assert "metadata" in data
    assert "selected_model" in data
    assert data["selected_model"] == "CatBoost"
    metrics = data["metrics"]
    assert len(metrics) == 12  # 6 models x 2 views
    model_names = set(m["model_name"] for m in metrics)
    assert model_names == {
        "CatBoost",
        "Extra Trees",
        "HistGradientBoosting",
        "Gradient Boosting",
        "CatBoost + Extra Trees (Hybrid)",
        "HistGradientBoosting + AdaBoost (Hybrid)",
    }
    # Check that View B has tuned thresholds
    view_b = [m for m in metrics if "View B" in m["view"]]
    assert len(view_b) == 6
    for m in view_b:
        assert 0.10 <= m["decision_threshold"] <= 0.40
        assert m["f1_score"] > 0.0


def test_best_model_endpoint():
    response = client.get("/api/ml/best-model")
    assert response.status_code == 200
    data = response.json()
    assert "model_metadata" in data
    assert "feature_schema" in data
    meta = data["model_metadata"]
    assert meta["selected_model"] == "CatBoost"
    assert meta["calibrated_decision_threshold"] == 0.29
    assert "selection_rationale" in meta
    schema = data["feature_schema"]
    assert schema["feature_count"] == 11
    assert len(schema["features"]) == 11


def test_predict_package_exposure_canonical_known():
    # Test prediction for canonical 'chalk'
    payload = {
        "package_name": "chalk",
        "latest_version": "5.3.0",
        "direct_dependencies_count": 0,
        "dev_dependencies_count": 10,
        "peer_dependencies_count": 0,
        "optional_dependencies_count": 0,
    }
    response = client.post("/api/ml/predict", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["package_name"] == "chalk"
    assert data["predicted_label"] == 1
    assert data["exposure_classification"] == "HIGH SYSTEMIC EXPOSURE"
    assert data["calibrated_probability"] >= 0.29
    assert data["decision_threshold"] == 0.29
    assert data["ground_truth"]["ground_truth_available"] is True
    assert data["ground_truth"]["measured_downstream_reach"] == 54
    assert data["ground_truth"]["prediction_matches_actual"] is True


def test_security_heuristics_corpus_endpoint():
    response = client.get("/api/security/heuristics?only_flagged=true&limit=20")
    assert response.status_code == 200
    data = response.json()
    assert data["total_packages_scanned"] == 1000
    assert data["flagged_packages_count"] + data["clean_packages_count"] == 1000
    assert len(data["records"]) <= 20
    for rec in data["records"]:
        assert rec["classification"] == "HEURISTIC_REVIEW_INDICATOR"
        assert "NOT proof of malicious intent" in rec["disclaimer"]


def test_security_analyze_manifest_valid_and_malformed():
    # 1. Valid manifest with lifecycle script & unbounded spec
    payload = {
        "manifest_content": (
            '{"name": "lodahs", "scripts": {"postinstall": "node build.js"}, '
            '"dependencies": {"chalk": "*"}}'
        )
    }
    resp = client.post("/api/security/analyze-manifest", json=payload)
    assert resp.status_code == 200
    res = resp.json()
    assert res["classification"] == "HEURISTIC_REVIEW_INDICATOR"
    inds = {i["indicator"] for i in res["indicators"]}
    assert "NAME_SIMILARITY_TYPOSQUAT_CANDIDATE" in inds
    assert "LIFECYCLE_SCRIPT_PRESENT" in inds
    assert "UNBOUNDED_DEPENDENCY_SPEC" in inds

    # 2. Malformed JSON rejected with 400
    resp_bad = client.post("/api/security/analyze-manifest", json={"manifest_content": "{not-json"})
    assert resp_bad.status_code == 400

    # 3. Non-object JSON rejected with 400
    resp_arr = client.post("/api/security/analyze-manifest", json={"manifest_content": "[1, 2, 3]"})
    assert resp_arr.status_code == 400



def test_predict_package_exposure_validation_error():
    # Negative dependency count should fail validation
    payload = {
        "package_name": "invalid-pkg",
        "latest_version": "1.0.0",
        "direct_dependencies_count": -5,
    }
    response = client.post("/api/ml/predict", json=payload)
    assert response.status_code in [422, 400]


def test_predict_vs_actual_known_package():
    response = client.get("/api/ml/predict-vs-actual/semver")
    assert response.status_code == 200
    data = response.json()
    assert data["package_name"] == "semver"
    assert data["predicted_label"] == 1
    assert data["ground_truth"]["ground_truth_available"] is True
    assert data["ground_truth"]["measured_downstream_reach"] == 67
    assert data["ground_truth"]["measured_in_degree"] == 49


def test_predict_vs_actual_unknown_package():
    response = client.get("/api/ml/predict-vs-actual/non-existent-pkg-xyz-12345")
    assert response.status_code == 404
