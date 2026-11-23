# SentinelGraph — Reproducibility Specification

## 1. System Environment and Dependencies

To ensure complete scientific and engineering reproducibility, this specification documents the exact runtime environment, library dependencies, deterministic seeds, partition indices, feature definitions, and CLI execution commands for SentinelGraph. Every configuration value explicitly states its verifiable source: `[Source Code]`, `[Serialized Artifact]`, `[Environment Inspection]`, or `[Test Execution]`.

### 1.1. Hardware and Operating System
- **Operating System:** Windows 10/11 (x86_64 architecture) `[Environment Inspection: Windows OS]`
- **CPU Architecture:** x86_64 (Multi-core) `[Environment Inspection]`
- **Primary Shell:** PowerShell 5.1 / PowerShell Core 7.x `[Environment Inspection]`

### 1.2. Runtime Environments
- **Python Runtime:** Python `3.11.9` (64-bit) `[Environment Inspection: python --version]`
- **Node.js Runtime:** Node.js `v24.14.1` `[Environment Inspection: node --version]`
- **npm Package Manager:** npm `11.11.0` `[Environment Inspection: npm --version]`

### 1.3. Verified Python Package Manifest
The virtual environment located at `E:\SentinelGraph\.venv` contains the following verified core dependencies:

| Package | Verified Version | Provenance / Verification Source | Purpose in SentinelGraph |
| :--- | :---: | :--- | :--- |
| `catboost` | `1.2.10` | `[Environment Inspection: pip list]` | Decision tree gradient boosting for exposure and risk modeling |
| `scikit-learn` | `1.9.1` | `[Environment Inspection: pip list]` | Extra Trees, Gradient Boosting, HistGradientBoosting, Voting, metrics, scalers |
| `networkx` | `3.6.1` | `[Environment Inspection: pip list]` | Graph analytics, PageRank, reverse BFS reachability, cycle detection |
| `numpy` | `2.4.6` | `[Environment Inspection: pip list]` | Numerical matrix operations, threshold scanning, array manipulation |
| `pandas` | `3.1.1` | `[Environment Inspection: pip list]` | Tabular dataset manipulation, metric reporting, CSV processing |
| `scipy` | `1.17.1` | `[Environment Inspection: pip list]` | Scientific routines, rank correlation coefficients (Spearman, Pearson) |
| `joblib` | `1.6.0` | `[Environment Inspection: pip list]` | Serialization and deserialization of fitted model bundles and scalers |
| `fastapi` | `0.150.0` | `[Environment Inspection: pip list]` | Asynchronous REST API web framework for application backend |
| `uvicorn` | `0.54.0` | `[Environment Inspection: pip list]` | High-performance ASGI server for FastAPI |
| `pydantic` | `2.14.1` | `[Environment Inspection: pip list]` | Request and response schema data validation |
| `pytest` | `9.1.1` | `[Environment Inspection: pip list]` | Automated test suite execution across unit and integration tests |
| `semver` | `3.1.0` | `[Environment Inspection: pip list]` | Semantic version string comparison and validation |
| `pyarrow` | `26.0.1` | `[Environment Inspection: pip list]` | High-performance Parquet storage serialization |
| `pyspark` | `3.5.9` | `[Source Code / Spec: NOT INSTALLED in local .venv; runs via SPARK_HOME or Colab]` | Distributed DataFrame processing abstractions |

---

## 2. Deterministic Seeds and Split Protocol

### 2.1. Random Seeds
All stochastic operations, estimators, and partition routines are locked to:

$$\texttt{random\_state} = 42 \quad \text{and} \quad \texttt{random\_seed} = 42 \quad \text{[Source Code: src/ml/exposure_experiments.py, src/ml/risk_experiments.py]}$$

### 2.2. Dataset Partitioning Specification
- **Canonical Cohort:** Exactly 1,000 packages defined in `data/canonical_1000_manifest.csv` `[Serialized Artifact]`.
- **Partition Cardinality:** `[Source Code: src/ml/exposure_experiments.py, src/ml/risk_experiments.py]`
  - **Training Split:** Exactly $N_{\text{train}} = 700$ packages ($70.0\%$)
  - **Validation Split:** Exactly $N_{\text{val}} = 150$ packages ($15.0\%$)
  - **Test Split:** Exactly $N_{\text{test}} = 150$ packages ($15.0\%$)
- **Partition Indices:** Serialized directly in `train_indices`, `val_indices`, `test_indices` within model bundles `[Serialized Artifact: artifacts/ml_models/exposure_models_bundle.joblib, risk_models_bundle.joblib]`.
- **Test Set Identity:** The 150 test packages match the historical test set recorded in `artifacts/ml_experiments/all_model_predictions.csv` `[Serialized Artifact]`.
- **Stratification:**
  - Task 1 stratified by binary label: $y = 1 \iff \text{downstream\_dependents\_count\_runtime} \ge 8$ `[Source Code]`.
  - Task 2 stratified by binary triage tier: $y = 1 \iff M_7 \ge 40.1735$ `[Source Code]`.

