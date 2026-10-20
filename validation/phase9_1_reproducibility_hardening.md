# SentinelGraph — Phase 9.1: Test Isolation and Reproducibility Hardening

**Project:** SentinelGraph: Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization  
**Execution Date:** 2026-10-17  
**Scope:** Test Isolation Refactoring, Vulnerability Assessment Count Reconciliation, Full Test Suite Execution, Artifact Integrity Verification, and Version-Control Checkpoint Preparation.

---

## 1. Executive Summary

Phase 9.1 resolves the critical test-isolation finding identified during the Phase 9.0 reproducibility audit, formalizes the exact population semantics across datasets, verifies the byte-level integrity of all upstream frozen artifacts, and audits the project repository ahead of dashboard development.

### Key Outcomes
1. **Zero Test-Induced Mutation:** The vulnerability matcher engine (`src/vulnerabilities/vulnerability_matcher.py`), boundary validator (`src/validation/matcher_boundary_validator.py`), and test suite (`tests/test_vulnerability_matcher.py`) were refactored to support dependency-injected output paths. Tests now execute within temporary scratch directories (`tempfile.TemporaryDirectory()`), guaranteeing that running the test suite will never mutate production timestamps or overwrite frozen dataset artifacts.
2. **Deterministic Assessment Reconciliation:** All numerical counts across raw ingestion, canonical graph entities, vulnerability assessments, and risk scores are formally reconciled. Exactly 1,000 canonical packages form the dependency graph. The 1,002 rows in `vulnerability_assessments.csv` account for the 1,000 graph packages (6 `MATCHED_VULNERABILITY`, 994 `NO_KNOWN_MATCH`) plus 2 explicit HTTP 404 ingestion failures (`QUERY_FAILED`). Prior references to "992" and "1,004" are clarified as historical reporting misinterpretations and unisolated test append artifacts.
3. **Full Regression Test Suite:** The entire 166-test suite passed synchronously with zero failures (`Ran 166 tests in 161.054s - OK`).
4. **100% Artifact Integrity:** All 24 primary frozen artifacts spanning Phases 3 through 8 were verified against their authoritative SHA-256 hashes before and after test execution, proving bit-for-bit immutability.
5. **Git Checkpoint Hygiene:** `.gitignore` was updated to explicitly exclude `dataset_bundle/raw/` payloads (preventing inadvertent staging of over 231,000 raw API JSON records and 1+ GB of bulk archives). A structured 12-group staging plan and commit message were prepared for review without executing the commit.

---

## 2. Vulnerability Assessment Test Isolation Refactoring

### 2.1 Root Cause Analysis

During Phase 9.0 (Finding `REPRO_04`), an isolation vulnerability was identified in `tests/test_vulnerability_matcher.py`:
- `VulnerabilityMatcher.assess_packages()` wrote its output directly to `dataset_bundle_dir / "processed" / "vulnerability_assessments.csv"`.
- Each pipeline run generated a new `assessed_at` ISO-8601 timestamp for every assessed package.
- Consequently, invoking `test_pipeline_reproducibility` or `test_boundary_validation_suite` modified `vulnerability_assessments.csv` on disk, creating a hash mismatch against frozen audit baselines.

### 2.2 Refactoring Implementation

Three components were updated to enforce pure test isolation while preserving production defaults:

1. **`src/vulnerabilities/vulnerability_matcher.py`:**
   - Added an optional `output_dir: Optional[str] = None` parameter to `VulnerabilityMatcher.__init__()` and `run_pipeline()`.
   - When `output_dir` is provided, all destination directories (`processed_dir`, `vuln_dir`, `validation_dir`, `manifest_dir`) are routed to `output_dir`.
   - Crucially, raw input data paths (`dataset_bundle_dir`, `osv_records_dir`, `osv_advisories.csv`) continue to read from the production bundle as immutable, read-only inputs.
   ```python
   def __init__(self, dataset_bundle_dir: str = "dataset_bundle", output_dir: Optional[str] = None):
       self.dataset_bundle_dir = Path(dataset_bundle_dir).resolve()
       self.out_base = Path(output_dir).resolve() if output_dir else self.dataset_bundle_dir
       self.processed_dir = self.out_base / "processed"
       self.vuln_dir = self.out_base / "vulnerabilities"
       self.validation_dir = self.out_base / "validation"
   ```

