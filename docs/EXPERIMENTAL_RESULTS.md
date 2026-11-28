# SentinelGraph — Empirical Experimental Results

## 1. Overview and Evaluation Protocol

This document reports the verified empirical findings from SentinelGraph's Unified Dual ML Research Suite. All metrics recorded herein originate directly from the serialized artifacts:
- `artifacts/ml_models/exposure_experiments_metrics.json`
- `artifacts/ml_models/risk_experiments_metrics.json`
- `artifacts/ml_models/exposure_model_metadata.json`
- `artifacts/ml_models/risk_model_metadata.json`
- `artifacts/ml_models/exposure_models_bundle.joblib`
- `artifacts/ml_models/risk_models_bundle.joblib`

### Scientific Reporting Protocol
To maintain total transparency and avoid selective reporting:
1. **Validation Metrics (Model Selection):** Models and classification decision thresholds ($\tau^*$) were chosen **strictly based on validation split performance** ($N_{\text{val}} = 150$).
2. **Untouched Test Metrics (Unbiased Generalization):** Test metrics reflect a **single-pass evaluation on the frozen test partition** ($N_{\text{test}} = 150$) using the locked model and validation-selected classification threshold $\tau^*$.
3. **Exploratory Candidate Comparisons:** We report both **View A** (arbitrary default threshold $\tau = 0.50$) and **View B** (validation-selected optimal classification threshold $\tau^*$).

---

## 2. Task 1: Systemic Exposure Prediction Results (E1–E5)

Task 1 evaluates whether a package has high systemic dependency-network exposure ($\text{downstream\_dependents\_count\_runtime} \ge 8$).

### 2.1. Validation-Selected Winning Models Across E1–E5

The table below contrasts the validation performance (which determined selection) with the single-pass untouched test performance on the frozen test partition:

| Exp | Features | Selected Model Architecture | Validation-Selected $\tau^*$ | Validation $F_1$ | Validation PR-AUC | Validation ROC-AUC | Test $F_1$ | Test Precision | Test Recall | Test PR-AUC | Test ROC-AUC |
| :---: | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **E1** | 11 | Gradient Boosting | 0.29 | 0.4127 | 0.2891 | 0.6037 | **0.4545** | 0.4167 | 0.5000 | 0.3311 | 0.7149 |
| **E2** | 21 | CatBoost + Extra Trees (Hybrid) | 0.38 | 0.4878 | 0.4815 | 0.6760 | **0.4348** | 0.6250 | 0.3333 | 0.5672 | 0.7992 |
| **E3** | 11 | Extra Trees | 0.32 | 0.8889 | 0.9360 | 0.9852 | **0.7857** | 0.8462 | 0.7333 | 0.8796 | 0.9625 |
| **E4** | 32 | Extra Trees | 0.27 | 0.9032 | 0.9501 | 0.9872 | **0.8065** | 0.7812 | 0.8333 | 0.9012 | 0.9706 |
| **E5** | 40 | **Extra Trees (Overall Best)** | 0.33 | **0.9180** | **0.9522** | **0.9883** | **0.7778** | 0.8750 | 0.7000 | 0.8962 | 0.9683 |

> [!NOTE]
> **Model Selection Rationale:** Extra Trees on E5 was selected as the overall best model strictly because it achieved the highest validation $F_1$ score ($0.9180$), validation PR-AUC ($0.9522$), and validation ROC-AUC ($0.9883$) at validation-selected threshold $\tau^* = 0.33$. On the frozen test split evaluated once, it achieved $F_1 = 0.7778$ (Precision $0.8750$, Recall $0.7000$). Note that E4 Extra Trees achieved a slightly higher test $F_1$ ($0.8065$), but E5 was chosen because the selection protocol strictly forbade using test performance to select the winner.

### 2.2. Comprehensive Candidate Benchmark: View A ($\tau=0.50$) vs. View B (Validation-Selected $\tau^*$)

The table below documents all six candidate models across all five exposure experiments on the 150-instance test set:

| Exp | Model | View | Threshold ($\tau$) | Accuracy | Precision | Recall | $F_1$ Score | ROC-AUC | PR-AUC | TP | FP | TN | FN |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **E1** | CatBoost | View A | 0.50 | 0.7867 | 0.0000 | 0.0000 | 0.0000 | 0.6663 | 0.2895 | 0 | 2 | 118 | 30 |
| E1 | CatBoost | View B | 0.27 | 0.7067 | 0.3478 | 0.5333 | 0.4211 | 0.6663 | 0.2895 | 16 | 30 | 90 | 14 |
| E1 | Extra Trees | View A | 0.50 | 0.8000 | 0.0000 | 0.0000 | 0.0000 | 0.6418 | 0.2880 | 0 | 0 | 120 | 30 |
| E1 | Extra Trees | View B | 0.22 | 0.6333 | 0.3288 | 0.8000 | 0.4660 | 0.6418 | 0.2880 | 24 | 49 | 71 | 6 |
| E1 | HistGradientBoosting | View A | 0.50 | 0.7867 | 0.0000 | 0.0000 | 0.0000 | 0.6779 | 0.3056 | 0 | 2 | 118 | 30 |
| E1 | HistGradientBoosting | View B | 0.29 | 0.7000 | 0.3333 | 0.5000 | 0.4000 | 0.6779 | 0.3056 | 15 | 30 | 90 | 15 |
| E1 | **Gradient Boosting** (Winner) | View A | 0.50 | 0.7933 | 0.0000 | 0.0000 | 0.0000 | 0.7149 | 0.3311 | 0 | 1 | 119 | 30 |
| E1 | **Gradient Boosting** (Winner) | View B | 0.29 | 0.7600 | 0.4167 | 0.5000 | **0.4545** | 0.7149 | 0.3311 | 15 | 21 | 99 | 15 |
| E1 | CB + ET Hybrid | View A | 0.50 | 0.8000 | 0.0000 | 0.0000 | 0.0000 | 0.6754 | 0.3007 | 0 | 0 | 120 | 30 |
| E1 | CB + ET Hybrid | View B | 0.25 | 0.7000 | 0.3529 | 0.6000 | 0.4444 | 0.6754 | 0.3007 | 18 | 33 | 87 | 12 |
| E1 | HGB + Ada Hybrid | View A | 0.50 | 0.8000 | 0.0000 | 0.0000 | 0.0000 | 0.6771 | 0.3054 | 0 | 0 | 120 | 30 |
| E1 | HGB + Ada Hybrid | View B | 0.21 | 0.7000 | 0.3333 | 0.5000 | 0.4000 | 0.6771 | 0.3054 | 15 | 30 | 90 | 15 |
| **E2** | CatBoost | View A | 0.50 | 0.8200 | 0.7143 | 0.1667 | 0.2703 | 0.7906 | 0.5530 | 5 | 2 | 118 | 25 |
| E2 | CatBoost | View B | 0.41 | 0.8333 | 0.6316 | 0.4000 | 0.4898 | 0.7906 | 0.5530 | 12 | 7 | 113 | 18 |
| E2 | Extra Trees | View A | 0.50 | 0.8133 | 1.0000 | 0.0667 | 0.1250 | 0.7797 | 0.4693 | 2 | 0 | 120 | 28 |
| E2 | Extra Trees | View B | 0.30 | 0.8133 | 0.5385 | 0.4667 | 0.5000 | 0.7797 | 0.4693 | 14 | 12 | 108 | 16 |
| E2 | HistGradientBoosting | View A | 0.50 | 0.8000 | 0.5000 | 0.2000 | 0.2857 | 0.7767 | 0.4259 | 6 | 6 | 114 | 24 |
| E2 | HistGradientBoosting | View B | 0.29 | 0.7533 | 0.4255 | 0.6667 | 0.5195 | 0.7767 | 0.4259 | 20 | 27 | 93 | 10 |
| E2 | Gradient Boosting | View A | 0.50 | 0.8133 | 0.6250 | 0.1667 | 0.2632 | 0.8062 | 0.5237 | 5 | 3 | 117 | 25 |
| E2 | Gradient Boosting | View B | 0.33 | 0.8267 | 0.5714 | 0.5333 | 0.5517 | 0.8062 | 0.5237 | 16 | 12 | 108 | 14 |
| E2 | **CB + ET Hybrid** (Winner) | View A | 0.50 | 0.8133 | 1.0000 | 0.0667 | 0.1250 | 0.7992 | 0.5672 | 2 | 0 | 120 | 28 |
| E2 | **CB + ET Hybrid** (Winner) | View B | 0.38 | 0.8267 | 0.6250 | 0.3333 | **0.4348** | 0.7992 | 0.5672 | 10 | 6 | 114 | 20 |
| E2 | HGB + Ada Hybrid | View A | 0.50 | 0.8000 | 0.0000 | 0.0000 | 0.0000 | 0.7783 | 0.4256 | 0 | 0 | 120 | 30 |
| E2 | HGB + Ada Hybrid | View B | 0.21 | 0.7533 | 0.4255 | 0.6667 | 0.5195 | 0.7783 | 0.4256 | 20 | 27 | 93 | 10 |
| **E3** | CatBoost | View A | 0.50 | 0.9200 | 0.9091 | 0.6667 | 0.7692 | 0.9703 | 0.8856 | 20 | 2 | 118 | 10 |
| E3 | CatBoost | View B | 0.39 | 0.9267 | 0.8800 | 0.7333 | 0.8000 | 0.9703 | 0.8856 | 22 | 3 | 117 | 8 |
| E3 | **Extra Trees** (Winner) | View A | 0.50 | 0.8867 | 0.8824 | 0.5000 | 0.6383 | 0.9625 | 0.8796 | 15 | 2 | 118 | 15 |
| E3 | **Extra Trees** (Winner) | View B | 0.32 | 0.9200 | 0.8462 | 0.7333 | **0.7857** | 0.9625 | 0.8796 | 22 | 4 | 116 | 8 |
| E3 | HistGradientBoosting | View A | 0.50 | 0.9133 | 0.9048 | 0.6333 | 0.7451 | 0.9708 | 0.8985 | 19 | 2 | 118 | 11 |
| E3 | HistGradientBoosting | View B | 0.37 | 0.9267 | 0.8519 | 0.7667 | 0.8070 | 0.9708 | 0.8985 | 23 | 4 | 116 | 7 |
| E3 | Gradient Boosting | View A | 0.50 | 0.9133 | 0.9048 | 0.6333 | 0.7451 | 0.9700 | 0.8984 | 19 | 2 | 118 | 11 |
| E3 | Gradient Boosting | View B | 0.33 | 0.9400 | 0.8621 | 0.8333 | 0.8475 | 0.9700 | 0.8984 | 25 | 4 | 116 | 5 |
| E3 | CB + ET Hybrid | View A | 0.50 | 0.9133 | 0.9048 | 0.6333 | 0.7451 | 0.9689 | 0.8919 | 19 | 2 | 118 | 11 |
| E3 | CB + ET Hybrid | View B | 0.27 | 0.9200 | 0.7647 | 0.8667 | 0.8125 | 0.9689 | 0.8919 | 26 | 8 | 112 | 4 |
| E3 | HGB + Ada Hybrid | View A | 0.50 | 0.9200 | 0.9091 | 0.6667 | 0.7692 | 0.9714 | 0.8961 | 20 | 2 | 118 | 10 |
| E3 | HGB + Ada Hybrid | View B | 0.23 | 0.8933 | 0.6750 | 0.9000 | 0.7714 | 0.9714 | 0.8961 | 27 | 13 | 107 | 3 |
| **E4** | CatBoost | View A | 0.50 | 0.9200 | 0.9091 | 0.6667 | 0.7692 | 0.9697 | 0.8979 | 20 | 2 | 118 | 10 |
| E4 | CatBoost | View B | 0.44 | 0.9267 | 0.8800 | 0.7333 | 0.8000 | 0.9697 | 0.8979 | 22 | 3 | 117 | 8 |
| E4 | **Extra Trees** (Winner) | View A | 0.50 | 0.9067 | 0.8636 | 0.6333 | 0.7600 | 0.9706 | 0.9012 | 19 | 3 | 117 | 11 |
| E4 | **Extra Trees** (Winner) | View B | 0.27 | 0.9200 | 0.7812 | 0.8333 | **0.8065** | 0.9706 | 0.9012 | 25 | 7 | 113 | 5 |
| E4 | HistGradientBoosting | View A | 0.50 | 0.9200 | 0.9091 | 0.6667 | 0.7692 | 0.9714 | 0.9079 | 20 | 2 | 118 | 10 |
| E4 | HistGradientBoosting | View B | 0.38 | 0.9400 | 0.8889 | 0.8000 | 0.8421 | 0.9714 | 0.9079 | 24 | 3 | 117 | 6 |
| E4 | Gradient Boosting | View A | 0.50 | 0.9267 | 0.8800 | 0.7333 | 0.8000 | 0.9722 | 0.9023 | 22 | 3 | 117 | 8 |
| E4 | Gradient Boosting | View B | 0.35 | 0.9333 | 0.8571 | 0.8000 | 0.8276 | 0.9722 | 0.9023 | 24 | 4 | 116 | 6 |
| E4 | CB + ET Hybrid | View A | 0.50 | 0.9200 | 0.9091 | 0.6667 | 0.7692 | 0.9708 | 0.9009 | 20 | 2 | 118 | 10 |
| E4 | CB + ET Hybrid | View B | 0.26 | 0.9133 | 0.7429 | 0.8667 | 0.8000 | 0.9708 | 0.9009 | 26 | 9 | 111 | 4 |
| E4 | HGB + Ada Hybrid | View A | 0.50 | 0.9267 | 0.9130 | 0.7000 | 0.7925 | 0.9728 | 0.9103 | 21 | 2 | 118 | 9 |
| E4 | HGB + Ada Hybrid | View B | 0.24 | 0.9067 | 0.7105 | 0.9000 | 0.7941 | 0.9728 | 0.9103 | 27 | 11 | 109 | 3 |
| **E5** | CatBoost | View A | 0.50 | 0.9200 | 0.9091 | 0.6667 | 0.7692 | 0.9706 | 0.8931 | 20 | 2 | 118 | 10 |
| E5 | CatBoost | View B | 0.44 | 0.9267 | 0.8800 | 0.7333 | 0.8000 | 0.9706 | 0.8931 | 22 | 3 | 117 | 8 |
| E5 | **Extra Trees** (Global Best) | View A | 0.50 | 0.8933 | 0.9375 | 0.5000 | 0.6522 | 0.9683 | 0.8962 | 15 | 1 | 119 | 15 |
| E5 | **Extra Trees** (Global Best) | View B | 0.33 | 0.9200 | 0.8750 | 0.7000 | **0.7778** | 0.9683 | 0.8962 | 21 | 3 | 117 | 9 |
| E5 | HistGradientBoosting | View A | 0.50 | 0.9200 | 0.9091 | 0.6667 | 0.7692 | 0.9714 | 0.9048 | 20 | 2 | 118 | 10 |
| E5 | HistGradientBoosting | View B | 0.37 | 0.9333 | 0.8571 | 0.8000 | 0.8276 | 0.9714 | 0.9048 | 24 | 4 | 116 | 6 |
| E5 | Gradient Boosting | View A | 0.50 | 0.9267 | 0.8800 | 0.7333 | 0.8000 | 0.9733 | 0.9098 | 22 | 3 | 117 | 8 |
| E5 | Gradient Boosting | View B | 0.34 | 0.9267 | 0.8276 | 0.8000 | 0.8136 | 0.9733 | 0.9098 | 24 | 5 | 115 | 6 |
| E5 | CB + ET Hybrid | View A | 0.50 | 0.9200 | 0.9091 | 0.6667 | 0.7692 | 0.9706 | 0.8973 | 20 | 2 | 118 | 10 |
| E5 | CB + ET Hybrid | View B | 0.28 | 0.9267 | 0.7879 | 0.8667 | 0.8254 | 0.9706 | 0.8973 | 26 | 7 | 113 | 4 |
| E5 | HGB + Ada Hybrid | View A | 0.50 | 0.9267 | 0.9130 | 0.7000 | 0.7925 | 0.9722 | 0.9079 | 21 | 2 | 118 | 9 |
| E5 | HGB + Ada Hybrid | View B | 0.24 | 0.9067 | 0.7105 | 0.9000 | 0.7941 | 0.9722 | 0.9079 | 27 | 11 | 109 | 3 |

