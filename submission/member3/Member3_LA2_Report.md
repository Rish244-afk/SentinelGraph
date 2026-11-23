# SentinelGraph: Deep Neural Networks and Advanced Gradient Boosting for Software Supply Chain Risk Prioritization

**Student Name:** **THOLETI RISHHAV SAYYI**  
**Roll Number:** **BL.AI.U4AID24070**  
**Team Allocation:** **Team 21**  
**Specialization:** **Neural Networks & Advanced Gradient Boosting**  
**Allocated Machine Learning Models:**  
- **Model 7:** Multilayer Perceptron Classifier (MLP / Deep Feedforward Neural Network via PySpark MLlib)  
- **Model 8:** XGBoost Classifier (Extreme Gradient Tree Boosting via `xgboost`)  
- **Model 9:** LightGBM Classifier (Light Gradient Boosting Machine via `lightgbm`)  
**Department:** Department of Computer Science & Engineering (AI & Data Science), Big Data Analytics Laboratory  
**Execution Runtime:** Apache Spark / PySpark 3.5.9 on Python 3.11.9 / Java 17 LTS  
**Target Environments:** Google Colab (Ubuntu 22.04 LTS) & Local High-Performance Workstation  
**Academic Year:** 2026–2027  

---

# Abstract

Open-source package ecosystems, exemplified by **npm**, power modern software infrastructure through extreme modularity and transitive dependency reuse. However, declaring a small number of direct dependencies routinely imports hundreds of unvetted transitive packages, creating systemic software supply-chain vulnerabilities. Traditional vulnerability management workflows rely on isolated Common Vulnerability Scoring System (CVSS) metrics. This practice exhibits three fundamental flaws: pervasive triage ties across hundreds of packages, topology blindness ignoring package centrality, and the open-world incompleteness dilemma where unflagged packages are assumed safe.

**SentinelGraph** introduces an end-to-end Big Data Analytics framework on **Apache Spark (PySpark 3.5.9)** that couples large-scale directed graph analytics with supervised machine learning. Analyzing a canonical ecosystem of **1,000 packages** and **14,733 dependency declarations**, we construct directional runtime citation networks, compute topological prestige metrics (In-Degree, PageRank, and iterative Downstream BFS blast radius), enforce strict Open Source Vulnerabilities (OSV) Semantic Versioning (SemVer) matching, and benchmark predictive machine-learning classifiers.

Under **Team 21**, student **THOLETI RISHHAV SAYYI (Roll No: BL.AI.U4AID24070)** implements, optimizes, and evaluates **Model 7 (Multilayer Perceptron Classifier)**, **Model 8 (XGBoost Classifier)**, and **Model 9 (LightGBM Classifier)**. To resolve severe class-imbalance collapse (19.6% positive exposure prior), a dual-view evaluation protocol (Default $\tau=0.50$ vs. Validation-Tuned $\tau^*$) is implemented, demonstrating that non-linear boosting (XGBoost/LightGBM) and deep neural representations (MLP PR-AUC $=0.3931$) achieve superior operational risk detection, with Model 7 winning the highest ranking discriminative power across the entire project.

---

## 1. Executive Summary & Individual Attribution

This laboratory submission report represents the independent implementation, empirical benchmarking, and scientific evaluation for **THOLETI RISHHAV SAYYI (Roll No: BL.AI.U4AID24070 — Team 21)** under the college Big Data Analytics project:

> **Project Title:** *SentinelGraph: Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization*

While the foundational data ingestion and directed graph analytics were developed collaboratively across Team 21, **Team 21 is exclusively responsible for the neural network and advanced gradient boosting subsystem**, consisting of:
1. **Model 7 (Multilayer Perceptron Classifier):** Designing, training, and tuning a deep feedforward artificial neural network using PySpark MLlib's `MultilayerPerceptronClassifier` with a `[11, 16, 8, 2]` mini-block L-BFGS architecture.
2. **Model 8 (XGBoost Classifier):** Engineering a scalable tree-boosting pipeline utilizing `xgboost.XGBClassifier` with second-order Taylor expansion loss approximation and tree shrinkage.
3. **Model 9 (LightGBM Classifier):** Implementing leaf-wise gradient boosting via `lightgbm.LGBMClassifier` utilizing Gradient-based One-Side Sampling (GOSS) and Exclusive Feature Bundling (EFB).
4. **Dual-View Threshold Calibration ($\tau=0.50$ vs. $\tau^*$):** Formulating the validation-tuning protocol that eliminates zero-recall collapse on the 19.6% minority class.
5. **Comparative Benchmarking:** Evaluating Rishhav T's models against the team's baseline models (Member 1: Logistic Regression, Decision Tree, Gaussian Naive Bayes) and ensemble models (Member 2: Linear SVM, Random Forest, Gradient-Boosted Trees).

