# SentinelGraph LA2 — Phase 02: PySpark Graph Analytics Documentation

**Laboratory Assignment 2 (LA2) — Big Data Analytics **  
**Official Project Title:** SentinelGraph: Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization  
**Team Role:** Member 1 — Graph Analytics Engineering  
**Engine:** Apache Spark / PySpark 3.5.9  
**Target Environment:** Google Colab / Local Workstation  

---

## 1. Executive Summary & Team Allocation

In modern software ecosystems such as **npm**, software applications rarely operate in isolation. Declaring direct dependencies pulls in vast trees of transitive packages. When assessing supply-chain exposure, traditional vulnerability triage (such as static CVSS lookup) fails because it is **topology-blind**: an isolated leaf library with zero dependents is scored identically to a foundational package upon which thousands of applications depend.

**Member 1** is responsible for establishing the graph analytics foundation across three distinct, academically rigorous structural models implemented natively in PySpark:

| Model ID | Method Name | PySpark Implementation | Complexity | Theoretical Paradigm |
| :---: | :--- | :--- | :---: | :--- |
| **Model 1** | In-Degree Centrality Ranking | DataFrame Aggregations & Joins | $O(V + E)$ | Direct 1-Hop Citation Exposure |
| **Model 2** | Power-Iteration PageRank Centrality | Spark RDD & Broadcast Vectors | $O(k \cdot (V + E))$ | Recursive Structural Prestige |
| **Model 3** | Downstream BFS Reachability Ranking | Adjacency Mapping on Reversed DAG | $O(V \cdot (V + E))$ | Transitive Cascading Blast Radius |

> [!IMPORTANT]
> **Academic Demarcation:** Graph analytics models evaluate the **structural supply-chain criticality** of packages. They are descriptive and recursive network algorithms, **not trained machine learning classifiers**. Structural prominence defines the *exposure surface* of a package, while vulnerability datasets provide the *threat status*.

---

## 2. Graph Semantics, Edge Orientation & Induced Topology

A central hazard in graph analytics is ambiguous edge direction. SentinelGraph strictly formalizes all graph semantics:

### A. Directed Edge Definition
Given two packages $A, B \in V$:
$$\text{Directed Edge } (A \to B) \iff \text{Package } A \text{ declares a dependency on package } B$$
- **Source Node ($A$):** Caller / Dependent (the package requiring functionality).
- **Target Node ($B$):** Callee / Dependency (the upstream provider being called).

### B. Induced Subgraph & Dependency Scope Filtering
In `dependencies.csv`, declarations span four distinct types across 14,733 raw declarations:
- `dependencies` (runtime): **4,113 declarations** (27.9%)
- `devDependencies` (build/test): **9,841 declarations** (66.8%)
- `peerDependencies` (host compatibility): **778 declarations** (5.3%)
- `optionalDependencies`: **1 declaration** (0.01%)

**Scientific Justification for Runtime Scope:**
When `devDependencies` are included, cyclical development tooling chains (`eslint`, `babel`, `webpack`, `jest`, `prettier`) create a massive 785-node Strongly Connected Component (SCC). In this cyclical structure, downstream reachability saturates universally to $>780$ packages, eliminating discriminatory prioritization power. By restricting analysis to runtime `dependencies` (`runtime_only=True`), the graph models actual production deployment risk:
- **Canonical Node Count ($|V|$):** 1,000 packages (from `packages.csv`).
- **Induced Runtime Directed Edges ($|E|$):** 2,223 unique directed edges connecting packages within $V$.
- **Self-Loops:** 0 self-loops exist in the canonical corpus ($A \to A$ dropped if encountered).
- **Dangling Nodes:** 721 packages declare zero outgoing runtime dependencies within the 1,000-node corpus.
- **Isolated Packages (Degree = 0):** Correctly retained in all models with zero degree, zero reach, and uniform teleportation mass.

---

## 3. Mathematical Formulations & Implementations

### Model 1: In-Degree Centrality Ranking

#### 1. Mathematical Formulation
The in-degree of a package node $v$ is the count of distinct packages that directly depend on $v$:
$$\text{deg}^-(v) = \sum_{u \in V} A_{u, v}$$
Where $A$ is the binary adjacency matrix of the runtime dependency graph ($A_{u, v} = 1$ if $u \to v$, else $0$).

#### 2. PySpark Implementation Architecture
- Incoming edges are grouped by target (`dependency_name`) using `edges_df.groupBy("dependency_name").agg(F.count("*").alias("in_degree"))`.
- A `full_outer` join with canonical `packages_df` guarantees that all 1,000 packages are present.
- Packages with no incoming edges are assigned `in_degree = 0` via `F.coalesce`.
- Deterministic ranking is computed via PySpark Window function:
  ```python
  window_spec = Window.orderBy(F.col("in_degree").desc(), F.col("package_name").asc())
  ranked_df = df.withColumn("rank_in_degree", F.row_number().over(window_spec))
  ```