### 2.3. Leakage-Free Redesigned Exposure Experiments (E3_CLEAN, E4_CLEAN, E5_CLEAN)

To remediate sub-component target leakage where direct in-degree acted as a deterministic structural lower bound on the $\text{reach} \ge 8$ target ($\text{in\_degree} \ge 8 \implies \text{reach} \ge 8$ for 100% of canonical packages), the graph feature set was redesigned by removing `in_degree_runtime`, `degree_centrality_runtime`, and `in_to_out_degree_ratio_runtime`.

The clean experiments evaluate genuine topological propagation signals (`out_degree_runtime`, `pagerank_runtime`, `normalized_pagerank_runtime`, `betweenness_centrality_runtime`, `clustering_coefficient_runtime`, `avg_neighbor_degree_runtime`, `is_isolated_runtime`, and `wcc_size_runtime`):

| Exp | Features | Selected Model Architecture | Validation-Selected $\tau^*$ | Validation $F_1$ | Validation PR-AUC | Validation ROC-AUC | Test $F_1$ | Test Precision | Test Recall | Test PR-AUC | Test ROC-AUC |
| :---: | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **E1** | 11 | Gradient Boosting | 0.29 | 0.4127 | 0.2891 | 0.6037 | **0.4545** | 0.4167 | 0.5000 | 0.3311 | 0.7149 |
| **E2** | 21 | CatBoost + Extra Trees (Hybrid) | 0.38 | 0.4878 | 0.4815 | 0.6760 | **0.4348** | 0.6250 | 0.3333 | 0.5672 | 0.7992 |
| **E3_CLEAN** | 8 | Gradient Boosting | 0.30 | 0.8387 | 0.8985 | 0.9576 | **0.8125** | 0.7647 | 0.8667 | 0.8897 | 0.9631 |
| **E4_CLEAN** | 29 | **Extra Trees (Overall Best)** | 0.27 | **0.8852** | **0.9104** | **0.9722** | **0.7937** | 0.7576 | 0.8333 | 0.8909 | 0.9669 |
| **E5_CLEAN** | 37 | Extra Trees | 0.28 | 0.8571 | 0.9096 | 0.9701 | **0.7812** | 0.7353 | 0.8333 | 0.8842 | 0.9653 |

