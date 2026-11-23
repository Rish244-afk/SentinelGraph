"""
SentinelGraph API - Machine Learning Router.

Exposes:
1. Six-model comparative benchmark evaluation metrics across default and calibrated views.
2. Best model selection metadata, parameters, and rationale.
3. Live ML systemic exposure prediction endpoint with input validation and feature extraction.
4. Ground-truth vs prediction empirical comparison for canonical packages.
5. Historical 9-model baseline metrics for full experiment provenance.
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

logger = logging.getLogger("sentinelgraph.api.ml")

router = APIRouter(prefix="", tags=["Machine Learning"])

REPO_ROOT = Path(__file__).resolve().parents[3]
METRICS_CSV_PATH = REPO_ROOT / "artifacts" / "ml_experiments" / "all_model_metrics.csv"
SIX_MODELS_JSON_PATH = REPO_ROOT / "artifacts" / "ml_models" / "six_model_metrics.json"
SIX_MODELS_CSV_PATH = REPO_ROOT / "artifacts" / "ml_models" / "six_model_metrics.csv"
BEST_MODEL_META_PATH = REPO_ROOT / "artifacts" / "ml_models" / "model_metadata.json"
FEATURE_SCHEMA_PATH = REPO_ROOT / "artifacts" / "ml_models" / "feature_schema.json"


# =============================================================================
# Request / Response Schemas
# =============================================================================

class ManifestPredictionRequest(BaseModel):
    """Input payload representing package manifest declarations."""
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
        description="Raw dependencies object mapping package name to version constraint",
    )
    devDependencies: Optional[Dict[str, str]] = Field(
        default=None,
        description="Raw devDependencies object mapping package name to version constraint",
    )
    peerDependencies: Optional[Dict[str, str]] = Field(
        default=None,
        description="Raw peerDependencies object",
    )
    optionalDependencies: Optional[Dict[str, str]] = Field(
        default=None,
        description="Raw optionalDependencies object",
    )


# =============================================================================
# Helper Loaders
# =============================================================================

def load_nine_model_metrics() -> List[Dict[str, Any]]:
    """Load and parse records from all_model_metrics.csv with native types."""
    if not METRICS_CSV_PATH.exists():
        raise FileNotFoundError(f"Authoritative ML metrics artifact not found: {METRICS_CSV_PATH.name}")

    records: List[Dict[str, Any]] = []
    with open(METRICS_CSV_PATH, "r", encoding="utf-8-sig") as f:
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


def load_six_model_metrics() -> List[Dict[str, Any]]:
    """Load evaluation records for the six ML approaches."""
    if not SIX_MODELS_JSON_PATH.exists():
        raise FileNotFoundError("Six-model metrics artifact not found. Execute model training first.")
    with open(SIX_MODELS_JSON_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def load_best_model_metadata() -> Dict[str, Any]:
    """Load best model metadata and selection rationale."""
    if not BEST_MODEL_META_PATH.exists():
        raise FileNotFoundError("Best model metadata artifact not found.")
    with open(BEST_MODEL_META_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


# =============================================================================
# API Endpoints
# =============================================================================

@router.get("/api/ml/six-models")
@router.get("/ml/six-models")
def get_six_model_comparison() -> Dict[str, Any]:
    """
    Retrieve benchmark results for the six ML approaches:
    1. CatBoost
    2. Extra Trees
    3. HistGradientBoosting
    4. Gradient Boosting
    5. CatBoost + Extra Trees (Soft-Voting Hybrid)
    6. HistGradientBoosting + AdaBoost (Soft-Voting Hybrid)
    """
    try:
        metrics = load_six_model_metrics()
        metadata = load_best_model_metadata()
    except FileNotFoundError as err:
        raise HTTPException(status_code=404, detail=str(err))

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
def get_best_model_details() -> Dict[str, Any]:
    """Retrieve winning model details, selection rationale, and feature schema."""
    try:
        metadata = load_best_model_metadata()
        schema = {}
        if FEATURE_SCHEMA_PATH.exists():
            with open(FEATURE_SCHEMA_PATH, "r", encoding="utf-8") as f:
                schema = json.load(f)
    except FileNotFoundError as err:
        raise HTTPException(status_code=404, detail=str(err))

    return {
        "model_metadata": metadata,
        "feature_schema": schema,
    }


@router.post("/api/ml/predict")
@router.post("/ml/predict")
def predict_package_exposure(
    manifest: ManifestPredictionRequest,
    compare_ground_truth: bool = Query(default=True, description="Compare against canonical graph if available"),
) -> Dict[str, Any]:
    """
    Predict high/low systemic exposure for a package manifest using the trained best model.
    """
    try:
        predictor = get_default_predictor()
        manifest_dict = manifest.model_dump()
        result = predictor.predict(manifest_dict, include_ground_truth=compare_ground_truth)
        return result.to_dict()
    except ValueError as err:
        raise HTTPException(status_code=422, detail=f"Input validation error: {err}")
    except Exception as err:
        logger.exception("Error executing exposure prediction")
        raise HTTPException(status_code=500, detail=f"Prediction failed: {err}")


@router.get("/api/ml/predict-vs-actual/{package_name}")
@router.get("/ml/predict-vs-actual/{package_name}")
def compare_package_prediction_vs_actual(package_name: str) -> Dict[str, Any]:
    """
    Lookup canonical package declarations and compare model prediction against observed graph metrics.
    """
    predictor = get_default_predictor()
    data_dir = predictor.data_dir
    pkg_file = data_dir / "packages.csv"

    if not pkg_file.exists():
        raise HTTPException(status_code=500, detail="Canonical packages.csv dataset unavailable.")

    clean_name = package_name.strip()
    matched_row: Optional[Dict[str, Any]] = None

    with open(pkg_file, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        first_col = reader.fieldnames[0] if reader.fieldnames else "package_name"
        for r in reader:
            if r[first_col].lstrip("\ufeff").strip() == clean_name:
                matched_row = r
                break

    if matched_row is None:
        raise HTTPException(
            status_code=404,
            detail=f"Package '{clean_name}' not found in canonical 1,000 package baseline.",
        )

    result = predictor.predict(matched_row, include_ground_truth=True)
    return result.to_dict()


@router.get("/api/ml/metrics")
@router.get("/ml/metrics")
def get_ml_metrics() -> Dict[str, Any]:
    """
    Retrieve offline supervised machine learning experiment benchmark results (provenance baseline).
    """
    try:
        records = load_nine_model_metrics()
    except FileNotFoundError as e:
        raise HTTPException(
            status_code=404,
            detail=f"Offline ML experiment metrics artifact unavailable: {e}",
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to read ML experiment metrics: {e}",
        )

    model_ids = sorted(list(set(r["model_id"] for r in records)))
    views = sorted(list(set(r["evaluation_view"] for r in records)))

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
            "clarification": "Predicts systemic topological exposure, not OSV/CVE vulnerability status.",
        },
        "model_count": len(model_ids),
        "evaluation_views": views,
        "metrics": records,
    }
