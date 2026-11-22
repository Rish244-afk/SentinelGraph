"""SentinelGraph Academic Figure Generation Suite.

Generates high-resolution (300 DPI) publication-quality figures for the
SentinelGraph LA2 submission:
  1. fig1_graph_degree_distributions.png: Degree centrality distributions (in/out/total).
  2. fig2_blast_radius_vs_vulnerability.png: Blast radius vs vulnerability status.
  3. fig3_model_comparison_metrics.png: Comparative metrics (F1, PR-AUC, ROC-AUC) View A vs View B.
  4. fig4_precision_recall_curves.png: Precision-Recall & ROC curves with operating points.
  5. fig5_confusion_matrices.png: Confusion matrices comparison (Default vs Tuned threshold).
  6. fig6_scalability_runtime.png: Spark partition scaling, stage breakdown, and model training latencies.

All figures use academic styling, legible fonts, clear legends, and are reproducible.
"""

from __future__ import annotations

import csv
import math
from pathlib import Path
from typing import Any, Dict, List, Tuple

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

REPO_ROOT = Path(__file__).resolve().parent.parent.parent
FIGURES_DIR = REPO_ROOT / "artifacts" / "figures"
FIGURES_DIR.mkdir(parents=True, exist_ok=True)

# Styling configuration
plt.rcParams["font.sans-serif"] = "DejaVu Sans"
plt.rcParams["font.size"] = 10
plt.rcParams["axes.labelsize"] = 11
plt.rcParams["axes.titlesize"] = 12
plt.rcParams["xtick.labelsize"] = 9
plt.rcParams["ytick.labelsize"] = 9
plt.rcParams["legend.fontsize"] = 9
plt.rcParams["figure.titlesize"] = 13