*Key Findings from Leakage-Free Evaluation:*
1. **Preservation of Baselines:** E1 (Test $F_1 = 0.4545$) and E2 (Test $F_1 = 0.4348$) reproduce their historical baseline performance with zero variance.
2. **Transductive Graph-Structural Estimation (`E3_CLEAN`):** Without direct in-degree lower-bound leakage, `E3_CLEAN` achieves Test $F_1 = 0.8125$ (Validation $F_1 = 0.8387$). This reflects **transductive graph-structural estimation of downstream reach** on the observed 1,000-node runtime network—driven by PageRank and betweenness centrality—rather than independent prediction of future package risk in unseen graphs.
3. **OSV Feature Addition (`E5_CLEAN` vs. `E4_CLEAN`):** Adding OSV vulnerability features in `E5_CLEAN` (Test $F_1 = 0.7812$, PR-AUC $0.8842$) did not improve measured performance over `E4_CLEAN` (Test $F_1 = 0.7937$, PR-AUC $0.8909$) in this experiment. Because the canonical dataset contains only **6 matched vulnerable packages** out of 1,000 (0.6%), this result reflects extreme positive-label sparsity in this cohort and does **not** imply that OSV vulnerability features provide zero predictive value in general.
4. **Artifact Isolation:** All leakage-free models and evaluation records are preserved in `artifacts/ml_models/leakage_free/`, leaving baseline artifacts in `artifacts/ml_models/` intact.

---

## 3. Task 2: Overall Risk Prioritization Surrogate Learning Results (R1–R4)

