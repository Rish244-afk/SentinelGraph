# SENTINELGRAPH: MASTER TECHNICAL AUDIT, SCIENTIFIC CORRECTION & REMEDIATION PLAN (REVISED)

**Document Control:**
- **Project Title:** SentinelGraph: Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization
- **Repository:** `E:\SentinelGraph`
- **Branch:** `audit-fixes`
- **Baseline Commit:** `961748f` (with UI vulnerability coloring fixes in working tree)
- **Status:** **APPROVED WITH MODIFICATIONS — EXECUTING PHASE 1 & PHASE 2 FIRST**

---

## EXECUTIVE SUMMARY

An exhaustive technical audit of SentinelGraph was conducted across its Big Data pipelines, graph analytics, risk prioritization ($M_1$–$M_8$), machine learning experiments (`E1`–`E5`, `R1`–`R4`, and LA2 9-model benchmark), optimization engine, and web dashboard.

Following user review, this revised remediation plan incorporates **10 mandatory scientific and engineering directives**:
1. Prioritize mathematical correctness and ML leakage remediation (**Phase 1 & Phase 2**).
2. Verify the reachability definition consistently across source code, datasets, tests, and documentation, resolving any discrepancies.
3. Investigate $M_3/M_4$ (and $M_2$) collinearity and **experimentally evaluate alternative formulations** rather than assuming `transitive_excess` solves the issue.
4. Correct `E3`–`E5` target leakage by redesigning the affected feature sets and rerunning experiments while **preserving previous results as historical baselines**.
5. Clearly classify `R1`–`R4` as **surrogate approximators of $M_7$**.
6. Prioritize reproducible Spark scalability benchmarks using explicitly labelled controlled synthetic graphs alongside real dependency data where feasible.
7. Do **not** implement Hadoop/HDFS automatically; first verify whether it is mandatory under BDA course requirements.
8. Add suspicious-package indicators strictly as **explainable heuristics** (never classifying a package as confirmed malware solely from a name or lifecycle script).
9. Preserve all working functionality, existing API contracts, baseline experiment artifacts, and dataset provenance.
10. Implement and test each milestone before moving to the next; make no unrelated UI changes.

---

## 1. CURRENT IMPLEMENTATION INVENTORY

| Component / Layer | Primary Path / File | Purpose & Current Implementation |
| :--- | :--- | :--- |
| **Raw & Processed Data** | `dataset_bundle/raw/`, `dataset_bundle/processed/` | 1,000 canonical packages (`packages.csv`), 14,733 raw declarations (`dependencies.csv`), 2,223 induced runtime edges (`dependency_graph_induced_runtime.graphml`), 1,002 OSV assessments (`vulnerability_assessments.csv`), `package_graph_metrics.csv`, `package_prioritization_scores.csv`. |
| **Graph Analytics (NetworkX)** | `src/graph/graph_analytics.py`, `src/graph/pagerank.py` | Computes in/out degree, deterministic PageRank ($\alpha=0.85$), exact normalized betweenness centrality, WCC, and cycle-safe self-excluded reverse BFS downstream reachability. |
| **Graph Analytics (PySpark)** | `src/pyspark_pipeline/graph_analytics.py` | PySpark implementation of Model 1 (In-Degree), Model 2 (RDD Power-Iteration PageRank), and Model 3 (Reverse BFS Reachability, self-excluded). |
| **Risk Prioritization (M1–M8)** | `src/scoring/risk_prioritizer.py` | Implements $M_1$–$M_8$ using fractional mid-ranks and percentile normalization. |
| **Remediation Optimization** | `src/optimization/optimization_engine.py` | 0/1 Knapsack solver + post-hoc mutated graph reachability evaluator (`evaluate_combined_graph`). |
| **ML Dual Research Suite** | `src/ml/feature_extractor.py`, `src/ml/exposure_experiments.py`, `src/ml/risk_experiments.py` | 6 classifiers/regressors (CatBoost, Extra Trees, HistGradientBoosting, Gradient Boosting, CB+ET Hybrid, HGB+Ada Hybrid) across `E1`–`E5` (Exposure) and `R1`–`R4` (Risk Surrogate). |
| **ML LA2 Benchmark (9 Models)** | `src/pyspark_pipeline/member1_models.py`, `member2_models.py`, `member3_models.py` | 9 models: 7 PySpark MLlib (LR, DT, GNB, LSVC, RF, GBT, MLP) + 2 native Python (`xgboost`, `lightgbm`). |
| **FastAPI & React UI** | `application/backend/`, `application/frontend/` | REST API and light-theme React + Three.js 3D dependency graph dashboard. |
| **Test Suite** | `tests/` (248 tests), `application/backend/tests/` (29 tests) | **277 total automated tests** passing. |

---

## 2. VERIFIED EMPIRICAL GROUND TRUTH

