"""
SentinelGraph API - Machine Learning Router.

Exposes:
1. Task 1: Systemic Exposure Prediction
   - E1..E5 multi-experiment benchmark metrics across six models
   - Best exposure model details, metadata, and feature schema
   - Live systemic exposure prediction with experiment selection
   - Prediction vs actual empirical comparison with transductive disclosure
2. Task 2: Overall Risk Prioritization (M7 Surrogate)
   - R1..R4 multi-experiment regression and classification metrics
   - Best risk regressor and classifier details, metadata, and schema
   - Live risk score prediction and top 20% prioritization classification
   - Prediction vs canonical M7 score and rank comparison
3. Backward Compatibility
   - Legacy routes (/api/ml/six-models, /api/ml/best-model, /api/ml/predict, /api/ml/metrics)
"""

from __future__ import annotations

import csv
import json
import logging
from pathlib import Path
from typing import Any, Dict, List, Optional

from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel, Field

from src.ml.exposure_predictor import ExposurePredictor, get_default_predictor
from src.ml.risk_predictor import RiskPredictor, get_default_risk_predictor

logger = logging.getLogger("sentinelgraph.api.ml")

router = APIRouter(prefix="", tags=["Machine Learning"])

REPO_ROOT = Path(__file__).resolve().parents[3]
ARTIFACTS_ML_DIR = REPO_ROOT / "artifacts" / "ml_models"

# Task 1 Artifacts
EXPOSURE_EXPERIMENTS_JSON = ARTIFACTS_ML_DIR / "exposure_experiments_metrics.json"
EXPOSURE_METADATA_JSON = ARTIFACTS_ML_DIR / "model_metadata.json"
EXPOSURE_SCHEMA_JSON = ARTIFACTS_ML_DIR / "feature_schema.json"
EXPOSURE_RESEARCH_METADATA_JSON = ARTIFACTS_ML_DIR / "exposure_model_metadata.json"
EXPOSURE_RESEARCH_SCHEMA_JSON = ARTIFACTS_ML_DIR / "exposure_feature_schema.json"
SIX_MODELS_JSON_PATH = ARTIFACTS_ML_DIR / "six_model_metrics.json"
HISTORICAL_METRICS_CSV_PATH = REPO_ROOT / "artifacts" / "ml_experiments" / "all_model_metrics.csv"
ABLATION_VERIFIED_SUMMARY_JSON = ARTIFACTS_ML_DIR / "ablation_verified" / "ablation_summary.json"
ABLATION_VERIFIED_METRICS_JSON = ARTIFACTS_ML_DIR / "ablation_verified" / "exposure_experiments_metrics.json"
LEAKAGE_FREE_METRICS_JSON = ARTIFACTS_ML_DIR / "leakage_free" / "exposure_experiments_metrics.json"

# Task 2 Artifacts
RISK_EXPERIMENTS_JSON = ARTIFACTS_ML_DIR / "risk_experiments_metrics.json"
RISK_METADATA_JSON = ARTIFACTS_ML_DIR / "risk_model_metadata.json"
RISK_SCHEMA_JSON = ARTIFACTS_ML_DIR / "risk_feature_schema.json"


# =============================================================================
# Request / Response Schemas
# =============================================================================

class ManifestPredictionRequest(BaseModel):
    """Input payload representing package declarations and optional metadata."""
    package_name: str = Field(
        default="custom-package",
        description="Name of the package or module",
    )
    latest_version: str = Field(
        default="1.0.0",
        description="SemVer version string (e.g. 1.2.3, 0.4.1)",
    )
    direct_dependencies_count: Optional[float] = Field(
        default=None,
        ge=0,
        description="Number of runtime dependencies declared",
    )
    dev_dependencies_count: Optional[float] = Field(
        default=None,
        ge=0,
        description="Number of dev dependencies declared",
    )
    peer_dependencies_count: Optional[float] = Field(
        default=None,
        ge=0,
        description="Number of peer dependencies declared",
    )
    optional_dependencies_count: Optional[float] = Field(
        default=None,
        ge=0,
        description="Number of optional dependencies declared",
    )
    dependencies: Optional[Dict[str, str]] = Field(
        default=None,
        description="Raw dependencies mapping package name to version constraint",
    )
    devDependencies: Optional[Dict[str, str]] = Field(
        default=None,
        description="Raw devDependencies mapping package name to version constraint",
    )
    total_releases_count: Optional[int] = Field(
        default=None,
        ge=1,
        description="Total published versions count from npm",
    )
    in_degree: Optional[float] = Field(
        default=None,
        ge=0,
        description="Optional in-degree override for graph experiments",
    )
    out_degree: Optional[float] = Field(
        default=None,
        ge=0,
        description="Optional out-degree override for graph experiments",
    )
    pagerank: Optional[float] = Field(
        default=None,
        ge=0,
        description="Optional PageRank override for graph experiments",
    )
    matched_advisories_count: Optional[float] = Field(
        default=None,
        ge=0,
        description="Optional known advisories count override",
    )


