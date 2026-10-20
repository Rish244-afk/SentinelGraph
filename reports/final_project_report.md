# Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization

**Academic Capstone Project Report**  
**Project:** SentinelGraph  
**Repository:** `E:\SentinelGraph`  
**Execution Environment:** Python 3.11.9, NetworkX 3.6.1, SemVer 3.1.0, Packaging 26.3, PyYAML 6.0.3  
**Audit & Freeze Baseline:** Phase 3.3 Freeze, Phase 4.2 Prioritization Engine, Phase 4.3 Evaluation  
**Date:** October 2026  

---

## Abstract

Modern software engineering relies extensively on third-party open-source components distributed through centralized package registries. While package reuse accelerates feature delivery, it creates dense, deeply nested dependency networks that amplify software supply chain vulnerabilities. Traditional vulnerability management relies predominantly on isolated flaw severity metrics (such as CVSS scores published in national or community databases). This approach causes severe alert fatigue and triage paralysis because it treats libraries in complete isolation from their topological position in the broader software ecosystem. 

This study presents **SentinelGraph**, a reproducible, large-scale graph analytics and risk-prioritization framework evaluated on a curated corpus of 1,000 canonical npm packages. By constructing directed dependency graphs from raw metadata and matching concrete versions against the Open Source Vulnerabilities (OSV) database, SentinelGraph formulates and evaluates eight prioritization models spanning vulnerability severity baselines, structural graph centrality, vulnerability-gated triage multipliers, and additive attack-surface posture monitoring. 

