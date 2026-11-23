# SentinelGraph — Reproducibility Specification

## 1. System Environment and Dependencies

To ensure complete scientific and engineering reproducibility, this specification documents the exact runtime environment, library dependencies, deterministic seeds, partition indices, feature definitions, and CLI execution commands for SentinelGraph.

### 1.1. Hardware and Operating System
- **Operating System:** Windows 10/11 (x86_64 architecture)
- **CPU Architecture:** x86_64 (Multi-core)
- **Primary Shell:** PowerShell 5.1 / PowerShell Core 7.x

### 1.2. Runtime Environments
- **Python Runtime:** Python `3.11.9` (64-bit)
- **Node.js Runtime:** Node.js `v24.14.1`
- **npm Package Manager:** npm `11.11.0`

### 1.3. Verified Python Package Manifest
The virtual environment located at `E:\SentinelGraph\.venv` contains the following verified core dependencies:

| Package | Verified Version | Purpose in SentinelGraph |
| :--- | :---: | :--- |
| `catboost` | `1.2.10` | Symmetric decision tree gradient boosting for exposure and risk modeling |
| `scikit-learn` | `1.9.1` | Extra Trees, Gradient Boosting, HistGradientBoosting, Voting, metrics, scalers |
| `networkx` | `3.6.1` | Deterministic graph analytics, PageRank, reverse BFS, cycle detection |
| `numpy` | `2.4.6` | Vectorized numerical operations, threshold scanning, array manipulation |
| `pandas` | `3.1.1` | Tabular dataset manipulation, metric reporting, CSV processing |
| `scipy` | `1.17.1` | Scientific routines, rank correlation coefficients (Spearman, Pearson) |
| `joblib` | `1.6.0` | Serialization and deserialization of fitted model bundles and scalers |
| `fastapi` | `0.150.0` | Asynchronous REST API web framework for application backend |
| `uvicorn` | `0.54.0` | High-performance ASGI server for FastAPI |
| `pydantic` | `2.14.1` | Request and response schema data validation |
| `pytest` | `9.1.1` | Automated test suite execution across unit and integration tests |
| `semver` | `3.1.0` | Semantic version string comparison and validation |
| `pyarrow` | `26.0.1` | High-performance Parquet storage serialization |

---

## 2. Deterministic Seeds and Split Protocol

### 2.1. Random Seeds
All stochastic operations, estimators, and partition routines are locked to:

$$\texttt{random\_state} = 42 \quad \text{and} \quad \texttt{random\_seed} = 42$$

### 2.2. Dataset Partitioning Specification
- **Canonical Cohort:** Exactly 1,000 packages defined in `data/canonical_1000_manifest.csv`.
- **Partition Cardinality:**
  - **Training Split:** Exactly $N_{\text{train}} = 700$ packages ($70.0\%$)
  - **Validation Split:** Exactly $N_{\text{val}} = 150$ packages ($15.0\%$)
  - **Test Split:** Exactly $N_{\text{test}} = 150$ packages ($15.0\%$)
- **Test Set Isolation:** The 150 test packages match the exact historical test set recorded in `artifacts/ml_experiments/all_model_predictions.csv`.
- **Stratification:**
  - Task 1 stratified by binary label: $y = 1 \iff \text{downstream\_dependents\_count\_runtime} \ge 8$.
  - Task 2 stratified by binary triage tier: $y = 1 \iff M_7 \ge 40.1735$.

---

## 3. Feature Set Taxonomy and Schemas

### 3.1. Feature Group Taxonomy
The feature extraction engine (`src/ml/feature_extractor.py`) computes 40 total numerical features organized into four modular groups:

```mermaid
flowchart TD
    subgraph G1["Group 1: Enhanced Metadata (21 Feats)"]
        F_M1["declared_dependencies_count, version_major, version_minor, version_patch"]
        F_M2["is_semver_prerelease, is_zero_major, total_releases_count, package_name_length"]
        F_M3["has_namespace_scope, has_hyphen, has_numeric, name_word_segments_count"]
        F_M4["caret_spec_count, tilde_spec_count, exact_spec_count, wildcard_unbounded_spec_count"]
        F_M5["spec_diversity_score, has_engines, has_bin, has_funding, declared_to_name_length_ratio"]
    end

    subgraph G2["Group 2: Graph Structural (11 Feats)"]
        F_G1["in_degree_runtime, out_degree_runtime, degree_centrality_runtime"]
        F_G2["pagerank_runtime, normalized_pagerank_runtime, betweenness_centrality_runtime"]
        F_G3["clustering_coefficient_runtime, avg_neighbor_degree_runtime"]
        F_G4["in_to_out_degree_ratio_runtime, is_isolated_runtime, wcc_size_runtime"]
    end

    subgraph G3["Group 3: OSV Vulnerability (8 Feats)"]
        F_V1["advisory_count, critical_severity_count, high_severity_count"]
        F_V2["medium_severity_count, low_severity_count, mean_cvss_score"]
        F_V3["max_cvss_score, has_known_vulnerability"]
    end
```

