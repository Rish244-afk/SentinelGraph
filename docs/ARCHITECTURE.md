# SentinelGraph — System Architecture Specification

## Executive Summary

SentinelGraph is an end-to-end software supply chain risk analytics and machine learning research platform designed to identify, quantify, prioritize, and remediate systemic vulnerabilities across open-source package dependency networks. Built around a canonical cohort of 1,000 npm ecosystem packages ($V = 1,000$, $E = 2,488$ direct runtime dependencies), the system unites deterministic graph topology analytics, Open Source Vulnerabilities (OSV) intelligence, an explainable eight-model multi-metric prioritization framework ($M_1$–$M_8$), an exact/greedy counterfactual remediation simulator, a dual-task machine learning research subsystem (systemic exposure prediction and risk formula surrogate learning), a FastAPI backend, and an interactive React/TypeScript analytical dashboard.

---

## 1. High-Level Architecture Overview

The system processes software supply chain artifacts through twelve distinct, decoupled subsystems. The diagram below illustrates the end-to-end data processing and inference lifecycle:

```mermaid
flowchart TD
    subgraph S1["1. Ingestion & Provenance"]
        NPM_REG["npm Registry API"] -->|Raw JSON Snapshot| RAW_NPM["data/raw/npm/"]
        OSV_API["OSV.dev API"] -->|Vulnerability Advisories| RAW_OSV["data/raw/vulnerabilities/"]
    end

    subgraph S2["2. Validation & Schema Normalization"]
        RAW_NPM --> NORM["Schema Normalizer & Validator"]
        RAW_OSV --> NORM
        NORM --> PROC["data/processed/ (1,000 Canonical Packages)"]
    end

    subgraph S3["3. Dependency Graph Construction & Analytics"]
        PROC --> GRAPH_BUILD["Directed Graph Construction (DiGraph)"]
        GRAPH_BUILD --> PR["PageRank Centrality (alpha=0.85)"]
        GRAPH_BUILD --> DEG["Degree Analytics (In, Out, Ratio)"]
        GRAPH_BUILD --> BFS["Reverse BFS (Downstream Reach & Depth)"]
        GRAPH_BUILD --> TOPO["Betweenness, Clustering, WCC"]
    end

    subgraph S4["4. Vulnerability Matching & CVSS Scoring"]
        PROC --> OSV_MATCH["SemVer Version Range Matcher"]
        RAW_OSV --> OSV_MATCH
        OSV_MATCH --> CVSS_ENGINE["CVSS Severity Aggregator (L, M, H, C)"]
    end

    subgraph S5["5. Deterministic Risk Prioritization (Operational Engine)"]
        PR --> PRIO_ENGINE["Multi-Metric Prioritization Engine"]
        DEG --> PRIO_ENGINE
        BFS --> PRIO_ENGINE
        CVSS_ENGINE --> PRIO_ENGINE
        PRIO_ENGINE --> M1_M8["Operational Models M1–M8 (M7 Additive Hybrid)"]
    end

    subgraph S6["6. Remediation Simulation & Optimization"]
        M1_M8 --> SIM_ENGINE["Counterfactual Graph Removal Engine"]
        GRAPH_BUILD --> SIM_ENGINE
        SIM_ENGINE --> EXACT_SOLVER["Exact Combinatorial Solver (4,096 states)"]
        SIM_ENGINE --> GREEDY_SOLVER["Greedy Heuristic Solver"]
    end

    subgraph S7["7. Dual ML Research Subsystem (Offline Experiments)"]
        PROC --> FEAT_EXTRACT["Comprehensive Feature Extractor (40 Feats)"]
        TOPO --> FEAT_EXTRACT
        CVSS_ENGINE --> FEAT_EXTRACT
        FEAT_EXTRACT --> T1_EXP["Task 1: Exposure Prediction (E1–E5)"]
        FEAT_EXTRACT --> T2_EXP["Task 2: Risk Surrogate Learning (R1–R4)"]
        T1_EXP --> ML_BUNDLE["artifacts/ml_models/ (.joblib, .json)"]
        T2_EXP --> ML_BUNDLE
    end

    subgraph S8["8. Application Layer"]
        M1_M8 --> FASTAPI["FastAPI REST Backend (application/backend)"]
        SIM_ENGINE --> FASTAPI
        ML_BUNDLE --> FASTAPI
        FASTAPI --> REACT_UI["React + TypeScript UI (application/frontend)"]
    end
```

---

## 2. Graph Directionality and Topological Semantics

Understanding the mathematical directionality of edges in SentinelGraph is essential for interpreting supply chain risk.

