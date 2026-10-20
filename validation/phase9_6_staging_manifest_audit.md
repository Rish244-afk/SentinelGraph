# SentinelGraph — Phase 9.6: Final Staging Manifest Audit Report

**Project Title:** Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization  
**Phase:** 9.6 — Read-Only Pre-Staging Manifest Audit and Working Tree Gate  
**Execution Date:** 2026-10-20  
**Artifact Path:** [`validation/phase9_6_staging_manifest_audit.md`](file:///E:/SentinelGraph/validation/phase9_6_staging_manifest_audit.md)  
**Machine-Readable Manifest:** [`validation/phase9_6_staging_manifest.csv`](file:///E:/SentinelGraph/validation/phase9_6_staging_manifest.csv)  
**Status Verdict:** **READY WITH BLOCKERS**  

---

## 1. Executive Summary

This read-only audit examines the complete Git repository and filesystem state of `E:\SentinelGraph` prior to any staging action. In strict accordance with the safeguards of Phase 9.6:
- **No Git write commands were executed** (`git add`, `git commit`, `git push`, `git reset`, and `git clean` were strictly avoided).
- **No project files were modified, moved, deleted, or regenerated.**
- **No automated test suites or ingestion pipelines were run**, eliminating any risk of overwriting frozen production datasets.
- Every individual file reported by `git status --short --untracked-files=all` (249 total entries: 8 modified, 241 untracked) was individually inspected and classified.

### Staging Manifest Census Summary
| Category | Proposed Action | File Count | Primary Contents |
|---|---|:---:|---|
| **Essential Implementation & Tests** | **INCLUDE** | 35 | Core source modules (26) and regression test suites (9) |
| **Analytical Datasets & Models** | **INCLUDE** | 39 | Canonical processed CSV tables (34), GraphML topologies (4), Seed manifests (2), minus 1 review |
| **Research Reports & Documentation** | **INCLUDE** | 35 | Research report, SVG figures, architecture specs, and authoritative validation matrices (minus 2 review) |
| **Simulation Transient Artifact** | **REVIEW** | 1 | `dataset_bundle/processed/simulation/simulation_scenarios.csv` (execution time hash variation) |
| **Local Path Validation Reports** | **REVIEW** | 2 | `phase9_3_independent_reconciliation.md` & `phase9_4_git_readiness.md` (contain `C:\Users\Rishh\...`) |
| **Academic Coursework (LA2 / PySpark)** | **EXCLUDE** | 82 | Coursework pipeline (`src/pyspark_pipeline/`), PDFs, notebooks, experiment artifacts, scripts |
| **Redundant Secondary Mirrors** | **EXCLUDE** | 54 | Duplicate copies under `dataset_bundle/validation/` (51) and `dataset_bundle/vulnerabilities/` (3) |
| **Transient Operational Checkpoints** | **EXCLUDE** | 1 | `dataset_bundle/checkpoints/expand_1000_checkpoint.json` |
| **Total Files in Scope** | | **249** | **109 INCLUDE, 137 EXCLUDE, 3 REVIEW** |

---

## 2. Git Status and Working Tree Inventory

### 2.1 Branch and Remote Configuration
- **Current Branch:** `master`
- **Git Remote:** `None` (`git remote -v` returned empty). The repository has no configured remote URL; network push operations are currently impossible.

### 2.2 Complete Working Tree Counts
Command executed: `git status --short --untracked-files=all`
- **Modified (M):** **8**
- **Added (A):** **0**
- **Deleted (D):** **0**
- **Renamed (R):** **0**
- **Untracked (??):** **241**
- **Tracked Files in Index:** **32**
- **Total Trackable Files in Repository:** **273**

### 2.3 Itemized Tracked Modifications (8 Files)
All 8 modified files represent intentional core scaffolding, dependency pinning, and dynamic path portability improvements:
1. [`.gitignore`](file:///E:/SentinelGraph/.gitignore): Adds raw dataset boundary exclusions, PySpark metastore exclusions, and manifest tracking preserves.
2. [`requirements.txt`](file:///E:/SentinelGraph/requirements.txt): Hardens and unifies pinned dependencies across analytical packages.
3. [`src/graph/__init__.py`](file:///E:/SentinelGraph/src/graph/__init__.py): Exposes graph construction and analytics entry points.
4. [`src/ingestion/collector.py`](file:///E:/SentinelGraph/src/ingestion/collector.py): Safety budget enforcement and durable checkpointing.
5. [`src/ingestion/npm_client.py`](file:///E:/SentinelGraph/src/ingestion/npm_client.py): Header sanitization and polite rate limiting.
6. [`src/optimization/__init__.py`](file:///E:/SentinelGraph/src/optimization/__init__.py): Exposes optimization models and action definitions.
7. [`src/simulation/__init__.py`](file:///E:/SentinelGraph/src/simulation/__init__.py): Exposes hypothetical graph mutation engines.
8. [`tests/test_scaffolding.py`](file:///E:/SentinelGraph/tests/test_scaffolding.py): Adds `TestProjectRootAndPathResolution` verifying dynamic `PROJECT_ROOT` anchoring.

---

## 3. Comparison with Phase 9.5 Pre-Staging Report

A temporal and differential comparison was conducted between the working tree and [`validation/phase9_5_pre_staging_review.md`](file:///E:/SentinelGraph/validation/phase9_5_pre_staging_review.md):
- **Files Modified After Phase 9.5 Report:** **0** (the filesystem has remained strictly frozen since the Phase 9.5 report was finalized).
- **Discrepancy Analysis:**
  1. *Candidate Granularity:* Phase 9.5 categorized files into broad tiers without individually auditing all 241 untracked entries. This audit explicitly itemizes all 249 files into the companion machine-readable manifest [`validation/phase9_6_staging_manifest.csv`](file:///E:/SentinelGraph/validation/phase9_6_staging_manifest.csv).
  2. *Review Candidate Isolation:* Phase 9.5 reported all 25 hashes verified, but noted the CPU time fluctuation in `simulation_scenarios.csv`. This audit promotes that file and two validation reports containing local machine paths to an explicit **REVIEW** status.
  3. *Checkpoint Omission:* Phase 9.5 did not explicitly highlight `dataset_bundle/checkpoints/expand_1000_checkpoint.json`, which is untracked and trackable by Git.

---

## 4. Inspection of Validation Documentation

All 31 markdown, CSV, and JSON files under [`validation/`](file:///E:/SentinelGraph/validation/) were audited for local environment bleed, personal data, credentials, and stale claims:

### 4.1 Secrets, Tokens, and Credentials
- **Finding:** **Zero** credentials, API keys, tokens, or private secrets exist in any validation document.

### 4.2 Local Environment Paths
- **Finding:** 15 validation reports contain literal strings starting with `E:\` or `file:///E:/SentinelGraph/...`.
- **Assessment:** Acceptable for static audit records. These documents preserve historical audit evidence that took place on host volume `E:`. They do not execute at runtime and do not impair repository portability.

### 4.3 Personal User Data & Local Scratch Paths
- **Finding:** Two validation markdown files reference the author's local user scratch path `C:\Users\Rishh\.gemini\antigravity\brain\...`:
  1. [`validation/phase9_3_independent_reconciliation.md`](file:///E:/SentinelGraph/validation/phase9_3_independent_reconciliation.md#L25): Links to `scratch/derive_positive_matches.py` at `file:///C:/Users/Rishh/...`.
  2. [`validation/phase9_4_git_readiness.md`](file:///E:/SentinelGraph/validation/phase9_4_git_readiness.md#L179): Notes that scratch inspection scripts were isolated to `C:\Users\Rishh\...`.
- **Recommendation:** Categorized as **REVIEW**. A user decision is required on whether to sanitize these paths to relative references before creating the Git checkpoint.

### 4.4 Epistemic Terminology
- **Finding:** All instances claiming that packages with `NO_KNOWN_MATCH` are "safe" were remediated in Phase 9.5 to *"no matching advisory found in indexed dataset"*. Only a single descriptive reference remains in `phase9_5_pre_staging_review.md` Section 2, which explicitly quotes the historical text being corrected.

---

## 5. Authoritative Artifact Hash Resolution

Phase 9.5 evaluated 25 artifact paths against Phase 9.1 / 9.4 baselines. The table below lists each authoritative path, its expected source, its observed SHA-256, and its verification status:

| Phase | Artifact Relative Path | Type | Hash Source | Expected SHA-256 | Actual Observed SHA-256 | Status |
|---|---|:---:|---|---|---|:---:|
| **Phase 3.1** | `dataset_bundle/processed/package_versions.csv` | Canonical | Phase 9.1 Baseline | `893C4918F3715691DA9F1ABA2DEDD6946B34A3CC97F344B0B5D576A4EB10B9CE` | `893C4918F3715691DA9F1ABA2DEDD6946B34A3CC97F344B0B5D576A4EB10B9CE` | **PASS** |
| **Phase 3.1** | `dataset_bundle/processed/dependency_edges.csv` | Canonical | Phase 9.1 Baseline | `BE9B23DD6024B33201FA0E0641A70E4B40984CE57F163D7892EAA9DFDD600955` | `BE9B23DD6024B33201FA0E0641A70E4B40984CE57F163D7892EAA9DFDD600955` | **PASS** |
| **Phase 3.1** | `dataset_bundle/processed/collection_manifest.csv` | Canonical | Phase 9.1 Baseline | `4E3606291B3E6AE8A5748ACC054969E76E11000BB650ADF346F619E222D8E934` | `4E3606291B3E6AE8A5748ACC054969E76E11000BB650ADF346F619E222D8E934` | **PASS** |
| **Phase 3.2** | `dataset_bundle/processed/dependency_graph_induced_runtime.graphml` | Canonical | Phase 9.1 Baseline | `0F87F4EDD5623B030BA5C4D8824AEEBA0A33348CEF52F8199FAA27B37D8A757E` | `0F87F4EDD5623B030BA5C4D8824AEEBA0A33348CEF52F8199FAA27B37D8A757E` | **PASS** |
| **Phase 3.2** | `dataset_bundle/processed/dependency_graph_runtime.graphml` | Canonical | Phase 9.1 Baseline | `CCC18814D19A96EA9E78FD109309B05EFC4FC03E88240BCF1934DD3237DB23E8` | `CCC18814D19A96EA9E78FD109309B05EFC4FC03E88240BCF1934DD3237DB23E8` | **PASS** |
| **Phase 3.2** | `dataset_bundle/processed/dependency_graph_induced.graphml` | Canonical | Phase 9.1 Baseline | `3559FA51ABE8CD16024E51EA5371EDBD94CDECBC52108BD1A1A7B01060E537C7` | `3559FA51ABE8CD16024E51EA5371EDBD94CDECBC52108BD1A1A7B01060E537C7` | **PASS** |
| **Phase 3.2** | `dataset_bundle/processed/dependency_graph_all.graphml` | Canonical | Phase 9.1 Baseline | `5EF6D617F538CCFBE2C2BB0934F03F882531F731CD6E7EEB81234646B7C3D7C1` | `5EF6D617F538CCFBE2C2BB0934F03F882531F731CD6E7EEB81234646B7C3D7C1` | **PASS** |
| **Phase 4.1** | `dataset_bundle/processed/osv_advisories.csv` | Canonical | Phase 9.1 Baseline | `EA841B6970DCB74218CCE87B0592504D7DF481641FFF3C81799C4F1E434BBF0E` | `EA841B6970DCB74218CCE87B0592504D7DF481641FFF3C81799C4F1E434BBF0E` | **PASS** |
| **Phase 4.1** | `dataset_bundle/processed/vulnerability_assessments.csv` | Canonical | Phase 9.1 Baseline | `F203FFC92873809AFB06BE078E53F8DD71F008DDD9747A2B315E6D71652B9959` | `F203FFC92873809AFB06BE078E53F8DD71F008DDD9747A2B315E6D71652B9959` | **PASS** |
| **Phase 4.1** | `dataset_bundle/vulnerabilities/vulnerability_assessments.csv` | Mirror | Phase 9.1 Baseline | `F203FFC92873809AFB06BE078E53F8DD71F008DDD9747A2B315E6D71652B9959` | `F203FFC92873809AFB06BE078E53F8DD71F008DDD9747A2B315E6D71652B9959` | **PASS** |
| **Phase 4.1** | `dataset_bundle/processed/advisory_matches.csv` | Canonical | Phase 9.1 Baseline | `8A21FD52B3E39AE6133EF666CC8682688D1BB36E7AC1E128EE170F1EAF6BF371` | `8A21FD52B3E39AE6133EF666CC8682688D1BB36E7AC1E128EE170F1EAF6BF371` | **PASS** |
| **Phase 4.1** | `dataset_bundle/vulnerabilities/advisory_matches.csv` | Mirror | Phase 9.4 Table 5 | `8A21FD52B3E39AE6133EF666CC8682688D1BB36E7AC1E128EE170F1EAF6BF371` | `8A21FD52B3E39AE6133EF666CC8682688D1BB36E7AC1E128EE170F1EAF6BF371` | **PASS** |
| **Phase 4.2** | `dataset_bundle/processed/package_graph_metrics.csv` | Canonical | Phase 9.1 Baseline | `BAAEC066ECADE06E5B6DB0B3D8F39587E38520FC13CCC553CBADD7922AB652DD` | `BAAEC066ECADE06E5B6DB0B3D8F39587E38520FC13CCC553CBADD7922AB652DD` | **PASS** |
| **Phase 4.2** | `dataset_bundle/processed/package_prioritization_scores.csv` | Canonical | Phase 9.1 Baseline | `F3F01D3AFF618DDE60E141058035DA164919E4A94E91401FE90EED006688DBBB` | `F3F01D3AFF618DDE60E141058035DA164919E4A94E91401FE90EED006688DBBB` | **PASS** |
| **Phase 6.0** | `dataset_bundle/processed/simulation/simulation_results.csv` | Canonical | Phase 9.1 Baseline | `675DA0147F0B3F3EA3DBC3285C7225F0F8303D5BCCCF7AC3E5C325D5850D2A3E` | `675DA0147F0B3F3EA3DBC3285C7225F0F8303D5BCCCF7AC3E5C325D5850D2A3E` | **PASS** |
| **Phase 6.0** | `dataset_bundle/processed/simulation/simulation_affected_nodes.csv` | Canonical | Phase 9.1 Baseline | `10FB29EC303C032C44CB3E3A7983558AE0D478D6B517A767E19426C39970DB08` | `10FB29EC303C032C44CB3E3A7983558AE0D478D6B517A767E19426C39970DB08` | **PASS** |
| **Phase 6.0** | `dataset_bundle/processed/simulation/simulation_scenarios.csv` | Canonical | Phase 9.1 Baseline | `A1836FFC0A7536877153874CC80272125593E110CF3D303837FDB984CD0C2F28` | `F60610B681365E81A2A6BBFDF32329E767431FA24C55F9935DEDB6937EBD8F57` | **FAIL (MISMATCH)** |
| **Phase 7.0** | `dataset_bundle/processed/counterfactual/counterfactual_scenarios.csv` | Canonical | Phase 9.1 Baseline | `A378CFEC0BE591AAB0268194A403344AA1FB841BDBFC17225E81C19F53B8E325` | `A378CFEC0BE591AAB0268194A403344AA1FB841BDBFC17225E81C19F53B8E325` | **PASS** |
| **Phase 7.0** | `dataset_bundle/processed/counterfactual/counterfactual_comparison_results.csv` | Canonical | Phase 9.1 Baseline | `6E84196C58C15BBDD4663D38F262339211DA12F1BDAC5AF2D9B9FBC73E78B52B` | `6E84196C58C15BBDD4663D38F262339211DA12F1BDAC5AF2D9B9FBC73E78B52B` | **PASS** |
| **Phase 7.0** | `dataset_bundle/processed/counterfactual/counterfactual_package_deltas.csv` | Canonical | Phase 9.1 Baseline | `D7B4DDA93CFF4C72BC25D566AF0C92101CC36DE07C93E9419062864F99A20424` | `D7B4DDA93CFF4C72BC25D566AF0C92101CC36DE07C93E9419062864F99A20424` | **PASS** |
| **Phase 7.0** | `dataset_bundle/processed/counterfactual/counterfactual_scenario_contrasts.csv` | Canonical | Phase 9.1 Baseline | `6D4EBBF4AB6D189FFFFCEC72A22E83BAC7013C500F251C6DD75868EAEF675EBA` | `6D4EBBF4AB6D189FFFFCEC72A22E83BAC7013C500F251C6DD75868EAEF675EBA` | **PASS** |
| **Phase 8.2** | `dataset_bundle/processed/optimization/optimization_candidates.csv` | Canonical | Phase 9.1 Baseline | `65DAE17FF3AE50AA864A877E738DCA60F297DD1BAAA19D540EEABC6EE718907F` | `65DAE17FF3AE50AA864A877E738DCA60F297DD1BAAA19D540EEABC6EE718907F` | **PASS** |
| **Phase 8.2** | `dataset_bundle/processed/optimization/optimization_solutions.csv` | Canonical | Phase 9.1 Baseline | `35EB3504B67B7B13BE75A647BDAEAD0820AD7D63A07984CD03DFD39899AD72CC` | `35EB3504B67B7B13BE75A647BDAEAD0820AD7D63A07984CD03DFD39899AD72CC` | **PASS** |
| **Phase 8.2** | `dataset_bundle/processed/optimization/optimization_selected_actions.csv` | Canonical | Phase 9.1 Baseline | `6B5E8530E098262CDFDC26B3A4C168C5AAB9E54B5BF8754D6973734F3858D5E7` | `6B5E8530E098262CDFDC26B3A4C168C5AAB9E54B5BF8754D6973734F3858D5E7` | **PASS** |
| **Phase 8.2** | `dataset_bundle/processed/optimization/optimization_budget_sensitivity.csv` | Canonical | Phase 9.1 Baseline | `9FB14D180A061D2B291E12F4B3FEBA281D5093FD741424CB452D2152C4B96751` | `9FB14D180A061D2B291E12F4B3FEBA281D5093FD741424CB452D2152C4B96751` | **PASS** |

### 5.1 Verification Summary
- **24 of 25 paths (96.0%)** match their authoritative baseline byte-for-byte.
- **1 path** (`simulation_scenarios.csv`) exhibits a hash mismatch. Because `dataset_bundle/` is untracked in Git history, this hash cannot be independently reconstructed from prior commits. All 15 scenario rows, definitions, targets, graph views, and execution statuses are identical; only the floating-point benchmark measurements in `execution_time_ms` reflect the host execution time.

---

## 6. Simulation Test Coverage & Isolation Audit

### 6.1 Test Modification Inspection
In [`tests/test_simulation.py`](file:///E:/SentinelGraph/tests/test_simulation.py), line 332 (`cls.summary = cls.engine.run_production_pipeline()`) was removed from `TestSimulationProductionIntegration.setUpClass`.

### 6.2 Remaining Assertions and Pipeline Coverage
1. **Synthetic Unit Test Suite (10 test methods, lines 41–324):**
   - Retains 100% active coverage of simulation semantics: downstream BFS reachability, edge removal invariant deltas, node removal cascade pruning, baseline graph copy immutability, multigraph parallel edge handling, directed cycle handling, and invalid scenario rejection.
2. **Production Artifact Consistency (3 test methods, lines 326–376):**
   - `test_production_artifacts_exist`: Asserts on-disk existence of all 5 production artifacts (`simulation_scenarios.csv`, `simulation_results.csv`, `simulation_affected_nodes.csv`, `phase6_simulation_validation_report.csv`, `phase6_simulation_summary.json`).
   - `test_validation_report_all_pass`: Asserts that all 7 checks in `phase6_simulation_validation_report.csv` have status `PASS`.
   - `test_production_results_data_integrity`: Asserts that all 15 scenarios in `simulation_results.csv` have `execution_status == "SUCCESS"`, `delta_nodes == -1` for `NODE_REMOVAL`, and `delta_nodes == 0` with `delta_edges < 0` for `EDGE_REMOVAL`.

### 6.3 Loss of Production Pipeline Dynamic Execution Coverage
- **Coverage Gap Identified:** Direct execution of `engine.run_production_pipeline()` from end-to-end is no longer tested dynamically during `unittest discover`.
- **Contrast with Other Phases:** In `test_counterfactual.py` and `test_optimization.py`, pipeline serialization is tested inside `tempfile.TemporaryDirectory()`. In `test_simulation.py`, the dynamic execution call was removed without substituting an isolated tempdir test.
- **Risk:** If `run_production_pipeline()` suffers a syntax or runtime regression in the future, `unittest discover` will not catch it unless an isolated temporary directory test is added.

---

## 7. `.gitignore` Vulnerability Analysis

A line-by-line inspection of [`.gitignore`](file:///E:/SentinelGraph/.gitignore) reveals that while raw API responses (1.07 GB, 231,000 files) are properly excluded, several bulky and unneeded files remain trackable by Git:

1. **Academic Coursework Deliverable Bloat (Total >14 MB):**
   - `submission/SentinelGraph_LA2_SourceCode.pdf` (7.2 MB binary PDF)
   - `submission/SentinelGraph_LA2_Report.pdf` (2.9 MB binary PDF)
   - `notebooks/SentinelGraph_LA2.ipynb` (3.2 MB Jupyter notebook)
   - `submission/SentinelGraph_LA2_Notebook.ipynb` (3.2 MB duplicate notebook)
   - `artifacts/figures/*.png` and `submission/artifacts/figures/*.png` (~3.5 MB PNGs)
   *None of these files are ignored by `.gitignore`.*
2. **Operational Checkpoint Leak:**
   - `dataset_bundle/checkpoints/expand_1000_checkpoint.json` is not matched by `checkpoint/` or `data/raw/**/checkpoint*.json` and is currently trackable.
3. **Duplicate Validation & Vulnerability Mirrors:**
   - `dataset_bundle/validation/` (51 files) and `dataset_bundle/vulnerabilities/` (3 files) are trackable.

> [!WARNING]
> Running `git add .` would immediately pollute the repository with >20 MB of redundant coursework binaries, duplicate mirrors, and operational checkpoints. Selective staging or updating `.gitignore` is mandatory.

---

## 8. Separation of Repository Files

The 249 working-tree files are formally partitioned into 6 distinct groups:

```mermaid
flowchart TD
    WT["Working Tree (249 Files)"] --> T1["Group 1: Core Implementation & Tests (35 files)"]
    WT --> T2["Group 2: Frozen Analytical Outputs (39 files)"]
    WT --> T3["Group 3: Research Documentation & Audits (35 files)"]
    WT --> R["Group 4: Review Items (3 files)"]
    WT --> M["Group 5: Redundant Mirrors (54 files)"]
    WT --> CW["Group 6: Coursework & Transient Bloat (83 files)"]

    T1 --> STG["PROPOSED INCLUDE (109 Files)"]
    T2 --> STG
    T3 --> STG
    R --> REV["PROPOSED REVIEW (3 Files)"]
    M --> EXC["PROPOSED EXCLUDE (137 Files)"]
    CW --> EXC
```

### Group 1: Essential Implementation and Tests (35 Files — Proposed INCLUDE)
- **Modified Tracked Files (8):** `.gitignore`, `requirements.txt`, `src/graph/__init__.py`, `src/ingestion/collector.py`, `src/ingestion/npm_client.py`, `src/optimization/__init__.py`, `src/simulation/__init__.py`, `tests/test_scaffolding.py`.
- **Untracked Core Source Modules (19):** `src/graph/graph_builder.py`, `src/graph/graph_analytics.py`, `src/graph/pagerank.py`, `src/ingestion/dataset_acquisition_runner.py`, `src/ingestion/expand_npm_dataset_1000.py`, `src/ingestion/seed_selector.py`, `src/ingestion/stage_npm_dataset_collector.py`, `src/normalization/dataset_processor.py`, `src/scoring/__init__.py`, `src/scoring/evaluator.py`, `src/scoring/risk_prioritizer.py`, `src/simulation/simulation_engine.py`, `src/counterfactual/__init__.py`, `src/counterfactual/counterfactual_engine.py`, `src/optimization/optimization_engine.py`, `src/validation/dataset_validator.py`, `src/validation/matcher_boundary_validator.py`, `src/vulnerabilities/osv_collector.py`, `src/vulnerabilities/vulnerability_matcher.py`.
- **Untracked Core Test Modules (8):** `tests/test_counterfactual.py`, `tests/test_dependency_graph.py`, `tests/test_evaluator.py`, `tests/test_graph_analytics.py`, `tests/test_optimization.py`, `tests/test_risk_prioritizer.py`, `tests/test_simulation.py`, `tests/test_vulnerability_matcher.py`.

### Group 2: Frozen Analytical Outputs & Data (39 Files — Proposed INCLUDE)
- **Primary Processed Tables & Models (37):** All 26 root files under `dataset_bundle/processed/` (including `packages.csv`, `package_versions.csv`, `dependencies.csv`, `dependency_edges.csv`, `osv_advisories.csv`, `vulnerability_assessments.csv`, 4 GraphML files, and score tables), plus 2 simulation tables (`simulation_results.csv`, `simulation_affected_nodes.csv`), 4 counterfactual tables, and 5 optimization tables.
- **Dataset Seed Manifests (2):** `dataset_bundle/manifests/seed_packages.json`, `dataset_bundle/manifests/seed_packages_1000.json`.

### Group 3: Research Documentation & Validation Evidence (35 Files — Proposed INCLUDE)
- **Academic Reports & Figures (4):** `reports/final_project_report.md`, `reports/figures/*.svg`.
- **Authoritative Validation Specifications & Matrices (29):** Design specs, gate reports, and traceability matrices under `validation/` (excluding the 2 files with local scratch paths).
- **Core Architecture Specs (2):** `docs/architecture.md`, `docs/data_dictionary.md` (already tracked).

### Group 4: Human Review Items (3 Files — Proposed REVIEW)
1. [`dataset_bundle/processed/simulation/simulation_scenarios.csv`](file:///E:/SentinelGraph/dataset_bundle/processed/simulation/simulation_scenarios.csv): Execution time column hash discrepancy.
2. [`validation/phase9_3_independent_reconciliation.md`](file:///E:/SentinelGraph/validation/phase9_3_independent_reconciliation.md): Contains local user scratch path `C:\Users\Rishh\...`.
3. [`validation/phase9_4_git_readiness.md`](file:///E:/SentinelGraph/validation/phase9_4_git_readiness.md): Contains local user scratch path `C:\Users\Rishh\...`.

### Group 5: Redundant Secondary Mirrors (54 Files — Proposed EXCLUDE)
- `dataset_bundle/validation/` (51 duplicate mirrored files).
- `dataset_bundle/vulnerabilities/` (3 duplicate CSVs/JSON).

### Group 6: Coursework Deliverables & Transient State (83 Files — Proposed EXCLUDE)
- `submission/` (27 files including large PDFs).
- `artifacts/` (20 files of ML figures and summaries).
- `src/pyspark_pipeline/` (12 PySpark modules).
- `scripts/` (11 coursework build scripts).
- `docs/` untracked coursework files (8 files: `LA2_*`, `ASSIGNMENT_*`, etc.).
- `tests/test_pyspark_*.py` and `tests/test_ml_experiment_pipeline.py` (3 coursework test files).
- `notebooks/SentinelGraph_LA2.ipynb` (1 large notebook).
- `dataset_bundle/checkpoints/expand_1000_checkpoint.json` (1 transient checkpoint).

---

## 9. Blockers, Risks, and Unresolved Inconsistencies

Prior to proceeding with any staging command, the following 4 items require explicit user decision or resolution:

1. **`simulation_scenarios.csv` Baseline Hash Decision:**
   - *Issue:* The actual SHA-256 (`F60610B68136...`) differs from the Phase 9.1 recorded hash (`A1836FFC0A75...`) due to floating-point execution time measurements.
   - *Decision Needed:* Does the user accept the current file as the frozen baseline, or should the `execution_time_ms` column be neutralized (e.g. rounded or removed) to enforce strict hash determinism across machines?
2. **Personal User Path Exposure in Validation Reports:**
   - *Issue:* `validation/phase9_3_independent_reconciliation.md` and `validation/phase9_4_git_readiness.md` expose `C:\Users\Rishh\.gemini\...`.
   - *Decision Needed:* Should these local machine references be sanitized to generic relative paths (`scratch/derive_positive_matches.py`) prior to committing?
3. **Loss of Isolated Dynamic Integration Test for Simulation Pipeline:**
   - *Issue:* Removing `run_production_pipeline()` from `test_simulation.py` protected the production files, but left `simulation_engine.py` without an end-to-end dynamic execution test.
   - *Recommendation:* Add an isolated integration test in `test_simulation.py` using `tempfile.TemporaryDirectory()`, matching the patterns in `test_counterfactual.py` and `test_optimization.py`.
4. **`.gitignore` Coursework Binary Bleed:**
   - *Issue:* Untracked coursework files (`submission/*.pdf`, `notebooks/*.ipynb`, `dataset_bundle/checkpoints/`) are trackable and risk being accidentally staged.
   - *Recommendation:* Either update `.gitignore` to explicitly ignore `submission/`, `artifacts/`, `notebooks/`, `scripts/`, `src/pyspark_pipeline/`, and `dataset_bundle/checkpoints/`, or stage strictly using explicit file lists.

---

## 10. Final Audit Verdict

```
================================================================================
                    PHASE 9.6 AUDIT VERDICT:
                    READY WITH BLOCKERS
================================================================================
```

### Staging Decision Summary
- **Proposed INCLUDE:** **109 files** (core implementation, regression test suite, primary analytical datasets, and research validation evidence).
- **Proposed EXCLUDE:** **137 files** (academic coursework submission binaries, PySpark pipeline, redundant mirrors, and transient checkpoints).
- **Proposed REVIEW:** **3 files** (exact paths requiring user sign-off):
  1. `dataset_bundle/processed/simulation/simulation_scenarios.csv`
  2. `validation/phase9_3_independent_reconciliation.md`
  3. `validation/phase9_4_git_readiness.md`

**Next Step:** Review the 3 flagged items and choose whether to resolve them before staging, or proceed to staging using the explicit file-by-file list in [`validation/phase9_6_staging_manifest.csv`](file:///E:/SentinelGraph/validation/phase9_6_staging_manifest.csv).