---

## 3. Feature Set Taxonomy and Schemas

### 3.1. Feature Group Taxonomy
The feature extraction engine (`src/ml/feature_extractor.py`) computes 40 total numerical features organized into four modular groups `[Source Code / Serialized Artifact: exposure_feature_schema.json]`:

```mermaid
flowchart TD
    subgraph G1["Group 1: Enhanced Metadata (21 Feats) [Source Code: E2_ENHANCED_METADATA_FEATURES]"]
        F_M1["declared_dependencies_count, version_major, version_minor, version_patch"]
        F_M2["is_semver_prerelease, is_zero_major, total_releases_count, package_name_length"]
        F_M3["has_namespace_scope, has_hyphen, has_numeric, name_word_segments_count"]
        F_M4["caret_spec_count, tilde_spec_count, exact_spec_count, wildcard_unbounded_spec_count"]
        F_M5["spec_diversity_score, has_engines, has_bin, has_funding, declared_to_name_length_ratio"]
    end

    subgraph G2["Group 2: Graph Structural (11 Feats) [Source Code: E3_GRAPH_FEATURES]"]
        F_G1["in_degree_runtime, out_degree_runtime, degree_centrality_runtime"]
        F_G2["pagerank_runtime, normalized_pagerank_runtime, betweenness_centrality_runtime"]
        F_G3["clustering_coefficient_runtime, avg_neighbor_degree_runtime"]
        F_G4["in_to_out_degree_ratio_runtime, is_isolated_runtime, wcc_size_runtime"]
    end

    subgraph G3["Group 3: OSV Vulnerability (8 Feats) [Source Code: VULNERABILITY_FEATURES]"]
        F_V1["advisory_count, critical_severity_count, high_severity_count"]
        F_V2["medium_severity_count, low_severity_count, mean_cvss_score"]
        F_V3["max_cvss_score, has_known_vulnerability"]
    end
```

### 3.2. Experiment Feature Matrices `[Source Code: EXPERIMENT_FEATURE_MAP]`
- **Task 1 — Exposure Prediction:**
  - **E1 (11 features):** Baseline manifest features (`direct_dependencies_count`, `dev_dependencies_count`, `peer_dependencies_count`, `optional_dependencies_count`, `total_dependencies_count`, `dev_to_direct_ratio`, `is_scoped`, `version_major`, `is_semver_prerelease`, `name_length`, `has_hyphen`).
  - **E2 (21 features):** Group 1 Enhanced Metadata.
  - **E3 (11 features):** Group 2 Graph Structural.
  - **E4 (32 features):** Group 1 + Group 2.
  - **E5 (40 features):** Group 1 + Group 2 + Group 3.
- **Task 2 — Risk Prioritization Surrogate:**
  - **R1 (21 features):** Group 1 Enhanced Metadata.
  - **R2 (32 features):** Group 1 + Group 2.
  - **R3 (29 features):** Group 1 + Group 3.
  - **R4 (40 features):** Group 1 + Group 2 + Group 3.

---

## 4. Preprocessing and Model Hyperparameters

### 4.1. Preprocessing Pipeline `[Source Code: src/ml/exposure_experiments.py, src/ml/risk_experiments.py]`
1. **Missing Value Imputation:** Zero-imputation for numerical counts; median imputation for ratio metrics.
2. **Scaling:** Scikit-learn `MaxAbsScaler()`. Fit exclusively on the 700 training instances:
   $$\text{scaler.fit}(X_{\text{train}}), \quad X_{\text{train\_s}} = \text{scaler.transform}(X_{\text{train}}), \quad X_{\text{val\_s}} = \text{scaler.transform}(X_{\text{val}}), \quad X_{\text{test\_s}} = \text{scaler.transform}(X_{\text{test}})$$
   Fitted scalers are serialized in `exposure_best_preprocessor.joblib` and `risk_preprocessor.joblib` `[Serialized Artifact]`.

### 4.2. Exact Estimator Configurations `[Source Code: build_classifiers(), build_regressors()]`

