# SentinelGraph

**Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization**

SentinelGraph is an evidence-driven big data analytics research system designed to analyze open-source software dependency networks, cross-reference package versions with known vulnerability records, quantify downstream blast radius, and provide an explainable package prioritization model for security remediation.

---

## 1. Architectural Foundations

SentinelGraph strictly decouples four distinct concepts:
1. **Structural Importance:** Network topology properties such as in-degree, out-degree, PageRank centrality, and shortest-path distances.
2. **Downstream Reach / Impact:** Traversal-based reachable node counts discovered via reverse breadth-first search (BFS).
3. **Verified Vulnerability Status:** Authentic vulnerability advisories retrieved from OSV (and enriched via GitHub Security Advisories) matched to observed package versions.
4. **Prioritization Score:** A composite, parameter-weighted score designed to guide remediation, with explicit rationale attribution and sensitivity testing.

> **Critical Scientific Distinction:** Declared dependency ranges (e.g., `^4.17.15`, `>=1.0.0`) are dependency constraints, **not** resolved or installed versions. In addition, structural importance in a dependency graph is never treated as synonymous with vulnerability or malice.

---

## 2. Mandatory 5-State Vulnerability Query Model

To ensure scientific integrity and eliminate the "0 vulnerable observed versions" limitation identified in prior runs, SentinelGraph enforces a strict 5-state vulnerability query outcome model:

| Status Code | Description | Semantics |
| :--- | :--- | :--- |
| `SUCCESS_WITH_MATCHES` | Query succeeded with HTTP 200; $\ge 1$ verified advisory found. | Package version is confirmed vulnerable. |
| `SUCCESS_NO_MATCH` | Query succeeded with HTTP 200; 0 matching advisories found. | Package version has no documented advisory in source database. |
| `REQUEST_FAILED` | Network failure, timeout, HTTP 4xx/5xx, rate limit. | Query failed. **Never** converted into a "safe" or non-vulnerable label. |
| `INVALID_INPUT` | Malformed package name, empty version, or invalid syntax. | Input error. Marked for review. |
| `INCONCLUSIVE` | Ambiguous ecosystem, conflicting data, unresolvable range. | Inconclusive evidence. Requires secondary verification. |

> **Audit Insight:** The OSV API requires strictly lowercase `ecosystem: "npm"`. Querying with uppercase `"NPM"` returns `HTTP 400 Bad Request`. Our data models and configuration strictly enforce lowercase normalization at the schema boundary.

---

## 3. Directory Layout

```
E:\SentinelGraph\
│
├── config/                          # Central configuration and loader
│   ├── __init__.py
│   ├── config.yaml                  # Master settings (timeouts, limits, paths, weights)
│   └── loader.py                    # Schema-anchored configuration parser
│
├── src/                             # Core Python source package
│   ├── __init__.py
│   ├── schemas/                     # Strongly typed data models
│   │   ├── __init__.py
│   │   └── common.py                # QueryStatus, DependencyEdge, Metadata, Prioritization
│   ├── utils/                       # Shared utilities
│   │   ├── __init__.py
│   │   └── logger.py                # Dual console + rotating file + structured JSON logging
│   ├── ingestion/                   # (Phase 2) npm Registry ingestion client
│   ├── vulnerabilities/             # (Phase 3) OSV & GitHub Advisory API integration
│   ├── normalization/               # (Phase 4) Data validation, cleaning, and normalization
│   ├── graph/                       # (Phase 5) Directed graph construction, NetworkX analytics & custom PageRank
│   ├── prioritization/              # (Phase 6) Explainable package prioritization engine
│   ├── simulation/                  # (Phase 7) Edge removal & patch counterfactual simulation
│   ├── optimization/                # (Phase 7) Budget-constrained knapsack remediation
│   └── evaluation/                  # (Phase 8) Scalability profiling & benchmark experiments
│
├── tests/                           # Deterministic automated unit and integration tests
│   ├── __init__.py
│   ├── fixtures/                    # Hand-verifiable test fixtures (clearly labeled)
│   └── test_scaffolding.py          # Phase 1 scaffolding, schema, and logging tests
│
├── data/                            # Persistent data layers (no mock data)
│   ├── raw/                         # Immutable raw responses (npm, OSV, GitHub)
│   ├── processed/                   # Cleaned parquet/CSV tables and edge lists
│   └── external/                    # Documented ground-truth benchmark datasets
│
├── results/                         # Evaluation artifacts
│   ├── tables/                      # Prioritization outputs and comparison metrics
│   └── figures/                     # Publication-ready visualizations
│
├── docs/                            # Research documentation and policies
│   ├── data_dictionary.md           # Entity schemas, constraints, and types
│   ├── architecture.md              # Pipeline diagrams and technical design
│   └── data_preservation_policy.md  # Raw immutability, SHA-256 manifests, and backup policy
├── logs/                            # Rotating plaintext and structured JSON logs
├── .gitignore                       # Git exclusions (.venv, caches, secrets, logs)
└── requirements.txt                 # Pinned Python package manifest (pyyaml==6.0.3)
```

