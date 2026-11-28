"""SentinelGraph Task 1: Systemic Exposure Prediction Experiments.

Evaluates six machine learning models across five feature engineering experiments:
- E1: Baseline manifest metadata (11 features, fixed SemVer prerelease logic)
- E2: Enhanced package metadata (21 features: versions, releases, morphology, spec diversity, engines/bin/funding)
- E3: Graph-aware structural features (11 features: in/out degrees, PageRank, betweenness, clustering, neighbor degrees, WCC)
- E4: Combined metadata and graph features (32 features: E2 + E3)
- E5: Combined metadata, graph, and vulnerability features (40 features: E4 + OSV advisories)

Leakage Controls:
- downstream_dependents_count_runtime and downstream_max_depth_runtime are STRICTLY EXCLUDED.
- Scaler is fit exclusively on the 700-instance training split.
- Threshold tau* is calibrated on the 150-instance validation split.
- Evaluation is executed on the authoritative 150-instance test split.
"""

from __future__ import annotations

import csv
import json
import logging
import math
import sys
import time
from dataclasses import asdict, dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

REPO_ROOT = Path(__file__).resolve().parents[2]
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

import joblib
import numpy as np
from catboost import CatBoostClassifier
from sklearn.ensemble import (
    AdaBoostClassifier,
    ExtraTreesClassifier,
    GradientBoostingClassifier,
    HistGradientBoostingClassifier,
    VotingClassifier,
)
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
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import MaxAbsScaler

from src.ml.feature_extractor import (
    EXPERIMENT_FEATURE_MAP,
    FeatureExtractor,
    get_default_extractor,
)

logger = logging.getLogger("sentinelgraph.ml.exposure_experiments")


@dataclass
class ExposureEvaluationRecord:
    experiment_id: str
    feature_count: int
    model_name: str
    view: str  # "View A (Default 0.50)" or "View B (Tuned tau*)"
    decision_threshold: float
    accuracy: float
    precision: float
    recall: float
    f1_score: float
    roc_auc: float
    pr_auc: float
    true_positives: int
    false_positives: int
    true_negatives: int
    false_negatives: int
    training_time_seconds: float

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


def get_default_artifacts_dir() -> Path:
    return Path(__file__).resolve().parents[2] / "artifacts" / "ml_models"


def build_classifiers() -> Dict[str, Any]:
    """Instantiate the exactly six approved ML classifiers."""
    return {
        "CatBoost": CatBoostClassifier(
            iterations=200, depth=4, learning_rate=0.05, random_seed=42, verbose=0
        ),
        "Extra Trees": ExtraTreesClassifier(
            n_estimators=100, max_depth=6, min_samples_split=4, random_state=42
        ),
        "HistGradientBoosting": HistGradientBoostingClassifier(
            max_iter=100, max_depth=5, learning_rate=0.05, random_state=42
        ),
        "Gradient Boosting": GradientBoostingClassifier(
            n_estimators=100, max_depth=3, learning_rate=0.05, random_state=42
        ),
        "CatBoost + Extra Trees (Hybrid)": VotingClassifier(
            estimators=[
                ("cb", CatBoostClassifier(iterations=200, depth=4, learning_rate=0.05, random_seed=42, verbose=0)),
                ("et", ExtraTreesClassifier(n_estimators=100, max_depth=6, min_samples_split=4, random_state=42)),
            ],
            voting="soft",
        ),
        "HistGradientBoosting + AdaBoost (Hybrid)": VotingClassifier(
            estimators=[
                ("hgb", HistGradientBoostingClassifier(max_iter=100, max_depth=5, learning_rate=0.05, random_state=42)),
                ("ada", AdaBoostClassifier(n_estimators=50, learning_rate=0.05, random_state=42)),
            ],
            voting="soft",
        ),
    }


