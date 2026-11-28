# SentinelGraph

**Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization**

SentinelGraph is an evidence-driven Big Data Analytics system built with **Apache Spark (PySpark 3.5.9)** and **Hadoop HDFS** to analyze open-source software dependency networks, decouple vulnerability evidence from heuristic triage and topological exposure, quantify downstream blast radius from flagged packages, and benchmark supervised machine learning models for systemic exposure prediction.

---

## 1. Project Overview & Motivation

Modern software ecosystems rely on deep transitive dependency trees where a single compromised or vulnerable upstream package can impact hundreds of downstream dependents. SentinelGraph addresses this by strictly separating:
1. **Dependency Graph Construction:** Explicit `graph_nodes` and directed `graph_edges` (`source_package -> dependency_name`, runtime edges with self-loops removed).
2. **Evidence-Based Detection:**
   - **Vulnerability Matching (OSV):** Confirmed advisory matches (`MATCHED_VULNERABILITY`) vs. `NO_KNOWN_MATCH` (open-world semantics: absence of an OSV record is never treated as proof of safety or automatically marked suspicious).
   - **Suspicious-Package Detection:** Deterministic, read-only 4-category heuristic triage (`SuspiciousPackageDetector`: name similarity, lifecycle/install-script indicators, deprecation, unbounded dependency specs) producing `HEURISTIC_REVIEW_INDICATOR` or `NO_HEURISTIC_FLAGS`.
3. **Separate Risk Branches:**
   - **Structural Risk Analysis:** Distributed In-Degree centrality and iterative PageRank ($\alpha = 0.85$, `tol = 1e-6`).
   - **Blast-Radius Analysis:** Bounded 3-hop reverse-dependency BFS seeded **strictly from `flagged_packages`**.
   - Both branches feed **Final Risk Scoring & Prioritization** (`final_risk_prioritization`).
4. **Separate Supervised ML Branch:** Six approved classifiers (`CatBoost`, `Extra Trees`, `HistGradientBoosting`, `Gradient Boosting`, `CatBoost + Extra Trees (Hybrid)`, `HistGradientBoosting + AdaBoost (Hybrid)`) trained on the leakage-free `E4_CLEAN` feature set, completely decoupled from final risk ranking.

---

## 2. Final Architecture & Pipeline Stages

```mermaid
flowchart TD
    subgraph DS["1. Data Sources (dataset_bundle/processed/)"]
        D1["Package Metadata (packages.csv)"]
        D2["Dependency Relationships (dependencies.csv)"]
        D3["OSV Vulnerability Data (vulnerability_assessments.csv)"]
        D4["M1-M8 Reference Scores (package_prioritization_scores.csv)"]
    end

    subgraph ST["2. Storage Layer (src/storage/storage_backend.py)"]
        HDFS["Hadoop HDFS (Docker Compose: hdfs://127.0.0.1:9000)"]
        LOCAL["Local Filesystem Fallback (LocalStorageBackend)"]
        HDFS -. "automatic fallback when unreachable" .-> LOCAL
    end

    DS --> ST

    subgraph SP["3. Apache Spark Processing (local[4] / Spark 3.5.9)"]
        S0["00: Storage Layer Verification (Parquet Round-Trip)"]
        S1["01-02: Data Loading & Cleaning (packages_clean)"]
        S2["03: Dependency Graph Construction (graph_nodes & graph_edges)"]
        S3["04: Vulnerability Matching & Suspicious-Package Detection -> flagged_packages"]
        S4A["06: Structural Risk Analysis (In-Degree & PageRank)"]
        S4B["05: Blast-Radius Analysis (3-hop reverse BFS from flagged_packages)"]
        S5["06-07: Risk Scoring & Final Risk Prioritization"]
        S0 --> S1 --> S2 --> S3
        S3 --> S4A
        S3 --> S4B
        S4A --> S5
        S4B --> S5
    end

    ST --> S0

    subgraph ML["4. Supervised ML Branch (Separate from Risk Ranking)"]
        M0["08-09: E4_CLEAN Feature Prep (29 leakage-free features, 700/150/150 split)"]
        M1["CatBoost"]
        M2["Extra Trees"]
        M3["HistGradientBoosting"]
        M4["Gradient Boosting"]
        M5["CatBoost + Extra Trees (Soft-Voting Hybrid)"]
        M6["HistGradientBoosting + AdaBoost (Soft-Voting Hybrid)"]
        ME["09: Spark SQL Confusion-Matrix & Metric Aggregation"]
        M0 --> M1 & M2 & M3 & M4 & M5 & M6 --> ME
    end

    S2 -. "structural features (no risk-ranking leakage)" .-> M0

    subgraph MON["5. Spark Monitoring & Reporting"]
        UI["Live Spark Web UI (http://127.0.0.1:4040)"]
        EL["Spark Event Logs (logs/spark-events/)"]
        HS["Spark History Server (http://127.0.0.1:18080)"]
        OUT_HDFS["HDFS Parquet Outputs (/sentinelgraph/output/*.parquet)"]
        OUT_LOC["Local Reports (artifacts/spark_ui_demo/)"]
        EL --> HS
    end

    SP --> UI & EL & OUT_HDFS & OUT_LOC
    ML --> UI & EL & OUT_LOC
```