---

## 4. Setup and Verification

### Environment Activation
The project runs within an isolated virtual environment on Volume E:
```powershell
# Activate the virtual environment
E:\SentinelGraph\.venv\Scripts\Activate.ps1
```

### Running the Test Suite
All tests run deterministically without external network or API dependencies:
```powershell
python -m unittest tests/test_scaffolding.py
```
Expected output:
```
...........
----------------------------------------------------------------------
Ran 11 tests in 0.045s

OK
```

---

## 5. Development Phases & Milestone Delivery Status

- [x] **Phase 0: Read-Only Workspace Audit & Historical Baseline Discovery**
  - Audited historical artifacts, established immutability protocols, and verified SHA-256 baselines.
- [x] **Phase 1: Workspace Scaffolding, Environment, Configuration & Base Schemas**
  - Configured typed schemas, YAML loaders, structured logging, and verified deterministic unit test suite.
- [x] **Phase 2: Authentic npm Registry Data Ingestion & Provenance Logging**
  - Collected canonical 1,000 package manifests and 14,733 declared dependency edges with full audit manifests.
- [x] **Phase 3: OSV & GitHub Vulnerability Ingestion with 5-State Verification**
  - Implemented 5-state Open-World matching protocol; isolated 6 confirmed live matches (`hoek`, `ammo`, `hapi`, `node-forge`, `urllib`, `request`), 994 `NO_KNOWN_MATCH`, and 2 `QUERY_FAILED`.
- [x] **Phase 4: Data Cleaning, Normalization & Common Tabular Schema**
  - Case-insensitive canonical key normalization, self-loop pruning, isolating exactly 2,223 unique induced runtime edges (out of 4,113 runtime / 14,733 total declarations) across 1,000 canonical packages; 85.0% giant WCC (850 packages) in runtime graph, 99.5% (995 packages) in all-declarations graph.
- [x] **Phase 5: Directed Dependency Graph Construction & Graph Analytics**
  - NetworkX & Pure-Python Graph Analytics: Built directed graph (`DiGraph`, `MultiDiGraph`) via NetworkX. Implemented custom deterministic power-iteration PageRank ($PR$, damping $\alpha=0.85$, $tol=10^{-6}$), in-degree centrality, and downstream reversed BFS reachability in `src/graph/`.
  - Tabular PySpark Engine: PySpark 3.5.9 used in single-machine `local[*]` mode for DataFrame ETL, manifest feature transformation, and ML model training in `src/pyspark_pipeline/`. (Multi-node Spark GraphX and HDFS are theoretical scope and not implemented).
- [x] **Phase 6: Explainable Risk Prioritization & Baseline Benchmarking**
  - Evaluated 8 heuristic prioritization formulas (M1–M8) in `src/scoring/risk_prioritizer.py`. Assembled 11 manifest-only predictors (excluding direct graph centralities and vulnerability labels to prevent direct target leakage); implemented 9-model supervised ML suite in `src/pyspark_pipeline/` running on single-machine PySpark (7 models via Spark MLlib, 2 models via native XGBoost and LightGBM; models do not claim zero statistical leakage or external generalization). Developed **Dual-View Threshold Calibration ($\tau^*$)** resolving class-imbalance zero-recall collapse.
