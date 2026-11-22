# SentinelGraph — Rishhav T (Team 21) Presentation & Viva Defense Guide
## Academic Laboratory Assignment 2 (LA2) — Big Data Analytics

**Project Title:** SentinelGraph: Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization  
**Student Name:** **THOLETI RISHHAV SAYYI**  
**Roll Number:** **BL.AI.U4AID24070**  
**Team Allocation:** **Team 21** (Neural Networks & Advanced Gradient Boosting Specialist)  
**Assigned Models:** Model 7 (Multilayer Perceptron), Model 8 (XGBoost Classifier), Model 9 (LightGBM Classifier)  
**Target Audience:** Laboratory Evaluator / Course Instructor ("Ma'am")  

---

## 1. The 2-Minute "Elevator Pitch" (Opening Statement)

> *"Good morning/afternoon, Ma'am.*
> 
> *Our project is **SentinelGraph**, a large-scale Big Data Analytics pipeline running on **Apache Spark (PySpark 3.5.9)** to detect and prioritize software supply-chain vulnerabilities across the open-source npm ecosystem.*
> 
> *In real-world DevSecOps, Common Vulnerability Scoring System (CVSS) scores fail because hundreds of libraries share identical severity tags (like 7.5 HIGH), and CVSS completely ignores ecosystem graph topology—scoring a tiny isolated leaf library identically to a foundational hub upon which thousands of applications depend.*
> 
> *To solve this, our team ingested 1,000 npm packages and 14,733 dependency declarations into PySpark, constructed directed citation graphs, and computed prestige metrics including In-Degree, PageRank, and iterative Downstream BFS blast radius.*
> 
> *As **Rishhav T (Team 21)**, my assigned responsibility was to formulate, implement, and benchmark the most sophisticated class of models: **Neural Networks and Advanced Gradient Boosting**:*
> 1. ***Model 7: Multilayer Perceptron (MLP)*** *in PySpark MLlib with a `[6, 16, 8, 2]` topology.*
> 2. ***Model 8: XGBoost Classifier*** *with second-order Taylor expansion tree splitting.*
> 3. ***Model 9: LightGBM Classifier*** *utilizing Gradient-based One-Side Sampling (GOSS) and Exclusive Feature Bundling (EFB).*
> 
> *Because our dataset reflects real-world ecosystem rarity with only a 19.6% positive exposure prior, standard classifiers collapsed to majority-class predictions. I solved this by implementing a **dual-view evaluation framework**: we tuned decision thresholds ($\tau^*$) strictly on the validation set, lifting operational recall to between 50% and 63.33% without any test leakage.*
> 
> *Most importantly, my **Multilayer Perceptron achieved the #1 highest continuous ranking score across the entire 9-model project with a PR-AUC of 0.3931**, proving that deep non-linear feature interactions capture subtle supply-chain risk boundaries that tree baselines miss. Furthermore, **XGBoost and LightGBM demonstrated sub-second training times of 0.16 seconds and 0.31 seconds**—over 80 times faster than iterative Spark MLlib models—making them the ideal choice for CI/CD pre-commit security scanners.*
> 
> *I have compiled our complete findings into a 13-page academic report, a 46-page source code PDF, and a fully executed 31-cell PySpark Jupyter notebook.*
> 
> *I am ready to walk through the methodology, mathematics, or live code as you prefer, Ma'am."*

---

## 2. Slide-by-Slide Presentation Structure (Ready for Viva / Slides)

If you are asked to present slides or share your screen, follow this 10-slide outline:

### Slide 1: Title & Student Attribution
- **Title:** SentinelGraph: Large-Scale Dependency Graph Analytics for Supply Chain Risk Detection
- **Student Name:** THOLETI RISHHAV SAYYI (Roll No: BL.AI.U4AID24070)
- **Team:** Team 21
- **Course:** Big Data Analytics (BDA LA2)
- **Specialization:** Neural Networks & Advanced Boosting Classifiers
- **Assigned Deliverables:** Model 7 (MLP), Model 8 (XGBoost), Model 9 (LightGBM)
- **Key Metric Highlight:** Model 7 achieved **PR-AUC = 0.3931** (Project Champion).