---

## 3. Data Sources & Processing

- **Canonical Dataset (`dataset_bundle/processed/`):**
  - `packages.csv`: `1,000` canonical npm packages.
  - `dependencies.csv`: `14,733` declared dependency edges.
  - `vulnerability_assessments.csv`: OSV advisory matching records (`6` `MATCHED_VULNERABILITY`, `994` `NO_KNOWN_MATCH`).
  - `package_prioritization_scores.csv`: Deterministic `M1`–`M8` baseline scores (`src/scoring/risk_prioritizer.py`).
- **Induced Runtime Graph:** Filtering to `dependency_type = 'dependencies'` across canonical nodes and pruning self-loops yields **`1,000` nodes** and **`2,223` directed runtime edges** (`553` unique source nodes, `582` unique target nodes).

---

## 4. Hadoop HDFS & Apache Spark Implementation

- **Single-Node Docker HDFS (`docker-compose.hdfs.yml`, `docker/hdfs/`):**
  - `sentinelgraph-hdfs-namenode` (`apache/hadoop:3.3.6`, ports `9000`, `9870`, persistent volume `hdfs_namenode_data`).
  - `sentinelgraph-hdfs-datanode` (`apache/hadoop:3.3.6`, ports `9864`, `9866`, `9867`, persistent volume `hdfs_datanode_data`, `dfs.replication=1`).
- **Storage Abstraction (`src/storage/storage_backend.py`):**
  - `HDFSStorageBackend` (`hdfs://127.0.0.1:9000/sentinelgraph`) configures `dfs.client.use.datanode.hostname=true`, creates HDFS directories (`mkdirs`), stages input CSVs into `/sentinelgraph/input/`, and writes/verifies Parquet outputs under `/sentinelgraph/output/`.
  - `LocalStorageBackend` is preserved as the default and automatic fallback when HDFS is not configured or unreachable.
- **Verified HDFS Parquet Outputs (`hdfs://127.0.0.1:9000/sentinelgraph/output/`):**
  - `graph_nodes.parquet` (`1,000` rows, `10` columns)
  - `graph_edges.parquet` (`2,223` rows, `4` columns)
  - `flagged_packages.parquet` (`209` rows, `9` columns)
  - `blast_radius_from_flagged.parquet` (`209` rows, `4` columns)
  - `final_risk_prioritization.parquet` (`1,000` rows, `14` columns)

---

## 5. Graph Analytics, Detection & Risk Prioritization

Implemented in `src/pyspark_pipeline/architecture_stages.py` and `src/pyspark_pipeline/graph_analytics.py`:
- **PageRank (`compute_pagerank`):** Iterative Spark DataFrame power iteration with `localCheckpoint`, $\alpha = 0.85$, `tol = 1e-6`, `dangling_node_count = 447`, converging in `6` iterations (`final_l1_error = 0.00030012`).
- **Vulnerability & Suspicious-Package Detection:**
  - `6` OSV `MATCHED_VULNERABILITY` + `207` `HEURISTIC_REVIEW_INDICATOR` = **`209` `flagged_packages`** (`203` heuristic-only, `4` both, `2` OSV-only).
- **Flagged-Seed Blast Radius:** 3-hop reverse BFS from the `209` flagged seeds identifies **`145` downstream impacted nodes** (max 3-hop blast radius: `23`).
- **Integrated Risk Prioritization:** Combines OSV match (`0.40`), heuristic indicator score (`0.25`), structural risk score (`0.20`), and capped 3-hop seed blast radius (`0.15`), ranking `hoek` #1 (`integrated_risk_score: 63.1359`, `m7_reference_score_100: 85.7374`).

---

## 6. Six-Model ML Evaluation Methodology & Verified Results

