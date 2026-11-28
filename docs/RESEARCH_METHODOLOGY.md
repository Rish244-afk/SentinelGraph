# SentinelGraph — Scientific Research Methodology

## 1. Research Overview and Problem Formulation

Modern software engineering depends heavily on open-source package registries such as npm. However, software supply chain vulnerability assessment is often hindered by two major challenges:
1. **Structural Blindness:** Security analysts routinely prioritize vulnerabilities using Common Vulnerability Scoring System (CVSS) base metrics in isolation, ignoring whether a vulnerable library sits in an isolated leaf node or serves as a critical structural keystone upon which hundreds of downstream packages transitively depend.
2. **Computational Complexity of Multi-Metric Prioritization:** Evaluating holistic supply chain risk requires graph topological traversals (PageRank, transitive reverse BFS reachability, betweenness centrality) combined with vulnerability intelligence. Calculating full graph traversals for every incoming commit can be computationally intensive on large networks.

To address these challenges, SentinelGraph establishes a controlled research framework spanning two core experimental tasks:

- **Task 1 — Systemic Exposure Prediction:** Can package metadata alone predict whether a library occupies a position of high dependency-network exposure, or are graph-derived topological features strictly necessary?
- **Task 2 — Overall Risk Prioritization Surrogate Learning:** Can supervised machine learning models act as accurate, computationally efficient surrogates for SentinelGraph's deterministic, multi-metric $M_7$ risk prioritization formula ($M_7 = 0.5 S_{\text{vuln}} + 0.5 S_{\text{graph}}$)?

---

## 2. Experimental Task Definitions

### 2.1. Task 1: Systemic Exposure Prediction

#### Research Hypothesis
Package manifest metadata (dependency counts, SemVer version semantics, release cadence, name morphology, configuration flags) contains statistical signals correlated with package adoption and ecosystem entrenchment, enabling probabilistic prediction of high systemic exposure prior to exhaustive graph computation.

#### Target Formulation
A package is defined as having **high systemic exposure** if its count of downstream transitive runtime dependents meets or exceeds the empirical threshold of 8 within the canonical cohort:

$$y_i = \begin{cases} 1 & \text{if } \text{downstream\_dependents\_count\_runtime}_i \ge 8 \\ 0 & \text{otherwise} \end{cases}$$

- **Cohort Size:** $N = 1,000$ canonical npm packages.
- **Class Distribution:**
  - Positive Class ($y = 1$): $N_{\text{pos}} = 196$ packages ($19.6\%$).
  - Negative Class ($y = 0$): $N_{\text{neg}} = 804$ packages ($80.4\%$).
- **Imbalance Ratio:** Approximately $1 : 4.1$, reflecting realistic open-source power-law distributions where a small fraction of critical libraries support the majority of the ecosystem.

#### Feature Progression (E1–E5)
To isolate the incremental value of distinct feature classes, Task 1 evaluates five controlled feature configurations:

| Exp ID | Configuration Name | Feature Count | Description and Included Feature Sets |
| :---: | :--- | :---: | :--- |
| **E1** | Baseline Manifest | 11 | Historical baseline features derived from `package.json` (direct/dev/peer/optional dependency counts, ratios, scope flag, major version, SemVer prerelease flag, name length, hyphen flag). |
| **E2** | Enhanced Metadata | 21 | Rich metadata capturing SemVer components (major, minor, patch, zero-major, strict prerelease), total release count, package name morphology (length, scope, hyphen, numeric, word segment count), dependency specification diversity (caret, tilde, exact, wildcard counts, diversity score), and capability flags (`has_engines`, `has_bin`, `has_funding`, declared-to-name ratio). |
| **E3** | Graph Structural (Historical Baseline) | 11 | Pure topological network features computed over the runtime dependency graph ($G$): in-degree, out-degree, degree centrality, PageRank, normalized PageRank, betweenness centrality, clustering coefficient, average neighbor degree, in-to-out degree ratio, isolated flag, and weakly connected component (WCC) size. *(Note: Features including direct in-degree act as mathematical lower bounds on the reach >= 8 target).* |
| **E4** | Combined Metadata + Graph | 32 | Joint representation uniting Enhanced Metadata (21) and Graph Structural features (11). |
| **E5** | Combined Full Feature Set | 40 | Comprehensive representation uniting Enhanced Metadata (21), Graph Structural features (11), and OSV Vulnerability features (8: advisory count, critical/high/medium/low severity counts, mean CVSS, max CVSS, active vulnerability flag). |
| **E3_CLEAN** | Leakage-Free Graph Structural | 8 | Redesigned topological features removing direct in-degree lower bounds (`out_degree_runtime`, `pagerank_runtime`, `normalized_pagerank_runtime`, `betweenness_centrality_runtime`, `clustering_coefficient_runtime`, `avg_neighbor_degree_runtime`, `is_isolated_runtime`, `wcc_size_runtime`). |
| **E4_CLEAN** | Leakage-Free Metadata + Graph | 29 | Joint representation uniting Enhanced Metadata (21) and Leakage-Free Graph Structural features (8). |
| **E5_CLEAN** | Leakage-Free Full Feature Set | 37 | Comprehensive representation uniting Enhanced Metadata (21), Leakage-Free Graph Structural (8), and OSV Vulnerability features (8). |

