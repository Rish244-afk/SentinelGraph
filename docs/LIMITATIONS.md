# SentinelGraph — Academic Limitations and Scientific Disclosures

## Executive Statement on Academic Integrity

Rigorous scientific inquiry requires transparent disclosure of experimental boundaries, statistical constraints, and methodological assumptions. While SentinelGraph demonstrates state-of-the-art methodology in dependency network risk quantification and surrogate machine learning, its conclusions must be interpreted within the context of twelve specific architectural and experimental limitations detailed below.

---

## 1. Cohort Sampling and Sample Cardinality ($N = 1,000$)
- **Context:** The experimental evaluation is conducted on a canonical cohort of 1,000 open-source packages harvested from the npm registry.
- **Limitation:** The global npm ecosystem contains over 3.5 million packages. While 1,000 packages provide a rich and computationally tractable network ($V = 1,000, E = 2,488$) for rigorous topological and ML experiments, it represents an empirical sample rather than the complete registry.
- **Impact:** Topological centrality metrics and predictive model weights may exhibit slight variations when evaluated on different or larger cohorts.

---

## 2. Popularity and Selection Bias
- **Context:** The canonical cohort was curated by sampling popular, widely deployed, and structurally foundational npm packages across critical utility, framework, and build-tool domains.
- **Limitation:** By focusing on prominent packages, the dataset exhibits selection bias toward well-maintained projects with established version histories and active security oversight. The vast "long tail" of abandoned, single-maintainer, or ephemeral packages is underrepresented.
- **Impact:** Performance figures (e.g., exposure prediction accuracy) reflect foundational and active libraries; generalizing directly to abandoned or newly created zero-day packages must be done with caution.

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
- **Impact:** Prospective predictions made at initial publication time ($T_0$) cannot assume access to cumulative lifetime metrics. Models deployed for initial release vetting must restrict inputs strictly to publication-time declarations.

---

## 6. Vulnerability Intelligence Coverage and Disclosure Lag
- **Context:** Vulnerability features and ground-truth severity sub-scores rely on public security advisories ingested from the Google Open Source Vulnerabilities (OSV) database (aggregating CVE and GitHub Security Advisories).
- **Limitation:** Public databases are subject to disclosure lag, vendor withholding, and reporting biases. Undiscovered zero-day vulnerabilities, private vendor patches, and unfiled security flaws are absent from the dataset.
- **Impact:** A vulnerability severity score of zero indicates the absence of reported public CVEs, not formal mathematical proof of codebase exploit freedom.

---

## 7. Formula Surrogate Semantics (Non-Equivalence to Breach Prediction)
- **Context:** In Task 2, machine learning models are trained to approximate SentinelGraph's deterministic $M_7$ risk formula:
  $$M_7 = 0.5 \cdot S_{\text{vuln}} + 0.5 \cdot S_{\text{graph}}$$
- **Limitation:** The surrogate models achieve near-perfect fidelity ($R^2 = 0.9948$, Spearman $\rho = 0.9960$). However, this demonstrates that the algorithms have successfully approximated the mathematical formula and feature weights of $M_7$. It does **not** claim to predict external, real-world security breach incidents, cyberattacks, or actual exploit execution.
- **Impact:** Surrogate predictions must be treated as computationally efficient approximations of SentinelGraph's multi-metric ranking policy, not probabilistic forecasts of cyber threat occurrences.

---

## 8. Target Imbalance and Minority Class Prevalence (19.6%)
- **Context:** The binary systemic exposure target ($\text{downstream\_dependents\_count\_runtime} \ge 8$) has a positive prevalence of 19.6% ($196 / 1,000$), yielding an imbalance ratio of $1 : 4.1$.
- **Limitation:** While power-law distributions are natural in software ecosystems, class imbalance distorts naive evaluation metrics such as classification accuracy.
- **Impact:** Models must be evaluated using Precision-Recall Area Under the Curve (PR-AUC) and balanced $F_1$ scores rather than accuracy.

---

## 9. Decision Threshold Sensitivity and Calibration Dependency
- **Context:** Because of class imbalance, evaluating models at the arbitrary default threshold $\tau = 0.50$ results in severe minority recall suppression (e.g., View A produces $F_1 = 0.0$ for several baseline models).
- **Limitation:** Optimal classification performance depends on empirical threshold calibration ($\tau^*$).
- **Impact:** When deploying exposure classifiers in production CI/CD environments, operators must maintain calibrated decision thresholds rather than relying on default system thresholds.

---

## 10. Local Single-Node Apache Spark Execution
- **Context:** Spark analytics execute in single-node local mode (`local[*]`) using shared in-memory RAM (4GB driver, 4GB executor).
- **Limitation:** Single-node execution eliminates distributed network serialization, cluster partition shuffling, and node straggler effects that occur in large-scale multi-node clusters (e.g., 50-node Spark on YARN or Kubernetes).
- **Impact:** Runtime scalability benchmarks reflect single-machine multi-threading efficiency. Scaling to multi-million node graphs on distributed clusters will introduce network shuffle overhead that is not captured in local execution.

---

## 11. Static Manifest Declarations vs. Dynamic Call-Graph Reachability
- **Context:** Dependency edges are constructed from declared runtime dependencies in `package.json`.
- **Limitation:** Static declarations indicate package-level installation requirements, not whether vulnerable functions are actually invoked at runtime. Dynamic execution factors—such as tree-shaking, dead code elimination, conditional imports, and unused exported functions—are not analyzed.
- **Impact:** A downstream package may declare a dependency on a vulnerable library but never execute the vulnerable code path. SentinelGraph measures structural supply chain exposure, not function-level runtime reachability.

---

## 12. Scope Boundaries of Counterfactual Remediation Simulation
- **Context:** The counterfactual remediation simulator models package removal or patching by deleting nodes and edges from the dependency graph and calculating the resulting reduction in network risk.
- **Limitation:** The simulator evaluates topological risk reduction under combinatorial budgets. It does not perform semantic compatibility checks, breaking-change analysis, API diff verification, or test-suite execution for the affected downstream applications.
- **Impact:** Proposed remediation sets identify the mathematically optimal security triage queue; software engineers must still manually verify backward compatibility and semantic stability before executing package removals.
