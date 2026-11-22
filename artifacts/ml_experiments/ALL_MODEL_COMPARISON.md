# SentinelGraph LA2 — Comprehensive Nine-Model Comparative Analysis

**Course:** Big Data Analytics (Laboratory Assignment 2 )  
**Execution Timestamp:** 2026-10-19T11:52:16.368867+00:00  
**Dataset Splits:** Train: 700 | Validation: 150 | Test: 150 (Exact Stratified Partitioning, Seed=42)  
**Target Proxy:** `downstream_dependents_count_runtime >= 8` (196 positives / 804 negatives = 19.60% exposure prior)  

---

## 1. Team Model Allocation & Algorithmic Families

| Model ID | Team 21 Member | Model Name | Algorithmic Family | Implementation Engine | Execution Status |
|:---:|:---:|:---|:---|:---|:---:|
| **Model 1** | Member 1 | Logistic Regression | Linear Baseline | `pyspark.ml` | `SUCCESS_VERIFIED` |
| **Model 2** | Member 1 | Decision Tree Classifier | Tree Baseline | `pyspark.ml` | `SUCCESS_VERIFIED` |
| **Model 3** | Member 1 | Gaussian Naive Bayes | Probabilistic Baseline | `pyspark.ml` | `SUCCESS_VERIFIED` |
| **Model 4** | Member 2 | Linear Support Vector Machine | Margin Classifier | `pyspark.ml` | `SUCCESS_VERIFIED` |
| **Model 5** | Member 2 | Random Forest Classifier | Tree Bagging Ensemble | `pyspark.ml` | `SUCCESS_VERIFIED` |
| **Model 6** | Member 2 | Gradient-Boosted Trees | Sequential Boosting Ensemble | `pyspark.ml` | `SUCCESS_VERIFIED` |
| **Model 7** | Rishhav T | Multilayer Perceptron (MLP) | Deep Neural Network | `pyspark.ml` | `SUCCESS_VERIFIED` |
| **Model 8** | Rishhav T | XGBoost Classifier | Extreme Gradient Boosting | `xgboost` | `SUCCESS_VERIFIED` |
| **Model 9** | Rishhav T | LightGBM Classifier | Light Gradient Boosting | `lightgbm` | `SUCCESS_VERIFIED` |

---

## 2. View A: Default Decision Threshold Evaluation (0.50)

> Evaluates raw class probabilities against standard 0.50 threshold. Highlights severe vulnerability to class imbalance.

| Model ID | Model Name | Threshold | Accuracy | Precision | Recall | F1-Score | PR-AUC | ROC-AUC | TP | FP | TN | FN |
|:---:|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **M1** | Logistic Regression | 0.50 | 0.8000 | 0.0000 | 0.0000 | 0.0000 | 0.2905 | 0.6061 | 0 | 0 | 120 | 30 |
| **M2** | Decision Tree Classifier | 0.50 | 0.7867 | 0.3333 | 0.0667 | 0.1111 | 0.2723 | 0.5854 | 2 | 4 | 116 | 28 |
| **M3** | Gaussian Naive Bayes | 0.50 | 0.3800 | 0.2308 | 0.9000 | 0.3673 | 0.3684 | 0.7272 | 27 | 90 | 30 | 3 |
| **M4** | Linear Support Vector Machine | 0.50 | 0.8000 | 0.0000 | 0.0000 | 0.0000 | 0.2346 | 0.6181 | 0 | 0 | 120 | 30 |
| **M5** | Random Forest Classifier | 0.50 | 0.8000 | 0.0000 | 0.0000 | 0.0000 | 0.3339 | 0.6797 | 0 | 0 | 120 | 30 |
| **M6** | Gradient-Boosted Trees | 0.50 | 0.7933 | 0.4615 | 0.2000 | 0.2791 | 0.3410 | 0.7019 | 6 | 7 | 113 | 24 |
| **M7** | Multilayer Perceptron (MLP) | 0.50 | 0.7667 | 0.3684 | 0.2333 | 0.2857 | 0.3931 | 0.7133 | 7 | 12 | 108 | 23 |
| **M8** | XGBoost Classifier | 0.50 | 0.8000 | 0.5000 | 0.2000 | 0.2857 | 0.3551 | 0.6992 | 6 | 6 | 114 | 24 |
| **M9** | LightGBM Classifier | 0.50 | 0.7933 | 0.4444 | 0.1333 | 0.2051 | 0.3413 | 0.7033 | 4 | 5 | 115 | 26 |

