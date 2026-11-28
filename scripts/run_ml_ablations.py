"""Run controlled ML feature ablation experiments (Task 2) for E3_CLEAN, E4_CLEAN, and E5_CLEAN.

Preserves all historical baselines in artifacts/ml_models/ and artifacts/ml_models/leakage_free/.
Outputs all ablation results to artifacts/ml_models/ablation/.
"""

from __future__ import annotations

import json
import logging
from pathlib import Path
from typing import Any, Dict, List

from src.ml.exposure_experiments import build_classifiers, run_exposure_experiments
from src.ml.feature_extractor import EXPERIMENT_FEATURE_MAP

REPO_ROOT = Path(__file__).resolve().parents[1]
ABLATION_DIR = REPO_ROOT / "artifacts" / "ml_models" / "ablation"

ABLATION_EXPERIMENTS: List[str] = [
    "E3_CLEAN",
    "E3_ABLATION_B",
    "E3_ABLATION_C",
    "E3_ABLATION_D",
    "E4_CLEAN",
    "E4_ABLATION_B",
    "E4_ABLATION_C",
    "E4_ABLATION_D",
    "E5_CLEAN",
    "E5_ABLATION_B",
    "E5_ABLATION_C",
    "E5_ABLATION_D",
]


def main() -> None:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
    bundle_path = ABLATION_DIR / "exposure_models_bundle.joblib"
    if bundle_path.exists():
        import joblib
        trained_artifacts = joblib.load(bundle_path)
    else:
        _, trained_artifacts = run_exposure_experiments(
            artifacts_dir=ABLATION_DIR,
            experiment_ids=ABLATION_EXPERIMENTS,
        )

    clfs = build_classifiers()
    hyperparameters = {
        name: clf.get_params() if hasattr(clf, "get_params") else {}
        for name, clf in clfs.items()
    }
    clean_hparams: Dict[str, Dict[str, Any]] = {}
    for name, params in hyperparameters.items():
        clean_hparams[name] = {
            k: (v if isinstance(v, (str, int, float, bool, type(None))) else str(v))
            for k, v in params.items()
        }

    # Summarize validation-selected model per experiment (NEVER select by test metrics)
    best_by_exp: Dict[str, Dict[str, Any]] = {}
    for exp_id in ABLATION_EXPERIMENTS:
        exp_data = trained_artifacts["experiments"][exp_id]
        val_rec = exp_data["validation_metrics"]
        test_rec = exp_data["untouched_test_metrics"]
        test_pos = test_rec["true_positives"] + test_rec["false_negatives"]
        test_neg = test_rec["true_negatives"] + test_rec["false_positives"]
        best_by_exp[exp_id] = {
            "experiment_id": exp_id,
            "feature_count": exp_data["feature_count"],
            "features": EXPERIMENT_FEATURE_MAP[exp_id],
            "best_model": exp_data["best_model_name"],
            "selection_rule": "validation_only (f1_score, pr_auc, roc_auc)",
            "decision_threshold": exp_data["best_threshold"],
            "validation_metrics": {
                "precision": val_rec["precision"],
                "recall": val_rec["recall"],
                "f1_score": val_rec["f1_score"],
                "pr_auc": val_rec["pr_auc"],
                "roc_auc": val_rec["roc_auc"],
                "accuracy": val_rec["accuracy"],
            },
            "untouched_test_metrics": {
                "precision": test_rec["precision"],
                "recall": test_rec["recall"],
                "f1_score": test_rec["f1_score"],
                "pr_auc": test_rec["pr_auc"],
                "roc_auc": test_rec["roc_auc"],
                "accuracy": test_rec["accuracy"],
                "tp": test_rec["true_positives"],
                "fp": test_rec["false_positives"],
                "tn": test_rec["true_negatives"],
                "fn": test_rec["false_negatives"],
                "test_positives": test_pos,
                "test_negatives": test_neg,
                "test_total": test_pos + test_neg,
                "confusion_matrix": [
                    [test_rec["true_negatives"], test_rec["false_positives"]],
                    [test_rec["false_negatives"], test_rec["true_positives"]],
                ],
            },
        }

    summary = {
        "random_state": 42,
        "split": "700 train / 150 validation / 150 test (stratified, identical 150 test packages)",
        "target": "downstream_dependents_count_runtime >= 8",
        "selection_protocol": "Validation-only model and threshold selection; untouched test evaluated once",
        "model_hyperparameters": clean_hparams,
        "best_by_experiment": best_by_exp,
    }
    with open(ABLATION_DIR / "ablation_summary.json", "w", encoding="utf-8") as f:
        json.dump(summary, f, indent=2)

    print("=== ABLATION SUMMARY (Validation-Selected Model per Experiment on Frozen 150-Package Test Set) ===")
    for exp_id in ABLATION_EXPERIMENTS:
        b = best_by_exp[exp_id]
        v = b["validation_metrics"]
        t = b["untouched_test_metrics"]
        print(
            f"{exp_id:15s} | feats={b['feature_count']:2d} | model={b['best_model']:30s} | "
            f"tau*={b['decision_threshold']:.2f} | Val-F1={v['f1_score']:.4f} | "
            f"Test P={t['precision']:.4f} R={t['recall']:.4f} F1={t['f1_score']:.4f} "
            f"PR-AUC={t['pr_auc']:.4f} ROC-AUC={t['roc_auc']:.4f} | "
            f"TP={t['tp']} FP={t['fp']} TN={t['tn']} FN={t['fn']}"
        )


if __name__ == "__main__":
    main()