### Mathematical Formulation

In SentinelGraph, the dependency network is modeled as a directed graph $G = (V, E)$, where $V$ represents the set of packages in the ecosystem cohort, and $E$ represents the set of declared direct runtime dependencies:

$$\text{Edge }(u, v) \in E \iff \text{Package } u \text{ depends on Package } v$$

```mermaid
flowchart LR
    A["Package A (Consumer / Application)"] -->|depends on| B["Package B (Direct Dependency)"]
    B -->|depends on| C["Package C (Transitive Dependency)"]
```

### Topological Metrics and Supply Chain Semantics

| Metric | Graph Definition | Supply Chain Meaning |
| :--- | :--- | :--- |
| **Out-Degree** ($k_{\text{out}}$) | Count of outgoing edges from node $u$: $\lvert \{v \in V : (u, v) \in E\} \rvert$ | **Direct dependencies required by $u$**. A high out-degree means package $u$ imports many upstream libraries. |
| **In-Degree** ($k_{\text{in}}$) | Count of incoming edges into node $v$: $\lvert \{u \in V : (u, v) \in E\} \rvert$ | **Direct dependents of $v$**. A high in-degree means package $v$ is directly imported by many downstream packages in the cohort. |
| **Downstream Reachable Dependents** ($R_{\text{down}}$) | Reachable set from $v$ traversing edges in reverse in the transpose graph $G^T$: $\lvert \{u \in V : u \rightsquigarrow v \text{ in } G\} \rvert$ | **Transitive blast radius**. The total count of packages in the network that directly or transitively depend on $v$. A defect or compromise in $v$ impacts all $R_{\text{down}}$ packages. |
| **Downstream Max Depth** ($D_{\text{max}}$) | Maximum shortest path length from any upstream package to $v$ in $G$: $\max_{u \in V} \text{dist}_G(u, v)$ | **Dependency chain depth**. Measures how deeply embedded $v$ is inside downstream dependency trees. |
| **PageRank Centrality** ($PR$) | Stationary distribution of random walk on $G^T$ with damping factor $\alpha = 0.85$: $\mathbf{p} = \alpha \mathbf{A}^T \mathbf{D}^{-1} \mathbf{p} + \frac{1 - \alpha}{N} \mathbf{1}$ | **Systemic authority / importance**. Measures recursive structural centrality: a package is central if it is depended on by other highly depended-upon packages. |
| **Betweenness Centrality** ($BC$) | Fraction of all shortest paths passing through node $v$: $\sum_{s \ne v \ne t} \frac{\sigma_{st}(v)}{\sigma_{st}}$ | **Bridge / bottleneck status**. Measures whether $v$ sits on critical transit paths between independent dependency clusters. |
| **Clustering Coefficient** ($CC$) | Ratio of existing edges between neighbors of $v$ to maximum possible edges | **Local network cohesion**. Measures whether dependents and dependencies of $v$ also depend on each other. |
| **Weakly Connected Component (WCC)** | Size of connected component containing $v$ in the underlying undirected graph | **Ecosystem reachability envelope**. Identifies isolated subgraphs vs the massive connected component. |

> [!IMPORTANT]
> Because package $A$ depends on package $B$ ($A \to B$), **vulnerability risk and impact flow upstream** (opposite to edge direction). If library $C$ is compromised, $B$ is affected, and consequently $A$ is affected. Downstream reach is computed via Breadth-First Search (BFS) on the transpose graph $G^T$.

---

## 3. Detailed Component Breakdown

### 3.1. Ingestion and Provenance Layer (`src/data_ingestion/`)
- **npm Ingestion Engine (`npm_client.py`):** Fetches metadata directly from the public npm Registry (`https://registry.npmjs.org/`). Extracts package names, SemVer release histories, maintainers, license declarations, package description, repository URLs, binary executables (`bin`), engines (`node`), and dependency blocks (`dependencies`, `devDependencies`, `peerDependencies`, `optionalDependencies`).
- **OSV Intelligence Engine (`osv_client.py`):** Interrogates the Google Open Source Vulnerabilities (OSV) API (`https://api.osv.dev/v1/query`) for every package in the cohort. Ingests full advisory payloads containing CVE identifiers, GHSA identifiers, CVSS v3.x vector strings, affected SemVer version ranges, fixed versions, and advisory timestamps.
- **Audit Preservation:** All raw JSON responses are persisted immutably with timestamped provenance logs in `data/raw/npm/` and `data/raw/vulnerabilities/`.