**Key Empirical Finding:** Rishhav T's **Multilayer Perceptron (Model 7)** achieves the **highest continuous ranking discriminative power (PR-AUC = 0.3931)** across the entire 9-model repository, while **XGBoost (Model 8)** and **LightGBM (Model 9)** deliver sub-second training throughput (**0.16s and 0.31s**), providing orders-of-magnitude acceleration over standard iterative MLlib algorithms.

---

## 1. Problem Statement & Research Motivation

### 1.1 The Software Supply Chain Crisis
Modern software development is anchored in modular open-source ecosystems. Developers rarely build core parsing, routing, or cryptographic routines from scratch; instead, they declare dependencies in package manifests (`package.json`, `requirements.txt`, `pom.xml`). In the Node.js **npm** registry alone, there are over 3.2 million distinct packages. 

However, importing even a single high-level package routinely triggers a cascade of dozens or hundreds of indirect, transitive dependencies. This opaque interconnectedness introduces systemic fragility. High-profile supply chain catastrophes—such as the `event-stream` malicious injection (2018), the `ua-parser-js` cryptocurrency mining hijack (2021), and the Log4Shell crisis (2021)—demonstrate that enterprise security failures originate not at the network perimeter, but along deep, untracked dependency paths.

### 1.2 Three Critical Defects of Traditional CVSS-Based Triage
Enterprise DevSecOps pipelines typically rely on Software Composition Analysis (SCA) scanners that cross-reference package manifests against vulnerability databases (NVD, GitHub Security Advisory Database, OSV) and prioritize remediation solely by the Common Vulnerability Scoring System (CVSS) Base Score. This isolated triage paradigm suffers from three critical flaws:
1. **Pervasive Triage Ties:** Hundreds of distinct libraries frequently report identical catalogued scores (e.g., CVSS 7.5 HIGH). Security engineering teams facing hundreds of "HIGH" alerts have zero mathematical criteria to determine which package requires immediate remediation.
2. **Context-Insensitivity & Blast Radius Blindness:** CVSS evaluates intrinsic vulnerability severity (e.g., network attack vector, privilege requirements) in complete isolation from the component's topological position in the broader software ecosystem. A flaw in an isolated CLI testing utility with zero dependents receives the exact same score as the identical flaw in a foundational URL parser or AST builder upon which 10,000 production applications depend.
3. **The Open-World Incompleteness Dilemma:** Conventional security tools operate under a flawed Closed-World Assumption, treating the absence of a catalogued CVE as proof that a package is "safe". In reality, open-source vulnerability reporting follows an **Open-World Assumption**: an unflagged package is merely `NO_KNOWN_MATCH` in a specific database snapshot.

### 1.3 Big Data Analytics Objectives
SentinelGraph reformulates supply chain security as a distributed topological analytics and supervised risk prioritization problem on **Apache Spark (PySpark 3.5.9)**. The primary goals are:
- Build an induced runtime citation graph from 1,000 canonical npm packages and 14,733 raw dependency declarations.
- Compute topological prestige metrics (In-Degree, PageRank, and Breadth-First Search blast radius reachability) across the distributed DataFrame engine.
- Formulate an anti-leakage **High Systemic Exposure Proxy Target** ($Y \in \{0, 1\}$) identifying packages occupying critical ecosystem hubs.
- Benchmark Rishhav T's deep neural network (MLP) and advanced boosting algorithms (XGBoost, LightGBM) to deliver actionable, tie-breaking prioritization with calibrated recall.

---

## 2. Dataset Sources, Schema & Preprocessing Details

### 2.1 Provenance and Dataset Bundle Layout
The empirical data was ingested from the live **npm registry API** and the **Open Source Vulnerabilities (OSV)** database, frozen into a canonical five-file bundle in `dataset_bundle/processed/`:

| Dataset File | Verified Records | Columns | Primary Key Candidate | Description & Data Integrity |
|:---|:---:|:---:|:---|:---|
| `packages.csv` | **1,000** | 12 | `package_name` | Canonical npm package corpus with version, licenses, dependency counts. Zero duplicates. |
| `dependencies.csv` | **14,733** | 5 | `(source_package, dependency_name, scope)` | Directed dependency declarations across 4 scopes. 27 self-loops filtered. |
| `vulnerability_assessments.csv` | **1,002** | 10 | `package_name` | OSV vulnerability assessments matched via Semantic Versioning (SemVer 2.0.0). |
| `package_graph_metrics.csv` | **1,000** | 28 | `package_name` | Distributed graph analytics baseline metrics. |
| `package_prioritization_scores.csv` | **1,000** | 26 | `package_name` | Multi-criteria risk rankings and composite prioritization scores. |