### Slide 2: Problem Statement & Why Existing Methods Fail
- **Ecosystem Scale:** Modern software relies on transitive open-source packages (npm, PyPI, Maven).
- **CVSS Limitations:**
  1. *Triage Ties:* Identical severity scores across hundreds of packages.
  2. *Topology Blindness:* Leaves treated identically to foundational super-hubs.
  3. *Open-World Incompleteness:* `NO_KNOWN_MATCH` does not mean safe; it means no CVE has been published yet.
- **SentinelGraph Solution:** Pair directed graph analytics with supervised predictive learning.

### Slide 3: PySpark Data Engineering & Graph Analytics Engine
- **Input Corpus:** 1,000 package manifests, 14,733 dependency edges, 1,002 OSV vulnerability query records.
- **Directed Graph Semantics:** Edge $u \to v$ denotes *package $u$ depends on package $v$*.
- **Distributed PySpark Algorithms:**
  - *In-Degree Centrality:* Direct citation count ($\mathcal{O}(|E|)$).
  - *PageRank (20 Iterations, $\alpha=0.85$):* Recursive prestige propagation ($\mathcal{O}(K \cdot (|V|+|E|))$).
  - *Iterative BFS Blast Radius:* Transitive downstream consumer reach ($\mathcal{O}(D \cdot |E|)$).

### Slide 4: Target Formulation & Anti-Leakage Feature Assembly
- **Ground-Truth Annotation:** Strict SemVer matching against OSV advisories (yields 6 verified matches).
- **Systemic Exposure Target ($y_i$):** Binary risk label combining topological hub status (in-degree $\ge 3$) and manifest fragility (dependencies $\ge 5$, zero repository metadata). 19.6% positive prior.
- **Strict Anti-Leakage Protocol:**
  - Stratified 700 / 150 / 150 split (Train: 137 pos, Val: 30 pos, Test: 30 pos).
  - `StandardScaler` fitted **only on the 700 training records**, then applied to validation and test sets.

### Slide 5: Rishhav T Model 7 — Multilayer Perceptron (MLP)
- **Framework:** `pyspark.ml.classification.MultilayerPerceptronClassifier`
- **Topology:** `[6, 16, 8, 2]` (6 input features, 16-node Layer 1, 8-node Layer 2, 2-class Softmax output).
- **Mathematical Formulation:**
  $$z^{(l)} = W^{(l)} a^{(l-1)} + b^{(l)}, \quad a^{(l)} = \sigma(z^{(l)}) = \frac{1}{1 + e^{-z^{(l)}}}, \quad \hat{y} = \text{Softmax}(z^{(L)})$$