> [!NOTE]
> **Interpretation of Vulnerability Feature Addition (E5 vs. E4 and E5_CLEAN vs. E4_CLEAN):**
> In both the historical baseline experiments (E5 vs. E4) and the leakage-free redesigned experiments (E5_CLEAN vs. E4_CLEAN), adding the available OSV features did not improve measured predictive performance in this experiment. Because the canonical cohort contains only 6 matched vulnerable packages out of 1,000 (0.6%), this outcome reflects extreme label sparsity in this dataset and does not support concluding that OSV features provide zero predictive value in general or that vulnerability and exposure are structurally independent.

---

### 2.2. Task 2: Overall Risk Prioritization Surrogate Learning

#### Research Hypothesis
Ensemble machine learning algorithms can learn to approximate SentinelGraph's deterministic $M_7$ multi-metric risk ranking formula with high fidelity ($R^2 > 0.95$, Spearman rank correlation $\rho > 0.95$), providing a fast surrogate model for instant risk estimation without running live multi-metric graph scoring pipelines.

#### Ground-Truth Target Formulation
The operational $M_7$ risk score is defined as the balanced additive combination of vulnerability severity and composite graph exposure:

$$M_7 = \alpha \cdot S_{\text{vuln}} + (1 - \alpha) \cdot S_{\text{graph}} \quad (\alpha = 0.5)$$

Where:
- $S_{\text{vuln}} \in [0, 100]$ is the normalized vulnerability severity score derived from matched OSV advisories and CVSS v3.x vectors.
- $S_{\text{graph}} = \frac{1}{3}(S_{\text{PR}} + S_{\text{deg}} + S_{\text{reach}}) \in [0, 100]$ is the composite graph exposure score combining PageRank, in-degree, and downstream reach.
- The continuous target is scaled to $M_7 \in [0, 100]$:
  $$y_{\text{cont}} = M_7 \times 100$$

#### Dual Formulation: Continuous Regression and High-Priority Classification
Task 2 evaluates both continuous regression and binary classification triage:
1. **Continuous Score Regression:** Predicts the exact continuous $M_7 \times 100$ value. Evaluated via Mean Absolute Error (MAE), Root Mean Squared Error (RMSE), Coefficient of Determination ($R^2$), and Spearman's rank correlation coefficient ($\rho$).
2. **High-Priority Classification (Top 20% Triage):** Identifies packages in the top risk quintile requiring urgent remediation attention.

#### Cutoff Methodologies: Retrospective vs. Prospective-Safe
To ensure absolute scientific rigor and avoid cohort-relative data leakage, SentinelGraph implements and discloses two distinct cutoff methodologies:

```mermaid
flowchart TD
    subgraph RETRO["Retrospective Cohort-Relative Benchmark"]
        ALL_DATA["Full 1,000 Cohort Distribution"] --> RETRO_CUT["Top 20% Cutoff = 40.1735 (80th percentile across all 1,000)"]
        RETRO_CUT --> RETRO_EVAL["Evaluated across train, val, and test partitions"]
    end

    subgraph PROSP["Prospective-Safe Training-Derived Benchmark (100% Leak-Free)"]
        TRAIN_DATA["Training Split Only (N=700)"] --> PROSP_CUT["Top 20% Cutoff = 40.3354 (80th percentile across Train)"]
        PROSP_CUT --> PROSP_VAL["Threshold tau* selected on Validation (N=150)"]
        PROSP_VAL --> PROSP_TEST["Evaluated once on untouched Test (N=150)"]
    end
```

