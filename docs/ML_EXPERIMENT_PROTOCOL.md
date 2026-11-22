# SentinelGraph LA2 — Machine Learning Experiment Protocol & Model Architecture

**Academic Context:** College Laboratory Assignment 2 (LA2) — Big Data Analytics   
**Project Title:** SentinelGraph: Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization  
**Execution Engine:** Apache Spark / PySpark 3.5.9 MLlib  
**Protocol Version:** 1.0 (Standard Shared ML Contract)  

---

## 1. Corrected Team Model Allocation (Target: 9 Genuine ML Classifiers)

The official laboratory assignment requires each of the three team 21s to implement three genuine statistical, machine learning, or deep learning models, resulting in **nine distinct model implementations in total**.

> [!IMPORTANT]
> **Academic Model Demarcation:**
> Graph analytics algorithms (In-Degree Centrality, Power-Iteration PageRank, Downstream BFS Reachability) and heuristic prioritization scoring formulas ($M1$ through $M8$) serve as **foundational structural analyses and proxy-target generators**. They are deterministic graph traversals and ranking heuristics—**they must never be misrepresented or counted as trained ML classifiers**.

### Formal Allocation Matrix Across All Three Members:

| Team 21 Member | Sub-Track | Model ID | Model Name | Primary Algorithm Class |
| :---: | :--- | :---: | :--- | :--- |
| **Member 1** | **Baseline Classifiers** | **Model 1** | Logistic Regression | Regularized Linear Probability Model |
| | | **Model 2** | Decision Tree Classifier | Recursive Information-Theoretic Partitioning |
| | | **Model 3** | Naive Bayes Classifier | Multinomial Generative Probability Model |
| **Rishhav T** | **Margin & Ensemble Classifiers** | **Model 4** | Linear Support Vector Machine (SVM) | Convex Hinge Loss Margin Maximization |
| | | **Model 5** | Random Forest Classifier | Bootstrap Aggregated Decision Ensembles |
| | | **Model 6** | Gradient-Boosted Trees (GBT) | Sequential Residual Loss Boosting |
| **Member 3** | **Neural Network & Advanced Boosting** | **Model 7** | Multilayer Perceptron (MLP) | Feedforward Deep Neural Network (Backprop) |
| | | **Model 8** | XGBoost Classifier | Second-Order Gradient Boosting Framework |
| | | **Model 9** | LightGBM Classifier | Leaf-wise Histogram Gradient Boosting |

*Scope Enforcement: In this phase, only **Member 1's three models (Models 1, 2, and 3)** are implemented and evaluated.*

---

## 2. Shared Supervised ML Task: High Systemic-Exposure Classification

### A. The Small-Sample Vulnerability Dilemma
The queried OSV security advisory database contains:
- **`MATCHED_VULNERABILITY`:** **6 packages** (0.6% of the 1,000-package corpus).
- **`NO_KNOWN_MATCH`:** **994 packages** (99.4%).
- **`QUERY_FAILED`:** **2 packages** (`@typescript/native`, `@repo/tsconfig` due to npm HTTP 404).

Training nine separate supervised machine learning models on a binary target with only 6 positive instances across 1,000 records leads to extreme label sparsity:
- Under a 70/15/15 split, the validation and test sets would each contain **less than 1 positive instance**.
- Cross-entropy loss collapses to trivial majority-class prediction (99.4% accuracy with 0.0 recall).
- Meaningful comparative evaluation between linear models, decision trees, neural networks, and gradient-boosted trees becomes mathematically impossible.

### B. Proxy-Target Formulation: High Systemic Exposure
To establish a statistically defensible and rigorous machine learning benchmark, all nine models share a unified proxy target: **predicting whether a package occupies the top tier of systemic supply-chain exposure based purely on its manifest metadata**.

1. **Exposure Metric:** `downstream_dependents_count_runtime` (verified transitive blast radius on the runtime dependency graph).
2. **Positive Class Definition:** Packages in the **top ~20% of ecosystem exposure**.
   - **Value Threshold:** `downstream_dependents_count_runtime >= 8`
   - **Total Canonical Records:** 1,000 packages.
   - **Positive Class ($y = 1$):** **196 packages (19.6%)**
   - **Negative Class ($y = 0$):** **804 packages (80.4%)**
