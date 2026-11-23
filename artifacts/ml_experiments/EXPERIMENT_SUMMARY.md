# SentinelGraph LA2 — Member 1 Supervised Learning Experiment Summary

**Course:** Big Data Analytics (LA2 — 15 Marks)  
**Execution Timestamp:** 2026-10-19T04:51:38Z  
**Target Task:** High Systemic-Exposure Binary Classification  
**Target Definition:** `downstream_dependents_count_runtime >= 8` (196 positives / 804 negatives = 19.60% exposure prior)  
**Dataset Splits:** Train: 700 | Validation: 150 | Test: 150 (Exact Stratified 70/15/15)  

---

## 1. Member 1 Model Allocation & Overview

| Model ID | Model Name | Algorithm Family | Key Hyperparameters | Fit Time (s) |
|---|---|---|---|:---:|
| **Model 1** | Model 1: Logistic Regression | LogisticRegression | `regParam=0.05`, `elasticNetParam=0.0`, `maxIter=100`, `threshold=0.5`, `standardization=False` | 5.68s |
| **Model 2** | Model 2: Decision Tree | DecisionTreeClassifier | `maxDepth=5`, `minInstancesPerNode=10`, `impurity=gini`, `seed=42` | 2.13s |
| **Model 3** | Model 3: Naive Bayes (Gaussian) | NaiveBayes | `nb_modelType=gaussian`, `smoothing=1.0` | 0.79s |

## 2. Dual-View Test Set Evaluation Benchmark

### View A: Default Decision Threshold (0.50)

| Model Name | Threshold | Accuracy | Precision | Recall | F1-Score | PR-AUC | ROC-AUC | TP | FP | TN | FN |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **Model 1: Logistic Regression** | 0.50 | 0.8000 | 0.0000 | 0.0000 | 0.0000 | 0.2905 | 0.6061 | 0 | 0 | 120 | 30 |
| **Model 2: Decision Tree** | 0.50 | 0.7867 | 0.3333 | 0.0667 | 0.1111 | 0.2723 | 0.5854 | 2 | 4 | 116 | 28 |
| **Model 3: Naive Bayes (Gaussian)** | 0.50 | 0.3800 | 0.2308 | 0.9000 | 0.3673 | 0.3684 | 0.7272 | 27 | 90 | 30 | 3 |

### View B: Validation-Selected Operating Threshold (Tuned on Validation, Frozen on Test)

| Model Name | Threshold (tau*) | Accuracy | Precision | Recall | F1-Score | PR-AUC | ROC-AUC | TP | FP | TN | FN |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **Model 1: Logistic Regression** | 0.19 | 0.4067 | 0.2190 | 0.7667 | 0.3407 | 0.2905 | 0.6061 | 23 | 82 | 38 | 7 |
| **Model 2: Decision Tree** | 0.13 | 0.5933 | 0.2754 | 0.6333 | 0.3838 | 0.2723 | 0.5854 | 19 | 50 | 70 | 11 |
| **Model 3: Naive Bayes (Gaussian)** | 0.93 | 0.4933 | 0.2604 | 0.8333 | 0.3968 | 0.3684 | 0.7272 | 25 | 71 | 49 | 5 |

## 3. Analysis: Threshold Invariance vs. Operating Utility

1. **Ranking Invariance:** Notice that **PR-AUC** and **ROC-AUC** are identical across View A and View B for every model (LR: 0.2905 / 0.6061; DT: 0.2723 / 0.5854; GNB: 0.3684 / 0.7272). PR-AUC and ROC-AUC evaluate ranking quality across *all* cutoffs, and are therefore strictly invariant to the chosen decision threshold.
2. **Why View A Fails:** Under class imbalance (positive prior = 19.6%), logistic regression predicts probabilities calibrated to the prior. Because few instances exceed 0.50, default thresholding produces 0 positive predictions (Recall=0, F1=0). Accuracy appears high (80.0%) solely by predicting the majority class.
3. **Operational Relevance (View B):** For security analysts, a missed high-blast-radius package is far more costly than an alert requiring inspection. Sweeping the threshold on validation data to maximize F1 chooses an operating point (tau*=0.19 for LR, 0.13 for DT, 0.93 for GNB) that captures **63.3% to 83.3% of high systemic-exposure packages** (19 to 25 of 30 positive packages with `downstream_dependents_count_runtime >= 8` on held-out test data: DT 63.3%, LR 76.7%, GNB 83.3%) while maintaining defensive discipline against data leakage. Note that this task predicts graph-derived topological exposure from manifest metadata, not OSV/CVE vulnerability severity.

## 4. Reassessment of Model 3: Gaussian vs. Multinomial Naive Bayes

- **Gaussian Naive Bayes (`modelType='gaussian'`):** Naturally models continuous metadata distributions (e.g. dev-to-direct ratio, name length, version number). It achieved the highest ROC-AUC (0.7272) and highest PR-AUC (0.3684) in the suite.
- **Multinomial Naive Bayes (`modelType='multinomial'`):** Assumes discrete integer count events. Treating scaled continuous ratios in [0, 1] as multinomial pseudo-counts yields lower discrimination (ROC-AUC 0.6758, PR-AUC 0.2985) and collapses to zero positive predictions at default threshold 0.50.

## 5. Target Definition & Leakage Prevention Audit

- **Target Policy:** `downstream_dependents_count_runtime >= 8` (196 packages). This threshold was chosen intentionally: the alternative (an arbitrary rank cutoff at 200) would require randomly splitting packages tied at 7 dependents. A threshold of >= 8 provides a physically meaningful semantic boundary.
- **Feature Contract:** 11 permitted manifest-only predictors. 0 topological or vulnerability leakage variables.
- **Preprocessing:** `MaxAbsScaler` fit strictly on the 700 training packages; validation and test splits were transformed using the frozen training parameters.

## 6. Artifact Directory Inventory

- `member1_model_metrics.csv` (Metrics for validation and test across default and tuned thresholds)
- `member1_model_predictions.csv` (Probabilities and binary predictions for both views for all 150 test packages)
- `experiment_summary.json` (Complete machine-readable results)
- `EXPERIMENT_SUMMARY.md` (This analytical report)