Task 2 evaluates machine learning models as surrogates approximating SentinelGraph's deterministic $M_7$ risk prioritization score ($M_7 = 0.5 S_{\text{vuln}} + 0.5 S_{\text{graph}}$).

### 3.1. Continuous Score Regression Benchmarks

The table below summarizes the continuous regression metrics evaluated across the 150 test instances:

| Exp | Features | Included Inputs | Best Model Architecture | Validation $R^2$ | Validation MAE | Validation Spearman $\rho$ | Test $R^2$ | Test MAE | Test RMSE | Test Pearson $r$ | Test Spearman $\rho$ |
| :---: | :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **R1** | 21 | Metadata Only | CatBoost | 0.1080 | 11.7083 | 0.3504 | **0.1166** | 10.6459 | 12.4655 | 0.3524 | 0.3697 |
| **R2** | 32 | Metadata + Graph | HistGradientBoosting | 0.9484 | 1.1430 | 0.9568 | **0.9916** | 0.8778 | 1.2148 | 0.9961 | 0.9637 |
| **R3** | 29 | Metadata + Vuln | CatBoost | 0.1698 | 11.5536 | 0.3636 | **0.1180** | 10.6996 | 12.4554 | 0.3562 | 0.3654 |
| **R4** | 40 | Full Surrogate | **Gradient Boosting (Overall Best Regressor)** | **0.9547** | **0.8505** | **0.9953** | **0.9948** | **0.6384** | **0.9535** | **0.9974** | **0.9960** |

#### Complete Regressor Candidate Benchmark (All 24 Evaluated Models)

| Exp | Regressor Architecture | Test $R^2$ | Test MAE | Test RMSE | Test Pearson $r$ | Test Spearman $\rho$ | Train Time (s) |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **R1** | **CatBoost** (Winner) | 0.1166 | 10.6459 | 12.4655 | 0.3524 | 0.3697 | 0.6484 |
| R1 | Extra Trees | 0.0890 | 10.8845 | 12.6588 | 0.3129 | 0.3204 | 0.2205 |
| R1 | HistGradientBoosting | 0.0768 | 10.8785 | 12.7432 | 0.3015 | 0.3168 | 0.2217 |
| R1 | Gradient Boosting | 0.0617 | 10.9856 | 12.8468 | 0.2882 | 0.3060 | 0.1706 |
| R1 | CatBoost + Extra Trees Hybrid | 0.1065 | 10.7303 | 12.5367 | 0.3392 | 0.3510 | 0.8689 |
| R1 | HistGradientBoosting + AdaBoost Hybrid | 0.0805 | 10.8614 | 12.7176 | 0.3067 | 0.3195 | 0.3385 |
| **R2** | CatBoost | 0.9912 | 0.8821 | 1.2427 | 0.9958 | 0.9634 | 0.6558 |
| R2 | Extra Trees | 0.9863 | 1.0967 | 1.5519 | 0.9934 | 0.9610 | 0.2464 |
| R2 | **HistGradientBoosting** (Winner) | 0.9916 | 0.8778 | 1.2148 | 0.9961 | 0.9637 | 0.3216 |
| R2 | Gradient Boosting | 0.9892 | 0.9830 | 1.3768 | 0.9949 | 0.9627 | 0.2117 |
| R2 | CatBoost + Extra Trees Hybrid | 0.9897 | 0.9691 | 1.3480 | 0.9951 | 0.9625 | 0.9022 |
| R2 | HistGradientBoosting + AdaBoost Hybrid | 0.9877 | 1.0664 | 1.4746 | 0.9942 | 0.9624 | 0.4285 |
| **R3** | **CatBoost** (Winner) | 0.1180 | 10.6996 | 12.4554 | 0.3562 | 0.3654 | 0.4286 |
| R3 | Extra Trees | 0.0917 | 10.9125 | 12.6396 | 0.3207 | 0.3225 | 0.2312 |
| R3 | HistGradientBoosting | 0.0766 | 10.9314 | 12.7444 | 0.3015 | 0.3175 | 0.2223 |
| R3 | Gradient Boosting | 0.0638 | 11.0264 | 12.8329 | 0.2921 | 0.3075 | 0.1804 |
| R3 | CatBoost + Extra Trees Hybrid | 0.1084 | 10.7787 | 12.5234 | 0.3444 | 0.3497 | 0.6598 |
| R3 | HistGradientBoosting + AdaBoost Hybrid | 0.0805 | 10.9130 | 12.7176 | 0.3071 | 0.3197 | 0.3396 |
| **R4** | CatBoost | 0.9946 | 0.6565 | 0.9705 | 0.9973 | 0.9958 | 0.6570 |
| R4 | Extra Trees | 0.9880 | 1.0210 | 1.4533 | 0.9942 | 0.9944 | 0.2458 |
| R4 | HistGradientBoosting | 0.9932 | 0.7224 | 1.0911 | 0.9966 | 0.9944 | 0.3218 |
| R4 | **Gradient Boosting** (Global Best Regressor) | **0.9948** | **0.6384** | **0.9535** | **0.9974** | **0.9960** | 0.2231 |
| R4 | CatBoost + Extra Trees Hybrid | 0.9922 | 0.8194 | 1.1687 | 0.9963 | 0.9955 | 0.9028 |
| R4 | HistGradientBoosting + AdaBoost Hybrid | 0.9912 | 0.8407 | 1.2427 | 0.9958 | 0.9946 | 0.4387 |