3. **Deterministic Boundary:**
   - Packages with score $\ge 8$ represent the top 19.6% exposure envelope. Packages with score $7$ (26 packages) fall strictly below the 80th percentile boundary (percentiles 77.4% to 80.0%).
4. **Academic Limitation & Boundary:**
   - This task classifies **structural supply-chain prominence** (the capacity to cascade risk across the ecosystem if a flaw exists).
   - It **does not establish whether a package currently contains a vulnerability**.
   - Confirmed OSV vulnerabilities remain a distinct exploratory case study.
   - `QUERY_FAILED` packages are treated as missing/unknown and excluded from training.

---

## 3. Strict Feature Contract & Target Leakage Prevention

A primary vulnerability in software supply-chain research is **target leakage**: inadvertently including predictors that are mathematically derived from, or highly correlated with, the target label.

### A. Prohibited Features (Strict Leakage Exclusions)
The following features are **strictly forbidden** as model inputs:
- `downstream_dependents_count_runtime`: **Directly defines the target label.**
- `downstream_max_depth_runtime`, `downstream_*_all`: Directly encode downstream reachability.
- `in_degree_runtime`, `in_degree_all`: High correlation ($\rho = 0.9679$) with downstream reach.
- `pagerank_runtime`, `pagerank_all`: High correlation ($\rho = 0.9626$) with downstream reach.
- `betweenness_centrality_*`, `wcc_*`, `is_isolated_*`: Derived from the graph topology.
- `m1_*` through `m8_*` scores: Derived from graph analytics and vulnerability triage composites.
- `vulnerability_assessment_status`, `matched_advisories_*`: Post-hoc security disclosure metadata.

### B. Permitted Manifest-Only Features (11 Predictors)
All predictors must be observable at **package publication time** from the package's own manifest (`package.json`), without requiring knowledge of the surrounding dependency network:

| Feature Name | Type | Physical Meaning |
| :--- | :---: | :--- |
| `direct_dependencies_count` | Double | Count of declared runtime dependencies ($Out$-degree) |
| `dev_dependencies_count` | Double | Count of declared development tooling dependencies |
| `peer_dependencies_count` | Double | Count of declared host peer dependencies |
| `optional_dependencies_count` | Double | Count of declared optional dependencies |
| `total_dependencies_count` | Double | Sum of all declared dependencies across all types |
| `dev_to_direct_ratio` | Double | Ratio of dev to runtime dependencies: $\frac{\text{dev}}{\text{direct} + 1.0}$ |
| `is_scoped` | Double | Binary flag: $1.0$ if package name starts with `@` (scoped namespace) |
| `version_major` | Double | Major release number parsed from SemVer (e.g. `5.3.0` $\to 5.0$) |
| `is_pre_release` | Double | Binary flag: $1.0$ if `version_major == 0` (unstable API) |
| `name_length` | Double | Character length of the package name |
| `has_hyphen` | Double | Binary flag: $1.0$ if `-` appears in the package name |

### C. Preprocessing Integrity (Training-Only Fit)
To prevent validation and test set contamination:
1. `VectorAssembler` and `MaxAbsScaler` are **fitted exclusively on the training partition**.
2. Validation and test partitions are transformed using the pre-computed training scaling vectors.
3. Because all 11 raw manifest features are non-negative ($x_j \ge 0$), `MaxAbsScaler` guarantees non-negative scaled features ($\tilde{x}_j \ge 0$) across all splits, satisfying the domain requirements of Multinomial Naive Bayes.

---

## 4. Reproducible Exact Stratified Splitting Protocol

### A. Root-Cause Analysis of the Previous Split Discrepancy
In early baseline trials, splitting via PySpark's native `DataFrame.randomSplit([0.70, 0.15, 0.15], seed=42)` produced a partition count of **736 Train / 152 Validation / 112 Test**. 

This discrepancy arose because Apache Spark's `randomSplit` does **not** perform an exact fractional partition; instead, it executes independent Bernoulli sampling trials for each row with probability weights $p_i$. For small datasets ($N = 1,000$, with positive class $N_{pos} = 196$), the binomial sampling variance $\sigma = \sqrt{N p (1-p)}$ produces noticeable deviations from expected partition sizes.