### 2.1 Reachability Definition & Consistency `[VERIFIED CORRECT]`
- **Code (`src/graph/graph_analytics.py` & `src/pyspark_pipeline/graph_analytics.py`):** Both implementations compute downstream reach via reverse BFS and **strictly exclude the source node itself** (`len(visited) - 1` in NetworkX; `if nbr not in visited and nbr != p` in PySpark). Thus $0 \le \text{reach}(v) \le 999$.
- **Dataset (`dataset_bundle/processed/package_graph_metrics.csv`):** Cross-checked all 1,000 rows against `dependency_graph_induced_runtime.graphml` via `compute_reversed_downstream_reach`. **0 mismatches out of 1,000 packages.**
- **Tests (`tests/test_graph_analytics.py` & `tests/test_pyspark_graph_analytics.py`):** Both explicitly assert self-exclusion on chains, branching graphs, cycles, and isolates.
- **Documentation Discrepancy Resolved:** `docs/PHASE_02_GRAPH_ANALYTICS.md` explicitly writes $|BFS_{G^{rev}}(v) \setminus \{v\}|$, and `docs/SentinelGraph_LA2_Final_Report.md` line 99 states `(excluding self)`, whereas `docs/SentinelGraph_LA2_Final_Report.md` line 61 wrote $\text{Reach}(v) = |\{u \in V : u \rightsquigarrow v\}|$ without explicitly writing $u \in V \setminus \{v\}$, and `docs/data_dictionary.md` line 73 omitted the self-exclusion qualifier. Both docs will be aligned in Phase 1.

### 2.2 Exact M1–M8 Formulations (`src/scoring/risk_prioritizer.py`) `[VERIFIED CORRECT]`
- **$M_1$ (`m1_vuln_severity_score`):** Maximum mapped OSV severity weight (`CRITICAL=1.0, HIGH=0.8, MODERATE=0.5, LOW=0.2, UNKNOWN=0.35, NONE=0.0`). Exactly **6 packages** have $M_1 > 0$ (`hoek`, `ammo`, `request`, `hapi`, `urllib`, `node-forge`); 994 have $M_1 = 0.0$.
- **$M_2$ (`m2_graph_pagerank_score`):** Runtime PageRank percentile rank $\in [0, 1]$.
- **$M_3$ (`m3_graph_indegree_score`):** Runtime in-degree percentile rank $\in [0, 1]$.
- **$M_4$ (`m4_graph_reach_score`):** Runtime downstream reach percentile rank $\in [0, 1]$.
- **$M_5$ (`m5_graph_composite_score`):** $S_{\text{graph}} = \frac{1}{3}(M_2 + M_3 + M_4)$.
- **$M_6$ (`m6_combined_gated_score`):** $M_1 \cdot (1 + M_5)$.
- **$M_7$ (`m7_combined_additive_score`):** $\alpha \cdot M_1 + (1 - \alpha) \cdot M_5$ with default $\alpha = 0.5$, i.e., $0.5 M_1 + \frac{1}{6}(M_2 + M_3 + M_4)$.
- **$M_8$ (`m8_sensitivity_all_score`):** All-declarations sensitivity score $M_1 \cdot (1 + S_{\text{graph,all}})$.

### 2.3 Empirical M7 Cutoff Derivation `[VERIFIED CORRECT]`
- Raw $M_7 \in [0.1044, 0.8574]$ (mean $0.3207$, median $0.2926$).
- Scaled target $y_{\text{cont}} = M_7 \times 100$.
- Exact cohort percentiles: Top 20% = **`40.1735`**, Top 10% = **`44.1942`**, Top 25% = **`37.6293`**.

---

## 3. CRITICAL SCIENTIFIC & MATHEMATICAL ISSUES

### 3.1 Multicollinearity Across $M_2$, $M_3$, and $M_4$ `[CONFIRMED ISSUE]` `[P0]`
- Empirical correlations on the 1,000-package dataset:
  - $\text{Pearson}(M_3, M_4) = \mathbf{0.966618}$ (Spearman $\rho = 0.966618$, Kendall $\tau = 0.893320$).
  - $\text{Pearson}(M_2, M_3) = \mathbf{0.949318}$.
  - $\text{Pearson}(M_2, M_4) = \mathbf{0.959878}$.
- Because $M_5 = \frac{1}{3}(M_2 + M_3 + M_4)$, all three graph components are strongly collinear.
- **Experimental Evaluation Requirement:** Rather than assuming `transitive_excess` ($\text{reach} - \text{in\_degree}$) solves collinearity, Phase 1 experimentally evaluates multiple alternative $M_5/M_7$ formulations (dropping $M_3$, `transitive_excess`, $\max(M_3, M_4)$, re-weighted composite, reach-only). In fact, empirical testing already shows `M_excess` retains $r = 0.7127$ with $M_3$ and $r = 0.8332$ with $M_4$!