#### Classifiers (Task 1 & Task 2)
```python
# 1. CatBoost [Source Code]
CatBoostClassifier(iterations=200, depth=4, learning_rate=0.05, random_seed=42, verbose=0)

# 2. Extra Trees [Source Code]
ExtraTreesClassifier(n_estimators=100, max_depth=6, min_samples_split=4, random_state=42)

# 3. HistGradientBoosting [Source Code]
HistGradientBoostingClassifier(max_iter=100, max_depth=5, learning_rate=0.05, random_state=42)

# 4. Gradient Boosting [Source Code]
GradientBoostingClassifier(n_estimators=100, max_depth=3, learning_rate=0.05, random_state=42)

# 5. CatBoost + Extra Trees (Hybrid) [Source Code]
VotingClassifier(
    estimators=[
        ("cb", CatBoostClassifier(iterations=200, depth=4, learning_rate=0.05, random_seed=42, verbose=0)),
        ("et", ExtraTreesClassifier(n_estimators=100, max_depth=6, min_samples_split=4, random_state=42)),
    ],
    voting="soft",
)

# 6. HistGradientBoosting + AdaBoost (Hybrid) [Source Code]
VotingClassifier(
    estimators=[
        ("hgb", HistGradientBoostingClassifier(max_iter=100, max_depth=5, learning_rate=0.05, random_state=42)),
        ("ada", AdaBoostClassifier(n_estimators=50, learning_rate=0.05, random_state=42)),
    ],
    voting="soft",
)
```

#### Regressors (Task 2)
```python
# 1. CatBoost [Source Code]
CatBoostRegressor(iterations=200, depth=4, learning_rate=0.05, random_seed=42, verbose=0)

# 2. Extra Trees [Source Code]
ExtraTreesRegressor(n_estimators=100, max_depth=6, min_samples_split=4, random_state=42)

# 3. HistGradientBoosting [Source Code]
HistGradientBoostingRegressor(max_iter=100, max_depth=5, learning_rate=0.05, random_state=42)

# 4. Gradient Boosting [Source Code]
GradientBoostingRegressor(n_estimators=100, max_depth=3, learning_rate=0.05, random_state=42)

# 5. CatBoost + Extra Trees (Hybrid) [Source Code]
VotingRegressor(
    estimators=[
        ("cb", CatBoostRegressor(iterations=200, depth=4, learning_rate=0.05, random_seed=42, verbose=0)),
        ("et", ExtraTreesRegressor(n_estimators=100, max_depth=6, min_samples_split=4, random_state=42)),
    ]
)

# 6. HistGradientBoosting + AdaBoost (Hybrid) [Source Code]
VotingRegressor(
    estimators=[
        ("hgb", HistGradientBoostingRegressor(max_iter=100, max_depth=5, learning_rate=0.05, random_state=42)),
        ("ada", AdaBoostRegressor(n_estimators=50, learning_rate=0.05, random_state=42)),
    ]
)
```

---

## 5. Execution Commands for Full Reproduction

All commands must be executed from the repository root: `E:\SentinelGraph`.

### 5.1. Execute Automated Test Suite `[Test Execution]`
To execute the complete 277-test suite spanning data ingestion, graph algorithms, vulnerability parsing, prioritization models, counterfactual optimization, APIs, and ML leakage controls:

```powershell
Set-Location E:\SentinelGraph
.venv\Scripts\python.exe -m pytest tests application/backend/tests -q
```
*Expected Result:* `277 passed in ~45s` (Exit code: 0) `[Test Execution: Verified 277 passed, 0 failed, 0 skipped, 0 errors]`.

### 5.2. Retrain and Reproduce Task 1 (Systemic Exposure Experiments E1–E5) `[Source Code]`
```powershell
Set-Location E:\SentinelGraph
.venv\Scripts\python.exe -m src.ml.exposure_experiments
```
*Execution Flow:* Fits 30 classifiers across E1–E5, executes validation-only classification threshold selection on the 150-instance validation split, evaluates the frozen 150-instance test partition, and serializes artifacts to `artifacts/ml_models/`.

### 5.3. Retrain and Reproduce Task 2 (Risk Prioritization Surrogate Experiments R1–R4) `[Source Code]`
```powershell
Set-Location E:\SentinelGraph
.venv\Scripts\python.exe -m src.ml.risk_experiments
```
*Execution Flow:* Fits 24 regressors and 24 classifiers across R1–R4, executes validation-only classification threshold selection on the validation split, computes prospective-safe and retrospective sensitivity benchmarks, and serializes artifacts to `artifacts/ml_models/`.

### 5.4. Recompile Frontend Application `[Environment Inspection]`
```powershell
Set-Location E:\SentinelGraph\application\frontend
npm run build
```
*Execution Flow:* Compiles React/TypeScript frontend into `dist/` using Vite.

### 5.5. Run Backend Server for Local Interactive Exploration `[Environment Inspection]`
```powershell
Set-Location E:\SentinelGraph
.venv\Scripts\python.exe -m uvicorn application.backend.src.main:app --host 127.0.0.1 --port 8000 --reload
```
API docs available at: `http://127.0.0.1:8000/docs`.