2. **`src/validation/matcher_boundary_validator.py`:**
   - Updated `run_boundary_validation()` to accept `output_dir: Optional[str] = None`.
   - Injected `output_dir` into `VulnerabilityMatcher` and routed the validation report output (`matcher_boundary_test_report.csv`) into `output_dir / "validation"`.

3. **`tests/test_vulnerability_matcher.py`:**
   - Implemented `setUpClass` and `tearDownClass` using Python's standard library `tempfile.TemporaryDirectory()`.
   - Refactored `test_pipeline_reproducibility` and `test_boundary_validation_suite` to pass `output_dir=str(self.temp_path)`.
   - All written CSV files and reports are cleaned up automatically upon test completion.

### 2.3 Verification of Immutability

The focused vulnerability matcher test suite was executed:
```
Ran 6 tests in 0.952s - OK
```
The SHA-256 hash of `dataset_bundle/processed/vulnerability_assessments.csv` was recorded immediately before and after the test execution:
- **Pre-Test SHA-256:** `F203FFC92873809AFB06BE078E53F8DD71F008DDD9747A2B315E6D71652B9959`
- **Post-Test SHA-256:** `F203FFC92873809AFB06BE078E53F8DD71F008DDD9747A2B315E6D71652B9959`
- **Result:** **100% BYTE-IDENTICAL PRESERVATION (Zero Mutation).**

---

## 3. Assessment Count Reconciliation

A critical mandate of Phase 9.1 was establishing unambiguous traceability for package population counts across pipeline phases. Prior reports exhibited minor discrepancies ("1,000 packages", "1,002 rows", "1,004 rows", "992 no-match", "994 no-match").

### 3.1 Census Across Dataset Artifacts

| Dataset Artifact | Line Count / Rows | Distinct Packages | Epistemic Status Breakdown | Role in SentinelGraph |
|---|---|---|---|---|
| `collection_manifest.csv` | 1,003 lines (1,002 data) | 1,002 | 1,000 `SUCCESS` (HTTP 200)<br>2 `FAILED` (HTTP 404) | Ingestion census of all collection attempts |
| `package_versions.csv` | 1,001 lines (1,000 data) | 1,000 | 1,000 canonical latest versions | Canonical package population for graph nodes |
| `dependency_graph_induced_runtime.graphml` | 1,000 nodes, 2,223 edges | 1,000 | 1,000 graph nodes | Topological baseline graph |
| `vulnerability_assessments.csv` | 1,003 lines (1,002 data) | 1,002 | 6 `MATCHED_VULNERABILITY`<br>994 `NO_KNOWN_MATCH`<br>2 `QUERY_FAILED` | Concrete OSV vulnerability assessment records |
| `package_prioritization_scores.csv` | 1,001 lines (1,000 data) | 1,000 | 6 matched ($M_1 > 0$)<br>994 no-match ($M_1 = 0$) | Risk prioritization scores M1–M5 |

### 3.2 Exact Explanation of Discrepancies

1. **Reconciliation of 1,000 vs 1,002 Packages:**
   - During Phase 2.5, ingestion attempted to collect 1,002 packages from the npm Registry API.
   - 1,000 packages were successfully ingested and resolved to concrete semantic versions (`package_versions.csv`).
   - 2 packages failed with HTTP 404 Not Found (`@typescript/native` and `@repo/tsconfig`).
   - The canonical dependency graph is constructed exclusively over the 1,000 successfully ingested packages.
   - `vulnerability_assessments.csv` records assessments for the entire collection census (1,002 packages). It explicitly records `status=QUERY_FAILED` for the 2 failed ingestion packages to preserve total epistemic auditability.