- **Retrospective Cohort Cutoffs:** Calculated over the entire 1,000-package cohort:
  - Top 10%: $M_7 \ge 44.1942$ ($N_{\text{pos}} = 13 / 150$ in test)
  - Top 20% (Primary): $M_7 \ge 40.1735$ ($N_{\text{pos}} = 26 / 150$ in test)
  - Top 25%: $M_7 \ge 37.6293$ ($N_{\text{pos}} = 34 / 150$ in test)
- **Prospective Training-Derived Cutoffs:** Calculated strictly from the 700-instance training split without inspecting validation or test instances:
  - Top 10%: $M_{7}^{\text{train}} \ge 44.0774$ ($N_{\text{pos}} = 13 / 150$ in test)
  - Top 20% (Primary): $M_{7}^{\text{train}} \ge 40.3354$ ($N_{\text{pos}} = 25 / 150$ in test)
  - Top 25%: $M_{7}^{\text{train}} \ge 37.8149$ ($N_{\text{pos}} = 32 / 150$ in test)

#### Feature Progression (R1–R4)

| Exp ID | Configuration Name | Feature Count | Description |
| :---: | :--- | :---: | :--- |
| **R1** | Metadata Only | 21 | Enhanced metadata features (identical to E2). Tests whether package attributes alone can predict composite risk. |
| **R2** | Metadata + Graph | 32 | Enhanced metadata + Graph structural features (identical to E4). Tests risk prediction without direct vulnerability features. |
| **R3** | Metadata + Vulnerability | 29 | Enhanced metadata (21) + OSV vulnerability features (8). Tests risk prediction without graph topology. |
| **R4** | Full Feature Set | 40 | Enhanced metadata (21) + Graph structural (11) + OSV vulnerability (8). Complete surrogate modeling set. |

---

## 3. Strict Data Partitioning and Anti-Leakage Protocol

### 3.1. Stratified Partitioning Protocol
The canonical 1,000-package cohort is partitioned into three disjoint splits using stratified sampling with fixed random seed 42:

$$\begin{aligned}
\text{Training Split} &: N_{\text{train}} = 700 \text{ packages } (70\%) \\
\text{Validation Split} &: N_{\text{val}} = 150 \text{ packages } (15\%) \\
\text{Test Split} &: N_{\text{test}} = 150 \text{ packages } (15\%)
\end{aligned}$$

- **Stratification:** Stratified by positive class label in Task 1 ($y = 1 \iff R_{\text{down}} \ge 8$) and by top 20% risk class in Task 2 ($y = 1 \iff M_7 \ge 40.1735$).
- **Test Integrity:** The 150 test packages match the historical frozen test split (`artifacts/ml_experiments/all_model_predictions.csv`).

### 3.2. Preprocessing Isolation
All numerical feature normalization is performed using `MaxAbsScaler`:

$$x_{\text{scaled}} = \frac{x}{\max \lvert x_{\text{train}} \rvert}$$

- **Strict Training Isolation:** The scaler is fitted **exclusively on the 700 training instances**.
- Validation and test splits are transformed using the fitted training parameters. Zero statistics from validation or test sets leak into the scaling pipeline.

### 3.3. Target Leakage Controls
To maintain absolute scientific validity, the feature extraction matrix strictly excludes:
1. `downstream_dependents_count_runtime`: Excluded from all feature sets; serves solely as the target label for Task 1.
2. `downstream_max_depth_runtime`: Excluded from all feature sets to prevent indirect reachability leakage.
3. `m7_combined_additive_score` and $M_7$ ranks: Strictly excluded from all feature sets; serves solely as the target label for Task 2.
4. Component scores ($S_{\text{graph}}$ and $S_{\text{vuln}}$): Excluded from Task 1 entirely. In Task 2, base features (such as degree and CVSS) are provided as raw surrogate inputs to evaluate the models' capacity to reproduce the mathematical formula.

---

## 4. Model Selection and Validation-Only Threshold Selection