- **Deterministic Tie-Breaking:** Stable alphabetical sorting on `package_name ASC` resolves identical degree values.

---

### Model 2: Power-Iteration PageRank Centrality Ranking

#### 1. Mathematical Formulation
PageRank measures recursive structural prestige: a package is important if it is depended upon by other important packages.

$$PR^{(t+1)}(v) = \frac{1 - \alpha}{N} + \alpha \sum_{u \in In(v)} \frac{PR^{(t)}(u)}{Out(u)} + \frac{\alpha}{N} \sum_{w \in Dangling} PR^{(t)}(w)$$

Where:
- $N = |V| = 1,000$ (total canonical packages).
- $\alpha = 0.85$ (damping factor representing the standard random-surfer probability).
- $In(v) = \{u \in V \mid u \to v\}$ (set of packages directly calling $v$).
- $Out(u) = |\{w \in V \mid u \to w\}|$ (out-degree of package $u$).
- $Dangling = \{w \in V \mid Out(w) = 0\}$ (packages with no outgoing runtime dependencies).
- **Dangling Mass Redistribution:** The total probability mass accumulated by dangling nodes is redistributed uniformly ($\frac{1}{N}$) across all nodes, guaranteeing probability conservation: $\sum_{v \in V} PR(v) = 1.0$.