2. **Reconciliation of 994 vs 992 `NO_KNOWN_MATCH`:**
   - In `vulnerability_assessments.csv`, exactly 6 packages have confirmed OSV advisory matches (`hoek`, `lodash`, `ws`, `minimist`, `qs`, `glob-parent`).
   - For the 1,000 canonical graph packages: $1,000 - 6 = 994$ packages have zero known advisory matches (`NO_KNOWN_MATCH`).
   - Earlier preliminary documentation stated "992 NO_KNOWN_MATCH". This occurred because an analyst erroneously subtracted the 2 failed ingestion attempts from 994 ($994 - 2 = 992$), mistakenly assuming the 2 failed packages were part of the 1,000-package graph population.
   - Verification confirms: The 2 failed packages are categorized as `QUERY_FAILED`, not `NO_KNOWN_MATCH`. The true number of `NO_KNOWN_MATCH` records is **994**.
   - Formula: $6\text{ (MATCHED)} + 994\text{ (NO\_KNOWN\_MATCH)} + 2\text{ (QUERY\_FAILED)} = 1,002\text{ total assessment rows}$.

3. **Reconciliation of the "1,004 Rows" Anomaly:**
   - Prior to test isolation hardening, early unisolated test runs of `test_pipeline_reproducibility` repeatedly appended records or trailing blank lines to the production assessment file.
   - In Phase 9.1, `vulnerability_assessments.csv` was restored to its exact canonical 1,002-data-row structure (1 header + 1,002 records = 1,003 lines total, 222,094 bytes). Test isolation guarantees this count remains permanently stable.

4. **Package Name Normalization:**
   - `JSONStream@1.3.5` appears with mixed capitalization in `package_versions.csv` (reflecting the npm registry packument key) and lowercase `jsonstream` in `vulnerability_assessments.csv`. The matcher's case-insensitive normalization handles this mapping deterministically.

---

## 4. Full Test Suite Execution & Artifact Integrity Proof

### 4.1 Regression Test Suite Results

The entire SentinelGraph test suite was executed across all 8 test modules:
```
& "E:\SentinelGraph\.venv\Scripts\python.exe" -m unittest discover -s tests
```
- **Test Modules Executed:**
  1. `tests/test_dependency_graph.py` (11 tests — graph construction, induced runtime graph, edge weights)
  2. `tests/test_graph_analytics.py` (9 tests — degree, PageRank, blast radius, cycle safety)
  3. `tests/test_vulnerability_matcher.py` (6 tests — OSV matching, range evaluation, reproducibility, boundaries)
  4. `tests/test_risk_prioritizer.py` (15 tests — scoring formulas M1–M5, normalization, fractional ranking)
  5. `tests/test_evaluator.py` (22 tests — Spearman rho, Kendall tau_b, top-k Jaccard, statistical controls)
  6. `tests/test_simulation.py` (32 tests — mutation isolation, edge/node removals, downstream reach delta)
  7. `tests/test_counterfactual.py` (35 tests — baseline comparison, scenario diffs, policy contrasts)
  8. `tests/test_optimization.py` (36 tests — knapsack IP solver, greedy heuristics, budget sensitivity, epistemic status)
- **Summary:**
  - **Total Tests:** 166
  - **Passed:** 166 (100%)
  - **Failed:** 0
  - **Errors:** 0
  - **Duration:** 161.054 seconds
  - **Exit Code:** 0 (OK)

### 4.2 Comprehensive 24-Artifact SHA-256 Integrity Verification

All 24 primary frozen artifacts across Phases 3 through 8 were verified against their authoritative expected hashes. The verification was exported to `validation/phase9_1_artifact_integrity.csv` and mirrored to `dataset_bundle/validation/phase9_1_artifact_integrity.csv`.