- [x] **Phase 7: Simulation, Counterfactual Analysis & Remediation Optimization**
  - Evaluated 15 graph intervention scenarios ($\Delta\text{Reach}$); implemented Integer Linear Programming (ILP) and greedy heuristic knapsack solvers showing Pareto-optimal risk reduction.
- [x] **Phase 8: Experimental Evaluation, Visualizations & Scalability Profiling**
  - Generated 6 publication figures (`artifacts/figures/`); profiled PySpark shuffle partition scaling, local[*] throughput, and memory bounds.
- [x] **Phase 9: Academic Deliverables, Final Research Report & Viva Demonstration**
  - Authored comprehensive final scientific report ([SentinelGraph_LA2_Final_Report.md](docs/SentinelGraph_LA2_Final_Report.md)), submission dossiers, and complete Jupyter notebook ([SentinelGraph_LA2.ipynb](notebooks/SentinelGraph_LA2.ipynb)).
- [x] **Phase 10–13: Full-Stack Cyber Command Center Application**
  - Production FastAPI analytical backend + React 18 TypeScript Three.js 3D Force Galaxy dashboard running live on port 8000 ([Application Guide](docs/application/README.md)).
- [x] **Laboratory Deliverable: Apache Spark Performance Analysis Worksheet**
  - Executed automated PySpark benchmark suite, captured 6 high-res Spark UI screenshots, and compiled completed Word document deliverable ([validation/spark_worksheet/](validation/spark_worksheet/)).

---

## 6. Running the Full-Stack Application & Demonstration Workflow

### Backend & Frontend Startup
```powershell
# 1. Start FastAPI backend (Terminal 1)
Set-Location E:\SentinelGraph
$env:PYTHONPATH = "E:\SentinelGraph"
E:\SentinelGraph\.venv\Scripts\python.exe -m uvicorn application.backend.main:app --host 127.0.0.1 --port 8000

# 2. Start React/Vite frontend (Terminal 2)
Set-Location E:\SentinelGraph\application\frontend
$env:NODE_OPTIONS = "--max-old-space-size=512"
npm run dev -- --host 127.0.0.1 --port 5173
```
Open `http://127.0.0.1:5173` in a browser (FastAPI API docs available at `http://127.0.0.1:8000/docs`).

### Verified Non-Spark Regression Tests
```powershell
Set-Location E:\SentinelGraph
$env:PYTHONPATH = "E:\SentinelGraph"
E:\SentinelGraph\.venv\Scripts\python.exe -m pytest tests/test_ml_dual_experiments.py -k "npm_metadata or ablation or jsonstream or collision" --tb=short -q
E:\SentinelGraph\.venv\Scripts\python.exe -m pytest application/backend/tests tests/test_risk_prioritizer.py tests/test_ml_exposure_models.py tests/test_suspicious_package_detector.py --tb=short -q
```

### Live Demonstration Sequence
1. **Ecosystem Overview (`CommandCenter`):** Show 1,000 canonical npm packages, 2,223 induced runtime edges, and 6 matched OSV vulnerable packages.
2. **Dependency Graph (`GraphUniverse3D`):** Inspect downstream blast radius (`downstream_dependents_count_runtime`) and structural centrality.
3. **Vulnerability Intelligence & Suspicious-Package Triage:** Review 5-state OSV matching (`SUCCESS_WITH_MATCHES` vs `NO_KNOWN_MATCH`) and explainable heuristic triage (`/api/security/*`).
4. **Risk Prioritization & Budget Optimization (`OptimizationExplorer`):** Show M1–M8 rankings (`M7 = 0.5*S_vuln + 0.5*M5`, Top-20% cutoff `40.1735`) and budget-constrained remediation.
5. **ML Experiments (`MLExperimentView`):** Show verified `E3_CLEAN` (`F1=0.8125`), `E4_CLEAN` (`F1=0.7941`), and `E5_CLEAN` (`F1=0.7812`) cards served via `/api/ml/exposure/ablation-verified`, clearly separated from historical `E3`–`E5` baselines, with transductive structural exposure framing.