def find_validation_optimal_threshold(y_val: np.ndarray, val_probs: np.ndarray) -> float:
    """Find threshold tau* maximizing F1 on validation split."""
    best_tau = 0.50
    best_f1 = -1.0
    for tau in np.linspace(0.05, 0.95, 91):
        y_pred = (val_probs >= tau).astype(int)
        f = f1_score(y_val, y_pred, zero_division=0)
        if f > best_f1:
            best_f1 = f
            best_tau = float(round(tau, 2))
    return best_tau


def evaluate_classifier_predictions(
    y_true: np.ndarray,
    y_prob: np.ndarray,
    threshold: float,
    experiment_id: str,
    feature_count: int,
    model_name: str,
    view: str,
    train_time: float,
) -> ExposureEvaluationRecord:
    """Compute complete classification performance metrics."""
    y_pred = (y_prob >= threshold).astype(int)
    acc = float(accuracy_score(y_true, y_pred))
    prec = float(precision_score(y_true, y_pred, zero_division=0))
    rec = float(recall_score(y_true, y_pred, zero_division=0))
    f1 = float(f1_score(y_true, y_pred, zero_division=0))
    roc_auc = float(roc_auc_score(y_true, y_prob))
    precisions, recalls, _ = precision_recall_curve(y_true, y_prob)
    pr_auc = float(auc(recalls, precisions))
    tn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()

    return ExposureEvaluationRecord(
        experiment_id=experiment_id,
        feature_count=feature_count,
        model_name=model_name,
        view=view,
        decision_threshold=threshold,
        accuracy=round(acc, 4),
        precision=round(prec, 4),
        recall=round(rec, 4),
        f1_score=round(f1, 4),
        roc_auc=round(roc_auc, 4),
        pr_auc=round(pr_auc, 4),
        true_positives=int(tp),
        false_positives=int(fp),
        true_negatives=int(tn),
        false_negatives=int(fn),
        training_time_seconds=round(train_time, 4),
    )