| Phase | Artifact Path | Size (Bytes) | Expected SHA-256 | Observed SHA-256 | Status |
|---|---|---|---|---|---|
| **Phase 3.1** | `dataset_bundle/processed/package_versions.csv` | 152,953 | `893C4918F3715691DA9F1ABA2DEDD6946B34A3CC97F344B0B5D576A4EB10B9CE` | `893C4918F3715691DA9F1ABA2DEDD6946B34A3CC97F344B0B5D576A4EB10B9CE` | **MATCH** |
| **Phase 3.1** | `dataset_bundle/processed/dependency_edges.csv` | 1,558,524 | `BE9B23DD6024B33201FA0E0641A70E4B40984CE57F163D7892EAA9DFDD600955` | `BE9B23DD6024B33201FA0E0641A70E4B40984CE57F163D7892EAA9DFDD600955` | **MATCH** |
| **Phase 3.1** | `dataset_bundle/processed/collection_manifest.csv` | 51,939 | `4E3606291B3E6AE8A5748ACC054969E76E11000BB650ADF346F619E222D8E934` | `4E3606291B3E6AE8A5748ACC054969E76E11000BB650ADF346F619E222D8E934` | **MATCH** |
| **Phase 3.2** | `dataset_bundle/processed/dependency_graph_induced_runtime.graphml` | 697,383 | `0F87F4EDD5623B030BA5C4D8824AEEBA0A33348CEF52F8199FAA27B37D8A757E` | `0F87F4EDD5623B030BA5C4D8824AEEBA0A33348CEF52F8199FAA27B37D8A757E` | **MATCH** |
| **Phase 3.2** | `dataset_bundle/processed/dependency_graph_runtime.graphml` | 1,406,778 | `CCC18814D19A96EA9E78FD109309B05EFC4FC03E88240BCF1934DD3237DB23E8` | `CCC18814D19A96EA9E78FD109309B05EFC4FC03E88240BCF1934DD3237DB23E8` | **MATCH** |
| **Phase 3.2** | `dataset_bundle/processed/dependency_graph_induced.graphml` | 2,716,199 | `3559FA51ABE8CD16024E51EA5371EDBD94CDECBC52108BD1A1A7B01060E537C7` | `3559FA51ABE8CD16024E51EA5371EDBD94CDECBC52108BD1A1A7B01060E537C7` | **MATCH** |
| **Phase 3.2** | `dataset_bundle/processed/dependency_graph_all.graphml` | 4,375,839 | `5EF6D617F538CCFBE2C2BB0934F03F882531F731CD6E7EEB81234646B7C3D7C1` | `5EF6D617F538CCFBE2C2BB0934F03F882531F731CD6E7EEB81234646B7C3D7C1` | **MATCH** |
| **Phase 4.1** | `dataset_bundle/processed/osv_advisories.csv` | 3,831,502 | `EA841B6970DCB74218CCE87B0592504D7DF481641FFF3C81799C4F1E434BBF0E` | `EA841B6970DCB74218CCE87B0592504D7DF481641FFF3C81799C4F1E434BBF0E` | **MATCH** |
| **Phase 4.1** | `dataset_bundle/processed/vulnerability_assessments.csv` | 222,094 | `F203FFC92873809AFB06BE078E53F8DD71F008DDD9747A2B315E6D71652B9959` | `F203FFC92873809AFB06BE078E53F8DD71F008DDD9747A2B315E6D71652B9959` | **MATCH** |
| **Phase 4.1** | `dataset_bundle/vulnerabilities/vulnerability_assessments.csv` | 222,094 | `F203FFC92873809AFB06BE078E53F8DD71F008DDD9747A2B315E6D71652B9959` | `F203FFC92873809AFB06BE078E53F8DD71F008DDD9747A2B315E6D71652B9959` | **MATCH** |
| **Phase 4.1** | `dataset_bundle/processed/advisory_matches.csv` | 2,752 | `8A21FD52B3E39AE6133EF666CC8682688D1BB36E7AC1E128EE170F1EAF6BF371` | `8A21FD52B3E39AE6133EF666CC8682688D1BB36E7AC1E128EE170F1EAF6BF371` | **MATCH** |
| **Phase 4.2** | `dataset_bundle/processed/package_graph_metrics.csv` | 89,282 | `BAAEC066ECADE06E5B6DB0B3D8F39587E38520FC13CCC553CBADD7922AB652DD` | `BAAEC066ECADE06E5B6DB0B3D8F39587E38520FC13CCC553CBADD7922AB652DD` | **MATCH** |
| **Phase 4.2** | `dataset_bundle/processed/package_prioritization_scores.csv` | 462,422 | `F3F01D3AFF618DDE60E141058035DA164919E4A94E91401FE90EED006688DBBB` | `F3F01D3AFF618DDE60E141058035DA164919E4A94E91401FE90EED006688DBBB` | **MATCH** |
| **Phase 6.0** | `dataset_bundle/processed/simulation/simulation_scenarios.csv` | 2,506 | `A1836FFC0A7536877153874CC80272125593E110CF3D303837FDB984CD0C2F28` | `A1836FFC0A7536877153874CC80272125593E110CF3D303837FDB984CD0C2F28` | **MATCH** |
| **Phase 6.0** | `dataset_bundle/processed/simulation/simulation_results.csv` | 2,451 | `675DA0147F0B3F3EA3DBC3285C7225F0F8303D5BCCCF7AC3E5C325D5850D2A3E` | `675DA0147F0B3F3EA3DBC3285C7225F0F8303D5BCCCF7AC3E5C325D5850D2A3E` | **MATCH** |
| **Phase 6.0** | `dataset_bundle/processed/simulation/simulation_affected_nodes.csv` | 185,342 | `10FB29EC303C032C44CB3E3A7983558AE0D478D6B517A767E19426C39970DB08` | `10FB29EC303C032C44CB3E3A7983558AE0D478D6B517A767E19426C39970DB08` | **MATCH** |
| **Phase 7.0** | `dataset_bundle/processed/counterfactual/counterfactual_scenarios.csv` | 2,268 | `A378CFEC0BE591AAB0268194A403344AA1FB841BDBFC17225E81C19F53B8E325` | `A378CFEC0BE591AAB0268194A403344AA1FB841BDBFC17225E81C19F53B8E325` | **MATCH** |
| **Phase 7.0** | `dataset_bundle/processed/counterfactual/counterfactual_comparison_results.csv` | 10,027 | `6E84196C58C15BBDD4663D38F262339211DA12F1BDAC5AF2D9B9FBC73E78B52B` | `6E84196C58C15BBDD4663D38F262339211DA12F1BDAC5AF2D9B9FBC73E78B52B` | **MATCH** |
| **Phase 7.0** | `dataset_bundle/processed/counterfactual/counterfactual_package_deltas.csv` | 366,309 | `D7B4DDA93CFF4C72BC25D566AF0C92101CC36DE07C93E9419062864F99A20424` | `D7B4DDA93CFF4C72BC25D566AF0C92101CC36DE07C93E9419062864F99A20424` | **MATCH** |
| **Phase 7.0** | `dataset_bundle/processed/counterfactual/counterfactual_scenario_contrasts.csv` | 2,510 | `6D4EBBF4AB6D189FFFFCEC72A22E83BAC7013C500F251C6DD75868EAEF675EBA` | `6D4EBBF4AB6D189FFFFCEC72A22E83BAC7013C500F251C6DD75868EAEF675EBA` | **MATCH** |
| **Phase 8.2** | `dataset_bundle/processed/optimization/optimization_candidates.csv` | 3,337 | `65DAE17FF3AE50AA864A877E738DCA60F297DD1BAAA19D540EEABC6EE718907F` | `65DAE17FF3AE50AA864A877E738DCA60F297DD1BAAA19D540EEABC6EE718907F` | **MATCH** |
| **Phase 8.2** | `dataset_bundle/processed/optimization/optimization_solutions.csv` | 3,854 | `35EB3504B67B7B13BE75A647BDAEAD0820AD7D63A07984CD03DFD39899AD72CC` | `35EB3504B67B7B13BE75A647BDAEAD0820AD7D63A07984CD03DFD39899AD72CC` | **MATCH** |
| **Phase 8.2** | `dataset_bundle/processed/optimization/optimization_selected_actions.csv` | 5,062 | `6B5E8530E098262CDFDC26B3A4C168C5AAB9E54B5BF8754D6973734F3858D5E7` | `6B5E8530E098262CDFDC26B3A4C168C5AAB9E54B5BF8754D6973734F3858D5E7` | **MATCH** |
| **Phase 8.2** | `dataset_bundle/processed/optimization/optimization_budget_sensitivity.csv` | 3,931 | `9FB14D180A061D2B291E12F4B3FEBA281D5093FD741424CB452D2152C4B96751` | `9FB14D180A061D2B291E12F4B3FEBA281D5093FD741424CB452D2152C4B96751` | **MATCH** |