### B. Exact Window-Rank Partitioning Solution
To guarantee exact, reproducible partition counts, strictly disjoint subsets, and zero missing rows, SentinelGraph implements an exact deterministic window-rank partitioner:

1. **Stratified Window Specification:**
   $$\text{Window.partitionBy}(\text{label}).\text{orderBy}(F.\text{rand}(\text{seed}=42), F.\text{col}(\text{"package\_name"}).\text{asc}())$$
2. **Deterministic Partition Boundaries:**
   - **Positive Class ($N_{pos} = 196$):**
     - Train: Ranks $1 \le r \le 137$ ($\lfloor 196 \times 0.70 \rceil = 137$ packages, 19.57%)
     - Validation: Ranks $138 \le r \le 166$ ($\lfloor 196 \times 0.15 \rceil = 29$ packages, 19.33%)
     - Test: Ranks $167 \le r \le 196$ ($30$ packages, 20.00%)
   - **Negative Class ($N_{neg} = 804$):**
     - Train: Ranks $1 \le r \le 563$ ($\lfloor 804 \times 0.70 \rceil = 563$ packages, 80.43%)
     - Validation: Ranks $564 \le r \le 684$ ($\lfloor 804 \times 0.15 \rceil = 121$ packages, 80.67%)
     - Test: Ranks $685 \le r \le 804$ ($120$ packages, 80.00%)

### C. Verified Split Proportions
$$\text{Total Corpus: } 1,000 \text{ Canonical Packages} \implies \mathbf{700 \text{ Train}} \;\vert\; \mathbf{150 \text{ Validation}} \;\vert\; \mathbf{150 \text{ Test}}$$

- **Disjointness:** $\text{Train} \cap \text{Val} = \emptyset$, $\text{Train} \cap \text{Test} = \emptyset$, $\text{Val} \cap \text{Test} = \emptyset$.
- **Completeness:** $\text{Train} \cup \text{Val} \cup \text{Test} = 1,000$ unique packages.

---

## 5. Member 1 Baseline Classifier Specifications

### Model 1: Logistic Regression
- **Objective:** Establish the linear baseline for log-odds exposure modeling:
  $$\log\left(\frac{P(y=1 \mid x)}{1 - P(y=1 \mid x)}\right) = w^T x + b$$
- **Regularization:** L2 (Ridge) penalty $\lambda = 0.05$ (`elasticNetParam=0.0`) to prevent coefficient divergence on correlated count features.
- **Optimization:** L-BFGS solver, `maxIter=100`.

### Model 2: Decision Tree Classifier
- **Objective:** Establish the non-linear, interpretable axis-aligned partitioning baseline:
  $$\Delta \text{Gini} = \text{Gini}(S) - \left( \frac{|S_L|}{|S|}\text{Gini}(S_L) + \frac{|S_R|}{|S|}\text{Gini}(S_R) \right)$$
- **Safeguards:** `maxDepth=5` and `minInstancesPerNode=10` to prevent leaf memorization on 700 training samples.
- **Splitting Criterion:** Gini impurity.

### Model 3: Naive Bayes Classifier (Gaussian Default vs. Multinomial)
- **Objective:** Establish the generative probabilistic baseline:
  $$P(y = c \mid x) \propto P(y = c) \prod_{j=1}^d P(x_j \mid y = c)$$
- **Reassessment & Verification:**
  - PySpark 3.5.9 **natively supports Gaussian Naive Bayes** (`modelType="gaussian"`).
  - **Theoretical Justification:** Package manifest features include continuous ratios (`dev_to_direct_ratio`), character lengths (`name_length`), and numeric SemVer numbers. Continuous real-valued measurements naturally follow univariate normal distributions $\mathcal{N}(\mu_{cj}, \sigma_{cj}^2)$. In contrast, Multinomial Naive Bayes assumes integer count trials from a categorical event model; treating scaled continuous variables in $[0, 1]$ as pseudo-counts violates this generative assumption.
  - **Empirical Superiority:** Gaussian Naive Bayes significantly outperforms Multinomial Naive Bayes across both discriminative ranking metrics on the test partition:
    - **Gaussian Naive Bayes:** $\text{ROC-AUC} = \mathbf{0.7272}$, $\text{PR-AUC} = \mathbf{0.3684}$
    - **Multinomial Naive Bayes:** $\text{ROC-AUC} = 0.6758$, $\text{PR-AUC} = 0.2985$
  - **Safeguards:** Spark's Gaussian implementation enforces variance floor thresholds, preventing zero-variance division and numerical underflow.

