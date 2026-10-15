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
│   ├── graph/                       # (Phase 5) Directed graph construction & PySpark analytics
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

## 5. Development Phases

- [x] **Phase 0:** Read-Only Workspace Audit & Historical Baseline Discovery
- [x] **Phase 1:** Workspace Scaffolding, Environment, Configuration & Base Schemas
- [ ] **Phase 2:** Authentic npm Registry Data Ingestion & Provenance Logging
- [ ] **Phase 3:** OSV & GitHub Vulnerability Ingestion with 5-State Verification
- [ ] **Phase 4:** Data Cleaning, Normalization & Common Tabular Schema
- [ ] **Phase 5:** Directed Dependency Graph Construction & Graph Analytics
- [ ] **Phase 6:** Explainable Risk Prioritization & Baseline Benchmarking
- [ ] **Phase 7:** Simulation, Counterfactual Analysis & Remediation Optimization
- [ ] **Phase 8:** Experimental Evaluation, Visualizations & Scalability Profiling
- [ ] **Phase 9:** Academic Deliverables, Final Research Report & Viva Demonstration