Empirical evaluation demonstrates that structural graph centrality (PageRank, in-degree, and downstream reachability) is statistically orthogonal to flaw existence ($\text{Spearman } \rho \in [-0.0218, -0.0062]$), confirming that topological exposure provides an independent, uncaptured dimension of risk. Vulnerability-gated prioritization successfully resolves severe triage ties among identical high-severity advisories, elevating highly connected dependencies (e.g., `hoek`, rank #1.0; `ammo`, rank #2.0) above isolated runtime leaves (e.g., `hapi`, `urllib`, `node-forge`, tied at rank #4.0) without introducing unverified false positive inflation. Furthermore, sensitivity analysis reveals that circular development dependencies induce a 785-node strongly connected component in the all-declarations graph, demonstrating why runtime dependency subgraphs must serve as the primary operational baseline for software supply chain risk assessment.

---

## 1. Introduction and Problem Statement

Modern application development has shifted from writing monolithic custom code to composing microservices and modular libraries. The Node Package Manager (npm) registry represents the largest software ecosystem in history, hosting over 3 million packages. However, modern applications rarely depend only on direct dependencies; an application declaring five direct libraries often pulls in hundreds of transitive dependencies spanning dozens of nested layers.

### 1.1 The Alert Fatigue and Triage Crisis
When security advisories are disclosed, enterprise security operations and DevOps teams face an overwhelming volume of vulnerability notifications. Common vulnerability scanners flag all packages with known CVEs or GitHub Security Advisories (GHSAs) based purely on catalogued severity (e.g., `CRITICAL`, `HIGH`, `MODERATE`). In large dependency graphs, this leads directly to triage paralysis:
1. **Severe Tie Blocks:** Vulnerability databases classify hundreds of advisories under identical categorical severities (e.g., CVSS 7.5 or "HIGH"). A triage team presented with dozens of "HIGH" severity alerts receives zero operational guidance regarding which flaw should be remediated first.
2. **Context-Free Scoring:** Traditional scoring evaluates a vulnerability in vitro. It treats a flaw in an isolated utility script that has zero dependents identically to a flaw in a foundational middleware component invoked by thousands of downstream applications.
3. **Exploitability vs. Exposure Disconnect:** Determining runtime dynamic reachability (whether vulnerable functions are actually executed) requires complex call-graph profiling, which is computationally prohibitive at ecosystem scale. Conversely, static package-level citation exposure provides a reproducible, upstream architectural signal that can be computed efficiently.

### 1.2 The Supply Chain Dilemma
Security practitioners require a principled methodology to prioritize remediation queues:
- **Remediation Question:** *"Among packages with verified vulnerabilities, which ones represent the greatest systemic blast radius and should be patched first?"*
- **Monitoring Question:** *"Across the broader ecosystem, which uncompromised packages represent massive single points of failure (attack surfaces) requiring proactive auditing, lockfile pinning, and dependency hygiene?"*

SentinelGraph addresses both questions by coupling static graph topological algorithms with concrete SemVer vulnerability matching under a rigorous, reproducible experimental protocol.

---

## 2. Research Objectives and Scope

The SentinelGraph project is governed by five formal research questions:

- **RQ1 (Ranking Divergence & Orthogonality):** How do vulnerability-only rankings and structural graph-centrality rankings diverge across the collected npm packages? Is topological exposure correlated with flaw presence, or does it provide an orthogonal risk signal?
- **RQ2 (Trajectory of Known-Positive Flaws):** How do packages with verified security advisories navigate triage queues when moving from severity-only scoring to graph-augmented scoring?
- **RQ3 (Triage Tie-Breaking & Queue Reordering):** Can graph topological metrics break ties among packages sharing identical advisory severity without introducing arbitrary precision or maintainer bias?
- **RQ4 (Posture Stability across Weight Sweeps):** How sensitive are hybrid prioritization rankings to variations in combination weights ($\alpha$), and does weight modulation exhibit smooth transitions between active bug remediation and architectural posture monitoring?
- **RQ5 (Runtime vs. All-Declarations Sensitivity):** How do prioritization conclusions change when structural metrics are drawn from the induced runtime graph versus the all-declarations graph, and what role do build-time developer tooling cycles play?

### 2.1 Scope & Boundaries
- **Ecosystem:** The official npm package registry.
- **Sample Population:** 1,000 canonical, unique package names designated by their canonical `dist-tags.latest` release.
- **Vulnerability Snapshot:** The Google Open Source Vulnerabilities (OSV) community database archive for npm.
- **Analysis Level:** Macro-level package dependency graph analytics (evaluating package-version metadata and SemVer constraints). Dynamic bytecode tracing, binary analysis, and runtime call-graph reachability are outside the project scope.

---

## 3. Background and Related Work

Software supply chain risk management intersects software engineering empirical studies, graph theory, and vulnerability modeling.

### 3.1 Dependency Network Analysis in Software Ecosystems
Empirical investigation of software package registries was pioneered by Decan, Mens, and Grosjean (2018), who analyzed the topological evolution of dependency networks across seven package distributions (including npm, CRAN, and RubyGems) [1]. They demonstrated that npm exhibits rapid exponential growth characterized by massive transitive nesting, shallow direct dependencies, and high vulnerability propagation potential. 

Zimmermann et al. (2019) conducted a seminal security study of npm, demonstrating that the ecosystem exhibits "small world" properties where individual maintainers and foundational packages exert disproportionate systemic leverage [2]. They revealed that a tiny fraction of popular packages transitively influence over 80% of the entire ecosystem, concluding that isolated flaw assessment fails to protect against cascading supply chain risks.

Kula et al. (2018) studied developer update behavior across 4,600 GitHub repositories, observing that over 81% of projects kept their dependencies outdated even when security fixes were available, citing fear of breaking changes [3]. This inertia underscores the necessity of clear, blast-radius-aware prioritization to motivate maintainers to apply critical upstream updates.

### 3.2 Vulnerability Databases and the Open-World Assumption
Vulnerability databases like the National Vulnerability Database (NVD) and Google OSV catalogue disclosed flaws using the Common Vulnerabilities and Exposures (CVE) and Common Vulnerability Scoring System (CVSS) frameworks [4, 5]. Alfadel et al. (2023) investigated the discoverability of npm vulnerabilities in Node.js projects, showing that vulnerability lifecycles and tracking suffer from substantial discovery delays, missing records, and inconsistent version range syntax [6]. 

Consequently, scientific literature strictly mandates the **Open-World Assumption** in software security analytics [7]: the absence of a documented vulnerability advisory (`NO_KNOWN_MATCH`) cannot be interpreted as proof of security or code correctness. It merely indicates that no matching vulnerability was catalogued in the queried database snapshot at the time of assessment.

### 3.3 Graph Centrality Algorithms
Graph centrality metrics quantify the relative structural importance of nodes in complex networks:
- **In-Degree Centrality:** Measures direct 1-hop incoming dependencies, reflecting immediate operational adoption.
- **Transitive Reachability (Blast Radius):** Measured via breadth-first search (BFS) on the reversed directed dependency graph, quantifying the maximum theoretical cascade size if a component were compromised [8].
- **PageRank Centrality:** Formulated by Page et al. (1999) to rank web pages via recursive random walks [9]. In dependency networks, PageRank models recursive citation prestige: a package is critical not merely if it has many dependents, but if its dependents are themselves foundational components.

---

## 4. System Architecture

SentinelGraph is architectured as a multi-stage, data-driven pipeline implemented entirely in pure Python (standard library and pinned dependencies: NetworkX, SemVer, Packaging, PyYAML).

```mermaid
flowchart TD
    subgraph Data Acquisition & Normalization
        A["npm Registry<br/>(registry.npmjs.org)"] -->|Controlled Collector| B["Raw Packument JSONs<br/>(1,355 files)"]
        B -->|DatasetProcessor| C["Normalized Tables<br/>(packages.csv, dependencies.csv)"]
        D["OSV Database Archive<br/>(all.zip)"] -->|OSVCollector| E["Relational Advisory Tables<br/>(osv_advisories.csv)"]
    end

    subgraph Graph Analytics & Matching
        C -->|DependencyGraphBuilder| F["Directed GraphML Artifacts<br/>(Runtime & All-Declarations)"]
        F -->|GraphAnalyticsEngine| G["Topological Metrics<br/>(PR, In-Deg, Reach)"]
        C & E -->|VulnerabilityMatcher| H["Concrete Version Assessments<br/>(vulnerability_assessments.csv)"]
    end

    subgraph Prioritization & Evaluation
        G & H -->|RiskPrioritizer Engine| I["Prioritization Scores (M1–M8)<br/>(package_prioritization_scores.csv)"]
        I -->|Evaluator Engine| J["Comparative Evaluation<br/>(Spearman, Kendall, Top-k, Alpha Sweeps)"]
        J --> K["Verification Reports & Findings<br/>(CSV, JSON, Markdown)"]
    end
```

### 4.1 Subsystem Overview
1. **Ingestion & Safeguards (`src/ingestion/`):** Implements `NpmRegistryClient` with exponential backoff retry algorithms, HTTP 404/500 classification, and budget-constrained checkpoints.
2. **Normalization (`src/normalization/`):** Normalizes JSON responses into relational schemas, decoupling package identifiers from concrete releases.
3. **Graph Construction (`src/graph/`):** Generates multi-view directed graphs preserving declared SemVer constraints and dependency types (`dependencies`, `devDependencies`, `peerDependencies`, `optionalDependencies`).
4. **Custom PageRank (`src/graph/pagerank.py`):** Implements an independent, deterministic power-iteration PageRank algorithm ($\alpha=0.85$, $\text{tol}=10^{-6}$, $\text{max\_iter}=200$) with uniform dangling-node redistribution.
5. **Vulnerability Engine (`src/vulnerabilities/`):** Parses OSV JSON schema v1.6.0, evaluates concrete versions against SemVer ranges, and excludes withdrawn advisories.
6. **Prioritization & Scoring Engine (`src/scoring/`):** Implements methods M1–M8, fractional mid-ranks ($r_{\text{avg}}$), percentile normalization, top-$k$ cutoffs, and $\alpha$-sensitivity sweeps.

---

## 5. Dataset Collection and Preprocessing

The empirical dataset was collected from the live npm Registry and Google OSV database under strict reproducibility constraints.

### 5.1 Sampling Methodology & Seed Selection
To capture both foundational ecosystem infrastructure and diverse modular packages, sampling utilized a deterministic two-tiered strategy:
1. **Foundational Seed Tier (100 packages):** Highly cited packages across web frameworks (`express`, `koa`), runtime utilities (`lodash`, `chalk`), and build tooling.
2. **Ecosystem Expansion Tier (900 packages):** Deterministically selected unique packages collected by traversing incoming and outgoing dependency citations, recorded under collection seed checkpoints.

### 5.2 Dataset Reconciliation
The dataset bundle was audited and frozen in Phase 3.3. Reconciliation confirmed 100% data integrity:
- **Unique Package Names Analyzed:** Exactly 1,000.
- **Canonical Releases:** Exactly 1,000 package versions, designated by npm `dist-tags.latest` at the collection timestamp.
- **Raw Packuments:** 1,355 JSON files preserved under `dataset_bundle/raw/npm/packuments/` (1,000 canonical packages + 353 cached dependency targets + 2 collection failures).
- **Collection Failures:** Two packages (`@typescript/native` and `@repo/tsconfig`) returned HTTP 404 Not Found during collection. These packages were segregated with status `QUERY_FAILED` and strictly excluded from the 1,000-node scoring population.
- **Dependency Declarations:** Exactly 14,733 raw declarations parsed into `dependencies.csv`:
  - `devDependencies`: 9,841 (66.80%)
  - `dependencies` (runtime): 4,113 (27.92%)
  - `peerDependencies`: 478 (3.24%)
  - `optionalDependencies`: 301 (2.04%)

---

## 6. Dependency Graph Construction and Graph Metrics

### 6.1 Formal Graph Semantics
SentinelGraph models package relationships as a directed graph $G = (V, E)$:
- **Vertices ($V$):** Each vertex $v \in V$ represents a unique npm package name.
- **Directed Edges ($E$):** A directed edge $e = (u, v) \in E$ signifies that package $u$ specifies a dependency constraint on package $v$ ($u \to v$).
- **Risk Propagation Direction:** Vulnerability risk flows in the **reverse** direction ($v \to u$): if library $v$ contains a defect, upstream package $u$ that depends on $v$ is potentially exposed.

```mermaid
flowchart LR
    A["Package A<br/>(Client / App)"] -->|"Declares Dependency<br/>(Edge A -> B)"| B["Package B<br/>(Library)"]
    B -.->|"Vulnerability Risk Flow<br/>(Reversed Traversal B -> A)"| A
```

### 6.2 Multi-View Graph Definitions
Four graph views are constructed to decouple runtime dependency paths from development build-tooling cycles:

| Graph View | Nodes $|V|$ | Directed Edges $|E|$ | Isolates | Giant WCC | Operational Definition |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Induced Runtime (Primary Baseline)** | **1,000** | **2,223** | 134 | 850 | Subgraph induced by the 1,000 collected packages retaining only runtime `dependencies`. |
| **Induced All-Declarations (Sensitivity)** | **1,000** | **9,900** | 5 | 995 | Subgraph induced by the 1,000 packages across all declaration types. Contains 785-node SCC. |
| **Runtime Full Citation** | 2,599 | 4,113 | 91 | 2,357 | Runtime edges from 1,000 packages to all resolved targets (1,000 internal + 1,599 external). |
| **All-Declarations Full** | 4,488 | 14,733 | 4 | 4,484 | All declared edges from 1,000 packages to all resolved targets (1,000 internal + 3,488 external; 14,328 unique pairs). |

### 6.3 Topological Centrality Formulations
1. **In-Degree Centrality ($k_{\text{in}}$):**
   $$k_{\text{in}}(v) = \sum_{u \in V} \mathbb{I}((u, v) \in E)$$
   Measures immediate 1-hop client citations. In the primary runtime graph, 418 packages have $k_{\text{in}} = 0$.
2. **Downstream Reachability ($R_{\text{down}}$ — Blast Radius):**
   Computed via Breadth-First Search (BFS) on the reversed graph $G^T = (V, E^T)$:
   $$R_{\text{down}}(v) = |\{u \in V \setminus \{v\} \mid u \rightsquigarrow v \text{ in } G\}|$$
   Measures the total number of distinct upstream packages that transitively depend on $v$.
3. **Power-Iteration PageRank ($PR$):**
   $$PR_{t+1}(v) = \frac{1 - d}{N} + d \sum_{u \in B_v} \frac{PR_t(u)}{L(u)}$$
   where damping factor $d = 0.85$, $B_v$ is the set of packages declaring a dependency on $v$, and dangling nodes redistribute probability equally across all $N$ nodes.

---

## 7. OSV Advisory Enrichment and Vulnerability Assessment

### 7.1 Vulnerability Matching Engine
The OSV database snapshot was indexed into relational tables (`osv_advisories.csv`, `osv_affected_ranges.csv`). Concrete versions from `package_versions.csv` were evaluated using `VulnerabilityMatcher`:
- **SemVer Compliance:** Evaluated version strings against range constraints (e.g., `>= 1.0.0 < 1.4.2`).
- **Withdrawn Advisory Policy:** Withdrawn advisories were strictly excluded from active positive matches.
- **Boundary Validation:** Matcher correctness was verified against a dedicated 27-case boundary test suite (covering disjoint ranges, pre-releases, and invalid inputs).

### 7.2 Assessment Results
Across the 1,000 collected canonical package versions:
- `MATCHED_VULNERABILITY`: Exactly **6 packages** matched confirmed, active security advisories.
- `NO_KNOWN_MATCH`: Exactly **994 packages** had no active matching advisories.
- `QUERY_FAILED`: 2 packages (`@typescript/native`, `@repo/tsconfig`).
- `INCONCLUSIVE`: 0 packages.

### 7.3 Detailed Inventory of Verified Positive Flaws

| Package Name | Canonical Version | Advisory ID | CVE Alias | Advisory Severity | Published Date | Summary of Defect |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| **`hoek`** | `6.1.3` | `GHSA-c429-5p7v-vgjp` | CVE-2020-36604 | **HIGH** | 2022-09-25 | Prototype pollution vulnerability via `clone` function. |
| **`ammo`** | `3.0.3` | `GHSA-mg85-8mv5-ffjr` | None | **HIGH** | 2020-09-03 | Denial of Service flaw via malformed range headers. |
| **`hapi`** | `18.1.0` | `GHSA-7hx8-2rxv-66xv` | None | **HIGH** | 2020-09-03 | Denial of Service flaw in request payload processing. |
| **`node-forge`**| `1.4.0` | `GHSA-86w9-cpqp-85rv` | CVE-2026-33894 | **HIGH** | 2026-09-03 | Signature verification accepts extra nested DigestAlgorithms. |
| **`urllib`** | `4.9.0` | `GHSA-hq3h-g68c-hp78` | CVE-2026-55553 | **HIGH** | 2026-08-25 | Cross-origin redirect header credential leakage. |
| **`request`** | `2.88.2` | `GHSA-p8p7-x288-28g6` | CVE-2023-28155 | **MODERATE** | 2023-03-16 | Server-Side Request Forgery (SSRF) bypass flaw. |

---

## 8. Risk-Prioritization Methods M1–M8

SentinelGraph specifies and implements eight comparative prioritization models:

### 8.1 Analytical Fractional Mid-Ranking and Percentile Normalization
To prevent false precision from arbitrary sorting, all metrics are normalized using analytical fractional mid-ranks:
$$r_{\text{avg}}(x_i) = 1 + n_{\text{greater}}(x_i) + \frac{n_{\text{equal}}(x_i) - 1}{2}$$
$$\text{PctRank}(x_i) = \frac{N - r_{\text{avg}}(x_i)}{N - 1} \quad (N = 1,000)$$
- **Properties:** Range $[0, 1]$; strict monotonicity; exact rank-sum theorem: $\sum_{i=1}^N r_{\text{avg}}(x_i) = \frac{N(N+1)}{2} = 500,500.0$.
- **All-Equal Convention:** When all $N$ values are equal, $r_{\text{avg}} = \frac{N+1}{2} = 500.5$, yielding $\text{PctRank} = 0.5000$.

### 8.2 Formulation of Methods

#### M1: Vulnerability Severity Baseline (`M1_VULN_SEV`)
- **Formula:** $S_{\text{vuln}}(v) = \max_{a \in \text{Advisories}(v)} w_{\text{sev}}(a)$
- **Weights:** Proposed experimental ordinal mapping: `CRITICAL`=1.0, `HIGH`=0.8, `MODERATE`=0.5, `LOW`=0.2, `UNKNOWN`=0.35, `NONE`=0.0.
- **Aggregation:** Maximum Severity Policy ($\max$) aligns with CVSS worst-case triage conventions.

#### M2: Runtime PageRank Centrality (`M2_GRAPH_PR`)
- **Formula:** $S_{\text{PR}}(v) = \text{PctRank}(PR_{\text{runtime}}(v))$
- Captures recursive topological citation prestige.

#### M3: Runtime Distinct In-Degree (`M3_GRAPH_INDEG`)
- **Formula:** $S_{\text{in}}(v) = \text{PctRank}(k_{\text{in, runtime}}(v))$
- Captures immediate 1-hop client exposure.

#### M4: Runtime Downstream Blast Radius (`M4_GRAPH_REACH`)
- **Formula:** $S_{\text{reach}}(v) = \text{PctRank}(R_{\text{down, runtime}}(v))$
- Captures transitive cascade reachability.

#### M5: Composite Structural Exposure (`M5_GRAPH_COMPOSITE`)
- **Formula:** $S_{\text{graph}}(v) = \frac{1}{3} S_{\text{PR}}(v) + \frac{1}{3} S_{\text{in}}(v) + \frac{1}{3} S_{\text{reach}}(v)$
- Balanced structural baseline combining prestige, direct citation, and transitive cascade size.

#### M6: Gated Remediation Triage Multiplier (`M6_COMBINED_GATED`)
- **Formula:** $S_{\text{gated}}(v) = S_{\text{vuln}}(v) \times (1 + S_{\text{graph}}(v))$
- **Prerequisite Gating:** If $S_{\text{vuln}}(v) = 0.0$, $S_{\text{gated}}(v) = 0.0$. Graph structure functions strictly as a tie-breaker among confirmed flaws; unlabelled packages cannot enter the remediation triage queue.

#### M7: Additive Attack-Surface Monitoring Hybrid (`M7_COMBINED_ADDITIVE`)
- **Formula:** $S_{\text{additive}}(v) = \alpha S_{\text{vuln}}(v) + (1 - \alpha) S_{\text{graph}}(v)$ (default $\alpha = 0.5$)
- **Purpose:** Comprehensive ecosystem monitoring. Foundational packages without known flaws receive scores proportional to their structural reach, highlighting them for code audits and lockfile security.

#### M8: All-Declarations Sensitivity Model (`M8_SENSITIVITY_ALL`)
- **Formula:** $S_{\text{all}}(v) = S_{\text{vuln}}(v) \times (1 + S_{\text{graph\_all}}(v))$
- Uses structural percentiles from the induced all-declarations graph to quantify the distortion introduced by `devDependencies`.

---

## 9. Experimental Design and Evaluation Metrics

### 9.1 Rank Correlation Formulations
Correlations are calculated across all $N = 1,000$ packages using fractional mid-ranks:
- **Spearman Rank Correlation ($\rho$):**
  $$\rho = \frac{\sum_{i=1}^N (r_i - \bar{r})(s_i - \bar{s})}{\sqrt{\sum_{i=1}^N (r_i - \bar{r})^2 \sum_{i=1}^N (s_i - \bar{s})^2}}$$
- **Kendall's Tau-b ($\tau_b$ — Tie-Adjusted):**
  $$\tau_b = \frac{C - D}{\sqrt{(n_0 - T_X)(n_0 - T_Y)}}$$
  where $n_0 = \frac{N(N-1)}{2}$, $C$ is concordant pairs, $D$ is discordant pairs, and $T_X, T_Y$ adjust for tied pairs.

### 9.2 Top-$k$ Set Overlap and Jaccard Similarity
For triage queues $k \in \{10, 25, 50, 100\}$:
1. **Cutoff Score Determination:** $s_k = \text{score}_{(k)}$ at sorted descending position $k$.
2. **Strict Top-$k$ Set ($\text{Top}_k^{\text{strict}}$):** First $\min(k, N)$ packages under display sorting (score desc, package name asc).
3. **Tie-Expanded Top-$k$ Set ($\text{Top}_k^{\text{expanded}}$):**
   $$\text{Top}_k^{\text{expanded}} = \{p \in V \mid \text{score}(p) \ge s_k\}$$
4. **Jaccard Overlap:**
   $$J(A, B) = \frac{|A \cap B|}{|A \cup B|}$$

---

## 10. Results and Discussion

### 10.1 RQ1: Statistical Orthogonality of Centrality and Flaw Presence
Pairwise correlations confirm that vulnerability status and graph centrality are statistically orthogonal:

![Figure 1: Pairwise Spearman Rank Correlation Matrix](figures/fig1_rank_correlation_matrix.svg)

- $\rho(M1, M2) = -0.0062$ (PageRank)
- $\rho(M1, M3) = -0.0129$ (In-Degree)
- $\rho(M1, M4) = -0.0218$ (Reach)
- $\rho(M1, M5) = -0.0132$ (Composite Graph)
- **Discussion:** In the npm ecosystem, popular or central packages are neither significantly more nor significantly less likely to have disclosed OSV advisories than obscure leaf packages. Consequently, vulnerability scanners that rely exclusively on flaw severity completely overlook the structural blast radius of affected dependencies.

### 10.2 RQ2 & RQ3: Tie-Breaking Trajectory of Known-Positive Flaws
Under traditional severity baseline `M1`, five packages share HIGH severity and tie at analytical average rank **3.0** with zero discrimination:

![Figure 3: Positive Case Trajectory Across Paradigms](figures/fig3_positive_cases_trajectory.svg)

| Package | Flaw Severity | Runtime Centrality ($k_{\text{in}} \mid R_{\text{down}} \mid PR$) | M1 Rank | M6 Rank (Gated) | M7 Rank (Hybrid) | M8 Rank (All-Dec) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **`hoek`** | HIGH (0.8) | $8 \mid 9 \mid 0.003665$ (PR rank #26) | #3.0 | **#1.0** | **#1.0** | **#1.0** |
| **`ammo`** | HIGH (0.8) | $1 \mid 1 \mid 0.000682$ (PR rank #470) | #3.0 | **#2.0** | **#2.0** | #4.0 |
| **`hapi`** | HIGH (0.8) | $0 \mid 0 \mid 0.000608$ (Isolate) | #3.0 | **#4.0** | **#5.0** | #3.0 |
| **`node-forge`**| HIGH (0.8) | $0 \mid 0 \mid 0.000608$ (Isolate) | #3.0 | **#4.0** | **#5.0** | **#2.0** |
| **`urllib`** | HIGH (0.8) | $0 \mid 0 \mid 0.000608$ (Isolate) | #3.0 | **#4.0** | **#5.0** | #5.0 |
| **`request`** | MOD (0.5) | $2 \mid 2 \mid 0.000952$ (PR rank #265) | #6.0 | **#6.0** | **#3.0** | #6.0 |

- **Remediation Tie-Breaking in `M6`:** `M6` elevates `hoek` to rank #1.0 and `ammo` to #2.0 based on structural exposure. The three runtime isolates (`hapi`, `node-forge`, `urllib`) tie at average rank **#4.0** ($\frac{3+4+5}{3} = 4.0$).
- **Posture Monitoring Shift in `M7`:** In `M7`, `request` (MODERATE flaw, but 2 dependents) elevates to rank **#3.0**, outranking the zero-degree isolates (rank #5.0) because its structural exposure elevates monitoring urgency.

### 10.3 RQ4: Posture Stability Across Weight Sensitivity Sweeps ($\alpha$)
Evaluating M7 across $\alpha \in [0.0, 1.0]$ in steps of 0.1 reveals high ranking stability:

![Figure 2: M7 Weight Sensitivity Across Alpha](figures/fig2_alpha_sensitivity_sweep.svg)

- **High Concordance Window ($0.4 \le \alpha \le 0.9$):** Across this range, correlation against baseline $\alpha=0.5$ is $\rho \ge 0.9987$ and $\tau_b \ge 0.9962$. `hoek` is strictly rank #1.0 and `ammo` is strictly rank #2.0.
- **Crossover at $\alpha = 0.7$:** At $\alpha \ge 0.7$, flaw severity weight overcomes citation exposure, promoting the HIGH severity isolates (`hapi`, `node-forge`, `urllib`, rank #4.0) ahead of MODERATE `request` (rank #6.0).
- **Collapse at $\alpha = 1.0$:** At $\alpha = 1.0$, graph metrics vanish, collapsing all 5 HIGH packages back into the unranked tie at rank 3.0 ($\rho = 0.1388$).

### 10.4 RQ5: Runtime vs. All-Declarations Distortion (M8)
The sensitivity comparison in `M8` reveals the danger of incorporating build-time dependencies into security blast-radius models:
- **The 785-Node Giant SCC:** Development dependencies (`devDependencies`) create dense circular dependency chains among build tools (`eslint`, `babel`, `jest`, `webpack`), forming a giant strongly connected component of 785 packages.
- **Reachability Saturation:** All 785 packages in the SCC share the identical downstream reach count of **840**.
- **Distortion of `node-forge`:** In runtime, `node-forge` is an isolate (in-degree 0, reach 0). Under `M8`, declaring build-time dependencies connects it into the giant SCC, artificially jumping its rank from **#4.0** to **#2.0** ahead of `ammo` and `hapi`.
- **Conclusion:** Build-time tooling cycles do not represent runtime execution pathways. The induced runtime graph is essential to prevent false remediation triage distortion.

### 10.5 Top-$k$ Tie Saturation Analysis
Because only 6 packages have active flaws, the cutoff score $s_k$ for `M1` and `M6` at any $k > 6$ is **0.0000**:
- Under tie expansion, all 994 packages with score 0.0 meet $\text{score}(p) \ge 0.0$, expanding $|\text{Top}_k^{\text{expanded}}| = 1,000$.
- Strict top-$k$ at $k=10$ fills slots 7 through 10 using secondary alphabetical sorting (`@ajv-validator/config`, `@angular-devkit/build-optimizer`, etc.).
- Maintainers must understand that high strict top-$k$ Jaccard overlap between `M1` and `M6` at $k=10$ ($J=1.0000$) is an artifact of identical secondary alphabetical ordering, whereas tie-expanded Jaccard overlap accurately reveals the true set boundary.

---

## 11. Limitations and Threats to Validity

1. **Open-World Negative Assumption:** 994 packages have status `NO_KNOWN_MATCH`. This indicates no matching advisory in the OSV snapshot, NOT verified security. Consequently, calculating precision, recall, or ROC-AUC would be mathematically invalid.
2. **Small Positive Sample Size:** Exactly 6 packages in the sample possess active OSV advisories. These cases provide valuable qualitative demonstrations of tie-breaking, but are statistically insufficient to claim predictive superiority or train supervised machine learning models.
3. **Experimental Ordinal Mapping:** Severity weights (CRITICAL=1.0, HIGH=0.8, MODERATE=0.5, LOW=0.2, UNKNOWN=0.35, NONE=0.0) represent an experimental heuristic, not an actuarial measure of exploit probability.
4. **Declared vs. Installed Versions:** SentinelGraph analyzes declared SemVer constraints in package metadata, not lockfile-resolved dependency trees (`package-lock.json`).

---

## 12. Conclusion and Future Work

SentinelGraph establishes a mathematically grounded, reproducible framework for dependency graph analytics and software supply chain risk prioritization. By demonstrating that topological exposure is orthogonal to catalogued flaw severity, this study proves that traditional flaw-only scanning creates unmanageable tie blocks and ignores systemic blast radius. Vulnerability-gated prioritization (`M6`) successfully breaks severity ties by promoting high-exposure dependencies while preserving strict gating against unlabelled packages. Concurrently, additive monitoring (`M7`) provides foundational visibility into uncompromised critical infrastructure.

### Future Work
- **Call-Graph & Dynamic Reachability:** Integrating static call-graph reachability analysis to determine if vulnerable functions within `hoek` or `ammo` are actually invoked by client entrypoints.
- **Lockfile Resolution Trees:** Extending analysis to resolved lockfile trees (`package-lock.json`) across enterprise project codebases.
- **Cross-Ecosystem Generalization:** Applying the SentinelGraph framework to PyPI (Python) and Crates.io (Rust) ecosystems to analyze whether strongly connected component saturation is universal across package registries.

---

## 13. References

1. Decan, A., Mens, T., & Grosjean, P. (2019). An empirical comparison of dependency network evolution in seven software packaging ecosystems. *Empirical Software Engineering*, 24(1), 381-416. DOI: [10.1007/s10664-017-9589-y](https://doi.org/10.1007/s10664-017-9589-y).
2. Zimmermann, M., Staicu, C. A., Tenny, C., & Pradel, M. (2019). Small world with high risks: A study of security threats in the npm ecosystem. *Proceedings of the 28th USENIX Security Symposium (USENIX Security 19)*, pp. 995-1010.
3. Kula, R. G., German, D. M., Ouni, A., Ishio, T., & Inoue, K. (2018). Do developers update their library dependencies? An empirical study on the impact of security advisories on library migration. *Empirical Software Engineering*, 23(1), 384-417. DOI: [10.1007/s10664-017-9521-5](https://doi.org/10.1007/s10664-017-9521-5).
4. Mell, P., Scarfone, K., & Romanosky, S. (2007). The Common Vulnerability Scoring System (CVSS) and Its Applicability to Federal Agency Systems. *NIST Interagency Report 7435*. National Institute of Standards and Technology.
5. FIRST. (2019). Common Vulnerability Scoring System v3.1: Specification Document. *Forum of Incident Response and Security Teams (FIRST)*. https://www.first.org/cvss/v3.1/specification-document
6. Alfadel, M., Costa, D. E., Shihab, E., & Adams, B. (2023). On the Discoverability of npm Vulnerabilities in Node.js Projects. *ACM Transactions on Software Engineering and Methodology*, 32(4), Article 86, pp. 1-29. DOI: [10.1145/3576039](https://doi.org/10.1145/3576039).
7. Prana, G. A., Sharma, A., Shar, L. K., Foo, D., & Lo, D. (2019). Out of sight, out of mind? How vulnerable dependencies affect open-source projects. *Empirical Software Engineering*, 24(4), 1966-1996. DOI: [10.1007/s10664-018-9659-3](https://doi.org/10.1007/s10664-018-9659-3).
8. Cox, J., Bouwers, E., van Eekelen, M., & Visser, J. (2015). Measuring dependency freshness in software systems. *Proceedings of the 37th IEEE International Conference on Software Engineering (ICSE 2015)*, pp. 109-118. DOI: [10.1109/ICSE.2015.140](https://doi.org/10.1109/ICSE.2015.140).
9. Page, L., Brin, S., Motwani, R., & Winograd, T. (1999). The PageRank citation ranking: Bringing order to the web. *Stanford InfoLab Technical Report 1999-66*. Stanford University.
10. Jacobs, J., Romanosky, S., Edwards, B., Roytman, M., & Adjerid, I. (2021). Exploit Prediction Scoring System (EPSS). *Digital Threats: Research and Practice*, 2(3), Article 19, pp. 1-17. DOI: [10.1145/3436242](https://doi.org/10.1145/3436242).
11. Ohm, M., Plate, H., Sykosch, A., & Meier, M. (2020). Backstabber's knife collection: A review of open source software supply chain attacks. *Proceedings of the 17th International Conference on Detection of Intrusions and Malware, and Vulnerability Assessment (DIMVA 2020)*, Springer LNCS 12223, pp. 23-43. DOI: [10.1007/978-3-030-52683-2_2](https://doi.org/10.1007/978-3-030-52683-2_2).
12. Open Source Security Foundation. (2021). Open Source Vulnerability (OSV) Schema Specification v1.6.0. *Linux Foundation / OpenSSF*. https://ossf.github.io/osv-schema/

---

## 14. Appendix: Key Validation Results and Reproducibility

### A. Test Suite Summary
Executed synchronously via `.venv\Scripts\python.exe -m unittest discover -s tests`:
- **130 tests ran in 21.30s (0 failures, 0 errors, Exit Status: 0 OK).**

### B. Core Verified File Artifacts

| Artifact Relative Path | Records / Nodes | SHA-256 / Checksum Status |
| :--- | :---: | :--- |
| `dataset_bundle/processed/packages.csv` | 1,000 rows | Frozen (Phase 3.3 Audit) |
| `dataset_bundle/processed/dependencies.csv` | 14,733 rows | Frozen (Phase 3.3 Audit) |
| `dataset_bundle/processed/dependency_graph_induced_runtime.graphml` | 1,000 nodes, 2,223 edges | Frozen (Phase 3.3 Audit) |
| `dataset_bundle/processed/vulnerability_assessments.csv` | 1,002 rows | Frozen (Phase 3.3 Audit) |
| `dataset_bundle/processed/advisory_matches.csv` | 6 rows | Frozen (Phase 3.3 Audit) |
| `dataset_bundle/processed/package_prioritization_scores.csv` | 1,000 rows | Verified (Phase 4.2 Pipeline) |
| `dataset_bundle/processed/prioritization_pairwise_correlations.csv` | 64 pairs | Verified (Phase 4.3 Pipeline) |
| `dataset_bundle/processed/prioritization_topk_comparison.csv` | 144 comparisons | Verified (Phase 4.3 Pipeline) |
| `dataset_bundle/processed/alpha_sensitivity_results.csv` | 11 sweeps | Verified (Phase 4.3 Pipeline) |
| `dataset_bundle/processed/positive_case_ranking_comparison.csv` | 6 case studies | Verified (Phase 4.3 Pipeline) |
| `validation/phase5_readiness_audit.md` | Full inventory | Verified (Phase 5.0 Audit) |