def run_exposure_experiments(
    artifacts_dir: Optional[Path] = None,
    experiment_ids: Optional[List[str]] = None,
) -> Tuple[List[ExposureEvaluationRecord], Dict[str, Any]]:
    """Execute exposure experiments across six models.

    Args:
        artifacts_dir: Target output directory for serialized metrics and models.
        experiment_ids: List of experiment IDs to run (default: ["E1", "E2", "E3", "E4", "E5"]).
    """
    out_dir = artifacts_dir or get_default_artifacts_dir()
    out_dir.mkdir(parents=True, exist_ok=True)
    exp_list = experiment_ids or ["E1", "E2", "E3", "E4", "E5"]

    fe = get_default_extractor()
    fe._ensure_loaded()
    pkgs = fe.get_canonical_package_names()
    # Canonical targets: downstream_dependents_count_runtime >= 8
    y_all = np.array([
        1 if int(float(fe.get_graph_metrics(p).get("downstream_dependents_count_runtime", 0))) >= 8 else 0
        for p in pkgs
    ])

    # Test partition matching historical 150 test packages
    test_pred_file = fe.repo_root / "artifacts" / "ml_experiments" / "all_model_predictions.csv"
    if test_pred_file.exists():
        with open(test_pred_file, "r", encoding="utf-8") as f:
            test_preds = list(csv.DictReader(f))
        test_names_set = set(r["package_name"] for r in test_preds)
    else:
        test_names_set = set()

    test_indices = [i for i, p in enumerate(pkgs) if p in test_names_set]
    non_test_indices = [i for i, p in enumerate(pkgs) if p not in test_names_set]

    if len(test_indices) != 150:
        logger.warning("Test set file missing or not 150 instances; partitioning directly.")
        train_val_idx, test_idx = train_test_split(
            np.arange(len(pkgs)), test_size=150, stratify=y_all, random_state=42
        )
        train_indices, val_indices = train_test_split(
            train_val_idx, test_size=150, stratify=y_all[train_val_idx], random_state=42
        )
        test_indices = test_idx.tolist()
    else:
        y_non_test = y_all[non_test_indices]
        train_idx_rel, val_idx_rel = train_test_split(
            np.arange(len(non_test_indices)), test_size=150, stratify=y_non_test, random_state=42
        )
        train_indices = [non_test_indices[i] for i in train_idx_rel]
        val_indices = [non_test_indices[i] for i in val_idx_rel]

    y_train = y_all[train_indices]
    y_val = y_all[val_indices]
    y_test = y_all[test_indices]

    all_records: List[ExposureEvaluationRecord] = []
    trained_artifacts: Dict[str, Any] = {
        "experiments": {},
        "train_indices": train_indices,
        "val_indices": val_indices,
        "test_indices": test_indices,
    }

    for exp_id in exp_list:
        logger.info("Executing Exposure Experiment %s...", exp_id)
        X_all, _, feature_names = fe.build_dataset_matrix(exp_id)
        X_train = X_all[train_indices]
        X_val = X_all[val_indices]
        X_test = X_all[test_indices]

        # Fit MaxAbsScaler exclusively on training split
        scaler = MaxAbsScaler()
        X_train_s = scaler.fit_transform(X_train)
        X_val_s = scaler.transform(X_val)
        X_test_s = scaler.transform(X_test)

        models = build_classifiers()
        exp_records: List[ExposureEvaluationRecord] = []
        trained_models: Dict[str, Any] = {}
        calibrated_thresholds: Dict[str, float] = {}
        val_records: Dict[str, ExposureEvaluationRecord] = {}

        for model_name, clf in models.items():
            t0 = time.time()
            clf.fit(X_train_s, y_train)
            t_fit = time.time() - t0

            val_probs = clf.predict_proba(X_val_s)[:, 1]
            tau_star = find_validation_optimal_threshold(y_val, val_probs)
            calibrated_thresholds[model_name] = tau_star
            trained_models[model_name] = clf

            # Validation record evaluated strictly on validation set for model selection
            rec_val = evaluate_classifier_predictions(
                y_true=y_val,
                y_prob=val_probs,
                threshold=tau_star,
                experiment_id=exp_id,
                feature_count=len(feature_names),
                model_name=model_name,
                view=f"Validation (tau*={tau_star:.2f})",
                train_time=t_fit,
            )
            val_records[model_name] = rec_val

            test_probs = clf.predict_proba(X_test_s)[:, 1]

            # View A (Default 0.50) - Exploratory test comparison
            rec_a = evaluate_classifier_predictions(
                y_true=y_test,
                y_prob=test_probs,
                threshold=0.50,
                experiment_id=exp_id,
                feature_count=len(feature_names),
                model_name=model_name,
                view="View A (Default 0.50)",
                train_time=t_fit,
            )
            exp_records.append(rec_a)

            # View B (Calibrated tau*) - Single-pass test evaluation with frozen tau*
            rec_b = evaluate_classifier_predictions(
                y_true=y_test,
                y_prob=test_probs,
                threshold=tau_star,
                experiment_id=exp_id,
                feature_count=len(feature_names),
                model_name=model_name,
                view=f"View B (Tuned tau*={tau_star:.2f})",
                train_time=t_fit,
            )
            exp_records.append(rec_b)

        # Select best model for this experiment STRICTLY on validation performance
        best_model_name = max(
            val_records.keys(),
            key=lambda m: (val_records[m].f1_score, val_records[m].pr_auc, val_records[m].roc_auc)
        )
        best_val_rec = val_records[best_model_name]
        best_threshold = calibrated_thresholds[best_model_name]
        best_test_rec = next(r for r in exp_records if r.model_name == best_model_name and "View B" in r.view)

        trained_artifacts["experiments"][exp_id] = {
            "feature_names": feature_names,
            "feature_count": len(feature_names),
            "scaler": scaler,
            "models": trained_models,
            "calibrated_thresholds": calibrated_thresholds,
            "best_model_name": best_model_name,
            "best_threshold": best_threshold,
            "validation_metrics": best_val_rec.to_dict(),
            "untouched_test_metrics": best_test_rec.to_dict(),
            "best_metrics": best_test_rec.to_dict(),
        }
        all_records.extend(exp_records)

    # Global Best Model across all experiments selected STRICTLY on validation metrics
    overall_best_exp = max(
        trained_artifacts["experiments"].keys(),
        key=lambda e: (
            trained_artifacts["experiments"][e]["validation_metrics"]["f1_score"],
            trained_artifacts["experiments"][e]["validation_metrics"]["pr_auc"],
            trained_artifacts["experiments"][e]["validation_metrics"]["roc_auc"],
        ),
    )
    overall_best_model_name = trained_artifacts["experiments"][overall_best_exp]["best_model_name"]
    overall_best_rec = next(
        r for r in all_records
        if r.experiment_id == overall_best_exp and r.model_name == overall_best_model_name and "View B" in r.view
    )
    overall_best_val = trained_artifacts["experiments"][overall_best_exp]["validation_metrics"]

    logger.info(
        "Overall Best Model (Validation-Selected): %s (%s) with Val-F1=%.4f, Test-F1=%.4f at tau*=%.2f",
        overall_best_model_name,
        overall_best_exp,
        overall_best_val["f1_score"],
        overall_best_rec.f1_score,
        overall_best_rec.decision_threshold,
    )

    # Serialize artifacts
    _save_exposure_artifacts(out_dir, all_records, trained_artifacts, overall_best_rec, overall_best_val)

    return all_records, trained_artifacts