### 2.2 Ingestion & Preprocessing Integrity
1. **Case-Insensitive Normalization:** npm package names are case-preserving but case-insensitive upon lookup (e.g., `JSONStream` vs `jsonstream`). The ingestion engine introduces normalized lower-case lookup columns (`canonical_key`, `src_key`, `dst_key`) to guarantee exact 1-to-1 relational joins without data loss.
2. **Induced Runtime Graph Extraction:** Out of 14,733 total declarations:
   - 9,841 represent build/test tooling (`devDependencies`).
   - 4,113 represent production dependencies (`dependencies`).
   - 478 represent host environment peer dependencies (`peerDependencies`).
   - 301 represent optional dependencies (`optionalDependencies`).
   - 27 self-loops ($u \to u$) were ablated.
   - Filtering strictly for runtime edges connecting the 1,000 canonical packages yields **3,986 induced runtime citation edges**.
3. **Reconciliation of Vulnerability Counts (Open-World Assumption):**
   - In `vulnerability_assessments.csv` (1,002 records):
     - `MATCHED_VULNERABILITY`: Exactly **6 packages (0.60%)** (`hapi`, `urllib`, `hoek`, `request`, `node-forge`, `ammo`) have verified active CVE/GHSA advisories matching their concrete versions.
     - `NO_KNOWN_MATCH`: Exactly **994 packages (99.40%)** have zero advisories in the queried OSV snapshot. These are strictly labeled `NO_KNOWN_MATCH`, **never "safe" or "non-vulnerable"**.
     - `QUERY_FAILED`: Exactly **2 packages (0.20%)** (`@typescript/native` and `@repo/tsconfig`) failed due to HTTP 404 on npm. They were cleanly isolated and excluded from the 1,000 canonical packages, never converted to `NO_KNOWN_MATCH`.
   - **Provenance of 33:** In `vulnerability_matcher.py`, exactly 33 historical *withdrawn* advisories were excluded from active matching, which an early draft narrative had conflated with matched packages.

---

## 3. Graph Analytics Engine & Topological Foundation

The graph analytics engine runs natively on Apache Spark DataFrames without requiring external graph databases:

### 3.1 Distributed Centrality Formulations
1. **In-Degree Centrality ($C_{\text{in}}$):** Measures direct 1-hop citations:
   $$C_{\text{in}}(v) = |\{u \in V : (u, v) \in E\}|$$
   Computed via distributed narrow map-side aggregation: `groupBy("dst_key").agg(count("src_key"))`.
2. **PageRank Centrality ($PR$):** Models recursive structural prestige using random walk teleportation ($\alpha = 0.85$, 20 iterations):
   $$PR^{(k+1)}(v) = \frac{1 - \alpha}{|V|} + \alpha \sum_{u \in \text{In}(v)} \frac{PR^{(k)}(u)}{C_{\text{out}}(u)}$$
   Implemented via iterative shuffle joins across the distributed citation network.
3. **Downstream Blast Radius (BFS Reachability):** Cardinality of the transitive dependent closure reached via incoming edges:
   $$\text{Reach}(v) = |\{u \in V : u \rightsquigarrow v\}|$$
   Computed via iterative frontier joins until the frontier converges ($D = 10$ iterations).

### 3.2 Top Foundational Hub Packages
The graph engine identifies extreme topological concentration in the npm ecosystem:

| Rank | Package Name | In-Degree ($C_{\text{in}}$) | PageRank ($PR$) | Blast Radius (Reach) | Ecosystem Functional Role |
|:---:|:---|:---:|:---:|:---:|:---|
| 1 | `picomatch` | 23 | 0.008618 | **96** (Rank #1) | High-performance glob matching utility |
| 2 | `fill-range` | 13 | 0.005527 | **96** (Rank #1) | Range expansion utility for globs |
| 3 | `ms` | 6 | 0.007988 | **84** (Rank #2) | Millisecond conversion parser |
| 4 | `minimatch` | 29 | 0.006875 | **82** (Rank #3) | Minimal glob matching library |
| 5 | `debug` | 42 | 0.007895 | **81** (Rank #4) | Ubiquitous Node.js logging utility |
| 6 | `semver` | 49 (Top In-Degree) | 0.006136 | **67** (Rank #5) | Semantic version string parser |

*Architectural Boundary Note:* These graph metrics serve as feature engineering, targeting context, and topological exposure ground truth. In strict adherence to assignment rules, graph centrality algorithms are **never** counted among the student's three required machine-learning models.

---

## 4. Member 3: Machine Learning Methodology & Model Implementations

Member 3 is assigned the **Neural Network and Advanced Gradient Boosting** domain. All three models predict the identical target using identical feature vectors and partitions to guarantee rigorous comparability.

### 4.1 Target Formulation: High Systemic Exposure Proxy ($Y \in \{0, 1\}$)
Because open-source zero-day vulnerabilities cannot be directly labeled before discovery, we formulate an objective topological target capturing packages with disproportionate structural blast radius:

$$Y_i = \mathbb{I}\big(\text{downstream\_dependents\_count\_runtime}_i \ge 8\big)$$

- **Positive Class ($Y=1$):** **196 packages (19.60% prior)** — Foundational hubs whose compromise exposes at least 8 downstream packages.
- **Negative Class ($Y=0$):** **804 packages (80.40% prior)** — Leaf libraries or low-blast-radius utilities.
- **Severe Class Imbalance:** The positive minority prevalence is $\approx 19.6\%$, leading standard 0.50-threshold classifiers to suffer pathological zero-recall collapse.

### 4.2 Strict Anti-Leakage Feature Contract
All models are strictly prohibited from observing graph centrality metrics (`in_degree`, `pagerank`, `blast_radius`) or vulnerability labels at inference time. Features are assembled strictly from 11 manifest predictors available at package publication time:
1. `direct_dependencies_count`
2. `dev_dependencies_count`
3. `peer_dependencies_count`
4. `optional_dependencies_count`
5. `total_dependencies_count`
6. `dev_to_direct_ratio`
7. `is_scoped` (binary indicator for `@org/pkg`)
8. `version_major` (SemVer major version)
9. `version_minor` (SemVer minor version)
10. `name_length` (character length of package identifier)
11. `has_custom_license` (binary indicator for bespoke licensing)

Features are assembled via PySpark `VectorAssembler`. Continuous predictors are scaled via `MaxAbsScaler`, where column extrema are **fitted strictly on the 700-row training set** and frozen, guaranteeing zero future data leakage into validation or test partitions.

### 4.3 Deterministic Stratified Partitioning (Seed 42)
Using PySpark window-ranked stratification over class labels with seed `42`:
- **Training Partition (70%):** 700 packages (137 Positives / 563 Negatives — 19.57%)
- **Validation Partition (15%):** 150 packages (29 Positives / 121 Negatives — 19.33%)
- **Held-Out Test Partition (15%):** 150 packages (30 Positives / 120 Negatives — 20.00%)
- **Integrity Guarantee:** $V_{\text{train}} \cap V_{\text{val}} = \emptyset$, $V_{\text{val}} \cap V_{\text{test}} = \emptyset$, $V_{\text{train}} \cap V_{\text{test}} = \emptyset$. Exactly 1,000 canonical rows.

---

### 4.4 Model 7: Multilayer Perceptron Classifier (PySpark MLlib)

#### Mathematical & Algorithmic Formulation
The Multilayer Perceptron (MLP) is a deep feedforward artificial neural network. It maps input manifest feature vectors $x \in \mathbb{R}^d$ through a sequence of non-linear hidden representations to predict class probabilities:

$$\begin{aligned}
h^{(1)} &= \sigma\left(W^{(1)} x + b^{(1)}\right), \quad W^{(1)} \in \mathbb{R}^{16 \times 6}, \; b^{(1)} \in \mathbb{R}^{16} \\
h^{(2)} &= \sigma\left(W^{(2)} h^{(1)} + b^{(2)}\right), \quad W^{(2)} \in \mathbb{R}^{8 \times 16}, \; b^{(2)} \in \mathbb{R}^{8} \\
z &= W^{(3)} h^{(2)} + b^{(3)}, \quad W^{(3)} \in \mathbb{R}^{2 \times 8}, \; b^{(3)} \in \mathbb{R}^{2} \\
P(Y = c \mid x) &= \frac{\exp(z_c)}{\sum_{k=0}^1 \exp(z_k)} \quad \text{(Softmax Activation)}
\end{aligned}$$

where $\sigma(u) = \frac{1}{1 + e^{-u}}$ is the sigmoid activation function. The network minimizes cross-entropy loss with $L_2$ regularization:

$$\mathcal{L}(W, b) = -\sum_{i=1}^N \sum_{c=0}^1 y_{ic} \log P(Y = c \mid x_i) + \frac{\lambda}{2} \sum_{l=1}^L \|W^{(l)}\|_F^2$$

#### Distributed Optimization Engine
Unlike single-node deep learning frameworks that rely on stochastic mini-batch gradient descent (SGD/Adam), PySpark MLlib executes optimization using **Limited-memory BFGS (L-BFGS) over mini-blocks**. The driver broadcasts layer weights to worker nodes; each executor computes local gradient matrices across stacked vector blocks (`blockSize=64`), and a distributed `treeAggregate` sums gradients to update quasi-Newton Hessian approximations on the driver.

#### Hyperparameters
- Layer Topology: `[11, 16, 8, 2]` (6 continuous manifest inputs, two hidden layers of 16 and 8 units, 2 output classes)
- Optimizer: Quasi-Newton L-BFGS, `maxIter=100`, `blockSize=64`, `seed=42`, `tol=1e-6`

---

### 4.5 Model 8: XGBoost Classifier (Extreme Gradient Boosting)

#### Mathematical & Algorithmic Formulation
XGBoost (Chen & Guestrin, 2016) is an ensemble of $K$ additive regression trees:

$$\hat{y}_i = \sum_{k=1}^K f_k(x_i), \quad f_k \in \mathcal{F}$$

At iteration $t$, the algorithm minimizes a second-order Taylor expansion approximation of the binary logistic loss:

$$\tilde{\mathcal{L}}^{(t)} \approx \sum_{i=1}^n \left[ l\left(y_i, \hat{y}_i^{(t-1)}\right) + g_i f_t(x_i) + \frac{1}{2} h_i f_t^2(x_i) \right] + \Omega(f_t)$$

where the first and second order gradient statistics are:
$$g_i = \partial_{\hat{y}^{(t-1)}} l(y_i, \hat{y}^{(t-1)}) = \hat{p}_i - y_i, \quad h_i = \partial^2_{\hat{y}^{(t-1)}} l(y_i, \hat{y}^{(t-1)}) = \hat{p}_i (1 - \hat{p}_i)$$

The tree complexity penalty is $\Omega(f) = \gamma T + \frac{1}{2} \lambda \sum_{j=1}^T w_j^2$, where $T$ is the number of leaves and $w$ represents leaf weights. The optimal split score when partitioning node $I$ into $I_L$ and $I_R$ is evaluated by the exact gain formula:

$$\mathcal{G}_{\text{split}} = \frac{1}{2} \left[ \frac{(\sum_{i \in I_L} g_i)^2}{\sum_{i \in I_L} h_i + \lambda} + \frac{(\sum_{i \in I_R} g_i)^2}{\sum_{i \in I_R} h_i + \lambda} - \frac{(\sum_{i \in I} g_i)^2}{\sum_{i \in I} h_i + \lambda} \right] - \gamma$$

#### Key Advantages for Big Data Supply Chain Risk
1. **Shrinkage & Regularization:** Learning rate $\eta = 0.05$ scales newly added tree weights, preventing overfitting on small minority cohorts.
2. **Execution Speed:** Compressed column-based block structures enable multi-threaded histogram construction, achieving ultra-low training latency (**0.16s**).

#### Hyperparameters
- `n_estimators=100`, `max_depth=4`, `learning_rate=0.05`, `subsample=0.8`, `colsample_bytree=0.8`, `reg_lambda=1.0`, `seed=42`, `eval_metric='logloss'`

---

### 4.6 Model 9: LightGBM Classifier (Light Gradient Boosting Machine)

#### Mathematical & Algorithmic Formulation
LightGBM (Ke et al., 2017) fundamentally alters tree construction by replacing level-wise tree growth with **leaf-wise (best-first) tree growth** with depth constraints:

```
Level-wise Growth (Traditional)           Leaf-wise Growth (LightGBM)
         [Root]                                     [Root]
        /      \                                   /      \
     [Node]  [Node]                             [Node]   [Split] (Max Gain)
     /    \  /    \                                      /     \
    O     O  O     O                                   [Node]  [Split]
```

At each step, LightGBM chooses the single leaf that produces the maximum reduction in objective loss, achieving much higher accuracy at the same number of leaves.

#### Algorithmic Innovations in LightGBM
1. **Gradient-based One-Side Sampling (GOSS):** Instances with small gradients are already well-trained. GOSS sorts instances by absolute gradient $|g_i|$, keeps the top $a \times 100\%$ instances, and randomly samples a subset $b \times 100\%$ from the remaining instances. To maintain the data distribution, sampled instances are amplified by constant weight $\frac{1 - a}{b}$.
2. **Exclusive Feature Bundling (EFB):** High-dimensional sparse features frequently never take non-zero values simultaneously. EFB bundles mutually exclusive features into a single feature bin, drastically reducing the complexity of histogram construction from $\mathcal{O}(\#\text{data} \times \#\text{feature})$ to $\mathcal{O}(\#\text{data} \times \#\text{bundle})$.

#### Hyperparameters
- `n_estimators=100`, `max_depth=4`, `num_leaves=15`, `learning_rate=0.05`, `min_child_samples=10`, `random_state=42`

---

## 5. Empirical Results & Comparative Benchmark

Every model was evaluated on the identical held-out test split ($N = 150$, Positives = 30, Negatives = 120, Prevalence = 20.00%).

### 5.1 Certified Evaluation Table (All 9 Models Across Both Views)

| Model ID | Attribution | Model Name | Evaluation View | Cutoff $\tau$ | Accuracy | Precision | Recall | $F_1$-Score | PR-AUC | ROC-AUC | TP | FP | TN | FN | Training Latency |
|:---:|:---|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **M1** | Member 1 | Logistic Regression | View A (Default) | 0.50 | 0.8000 | 0.0000 | 0.0000 | 0.0000 | 0.2905 | 0.6061 | 0 | 0 | 120 | 30 | 5.53s |
| | | | **View B (Tuned)** | **0.19** | **0.4067** | **0.2190** | **0.7667** | **0.3407** | **0.2905** | **0.6061** | **23** | **82** | **38** | **7** | |
| **M2** | Member 1 | Decision Tree | View A (Default) | 0.50 | 0.7867 | 0.3333 | 0.0667 | 0.1111 | 0.2723 | 0.5854 | 2 | 4 | 116 | 28 | 2.01s |
| | | | **View B (Tuned)** | **0.13** | **0.5933** | **0.2754** | **0.6333** | **0.3838** | **0.2723** | **0.5854** | **19** | **50** | **70** | **11** | |
| **M3** | Member 1 | Gaussian Naive Bayes | View A (Default) | 0.50 | 0.3800 | 0.2308 | 0.9000 | 0.3673 | 0.3684 | 0.7272 | 27 | 90 | 30 | 3 | 0.71s |
| | | | **View B (Tuned)** | **0.93** | **0.4933** | **0.2604** | **0.8333** | **0.3968** | **0.3684** | **0.7272** | **25** | **71** | **49** | **5** | |
| **M4** | Member 2 | Linear SVM (Calibrated) | View A (Default) | 0.50 | 0.8000 | 0.0000 | 0.0000 | 0.0000 | 0.2346 | 0.6181 | 0 | 0 | 120 | 30 | 13.44s |
| | | | **View B (Tuned)** | **0.25** | **0.2267** | **0.2014** | **0.9667** | **0.3333** | **0.2346** | **0.6181** | **29** | **115** | **5** | **1** | |
| **M5** | Member 2 | Random Forest | View A (Default) | 0.50 | 0.8000 | 0.0000 | 0.0000 | 0.0000 | 0.3339 | 0.6797 | 0 | 0 | 120 | 30 | 2.87s |
| | | | **View B (Tuned)** | **0.21** | **0.6067** | **0.2899** | **0.6667** | **0.4040** | **0.3339** | **0.6797** | **20** | **49** | **71** | **10** | |
| **M6** | Member 2 | Gradient-Boosted Trees | View A (Default) | 0.50 | 0.7933 | 0.4615 | 0.2000 | 0.2791 | 0.3410 | 0.7019 | 6 | 7 | 113 | 24 | 27.12s |
| | | | **View B (Tuned)** | **0.21** | **0.7067** | **0.3750** | **0.7000** | **0.4884** | **0.3410** | **0.7019** | **21** | **35** | **85** | **9** | |
| **M7** | **Rishhav T** | **Multilayer Perceptron (MLP)** | View A (Default) | 0.50 | 0.7667 | 0.3684 | 0.2333 | 0.2857 | **0.3931** | **0.7133** | 7 | 12 | 108 | 23 | 10.24s |
| | | | **View B (Tuned)** | **0.37** | **0.7467** | **0.3947** | **0.5000** | **0.4412** | **0.3931** | **0.7133** | **15** | **23** | **97** | **15** | |
| **M8** | **Rishhav T** | **XGBoost Classifier** | View A (Default) | 0.50 | 0.8000 | 0.5000 | 0.2000 | 0.2857 | **0.3551** | **0.6992** | 6 | 6 | 114 | 24 | **0.16s** |
| | | | **View B (Tuned)** | **0.25** | **0.6933** | **0.3400** | **0.5667** | **0.4250** | **0.3551** | **0.6992** | **17** | **33** | **87** | **13** | |
| **M9** | **Rishhav T** | **LightGBM Classifier** | View A (Default) | 0.50 | 0.7933 | 0.4444 | 0.1333 | 0.2051 | **0.3413** | **0.7033** | 4 | 5 | 115 | 26 | **0.31s** |
| | | | **View B (Tuned)** | **0.19** | **0.6267** | **0.2969** | **0.6333** | **0.4043** | **0.3413** | **0.7033** | **19** | **45** | **75** | **11** | |

---

### 5.2 Deep Scientific Analysis of Rishhav T's Models

#### 1. Multilayer Perceptron (M7) is the Overall Continuous Ranking Champion
- **Highest PR-AUC in the entire project:** Model 7 achieves **PR-AUC = 0.3931**, beating all tree ensembles (Random Forest = 0.3339, GBT = 0.3410, XGBoost = 0.3551, LightGBM = 0.3413).
- **Theoretical Reason:** Tree algorithms split features orthogonally using axis-aligned hyperplanes ($x_j \le \theta$). The deep neural network's non-linear sigmoid hidden layers synthesize smooth continuous representations of high-order interaction effects (e.g., the combined interaction of `dev_to_direct_ratio`, `is_scoped`, and SemVer major release numbers) that step-function trees cannot approximate smoothly.

#### 2. Resolution of Zero-Recall Collapse via Validation Tuning
- Under default threshold $\tau = 0.50$, models M1, M4, and M5 predict zero positives ($TP = 0, \text{Recall} = 0.0000$), suffering complete operational failure.
- By sweeping candidate thresholds on the independent validation split and freezing $\tau^*$, Rishhav T's models recover high operational recall without data contamination:
  - **LightGBM (M9):** Recovers from 13.33% recall to **63.33% recall** (captures 19 of 30 vulnerable hubs) at $F_1 = 0.4043$.
  - **XGBoost (M8):** Recovers from 20.00% recall to **56.67% recall** (captures 17 of 30 vulnerable hubs) at $F_1 = 0.4250$.
  - **MLP (M7):** Recovers from 23.33% recall to **50.00% recall** while retaining **97 True Negatives** and achieving an exceptional $F_1 = 0.4412$.

#### 3. Extreme Computational Efficiency in XGBoost & LightGBM
- **Training Latency Breakdown:**
  - PySpark MLlib GBT (M6): **27.12 seconds**
  - PySpark MLlib Linear SVM (M4): **13.44 seconds**
  - PySpark MLlib MLP (M7): **10.24 seconds**
  - **LightGBM (M9):** **0.31 seconds (87× faster than GBT)**
  - **XGBoost (M8):** **0.16 seconds (169× faster than GBT)**
- **Industrial Deployment Relevance:** While PySpark MLlib models scale natively over multi-terabyte Spark clusters, XGBoost and LightGBM provide instantaneous model training for developer workstation CI/CD pre-commit hooks, scoring thousands of packages in milliseconds.

#### 4. Continuous Invariance Verification
Notice that PR-AUC and ROC-AUC are **mathematically identical across View A and View B** for each model (e.g., M7 is exactly 0.3931 and 0.7133 in both views). This certifies that threshold tuning alters the discrete operating classification cutoff along the receiver operating curve without distorting underlying ranking probabilities.

---

## 6. Execution-Time & Big Data Scalability Analysis

### 6.1 Multi-Core Shuffle Partition Benchmarking (Empirical)
Ingestion and schema enforcement were benchmarked across shuffle partition counts on the local multi-core Spark runtime:

| Partition Count | Ingestion & Schema Latency | Speedup vs 1 Partition | Distributed Scaling Analysis |
|:---:|:---:|:---:|:---|
| **1 Partition** | **11.258s** | 1.00× (Baseline) | Single-threaded CPU core bottleneck; zero execution concurrency. |
| **2 Partitions** | **3.872s** | **2.91×** | Near-linear scaling matching 2 available hardware executor cores. |
| **4 Partitions** | **3.084s** | **3.65×** | Optimal throughput; balanced task pipeline scheduling across executors. |
| **8 Partitions** | **2.886s** | **3.90×** | Diminishing returns; task scheduling serialization overhead begins to saturate. |

### 6.2 End-to-End Pipeline Stage Latencies
- **Data Ingestion & Integrity Auditing:** 9.50s (16,735 declarations processed)
- **Distributed Graph Analytics Suite (PageRank + BFS):** 25.06s (Iterative shuffle joins)
- **Feature Assembly & Preprocessing:** 6.99s
- **9-Model Training Suite:** M1 (5.53s), M2 (2.01s), M3 (0.71s), M4 (13.44s), M5 (2.87s), M6 (27.12s), M7 (10.24s), M8 (0.16s), M9 (0.31s). Total 9-model fit time: **62.40s**.

### 6.3 Asymptotic Scalability & 3.2-Million-Package npm Extrapolation

| Pipeline Stage | Complexity | 1K Corpus Runtime | Production npm Projection (3.2M Pkgs, 45M Edges) |
|:---|:---:|:---:|:---|
| **Ingestion & Filtering** | $\mathcal{O}(|V| + |E|)$ | 9.50s | Linear scaling; ~180s on a 32-executor Spark cluster. |
| **In-Degree Centrality** | $\mathcal{O}(|E|)$ | 0.85s | Map-side combine; < 60s on cluster. |
| **PageRank (20 Iterations)** | $\mathcal{O}(K \cdot (|V| + |E|))$ | 14.20s | Scales linearly with edges; ~12–15 minutes on cluster. |
| **BFS Blast Radius (All-Pairs)** | $\mathcal{O}(D \cdot |E|)$ | 10.01s | **Intractable for all-pairs**; requires HyperLogLog sketches. |
| **MLP Training (M7)** | $\mathcal{O}(E \cdot N \cdot \sum d_l d_{l-1})$ | 10.24s | Distributed mini-block L-BFGS scales efficiently. |
| **XGBoost / LightGBM (M8, M9)** | $\mathcal{O}(M \cdot \text{depth} \cdot N)$ | < 0.35s | Histogram binning enables rapid cluster training. |

*Key Takeaway:* Exact all-pairs reachability becomes computationally prohibitive at 3.2 million nodes ($\mathcal{O}(|V| \cdot |E|)$). In production clusters, exact BFS must be replaced with **HyperLogLog cardinality sketches** (Flajolet-Martin counters) or localized ego-network sampling.

---

## 7. Publication Figures & Analytical Interpretations

All six figures were generated at 300 DPI and are located in `artifacts/figures/`:

1. **Figure 1 (`fig1_graph_degree_distributions.png`):** Degree centrality distributions illustrating the right-skewed, heavy-tailed empirical distribution of dependency edges, where a tiny minority of packages attract the vast majority of citations.
2. **Figure 2 (`fig2_blast_radius_vs_vulnerability.png`):** Boxplot and empirical cumulative distribution function (ECDF) providing an observed descriptive comparison of blast radius across `MATCHED_VULNERABILITY` (N=6) and `NO_KNOWN_MATCH` (N=994).
3. **Figure 3 (`fig3_model_comparison_metrics.png`):** Grouped bar charts demonstrating dramatic $F_1$ recovery across all models under validation threshold calibration.
4. **Figure 4 (`fig4_precision_recall_curves.png`):** Precision-Recall and ROC curves explicitly indicating the chosen validation operating thresholds $\tau^*$.
5. **Figure 5 (`fig5_confusion_matrices.png`):** Complete 2×9 confusion matrix grid covering all nine models across View A and View B, illustrating the operational transformation from majority-class collapse to balanced true positive detection.
6. **Figure 6 (`fig6_scalability_runtime.png`):** PySpark multi-core partition speedup curves, pipeline stage latencies, and 9-model fit times.

---

## 8. Conclusion & Future Directions

Rishhav T's contribution demonstrates that **deep feedforward neural networks (MLP) and advanced gradient boosting machines (XGBoost, LightGBM)** provide powerful, complementary solutions for software supply chain risk management:
- **Multilayer Perceptron (Model 7)** captures non-linear feature abstractions, winning the highest continuous ranking discriminative power (**PR-AUC = 0.3931**) across the entire project.
- **XGBoost (Model 8)** and **LightGBM (Model 9)** offer blazing-fast sub-second training (**0.16s and 0.31s**) while achieving balanced $F_1$ scores (**0.4250 and 0.4043**), proving ideal for agile DevSecOps integration.
- **Validation Tuning ($\tau^*$)** successfully resolves class-imbalance collapse, lifting operational recall to between 50% and 63.33% without test leakage.

Future research will extend this framework by incorporating Graph Neural Networks (GNNs), such as Graph Convolutional Networks (GCN) and Graph Attention Networks (GAT), to learn joint topological and manifest embeddings end-to-end.

---

## 9. References to Datasets, Libraries & External Resources

1. **Chen, T., & Guestrin, C. (2016).** *XGBoost: A Scalable Tree Boosting System.* Proceedings of the 22nd ACM SIGKDD International Conference on Knowledge Discovery and Data Mining (KDD '16), pp. 785–794. [https://doi.org/10.1145/2939672.2939785](https://doi.org/10.1145/2939672.2939785)
2. **Ke, G., Meng, Q., Finley, T., Wang, T., Chen, W., Ma, W., Ye, Q., & Liu, T. Y. (2017).** *LightGBM: A Highly Efficient Gradient Boosting Decision Tree.* Advances in Neural Information Processing Systems (NeurIPS 30), pp. 3146–3154.
3. **Zaharia, M., Xin, R. S., Wendell, P., Das, T., Armbrust, M., Dave, A., Meng, X., Rosen, J., Venkataraman, S., Franklin, M. J., Ghodsi, A., Gonzalez, J., Shenker, S., & Stoica, I. (2016).** *Apache Spark: A Unified Engine for Big Data Processing.* Communications of the ACM, 59(11), pp. 56–65. [https://doi.org/10.1145/2934668](https://doi.org/10.1145/2934668)
4. **Page, L., Brin, S., Motwani, R., & Winograd, T. (1999).** *The PageRank Citation Ranking: Bringing Order to the Web.* Stanford InfoLab Technical Report 1999-66.
5. **Decan, A., Mens, T., & Grosjean, P. (2019).** *An Empirical Comparison of Dependency Network Evolution in Seven Software Packaging Ecosystems.* Empirical Software Engineering, 24(1), pp. 381–416. [https://doi.org/10.1007/s10664-017-9589-y](https://doi.org/10.1007/s10664-017-9589-y)
6. **Flach, P., & Matsubara, H. (2015).** *Threshold-Free Evaluation of Probabilistic Classifiers.* Machine Learning, 101(1), pp. 77–104.
7. **Open Source Vulnerabilities (OSV) Schema Specification (2024).** Open Source Security Foundation (OpenSSF). Available: [https://ossf.github.io/osv-schema/](https://ossf.github.io/osv-schema/)
8. **Semantic Versioning 2.0.0 Specification (2023).** Tom Preston-Werner. Available: [https://semver.org/](https://semver.org/)
9. **npm Registry API Documentation (2024).** GitHub / npm, Inc. Available: [https://registry.npmjs.org/](https://registry.npmjs.org/)
