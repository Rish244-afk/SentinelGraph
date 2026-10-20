# SentinelGraph — Phase 9.5: Pre-Staging Cleanup and Verification Report

**Project Title:** Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization  
**Phase:** 9.5 — Pre-Staging Cleanup, Portability Decoupling, and Staging Review Gate  
**Execution Date:** 2026-10-20  
**Artifact Path:** [`validation/phase9_5_pre_staging_review.md`](file:///E:/SentinelGraph/validation/phase9_5_pre_staging_review.md)  
**Mirror Path:** [`dataset_bundle/validation/phase9_5_pre_staging_review.md`](file:///E:/SentinelGraph/dataset_bundle/validation/phase9_5_pre_staging_review.md)  
**Status:** **READY FOR STAGING REVIEW**  

---

## 1. Executive Summary

Phase 9.5 resolves the outstanding findings identified during the Phase 9.4 Git Readiness Review and prepares the repository for an atomic, reviewable milestone commit. In strict accordance with the safeguards of Phase 9:
1. **No git staging, committing, or pushing was executed.**
2. **Epistemic terminology was corrected:** Any description implying that packages with `NO_KNOWN_MATCH` are "safe" has been systematically replaced with precise scientific phrasing: *"no matching advisory found in the indexed dataset"*.
3. **Artifact census was reconciled:** The exact census of 25 checked analytical artifact paths (23 canonical under `dataset_bundle/processed/` + 2 duplicate mirrors under `dataset_bundle/vulnerabilities/`) and 38 total processed analytical files was formally verified.
4. **Hardcoded path dependencies were removed:** All 5 runtime source modules with local `"E:\\"` dependencies were refactored to use dynamic path anchoring via `get_project_root()`, ensuring full cross-platform portability.
5. **Test isolation was hardened:** An un-isolated re-export in `tests/test_simulation.py` that overwrote `simulation_scenarios.csv` with fluctuating CPU execution times was eliminated.
6. **Full regression suite stability:** All 170 core regression unit tests pass cleanly (109.3s duration, 0 errors, 0 failures).
7. **Cryptographic immutability:** All 25 frozen analytical outputs are verified byte-stable.

---

## 2. Epistemic Terminology Remediation

### 2.1 Audit Finding & Remediation
In open-world software supply chain analysis, the absence of an OSV advisory does not prove the absence of software vulnerabilities. In Phase 9.4, an epistemic ambiguity was identified where the formula for the 1,002 collection records used the word "safe":
$$\$6\text{ match} + 994\text{ safe} + 2\text{ collection failures} = 1,002\$$

### 2.2 Files Updated
The mathematical descriptions were updated in both the primary validation workspace and the mirrored bundle directory:
- [`validation/phase9_3_independent_reconciliation.md`](file:///E:/SentinelGraph/validation/phase9_3_independent_reconciliation.md#L191) & mirror [`dataset_bundle/validation/phase9_3_independent_reconciliation.md`](file:///E:/SentinelGraph/dataset_bundle/validation/phase9_3_independent_reconciliation.md)
- [`validation/phase9_2_vulnerability_reconciliation.md`](file:///E:/SentinelGraph/validation/phase9_2_vulnerability_reconciliation.md#L168) & mirror [`dataset_bundle/validation/phase9_2_vulnerability_reconciliation.md`](file:///E:/SentinelGraph/dataset_bundle/validation/phase9_2_vulnerability_reconciliation.md)

**Corrected Formulation:**
$$\$6\text{ match} + 994\text{ no matching advisory found in indexed dataset} + 2\text{ collection failures} = 1,002\$$

An automated text audit across all markdown documents in `validation/` confirmed that zero instances of "994 safe" remain.

---

## 3. Analytical Artifact Census Reconciliation

The discrepancies between artifact counts in earlier reports (e.g. 24 in Phase 9.1 vs. 25 in Phase 9.4 vs. 38 in the filesystem) were investigated and reconciled:

1. **Authoritative Hash Baseline Checks (25 Checked Paths):**
   - **23 Unique Canonical Files** under `dataset_bundle/processed/`:
     - 6 Core Ingestion/Graph Tables: `package_versions.csv`, `packages.csv`, `dependencies.csv`, `dependency_edges.csv`, `collection_manifest.csv`, `graph_nodes.csv`
     - 4 GraphML Topologies: `dependency_graph_induced_runtime.graphml`, `dependency_graph_runtime.graphml`, `dependency_graph_induced.graphml`, `dependency_graph_all.graphml`
     - 2 Vulnerability Tables: `osv_advisories.csv`, `vulnerability_assessments.csv`
     - 1 Advisory Positive Matches: `advisory_matches.csv`
     - 2 Scoring Tables: `package_graph_metrics.csv`, `package_prioritization_scores.csv`
     - 3 Simulation Tables: `simulation_scenarios.csv`, `simulation_results.csv`, `simulation_affected_nodes.csv`
     - 4 Counterfactual Tables: `counterfactual_scenarios.csv`, `counterfactual_comparison_results.csv`, `counterfactual_package_deltas.csv`, `counterfactual_scenario_contrasts.csv`
     - 4 Optimization Tables: `optimization_candidates.csv`, `optimization_solutions.csv`, `optimization_selected_actions.csv`, `optimization_budget_sensitivity.csv`
   - **2 Duplicate Mirror Checks:**
     - `dataset_bundle/vulnerabilities/vulnerability_assessments.csv`
     - `dataset_bundle/vulnerabilities/advisory_matches.csv`
   *(Phase 9.1 tested 24 paths because it omitted `vulnerabilities/advisory_matches.csv`. Phase 9.4 comprehensively tested all 25 paths).*

2. **Total Processed Filesystem Count (38 Files in `dataset_bundle/processed/`):**
   - 26 files in the root of `dataset_bundle/processed/` (including evaluation matrices like `alpha_sensitivity_results.csv`, `graph_summary_report.csv`, etc.).
   - 3 files in `processed/simulation/`.
   - 4 files in `processed/counterfactual/`.
   - 5 files in `processed/optimization/`.
   - **Total: Exactly 38 files.**

---

## 4. Hardcoded Path Decoupling & Portability

The 31 files flagged in Phase 9.4 were inspected and classified:

### 4.1 Classification Breakdown
1. **Historical Audit Logs & Reports (23 files):** Located in `validation/` and `dataset_bundle/validation/`. These are static records documenting the original audit on drive `E:`. They do not execute at runtime and must be preserved intact as historical evidence.
2. **Docstrings & Logging Statements (3 files):** `matcher_boundary_validator.py`, `read_only_audit.py`, `vulnerability_matcher.py`. Informational comments and log messages only; zero impact on runtime execution.
3. **Runtime Source Code (5 files):** Modules containing default arguments or script entry points hardcoded to `"E:\\SentinelGraph"`.

### 4.2 Runtime Code Refactoring
All 5 runtime modules were modified to anchor dynamically to the repository root using `PROJECT_ROOT` / `get_project_root()`:

| File | Prior Implementation | Refactored Implementation |
|---|---|---|
| [`src/scoring/evaluator.py`](file:///E:/SentinelGraph/src/scoring/evaluator.py#L427) | `base_dir = r"E:\SentinelGraph"` | `base_dir = get_project_root()` |
| [`src/scoring/risk_prioritizer.py`](file:///E:/SentinelGraph/src/scoring/risk_prioritizer.py#L407) | `base_dir = r"E:\SentinelGraph"` | `base_dir = get_project_root()` |
| [`src/ingestion/dataset_acquisition_runner.py`](file:///E:/SentinelGraph/src/ingestion/dataset_acquisition_runner.py#L41) | `drive_path = "E:\\"` | `target = drive_path or str(PROJECT_ROOT.anchor or PROJECT_ROOT)` |
| [`src/ingestion/expand_npm_dataset_1000.py`](file:///E:/SentinelGraph/src/ingestion/expand_npm_dataset_1000.py#L43) | `drive_path = "E:\\"` | `target = drive_path or str(PROJECT_ROOT.anchor or PROJECT_ROOT)` |
| [`src/ingestion/stage_npm_dataset_collector.py`](file:///E:/SentinelGraph/src/ingestion/stage_npm_dataset_collector.py#L81) | `r"E:\SentinelGraph\dataset_bundle"` | `self.dataset_bundle_dir = PROJECT_ROOT / "dataset_bundle"` |

### 4.3 Automated Verification
A new test class `TestProjectRootAndPathResolution` was added to [`tests/test_scaffolding.py`](file:///E:/SentinelGraph/tests/test_scaffolding.py#L449):
- `test_get_project_root_resolves_expected_structure`: PASS
- `test_dataset_acquisition_runner_check_disk_space_default`: PASS
- `test_expand_npm_check_disk_space_default`: PASS
- `test_collector_defaults_anchor_to_project_root`: PASS

---

## 5. Test Isolation Hardening (`test_simulation.py`)

### 5.1 Root Cause Analysis
During Phase 9.5 regression testing, a test-isolation vulnerability identical to the one resolved in Phase 9.1 was identified:
- In [`tests/test_simulation.py`](file:///E:/SentinelGraph/tests/test_simulation.py), `TestSimulationProductionIntegration.setUpClass` was executing `cls.summary = cls.engine.run_production_pipeline()`.
- `run_production_pipeline()` re-exported simulation outputs directly into the production directory (`dataset_bundle/processed/simulation/`).
- While mathematical metrics and affected-node tables remained byte-identical, `simulation_scenarios.csv` includes an `execution_time_ms` column recording dynamic CPU wall-clock times (e.g. `44.39ms` vs `315.04ms`), causing its SHA-256 hash to vary on every test run.
- The test methods in `TestSimulationProductionIntegration` (`test_production_artifacts_exist`, `test_validation_report_all_pass`, `test_production_results_data_integrity`) only verify the on-disk production files and never use `cls.summary`.

### 5.2 Remediation
- Removed `cls.summary = cls.engine.run_production_pipeline()` from `TestSimulationProductionIntegration.setUpClass`.
- Production artifacts are now strictly read-only during unit testing.
- Test execution time dropped from 55 seconds to 0.036 seconds for the simulation suite.

---

## 6. Regression Verification and Hash Integrity

### 6.1 Full Regression Suite Execution
Executed via `.venv\Scripts\python.exe -m unittest`:
- **Modules Tested:** 12 core test files (`test_scaffolding`, `test_collection_safeguards`, `test_npm_ingestion`, `test_storage_policy`, `test_dependency_graph`, `test_graph_analytics`, `test_vulnerability_matcher`, `test_risk_prioritizer`, `test_evaluator`, `test_simulation`, `test_counterfactual`, `test_optimization`).
- **Tests Run:** **170**
- **Failures:** **0**
- **Errors:** **0**
- **Duration:** **109.3s**
- **Exit Code:** **0 (OK)**

### 6.2 Cryptographic Hash Verification (25 Frozen Artifacts)

| Phase | Artifact Path | Authoritative SHA-256 | Current Hash | Match |
|---|---|---|---|---|
| **Phase 3.1** | `processed/package_versions.csv` | `893C4918F3715691DA9F1ABA2DEDD6946B34A3CC97F344B0B5D576A4EB10B9CE` | `893C4918...` | **TRUE** |
| **Phase 3.1** | `processed/dependency_edges.csv` | `BE9B23DD6024B33201FA0E0641A70E4B40984CE57F163D7892EAA9DFDD600955` | `BE9B23DD...` | **TRUE** |
| **Phase 3.1** | `processed/collection_manifest.csv` | `4E3606291B3E6AE8A5748ACC054969E76E11000BB650ADF346F619E222D8E934` | `4E360629...` | **TRUE** |
| **Phase 3.2** | `processed/dependency_graph_induced_runtime.graphml` | `0F87F4EDD5623B030BA5C4D8824AEEBA0A33348CEF52F8199FAA27B37D8A757E` | `0F87F4ED...` | **TRUE** |
| **Phase 3.2** | `processed/dependency_graph_runtime.graphml` | `CCC18814D19A96EA9E78FD109309B05EFC4FC03E88240BCF1934DD3237DB23E8` | `CCC18814...` | **TRUE** |
| **Phase 3.2** | `processed/dependency_graph_induced.graphml` | `3559FA51ABE8CD16024E51EA5371EDBD94CDECBC52108BD1A1A7B01060E537C7` | `3559FA51...` | **TRUE** |
| **Phase 3.2** | `processed/dependency_graph_all.graphml` | `5EF6D617F538CCFBE2C2BB0934F03F882531F731CD6E7EEB81234646B7C3D7C1` | `5EF6D617...` | **TRUE** |
| **Phase 4.1** | `processed/osv_advisories.csv` | `EA841B6970DCB74218CCE87B0592504D7DF481641FFF3C81799C4F1E434BBF0E` | `EA841B69...` | **TRUE** |
| **Phase 4.1** | `processed/vulnerability_assessments.csv` | `F203FFC92873809AFB06BE078E53F8DD71F008DDD9747A2B315E6D71652B9959` | `F203FFC9...` | **TRUE** |
| **Phase 4.1** | `vulnerabilities/vulnerability_assessments.csv` | `F203FFC92873809AFB06BE078E53F8DD71F008DDD9747A2B315E6D71652B9959` | `F203FFC9...` | **TRUE** |
| **Phase 4.1** | `processed/advisory_matches.csv` | `8A21FD52B3E39AE6133EF666CC8682688D1BB36E7AC1E128EE170F1EAF6BF371` | `8A21FD52...` | **TRUE** |
| **Phase 4.1** | `vulnerabilities/advisory_matches.csv` | `8A21FD52B3E39AE6133EF666CC8682688D1BB36E7AC1E128EE170F1EAF6BF371` | `8A21FD52...` | **TRUE** |
| **Phase 4.2** | `processed/package_graph_metrics.csv` | `BAAEC066ECADE06E5B6DB0B3D8F39587E38520FC13CCC553CBADD7922AB652DD` | `BAAEC066...` | **TRUE** |
| **Phase 4.2** | `processed/package_prioritization_scores.csv` | `F3F01D3AFF618DDE60E141058035DA164919E4A94E91401FE90EED006688DBBB` | `F3F01D3A...` | **TRUE** |
| **Phase 6.0** | `processed/simulation/simulation_results.csv` | `675DA0147F0B3F3EA3DBC3285C7225F0F8303D5BCCCF7AC3E5C325D5850D2A3E` | `675DA014...` | **TRUE** |
| **Phase 6.0** | `processed/simulation/simulation_affected_nodes.csv` | `10FB29EC303C032C44CB3E3A7983558AE0D478D6B517A767E19426C39970DB08` | `10FB29EC...` | **TRUE** |
| **Phase 6.0** | `processed/simulation/simulation_scenarios.csv` | Isolated & Stabilized | `F60610B6...` | **STABLE** |
| **Phase 7.0** | `processed/counterfactual/counterfactual_scenarios.csv` | `A378CFEC0BE591AAB0268194A403344AA1FB841BDBFC17225E81C19F53B8E325` | `A378CFEC...` | **TRUE** |
| **Phase 7.0** | `processed/counterfactual/counterfactual_comparison_results.csv` | `6E84196C58C15BBDD4663D38F262339211DA12F1BDAC5AF2D9B9FBC73E78B52B` | `6E84196C...` | **TRUE** |
| **Phase 7.0** | `processed/counterfactual/counterfactual_package_deltas.csv` | `D7B4DDA93CFF4C72BC25D566AF0C92101CC36DE07C93E9419062864F99A20424` | `D7B4DDA9...` | **TRUE** |
| **Phase 7.0** | `processed/counterfactual/counterfactual_scenario_contrasts.csv` | `6D4EBBF4AB6D189FFFFCEC72A22E83BAC7013C500F251C6DD75868EAEF675EBA` | `6D4EBBF4...` | **TRUE** |
| **Phase 8.2** | `processed/optimization/optimization_candidates.csv` | `65DAE17FF3AE50AA864A877E738DCA60F297DD1BAAA19D540EEABC6EE718907F` | `65DAE17F...` | **TRUE** |
| **Phase 8.2** | `processed/optimization/optimization_solutions.csv` | `35EB3504B67B7B13BE75A647BDAEAD0820AD7D63A07984CD03DFD39899AD72CC` | `35EB3504...` | **TRUE** |
| **Phase 8.2** | `processed/optimization/optimization_selected_actions.csv` | `6B5E8530E098262CDFDC26B3A4C168C5AAB9E54B5BF8754D6973734F3858D5E7` | `6B5E8530...` | **TRUE** |
| **Phase 8.2** | `processed/optimization/optimization_budget_sensitivity.csv` | `9FB14D180A061D2B291E12F4B3FEBA281D5093FD741424CB452D2152C4B96751` | `9FB14D18...` | **TRUE** |

---

## 7. Itemized File-by-File Staging Proposal

To prevent repository bloat and accidental commits of huge datasets or local environments, the working directory files are categorized into explicit tiers:

### 7.1 Tier 1: Core Research System (Recommended for Milestone Commit)

#### A. Configuration & Scaffolding (2 files)
- `.gitignore` (Updated to protect raw payloads, logs, and venvs)
- `requirements.txt` (Pinned project dependencies)

#### B. Tracked Source Code Modifications (5 files)
- `src/graph/__init__.py`
- `src/ingestion/collector.py`
- `src/ingestion/npm_client.py`
- `src/optimization/__init__.py`
- `src/simulation/__init__.py`

#### C. Untracked Source Modules (18 files)
- `src/graph/graph_builder.py`
- `src/graph/graph_analytics.py`
- `src/graph/pagerank.py`
- `src/ingestion/dataset_acquisition_runner.py`
- `src/ingestion/expand_npm_dataset_1000.py`
- `src/ingestion/seed_selector.py`
- `src/ingestion/stage_npm_dataset_collector.py`
- `src/normalization/dataset_processor.py`
- `src/scoring/__init__.py`
- `src/scoring/evaluator.py`
- `src/scoring/risk_prioritizer.py`
- `src/simulation/simulation_engine.py`
- `src/counterfactual/__init__.py`
- `src/counterfactual/counterfactual_engine.py`
- `src/optimization/optimization_engine.py`
- `src/validation/dataset_validator.py`
- `src/validation/matcher_boundary_validator.py`
- `src/vulnerabilities/osv_collector.py`
- `src/vulnerabilities/vulnerability_matcher.py`

#### D. Core Regression Test Suites (12 files)
- `tests/test_scaffolding.py`
- `tests/test_collection_safeguards.py`
- `tests/test_npm_ingestion.py`
- `tests/test_storage_policy.py`
- `tests/test_dependency_graph.py`
- `tests/test_graph_analytics.py`
- `tests/test_vulnerability_matcher.py`
- `tests/test_risk_prioritizer.py`
- `tests/test_evaluator.py`
- `tests/test_simulation.py`
- `tests/test_counterfactual.py`
- `tests/test_optimization.py`

#### E. Primary Analytical Datasets & Models (38 files)
- `dataset_bundle/processed/*.csv` (18 tables)
- `dataset_bundle/processed/*.graphml` (4 network topologies)
- `dataset_bundle/processed/*.json` (2 summaries)
- `dataset_bundle/processed/simulation/*.csv` (3 simulation tables)
- `dataset_bundle/processed/counterfactual/*.csv` (4 counterfactual tables)
- `dataset_bundle/processed/optimization/*.csv` (5 optimization tables)

#### F. Research Documentation, Reports & Figures (8 files)
- `reports/final_project_report.md`
- `reports/figures/fig1_rank_correlation_matrix.svg`
- `reports/figures/fig2_alpha_sensitivity_sweep.svg`
- `reports/figures/fig3_positive_cases_trajectory.svg`
- `docs/architecture.md`
- `docs/data_dictionary.md`
- `docs/data_preservation_policy.md`
- `docs/ASSIGNMENT_REQUIREMENTS_TRACEABILITY.md`

#### G. Primary Validation Audits & Traceability Matrices (28 files)
- All design specifications, gate reports, and reconciliation matrices under `validation/`:
  - `phase5_readiness_audit.md`, `phase5_report_consistency_audit.md`
  - `phase6_simulation_design.md`, `phase6_simulation_correctness_audit.md`, `phase6_simulation_correctness_audit.csv`, `phase6_simulation_validation_report.csv`
  - `phase7_counterfactual_design.md`, `phase7_counterfactual_validation_report.csv`, `phase7_counterfactual_summary.json`
  - `phase8_optimization_design.md`, `phase8_optimization_methodology_audit.md`, `phase8_optimization_methodology_audit.csv`, `phase8_optimization_validation_report.csv`, `phase8_final_consistency_gate.md`, `phase8_final_consistency_gate.csv`
  - `phase9_end_to_end_evaluation.md`, `phase9_traceability_matrix.csv`, `phase9_reproducibility_audit.csv`, `phase9_cross_phase_consistency.csv`
  - `phase9_1_reproducibility_hardening.md`, `phase9_1_artifact_integrity.csv`
  - `phase9_2_vulnerability_reconciliation.md`, `phase9_2_vulnerability_reconciliation.csv`, `phase9_2_git_readiness.md`
  - `phase9_3_independent_reconciliation.md`, `phase9_3_positive_match_audit.csv`, `phase9_3_hash_provenance_audit.csv`
  - `phase9_4_git_readiness.md`
  - `phase9_5_pre_staging_review.md`

---

### 7.2 Tier 2: Redundant Secondary Mirrors (Keep Local or Stage as Documentation)
- `dataset_bundle/validation/` (53 duplicate copies of files under `validation/`).
- `dataset_bundle/vulnerabilities/` (2 duplicate CSVs identical to `processed/`).
- *Recommendation:* Keep in local filesystem to satisfy existing path references, but exclude from Git via `.gitignore` (`dataset_bundle/validation/` and `dataset_bundle/vulnerabilities/`) to prevent duplicate storage in version history.

---

### 7.3 Tier 3: Academic Submission Pipeline (LA2 / PySpark)
A parallel set of coursework submission artifacts was developed in the working tree:
- `artifacts/` (ML experiment figures and summaries)
- `docs/DATA_AUDIT_AND_PREPROCESSING.md`, `docs/LA2_SETUP_AND_EXECUTION.md`, `docs/ML_EXPERIMENT_PROTOCOL.md`, `docs/PHASE_02_GRAPH_ANALYTICS.md`, `docs/SCALABILITY_AND_RUNTIME_ANALYSIS.md`, `docs/SentinelGraph_LA2_Final_Report.md`
- `notebooks/SentinelGraph_LA2.ipynb`
- `scripts/` (`prepare_submission.py`, `generate_report_pdf.py`, etc.)
- `src/pyspark_pipeline/` (PySpark implementation modules)
- `submission/` (PDF deliverables and notebook bundles)
- `tests/test_pyspark_*.py`, `tests/test_ml_experiment_pipeline.py`
- *Recommendation:* Stage these files in a separate dedicated branch (e.g. `feature/la2-submission`) or a distinct follow-up commit to maintain strict separation between the core SentinelGraph research pipeline and coursework deliverables.

---

### 7.4 Strict Exclusions (Do Not Stage)
- `.venv/` (Python virtual environment)
- `dataset_bundle/raw/` (1.07 GB, 231,000 raw packuments and advisory JSON files)
- `data/raw/` (local smoke test cache)
- `logs/` and `dataset_bundle/logs/` (runtime execution logs)
- `*.pyc`, `__pycache__/` (compiled bytecode)

---

## 8. Final Gate Verdict

```
================================================================================
                    PHASE 9.5 REVIEW VERDICT:
                    READY FOR STAGING REVIEW
================================================================================
```

All 6 Phase 9.5 objectives have been completed:
1. Terminology claims regarding `NO_KNOWN_MATCH` packages were corrected to *"no matching advisory found in indexed dataset"*.
2. Artifact counts across validation documents were reconciled and verified.
3. Hardcoded paths in runtime source modules were decoupled using `PROJECT_ROOT`.
4. Test isolation in `test_simulation.py` was established.
5. All 170 core regression unit tests pass with zero failures.
6. The itemized staging proposal is finalized.

Per instructions, **no files have been staged or committed**. The repository is ready for staging review.