def load_package_metrics() -> List[Dict[str, Any]]:
    path = REPO_ROOT / "dataset_bundle" / "processed" / "package_graph_metrics.csv"
    records = []
    with open(path, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for r in reader:
            records.append(r)
    return records


def load_model_metrics() -> List[Dict[str, Any]]:
    path = REPO_ROOT / "artifacts" / "ml_experiments" / "all_model_metrics.csv"
    records = []
    with open(path, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for r in reader:
            records.append(r)
    return records


def load_model_predictions() -> List[Dict[str, Any]]:
    path = REPO_ROOT / "artifacts" / "ml_experiments" / "all_model_predictions.csv"
    records = []
    with open(path, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for r in reader:
            records.append(r)
    return records


# -----------------------------------------------------------------------------
# Figure 1: Graph Degree Distributions
# -----------------------------------------------------------------------------
def plot_fig1_degree_distributions(packages: List[Dict[str, Any]]) -> Path:
    in_degrees = [int(p["in_degree_runtime"]) for p in packages]
    out_degrees = [int(p["out_degree_runtime"]) for p in packages]
    total_degrees = [in_d + out_d for in_d, out_d in zip(in_degrees, out_degrees)]

    fig, axes = plt.subplots(1, 3, figsize=(15, 4.5), sharey=True)

    bins = np.logspace(0, np.log10(max(max(total_degrees), 10)), 20)

    # In-degree
    non_zero_in = [x for x in in_degrees if x > 0]
    axes[0].hist(non_zero_in, bins=bins, color="#1f77b4", edgecolor="black", alpha=0.8)
    axes[0].set_xscale("log")
    axes[0].set_yscale("log")
    axes[0].set_title("(a) In-Degree (Dependents)")
    axes[0].set_xlabel("In-Degree (log scale)")
    axes[0].set_ylabel("Package Frequency (log scale)")
    axes[0].grid(True, linestyle="--", alpha=0.5, which="both")
    axes[0].text(
        0.05, 0.90, f"Max: {max(in_degrees)}\nZeros: {in_degrees.count(0)}",
        transform=axes[0].transAxes, fontsize=9, bbox=dict(boxstyle="round", facecolor="white", alpha=0.8)
    )

    # Out-degree
    non_zero_out = [x for x in out_degrees if x > 0]
    axes[1].hist(non_zero_out, bins=bins, color="#2ca02c", edgecolor="black", alpha=0.8)
    axes[1].set_xscale("log")
    axes[1].set_yscale("log")
    axes[1].set_title("(b) Out-Degree (Dependencies)")
    axes[1].set_xlabel("Out-Degree (log scale)")
    axes[1].grid(True, linestyle="--", alpha=0.5, which="both")
    axes[1].text(
        0.05, 0.90, f"Max: {max(out_degrees)}\nZeros: {out_degrees.count(0)}",
        transform=axes[1].transAxes, fontsize=9, bbox=dict(boxstyle="round", facecolor="white", alpha=0.8)
    )

    # Total degree
    non_zero_tot = [x for x in total_degrees if x > 0]
    axes[2].hist(non_zero_tot, bins=bins, color="#9467bd", edgecolor="black", alpha=0.8)
    axes[2].set_xscale("log")
    axes[2].set_yscale("log")
    axes[2].set_title("(c) Total Degree (Centrality)")
    axes[2].set_xlabel("Total Degree (log scale)")
    axes[2].grid(True, linestyle="--", alpha=0.5, which="both")
    axes[2].text(
        0.05, 0.90, f"Max: {max(total_degrees)}\nZeros: {total_degrees.count(0)}",
        transform=axes[2].transAxes, fontsize=9, bbox=dict(boxstyle="round", facecolor="white", alpha=0.8)
    )

    plt.suptitle("Figure 1: Empirical Degree Centrality Distributions in npm Runtime Dependency Graph (N=1,000)", y=1.02)
    plt.tight_layout()
    out_path = FIGURES_DIR / "fig1_graph_degree_distributions.png"
    plt.savefig(out_path, dpi=300, bbox_inches="tight")
    plt.close()
    return out_path


# -----------------------------------------------------------------------------
# Figure 2: Blast Radius vs Vulnerability Status
# -----------------------------------------------------------------------------
def plot_fig2_blast_radius_vs_vulnerability(packages: List[Dict[str, Any]]) -> Path:
    reach_no_vuln = []
    reach_vuln = []

    for p in packages:
        reach = int(p["downstream_dependents_count_runtime"])
        status = p.get("vulnerability_assessment_status", "").strip()
        if status == "MATCHED_VULNERABILITY":
            reach_vuln.append(reach)
        elif status == "NO_KNOWN_MATCH":
            reach_no_vuln.append(reach)

    n_vuln = len(reach_vuln)
    n_no = len(reach_no_vuln)

    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 5.5), gridspec_kw={"width_ratios": [1, 1.2]})

    # Boxplot
    bp = ax1.boxplot(
        [reach_no_vuln, reach_vuln],
        tick_labels=[f"NO_KNOWN_MATCH\n(N={n_no})", f"MATCHED_VULNERABILITY\n(N={n_vuln})"],
        patch_artist=True,
        showmeans=True,
        meanline=True,
        medianprops=dict(color="black", linewidth=1.5),
        meanprops=dict(color="red", linestyle="--", linewidth=1.5),
    )
    bp["boxes"][0].set_facecolor("#a1c9f4")
    bp["boxes"][1].set_facecolor("#ff9f9b")
    ax1.set_title("(a) Downstream Blast Radius Distribution")
    ax1.set_ylabel("Downstream Reachable Packages (Count)")
    ax1.grid(True, linestyle="--", alpha=0.5)

    med_0 = np.median(reach_no_vuln) if reach_no_vuln else 0.0
    mean_0 = np.mean(reach_no_vuln) if reach_no_vuln else 0.0
    med_1 = np.median(reach_vuln) if reach_vuln else 0.0
    mean_1 = np.mean(reach_vuln) if reach_vuln else 0.0
    ax1.text(
        0.05, 0.80,
        f"NO_KNOWN_MATCH (N={n_no}): Mean={mean_0:.1f}, Med={med_0:.0f}\n"
        f"MATCHED_VULNERABILITY (N={n_vuln}): Mean={mean_1:.1f}, Med={med_1:.0f}\n"
        f"Note: NO_KNOWN_MATCH does not imply absolute safety\n(OSV catalog absence only; 2 QUERY_FAILED excluded)",
        transform=ax1.transAxes, fontsize=8.5, bbox=dict(boxstyle="round", facecolor="white", alpha=0.8)
    )

    # Scatter / CDF / ECDF plot
    sorted_no = np.sort(reach_no_vuln)
    y_no = np.arange(1, len(sorted_no) + 1) / len(sorted_no)
    sorted_vuln = np.sort(reach_vuln)
    y_vuln = np.arange(1, len(sorted_vuln) + 1) / len(sorted_vuln)

    ax2.step(sorted_no, y_no, label=f"NO_KNOWN_MATCH (N={n_no})", color="#1f77b4", linewidth=2)
    ax2.step(sorted_vuln, y_vuln, label=f"MATCHED_VULNERABILITY (N={n_vuln})", color="#d62728", linewidth=2)
    ax2.set_title("(b) Cumulative Distribution Function (ECDF)")
    ax2.set_xlabel("Downstream Reach (Blast Radius)")
    ax2.set_ylabel("Cumulative Empirical Probability P(Reach <= X)")
    ax2.grid(True, linestyle="--", alpha=0.5)
    ax2.legend(loc="lower right")

    plt.suptitle("Figure 2: Observed Blast Radius Comparison Across Vulnerability Status Groups (N=1,000)", y=1.02)
    plt.tight_layout()
    out_path = FIGURES_DIR / "fig2_blast_radius_vs_vulnerability.png"
    plt.savefig(out_path, dpi=300, bbox_inches="tight")
    plt.close()
    return out_path


# -----------------------------------------------------------------------------
# Figure 3: Model Comparison Metrics (View A vs View B)
# -----------------------------------------------------------------------------
def plot_fig3_model_comparison(metrics: List[Dict[str, Any]]) -> Path:
    # Nine team models
    models = ["M1: LR", "M2: DT", "M3: GNB", "M4: SVM", "M5: RF", "M6: GBT", "M7: MLP", "M8: XGB", "M9: LGB"]
    
    # Organize data
    f1_a = []
    f1_b = []
    pr_auc = []
    roc_auc = []

    for m_id in range(1, 10):
        m_views = [m for m in metrics if int(m["model_id"]) == m_id]
        va = next(m for m in m_views if "View A" in m["evaluation_view"])
        vb = next(m for m in m_views if "View B" in m["evaluation_view"])
        f1_a.append(float(va["f1_score"]) if va["f1_score"] != "" else 0.0)
        f1_b.append(float(vb["f1_score"]) if vb["f1_score"] != "" else 0.0)
        pr_auc.append(float(va["pr_auc"]) if va["pr_auc"] != "" else 0.0)
        roc_auc.append(float(va["roc_auc"]) if va["roc_auc"] != "" else 0.0)

    x = np.arange(len(models))
    width = 0.20

    fig, ax = plt.subplots(figsize=(15, 6))

    rects1 = ax.bar(x - 1.5 * width, f1_a, width, label="F1-Score: Default (τ=0.50)", color="#aec7e8", edgecolor="black")
    rects2 = ax.bar(x - 0.5 * width, f1_b, width, label="F1-Score: Validation-Tuned (τ*)", color="#1f77b4", edgecolor="black")
    rects3 = ax.bar(x + 0.5 * width, pr_auc, width, label="PR-AUC (Ranking Invariant)", color="#ff7f0e", edgecolor="black")
    rects4 = ax.bar(x + 1.5 * width, roc_auc, width, label="ROC-AUC (Ranking Invariant)", color="#2ca02c", edgecolor="black")

    ax.set_ylabel("Metric Value")
    ax.set_title("Figure 3: Comparative Evaluation Across Models 1–9 (Test Set N=150, 30 Positives / 120 Negatives)")
    ax.set_xticks(x)
    ax.set_xticklabels(models, fontweight="bold")
    ax.legend(loc="upper left", framealpha=0.95)
    ax.grid(axis="y", linestyle="--", alpha=0.5)
    ax.set_ylim(0, 0.90)

    # Highlight top F1
    best_f1_idx = int(np.argmax(f1_b))
    ax.annotate(
        f"Top F1: {f1_b[best_f1_idx]:.4f}\n({models[best_f1_idx]})",
        xy=(x[best_f1_idx] - 0.5 * width, f1_b[best_f1_idx]),
        xytext=(x[best_f1_idx] - 0.5 * width - 0.3, f1_b[best_f1_idx] + 0.12),
        arrowprops=dict(facecolor="black", arrowstyle="->", lw=1.2),
        fontweight="bold",
        bbox=dict(boxstyle="round,pad=0.3", facecolor="#ffffcc", edgecolor="gray")
    )

    # Highlight top PR-AUC
    best_pr_idx = int(np.argmax(pr_auc))
    ax.annotate(
        f"Top PR-AUC: {pr_auc[best_pr_idx]:.4f}\n({models[best_pr_idx]})",
        xy=(x[best_pr_idx] + 0.5 * width, pr_auc[best_pr_idx]),
        xytext=(x[best_pr_idx] + 0.5 * width - 0.3, pr_auc[best_pr_idx] + 0.15),
        arrowprops=dict(facecolor="black", arrowstyle="->", lw=1.2),
        fontweight="bold",
        bbox=dict(boxstyle="round,pad=0.3", facecolor="#ffeedd", edgecolor="gray")
    )

    plt.tight_layout()
    out_path = FIGURES_DIR / "fig3_model_comparison_metrics.png"
    plt.savefig(out_path, dpi=300, bbox_inches="tight")
    plt.close()
    return out_path


# -----------------------------------------------------------------------------
# Figure 4: Precision-Recall & ROC Curves
# -----------------------------------------------------------------------------
def compute_pr_roc_curves(y_true: np.ndarray, y_score: np.ndarray):
    desc_score_indices = np.argsort(y_score, kind="mergesort")[::-1]
    y_true_sorted = y_true[desc_score_indices]
    y_score_sorted = y_score[desc_score_indices]

    distinct_value_indices = np.where(np.diff(y_score_sorted))[0]
    threshold_idxs = np.r_[distinct_value_indices, y_true_sorted.size - 1]

    tps = np.cumsum(y_true_sorted)[threshold_idxs]
    fps = 1 + threshold_idxs - tps
    total_pos = tps[-1]
    total_neg = fps[-1]

    # Recall / TPR
    recalls = tps / (total_pos if total_pos > 0 else 1.0)
    # Precision
    precisions = tps / (tps + fps)
    precisions = np.r_[1.0, precisions]
    recalls = np.r_[0.0, recalls]

    # FPR
    fprs = fps / (total_neg if total_neg > 0 else 1.0)
    tprs = tps / (total_pos if total_pos > 0 else 1.0)
    fprs = np.r_[0.0, fprs]
    tprs = np.r_[0.0, tprs]

    return precisions, recalls, fprs, tprs


def plot_fig4_pr_roc_curves(predictions: List[Dict[str, Any]], metrics: List[Dict[str, Any]]) -> Path:
    y_true = np.array([int(r["ground_truth"]) for r in predictions])

    model_configs = [
        ("M1: Logistic Regression", "m1_lr_prob", 1, "#1f77b4", "-"),
        ("M2: Decision Tree", "m2_dt_prob", 2, "#ff7f0e", "--"),
        ("M3: Naive Bayes", "m3_nb_prob", 3, "#2ca02c", "-."),
        ("M4: Linear SVM", "m4_svc_prob", 4, "#d62728", ":"),
        ("M5: Random Forest", "m5_rf_prob", 5, "#9467bd", "-"),
        ("M6: Gradient-Boosted Trees", "m6_gbt_prob", 6, "#8c564b", "-"),
        ("M7: Multilayer Perceptron", "m7_mlp_prob", 7, "#e377c2", "--"),
        ("M8: XGBoost", "m8_xgb_prob", 8, "#17becf", "-."),
        ("M9: LightGBM", "m9_lgb_prob", 9, "#bcbd22", ":"),
    ]

    fig, (ax_pr, ax_roc) = plt.subplots(1, 2, figsize=(15, 6))

    # Baseline prevalence line for PR curve
    prevalence = np.sum(y_true) / len(y_true)
    ax_pr.axhline(prevalence, color="gray", linestyle=":", label=f"No-Skill Baseline (π={prevalence:.2f})")

    # Baseline diagonal for ROC curve
    ax_roc.plot([0, 1], [0, 1], color="gray", linestyle=":", label="Random Guess (AUC=0.50)")

    for label, col_key, m_id, color, style in model_configs:
        if not predictions or col_key not in predictions[0]:
            continue
        y_scores = np.array([float(r[col_key]) for r in predictions])
        prec, rec, fpr, tpr = compute_pr_roc_curves(y_true, y_scores)

        # Retrieve tuned metrics for marking operating points
        vb = next((m for m in metrics if int(m["model_id"]) == m_id and "View B" in m["evaluation_view"]), None)
        if vb is None or vb.get("pr_auc") in ("", None):
            continue
        pr_auc = float(vb["pr_auc"])
        roc_auc = float(vb["roc_auc"])
        rec_op = float(vb["recall"])
        prec_op = float(vb["precision"])
        tau = float(vb["decision_threshold"])

        # Compute FPR at operating point
        tp = float(vb["tp"])
        fp = float(vb["fp"])
        tn = float(vb["tn"])
        fpr_op = fp / (fp + tn) if (fp + tn) > 0 else 0.0

        # PR Curve
        ax_pr.plot(rec, prec, color=color, linestyle=style, label=f"{label} (AUC={pr_auc:.3f})")
        ax_pr.scatter([rec_op], [prec_op], color=color, s=45, zorder=5)

        # ROC Curve
        ax_roc.plot(fpr, tpr, color=color, linestyle=style, label=f"{label} (AUC={roc_auc:.3f})")
        ax_roc.scatter([fpr_op], [rec_op], color=color, s=45, zorder=5)

    ax_pr.set_title("(a) Precision-Recall Curves (Operating Points Marked)")
    ax_pr.set_xlabel("Recall (Sensitivity)")
    ax_pr.set_ylabel("Precision (Positive Predictive Value)")
    ax_pr.set_xlim(0, 1.02)
    ax_pr.set_ylim(0, 1.02)
    ax_pr.grid(True, linestyle="--", alpha=0.5)
    ax_pr.legend(loc="upper right", fontsize=8)

    ax_roc.set_title("(b) Receiver Operating Characteristic (ROC) Curves")
    ax_roc.set_xlabel("False Positive Rate (1 - Specificity)")
    ax_roc.set_ylabel("True Positive Rate (Recall)")
    ax_roc.set_xlim(-0.02, 1.02)
    ax_roc.set_ylim(0, 1.02)
    ax_roc.grid(True, linestyle="--", alpha=0.5)
    ax_roc.legend(loc="lower right", fontsize=8)

    plt.suptitle("Figure 4: Discriminative Performance Curves Across Supervised Classifiers (N=150 Held-Out Test Set)", y=1.02)
    plt.tight_layout()
    out_path = FIGURES_DIR / "fig4_precision_recall_curves.png"
    plt.savefig(out_path, dpi=300, bbox_inches="tight")
    plt.close()
    return out_path


# -----------------------------------------------------------------------------
# Figure 5: Confusion Matrices (Default vs Tuned across all 9 Models)
# -----------------------------------------------------------------------------
def plot_fig5_confusion_matrices(metrics: List[Dict[str, Any]]) -> Path:
    # All nine models accounted for
    all_models = [
        (1, "M1: LR"),
        (2, "M2: DT"),
        (3, "M3: GNB"),
        (4, "M4: SVM"),
        (5, "M5: RF"),
        (6, "M6: GBT"),
        (7, "M7: MLP"),
        (8, "M8: XGB"),
        (9, "M9: LGB"),
    ]

    fig, axes = plt.subplots(2, 9, figsize=(23, 6.0))

    for col_idx, (m_id, m_name) in enumerate(all_models):
        va = next((m for m in metrics if int(m["model_id"]) == m_id and "View A" in m["evaluation_view"]), None)
        vb = next((m for m in metrics if int(m["model_id"]) == m_id and "View B" in m["evaluation_view"]), None)

        if not va or not vb or va.get("tp") in ("", None):
            continue

        # View A Matrix (Default 0.50)
        mat_a = np.array([[int(va["tn"]), int(va["fp"])], [int(va["fn"]), int(va["tp"])]])
        ax_a = axes[0, col_idx]
        im_a = ax_a.imshow(mat_a, cmap="Blues", vmin=0, vmax=120)
        ax_a.set_title(f"{m_name}\nDef (τ={float(va['decision_threshold']):.2f})", fontsize=9, fontweight="bold")
        ax_a.set_xticks([0, 1])
        ax_a.set_yticks([0, 1])
        if col_idx == 0:
            ax_a.set_xticklabels(["0", "1"], fontsize=8)
            ax_a.set_yticklabels(["0", "1"], fontsize=8)
        else:
            ax_a.set_xticklabels([])
            ax_a.set_yticklabels([])

        for i in range(2):
            for j in range(2):
                val = mat_a[i, j]
                color = "white" if val > 60 else "black"
                ax_a.text(j, i, f"{val}", ha="center", va="center", color=color, fontsize=8, fontweight="bold")

        # View B Matrix (Validation-Tuned tau*)
        mat_b = np.array([[int(vb["tn"]), int(vb["fp"])], [int(vb["fn"]), int(vb["tp"])]])
        ax_b = axes[1, col_idx]
        im_b = ax_b.imshow(mat_b, cmap="Greens", vmin=0, vmax=120)
        ax_b.set_title(f"Tun (τ*={float(vb['decision_threshold']):.2f})\nR={float(vb['recall']):.2f}, F1={float(vb['f1_score']):.2f}", fontsize=8.5, fontweight="bold")
        ax_b.set_xticks([0, 1])
        ax_b.set_yticks([0, 1])
        if col_idx == 0:
            ax_b.set_xticklabels(["0", "1"], fontsize=8)
            ax_b.set_yticklabels(["0", "1"], fontsize=8)
        else:
            ax_b.set_xticklabels([])
            ax_b.set_yticklabels([])

        for i in range(2):
            for j in range(2):
                val = mat_b[i, j]
                color = "white" if val > 60 else "black"
                ax_b.text(j, i, f"{val}", ha="center", va="center", color=color, fontsize=8, fontweight="bold")

    axes[0, 0].set_ylabel("Default Operating Point (τ=0.50)\nHigh Majority Rejection", fontsize=10, fontweight="bold")
    axes[1, 0].set_ylabel("Validation-Tuned Operating Point (τ*)\nBalanced Positive Detection", fontsize=10, fontweight="bold")

    plt.suptitle("Figure 5: Confusion Matrices Grid Across All Nine Models: Default Threshold (Top) vs. Validation-Tuned Threshold (Bottom)", y=1.02)
    plt.tight_layout()
    out_path = FIGURES_DIR / "fig5_confusion_matrices.png"
    plt.savefig(out_path, dpi=300, bbox_inches="tight")
    plt.close()
    return out_path


# -----------------------------------------------------------------------------
# Figure 6: Scalability and Runtime Benchmarks
# -----------------------------------------------------------------------------
def plot_fig6_scalability_runtime(metrics: List[Dict[str, Any]]) -> Path:
    fig, (ax1, ax2, ax3) = plt.subplots(1, 3, figsize=(17, 5))

    # Subplot 1: Shuffle Partition Scaling
    partitions = [1, 2, 4, 8]
    times = [11.258, 3.872, 3.084, 2.886]

    ax1.plot(partitions, times, marker="o", linewidth=2, color="#1f77b4", markersize=7)
    ax1.set_title("(a) Spark Shuffle Partition Scaling")
    ax1.set_xlabel("Shuffle Partitions (spark.sql.shuffle.partitions)")
    ax1.set_ylabel("Ingestion & Validation Latency (s)")
    ax1.set_xticks(partitions)
    ax1.grid(True, linestyle="--", alpha=0.5)
    for p, t in zip(partitions, times):
        ax1.annotate(f"{t:.2f}s", xy=(p, t), xytext=(p + 0.1, t + 0.3), fontsize=9)
    ax1.text(0.1, 0.85, "Local Core Saturation:\nOptimal at 2–4 partitions\non 2-core runtime",
             transform=ax1.transAxes, fontsize=9, bbox=dict(boxstyle="round", facecolor="white", alpha=0.8))

    # Subplot 2: Pipeline Stage Latency Breakdown
    stages = ["Data Ingestion\n& Schema Audit", "Graph Engine\n(PR, BFS, In-Deg)", "ML Preprocessing\n& Leakage Split", "ML Model\nTraining Suite"]
    stage_times = [9.50, 25.058, 6.992, 36.84]
    colors = ["#7293CB", "#E1974C", "#84BA5B", "#D35E60"]

    bars = ax2.bar(stages, stage_times, color=colors, edgecolor="black")
    ax2.set_title("(b) End-to-End Pipeline Stage Latencies")
    ax2.set_ylabel("Execution Time (seconds)")
    ax2.grid(axis="y", linestyle="--", alpha=0.5)
    for bar in bars:
        h = bar.get_height()
        ax2.annotate(f"{h:.1f}s\n({h/sum(stage_times)*100:.1f}%)", xy=(bar.get_x() + bar.get_width() / 2, h),
                     xytext=(0, 3), textcoords="offset points", ha="center", va="bottom", fontsize=8.5, fontweight="bold")

    # Subplot 3: Model Training Latency Breakdown (Dynamic across all 9 models)
    all_names = ["M1: LR", "M2: DT", "M3: GNB", "M4: SVM", "M5: RF", "M6: GBT", "M7: MLP", "M8: XGB", "M9: LGB"]
    models = []
    train_times = []
    for m_id, name in enumerate(all_names, 1):
        vb = next((m for m in metrics if int(m["model_id"]) == m_id and "View B" in m["evaluation_view"]), None)
        if vb and vb.get("training_time_seconds") not in ("", None):
            models.append(name)
            train_times.append(float(vb["training_time_seconds"]))

    bars3 = ax3.barh(models, train_times, color="#396AB1", edgecolor="black")
    ax3.set_title(f"(c) Model Training Latencies (N=700, {len(models)} Models)")
    ax3.set_xlabel("Training Time (seconds)")
    ax3.grid(axis="x", linestyle="--", alpha=0.5)
    for bar in bars3:
        w = bar.get_width()
        ax3.annotate(f"{w:.2f}s", xy=(w, bar.get_y() + bar.get_height() / 2),
                     xytext=(5, 0), textcoords="offset points", ha="left", va="center", fontsize=8.5)
    ax3.set_xlim(0, max(train_times + [15]) * 1.15)

    plt.suptitle("Figure 6: PySpark Big Data Execution Profiling, Partition Scaling, and Algorithmic Latency Benchmarks", y=1.02)
    plt.tight_layout()
    out_path = FIGURES_DIR / "fig6_scalability_runtime.png"
    plt.savefig(out_path, dpi=300, bbox_inches="tight")
    plt.close()
    return out_path


def main():
    print("[1/6] Loading source data artifacts...")
    packages = load_package_metrics()
    metrics = load_model_metrics()
    predictions = load_model_predictions()
    print(f"      Loaded {len(packages)} packages, {len(metrics)} model metric rows, {len(predictions)} prediction rows.")

    print("[2/6] Rendering Figure 1: Graph Degree Distributions...")
    f1 = plot_fig1_degree_distributions(packages)
    print(f"      Saved -> {f1}")

    print("[3/6] Rendering Figure 2: Blast Radius vs Vulnerability Status...")
    f2 = plot_fig2_blast_radius_vs_vulnerability(packages)
    print(f"      Saved -> {f2}")

    print("[4/6] Rendering Figure 3: Comparative Model Metrics (View A vs View B)...")
    f3 = plot_fig3_model_comparison(metrics)
    print(f"      Saved -> {f3}")

    print("[5/6] Rendering Figure 4: Precision-Recall & ROC Curves...")
    f4 = plot_fig4_pr_roc_curves(predictions, metrics)
    print(f"      Saved -> {f4}")

    print("[6/6] Rendering Figure 5: Confusion Matrices Grid...")
    f5 = plot_fig5_confusion_matrices(metrics)
    print(f"      Saved -> {f5}")

    print("[7/6] Rendering Figure 6: Scalability and Runtime Benchmarks...")
    f6 = plot_fig6_scalability_runtime(metrics)
    print(f"      Saved -> {f6}")

    print(f"\n[SUCCESS] All 6 publication-quality figures generated in -> {FIGURES_DIR}")


if __name__ == "__main__":
    main()