### 4.1. Evaluated Model Architecture
Six diverse machine learning model architectures are evaluated across all experiments:
1. **CatBoost:** Gradient boosted decision trees with symmetric trees and categorical handling (`iterations=200, depth=4, lr=0.05, seed=42`).
2. **Extra Trees:** Extremely randomized trees ensemble with randomized split selection (`n_estimators=100, max_depth=6, min_samples_split=4, seed=42`).
3. **HistGradientBoosting:** Histogram-based gradient boosting optimized for numerical data (`max_iter=100, max_depth=5, lr=0.05, seed=42`).
4. **Gradient Boosting:** Classical deviance-minimizing boosted trees (`n_estimators=100, max_depth=3, lr=0.05, seed=42`).
5. **CatBoost + Extra Trees (Hybrid):** Soft-voting ensemble combining CatBoost and Extra Trees probability score outputs.
6. **HistGradientBoosting + AdaBoost (Hybrid):** Soft-voting ensemble combining HistGradientBoosting and AdaBoost probability score outputs.

### 4.2. Zero-Leakage Validation-Only Threshold Selection Protocol

In imbalanced binary classification ($19.6\%$ prevalence), the default decision threshold $\tau = 0.50$ is sub-optimal and heavily penalizes minority class recall. SentinelGraph implements a strict validation-only classification threshold selection protocol:

```mermaid
sequenceDiagram
    autonumber
    participant Train as Training Split (N=700)
    participant Model as Classifier
    participant Val as Validation Split (N=150)
    participant Test as Test Split (N=150)

    Train->>Model: Fit model on X_train (scaled)
    Model->>Val: Generate decision scores P(y=1 | X_val)
    Note over Val: Search tau* in [0.05, 0.95] (91 points)<br/>Select tau* maximizing Validation F1
    Note over Val: Select Best Model based strictly on<br/>Validation F1, PR-AUC, and ROC-AUC
    Model->>Test: Generate test scores P(y=1 | X_test)
    Note over Test: Evaluate test predictions ONCE<br/>using frozen validation-selected tau*
```

#### Distinction: Threshold Selection vs. Probability Calibration
> [!IMPORTANT]
> **Clarification on Classification Threshold Selection:**
> The method employed in SentinelGraph is **validation-only classification threshold selection**, where the operational decision threshold $\tau^*$ for binary classification is chosen based on validation $F_1$ optimization across a grid of candidate cutoffs. This method tunes the binary classification decision boundary.
>
> SentinelGraph does **not** perform probability calibration (such as Platt scaling / logistic calibration or isotonic regression). Predicted probabilities produced by tree ensemble models via `.predict_proba()` represent raw ensemble scores and are not claimed to be calibrated empirical posterior probabilities.

#### Mathematical Threshold Selection Rule
For each trained model, decision scores on the validation split $\hat{p}_{\text{val}} \in [0, 1]$ are evaluated over a uniform grid of 91 threshold candidates $\tau \in [0.05, 0.95]$ with step size $0.01$:

$$\tau^* = \arg\max_{\tau \in [0.05, 0.95]} F_1\left(y_{\text{val}}, \mathbf{1}_{\{\hat{p}_{\text{val}} \ge \tau\}}\right)$$

- **Zero Test Leakage:** The classification threshold $\tau^*$ is chosen **strictly on validation data**.
- **Model Selection Rule:** The winning model within each experiment and the global best model across experiments are chosen **strictly based on validation partition performance** ($F_1$, PR-AUC, ROC-AUC for classification; $R^2$, Spearman $\rho$ for regression).
- **Untouched Test Evaluation:** Once the winning model and $\tau^*$ are locked, the frozen model evaluates the test set **exactly once**. Test data is never used to select models, choose thresholds, or guide feature engineering.

---

## 5. Formal Transductive vs. Inductive Disclosure

SentinelGraph explicitly documents the transductive nature of its graph topological features:

> [!WARNING]
> **Transductive Graph Feature Status:**
> Graph-aware topological features (out-degree, PageRank, betweenness centrality, clustering coefficient, average neighbor degree, WCC size, and—in historical baselines—in-degree) in feature sets E3, E4, E5, E3_CLEAN, E4_CLEAN, E5_CLEAN, their ablation variants (`E3_ABLATION_*`–`E5_ABLATION_*`), R2, and R4 were computed over the observed 1,000-node canonical dependency network. Consequently, these experiments evaluate **transductive graph-structural estimation** of downstream reach on the observed ecosystem snapshot rather than inductive cold-start generalization to unobserved external packages.
>
> Inductive generalization to completely unobserved, newly published packages without linking them into the existing dependency graph is **not claimed**. To predict exposure for a novel package inductively, the package must first be linked into the dependency graph and its local structural metrics recomputed.
>
> **OSV Vulnerability Matching vs. Graph Exposure:**
> OSV advisory matching (6 matched vulnerable packages in the 1,000-package corpus) and structural graph exposure are distinct dimensions. Adding OSV features in `E5` / `E5_CLEAN` did not improve measured exposure-prediction performance in this cohort; this reflects the empirical experiment and sparse OSV coverage rather than universal independence.
>
> **Metadata Extraction Integrity (`ablation_verified/`):**
> Raw npm metadata extraction (`FeatureExtractor._get_npm_metadata`) explicitly distinguishes parsed metadata (`ok`, `1,000/1,000` in the verified corpus), missing files (`missing`), invalid JSON (`invalid_json`), and I/O or memory failures (`resource_error`), raising an error rather than silently substituting fallback release counts. The verified ablation rebuild is stored in `artifacts/ml_models/ablation_verified/`.

---

## 6. Verified $M_1$–$M_8$ Scoring Formulas & Empirical $M_7$ Distribution

SentinelGraph's deterministic prioritization scoring (`src/scoring/risk_prioritizer.py`) computes:
- **$M_1$ ($S_{\text{vuln}} \in [0, 1]$):** Weighted vulnerability severity score from OSV advisories.
- **$M_2, M_3, M_4$:** Tie-aware fractional percentile ranks (`calculate_percentile_scores`) in $[0, 1]$ for `pagerank` (`m2_graph_pagerank_score`), `in_degree` (`m3_graph_indegree_score`), and `downstream_dependents_count` / reach (`m4_graph_reach_score`), respectively (`418/1,000` packages tied at `0` in-degree and `418/1,000` tied at `0` reach receive `M3 = M4 = 0.208709`; maximum values receive `1.0`).
- **$M_5$ ($S_{\text{graph}} \in [0, 1]$):** Composite graph exposure score $M_5 = (M_2 + M_3 + M_4) / 3$.
- **$M_6$:** Multiplicative interaction score $M_6 = M_1 (1 + M_5)$.
- **$M_7$:** Additive combined prioritization score $M_7 = 0.5 \, S_{\text{vuln}} + 0.5 \, M_5$ (scaled to $[0, 100]$ as $100 \times M_7$ in ML surrogate experiments).
- **$M_8$:** Rank-averaged composite across metrics.

**Empirical $M_7$ Cohort Facts ($N = 1,000$):**
- **Zero-vulnerability dominance:** $994 / 1,000$ packages have $S_{\text{vuln}} = 0$, with $100 \times M_7 \in [10.4354, 49.8999]$.
- **Top-20% composition:** Within the Top 200 packages ($100 \times M_7 \ge 40.1735$), $194 / 200$ packages have $S_{\text{vuln}} = 0$, meaning Top-20% prioritization is predominantly driven by $S_{\text{graph}} = M_5$ when OSV advisories are absent.
- **Exact Top-20% cutoff (`40.1735`):** Computed via `determine_top_k_cutoff(..., top_k=200)` as the exact 200th-ranked score (`40.173500`; 201st-ranked score is `40.106800`), which differs slightly from `np.percentile(..., 80) = 40.120140`.

## 7. Formula Surrogate Status Disclosure

> [!IMPORTANT]
> **Formula Surrogate Semantics:**
> Task 2 evaluates the ability of machine learning models to act as an algorithmic surrogate for SentinelGraph's deterministic $M_7$ risk prioritization formula ($M_7 = 0.5 S_{\text{vuln}} + 0.5 S_{\text{graph}}$).
>
> High predictive performance ($R^2 = 0.9948$, Spearman $\rho = 0.9960$) demonstrates that the machine learning models have successfully learned the functional form and feature weighting of the deterministic mathematical formula. It does **not** claim to predict external real-world security breaches, zero-day vulnerabilities, or attacker behavior.