Implemented in `src/ml/spark_demo_six_model.py`, `src/ml/exposure_experiments.py`, and `src/ml/feature_extractor.py`:
- **Target:** `downstream_dependents_count_runtime >= 8` (strictly separate from risk ranking).
- **Feature Set (`E4_CLEAN`):** `29` leakage-free features (`21` `E2` metadata + `8` `E3_CLEAN` graph features; excludes `downstream_dependents_count_runtime`, `downstream_max_depth_runtime`, `in_degree_runtime`, `degree_centrality_runtime`, `in_to_out_degree_ratio_runtime`, and `m7_*` scores).
- **Protocol:** Stratified `700` train / `150` validation / `150` test split (`random_state=42`); `MaxAbsScaler` fit on train only; threshold $\tau^*$ tuned on validation only; test set evaluated once.
- **Execution Boundary:** Model `.fit()` and `.predict_proba()` execute on the Python driver (`scikit-learn` / `CatBoost`); Spark SQL verifies split counts and aggregates the `900`-row (`6 models x 150 test packages`) confusion-matrix table. Both hybrids use `VotingClassifier(..., voting="soft")`, averaging their constituent estimators' predicted probabilities.

| Model | View | Threshold | Accuracy | Precision | Recall | F1 | ROC-AUC | PR-AUC | Inference (s) |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **CatBoost** | View A (`0.50`) | `0.50` | `0.9267` | `0.8462` | `0.7586` | `0.8000` | `0.9715` | `0.9048` | `0.001877` |
| **CatBoost** | View B ($\tau^*$) | `0.64` | `0.9200` | `0.9048` | `0.6552` | `0.7600` | `0.9715` | `0.9048` | `0.001877` |
| **Extra Trees** | View A (`0.50`) | `0.50` | `0.8733` | `0.9167` | `0.3793` | `0.5366` | `0.9709` | `0.8933` | `0.019367` |
| **Extra Trees** | View B ($\tau^*$) | `0.34` | `0.9267` | `0.8750` | `0.7241` | `0.7925` | `0.9709` | `0.8933` | `0.019367` |
| **HistGradientBoosting** | View A (`0.50`) | `0.50` | `0.9200` | `0.8148` | `0.7586` | `0.7857` | `0.9664` | `0.8838` | `0.005468` |
| **HistGradientBoosting** | View B ($\tau^*$) | `0.51` | `0.9133` | `0.8077` | `0.7241` | `0.7636` | `0.9664` | `0.8838` | `0.005468` |
| **Gradient Boosting** | View A (`0.50`) | `0.50` | `0.9333` | `0.8519` | `0.7931` | `0.8214` | `0.9681` | `0.8995` | `0.001026` |
| **Gradient Boosting** | View B ($\tau^*$) | `0.41` | `0.9133` | `0.7667` | `0.7931` | `0.7797` | `0.9681` | `0.8995` | `0.001026` |
| **CatBoost + Extra Trees (Hybrid)** | View A (`0.50`) | `0.50` | `0.9200` | `0.9048` | `0.6552` | `0.7600` | `0.9738` | `0.9071` | `0.012416` |
| **CatBoost + Extra Trees (Hybrid)** | View B ($\tau^*$) | `0.48` | `0.9133` | `0.8636` | `0.6552` | `0.7451` | `0.9738` | `0.9071` | `0.012416` |
| **HistGradientBoosting + AdaBoost (Hybrid)** | View A (`0.50`) | `0.50` | `0.9067` | `0.7586` | `0.7586` | `0.7586` | `0.9655` | `0.8802` | `0.016978` |
| **HistGradientBoosting + AdaBoost (Hybrid)** | View B ($\tau^*$) | `0.53` | `0.9067` | `0.7778` | `0.7241` | `0.7500` | `0.9655` | `0.8802` | `0.016978` |

---

## 7. Setup & Reproducible Execution

### Prerequisites
- Windows 10/11, Python `3.11.9` (`E:\SentinelGraph\.venv`), OpenJDK `17`, Apache Spark `3.5.9` (`C:\Spark\spark-3.5.9-bin-hadoop3`), Docker Desktop (for single-node HDFS).

### 1) Start Single-Node Hadoop HDFS (Optional — Local Fallback Works Without Docker)
```powershell
Set-Location E:\SentinelGraph
docker compose -f docker-compose.hdfs.yml up -d --wait
docker exec sentinelgraph-hdfs-namenode hdfs dfsadmin -safemode wait
```