### 3.2. Data Normalization and Schema Validation (`src/preprocessing/`)
- Validates data against strict typing schemas (`data_dictionary.md`).
- Resolves SemVer version strings into standard SemVer 2.0.0 components (major, minor, patch, prerelease tags).
- Standardizes dependency requirement strings (exact, caret `^`, tilde `~`, wildcard `*`, unbounded `>=`).
- Produces clean tabular Parquet and CSV files in `data/processed/`.

### 3.3. Graph Construction and Topological Analytics (`src/graph_construction/`, `src/analytics/`)
- Constructs the directed dependency graph using both **NetworkX** (for exact deterministic small-to-medium graph verification and test assertions) and **Apache PySpark GraphFrame/DataFrame abstractions** (for scalable distributed analytics).
- Projects runtime dependencies into a filtered subnetwork where edge $A \to B$ exists if and only if both $A$ and $B$ reside in the canonical 1,000-package cohort.
- Computes in-degree, out-degree, PageRank ($\alpha = 0.85$, convergence tolerance $\epsilon = 10^{-6}$), betweenness centrality, clustering coefficients, and downstream reachable components.

### 3.4. Vulnerability Matching and Severity Engine (`src/vulnerability/`)
- Matches package runtime versions against OSV affected version ranges using strict SemVer range evaluation (`semver_evaluator.py`).
- Parses CVSS v3.1 vector strings to obtain base scores ($0.0$ to $10.0$) and categorizes severity tiers:
  - Low: $0.1 \le \text{CVSS} \le 3.9$
  - Medium: $4.0 \le \text{CVSS} \le 6.9$
  - High: $7.0 \le \text{CVSS} \le 8.9$
  - Critical: $9.0 \le \text{CVSS} \le 10.0$
- Aggregates advisory counts, maximum CVSS score, mean CVSS score, and weighted severity scores.

### 3.5. Multi-Metric Risk Prioritization Engine (`src/scoring/`)
The operational risk prioritization engine calculates eight deterministic scoring models ($M_1$ through $M_8$) for each package:

$$\begin{aligned}
M_1 &= S_{\text{vuln}} \quad &&\text{(Vulnerability Severity Baseline)} \\
M_2 &= S_{\text{PR}} \quad &&\text{(Runtime PageRank Centrality Baseline)} \\
M_3 &= S_{\text{deg}} \quad &&\text{(Runtime In-Degree Baseline)} \\
M_4 &= S_{\text{reach}} \quad &&\text{(Runtime Downstream Reach Baseline)} \\
M_5 &= S_{\text{graph}} = \frac{1}{3}(S_{\text{PR}} + S_{\text{deg}} + S_{\text{reach}}) \quad &&\text{(Composite Exposure Baseline)} \\
M_6 &= S_{\text{graph}} \times \mathbf{1}_{\{S_{\text{vuln}} > 0\}} \quad &&\text{(Gated Remediation Triage Multiplier)} \\
M_7 &= \alpha S_{\text{vuln}} + (1 - \alpha) S_{\text{graph}} \quad (\text{default } \alpha = 0.5) \quad &&\text{(Additive Attack-Surface Hybrid)} \\
M_8 &= S_{\text{all\_declarations}} \quad &&\text{(All-Declarations Sensitivity Model)}
\end{aligned}$$

- All sub-scores ($S_{\text{vuln}}, S_{\text{PR}}, S_{\text{deg}}, S_{\text{reach}}, S_{\text{graph}}$) are normalized to $[0, 100]$ using min-max scaling across the cohort.
- $M_7$ balances inherent vulnerability severity and topological attack-surface exposure, ensuring packages with both critical vulnerabilities and massive blast radii are ranked at the top of remediation queues.

### 3.6. Counterfactual Remediation Simulation (`src/simulation/`, `src/optimization/`)
- Simulates the security impact of patching or removing vulnerable packages.
- **Exact Combinatorial Solver (`optimization_engine.py`):** Evaluates all $2^K$ candidate remediation subsets ($K = 12$, $2^{12} = 4,096$ exact subset evaluations). Computes total network risk reduction and identifies Pareto-optimal remediation strategies under budget constraints.
- **Greedy Heuristic Solver:** Sequentially selects the package yielding the maximal marginal reduction in composite risk per unit effort, scaling linearly to large networks.

