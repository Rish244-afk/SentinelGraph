"""Live six-model training, timed inference, evaluation, and Spark SQL aggregation for the Spark Web UI demo."""

from __future__ import annotations

import csv
import gc
import json
import time
from pathlib import Path
from typing import Any, Dict, List, Tuple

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
    roc_curve,
)
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import MaxAbsScaler

from src.ml.exposure_experiments import (
    build_classifiers,
    find_validation_optimal_threshold,
    get_default_extractor,
)

EXPERIMENT_ID = "E4_CLEAN"
EXPOSURE_THRESHOLD = 8
RANDOM_STATE = 42


def _compute_binary_metrics(
    y_true: np.ndarray,
    probs: np.ndarray,
    threshold: float,
) -> Dict[str, Any]:
    preds = (probs >= threshold).astype(int)
    tn, fp, fn, tp = confusion_matrix(y_true, preds, labels=[0, 1]).ravel()
    roc_auc = float(roc_auc_score(y_true, probs))
    prec_curve, rec_curve, _ = precision_recall_curve(y_true, probs)
    pr_auc = float(auc(rec_curve, prec_curve))
    return {
        "accuracy": round(float(accuracy_score(y_true, preds)), 4),
        "precision": round(float(precision_score(y_true, preds, zero_division=0)), 4),
        "recall": round(float(recall_score(y_true, preds, zero_division=0)), 4),
        "f1_score": round(float(f1_score(y_true, preds, zero_division=0)), 4),
        "roc_auc": round(roc_auc, 4),
        "pr_auc": round(pr_auc, 4),
        "true_positives": int(tp),
        "false_positives": int(fp),
        "true_negatives": int(tn),
        "false_negatives": int(fn),
    }