### 3.2. Experiment Feature Matrices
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

### 4.1. Preprocessing Pipeline
1. **Missing Value Imputation:** Zero-imputation for numerical counters; median imputation for ratio metrics.
2. **Scaling:** Scikit-learn `MaxAbsScaler()`. Fit exclusively on the 700 training instances:
   $$\text{scaler.fit}(X_{\text{train}}), \quad X_{\text{train\_s}} = \text{scaler.transform}(X_{\text{train}}), \quad X_{\text{val\_s}} = \text{scaler.transform}(X_{\text{val}}), \quad X_{\text{test\_s}} = \text{scaler.transform}(X_{\text{test}})$$

### 4.2. Exact Estimator Configurations

#### Classifiers (Task 1 & Task 2)
```python
# 1. CatBoost
CatBoostClassifier(iterations=200, depth=4, learning_rate=0.05, random_seed=42, verbose=0)

# 2. Extra Trees
ExtraTreesClassifier(n_estimators=100, max_depth=6, min_samples_split=4, random_state=42)

# 3. HistGradientBoosting
HistGradientBoostingClassifier(max_iter=100, max_depth=5, learning_rate=0.05, random_state=42)

# 4. Gradient Boosting
GradientBoostingClassifier(n_estimators=100, max_depth=3, learning_rate=0.05, random_state=42)

# 5. CatBoost + Extra Trees (Hybrid)
VotingClassifier(
    estimators=[
        ("cb", CatBoostClassifier(iterations=200, depth=4, learning_rate=0.05, random_seed=42, verbose=0)),
        ("et", ExtraTreesClassifier(n_estimators=100, max_depth=6, min_samples_split=4, random_state=42)),
    ],
    voting="soft",
)

# 6. HistGradientBoosting + AdaBoost (Hybrid)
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
# 1. CatBoost
CatBoostRegressor(iterations=200, depth=4, learning_rate=0.05, random_seed=42, verbose=0)

# 2. Extra Trees
ExtraTreesRegressor(n_estimators=100, max_depth=6, min_samples_split=4, random_state=42)

# 3. HistGradientBoosting
HistGradientBoostingRegressor(max_iter=100, max_depth=5, learning_rate=0.05, random_state=42)

# 4. Gradient Boosting
GradientBoostingRegressor(n_estimators=100, max_depth=3, learning_rate=0.05, random_state=42)

# 5. CatBoost + Extra Trees (Hybrid)
VotingRegressor(
    estimators=[
        ("cb", CatBoostRegressor(iterations=200, depth=4, learning_rate=0.05, random_seed=42, verbose=0)),
        ("et", ExtraTreesRegressor(n_estimators=100, max_depth=6, min_samples_split=4, random_state=42)),
    ]
)

# 6. HistGradientBoosting + AdaBoost (Hybrid)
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

### 5.1. Execute Full Automated Test Suite
To execute the complete 277-test suite spanning data ingestion, graph algorithms, vulnerability parsing, prioritization models, counterfactual optimization, APIs, and ML leakage controls:

```powershell
Set-Location E:\SentinelGraph
.venv\Scripts\python.exe -m pytest tests application/backend/tests -q
```
*Expected Result:* `277 passed in ~45s` (Exit code: 0).

### 5.2. Retrain and Reproduce Task 1 (Systemic Exposure Experiments E1–E5)
```powershell
Set-Location E:\SentinelGraph
.venv\Scripts\python.exe -m src.ml.exposure_experiments
```
*Expected Output:* Trains 30 classifiers across E1–E5, performs validation threshold calibration, evaluates frozen test partition, and saves artifacts to `artifacts/ml_models/`.

### 5.3. Retrain and Reproduce Task 2 (Risk Prioritization Surrogate Experiments R1–R4)
```powershell
Set-Location E:\SentinelGraph
.venv\Scripts\python.exe -m src.ml.risk_experiments
```
*Expected Output:* Trains 24 regressors and 24 classifiers across R1–R4, performs validation threshold calibration, computes prospective and retrospective sensitivity benchmarks, and saves artifacts to `artifacts/ml_models/`.

### 5.4. Recompile and Verify Frontend Application
```powershell
Set-Location E:\SentinelGraph\application\frontend
npm run build
```
*Expected Result:* Clean Vite production build in `dist/` without TypeScript or bundle errors.

### 5.5. Run Backend Server for Local Interactive Exploration
```powershell
Set-Location E:\SentinelGraph
.venv\Scripts\python.exe -m uvicorn application.backend.src.main:app --host 127.0.0.1 --port 8000 --reload
```
API docs available at: `http://127.0.0.1:8000/docs`.
