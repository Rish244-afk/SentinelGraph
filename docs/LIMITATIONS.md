# SentinelGraph — Academic Limitations and Scientific Disclosures

## Executive Statement on Academic Integrity

Rigorous scientific inquiry requires transparent disclosure of experimental boundaries, statistical constraints, and methodological assumptions. While SentinelGraph demonstrates controlled methodology in dependency network risk quantification and surrogate machine learning, its conclusions must be interpreted within the context of twelve specific architectural and experimental limitations detailed below.

---

## 1. Cohort Sampling and Sample Cardinality ($N = 1,000$)
- **Context:** The experimental evaluation is conducted on a canonical cohort of 1,000 open-source packages harvested from the npm registry.
- **Limitation:** The global npm ecosystem contains over 3.5 million packages. While 1,000 packages provide a rich and computationally tractable network ($V = 1,000, E = 2,488$) for topological and ML experiments, it represents an empirical sample rather than the complete registry.
- **Impact:** Topological centrality metrics and predictive model weights reflect this specific cohort sample.

---

## 2. Popularity and Selection Bias
- **Context:** The canonical cohort was curated by sampling popular, widely deployed, and structurally foundational npm packages across utility, framework, and build-tool domains.
- **Limitation:** By focusing on prominent packages, the dataset exhibits selection bias toward maintained projects with established version histories. The vast "long tail" of abandoned, single-maintainer, or ephemeral packages is underrepresented.
- **Impact:** Performance figures (e.g., exposure prediction accuracy) reflect foundational and active libraries; generalizing directly to abandoned or newly created packages must be done with caution.

---

## 3. Cohort-Relative Graph Boundary Truncation
- **Context:** Graph construction enforces a closed-universe boundary: an edge $A \to B$ exists if and only if both package $A$ and package $B$ reside in the 1,000-package cohort.
- **Limitation:** Dependencies declared on packages outside the canonical cohort are truncated at the boundary. Consequently, in-degree, out-degree, and downstream reach represent **cohort-relative metrics**, not absolute global counts across the entire npm ecosystem.
- **Impact:** A package with zero incoming edges within the cohort may possess thousands of dependents in the global registry. All topological metrics must be understood as cohort-relative properties.

---

## 4. Transductive Graph Feature Status (Absence of Inductive Cold-Start)
- **Context:** Graph structural features (E3, E4, E5, R2, R4) such as PageRank, in-degree, betweenness centrality, and clustering coefficient were computed across the entire observed 1,000-node dependency graph prior to train/validation/test partitioning.
- **Limitation:** While target labels ($R_{\text{down}} \ge 8$ and $M_7$ scores) were strictly isolated and zero test labels leaked into model training, the topological features themselves position each node within the observed global graph. This constitutes a **transductive learning evaluation**.
- **Impact:** True inductive "cold-start" prediction—where a completely novel package is evaluated without linking it into the dependency graph—is **not claimed**. To predict exposure for a new package using topological features, the package must first be linked into the dependency graph and its local structural metrics recomputed.

---

## 5. Cross-Sectional Temporal Snapshot Constraints
- **Context:** Package manifests, release counts, and dependency versions were harvested as a cross-sectional snapshot in time.
- **Limitation:** Certain enhanced metadata features, such as `total_releases_count`, reflect the cumulative maturity of a package at the snapshot date.
- **Impact:** Prospective predictions made at initial publication time ($T_0$) cannot assume access to cumulative lifetime metrics. Models evaluated for initial release vetting must restrict inputs strictly to publication-time declarations.

---

## 6. Vulnerability Intelligence Coverage and Disclosure Lag
- **Context:** Vulnerability features and ground-truth severity sub-scores rely on public security advisories ingested from the Google Open Source Vulnerabilities (OSV) database (aggregating CVE and GitHub Security Advisories).
- **Limitation:** Public databases are subject to disclosure lag, vendor withholding, and reporting biases. Undiscovered zero-day vulnerabilities, private vendor patches, and unfiled security flaws are absent from the dataset.
- **Empirical Observation on Exposure Prediction:** In the evaluated exposure experiments, adding the available OSV features did not produce measurable predictive improvement. This demonstrates that for the tested cohort and features, public vulnerability records did not enhance reach prediction beyond topological features. This observation reflects specific experimental findings and does not imply universal statistical, causal, or structural independence between vulnerabilities and exposure.
- **Impact:** A vulnerability severity score of zero indicates the absence of reported public CVEs, not formal mathematical proof of exploit freedom.

---

## 7. Formula Surrogate Semantics (Non-Equivalence to Breach Prediction)
- **Context:** In Task 2, machine learning models are trained to approximate SentinelGraph's deterministic $M_7$ risk formula:
  $$M_7 = 0.5 \cdot S_{\text{vuln}} + 0.5 \cdot S_{\text{graph}}$$