---

### 3.2. High-Priority Classification Benchmarks (Top 20% Triage Tier)

The table below summarizes high-priority classification performance on the primary retrospective cutoff ($M_7 \ge 40.1735$, positive prevalence $20\%$, $N_{\text{pos}} = 26$ in test partition):

| Exp | Features | Best Model Architecture | Validation-Selected $\tau^*$ | Validation $F_1$ | Validation PR-AUC | Validation ROC-AUC | Test $F_1$ | Test Precision | Test Recall | Test PR-AUC | Test ROC-AUC |
| :---: | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **R1** | 21 | CatBoost + Extra Trees (Hybrid) | 0.19 | 0.4752 | 0.3827 | 0.7327 | **0.3684** | 0.2386 | 0.8077 | 0.4204 | 0.7078 |
| **R2** | 32 | **Extra Trees (Overall Best Classifier)** | 0.35 | **0.9508** | **0.9880** | **0.9967** | **0.9231** | 0.9231 | 0.9231 | **0.9903** | **0.9978** |
| **R3** | 29 | HistGradientBoosting | 0.29 | 0.4706 | 0.3930 | 0.6996 | **0.3836** | 0.2979 | 0.5385 | 0.3330 | 0.6833 |
| **R4** | 40 | Extra Trees | 0.36 | 0.9508 | 0.9874 | 0.9965 | **0.9200** | 0.9583 | 0.8846 | 0.9880 | 0.9972 |

> [!NOTE]
> **Distinction Between Best Overall Classifier (R2) and Full-Feature Classifier (R4):**
> On the primary retrospective Top 20% cutoff, Extra Trees on R2 (32 features) achieved the highest overall validation $F_1$ and test $F_1$ ($0.9231$ with balanced Precision $0.9231$ and Recall $0.9231$, PR-AUC $0.9903$). On R4 (40 features), Extra Trees achieved test $F_1 = 0.9200$ (Precision $0.9583$, Recall $0.8846$, PR-AUC $0.9880$). The cutoff sensitivity analysis in Section 4 was evaluated across tiers using the R4 Extra Trees classifier.

---

## 4. Reconciled Sensitivity Analysis: Prospective-Safe vs. Retrospective Cutoffs

This section establishes the precise provenance and origin of all Top 10%, Top 20%, and Top 25% sensitivity metrics recorded in `artifacts/ml_models/risk_experiments_metrics.json` and `risk_model_metadata.json`.

### 4.1. Mathematical Origin of Cutoff Discrepancies
The sensitivity analysis evaluates two distinct cutoff derivation methods:
1. **Retrospective Cohort Cutoffs:** Derived from the percentiles of the full 1,000-package cohort ($N = 1,000$).
2. **Prospective Training-Derived Cutoffs:** Derived strictly from the percentiles of the 700-instance training split ($N_{\text{train}} = 700$).

Because the training split exhibits slight empirical percentile differences from the full cohort, the resulting score cutoffs shift slightly. This shifts the binary ground-truth labels for a small number of borderline packages in the test set ($N_{\text{test}} = 150$), which accounts for the metric differences observed:

- **Top 10%:** Full cohort 90th percentile is $44.1942$; training split 90th percentile is $44.0774$. In the test partition, exactly 13 packages meet both cutoffs ($N_{\text{pos}} = 13$). Consequently, test metrics are identical across both rows.
- **Top 20%:** Full cohort exact 200th-ranked score (`determine_top_k_cutoff(..., top_k=200)`) is $40.1735$ (201st-ranked score is $40.1068$; `np.percentile(..., 80)` is $40.120140$); training split 80th percentile is $40.3354$. In the test partition, 26 packages meet the retrospective cutoff, while 25 packages meet the prospective cutoff (one package falls between $40.1735$ and $40.3354$). The classifier predicts the same 24 positive instances (23 True Positives, 1 False Positive). Because $N_{\text{pos}}$ changes from 26 to 25, test Recall increases from $23/26 = 0.8846$ to $23/25 = 0.9200$, and $F_1$ increases from $0.9200$ to $0.9388$.
- **Top 25%:** Full cohort 75th percentile is $37.6293$; training split 75th percentile is $37.8149$. In the test partition, 34 packages meet the retrospective cutoff, while 32 meet the prospective cutoff (two packages fall between $37.6293$ and $37.8149$). The classifier predicts 33 positive instances (30 True Positives, 3 False Positives). Because $N_{\text{pos}}$ changes from 34 to 32, test Recall increases from $30/34 = 0.8824$ to $30/32 = 0.9375$, and $F_1$ increases from $0.8955$ to $0.9231$.

### 4.2. Reconciled Sensitivity Benchmark Table