def run_live_six_model_spark_evaluation(
    spark: Any,
    out_dir: Path,
) -> Dict[str, Any]:
    """Execute the finalized 6-model pipeline and surface evaluation via Spark jobs.

    Execution boundary:
    - Spark JVM / Executors: load and verify the E4_CLEAN feature table in Spark SQL,
      materialize the 900-row (6 models x 150 test packages) prediction DataFrame, and
      compute Spark SQL confusion-matrix and ranking aggregations visible in Spark Web UI.
    - Python Driver: fits MaxAbsScaler on the 700-row training split, fits all 6
      scikit-learn / CatBoost models, selects validation-only tau*, and measures
      test-set inference_time_seconds per model.
    """
    out_dir.mkdir(parents=True, exist_ok=True)

    extractor = get_default_extractor()
    X, package_names, feature_names = extractor.build_dataset_matrix(experiment_id=EXPERIMENT_ID)
    downstream_counts = np.array(
        [int(extractor.get_graph_metrics(pkg).get("downstream_dependents_count_runtime", 0)) for pkg in package_names],
        dtype=int,
    )
    if hasattr(extractor, "_npm_cache") and isinstance(extractor._npm_cache, dict):
        extractor._npm_cache.clear()
    gc.collect()
    y = (downstream_counts >= EXPOSURE_THRESHOLD).astype(int)

    indices = np.arange(len(package_names))
    trainval_idx, test_idx = train_test_split(
        indices,
        test_size=150,
        stratify=y,
        random_state=RANDOM_STATE,
    )
    train_idx, val_idx = train_test_split(
        trainval_idx,
        test_size=150,
        stratify=y[trainval_idx],
        random_state=RANDOM_STATE,
    )

    # Spark Job: register E4_CLEAN split metadata in Spark SQL so feature prep is inspectable in Spark UI
    split_lookup = {int(i): "train" for i in train_idx}
    split_lookup.update({int(i): "validation" for i in val_idx})
    split_lookup.update({int(i): "test" for i in test_idx})

    feature_rows = []
    for idx, pkg in enumerate(package_names):
        feature_rows.append((
            pkg,
            split_lookup[idx],
            int(downstream_counts[idx]),
            int(y[idx]),
            float(X[idx, 0]),
            float(X[idx, feature_names.index("out_degree_runtime")]) if "out_degree_runtime" in feature_names else 0.0,
            float(X[idx, feature_names.index("pagerank_runtime")]) if "pagerank_runtime" in feature_names else 0.0,
        ))
    e4_spark_df = spark.createDataFrame(
        feature_rows,
        schema=[
            "package_name",
            "split",
            "downstream_dependents_count_runtime",
            "high_exposure_label",
            "declared_dependencies_count",
            "out_degree_runtime",
            "pagerank_runtime",
        ],
    ).cache()
    e4_spark_df.createOrReplaceTempView("e4_clean_split_summary")
    split_stats = [
        row.asDict()
        for row in spark.sql("""
            SELECT
                split,
                COUNT(*) AS package_count,
                SUM(high_exposure_label) AS positive_count,
                ROUND(AVG(downstream_dependents_count_runtime), 3) AS avg_downstream_dependents
            FROM e4_clean_split_summary
            GROUP BY split
            ORDER BY package_count DESC
        """).collect()
    ]

    # Python Driver: fit scaler on train only, train 6 models, tune tau* on validation only, time test inference
    scaler = MaxAbsScaler()
    X_train = scaler.fit_transform(X[train_idx])
    X_val = scaler.transform(X[val_idx])
    X_test = scaler.transform(X[test_idx])
    y_train = y[train_idx]
    y_val = y[val_idx]
    y_test = y[test_idx]

    classifiers = build_classifiers()
    comparison_rows: List[Dict[str, Any]] = []
    confusion_matrices: Dict[str, Any] = {}
    roc_pr_curves: Dict[str, Any] = {}
    spark_prediction_rows: List[Tuple[Any, ...]] = []
    per_model_test_outputs: Dict[str, Dict[str, Any]] = {}

    for model_name, clf in classifiers.items():
        t_train_start = time.perf_counter()
        clf.fit(X_train, y_train)
        train_time_s = time.perf_counter() - t_train_start

        val_probs = clf.predict_proba(X_val)[:, 1]
        tau_star = float(find_validation_optimal_threshold(y_val, val_probs))

        t_inf_start = time.perf_counter()
        test_probs = clf.predict_proba(X_test)[:, 1]
        inf_time_s = max(time.perf_counter() - t_inf_start, 1e-6)
        inf_ms_per_sample = (inf_time_s * 1000.0) / len(X_test)

        metrics_default = _compute_binary_metrics(y_test, test_probs, 0.50)
        metrics_tuned = _compute_binary_metrics(y_test, test_probs, tau_star)

        for view_label, thresh, m in [
            ("View A (Default 0.50)", 0.50, metrics_default),
            (f"View B (Tuned tau*={tau_star:.2f})", tau_star, metrics_tuned),
        ]:
            comparison_rows.append({
                "experiment_id": EXPERIMENT_ID,
                "feature_count": len(feature_names),
                "model_name": model_name,
                "view": view_label,
                "decision_threshold": round(thresh, 4),
                **m,
                "training_time_seconds": round(train_time_s, 4),
                "inference_time_seconds": round(inf_time_s, 6),
                "inference_time_ms_per_sample": round(inf_ms_per_sample, 4),
                "execution_engine": "Python Driver (scikit-learn / CatBoost) + Spark SQL Aggregation",
            })

        confusion_matrices[model_name] = {
            "tau_star": round(tau_star, 4),
            "default_050": {
                "threshold": 0.50,
                "tp": metrics_default["true_positives"],
                "fp": metrics_default["false_positives"],
                "tn": metrics_default["true_negatives"],
                "fn": metrics_default["false_negatives"],
                "matrix": [
                    [metrics_default["true_negatives"], metrics_default["false_positives"]],
                    [metrics_default["false_negatives"], metrics_default["true_positives"]],
                ],
            },
            "tuned_tau_star": {
                "threshold": round(tau_star, 4),
                "tp": metrics_tuned["true_positives"],
                "fp": metrics_tuned["false_positives"],
                "tn": metrics_tuned["true_negatives"],
                "fn": metrics_tuned["false_negatives"],
                "matrix": [
                    [metrics_tuned["true_negatives"], metrics_tuned["false_positives"]],
                    [metrics_tuned["false_negatives"], metrics_tuned["true_positives"]],
                ],
            },
        }

        fpr, tpr, roc_thresh = roc_curve(y_test, test_probs)
        pr_prec, pr_rec, pr_thresh = precision_recall_curve(y_test, test_probs)
        roc_pr_curves[model_name] = {
            "roc_auc": metrics_tuned["roc_auc"],
            "pr_auc": metrics_tuned["pr_auc"],
            "roc_curve": {
                "fpr": [round(float(v), 6) for v in fpr],
                "tpr": [round(float(v), 6) for v in tpr],
                "thresholds": [round(float(v), 6) if np.isfinite(v) else None for v in roc_thresh],
            },
            "pr_curve": {
                "precision": [round(float(v), 6) for v in pr_prec],
                "recall": [round(float(v), 6) for v in pr_rec],
                "thresholds": [round(float(v), 6) for v in pr_thresh],
            },
        }

        preds_default = (test_probs >= 0.50).astype(int)
        preds_tuned = (test_probs >= tau_star).astype(int)
        per_model_test_outputs[model_name] = {
            "tau_star": tau_star,
            "probs": test_probs,
            "preds_default": preds_default,
            "preds_tuned": preds_tuned,
        }

        for pos_i, orig_idx in enumerate(test_idx):
            spark_prediction_rows.append((
                model_name,
                package_names[orig_idx],
                int(y_test[pos_i]),
                float(test_probs[pos_i]),
                int(preds_default[pos_i]),
                int(preds_tuned[pos_i]),
                float(tau_star),
                float(inf_time_s),
            ))

    # Spark Job: materialize 900-row (6 models x 150 test rows) prediction DataFrame & aggregate via Spark SQL
    preds_spark_df = spark.createDataFrame(
        spark_prediction_rows,
        schema=[
            "model_name",
            "package_name",
            "true_label",
            "predicted_probability",
            "pred_default_050",
            "pred_tuned_tau_star",
            "tau_star",
            "inference_time_seconds",
        ],
    ).cache()
    preds_spark_df.createOrReplaceTempView("six_model_test_predictions")

    spark_sql_summary = [
        row.asDict()
        for row in spark.sql("""
            SELECT
                model_name,
                ROUND(MAX(tau_star), 2) AS tau_star,
                COUNT(*) AS test_rows,
                SUM(CASE WHEN true_label = 1 AND pred_tuned_tau_star = 1 THEN 1 ELSE 0 END) AS tp_tuned,
                SUM(CASE WHEN true_label = 0 AND pred_tuned_tau_star = 1 THEN 1 ELSE 0 END) AS fp_tuned,
                SUM(CASE WHEN true_label = 0 AND pred_tuned_tau_star = 0 THEN 1 ELSE 0 END) AS tn_tuned,
                SUM(CASE WHEN true_label = 1 AND pred_tuned_tau_star = 0 THEN 1 ELSE 0 END) AS fn_tuned,
                ROUND(AVG(predicted_probability), 4) AS avg_predicted_prob,
                ROUND(MAX(inference_time_seconds), 6) AS inference_time_seconds
            FROM six_model_test_predictions
            GROUP BY model_name
            ORDER BY tp_tuned DESC, fp_tuned ASC
        """).collect()
    ]

    # Export artifacts to artifacts/spark_ui_demo/ (non-destructive)
    comp_csv_path = out_dir / "six_model_comparison.csv"
    with comp_csv_path.open("w", newline="", encoding="utf-8") as fh:
        writer = csv.DictWriter(fh, fieldnames=list(comparison_rows[0].keys()))
        writer.writeheader()
        writer.writerows(comparison_rows)

    comp_json_path = out_dir / "six_model_comparison.json"
    comp_json_path.write_text(json.dumps(comparison_rows, indent=2), encoding="utf-8")

    cm_json_path = out_dir / "confusion_matrices.json"
    cm_json_path.write_text(json.dumps(confusion_matrices, indent=2), encoding="utf-8")

    roc_pr_json_path = out_dir / "roc_pr_curves.json"
    roc_pr_json_path.write_text(json.dumps(roc_pr_curves, indent=2), encoding="utf-8")

    # Wide per-package test predictions CSV (150 rows)
    test_preds_csv_path = out_dir / "six_model_test_predictions.csv"
    model_names = list(classifiers.keys())
    wide_headers = [
        "package_name",
        "downstream_dependents_count_runtime",
        "true_label",
    ]
    for m_name in model_names:
        slug = (
            m_name.lower()
            .replace(" + ", "_")
            .replace("(", "")
            .replace(")", "")
            .replace(" ", "_")
        )
        wide_headers.extend([f"{slug}_prob", f"{slug}_pred_050", f"{slug}_pred_tuned"])

    with test_preds_csv_path.open("w", newline="", encoding="utf-8") as fh:
        writer = csv.writer(fh)
        writer.writerow(wide_headers)
        for pos_i, orig_idx in enumerate(test_idx):
            row_vals: List[Any] = [
                package_names[orig_idx],
                int(downstream_counts[orig_idx]),
                int(y_test[pos_i]),
            ]
            for m_name in model_names:
                out_m = per_model_test_outputs[m_name]
                row_vals.extend([
                    round(float(out_m["probs"][pos_i]), 6),
                    int(out_m["preds_default"][pos_i]),
                    int(out_m["preds_tuned"][pos_i]),
                ])
            writer.writerow(row_vals)

    return {
        "experiment_id": EXPERIMENT_ID,
        "feature_count": len(feature_names),
        "split_counts": {"train": len(train_idx), "validation": len(val_idx), "test": len(test_idx)},
        "split_stats_spark": split_stats,
        "models_evaluated": model_names,
        "spark_sql_summary": spark_sql_summary,
        "execution_boundary": {
            "spark_jobs": "Feature split verification, 900-row prediction DataFrame caching, and Spark SQL confusion-matrix aggregation",
            "python_driver": "MaxAbsScaler fitting, 6-model .fit(), validation-only tau* tuning, and timed .predict_proba() inference",
        },
        "exported_files": {
            "six_model_comparison_csv": str(comp_csv_path),
            "six_model_comparison_json": str(comp_json_path),
            "confusion_matrices_json": str(cm_json_path),
            "roc_pr_curves_json": str(roc_pr_json_path),
            "six_model_test_predictions_csv": str(test_preds_csv_path),
        },
    }