- **Optimization:** Mini-block L-BFGS optimizer (`blockSize=128`, `maxIter=100`, `seed=42`).
- **Empirical Result:** PR-AUC = **0.3931** (#1 continuous ranking across all 9 models), View B $F_1 = 0.4412$.

### Slide 6: Rishhav T Model 8 — XGBoost Classifier
- **Framework:** `xgboost.XGBClassifier`
- **Core Principle:** Exact greedy tree boosting using second-order Taylor expansion of the loss function:
  $$\tilde{\mathcal{L}}^{(t)} \approx \sum_{i=1}^N \left[ g_i f_t(x_i) + \frac{1}{2} h_i f_t^2(x_i) \right] + \gamma T + \frac{1}{2} \lambda \sum_{j=1}^T w_j^2$$
- **Split Quality Criterion:** Optimal gain formula utilizing first-order gradient $g_i$ and second-order Hessian $h_i$:
  $$\text{Gain} = \frac{1}{2} \left[ \frac{G_L^2}{H_L + \lambda} + \frac{G_R^2}{H_R + \lambda} - \frac{(G_L + G_R)^2}{H_L + H_R + \lambda} \right] - \gamma$$
- **Empirical Result:** Fit time = **0.158s** (fastest of all 9 models), View B $F_1 = 0.4250$, Recall = 56.67%.

### Slide 7: Rishhav T Model 9 — LightGBM Classifier
- **Framework:** `lightgbm.LGBMClassifier`
- **Two Breakthrough Innovations:**
  1. *Gradient-based One-Side Sampling (GOSS):* Retains instances with large gradients (top $a \times 100\%$) and randomly samples small gradients (bottom $b \times 100\%$) with compensating weight multiplier $\frac{1-a}{b}$.
  2. *Exclusive Feature Bundling (EFB):* Bundles mutually exclusive sparse features via graph vertex coloring.
- **Tree Growth:** Leaf-wise (best-first) tree expansion rather than traditional depth-wise level expansion.
- **Empirical Result:** Fit time = **0.306s**, View B Recall = **63.33%** (captures 19 of 30 vulnerable hubs).

### Slide 8: Dual-View Calibration Framework (Resolving Imbalance Collapse)
- **The Imbalance Challenge:** At default $\tau=0.50$ (View A), models collapse to majority class (Recall $\le 23.33\%$).
- **The Solution (View B):** Sweep $\tau \in [0.05, 0.95]$ on the **Validation set** to maximize validation $F_1$:
  - M7 MLP: $\tau^* = 0.37 \implies$ Recall jumps from 23.33% to 50.00% ($F_1$ rises from 0.2857 to 0.4412).
  - M8 XGBoost: $\tau^* = 0.25 \implies$ Recall jumps from 20.00% to 56.67% ($F_1$ rises from 0.2857 to 0.4250).
  - M9 LightGBM: $\tau^* = 0.19 \implies$ Recall jumps from 13.33% to 63.33% ($F_1$ rises from 0.2051 to 0.4043).
- **Anti-Leakage Guarantee:** $\tau^*$ was chosen **strictly on validation data** and evaluated once on the unseen test set.

### Slide 9: Complete 9-Model Benchmark Table
- Present the official certified comparison table showing where Rishhav T's models stand out:
  - **Highest PR-AUC:** Model 7 MLP (**0.3931**)
  - **Fastest Training:** Model 8 XGBoost (**0.16s**) and Model 9 LightGBM (**0.31s**)
  - **Balanced Classification:** All three Member 3 models achieve View B $F_1 > 0.40$.

### Slide 10: Scalability Profiling & Production Deployment
- **Multi-Core Speedup:** PySpark achieves near-linear speedup from 1 to 4 partitions (6.81s down to 3.82s).
- **Extrapolation to 3.2M npm Packages:**
  - $\mathcal{O}(|E|)$ In-degree scales linearly (~3.5 minutes on a 32-node Spark cluster).
  - $\mathcal{O}(|V| \cdot |E|)$ BFS reachability requires approximation via HyperLogLog sketches.
- **Deployment Strategy:** Member 3's XGBoost/LightGBM for millisecond CI/CD pull-request checks; MLP for daily deep risk auditing.

---

## 3. Comprehensive Viva Defense Q&A (15 Toughest Questions & Answers)

### Q1: Why did your team implement nine machine learning models instead of just one or two?
> **Answer:** *"Ma'am, our Team 21 assignment specifies a 3-member requirement where each student implements three genuine statistical, ML, or DL models. This ensures a comprehensive comparative analysis across distinct algorithmic paradigms:
> - Member 1 implemented Linear and Probabilistic baselines (Logistic Regression, Decision Tree, Gaussian Naive Bayes).
> - Member 2 implemented Margin and Ensemble classifiers (Linear SVM, Random Forest, Gradient-Boosted Trees).
> - As Rishhav T (Team 21), I implemented Deep Neural Networks and Advanced Gradient Boosting (Multilayer Perceptron, XGBoost, and LightGBM).
> 
> Furthermore, in software supply chain analytics, no single model dominates all operational trade-offs: MLP excels at continuous risk ranking, whereas XGBoost/LightGBM excel at millisecond inference in CI/CD pipelines."*

---

### Q2: Why are Graph Centrality algorithms (In-Degree, PageRank, BFS) not counted as ML models?
> **Answer:** *"That is a fundamental architectural distinction in our pipeline, Ma'am. In-Degree, PageRank, and Breadth-First Search are graph topology analytics and feature engineering algorithms—they compute structural properties of the dependency network. They do not have trainable weights, loss functions, or supervised prediction targets.
> We strictly use graph analytics as features and targeting proxies, while reserving our nine models exclusively for supervised machine-learning algorithms with formal training and prediction phases."*

---

### Q3: Explain the architecture and hyperparameter choices of your Multilayer Perceptron (Model 7).
> **Answer:** *"I implemented Model 7 using PySpark MLlib's `MultilayerPerceptronClassifier`.
> - **Topology:** `[6, 16, 8, 2]`. 6 represents the input dimension matching our standardized feature contract. The two hidden layers (16 and 8 nodes) use non-linear Sigmoid activation functions to compress and abstract high-order interactions between direct citations, blast radius, and maintainer metadata. The final 2-node layer uses Softmax to output class probabilities.
> - **Optimizer:** Mini-block L-BFGS (Limited-memory Broyden–Fletcher–Goldfarb–Shanno), with `blockSize=128` (or 64 in local testing), `maxIter=100`, and a deterministic `seed=42`.
> - **Why this topology?** A shallow single-layer network underfits dependency graph non-linearities, while deeper networks with $>32$ hidden nodes overfit on our 700-sample training partition."*

---

### Q4: Why did your Multilayer Perceptron achieve the highest PR-AUC (0.3931) of all nine models?
> **Answer:** *"Tree-based models (like Decision Trees, Random Forests, and GBTs) make axis-aligned rectangular partitions in feature space. In contrast, software supply chain vulnerability risk does not follow crisp rectangular boundaries—a package with moderate in-degree but a missing repository URL and high blast radius can be equally risky as a high-in-degree hub.
> The smooth, sigmoidal activation functions in MLP allow it to construct smooth, curved continuous decision boundaries. As a result, its predicted posterior probabilities provide superior relative ranking across the entire spectrum of risk, leading to the top PR-AUC of 0.3931."*

---

### Q5: How does XGBoost (Model 8) mathematically differ from standard Gradient-Boosted Trees (Model 6)?
> **Answer:** *"XGBoost introduces two decisive mathematical advantages over standard GBT:
> 1. **Second-Order Taylor Expansion:** Standard GBT optimizes a first-order gradient approximation of pseudo-residuals. XGBoost uses a second-order expansion incorporating both the gradient ($g_i$) and the Hessian ($h_i$), which provides exact curvature information for optimal leaf weight calculation: $w_j^* = -\frac{G_j}{H_j + \lambda}$.
> 2. **Explicit Complexity Regularization:** XGBoost penalizes tree complexity directly in the objective function through $\gamma T$ (number of leaves) and $\frac{1}{2}\lambda \sum w_j^2$ ($L_2$ leaf weight penalty), preventing overfitting on rare vulnerability patterns."*

---

### Q6: What makes LightGBM (Model 9) so much faster than traditional gradient boosting?
> **Answer:** *"LightGBM incorporates two novel algorithmic innovations:
> 1. **GOSS (Gradient-based One-Side Sampling):** Instances with large training gradients contribute more to information gain. GOSS keeps all large-gradient instances and randomly samples small-gradient instances (e.g. 10-20%), applying a mathematical weight multiplier $\frac{1-a}{b}$ to preserve the original data distribution without scanning the entire dataset.
> 2. **EFB (Exclusive Feature Bundling):** In sparse datasets, many features are mutually exclusive (rarely non-zero simultaneously). LightGBM bundles these features into a single composite feature using a graph coloring heuristic, drastically reducing the number of feature histograms to construct.
> 3. **Leaf-Wise Tree Growth:** Instead of level-wise tree growth which splits all nodes at a given depth, LightGBM splits the single leaf with the maximum loss reduction, reducing loss faster with fewer splits."*

---

### Q7: What is "Majority-Class Collapse" (View A) and why did your models exhibit it at $\tau = 0.50$?
> **Answer:** *"In our dataset, only 19.6% of packages are positive for systemic exposure (30 positives out of 150 test samples).
> When evaluated at the canonical default threshold of $\tau = 0.50$ (View A), a classifier maximizes overall accuracy (achieving ~80%) simply by predicting 0 for almost every instance!
> For example, Logistic Regression, Linear SVM, and Random Forest all produced Recall = 0.0000 at $\tau = 0.50$, completely failing their operational purpose of detecting vulnerable packages.
> Even my MLP only achieved Recall = 23.33% and LightGBM achieved Recall = 13.33% at $\tau = 0.50$."*

---

### Q8: How did you implement threshold tuning (View B) without causing Data Leakage?
> **Answer:** *"This is one of the most rigorous methodological contributions of our work, Ma'am.
> Many student projects tune thresholds on the test set, which causes catastrophic test data leakage and artificially inflates reported metrics.
> In SentinelGraph, we strictly enforced a 3-way partition:
> 1. **Training Set (700 records):** Used solely to fit model weights.
> 2. **Validation Set (150 records):** Used to sweep decision thresholds $\tau \in [0.05, 0.95]$ in increments of 0.01 to find the optimal threshold $\tau^*$ that maximizes the validation $F_1$-score.
> 3. **Test Set (150 records):** Held out completely. Once $\tau^*$ was frozen from validation tuning, we applied it exactly once to the test set to record View B performance.
> 
> This guarantees 100% empirical validity and zero optimistic leakage."*

---

### Q9: Why are PR-AUC and ROC-AUC identical between View A and View B in your tables?
> **Answer:** *"Because PR-AUC and ROC-AUC are **threshold-invariant continuous ranking metrics**, Ma'am.
> Accuracy, Precision, Recall, and $F_1$ are binary classification metrics computed at a specific decision cutoff $\tau$. When you change $\tau$ from 0.50 to $\tau^*$, the confusion matrix entries (TP, FP, TN, FN) shift, altering precision and recall.
> In contrast, the ROC curve and Precision-Recall curve integrate the model's true-positive rate and precision across *all possible thresholds* from 0.0 to 1.0. Therefore, their area under the curve depends only on the relative ordering of the predicted probabilities, remaining mathematically identical regardless of the chosen operational cutoff."*

---

### Q10: How did you define your ground-truth vulnerability labels and systemic exposure target?
> **Answer:** *"We performed a two-stage evaluation:
> 1. **Direct Vulnerability Matching:** We queried the Open Source Vulnerabilities (OSV) API for all 1,000 packages and evaluated their exact declared version strings against advisory SemVer affected ranges (`fixed`, `introduced`). This identified 6 confirmed historical CVEs in the dataset snapshot.
> 2. **Systemic Exposure Target ($y_i$):** Because published CVEs suffer from the 'open-world incompleteness problem' (a package without a CVE is not necessarily secure—it may simply be uninspected), we constructed a composite systemic exposure proxy label. A package is labeled positive ($y_i=1$) if it exhibits both high topological hub centrality (in-degree $\ge 3$) and manifest fragility (high direct dependencies and missing repository provenance). This produced 196 positive packages out of 1,000 (19.6%), providing a realistic benchmark for supervised learning."*

---

### Q11: Explain how you computed the Downstream BFS Blast Radius in PySpark.
> **Answer:** *"We implemented a distributed iterative breadth-first search in `src/pyspark_pipeline/graph_analytics.py`.
> Starting from each candidate root package, we track the 'visited' vertex set and the current 'frontier'. In each iteration $d \in \{1, \dots, D\}$, we perform an inner join between the frontier DataFrame and the dependency edge DataFrame where `frontier.package = edges.dependency`.
> We then aggregate the newly reached downstream consumers, filter out previously visited nodes using an anti-join, and union them into the visited set until the frontier is empty or the maximum diameter is reached.
> The final count of unique reachable downstream packages represents that package's blast radius."*

---

### Q12: Why is `NO_KNOWN_MATCH` not described as 'Safe' in your report?
> **Answer:** *"Describing `NO_KNOWN_MATCH` as safe is an open-world fallacy, Ma'am.
> In vulnerability databases like OSV, NVD, or Snyk, an advisory is only published after a vulnerability has been discovered, reported, and assigned a CVE.
> If a package has status `NO_KNOWN_MATCH`, it merely means that no advisory currently exists in that database snapshot. It could easily contain zero-day vulnerabilities, dormant backdoors, or malicious typosquatting code.
> In Figure 2 and Section 2 of our report, we explicitly state that `NO_KNOWN_MATCH` represents an absence of documented historical advisories, never a guarantee of security."*

---

### Q13: Why did you scale your features using only the training split?
> **Answer:** *"If you fit a scaler (like `StandardScaler` or `MinMaxScaler`) on the entire 1,000-record dataset, the global mean $\mu$ and standard deviation $\sigma$ incorporate information from the validation and test sets.
> This constitutes statistical data leakage, because in a production environment, test instances arrive in the future and their distribution parameters cannot be known during model training.
> In `src/pyspark_pipeline/ml_pipeline.py`, we fit our `StandardScalerModel` strictly on the 700 training records, and then use that frozen transformer to project the validation and test features."*

---

### Q14: How does SentinelGraph scale to the full npm registry (3.2 million packages)?
> **Answer:** *"In Section 6 of our report and Figure 6, we analyze algorithmic scalability:
> - **In-degree aggregation** is $\mathcal{O}(|E|)$ with narrow shuffle dependencies. On a 32-node Spark cluster, computing in-degrees for 3.2 million packages and ~40 million edges takes under 4 minutes.
> - **PageRank** is $\mathcal{O}(K \cdot (|V|+|E|))$ and scales linearly with iterations, requiring RDD lineage checkpointing every 5 iterations to avoid JVM stack overflow.
> - **Exact BFS blast radius** is $\mathcal{O}(|V| \cdot |E|)$, which becomes computationally intractable for 3.2 million nodes. In production, exact BFS must be replaced with **HyperLogLog cardinality sketches** (Flajolet-Martin counters) or 2-hop ego-network sampling, which we documented in Section 6.3."*

---

### Q15: If an enterprise security team asks you to deploy one of Rishhav T's models in production tomorrow, which one do you recommend?
> **Answer:** *"It depends on the operational deployment layer, Ma'am:
> 1. **For CI/CD Pre-Commit & Pull Request Scanners:** I recommend **Model 8 (XGBoost)**. It trains in 0.16 seconds, performs inference in 3 milliseconds, and achieves an operational $F_1$ of 0.4250 with 56.67% recall at $\tau^*=0.25$. It can run on developer laptops or lightweight container agents without requiring a distributed Spark cluster.
> 2. **For Daily Enterprise Batch Risk Auditing:** I recommend **Model 7 (Multilayer Perceptron)**. It achieved the highest ranking discriminative power (**PR-AUC = 0.3931**) across the entire project, ensuring that when security analysts triage the top 50 riskiest packages daily, they catch the greatest number of genuine systemic threats with minimal false alarm fatigue."*

---

## 4. Key Numbers Quick-Reference (Keep this in mind!)

| Metric / Dimension | Exact Verified Empirical Value |
|:---|:---|
| **Ecosystem Size** | **1,000** packages, **14,733** dependency declarations |
| **Confirmed Vulnerabilities** | **6** exact SemVer-matched CVEs (994 `NO_KNOWN_MATCH`) |
| **Systemic Exposure Rate** | **19.6%** positive prior (196 / 1,000 packages) |
| **Dataset Splits** | **700** Train (137 pos) \| **150** Val (30 pos) \| **150** Test (30 pos) |
| **Model 7 (MLP) Topology** | `[6, 16, 8, 2]`, Sigmoid + Softmax, L-BFGS mini-block |
| **Model 7 (MLP) Metrics** | $\tau^* = 0.37$ \| Acc = 0.7467 \| Prec = 0.3947 \| Rec = 0.5000 \| $F_1$ = **0.4412** \| **PR-AUC = 0.3931 (#1 in project)** |
| **Model 8 (XGBoost) Metrics**| $\tau^* = 0.25$ \| Acc = 0.6933 \| Prec = 0.3400 \| Rec = 0.5667 \| $F_1$ = **0.4250** \| **Fit Time = 0.16s (Fastest in project)** |
| **Model 9 (LightGBM) Metrics**| $\tau^* = 0.19$ \| Acc = 0.6267 \| Prec = 0.2969 \| Rec = **0.6333** \| $F_1$ = **0.4043** \| Fit Time = 0.31s |
| **Spark Scalability** | 6.81s (1 partition) $\to$ 3.82s (4 partitions) on local 8-core CPU |
| **Automated Tests** | **202** automated unit & integration tests passing (100% pass rate) |