| Triage Tier | Derivation Population | Target Cutoff ($M_7$) | Classifier Selected | Validation-Selected $\tau^*$ | Test Positives ($N_{\text{pos}} / 150$) | Test $F_1$ | Test Precision | Test Recall | Test PR-AUC | Test ROC-AUC |
| :--- | :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Top 10% Tier** | Retrospective (Full Cohort $N=1,000$) | 44.1942 | R4 Extra Trees | 0.59 | 13 | **0.8571** | 0.8000 | 0.9231 | 0.9424 | 0.9949 |
| **Top 10% Tier** | Prospective (Training Split $N=700$) | 44.0774 | R4 Extra Trees | 0.59 | 13 | **0.8571** | 0.8000 | 0.9231 | 0.9424 | 0.9949 |
| **Top 20% Tier** | Retrospective (Full Cohort $N=1,000$) | 40.1735 | R4 Extra Trees | 0.36 | 26 | **0.9200** | 0.9583 | 0.8846 | 0.9880 | 0.9972 |
| **Top 20% Tier** | Prospective (Training Split $N=700$) | 40.3354 | R4 Extra Trees | 0.36 | 25 | **0.9388** | 0.9583 | 0.9200 | 0.9878 | 0.9971 |
| **Top 25% Tier** | Retrospective (Full Cohort $N=1,000$) | 37.6293 | R4 Extra Trees | 0.24 | 34 | **0.8955** | 0.9091 | 0.8824 | 0.9703 | 0.9914 |
| **Top 25% Tier** | Prospective (Training Split $N=700$) | 37.8149 | R4 Extra Trees | 0.24 | 32 | **0.9231** | 0.9091 | 0.9375 | 0.9777 | 0.9942 |

---

## 5. Summary of Key Scientific Insights

1. **Topological Dominance over Metadata in Exposure Prediction:**
   - Package metadata alone (E1 $F_1 = 0.4545$, E2 $F_1 = 0.4348$) provides modest predictive power, operating with PR-AUC values around $0.33$–$0.57$.
   - Injecting graph structural features (E3, E4, E5) causes a substantial performance surge, raising PR-AUC to $> 0.88$ and test $F_1$ to $\sim 0.78$–$0.81$.
   - **Conclusion:** Within the evaluated cohort, a package's systemic exposure is primarily determined by its network position rather than manifest declarations or naming conventions.
2. **Predictive Effect of Vulnerability Features on Exposure Prediction:**
   - Comparing E4 (Metadata + Graph, 32 features, test $F_1 = 0.8065$, PR-AUC $0.9012$) to E5 (Metadata + Graph + OSV, 40 features, test $F_1 = 0.7778$, PR-AUC $0.8962$) indicates that adding the available OSV features did not produce measurable predictive improvement in the evaluated exposure experiment.
   - **Conclusion:** For the evaluated cohort and feature representations, public vulnerability indicators did not improve reach prediction beyond topological features. This observation reflects the specific empirical findings of the experiment and does not imply universal, statistical, or causal independence between vulnerabilities and exposure.
3. **High-Fidelity Surrogate Approximation of $M_7$:**
   - In Task 2, Gradient Boosting on R4 achieves $R^2 = 0.9948$, MAE $= 0.6384$, and Spearman rank correlation $\rho = 0.9960$.
   - Extra Trees on R2 and R4 achieves high-priority triage $F_1 > 0.92$ and PR-AUC $> 0.988$.
   - **Conclusion:** Tree-based ensemble models can reliably approximate SentinelGraph's multi-metric risk ranking formula with sub-point error, validating their utility as fast pre-computation surrogates.

---

## 6. Controlled ML Feature Ablation Results (Leakage-Free Transductive Evaluation)

> [!IMPORTANT]
> **Historical vs. Current Results:**
> Historical baselines `E3`–`E5` (11/32/40 features, preserved in `artifacts/ml_models/`) included `in_degree_runtime`, which has direct target-bound leakage with `downstream_dependents_count_runtime >= 8`. The leakage-free redesign (`E3_CLEAN`–`E5_CLEAN`, preserved in `artifacts/ml_models/leakage_free/`) and the earlier ablation run (`artifacts/ml_models/ablation/`, retained as historical evidence) are superseded for ablations by the verified rebuild in `artifacts/ml_models/ablation_verified/` (`random_state=42`, identical 700/150/150 stratified split with 30 test positives and 120 test negatives, `1,000/1,000` npm metadata files verified).