### 3.7. Dual ML Research Subsystem (`src/ml/`)
The machine learning subsystem conducts controlled empirical investigations across two distinct supply chain risk prediction tasks:
1. **Task 1 — Systemic Exposure Prediction:** Predicts whether a package has high dependency-network exposure ($\text{downstream\_dependents\_count\_runtime} \ge 8$, top 19.6% prevalence) across five feature configurations (E1–E5) using six diverse model families.
2. **Task 2 — Overall Risk Prioritization Surrogate:** Evaluates the capacity of machine learning models to approximate SentinelGraph's deterministic $M_7$ risk formula ($M_7 = 0.5 S_{\text{vuln}} + 0.5 S_{\text{graph}}$) across four feature representations (R1–R4), performing both continuous score regression ($R^2$, MAE, Spearman $\rho$) and high-priority classification (top 20% triage).

### 3.8. Application Backend (`application/backend/`)
- Built with **FastAPI** (`src/main.py`), offering high-performance, asynchronous REST endpoints:
  - `GET /api/packages`: Paginated package inventory with metadata and scores.
  - `GET /api/graph`: Directed graph nodes and edges formatted for web visualization.
  - `GET /api/prioritization`: Full $M_1$–$M_8$ ranking tables and distributions.
  - `POST /api/simulation/run`: Interactive counterfactual remediation simulation.
  - `GET /api/ml/metrics`: Unified dual ML experiment performance summaries.
  - `GET /api/ml/exposure-experiments`: Detailed E1–E5 classification benchmarks.
  - `GET /api/ml/risk-experiments`: Detailed R1–R4 regression and classification metrics.
  - `POST /api/ml/predict`: Real-time exposure inference using validation-calibrated models.

### 3.9. Web User Interface (`application/frontend/`)
- Built with **React 18**, **TypeScript**, and **Vite**.
- Features interactive network visualization via Cytoscape/vis-network, live filtering by risk tiers, remediation budget sliders, and dedicated dual ML research tabs displaying validation-selected winners, untouched test metrics, and scientific framing disclosures.

---

## 4. Separation of Production Risk Prioritization and Offline ML Research

A fundamental architectural principle of SentinelGraph is the strict separation between the **operational risk prioritization engine** and the **offline ML research subsystem**:

```mermaid
flowchart TD
    subgraph PROD["Operational Engine (Deterministic & Explainable)"]
        PROD_IN["Package Metadata + OSV Data + Graph Structure"] --> PR_DEG["Topological Analytics"]
        PR_DEG --> FORMULA["Analytical Risk Formulas M1–M8"]
        FORMULA --> DECISION["Deterministic Security Triage Queue (M7)"]
        DECISION --> SIM_OPT["Remediation Simulation & Solver"]
    end

    subgraph OFFLINE["Research Subsystem (Statistical & Exploratory)"]
        PROD_IN --> FE_MATRIX["Feature Extractor (E1–E5, R1–R4)"]
        FE_MATRIX --> TRAIN_SPLIT["Stratified Split (700 Train / 150 Val / 150 Test)"]
        TRAIN_SPLIT --> FIT_MODELS["Model Training & Validation Calibration"]
        FIT_MODELS --> METRICS_EVAL["Scientific Evaluation & Generalization Benchmarks"]
    end

    PROD -.->|Provides Target Labels & Validation Baselines| OFFLINE
    OFFLINE -.->|Exposes Inference Endpoints for Exploratory Triage| PROD
```

### Architectural Distinctions

| Dimension | Operational Prioritization Engine ($M_1$–$M_8$) | Dual ML Research Subsystem (E1–E5, R1–R4) |
| :--- | :--- | :--- |
| **Execution Paradigm** | Deterministic mathematical calculation | Statistical machine learning inference |
| **Auditability & Explainability** | 100% transparent: exact additive and multiplicative formulas with verifiable components | Statistical tree ensemble predictions; feature importance rankings |
| **Failure Mode** | Bounded and deterministic; missing data handled with explicit zero-defaults | Approximation errors, distribution shift, threshold sensitivity |
| **Primary Purpose** | Production security triage, compliance reporting, and actionable remediation planning | Research inquiry: assessing whether package metadata can predict structural exposure and whether ML can act as a surrogate for complex multi-metric ranking |
| **Target Role** | Generates ground-truth prioritization scores ($M_1$–$M_8$) | Evaluates predictive accuracy against graph-derived labels ($R_{\text{down}} \ge 8$) and formula surrogate targets ($M_7$) |

---

## 5. Apache Spark Deployment Architecture

SentinelGraph leverages **Apache Spark 3.5.9** (PySpark) with Java 17 for scalable big data analytics.

### Local Single-Node Execution Model

For the 1,000-package research cohort, Spark operates in single-node local execution mode:

$$\text{Execution Mode: } \texttt{local[*]}$$