### 2) Run the Integrated Spark + HDFS Pipeline & Live Spark Web UI
```powershell
Set-Location E:\SentinelGraph
$env:PYTHONPATH = "E:\SentinelGraph"
$env:SENTINELGRAPH_STORAGE_BACKEND = "hdfs"
$env:SENTINELGRAPH_HDFS_URI = "hdfs://127.0.0.1:9000"
$env:SENTINELGRAPH_HDFS_BASE_PATH = "/sentinelgraph"
E:\SentinelGraph\.venv\Scripts\python.exe E:\SentinelGraph\scripts\run_spark_ui_demo.py --hold-seconds 600
```
*(Omit the `SENTINELGRAPH_*` variables to run with `LocalStorageBackend`.)*

### 3) Run the Project Test Suite
```powershell
Set-Location E:\SentinelGraph
$env:PYTHONPATH = "E:\SentinelGraph"
E:\SentinelGraph\.venv\Scripts\python.exe -m pytest tests/ --ignore=tests/live_test_npm_ingestion.py -v
```
Verified result with live HDFS active: **`279 passed, 0 failed, 0 skipped`**.

### 4) Shutdown HDFS Containers
```powershell
Set-Location E:\SentinelGraph
docker compose -f docker-compose.hdfs.yml down
```

---

## 8. Spark Web UI & History Server Demonstration

- **Live Spark Web UI:** `http://127.0.0.1:4040` (shows Job Groups `00`–`10`, Stages & DAGs, SQL/Catalyst plans, Storage tab cached DataFrames, Executors, and Environment).
- **Windows Event Logging:** Enabled cleanly without downloading untrusted `winutils.exe` binaries via `src/pyspark_pipeline/win_local_fs/WindowsNoWinutilsLocalFileSystem.java` (`win-local-fs.jar`), writing event logs to `logs/spark-events/` (latest verified run: `local-1795858484400`).
- **Spark History Server (`http://127.0.0.1:18080`):**
  ```powershell
  Set-Location E:\SentinelGraph
  .\scripts\start_spark_history_server.ps1
  ```
- Detailed walkthrough: [docs/SPARK_WEB_UI_DEMO_GUIDE.md](docs/SPARK_WEB_UI_DEMO_GUIDE.md).

---

## 9. Repository Layout & Key Artifacts

- `config/config.yaml`: Master configuration.
- `docker-compose.hdfs.yml`, `docker/hdfs/`: Single-node Hadoop HDFS (`3.3.6`) setup.
- `src/storage/storage_backend.py`: `LocalStorageBackend` & `HDFSStorageBackend`.
- `src/pyspark_pipeline/`: `architecture_stages.py`, `graph_analytics.py`, `session.py`, `win_local_fs/`.
- `src/security/suspicious_package_detector.py` & `src/vulnerabilities/vulnerability_matcher.py`: Detection stages.
- `src/scoring/risk_prioritizer.py`: `M1`–`M8` prioritization scoring.
- `src/ml/`: `spark_demo_six_model.py`, `exposure_experiments.py`, `feature_extractor.py`.
- `scripts/`: `run_spark_ui_demo.py`, `start_spark_history_server.ps1`, `run_hdfs_spark_workflow.py`, `benchmark_scalability_phase5.py`.
- `artifacts/spark_ui_demo/`: Final integrated run exports (`spark_ui_demo_summary.json`, `risk_analysis_results.json`, `six_model_comparison.csv`, `confusion_matrices.json`, `roc_pr_curves.json`, etc.).
- Historical preserved artifacts: `artifacts/ml_models/`, `artifacts/ml_experiments/`, `validation/spark_worksheet/`.

---

## 10. Limitations & Future Work

- **Single-Node HDFS & Spark:** HDFS runs as a single-node Docker Compose setup (`dfs.replication=1`) and Spark runs in `local[4]` mode rather than a multi-node YARN/Kubernetes cluster.
- **ML Execution Boundary:** Model fitting and `.predict_proba()` for the six classifiers execute in Python on the Spark driver (`scikit-learn` / `CatBoost`), while Spark SQL handles split verification and prediction metric aggregation.
- **Corpus Scope & Open-World Assumption:** Analysis covers the canonical `1,000`-package npm snapshot; `NO_KNOWN_MATCH` indicates no documented OSV advisory in the queried snapshot rather than guaranteed absence of vulnerabilities.
- **Future Work:** Multi-node Spark + HDFS deployment on a distributed cluster, incremental streaming ingestion for new npm/OSV updates, and Spark-native distributed inference for larger package corpora.
