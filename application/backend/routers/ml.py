"""
SentinelGraph API - Offline Machine Learning Experiments Router.

Exposes saved offline ML benchmark evaluation metrics comparing 9 models across
default and validation-tuned threshold views.
"""

from __future__ import annotations

import csv
from pathlib import Path
from typing import Any, Dict, List

from fastapi import APIRouter, HTTPException

router = APIRouter(prefix="", tags=["ML Experiments"])

# Resolve repository root and authoritative CSV path
REPO_ROOT = Path(__file__).resolve().parents[3]
METRICS_CSV_PATH = REPO_ROOT / "artifacts" / "ml_experiments" / "all_model_metrics.csv"


def load_ml_metrics_records() -> List[Dict[str, Any]]:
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


@router.get("/api/ml/metrics")
@router.get("/ml/metrics")
def get_ml_metrics() -> Dict[str, Any]:
    """
    Retrieve offline supervised machine learning experiment benchmark results.

    Predicts high systemic exposure (downstream_dependents_count_runtime >= 8)
    from package manifest metadata. Offline experimental artifact; not integrated
    into live risk scoring or remediation optimization.
    """
    try:
        records = load_ml_metrics_records()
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

    # Establish unique model count and evaluation views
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