| Experiment | Variant | Feats | Validation-Selected Model | $\tau^*$ | Val $F_1$ | Test Precision | Test Recall | Test $F_1$ | Test PR-AUC | Test ROC-AUC | TP | FP | TN | FN |
| :--- | :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **E3_CLEAN** | A (Baseline) | 8 | Gradient Boosting | 0.30 | 0.8387 | 0.7647 | 0.8667 | **0.8125** | 0.8897 | 0.9703 | 26 | 8 | 112 | 4 |
| **E3_ABLATION_B** | B (No Redundant) | 6 | Gradient Boosting | 0.30 | 0.8387 | 0.7647 | 0.8667 | **0.8125** | 0.8879 | 0.9700 | 26 | 8 | 112 | 4 |
| **E3_ABLATION_C** | C (No Global Topo) | 5 | CatBoost | 0.33 | 0.7636 | 0.7308 | 0.6333 | **0.6786** | 0.7870 | 0.8986 | 19 | 7 | 113 | 11 |
| **E3_ABLATION_D** | D (Reduced Local) | 4 | HistGB + AdaBoost | 0.31 | 0.7636 | 0.8000 | 0.6667 | **0.7273** | 0.8019 | 0.9090 | 20 | 5 | 115 | 10 |
| **E4_CLEAN** | A (Baseline) | 29 | Extra Trees | 0.26 | 0.8710 | 0.7105 | 0.9000 | **0.7941** | 0.8885 | 0.9675 | 27 | 11 | 109 | 3 |
| **E4_ABLATION_B** | B (No Redundant) | 27 | Extra Trees | 0.30 | 0.8462 | 0.7586 | 0.7333 | **0.7458** | 0.8722 | 0.9647 | 22 | 7 | 113 | 8 |
| **E4_ABLATION_C** | C (No Global Topo) | 26 | HistGB + AdaBoost | 0.26 | 0.7368 | 0.6667 | 0.7333 | **0.6984** | 0.7706 | 0.9053 | 22 | 11 | 109 | 8 |
| **E4_ABLATION_D** | D (Reduced Local) | 25 | HistGB + AdaBoost | 0.26 | 0.7368 | 0.6667 | 0.7333 | **0.6984** | 0.7706 | 0.9053 | 22 | 11 | 109 | 8 |
| **E5_CLEAN** | A (Baseline) | 37 | Extra Trees | 0.27 | 0.8571 | 0.7353 | 0.8333 | **0.7812** | 0.8810 | 0.9681 | 25 | 9 | 111 | 5 |
| **E5_ABLATION_B** | B (No Redundant) | 35 | Extra Trees | 0.27 | 0.8519 | 0.6667 | 0.8667 | **0.7536** | 0.8802 | 0.9631 | 26 | 13 | 107 | 4 |
| **E5_ABLATION_C** | C (No Global Topo) | 34 | HistGB + AdaBoost | 0.26 | 0.7368 | 0.6667 | 0.7333 | **0.6984** | 0.7706 | 0.9053 | 22 | 11 | 109 | 8 |
| **E5_ABLATION_D** | D (Reduced Local) | 33 | HistGB + AdaBoost | 0.26 | 0.7368 | 0.6667 | 0.7333 | **0.6984** | 0.7706 | 0.9053 | 22 | 11 | 109 | 8 |

- **Selection protocol:** Every model and threshold $\tau^*$ above was selected strictly on the 150-package validation split (`ablation_verified/exposure_models_bundle.joblib`), then evaluated once on the frozen 150-package test split with exact bundle reconstruction and per-package predictions (`ablation_test_predictions.csv`) verified.
- **Variant B finding:** Removing `normalized_pagerank_runtime` and `is_isolated_runtime` preserves `E3_CLEAN` performance identically ($F_1 = 0.8125$, PR-AUC $0.8897 \to 0.8879$).
- **Variant C/D finding:** Removing global topology (`pagerank_runtime`, `normalized_pagerank_runtime`, `betweenness_centrality_runtime`) drops validation-selected test $F_1$ from `0.8125` to `0.6786`–`0.7273` (`E3_*`), `0.7941` to `0.6984` (`E4_*`), and `0.7812` to `0.6984` (`E5_*`).
- **Historical `ablation/` evidence:** The earlier `artifacts/ml_models/ablation/` bundle is preserved unchanged as historical evidence of the pre-hardening `total_releases_count` (`4934.0` vs `10661.0`) metadata-parse issue.
- **Test-set uncertainty (1,000-resample stratified bootstrap 95% CIs, $N_{\text{test}}=150$, $N_{\text{pos}}=30$, $N_{\text{neg}}=120$):**
  - `E3_CLEAN`: `0.8125` `[0.7097, 0.9032]`; `E3_ABLATION_B`: `0.8125` `[0.7188, 0.9062]`; `E3_ABLATION_C`: `0.6786` `[0.5306, 0.8070]`; `E3_ABLATION_D`: `0.7273` `[0.5965, 0.8475]`.
  - `E4_CLEAN`: `0.7941` `[0.7027, 0.8750]`; `E4_ABLATION_B`: `0.7458` `[0.6207, 0.8571]`; `E4_ABLATION_C`: `0.6984` `[0.5763, 0.8116]`; `E4_ABLATION_D`: `0.6984` `[0.5714, 0.8136]`.
  - `E5_CLEAN`: `0.7812` `[0.6761, 0.8852]`; `E5_ABLATION_B`: `0.7536` `[0.6567, 0.8529]`; `E5_ABLATION_C`: `0.6984` `[0.5806, 0.8197]`; `E5_ABLATION_D`: `0.6984` `[0.5714, 0.8125]`.
  - Because only 30 positive instances exist in the frozen test partition, 95% CIs span $\sim\pm 0.09$–$0.14$ $F_1$; small differences between `E3_CLEAN`, `E4_CLEAN`, and `E5_CLEAN` lie within sampling variance.
