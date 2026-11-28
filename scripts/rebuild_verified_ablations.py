"""Verify npm source metadata, rebuild all 12 ablation configurations in artifacts/ml_models/ablation_verified/,
save per-package test predictions, and verify exact bundle reconstruction.

Preserves artifacts/ml_models/ablation/ untouched as historical evidence.
"""

from __future__ import annotations

import csv
import json
import logging
from pathlib import Path
from typing import Any, Dict, List

import joblib
import numpy as np
from sklearn.metrics import (
    accuracy_score,
    auc,
    confusion_matrix,
    f1_score,
    precision_recall_curve,
    precision_score,
    recall_score,
    roc_auc_score,
)

from src.ml.exposure_experiments import build_classifiers, run_exposure_experiments
from src.ml.feature_extractor import EXPERIMENT_FEATURE_MAP, get_default_extractor

REPO_ROOT = Path(__file__).resolve().parents[1]
VERIFIED_DIR = REPO_ROOT / "artifacts" / "ml_models" / "ablation_verified"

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
    VERIFIED_DIR.mkdir(parents=True, exist_ok=True)

    # 1. Verify source npm metadata across all 1,000 packages BEFORE training
    fe = get_default_extractor()
    meta_report = fe.verify_all_npm_metadata()
    logging.info("Metadata verification status counts: %s", meta_report["status_counts"])
    logging.info("Large package release counts: %s", meta_report["spot_checks"])

    if meta_report["status_counts"]["failed"] > 0:
        raise RuntimeError(f"Metadata extraction failures detected: {meta_report['failed_packages']}")
    if meta_report["spot_checks"].get("@prisma/client") != 10661:
        raise RuntimeError(f"Expected @prisma/client=10661, got {meta_report['spot_checks'].get('@prisma/client')}")

    # Verify deterministic repeated feature extraction
    X1, pkgs1, names1 = fe.build_dataset_matrix("E5_CLEAN")
    fe._e2_cache.clear()
    fe._e3_cache.clear()
    fe._vuln_cache.clear()
    X2, pkgs2, names2 = fe.build_dataset_matrix("E5_CLEAN")
    assert pkgs1 == pkgs2 and names1 == names2 and np.array_equal(X1, X2), "Non-deterministic feature extraction!"

    with open(VERIFIED_DIR / "metadata_verification.json", "w", encoding="utf-8") as f:
        json.dump(meta_report, f, indent=2)

    # 2. Rebuild all 12 ablation configurations in ablation_verified/
    run_exposure_experiments(
        artifacts_dir=VERIFIED_DIR,
        experiment_ids=ABLATION_EXPERIMENTS,
    )

    # 3. Reload saved bundle from disk and verify exact reconstruction + save predictions
    bundle = joblib.load(VERIFIED_DIR / "exposure_models_bundle.joblib")
    pkgs = fe.get_canonical_package_names()
    te_idx = bundle["test_indices"]
    y_all = np.array([
        1 if int(float(fe.get_graph_metrics(p).get("downstream_dependents_count_runtime", 0))) >= 8 else 0
        for p in pkgs
    ])
    y_test = y_all[te_idx]

    clfs = build_classifiers()
    clean_hparams: Dict[str, Dict[str, Any]] = {
        name: {
            k: (v if isinstance(v, (str, int, float, bool, type(None))) else str(v))
            for k, v in (clf.get_params() if hasattr(clf, "get_params") else {}).items()
        }
        for name, clf in clfs.items()
    }

    best_by_exp: Dict[str, Dict[str, Any]] = {}
    pred_rows: List[Dict[str, Any]] = [
        {"package_name": pkgs[i], "true_label": int(y_all[i])}
        for i in te_idx
    ]

    for exp_id in ABLATION_EXPERIMENTS:
        exp_data = bundle["experiments"][exp_id]
        val_rec = exp_data["validation_metrics"]
        test_rec = exp_data["untouched_test_metrics"]
        best_model_name = exp_data["best_model_name"]
        tau_star = exp_data["best_threshold"]

        # Reconstruct test predictions from reloaded bundle
        X_all, _, feat_names = fe.build_dataset_matrix(exp_id)
        assert feat_names == EXPERIMENT_FEATURE_MAP[exp_id]
        assert exp_data["scaler"].n_features_in_ == len(feat_names)

        X_test_s = exp_data["scaler"].transform(X_all[te_idx])
        clf = exp_data["models"][best_model_name]
        probs = clf.predict_proba(X_test_s)[:, 1]
        preds = (probs >= tau_star).astype(int)

        tn, fp, fn, tp = confusion_matrix(y_test, preds).ravel()
        rec_acc = round(float(accuracy_score(y_test, preds)), 4)
        rec_p = round(float(precision_score(y_test, preds, zero_division=0)), 4)
        rec_r = round(float(recall_score(y_test, preds, zero_division=0)), 4)
        rec_f1 = round(float(f1_score(y_test, preds, zero_division=0)), 4)
        rec_roc = round(float(roc_auc_score(y_test, probs)), 4)
        p_c, r_c, _ = precision_recall_curve(y_test, probs)
        rec_pr = round(float(auc(r_c, p_c)), 4)

        assert (int(tp), int(fp), int(tn), int(fn)) == (
            test_rec["true_positives"],
            test_rec["false_positives"],
            test_rec["true_negatives"],
            test_rec["false_negatives"],
        ), f"CM mismatch on {exp_id}"
        assert abs(rec_f1 - test_rec["f1_score"]) <= 1e-4, f"F1 mismatch on {exp_id}"
        assert abs(rec_pr - test_rec["pr_auc"]) <= 1e-4, f"PR-AUC mismatch on {exp_id}"
        assert abs(rec_roc - test_rec["roc_auc"]) <= 1e-4, f"ROC-AUC mismatch on {exp_id}"

        for idx_row, prob_val, pred_val in zip(pred_rows, probs, preds):
            idx_row[f"{exp_id}_prob"] = round(float(prob_val), 6)
            idx_row[f"{exp_id}_pred"] = int(pred_val)

        test_pos = int(tp + fn)
        test_neg = int(tn + fp)
        best_by_exp[exp_id] = {
            "experiment_id": exp_id,
            "feature_count": exp_data["feature_count"],
            "features": feat_names,
            "best_model": best_model_name,
            "selection_rule": "validation_only (f1_score, pr_auc, roc_auc)",
            "decision_threshold": tau_star,
            "reconstruction_verified": True,
            "validation_metrics": {
                "precision": val_rec["precision"],
                "recall": val_rec["recall"],
                "f1_score": val_rec["f1_score"],
                "pr_auc": val_rec["pr_auc"],
                "roc_auc": val_rec["roc_auc"],
                "accuracy": val_rec["accuracy"],
            },
            "untouched_test_metrics": {
                "precision": rec_p,
                "recall": rec_r,
                "f1_score": rec_f1,
                "pr_auc": rec_pr,
                "roc_auc": rec_roc,
                "accuracy": rec_acc,
                "tp": int(tp),
                "fp": int(fp),
                "tn": int(tn),
                "fn": int(fn),
                "test_positives": test_pos,
                "test_negatives": test_neg,
                "test_total": test_pos + test_neg,
                "confusion_matrix": [[int(tn), int(fp)], [int(fn), int(tp)]],
            },
        }

    # Save per-package test predictions CSV
    pred_csv = VERIFIED_DIR / "ablation_test_predictions.csv"
    with open(pred_csv, "w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=list(pred_rows[0].keys()))
        writer.writeheader()
        writer.writerows(pred_rows)

    summary = {
        "random_state": 42,
        "split": "700 train / 150 validation / 150 test (stratified, identical 150 test packages)",
        "train_indices": bundle["train_indices"],
        "val_indices": bundle["val_indices"],
        "test_indices": bundle["test_indices"],
        "target": "downstream_dependents_count_runtime >= 8",
        "selection_protocol": "Validation-only model and threshold selection; untouched test evaluated once",
        "metadata_verification": meta_report,
        "model_hyperparameters": clean_hparams,
        "best_by_experiment": best_by_exp,
    }
    with open(VERIFIED_DIR / "ablation_summary.json", "w", encoding="utf-8") as f:
        json.dump(summary, f, indent=2)

    print("=== VERIFIED ABLATION SUMMARY (Validation-Selected, Exact Reconstruction Confirmed) ===")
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