- **Core Allocation:** Spark binds to all available physical/logical CPU cores on the local machine (`local[*]`).
- **Driver and Executor Concurrency:** In `local[*]` mode, the driver and single executor share the same Java Virtual Machine (JVM) process, eliminating inter-node network serialization.
- **Memory Allocation:** Configured with `spark.driver.memory = 4g` and `spark.executor.memory = 4g`, providing ample headroom for DataFrame caching, edge-list projections, and MLlib vector assembly.
- **PySpark-NetworkX Interchange:** Large-scale transformations and degree aggregations execute via Spark DataFrames; results are exported to optimized Pandas/CSV formats for downstream consumption.

### Distributed Cluster vs. Local Execution Architecture

To maintain rigorous academic honesty, SentinelGraph explicitly documents the trade-offs of local Spark execution:

```mermaid
flowchart LR
    subgraph LOCAL["Current Implementation: Single-Node local[*]"]
        DRIVER_L["Spark Driver / Executor (Shared JVM)"]
        DRIVER_L --> RAM_L["Shared In-Memory RAM (4GB)"]
        DRIVER_L --> DISK_L["Local NVMe Disk I/O"]
    end

    subgraph CLUSTER["Production Target: Distributed Multi-Node Cluster"]
        MASTER["Cluster Master / YARN / K8s"]
        MASTER --> WORKER1["Worker Node 1 (Executor)"]
        MASTER --> WORKER2["Worker Node 2 (Executor)"]
        MASTER --> WORKER3["Worker Node 3 (Executor)"]
        WORKER1 <-->|Network Shuffle| WORKER2
        WORKER2 <-->|Network Shuffle| WORKER3
        WORKER1 --> HDFS["Distributed Storage (HDFS / S3)"]
    end
```

### Architectural Implications of Single-Node Execution
1. **Zero Network Shuffle Overhead:** Graph edge shuffling occurs entirely in shared memory, masking the latency penalties that distributed Spark clusters experience during wide transformations (e.g., `groupByKey`, PageRank iterations across distributed partitions).
2. **Deterministic Partitioning:** Single-node execution avoids cluster partition stragglers and out-of-order task completions.
3. **Cluster Scalability Path:** The PySpark code is written using native DataFrame and MLlib transformations, ensuring direct portability to multi-node standalone, YARN, or Kubernetes clusters when scaling to the multi-million package npm registry.

---

## 6. Storage Layers and Data Lifecycle

The file system and artifact repository structure follows a strict immutability hierarchy:

```
E:\SentinelGraph/
├── data/
│   ├── raw/                       # Immutable source snapshots
│   │   ├── npm/                   # Raw registry JSON files per package
│   │   └── vulnerabilities/       # Raw OSV API JSON responses
│   ├── processed/                 # Curated canonical datasets
│   │   ├── packages.parquet       # Normalized package metadata
│   │   ├── dependencies.parquet   # Directed runtime edge list (A -> B)
│   │   ├── vulnerabilities.parquet# Parsed and matched OSV records
│   │   └── graph_metrics.csv      # Precomputed topological features
│   └── canonical_1000_manifest.csv# Frozen 1,000-package cohort definition
├── artifacts/
│   ├── ml_models/                 # Serialized model bundles and metrics
│   │   ├── exposure_best_model.joblib
│   │   ├── exposure_best_preprocessor.joblib
│   │   ├── exposure_experiments_metrics.json
│   │   ├── exposure_feature_schema.json
│   │   ├── exposure_model_metadata.json
│   │   ├── risk_best_classifier.joblib
│   │   ├── risk_best_regressor.joblib
│   │   ├── risk_experiments_metrics.json
│   │   ├── risk_feature_schema.json
│   │   └── risk_model_metadata.json
│   └── ml_experiments/            # Legacy baseline experiment artifacts
├── results/
│   ├── tables/                    # Summary CSVs and comparison tables
│   └── figures/                   # High-resolution SVG/PNG charts
└── docs/                          # Formal research documentation
```

---

## 7. Security and Access Boundary Architecture

1. **Zero Credential Hardcoding:** No API keys, credentials, or personal access tokens are stored in configuration files or code. The OSV API is queried via its open unauthenticated REST interface. Optional GitHub Advisory queries read `GITHUB_TOKEN` strictly from environment variables.
2. **Network Sandboxing:** Backend APIs do not execute arbitrary shell commands or dynamic package installations. Remediation simulations run strictly in-memory on in-memory graph copies.
3. **CORS and API Safety:** FastAPI middleware is explicitly configured to whitelist localhost development ports (`http://localhost:5173`, `http://127.0.0.1:5173`) with strict HTTP header isolation.
