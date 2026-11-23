"""SentinelGraph Task 2: Overall Risk Prioritization Surrogate Experiments.

Investigates learning the M7 risk prioritization surrogate function:
M7 = 0.5 * S_vuln + 0.5 * S_graph

Evaluates six machine learning models across four feature engineering groups:
- R1: Metadata Only (21 features)
- R2: Metadata + Graph (32 features)
- R3: Metadata + Vulnerability (29 features)
- R4: Metadata + Graph + Vulnerability (40 features)

Objectives:
1. Continuous Risk Regression:
   - Target: M7 continuous score scaled to [0, 100].
   - Metrics: MAE, RMSE, R^2, Spearman rank correlation rho.
2. High-Priority Classification:
   - Primary: Cohort-relative top 20% cutoff (M7 >= 40.1735, 200/1000 packages).
   - Sensitivity: Top 10% cutoff (M7 >= 44.1942) and Top 25% cutoff (M7 >= 37.6293).
   - Metrics: Accuracy, Precision, Recall, F1, ROC-AUC, PR-AUC, CM.

STRICT DISCLOSURE:
This is an explicit surrogate model learning the deterministic SentinelGraph M7 formula.
It evaluates whether ML can reproduce or approximate multi-metric triage when graph
or vulnerability features are present or withheld.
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
from catboost import CatBoostClassifier, CatBoostRegressor
from scipy.stats import spearmanr
from sklearn.ensemble import (
    AdaBoostClassifier,
    AdaBoostRegressor,
    ExtraTreesClassifier,
    ExtraTreesRegressor,
    GradientBoostingClassifier,
    GradientBoostingRegressor,
    HistGradientBoostingClassifier,
    HistGradientBoostingRegressor,
    VotingClassifier,
    VotingRegressor,
)
from sklearn.metrics import (
    accuracy_score,
    auc,
    confusion_matrix,
    f1_score,
    mean_absolute_error,
    mean_squared_error,
    precision_recall_curve,
    precision_score,
    r2_score,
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

logger = logging.getLogger("sentinelgraph.ml.risk_experiments")

M7_TOP20_CUTOFF = 40.1735
M7_TOP10_CUTOFF = 44.1942
M7_TOP25_CUTOFF = 37.6293


@dataclass
class RiskRegressionRecord:
    experiment_id: str
    feature_count: int
    model_name: str
    mae: float
    rmse: float
    r2_score: float
    spearman_rho: float
    training_time_seconds: float

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


@dataclass
class RiskClassificationRecord:
    experiment_id: str
    cutoff_tier: str  # "Top 20% (Primary)", "Top 10% (Sensitivity)", "Top 25% (Sensitivity)"
    cutoff_score: float
    feature_count: int
    model_name: str
    view: str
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


def build_regressors() -> Dict[str, Any]:
    return {
        "CatBoost": CatBoostRegressor(
            iterations=200, depth=4, learning_rate=0.05, random_seed=42, verbose=0
        ),
        "Extra Trees": ExtraTreesRegressor(
            n_estimators=100, max_depth=6, min_samples_split=4, random_state=42
        ),
        "HistGradientBoosting": HistGradientBoostingRegressor(
            max_iter=100, max_depth=5, learning_rate=0.05, random_state=42
        ),
        "Gradient Boosting": GradientBoostingRegressor(
            n_estimators=100, max_depth=3, learning_rate=0.05, random_state=42
        ),
        "CatBoost + Extra Trees (Hybrid)": VotingRegressor(
            estimators=[
                ("cb", CatBoostRegressor(iterations=200, depth=4, learning_rate=0.05, random_seed=42, verbose=0)),
                ("et", ExtraTreesRegressor(n_estimators=100, max_depth=6, min_samples_split=4, random_state=42)),
            ]
        ),
        "HistGradientBoosting + AdaBoost (Hybrid)": VotingRegressor(
            estimators=[
                ("hgb", HistGradientBoostingRegressor(max_iter=100, max_depth=5, learning_rate=0.05, random_state=42)),
                ("ada", AdaBoostRegressor(n_estimators=50, learning_rate=0.05, random_state=42)),
            ]
        ),
    }


def build_classifiers() -> Dict[str, Any]:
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
    best_tau = 0.50
    best_f1 = -1.0
    for tau in np.linspace(0.05, 0.95, 91):
        y_pred = (val_probs >= tau).astype(int)
        f = f1_score(y_val, y_pred, zero_division=0)
        if f > best_f1:
            best_f1 = f
            best_tau = float(round(tau, 2))
    return best_tau


def run_risk_experiments(
    artifacts_dir: Optional[Path] = None,
) -> Tuple[List[RiskRegressionRecord], List[RiskClassificationRecord], Dict[str, Any]]:
    """Execute Task 2 Risk Prioritization experiments across R1..R4."""
    out_dir = artifacts_dir or get_default_artifacts_dir()
    out_dir.mkdir(parents=True, exist_ok=True)

    fe = get_default_extractor()
    fe._ensure_loaded()
    pkgs = fe.get_canonical_package_names()
    ps_cache = fe._prioritization_scores_cache

    # Continuous M7 score scaled to [0, 100]
    m7_raw = np.array([float(ps_cache.get(p, {}).get("m7_combined_additive_score", 0.0)) for p in pkgs])
    m7_continuous = m7_raw * 100.0

    y_top20 = (m7_continuous >= M7_TOP20_CUTOFF).astype(int)
    y_top10 = (m7_continuous >= M7_TOP10_CUTOFF).astype(int)
    y_top25 = (m7_continuous >= M7_TOP25_CUTOFF).astype(int)

    # Identical 150 test packages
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
            np.arange(len(pkgs)), test_size=150, stratify=y_top20, random_state=42
        )
        train_indices, val_indices = train_test_split(
            train_val_idx, test_size=150, stratify=y_top20[train_val_idx], random_state=42
        )
        test_indices = test_idx.tolist()
    else:
        y_non_test = y_top20[non_test_indices]
        train_idx_rel, val_idx_rel = train_test_split(
            np.arange(len(non_test_indices)), test_size=150, stratify=y_non_test, random_state=42
        )
        train_indices = [non_test_indices[i] for i in train_idx_rel]
        val_indices = [non_test_indices[i] for i in val_idx_rel]

    regression_records: List[RiskRegressionRecord] = []
    classification_records: List[RiskClassificationRecord] = []
    trained_artifacts: Dict[str, Any] = {
        "experiments": {},
        "train_indices": train_indices,
        "val_indices": val_indices,
        "test_indices": test_indices,
    }

    for exp_id in ["R1", "R2", "R3", "R4"]:
        logger.info("Executing Risk Experiment %s...", exp_id)
        X_all, _, feature_names = fe.build_dataset_matrix(exp_id)
        X_train = X_all[train_indices]
        X_val = X_all[val_indices]
        X_test = X_all[test_indices]

        # 1. Fit MaxAbsScaler exclusively on train
        scaler = MaxAbsScaler()
        X_train_s = scaler.fit_transform(X_train)
        X_val_s = scaler.transform(X_val)
        X_test_s = scaler.transform(X_test)

        # 2. Continuous Regression
        y_train_cont = m7_continuous[train_indices]
        y_val_cont = m7_continuous[val_indices]
        y_test_cont = m7_continuous[test_indices]

        regs = build_regressors()
        trained_regs: Dict[str, Any] = {}
        val_reg_records: Dict[str, Dict[str, float]] = {}

        for name, reg in regs.items():
            t0 = time.time()
            reg.fit(X_train_s, y_train_cont)
            t_fit = time.time() - t0
            trained_regs[name] = reg

            # Validation evaluation for regressor selection
            val_pred = reg.predict(X_val_s)
            v_mae = float(mean_absolute_error(y_val_cont, val_pred))
            v_rmse = float(np.sqrt(mean_squared_error(y_val_cont, val_pred)))
            v_r2 = float(r2_score(y_val_cont, val_pred))
            v_rho, _ = spearmanr(y_val_cont, val_pred)
            val_reg_records[name] = {
                "mae": round(v_mae, 4),
                "rmse": round(v_rmse, 4),
                "r2_score": round(v_r2, 4),
                "spearman_rho": round(float(v_rho), 4),
            }

            # Exploratory test evaluation across all regressors
            te_pred = reg.predict(X_test_s)
            mae = float(mean_absolute_error(y_test_cont, te_pred))
            rmse = float(np.sqrt(mean_squared_error(y_test_cont, te_pred)))
            r2 = float(r2_score(y_test_cont, te_pred))
            corr, _ = spearmanr(y_test_cont, te_pred)

            rec_reg = RiskRegressionRecord(
                experiment_id=exp_id,
                feature_count=len(feature_names),
                model_name=name,
                mae=round(mae, 4),
                rmse=round(rmse, 4),
                r2_score=round(r2, 4),
                spearman_rho=round(float(corr), 4),
                training_time_seconds=round(t_fit, 4),
            )
            regression_records.append(rec_reg)

        # Select best regressor for this experiment strictly on validation performance
        best_reg_name = max(
            val_reg_records.keys(),
            key=lambda m: (val_reg_records[m]["r2_score"], val_reg_records[m]["spearman_rho"])
        )
        best_val_reg = val_reg_records[best_reg_name]
        best_test_reg = next(r for r in regression_records if r.experiment_id == exp_id and r.model_name == best_reg_name)

        # 3. High-Priority Classification (Primary Top 20%)
        y_train_c = y_top20[train_indices]
        y_val_c = y_top20[val_indices]
        y_test_c = y_top20[test_indices]

        clfs = build_classifiers()
        trained_clfs: Dict[str, Any] = {}
        calibrated_taus: Dict[str, float] = {}
        val_clf_records: Dict[str, Dict[str, float]] = {}

        for name, clf in clfs.items():
            t0 = time.time()
            clf.fit(X_train_s, y_train_c)
            t_fit = time.time() - t0
            trained_clfs[name] = clf

            val_probs = clf.predict_proba(X_val_s)[:, 1]
            tau_star = find_validation_optimal_threshold(y_val_c, val_probs)
            calibrated_taus[name] = tau_star

            # Validation evaluation for classifier selection
            val_pred_b = (val_probs >= tau_star).astype(int)
            v_acc = float(accuracy_score(y_val_c, val_pred_b))
            v_prec = float(precision_score(y_val_c, val_pred_b, zero_division=0))
            v_rec = float(recall_score(y_val_c, val_pred_b, zero_division=0))
            v_f1 = float(f1_score(y_val_c, val_pred_b, zero_division=0))
            v_roc = float(roc_auc_score(y_val_c, val_probs))
            p_v, r_v, _ = precision_recall_curve(y_val_c, val_probs)
            v_pr = float(auc(r_v, p_v))
            val_clf_records[name] = {
                "decision_threshold": tau_star,
                "accuracy": round(v_acc, 4),
                "precision": round(v_prec, 4),
                "recall": round(v_rec, 4),
                "f1_score": round(v_f1, 4),
                "roc_auc": round(v_roc, 4),
                "pr_auc": round(v_pr, 4),
            }

            test_probs = clf.predict_proba(X_test_s)[:, 1]

            # Primary Top 20% - View A (0.50)
            y_pred_a = (test_probs >= 0.50).astype(int)
            tn, fp, fn, tp = confusion_matrix(y_test_c, y_pred_a).ravel()
            precisions, recalls, _ = precision_recall_curve(y_test_c, test_probs)
            classification_records.append(
                RiskClassificationRecord(
                    experiment_id=exp_id,
                    cutoff_tier="Top 20% (Primary)",
                    cutoff_score=M7_TOP20_CUTOFF,
                    feature_count=len(feature_names),
                    model_name=name,
                    view="View A (Default 0.50)",
                    decision_threshold=0.50,
                    accuracy=round(float(accuracy_score(y_test_c, y_pred_a)), 4),
                    precision=round(float(precision_score(y_test_c, y_pred_a, zero_division=0)), 4),
                    recall=round(float(recall_score(y_test_c, y_pred_a, zero_division=0)), 4),
                    f1_score=round(float(f1_score(y_test_c, y_pred_a, zero_division=0)), 4),
                    roc_auc=round(float(roc_auc_score(y_test_c, test_probs)), 4),
                    pr_auc=round(float(auc(recalls, precisions)), 4),
                    true_positives=int(tp),
                    false_positives=int(fp),
                    true_negatives=int(tn),
                    false_negatives=int(fn),
                    training_time_seconds=round(t_fit, 4),
                )
            )

            # Primary Top 20% - View B (tau*)
            y_pred_b = (test_probs >= tau_star).astype(int)
            tn_b, fp_b, fn_b, tp_b = confusion_matrix(y_test_c, y_pred_b).ravel()
            classification_records.append(
                RiskClassificationRecord(
                    experiment_id=exp_id,
                    cutoff_tier="Top 20% (Primary)",
                    cutoff_score=M7_TOP20_CUTOFF,
                    feature_count=len(feature_names),
                    model_name=name,
                    view=f"View B (Tuned tau*={tau_star:.2f})",
                    decision_threshold=tau_star,
                    accuracy=round(float(accuracy_score(y_test_c, y_pred_b)), 4),
                    precision=round(float(precision_score(y_test_c, y_pred_b, zero_division=0)), 4),
                    recall=round(float(recall_score(y_test_c, y_pred_b, zero_division=0)), 4),
                    f1_score=round(float(f1_score(y_test_c, y_pred_b, zero_division=0)), 4),
                    roc_auc=round(float(roc_auc_score(y_test_c, test_probs)), 4),
                    pr_auc=round(float(auc(recalls, precisions)), 4),
                    true_positives=int(tp_b),
                    false_positives=int(fp_b),
                    true_negatives=int(tn_b),
                    false_negatives=int(fn_b),
                    training_time_seconds=round(t_fit, 4),
                )
            )

        # 4. Sensitivity Analysis (Top 10% and Top 25%) with validation-selected classifier
        best_clf_name = max(
            val_clf_records.keys(),
            key=lambda m: (val_clf_records[m]["f1_score"], val_clf_records[m]["pr_auc"], val_clf_records[m]["roc_auc"])
        )
        best_val_clf = val_clf_records[best_clf_name]
        best_test_clf = next(
            r for r in classification_records
            if r.experiment_id == exp_id and r.model_name == best_clf_name and r.cutoff_tier == "Top 20% (Primary)" and "View B" in r.view
        )
        best_clf_obj = trained_clfs[best_clf_name]

        # Top 10% Sensitivity (Retrospective Cohort Cutoff)
        y_val_10 = y_top10[val_indices]
        y_test_10 = y_top10[test_indices]
        v_probs_10 = best_clf_obj.predict_proba(X_val_s)[:, 1]
        tau_10 = find_validation_optimal_threshold(y_val_10, v_probs_10)
        te_probs_10 = best_clf_obj.predict_proba(X_test_s)[:, 1]
        y_pred_10 = (te_probs_10 >= tau_10).astype(int)
        tn_10, fp_10, fn_10, tp_10 = confusion_matrix(y_test_10, y_pred_10).ravel()
        prec10, rec10, _ = precision_recall_curve(y_test_10, te_probs_10)
        classification_records.append(
            RiskClassificationRecord(
                experiment_id=exp_id,
                cutoff_tier="Top 10% (Sensitivity)",
                cutoff_score=M7_TOP10_CUTOFF,
                feature_count=len(feature_names),
                model_name=best_clf_name,
                view=f"View B (Tuned tau*={tau_10:.2f})",
                decision_threshold=tau_10,
                accuracy=round(float(accuracy_score(y_test_10, y_pred_10)), 4),
                precision=round(float(precision_score(y_test_10, y_pred_10, zero_division=0)), 4),
                recall=round(float(recall_score(y_test_10, y_pred_10, zero_division=0)), 4),
                f1_score=round(float(f1_score(y_test_10, y_pred_10, zero_division=0)), 4),
                roc_auc=round(float(roc_auc_score(y_test_10, te_probs_10)), 4),
                pr_auc=round(float(auc(rec10, prec10)), 4),
                true_positives=int(tp_10),
                false_positives=int(fp_10),
                true_negatives=int(tn_10),
                false_negatives=int(fn_10),
                training_time_seconds=best_test_clf.training_time_seconds,
            )
        )

        # Top 25% Sensitivity (Retrospective Cohort Cutoff)
        y_val_25 = y_top25[val_indices]
        y_test_25 = y_top25[test_indices]
        v_probs_25 = best_clf_obj.predict_proba(X_val_s)[:, 1]
        tau_25 = find_validation_optimal_threshold(y_val_25, v_probs_25)
        te_probs_25 = best_clf_obj.predict_proba(X_test_s)[:, 1]
        y_pred_25 = (te_probs_25 >= tau_25).astype(int)
        tn_25, fp_25, fn_25, tp_25 = confusion_matrix(y_test_25, y_pred_25).ravel()
        prec25, rec25, _ = precision_recall_curve(y_test_25, te_probs_25)
        classification_records.append(
            RiskClassificationRecord(
                experiment_id=exp_id,
                cutoff_tier="Top 25% (Sensitivity)",
                cutoff_score=M7_TOP25_CUTOFF,
                feature_count=len(feature_names),
                model_name=best_clf_name,
                view=f"View B (Tuned tau*={tau_25:.2f})",
                decision_threshold=tau_25,
                accuracy=round(float(accuracy_score(y_test_25, y_pred_25)), 4),
                precision=round(float(precision_score(y_test_25, y_pred_25, zero_division=0)), 4),
                recall=round(float(recall_score(y_test_25, y_pred_25, zero_division=0)), 4),
                f1_score=round(float(f1_score(y_test_25, y_pred_25, zero_division=0)), 4),
                roc_auc=round(float(roc_auc_score(y_test_25, te_probs_25)), 4),
                pr_auc=round(float(auc(rec25, prec25)), 4),
                true_positives=int(tp_25),
                false_positives=int(fp_25),
                true_negatives=int(tn_25),
                false_negatives=int(fn_25),
                training_time_seconds=best_test_clf.training_time_seconds,
            )
        )

        # Store artifacts for this experiment
        trained_artifacts["experiments"][exp_id] = {
            "feature_names": feature_names,
            "feature_count": len(feature_names),
            "scaler": scaler,
            "regressors": trained_regs,
            "classifiers": trained_clfs,
            "calibrated_thresholds": calibrated_taus,
            "best_regressor_name": best_reg_name,
            "validation_regressor_metrics": best_val_reg,
            "best_regressor_metrics": best_test_reg.to_dict(),
            "best_classifier_name": best_clf_name,
            "best_classifier_threshold": best_test_clf.decision_threshold,
            "validation_classifier_metrics": best_val_clf,
            "best_classifier_metrics": best_test_clf.to_dict(),
        }

    # Global Best Models selected strictly on validation performance across all experiments
    best_overall_reg_exp = max(
        trained_artifacts["experiments"].keys(),
        key=lambda e: (
            trained_artifacts["experiments"][e]["validation_regressor_metrics"]["r2_score"],
            trained_artifacts["experiments"][e]["validation_regressor_metrics"]["spearman_rho"],
        ),
    )
    best_overall_reg_name = trained_artifacts["experiments"][best_overall_reg_exp]["best_regressor_name"]
    best_overall_reg = next(
        r for r in regression_records
        if r.experiment_id == best_overall_reg_exp and r.model_name == best_overall_reg_name
    )

    best_overall_clf_exp = max(
        trained_artifacts["experiments"].keys(),
        key=lambda e: (
            trained_artifacts["experiments"][e]["validation_classifier_metrics"]["f1_score"],
            trained_artifacts["experiments"][e]["validation_classifier_metrics"]["pr_auc"],
            trained_artifacts["experiments"][e]["validation_classifier_metrics"]["roc_auc"],
        ),
    )
    best_overall_clf_name = trained_artifacts["experiments"][best_overall_clf_exp]["best_classifier_name"]
    best_overall_clf = next(
        r for r in classification_records
        if r.experiment_id == best_overall_clf_exp
        and r.model_name == best_overall_clf_name
        and r.cutoff_tier == "Top 20% (Primary)"
        and "View B" in r.view
    )

    # Compute prospective training-derived cutoffs sensitivity for R4
    y_train_r4 = m7_continuous[train_indices]
    m7_train_top20 = round(float(np.percentile(y_train_r4, 80)), 4)
    m7_train_top10 = round(float(np.percentile(y_train_r4, 90)), 4)
    m7_train_top25 = round(float(np.percentile(y_train_r4, 75)), 4)

    r4_clf = trained_artifacts["experiments"]["R4"]["classifiers"][trained_artifacts["experiments"]["R4"]["best_classifier_name"]]
    X_val_r4_s = trained_artifacts["experiments"]["R4"]["scaler"].transform(fe.build_dataset_matrix("R4")[0][val_indices])
    X_test_r4_s = trained_artifacts["experiments"]["R4"]["scaler"].transform(fe.build_dataset_matrix("R4")[0][test_indices])

    prospective_sensitivity: Dict[str, Any] = {}
    for tier_name, cut_val in [
        ("Top 10% (Prospective)", m7_train_top10),
        ("Top 20% (Prospective)", m7_train_top20),
        ("Top 25% (Prospective)", m7_train_top25),
    ]:
        y_val_p = (m7_continuous[val_indices] >= cut_val).astype(int)
        y_test_p = (m7_continuous[test_indices] >= cut_val).astype(int)
        v_probs_p = r4_clf.predict_proba(X_val_r4_s)[:, 1]
        tau_p = find_validation_optimal_threshold(y_val_p, v_probs_p)
        te_probs_p = r4_clf.predict_proba(X_test_r4_s)[:, 1]
        y_pred_p = (te_probs_p >= tau_p).astype(int)
        p_p, r_p, _ = precision_recall_curve(y_test_p, te_probs_p)
        prospective_sensitivity[tier_name] = {
            "training_derived_cutoff_score": cut_val,
            "decision_threshold": tau_p,
            "f1_score": round(float(f1_score(y_test_p, y_pred_p, zero_division=0)), 4),
            "precision": round(float(precision_score(y_test_p, y_pred_p, zero_division=0)), 4),
            "recall": round(float(recall_score(y_test_p, y_pred_p, zero_division=0)), 4),
            "roc_auc": round(float(roc_auc_score(y_test_p, te_probs_p)), 4),
            "pr_auc": round(float(auc(r_p, p_p)), 4),
        }

    _save_risk_artifacts(
        out_dir,
        regression_records,
        classification_records,
        trained_artifacts,
        best_overall_reg,
        best_overall_clf,
        prospective_sensitivity,
    )

    return regression_records, classification_records, trained_artifacts


def _save_risk_artifacts(
    out_dir: Path,
    reg_records: List[RiskRegressionRecord],
    clf_records: List[RiskClassificationRecord],
    trained_artifacts: Dict[str, Any],
    best_reg: RiskRegressionRecord,
    best_clf: RiskClassificationRecord,
    prospective_sensitivity: Optional[Dict[str, Any]] = None,
) -> None:
    """Save risk experiments metrics JSON/CSV and models."""
    # 1. Combined metrics JSON
    metrics_data = {
        "regression": [r.to_dict() for r in reg_records],
        "classification": [r.to_dict() for r in clf_records],
        "best_regressor": best_reg.to_dict(),
        "best_classifier": best_clf.to_dict(),
        "prospective_safe_sensitivity": prospective_sensitivity or {},
    }
    with open(out_dir / "risk_experiments_metrics.json", "w", encoding="utf-8") as f:
        json.dump(metrics_data, f, indent=2)

    # 2. Risk regression CSV
    with open(out_dir / "risk_regression_metrics.csv", "w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(
            f,
            fieldnames=[
                "experiment_id", "feature_count", "model_name",
                "mae", "rmse", "r2_score", "spearman_rho", "training_time_seconds",
            ],
        )
        writer.writeheader()
        for r in reg_records:
            writer.writerow(r.to_dict())

    # 3. Risk classification CSV
    with open(out_dir / "risk_classification_metrics.csv", "w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(
            f,
            fieldnames=[
                "experiment_id", "cutoff_tier", "cutoff_score", "feature_count",
                "model_name", "view", "decision_threshold", "accuracy",
                "precision", "recall", "f1_score", "roc_auc", "pr_auc",
                "true_positives", "false_positives", "true_negatives", "false_negatives",
                "training_time_seconds",
            ],
        )
        writer.writeheader()
        for r in clf_records:
            writer.writerow(r.to_dict())

    # 4. Save trained models bundle
    joblib.dump(trained_artifacts, out_dir / "risk_models_bundle.joblib")

    # 5. Save best models
    best_reg_obj = trained_artifacts["experiments"][best_reg.experiment_id]["regressors"][best_reg.model_name]
    best_clf_obj = trained_artifacts["experiments"][best_clf.experiment_id]["classifiers"][best_clf.model_name]
    best_scaler = trained_artifacts["experiments"][best_reg.experiment_id]["scaler"]

    joblib.dump(best_reg_obj, out_dir / "risk_best_regressor.joblib")
    joblib.dump(best_clf_obj, out_dir / "risk_best_classifier.joblib")
    joblib.dump(best_scaler, out_dir / "risk_preprocessor.joblib")

    # 6. Save risk metadata
    meta = {
        "version": "1.0.0",
        "created_at_utc": datetime.now(timezone.utc).isoformat(),
        "task": "Overall Risk Prioritization (M7 Surrogate Learning)",
        "formula": "M7 = 0.5 * S_vuln + 0.5 * S_graph",
        "selection_protocol": "Validation-Only Selection (Regressor selected on validation R2/rho; Classifier and tau* selected on validation F1/ROC-AUC)",
        "cutoff_methodology": {
            "retrospective_cohort_relative": {
                "top_10": M7_TOP10_CUTOFF,
                "top_20": M7_TOP20_CUTOFF,
                "top_25": M7_TOP25_CUTOFF,
                "disclosure": "Calculated across full 1,000-package cohort. Disclosed as retrospective cohort-relative benchmark.",
            },
            "prospective_safe_training_derived": prospective_sensitivity or {},
        },
        "best_regressor": {
            "experiment_id": best_reg.experiment_id,
            "model_name": best_reg.model_name,
            "r2_score": best_reg.r2_score,
            "spearman_rho": best_reg.spearman_rho,
            "mae": best_reg.mae,
            "rmse": best_reg.rmse,
        },
        "best_classifier": {
            "experiment_id": best_clf.experiment_id,
            "model_name": best_clf.model_name,
            "f1_score": best_clf.f1_score,
            "precision": best_clf.precision,
            "recall": best_clf.recall,
            "pr_auc": best_clf.pr_auc,
            "roc_auc": best_clf.roc_auc,
            "decision_threshold": best_clf.decision_threshold,
        },
        "scientific_disclaimer": (
            "This model operates as an experimental surrogate approximating SentinelGraph's "
            "deterministic M7 multi-metric risk ranking formula. Predictions reflect surrogate "
            "ranking approximation, not external real-world incident probabilities."
        ),
        "leakage_controls_disclosure": (
            "Target M7 score is strictly excluded from input features. Component metrics are included "
            "only as explicitly documented formula-surrogate inputs in R2, R3, and R4. Downstream reach "
            "and depth target labels are strictly excluded."
        ),
    }
    with open(out_dir / "risk_model_metadata.json", "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=2)

    # 7. Save feature schema
    schema = {
        "experiment_id": best_reg.experiment_id,
        "feature_count": best_reg.feature_count,
        "features": trained_artifacts["experiments"][best_reg.experiment_id]["feature_names"],
        "target_continuous": "m7_combined_additive_score * 100",
        "target_binary_primary": f"m7_combined_additive_score * 100 >= {M7_TOP20_CUTOFF}",
    }
    with open(out_dir / "risk_feature_schema.json", "w", encoding="utf-8") as f:
        json.dump(schema, f, indent=2)

    logger.info("Saved all risk experiment artifacts to %s", out_dir)


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
    run_risk_experiments()