- **Limitation:** The surrogate models achieve high statistical fidelity ($R^2 = 0.9948$, Spearman $\rho = 0.9960$). However, this demonstrates that the algorithms have successfully approximated the mathematical formula and feature weights of $M_7$. It does **not** claim to predict external, real-world security breach incidents, cyberattacks, or actual exploit execution.
- **Impact:** Surrogate predictions must be treated as computationally efficient approximations of SentinelGraph's multi-metric ranking policy, not probabilistic forecasts of cyber threat occurrences.

---

## 8. Target Imbalance and Minority Class Prevalence (19.6%)
- **Context:** The binary systemic exposure target ($\text{downstream\_dependents\_count\_runtime} \ge 8$) has a positive prevalence of 19.6% ($196 / 1,000$), yielding an imbalance ratio of $1 : 4.1$.
- **Limitation:** Power-law distributions are natural in software ecosystems, but class imbalance distorts naive evaluation metrics such as classification accuracy.
- **Impact:** Models must be evaluated using Precision-Recall Area Under the Curve (PR-AUC) and balanced $F_1$ scores rather than accuracy alone.

---

## 9. Decision Threshold Sensitivity and Classification Cutoff Selection
- **Context:** Because of class imbalance, evaluating models at the arbitrary default threshold $\tau = 0.50$ results in severe minority recall suppression (e.g., View A produces $F_1 = 0.0$ for several baseline models).
- **Limitation:** Optimal classification performance depends on validation-only classification threshold selection ($\tau^*$). The system tunes the decision boundary cutoff; it does not perform probability calibration methods (such as Platt scaling or isotonic regression).
- **Impact:** When deploying exposure classifiers in operational environments, operators must select operational classification thresholds on validation data rather than assuming default 0.50 cutoffs.

---

## 10. Local Single-Node Apache Spark Execution and Scalability Scope
- **Context:** Spark analytics execute in single-node local mode (`local[*]`) using shared in-memory RAM (4GB driver, 4GB executor).
- **Limitation:** Single-node execution eliminates inter-machine network serialization between separate nodes in a cluster. However, local Spark execution can still perform internal shuffle operations (partition serialization, disk spills, and memory buffer exchanges) during wide transformations like `groupBy` and `join` stages.
- **Impact:** Runtime scalability benchmarks reflect single-machine multi-threading efficiency on the 1,000-package cohort ($V = 1,000, E = 2,488$). Multi-million package scaling on distributed clusters is an architectural design target rather than an experimentally demonstrated benchmark on this single-node setup.

---

## 11. Static Manifest Declarations vs. Dynamic Call-Graph Reachability
- **Context:** Dependency edges are constructed from declared runtime dependencies in `package.json`.
- **Limitation:** Static declarations indicate package-level installation requirements, not whether vulnerable functions are actually invoked at runtime. Dynamic execution factors—such as tree-shaking, dead code elimination, conditional imports, and unused exported functions—are not analyzed.
- **Impact:** A downstream package may declare a dependency on a vulnerable library but never execute the vulnerable code path. SentinelGraph measures structural supply chain exposure, not function-level runtime reachability.

---

## 12. Scope Boundaries of Counterfactual Remediation Simulation
- **Context:** The counterfactual remediation simulator models package removal or patching by deleting nodes and edges from an in-memory dependency graph and calculating the resulting reduction in network risk.
- **Limitation:** The simulator evaluates structural topological risk reduction under combinatorial budgets on an abstract candidate action pool. It does not automatically upgrade packages, execute package manager modifications, or perform semantic compatibility checks, breaking-change analysis, or code compilation validation in live environments.
- **Impact:** Proposed remediation sets identify mathematically optimal candidates for manual triage; software engineers must still manually verify backward compatibility and semantic stability before executing package modifications in real projects.

---

## 13. Explainable Security Heuristic Indicators (Phase 4 Scope & False-Positive Boundaries)
- **Context:** SentinelGraph includes an isolated, read-only heuristic triage module (`src/security/suspicious_package_detector.py`) covering four explainable indicator categories: length-aware Damerau-Levenshtein name similarity, install-time execution flags (`hasInstallScript` vs. explicit `scripts` strings), deprecation status, and unbounded dependency specifiers (`*`, `latest`, `>=` without upper bound).
- **Data Limitations:** Raw npm metadata in `dataset_bundle/raw/npm/packages/` was collected from npm's abbreviated install metadata endpoint, which provides `hasInstallScript` and `deprecated` booleans/strings but omits full `scripts` bodies and maintainer histories. Name-similarity comparisons are bounded strictly to the top 150 high-exposure packages in the canonical 1,000-package corpus.
- **False-Positive & Interpretation Safeguards:** The deterministic `heuristic_indicator_score` ($\in [0, 100]$) is strictly a manual review prioritization aid—**not** a probability of malware and **not** a replacement for $M_1$–$M_8$. Legitimate native/build packages (e.g., `esbuild`, `bcrypt`, `sqlite3`) routinely set `hasInstallScript=True`; therefore, every flagged package is classified strictly as `HEURISTIC_REVIEW_INDICATOR` and never as confirmed malware.