# =============================================================================
# Helper Loaders
# =============================================================================

def load_json_file(path: Path, desc: str) -> Any:
    if not path.exists():
        raise HTTPException(
            status_code=404, detail=f"{desc} artifact not found at {path.name}."
        )
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def load_nine_model_metrics() -> List[Dict[str, Any]]:
    if not HISTORICAL_METRICS_CSV_PATH.exists():
        raise HTTPException(status_code=404, detail="Historical metrics artifact not found.")

    records: List[Dict[str, Any]] = []
    with open(HISTORICAL_METRICS_CSV_PATH, "r", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        for row in reader:
            records.append({
                "model_id": int(row["model_id"]),
                "team_member": row["team_member"],
                "model_name": row["model_name"],
                "algorithm_family": row["algorithm_family"],
                "implementation_library": row["implementation_library"],
                "evaluation_view": row["evaluation_view"],
                "decision_threshold": float(row["decision_threshold"]),
                "accuracy": float(row["accuracy"]),
                "precision": float(row["precision"]),
                "recall": float(row["recall"]),
                "f1_score": float(row["f1_score"]),
                "pr_auc": float(row["pr_auc"]),
                "roc_auc": float(row["roc_auc"]),
                "tp": int(row["tp"]),
                "fp": int(row["fp"]),
                "tn": int(row["tn"]),
                "fn": int(row["fn"]),
                "training_time_seconds": float(row["training_time_seconds"]),
                "inference_time_seconds": float(row["inference_time_seconds"]),
                "execution_status": row["execution_status"],
            })
    return records


# =============================================================================
# TASK 1: Systemic Exposure Endpoints
# =============================================================================

@router.get("/api/ml/exposure/experiments")
@router.get("/ml/exposure/experiments")
def get_exposure_experiments() -> Dict[str, Any]:
    """Retrieve all Task 1 exposure experiment results across E1..E5."""
    metrics = load_json_file(EXPOSURE_EXPERIMENTS_JSON, "Exposure experiments metrics")
    meta_path = EXPOSURE_RESEARCH_METADATA_JSON if EXPOSURE_RESEARCH_METADATA_JSON.exists() else EXPOSURE_METADATA_JSON
    metadata = load_json_file(meta_path, "Exposure model metadata")
    return {
        "task": "Systemic Exposure Prediction (downstream_dependents_count_runtime >= 8)",
        "experiments": ["E1", "E2", "E3", "E4", "E5"],
        "experiment_descriptions": {
            "E1": "Baseline Manifest Metadata (11 features, fixed SemVer prerelease logic)",
            "E2": "Enhanced Package Metadata (21 features: SemVer, morphology, spec diversity, engines/bin/funding)",
            "E3": "Graph-Aware Topological Features (11 features: in/out degree, PageRank, betweenness, clustering)",
            "E4": "Combined Metadata and Graph Features (32 features: E2 + E3)",
            "E5": "Combined Metadata, Graph, and Vulnerability Features (40 features: E4 + OSV advisories)",
        },
        "selected_model": metadata.get("selected_model"),
        "selected_experiment": metadata.get("selected_experiment"),
        "metadata": metadata,
        "metrics": metrics,
    }


@router.get("/api/ml/exposure/ablation-verified")
@router.get("/ml/exposure/ablation-verified")
def get_verified_ablation_experiments() -> Dict[str, Any]:
    """Retrieve verified leakage-reduced ablation results from artifacts/ml_models/ablation_verified/."""
    summary = load_json_file(ABLATION_VERIFIED_SUMMARY_JSON, "Verified ablation summary")
    metrics = load_json_file(ABLATION_VERIFIED_METRICS_JSON, "Verified ablation metrics")
    lf_metrics = load_json_file(LEAKAGE_FREE_METRICS_JSON, "Leakage-free baseline metrics")

    # E1/E2 validation-selected baselines from leakage_free (Gradient Boosting tau*=0.31, CatBoost+ET tau*=0.25)
    e1_rec = next((r for r in lf_metrics if r["experiment_id"] == "E1" and r["model_name"] == "Gradient Boosting" and "View B" in r["view"]), None)
    e2_rec = next((r for r in lf_metrics if r["experiment_id"] == "E2" and r["model_name"] == "CatBoost + Extra Trees (Hybrid)" and "View B" in r["view"]), None)

    best_by_exp = summary.get("best_by_experiment", {})
    clean_cards = []
    if e1_rec:
        clean_cards.append({
            "id": "E1", "filterId": "E1", "name": "Manifest Baseline", "feats": "11 feats",
            "f1": f"{e1_rec['f1_score']:.4f}", "prauc": f"{e1_rec['pr_auc']:.4f}",
            "roc": f"{e1_rec['roc_auc']:.4f}", "highlight": False,
        })
    if e2_rec:
        clean_cards.append({
            "id": "E2", "filterId": "E2", "name": "Enhanced Metadata", "feats": "21 feats",
            "f1": f"{e2_rec['f1_score']:.4f}", "prauc": f"{e2_rec['pr_auc']:.4f}",
            "roc": f"{e2_rec['roc_auc']:.4f}", "highlight": False,
        })
    for cid, label, fid, hl in [
        ("E3_CLEAN", "Graph-Aware (Clean)", "E3", True),
        ("E4_CLEAN", "Metadata + Graph (Clean)", "E4", False),
        ("E5_CLEAN", "Full + Vuln (Clean)", "E5", False),
    ]:
        if cid in best_by_exp:
            t = best_by_exp[cid]["untouched_test_metrics"]
            clean_cards.append({
                "id": cid, "filterId": fid, "name": label,
                "feats": f"{best_by_exp[cid]['feature_count']} feats",
                "f1": f"{t['f1_score']:.4f}", "prauc": f"{t['pr_auc']:.4f}",
                "roc": f"{t['roc_auc']:.4f}", "highlight": hl,
            })

    return {
        "source": "artifacts/ml_models/ablation_verified/",
        "selection_protocol": summary.get("selection_protocol"),
        "metadata_verification": summary.get("metadata_verification", {}).get("status_counts"),
        "clean_cards": clean_cards,
        "best_by_experiment": best_by_exp,
        "metrics": metrics,
    }


@router.get("/api/ml/exposure/best-model")
@router.get("/ml/exposure/best-model")
def get_exposure_best_model() -> Dict[str, Any]:
    """Retrieve Task 1 best model details, selection rationale, and feature schema."""
    meta_path = EXPOSURE_RESEARCH_METADATA_JSON if EXPOSURE_RESEARCH_METADATA_JSON.exists() else EXPOSURE_METADATA_JSON
    schema_path = EXPOSURE_RESEARCH_SCHEMA_JSON if EXPOSURE_RESEARCH_SCHEMA_JSON.exists() else EXPOSURE_SCHEMA_JSON
    metadata = load_json_file(meta_path, "Exposure model metadata")
    schema = load_json_file(schema_path, "Exposure feature schema")
    return {
        "model_metadata": metadata,
        "feature_schema": schema,
    }


@router.post("/api/ml/exposure/predict")
@router.post("/ml/exposure/predict")
def predict_package_exposure_v2(
    manifest: ManifestPredictionRequest,
    experiment_id: Optional[str] = Query(default=None, description="Experiment ID: E1, E2, E3, E4, E5 (defaults to E3)"),
    compare_ground_truth: bool = Query(default=True, description="Compare against canonical graph if available"),
) -> Dict[str, Any]:
    """Predict systemic exposure for a package with experiment selection."""
    try:
        predictor = get_default_predictor()
        res = predictor.predict(
            manifest=manifest.model_dump(),
            experiment_id=experiment_id,
            include_ground_truth=compare_ground_truth,
        )
        return res.to_dict()
    except ValueError as err:
        raise HTTPException(status_code=422, detail=f"Input validation error: {err}")
    except Exception as err:
        logger.exception("Exposure prediction failed")
        raise HTTPException(status_code=500, detail=f"Prediction failed: {err}")


@router.get("/api/ml/exposure/predict-vs-actual/{package_name}")
@router.get("/ml/exposure/predict-vs-actual/{package_name}")
def compare_exposure_prediction_vs_actual(
    package_name: str,
    experiment_id: Optional[str] = Query(default=None, description="Experiment ID: E1, E2, E3, E4, E5"),
) -> Dict[str, Any]:
    """Compare exposure prediction against observed graph metrics for a canonical package."""
    predictor = get_default_predictor()
    clean_name = package_name.strip()
    return predictor.predict(
        manifest={"package_name": clean_name},
        experiment_id=experiment_id,
        include_ground_truth=True,
    ).to_dict()


# =============================================================================
# TASK 2: Overall Risk Prioritization Endpoints (M7 Surrogate)
# =============================================================================

@router.get("/api/ml/risk/experiments")
@router.get("/ml/risk/experiments")
def get_risk_experiments() -> Dict[str, Any]:
    """Retrieve all Task 2 risk prioritization experiment results across R1..R4."""
    metrics = load_json_file(RISK_EXPERIMENTS_JSON, "Risk experiments metrics")
    metadata = load_json_file(RISK_METADATA_JSON, "Risk model metadata")
    return {
        "task": "Overall Risk Prioritization (M7 Surrogate Learning)",
        "formula": "M7 = 0.5 * S_vuln + 0.5 * S_graph",
        "experiments": ["R1", "R2", "R3", "R4"],
        "experiment_descriptions": {
            "R1": "Metadata Only (21 features)",
            "R2": "Metadata + Graph (32 features)",
            "R3": "Metadata + Vulnerability (29 features)",
            "R4": "Metadata + Graph + Vulnerability (40 features)",
        },
        "metadata": metadata,
        "regression_metrics": metrics.get("regression", []),
        "classification_metrics": metrics.get("classification", []),
        "best_regressor": metrics.get("best_regressor", {}),
        "best_classifier": metrics.get("best_classifier", {}),
    }


@router.get("/api/ml/risk/best-model")
@router.get("/ml/risk/best-model")
def get_risk_best_model() -> Dict[str, Any]:
    """Retrieve Task 2 winning regressor and classifier details and schemas."""
    metadata = load_json_file(RISK_METADATA_JSON, "Risk model metadata")
    schema = load_json_file(RISK_SCHEMA_JSON, "Risk feature schema")
    return {
        "model_metadata": metadata,
        "feature_schema": schema,
    }


@router.post("/api/ml/risk/predict")
@router.post("/ml/risk/predict")
def predict_package_risk(
    manifest: ManifestPredictionRequest,
    experiment_id: Optional[str] = Query(default=None, description="Experiment ID: R1, R2, R3, R4 (defaults to R4)"),
    compare_ground_truth: bool = Query(default=True, description="Compare against canonical M7 prioritization"),
) -> Dict[str, Any]:
    """Predict package overall risk score and top 20% priority classification."""
    try:
        predictor = get_default_risk_predictor()
        res = predictor.predict(
            manifest=manifest.model_dump(),
            experiment_id=experiment_id,
            include_ground_truth=compare_ground_truth,
        )
        return res.to_dict()
    except ValueError as err:
        raise HTTPException(status_code=422, detail=f"Input validation error: {err}")
    except Exception as err:
        logger.exception("Risk prediction failed")
        raise HTTPException(status_code=500, detail=f"Prediction failed: {err}")


@router.get("/api/ml/risk/predict-vs-actual/{package_name}")
@router.get("/ml/risk/predict-vs-actual/{package_name}")
def compare_risk_prediction_vs_actual(
    package_name: str,
    experiment_id: Optional[str] = Query(default=None, description="Experiment ID: R1, R2, R3, R4"),
) -> Dict[str, Any]:
    """Compare predicted risk against canonical M7 prioritization score and rank."""
    predictor = get_default_risk_predictor()
    clean_name = package_name.strip()
    return predictor.predict(
        manifest={"package_name": clean_name},
        experiment_id=experiment_id,
        include_ground_truth=True,
    ).to_dict()


# =============================================================================
# BACKWARD COMPATIBILITY ENDPOINTS (Legacy routes)
# =============================================================================

@router.get("/api/ml/six-models")
@router.get("/ml/six-models")
def get_six_model_comparison() -> Dict[str, Any]:
    """Retrieve benchmark results for the six ML approaches on baseline E1."""
    metrics = load_json_file(SIX_MODELS_JSON_PATH, "Six-model metrics")
    metadata = load_json_file(EXPOSURE_METADATA_JSON, "Exposure model metadata")
    return {
        "metadata": {
            "target": "downstream_dependents_count_runtime >= 8",
            "task": "High Systemic Exposure Prediction",
            "dataset": "Canonical npm corpus (1,000 packages: 196 pos / 804 neg)",
            "split": "Stratified 700 Train / 150 Val / 150 Test (Random State 42)",
            "preprocessor": "MaxAbsScaler (Fit exclusively on Train partition)",
            "evaluation_views": ["View A (Default 0.50)", "View B (Validation-Tuned tau*)"],
            "academic_limitation": (
                "Predicts graph-derived structural prominence (downstream dependent reach >= 8), "
                "NOT whether a package contains security vulnerabilities or malicious code."
            ),
        },
        "selected_model": metadata.get("selected_model"),
        "metrics": metrics,
    }


@router.get("/api/ml/best-model")
@router.get("/ml/best-model")
def get_best_model_details_legacy() -> Dict[str, Any]:
    """Legacy endpoint for winning baseline model details."""
    metadata = load_json_file(ARTIFACTS_ML_DIR / "model_metadata.json", "Baseline model metadata")
    schema = load_json_file(ARTIFACTS_ML_DIR / "feature_schema.json", "Baseline feature schema")
    return {
        "model_metadata": metadata,
        "feature_schema": schema,
    }


@router.post("/api/ml/predict")
@router.post("/ml/predict")
def predict_package_exposure_legacy(
    manifest: ManifestPredictionRequest,
    compare_ground_truth: bool = Query(default=True, description="Compare against canonical graph"),
) -> Dict[str, Any]:
    """Legacy endpoint for exposure prediction (uses baseline CatBoost model)."""
    try:
        predictor = get_default_predictor()
        res = predictor.predict(
            manifest=manifest.model_dump(),
            experiment_id="LEGACY",
            include_ground_truth=compare_ground_truth,
        )
        return res.to_dict()
    except ValueError as err:
        raise HTTPException(status_code=422, detail=f"Input validation error: {err}")
    except Exception as err:
        logger.exception("Error executing exposure prediction")
        raise HTTPException(status_code=500, detail=f"Prediction failed: {err}")


@router.get("/api/ml/predict-vs-actual/{package_name}")
@router.get("/ml/predict-vs-actual/{package_name}")
def compare_package_prediction_vs_actual_legacy(package_name: str) -> Dict[str, Any]:
    """Legacy endpoint comparing prediction vs actual on canonical baseline."""
    predictor = get_default_predictor()
    clean_name = package_name.strip()
    gt_map = predictor._load_ground_truth()
    if clean_name not in gt_map:
        raise HTTPException(
            status_code=404,
            detail=f"Package '{clean_name}' not found in canonical 1,000 package baseline.",
        )
    return predictor.predict(
        manifest={"package_name": clean_name},
        experiment_id="E1",
        include_ground_truth=True,
    ).to_dict()


@router.get("/api/ml/metrics")
@router.get("/ml/metrics")
def get_ml_metrics_summary() -> Dict[str, Any]:
    """Authoritative API endpoint exposing historical 9-model baseline metrics."""
    records = load_nine_model_metrics()
    model_ids = sorted(list(set(r["model_id"] for r in records)))
    return {
        "metadata": {
            "target": "downstream_dependents_count_runtime >= 8",
            "positive_negative_distribution": "196/804",
            "split": "700/150/150 (Train/Validation/Test)",
            "cohort_size": 1000,
            "status": "offline experiment, not integrated into live risk scoring",
            "framing": (
                "Offline experiment. Predicts a graph-derived label from manifest metadata. "
                "Weak but real signal; not used by the risk scores."
            ),
            "clarification": "Predicts downstream blast radius, NOT vulnerability exploitability or vulnerability classification.",
        },
        "model_count": len(model_ids),
        "evaluation_views": ["View A (Default 0.50 Threshold)", "View B (Validation-Calibrated Threshold)"],
        "metrics": records,
    }