---

## 3. View B: Validation-Tuned Operating Threshold Evaluation (Tuned on Val, Frozen on Test)

> Operates at threshold tau* swept on validation partition to maximize F1, strictly preventing test-set data leakage.

| Model ID | Model Name | Threshold (tau*) | Accuracy | Precision | Recall | F1-Score | PR-AUC | ROC-AUC | TP | FP | TN | FN | Fit Time |
|:---:|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **M1** | Logistic Regression | **0.19** | 0.4067 | 0.2190 | **0.7667** | **0.3407** | 0.2905 | **0.6061** | 23 | 82 | 38 | 7 | 5.53s |
| **M2** | Decision Tree Classifier | **0.13** | 0.5933 | 0.2754 | **0.6333** | **0.3838** | 0.2723 | **0.5854** | 19 | 50 | 70 | 11 | 2.01s |
| **M3** | Gaussian Naive Bayes | **0.93** | 0.4933 | 0.2604 | **0.8333** | **0.3968** | 0.3684 | **0.7272** | 25 | 71 | 49 | 5 | 0.71s |
| **M4** | Linear Support Vector Machine | **0.25** | 0.2267 | 0.2014 | **0.9667** | **0.3333** | 0.2346 | **0.6181** | 29 | 115 | 5 | 1 | 13.44s |
| **M5** | Random Forest Classifier | **0.21** | 0.6067 | 0.2899 | **0.6667** | **0.4040** | 0.3339 | **0.6797** | 20 | 49 | 71 | 10 | 2.87s |
| **M6** | Gradient-Boosted Trees | **0.21** | 0.7067 | 0.3750 | **0.7000** | **0.4884** | 0.3410 | **0.7019** | 21 | 35 | 85 | 9 | 27.12s |
| **M7** | Multilayer Perceptron (MLP) | **0.37** | 0.7467 | 0.3947 | **0.5000** | **0.4412** | 0.3931 | **0.7133** | 15 | 23 | 97 | 15 | 10.24s |
| **M8** | XGBoost Classifier | **0.25** | 0.6933 | 0.3400 | **0.5667** | **0.4250** | 0.3551 | **0.6992** | 17 | 33 | 87 | 13 | 0.16s |
| **M9** | LightGBM Classifier | **0.19** | 0.6267 | 0.2969 | **0.6333** | **0.4043** | 0.3413 | **0.7033** | 19 | 45 | 75 | 11 | 0.31s |

---

## 4. Key Comparative Insights & Findings

1. **Ranking Metric Stability:** Continuous ranking metrics (**ROC-AUC** and **PR-AUC**) remain strictly invariant across View A and View B for each model, verifying that moving decision thresholds alters the operating classification point without distorting intrinsic ranking discrimination.
2. **Impact of Ensemble & Margin Modeling:** Random Forest (Model 5), Gradient-Boosted Trees (Model 6), XGBoost (Model 8), and LightGBM (Model 9) provide superior non-linear feature interaction capture relative to linear baselines, achieving robust separation with controlled tree depths.
3. **Operational Security Utility (Recall Trade-off):** In supply chain security operations, false negatives (missed high-blast-radius packages) carry severe cascading risks, whereas false positives simply require triage review. Validation tuning successfully recovers substantial recall across models (ranging from 50.00% to 96.67%) without test leakage.
4. **Gaussian Naive Bayes Performance:** Gaussian Naive Bayes achieves strong discriminative capability on continuous software metadata distributions without suffering from count discretization collapse.
5. **Environment Compatibility:** All 9 models execute locally using the established Python / PySpark runtime and are fully replicable in Google Colab (`notebooks/SentinelGraph_LA2.ipynb`).