---

## 5. Git Checkpoint Review

### 5.1 Repository Hygiene & `.gitignore` Audit

1. **Exclusion of Massive Raw Payload Archives:**
   - Audit revealed that `.gitignore` previously contained ignore rules for `data/raw/` but omitted `dataset_bundle/raw/`.
   - `dataset_bundle/raw/npm/packages/` contains 1,355 raw JSON files (494 MB).
   - `dataset_bundle/raw/osv/records/` contains 230,360 individual vulnerability advisory JSON files (368 MB).
   - `dataset_bundle/raw/osv/all.zip` contains 208 MB of compressed advisory archives.
   - Total raw uncommitted bulk payload: **231,716 files and 1.07 GB**.
   - `.gitignore` was updated to explicitly ignore `dataset_bundle/raw/npm/packages/`, `dataset_bundle/raw/npm/collection_log.jsonl`, `dataset_bundle/raw/osv/all.zip`, and `dataset_bundle/raw/osv/records/`.
   - All processed CSVs, GraphML models, validation matrices, and metadata manifests remain safely tracked.

2. **Secrets & Virtualenv Verification:**
   - Virtual environment (`.venv/`) is ignored and untracked.
   - No credentials, API tokens, `.env` files, or temporary lockfiles are present or tracked.
   - Test temporary directories (`tempfile.TemporaryDirectory()`) reside in OS temp space (`AppData/Local/Temp`) and never touch the working directory.