def run_leakage_free_exposure_experiments(
    artifacts_dir: Optional[Path] = None,
) -> Tuple[List[ExposureEvaluationRecord], Dict[str, Any]]:
    """Execute exposure experiments with redesigned, leakage-free feature sets (E1, E2, E3_CLEAN, E4_CLEAN, E5_CLEAN).

    Saves results to artifacts/ml_models/leakage_free/ by default to strictly preserve historical baseline artifacts.
    """
    out_dir = artifacts_dir or (Path(__file__).resolve().parents[2] / "artifacts" / "ml_models" / "leakage_free")
    exp_list = ["E1", "E2", "E3_CLEAN", "E4_CLEAN", "E5_CLEAN"]
    return run_exposure_experiments(artifacts_dir=out_dir, experiment_ids=exp_list)


def _save_exposure_artifacts(
    out_dir: Path,
    records: List[ExposureEvaluationRecord],
    trained_artifacts: Dict[str, Any],
    overall_best_rec: ExposureEvaluationRecord,
    overall_best_val: Dict[str, Any],
) -> None:
    """Save metrics JSON, metrics CSV, models, and metadata."""
    # 1. Full exposure experiments metrics JSON & CSV
    json_path = out_dir / "exposure_experiments_metrics.json"
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump([r.to_dict() for r in records], f, indent=2)

    csv_path = out_dir / "exposure_experiments_metrics.csv"
    with open(csv_path, "w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(
            f,
            fieldnames=[
                "experiment_id",
                "feature_count",
                "model_name",
                "view",
                "decision_threshold",
                "accuracy",
                "precision",
                "recall",
                "f1_score",
                "roc_auc",
                "pr_auc",
                "true_positives",
                "false_positives",
                "true_negatives",
                "false_negatives",
                "training_time_seconds",
            ],
        )
        writer.writeheader()
        for r in records:
            writer.writerow(r.to_dict())

    # 2. Save experiment package models bundle
    joblib.dump(trained_artifacts, out_dir / "exposure_models_bundle.joblib")

    # 3. Save research winning model and preprocessor
    best_exp_data = trained_artifacts["experiments"][overall_best_rec.experiment_id]
    best_model_obj = best_exp_data["models"][overall_best_rec.model_name]
    joblib.dump(best_model_obj, out_dir / "exposure_best_model.joblib")
    joblib.dump(best_exp_data["scaler"], out_dir / "exposure_best_preprocessor.joblib")

    # 4. Save research model metadata
    metadata = {
        "version": "2.0.0",
        "created_at_utc": datetime.now(timezone.utc).isoformat(),
        "task": "Systemic Exposure Prediction (downstream_dependents_count_runtime >= 8)",
        "selection_protocol": "Validation-Only Selection (Model and tau* selected on 150-instance validation partition; test evaluated once)",
        "selected_model": overall_best_rec.model_name,
        "selected_experiment": overall_best_rec.experiment_id,
        "selected_feature_count": overall_best_rec.feature_count,
        "calibrated_decision_threshold": overall_best_rec.decision_threshold,
        "validation_performance": overall_best_val,
        "untouched_test_performance": overall_best_rec.to_dict(),
        "selection_rationale": (
            f"{overall_best_rec.model_name} on {overall_best_rec.experiment_id} was selected based strictly on validation partition "
            f"F1-score ({overall_best_val['f1_score']:.4f}) with PR-AUC {overall_best_val['pr_auc']:.4f} and ROC-AUC {overall_best_val['roc_auc']:.4f} "
            f"at tau*={overall_best_rec.decision_threshold:.2f}. On the frozen test partition evaluated once, it achieved F1={overall_best_rec.f1_score:.4f}."
        ),
        "graph_transductive_disclosure": (
            "E3, E4, and E5 graph topological features were constructed over the full observed dependency graph, "
            "operating under a transductive evaluation setting. Inductive cold-start generalization to unobserved "
            "nodes is not claimed without re-linking."
        ),
        "vulnerability_relevance_disclosure": (
            "Adding available OSV vulnerability features (E5 vs E4) did not produce a measurable improvement in the "
            "evaluated exposure experiment. Vulnerability defect status remains distinct from structural dependency exposure "
            "and composite risk prioritization."
        ),
        "temporal_validity_disclosure": (
            "Enhanced metadata features such as total_releases_count reflect the cross-sectional repository snapshot at dataset capture date. "
            "Prospective initial-publish predictions at T0 cannot assume cumulative lifetime release counts."
        ),
    }
    with open(out_dir / "exposure_model_metadata.json", "w", encoding="utf-8") as f:
        json.dump(metadata, f, indent=2)

    # 5. Save feature schema for the research selected experiment
    schema = {
        "experiment_id": overall_best_rec.experiment_id,
        "feature_count": overall_best_rec.feature_count,
        "features": best_exp_data["feature_names"],
        "target_definition": {
            "column": "downstream_dependents_count_runtime",
            "threshold": 8,
            "operator": ">=",
            "policy": "downstream_dependents_count_runtime >= 8",
        },
    }
    with open(out_dir / "exposure_feature_schema.json", "w", encoding="utf-8") as f:
        json.dump(schema, f, indent=2)

    # 6. Backward compatibility: six_model_metrics.json / csv for E1 baseline
    e1_records = [r for r in records if r.experiment_id == "E1"]
    with open(out_dir / "six_model_metrics.json", "w", encoding="utf-8") as f:
        json.dump([r.to_dict() for r in e1_records], f, indent=2)
    with open(out_dir / "six_model_metrics.csv", "w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(
            f,
            fieldnames=[
                "model_name",
                "view",
                "decision_threshold",
                "accuracy",
                "precision",
                "recall",
                "f1_score",
                "roc_auc",
                "pr_auc",
                "true_positives",
                "false_positives",
                "true_negatives",
                "false_negatives",
                "training_time_seconds",
            ],
        )
        writer.writeheader()
        for r in e1_records:
            d = r.to_dict()
            d.pop("experiment_id")
            d.pop("feature_count")
            writer.writerow(d)

    logger.info("Successfully serialized all exposure experiment artifacts to %s", out_dir)


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
    run_exposure_experiments()