### 3.2 Target Leakage in Exposure Experiments E3–E5 `[CONFIRMED ISSUE]` `[P0]`
- Target: `downstream_dependents_count_runtime >= 8` (196 positives).
- `E3_GRAPH_FEATURES` includes `in_degree_runtime`, `degree_centrality_runtime`, and `in_to_out_degree_ratio_runtime`.
- Since $\text{reach}(v) \ge \text{in\_degree}(v)$, **100% (69/69)** of packages with `in_degree_runtime >= 8` are deterministically positive.
- **Remediation `[P0]`:** Redesign `E3`–`E5` into leakage-free variants (e.g., `E3_CLEAN`, `E4_CLEAN`, `E5_CLEAN` excluding `in_degree_runtime`, `degree_centrality_runtime`, and `in_to_out_degree_ratio_runtime`, and also testing an ego/out-degree-only variant) and rerun experiments, **preserving all original `E1`–`E5` artifacts in `artifacts/ml_models/` as historical baselines**.

### 3.3 Surrogate Classification of R1–R4 `[CONFIRMED ISSUE]` `[P0]`
- `R2`–`R4` use graph/vulnerability inputs to predict $M_7$, which is an exact deterministic formula of those inputs. `R1`–`R4` must be explicitly classified and reported as **surrogate approximators of $M_7$**, not independent empirical risk discovery.

---

## 4. BIG DATA, HADOOP, SECURITY & OPTIMIZATION GAPS (PHASES 3–6)

### 4.1 Reproducible Spark Scalability Benchmarks `[CONFIRMED ISSUE]` `[P1]`
- Canonical dataset is $1,000$ nodes / $2,223$ edges. Phase 3 will implement reproducible PySpark scalability benchmarks using **explicitly labelled controlled synthetic graphs** ($10^3$ to $10^5$+ nodes) alongside real dependency data where feasible, without inventing results.

### 4.2 Conditional Hadoop / HDFS Assessment `[VERIFIED — NOT MANDATORY]` `[P1]`
- Inspection of `docs/ASSIGNMENT_REQUIREMENTS_TRACEABILITY.md` confirms **Hadoop/HDFS is NOT listed as a mandatory requirement** in the LA2 assignment matrix (`REQ-01`–`REQ-12`), which specifies PySpark 3.5.9 on Local/Colab. Therefore, per user directive #7, Hadoop/HDFS will **not** be implemented automatically.

### 4.3 Explainable Suspicious-Package Heuristics `[MISSING FEATURE]` `[P1]`
- Add explainable heuristic indicators (e.g., edit-distance similarity to popular packages, lifecycle script token flags) that surface **review indicators only**—never classifying a package as confirmed malware solely from a name or lifecycle script.

### 4.4 Knapsack Overlap & Version-Aware Refinement `[POTENTIAL ISSUE]` `[P2]`
- Evaluate submodular greedy set-cover remediation alongside linear 0/1 knapsack in `src/optimization/optimization_engine.py`, preserving existing API contracts.

---

## 5. REVISED PRIORITIZED ROADMAP

- **Phase 1 `[P0]` — Mathematical Correctness & Reachability Consistency:**
  - Align reachability documentation (`docs/SentinelGraph_LA2_Final_Report.md`, `docs/data_dictionary.md`) with self-excluded reverse BFS.
  - Add reachability & collinearity diagnostic utilities/reports and experimentally evaluate $M_3/M_4$ alternative formulations in `src/scoring/risk_prioritizer.py` without altering default $M_1$–$M_8$ outputs.
  - Add unit tests in `tests/test_risk_prioritizer.py` and `tests/test_graph_analytics.py`.
- **Phase 2 `[P0]` — ML Leakage Remediation (`E3`–`E5`) & Surrogate Classification (`R1`–`R4`):**
  - Redesign `E3_CLEAN`, `E4_CLEAN`, `E5_CLEAN` in `src/ml/feature_extractor.py` (removing direct in-degree leakage features).
  - Rerun exposure experiments for the redesigned feature sets and save to `artifacts/ml_models/leakage_free/` while **preserving all historical baseline artifacts untouched**.
  - Explicitly classify `R1`–`R4` as surrogate approximators of $M_7$ in code and docs.
  - Add unit tests for leakage-free feature sets.
- **Phase 3 `[P1]` — Reproducible Spark Scalability Benchmarks:** (Deferred until Phase 1 & 2 complete and approved).
- **Phase 4 `[P1]` — Explainable Suspicious-Package Heuristics:** (Deferred).
- **Phase 5 `[P2]` — Submodular Knapsack & Version-Aware Extensions:** (Deferred).
- **Phase 6 `[P3]` — Final Documentation Alignment:** (Deferred).