### 5.2 Proposed Structured Staging Plan

To maintain clean, reviewable version history, the changes are organized into 12 coherent structural units:

| Staging Unit | Scope / Path Patterns | Description |
|---|---|---|
| **1. Environment & Ignore Rules** | `.gitignore`, `requirements.txt` | Dependency specifications and updated raw data ignore patterns |
| **2. Ingestion & Normalization** | `src/ingestion/`, `src/normalization/` | Seed selection, npm collection, and dataset normalization pipeline |
| **3. Graph Analytics Engine** | `src/graph/` | Graph builder, GraphML serialization, PageRank, and blast radius BFS |
| **4. Vulnerability Matcher** | `src/vulnerabilities/` | OSV advisory ingestion, Semver matching, and test-isolated matcher engine |
| **5. Risk Prioritization & Evaluation** | `src/scoring/` | Risk scoring models M1–M5, fractional rankers, and statistical evaluator |
| **6. Simulation Engine** | `src/simulation/` | Graph mutation engine for edge/node removal and downstream reach delta |
| **7. Counterfactual Analysis Engine** | `src/counterfactual/` | Scenario diff engine, package deltas, and policy contrasts |
| **8. Remediation Optimization Engine** | `src/optimization/` | Integer programming knapsack solver, greedy baselines, budget sweeps |
| **9. Validation & Integrity Framework** | `src/validation/`, `validation/` | Boundary validators, cross-phase audits, traceability, integrity reports |
| **10. Regression Test Suite** | `tests/` | Complete 166-test suite across 8 modules with temporary directory isolation |
| **11. Frozen Production Data Bundle** | `dataset_bundle/manifests/`, `dataset_bundle/processed/`, `dataset_bundle/validation/`, `dataset_bundle/vulnerabilities/` | Canonical GraphML graphs, processed CSVs, and audit artifacts |
| **12. Academic Reports** | `reports/` | Milestone reports, methodology summaries, and final report drafts |

### 5.3 Proposed Commit Message

```text
feat(pipeline): complete Phases 1-9 end-to-end analytics, optimization, and test isolation

- Implement multi-graph construction (runtime and all-declarations GraphML)
- Compute topological centrality, PageRank, and cycle-safe downstream reach
- Integrate OSV vulnerability matching with epistemic status distinction
- Establish multi-method risk prioritization (M1-M5) with statistical evaluation
- Implement graph simulation and counterfactual analysis engines
- Formulate budget-constrained knapsack remediation optimization (exact IP & greedy)
- Refactor vulnerability matcher tests with TemporaryDirectory isolation
- Verify byte-level immutability across all 24 frozen Phase 3-8 artifacts
- Pass full regression test suite (166 tests, 0 failures)
- Audit .gitignore to exclude 231k raw API records (1.07 GB) while tracking processed datasets
```

> **Mandatory Review Gate:** In compliance with instructions, no Git commit has been executed. Staging and committing await user review and explicit authorization.

---

## 6. Conclusion & Readiness Gate

Phase 9.1 has successfully hardened test isolation, confirmed assessment count truth, validated 166 passing tests, and proved 100% byte-level integrity across all frozen artifacts.

SentinelGraph is fully verified and ready for:
1. User authorization of the Git checkpoint commit.
2. Phase 10: Interactive Visualization Dashboard Development.