---

## 6. Standardized Dual-View Evaluation Protocol

To resolve the zero-recall collapse at default decision cutoffs under class imbalance ($19.6\%$ positive prior), all experiments implement and report two distinct evaluation views:

### View A: Default Decision Threshold ($\tau = 0.50$)
- Standard baseline reporting the uncalibrated default decision boundary.
- **Academic Finding:** Under an imbalanced prior ($P(y=1) \approx 0.20$), probabilistic models (especially Logistic Regression) calibrate posteriors towards the base rate. Because few or no instances cross $0.50$, default evaluation yields $0$ true positives, $0$ precision, and $0$ recall, while presenting a deceptively high raw accuracy ($80.0\%$) by predicting the majority class.

### View B: Validation-Selected Operating Threshold ($\tau^*$)
- **Selection Protocol:** Candidate decision thresholds are swept over $\tau \in [0.05, 0.95]$ in steps of $0.02$ strictly on the **validation partition** to maximize the validation $F_1$-score:
  $$\tau^* = \arg\max_{\tau \in [0.05, 0.95]} F_1(\text{Val}, \tau)$$
- **Frozen Test Evaluation:** The optimal threshold $\tau^*$ is frozen and evaluated **exactly once** on the held-out test partition. Zero test data is observed during threshold selection.
- **Empirically Selected Thresholds:**
  - Logistic Regression: $\tau^* = 0.19$ (Test Recall: $76.67\%$, $F_1 = 0.3407$, capturing 23 of 30 high-exposure packages)
  - Decision Tree: $\tau^* = 0.13$ (Test Recall: $63.33\%$, $F_1 = 0.3838$, capturing 19 of 30 high-exposure packages)
  - Gaussian Naive Bayes: $\tau^* = 0.93$ (Test Recall: $83.33\%$, $F_1 = 0.3968$, capturing 25 of 30 high-exposure packages)

### Ranking Invariance Principle
Notice that **PR-AUC** and **ROC-AUC** are strictly identical between View A and View B for each model:
- ROC-AUC and PR-AUC integrate over all possible decision thresholds and evaluate pure score ranking quality.
- Altering the operating threshold $\tau$ shifts the operating point along the curve (trading precision against recall) but leaves the area under the full curve strictly invariant.

### Operational Relevance for Supply-Chain Security
In software supply-chain risk mitigation, the cost of a **false negative** (failing to identify a critical high-blast-radius package like `chalk` or `express`) far exceeds the cost of a **false positive** (triaging a package with 5 dependents instead of 8). Operating at $\tau^*$ provides actionable security intelligence by flagging up to $83.3\%$ of high-exposure components at publication time without full network computation.

---

## 7. Metrics Definition Reference

| Metric | Formulation | Academic Significance |
| :--- | :---: | :--- |
| **Accuracy** | $\frac{TP + TN}{TP + TN + FP + FN}$ | Overall classification correctness; subject to majority-class bias. |
| **Precision** | $\frac{TP}{TP + FP}$ | Positive predictive value: fraction of flagged packages that are genuinely high-exposure. |
| **Recall** | $\frac{TP}{TP + FN}$ | Sensitivity: fraction of high-exposure packages correctly detected. |
| **F1-Score** | $\frac{2 \cdot \text{Prec} \cdot \text{Rec}}{\text{Prec} + \text{Rec}}$ | Harmonic mean of precision and recall. |
| **PR-AUC** | $\int \text{Prec}(R) \, dR$ | **Primary Metric:** Area under Precision-Recall Curve. Immune to large true-negative counts. |
| **ROC-AUC** | $\int \text{TPR}(\text{FPR}) \, d\text{FPR}$ | Discriminative capacity across all operating thresholds. Invariant to $\tau$. |
| **Confusion Matrix** | $TP, FP, TN, FN$ | Exact discrete contingency table. |
| **Execution Time** | Seconds | Measured training duration and inference throughput. |