#### 2. Convergence Criteria & Safeguards
- **Per-Node Tolerance:** $\text{tol} = 10^{-6}$.
- **Stopping Condition:** $\sum_{v \in V} |PR^{(t+1)}(v) - PR^{(t)}(v)| \le N \cdot \text{tol} = 10^{-3}$.
- **Maximum Iterations:** $\text{max\_iter} = 100$.
- **Distributed Catalyst Protection:** Rather than unrolling DataFrame query plans over 20+ iterations (which bloats Spark's Catalyst optimizer and triggers JVM stack overflows), PageRank uses Spark RDD operations with broadcast rank vectors (`sparkContext.broadcast(ranks)`).

---

### Model 3: Downstream BFS Reachability Ranking

#### 1. Mathematical Formulation
Downstream reachability represents the **transitive cascading blast radius** of package $v$: the total count of distinct packages that directly or indirectly depend on $v$.

$$\text{Reach}(v) = \left| \left\{ u \in V \setminus \{v\} \;\middle|\; \exists \text{ directed path from } u \text{ to } v \text{ in } G \right\} \right|$$

Equivalently, it is the reachable component size starting from $v$ on the **reversed dependency graph** $G^{rev} = (V, E^{rev})$ where $(v \to u) \in E^{rev} \iff (u \to v) \in E$:
$$\text{Reach}(v) = \left| BFS_{G^{rev}}(v) \setminus \{v\} \right|$$

#### 2. Algorithmic Safeguards & Constraints
- **Self-Exclusion:** Node $v$ is strictly excluded from its own reach count ($v \notin \text{Reach}(v)$). A node with no callers has $\text{Reach}(v) = 0$.
- **Cycle Safety:** A visited set `visited: Set[str]` tracks explored nodes at every traversal step, preventing infinite looping on dependency cycles.
- **Depth Bound:** Traversal is bounded at `max_depth = 20`, preventing unconstrained exploration in deep DAGs.

---

## 4. Empirical Benchmark Results & Verification

All three models were evaluated on the canonical 1,000-package npm dataset.

### A. Top-10 Comparative Ranking Table

| Rank | Model 1: In-Degree Centrality | Model 2: PageRank Centrality | Model 3: Downstream Reach (Blast Radius) |
| :---: | :--- | :--- | :--- |
| **1** | `semver` (49 citations) | `picomatch` ($PR = 0.008618$) | `picomatch` (96 downstream packages) |
| **2** | `debug` (42 citations) | `ms` ($PR = 0.007988$) | `ms` (84 downstream packages) |
| **3** | `chalk` (41 citations) | `debug` ($PR = 0.007895$) | `minimatch` (82 downstream packages) |
| **4** | `minimatch` (29 citations) | `chalk` ($PR = 0.006955$) | `debug` (81 downstream packages) |
| **5** | `commander` (25 citations) | `@jridgewell/sourcemap-codec` ($PR = 0.006877$) | `semver` (67 downstream packages) |
| **6** | `lodash` (25 citations) | `minimatch` ($PR = 0.006875$) | `chalk` (54 downstream packages) |
| **7** | `tinyglobby` (25 citations) | `@babel/helper-plugin-utils` ($PR = 0.006296$) | `@jridgewell/sourcemap-codec` (51 downstream packages) |
| **8** | `glob` (23 citations) | `@types/estree` ($PR = 0.006257$) | `fdir` (50 downstream packages) |
| **9** | `picomatch` (23 citations) | `semver` ($PR = 0.006136$) | `@types/estree` (48 downstream packages) |
| **10** | `magic-string` (21 citations) | `undici-types` ($PR = 0.005449$) | `tinyglobby` (47 downstream packages) |

### B. Mathematical Divergence Analysis: Why Rankings Differ

The empirical results reveal profound structural insights that justify why multiple graph models are essential:

1. **The `picomatch` Phenomenon (Rank 9 In-Degree vs. Rank 1 PageRank & Reach):**
   - In-degree only measures direct callers: `picomatch` has 23 direct callers (rank 9).
   - However, `picomatch` is depended upon by major path-matching middleware across CLI and bundling ecosystems.
   - Consequently, `picomatch` reaches **96 downstream packages** (9.6% of the entire ecosystem) and claims the **#1 PageRank prestige** ($0.008618$). In-degree severely understates its systemic risk.

2. **The `ms` Phenomenon (Rank 101 In-Degree vs. Rank 2 PageRank & Reach):**
   - `ms` (milliseconds conversion) has only 6 direct callers in the 1,000-package corpus (rank 101).
   - Yet one of its direct callers is `debug` (depended upon by 42 packages). Through `debug` and subsequent downstream chains, `ms` reaches **84 downstream packages** (rank 2) and attains **#2 PageRank prestige** ($0.007988$).
   - A triage strategy relying solely on direct in-degree would classify `ms` as negligible, overlooking its critical supply chain exposure.

3. **The `semver` Phenomenon (Rank 1 In-Degree vs. Rank 5 Reach vs. Rank 9 PageRank):**
   - `semver` is directly required by 49 packages for version string parsing, giving it the highest direct citation count.
   - However, many callers of `semver` are terminal leaf packages (e.g. standalone utilities) with no dependents of their own.
   - Thus, while direct citations are high, the transitive cascade terminates quickly, yielding a blast radius of 67 (rank 5) and PageRank of $0.006136$ (rank 9).

---

## 5. Statistical Correlation Analysis

To quantify metric redundancy versus orthogonality, pairwise **Spearman Rank Correlation ($\rho$)** was computed across all 1,000 packages:

| Metric Pair | Spearman $\rho$ | Statistical Interpretation |
| :--- | :---: | :--- |
| **In-Degree vs. PageRank** | `+0.9514` | **Very High Positive:** Packages with higher direct citations generally accumulate greater random-walk prestige. |
| **In-Degree vs. Downstream Reach** | `+0.9679` | **Very High Positive:** Direct citations track overall blast radius across the broader network envelope. |
| **PageRank vs. Downstream Reach** | `+0.9626` | **Very High Positive:** PageRank's recursive link weighting tracks the transitive reachability envelope with exceptional fidelity. |

---

## 6. Execution Runtime & Scalability Profile

Execution timings were recorded on Apache Spark 3.5.9 (`local[2]`):

| Component | Target Metric / Subgraph | Records / Iterations | Execution Time |
| :--- | :--- | :--- | :---: |
| **Data Ingestion** | 5 canonical CSVs | 1,000 pkgs / 14,733 deps | 10.77 s |
| **Model 1: In-Degree** | Direct citation aggregation | 1,000 pkgs | 2.37 s |
| **Model 2: PageRank** | Power iteration ($\alpha=0.85, \text{tol}=10^{-6}$) | 6 iterations (converged) | 18.67 s |
| **Model 3: Downstream Reach** | Cycle-safe BFS on $G^{rev}$ | 1,000 pkgs (max depth: 6, max reach: 96) | 5.54 s |
| **Total Graph Analytics Pipeline** | All 3 Models + Rankings | Complete 1,000-Node Corpus | **26.58 s** |

---

## 7. Artifact Directory Reference

The following artifacts have been deterministically generated in `artifacts/pyspark_graph_analytics/`:

- [`in_degree_rankings.csv`](file:///E:/SentinelGraph/artifacts/pyspark_graph_analytics/in_degree_rankings.csv): 1,000 rows (`package_name`, `in_degree`, `rank_in_degree`).
- [`pagerank_rankings.csv`](file:///E:/SentinelGraph/artifacts/pyspark_graph_analytics/pagerank_rankings.csv): 1,000 rows (`package_name`, `pagerank`, `rank_pagerank`).
- [`downstream_reach_rankings.csv`](file:///E:/SentinelGraph/artifacts/pyspark_graph_analytics/downstream_reach_rankings.csv): 1,000 rows (`package_name`, `downstream_reach`, `rank_downstream_reach`).
- [`graph_analytics_comparison.csv`](file:///E:/SentinelGraph/artifacts/pyspark_graph_analytics/graph_analytics_comparison.csv): 1,000 rows combining all three models side-by-side.
- [`experiment_summary.json`](file:///E:/SentinelGraph/artifacts/pyspark_graph_analytics/experiment_summary.json): Complete machine-readable configuration, convergence logs, and timings.
- [`EXPERIMENT_SUMMARY.md`](file:///E:/SentinelGraph/artifacts/pyspark_graph_analytics/EXPERIMENT_SUMMARY.md): Consolidated markdown summary report.
