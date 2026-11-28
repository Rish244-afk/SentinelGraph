# SentinelGraph — Apache Spark Web UI, Architecture & History Server Guide

## 1. Live Apache Spark Web UI (`http://127.0.0.1:4040`)

Run the Spark Web UI demonstration script, which executes the finalized SentinelGraph architecture in `local[4]` mode and keeps the SparkContext alive for interactive inspection:

```powershell
Set-Location E:\SentinelGraph
$env:PYTHONPATH = "E:\SentinelGraph"
E:\SentinelGraph\.venv\Scripts\python.exe E:\SentinelGraph\scripts\run_spark_ui_demo.py --hold-seconds 600
```

Open **`http://127.0.0.1:4040`** in your browser while the script is running:

| Job Group | Finalized Architecture Stage |
| :--- | :--- |
| `00-Storage-Layer-Verification` | Storage Layer (`HDFSStorageBackend` when configured & reachable; `LocalStorageBackend` Parquet round-trip fallback on local runs) |
| `01-Dependency-Dataset-Loading` | Load canonical `packages.csv`, `dependencies.csv`, `vulnerability_assessments.csv`, `package_prioritization_scores.csv` |
| `02-Package-Data-Cleaning` | Clean package metadata and cache `packages_clean` (`MEMORY_AND_DISK`) |
| `03-Dependency-Graph-Construction` | Explicit `graph_nodes` (1,000 nodes) and `graph_edges` (2,223 directed runtime edges, self-loops removed) |
| `04-Vulnerability-and-Suspicious-Detection` | Distinct OSV vulnerability matching (`vulnerability_matches`) and heuristic suspicious-package triage (`suspicious_package_flags`) -> `flagged_packages` (209 flagged; `NO_KNOWN_MATCH` is never auto-flagged) |
| `05-Blast-Radius-Analysis` | 3-hop reverse-dependency blast radius seeded **strictly from `flagged_packages`** (209 seeds -> 145 impacted downstream nodes) |
| `06-Structural-Risk-and-Prioritization` | Separate **Structural Risk** branch (In-Degree + PageRank) combined with **Blast-Radius** branch -> `final_risk_prioritization` |
| `07-Risk-Prioritization-SQL` | Spark SQL Top-20 integrated priority and OSV/heuristic breakdown queries (Catalyst plans in **SQL** tab) |
| `08-ML-Feature-Preparation` | Spark `VectorAssembler` + `MaxAbsScaler` manifest feature preparation |
| `09-Six-Model-Training-Inference` | Separate **Supervised ML Branch** (`E4_CLEAN`, 29 leakage-free features, 700/150/150 split): 6 models trained/timed on Python driver + Spark SQL confusion-matrix aggregation |
| `10-Results-Export` | Export all reports to `artifacts/spark_ui_demo/` |

---

## 2. Apache Spark History Server (`http://127.0.0.1:18080`)

`scripts/start_spark_history_server.ps1` launches Spark's History Server against `E:\SentinelGraph\logs\spark-events`:

```powershell
Set-Location E:\SentinelGraph
.\scripts\start_spark_history_server.ps1
```

Open **`http://127.0.0.1:18080`** (or query `http://127.0.0.1:18080/api/v1/applications`) to inspect completed `SentinelGraph-BDA-Spark-Analytics` runs.

**Windows Event-Logging Resolution (No Untrusted `winutils.exe`):**
On Windows without `%HADOOP_HOME%\bin\winutils.exe`, SentinelGraph uses a locally compiled pure-Java `RawLocalFileSystem` subclass (`src/pyspark_pipeline/win_local_fs/WindowsNoWinutilsLocalFileSystem.java` -> `win-local-fs.jar`) via `spark.hadoop.fs.file.impl=org.sentinelgraph.hadoop.WindowsNoWinutilsLocalFileSystem`.

---

## 3. Storage Layer (Single-Node Docker HDFS & Local Fallback)

SentinelGraph's `src/storage/storage_backend.py` implements `StorageConfig`, `LocalStorageBackend`, and `HDFSStorageBackend`.

### Start Single-Node Hadoop HDFS (Docker Compose)
```powershell
Set-Location E:\SentinelGraph
docker compose -f docker-compose.hdfs.yml up -d --wait
docker compose -f docker-compose.hdfs.yml ps
```
- **NameNode Web UI:** `http://127.0.0.1:9870`
- **HDFS URI:** `hdfs://127.0.0.1:9000` (with DataNode ports `9864`, `9866`, `9867` and persistent volumes `hdfs_namenode_data`, `hdfs_datanode_data`)

### Run Spark Pipeline Against Live HDFS
```powershell
Set-Location E:\SentinelGraph
$env:PYTHONPATH = "E:\SentinelGraph"
$env:SENTINELGRAPH_STORAGE_BACKEND = "hdfs"
$env:SENTINELGRAPH_HDFS_URI = "hdfs://127.0.0.1:9000"
$env:SENTINELGRAPH_HDFS_BASE_PATH = "/sentinelgraph"
E:\SentinelGraph\.venv\Scripts\python.exe E:\SentinelGraph\scripts\run_spark_ui_demo.py --hold-seconds 0
```
When `SENTINELGRAPH_STORAGE_BACKEND=hdfs` and HDFS is reachable, `run_spark_ui_demo.py` stages and reads input CSVs from `hdfs://127.0.0.1:9000/sentinelgraph/input/` and writes/verifies Parquet outputs under `hdfs://127.0.0.1:9000/sentinelgraph/output/`.

### Inspect HDFS Contents & Shutdown
```powershell
docker exec sentinelgraph-hdfs-namenode hdfs dfs -ls -R /sentinelgraph
docker compose -f docker-compose.hdfs.yml down
```
(Add `-v` to `down` only if you want to wipe the persistent NameNode/DataNode volumes.)

When `SENTINELGRAPH_STORAGE_BACKEND` is unset/`local` or HDFS is unreachable, `verify_storage_layer()` automatically falls back to `LocalStorageBackend` (`active_backend: "local"`, `hdfs_live_verified: false`).

---

## 4. Separate Supervised ML Branch (`Job 09`)

- **Target:** `downstream_dependents_count_runtime >= 8` (separate from final risk ranking).
- **Features:** `E4_CLEAN` (29 features = 21 `E2` metadata + 8 `E3_CLEAN` graph features; excludes `downstream_dependents_count_runtime`, `downstream_max_depth_runtime`, `in_degree_runtime`, `degree_centrality_runtime`, `in_to_out_degree_ratio_runtime`, and `m7_*` scores).
- **Six Models:** `CatBoost`, `Extra Trees`, `HistGradientBoosting`, `Gradient Boosting`, `CatBoost + Extra Trees (Hybrid)` (soft-voting probability average), and `HistGradientBoosting + AdaBoost (Hybrid)` (soft-voting probability average).
- **Exported Demo Artifacts (`artifacts/spark_ui_demo/`, non-destructive):**
  - `flagged_packages.csv`, `blast_radius_from_flagged.csv`, `final_risk_prioritization.csv`, `risk_analysis_results.json`
  - `six_model_comparison.csv`, `six_model_comparison.json`, `confusion_matrices.json`, `roc_pr_curves.json`, `six_model_test_predictions.csv`
  - `spark_ui_demo_summary.json`

Historical artifacts in `artifacts/ml_models/`, `artifacts/ml_experiments/`, and `validation/spark_worksheet/` remain untouched.

---

## 5. Final Verified Execution Results & Limitations

- **Latest Verified Integrated Run:** `app_id=local-1795858484400` (`SentinelGraph-BDA-Spark-Analytics`, Spark `3.5.9`, `local[4]`, duration `239,036 ms`).
- **Graph & Risk Pipeline:** `1,000` nodes, `2,223` directed runtime edges; `6` OSV `MATCHED_VULNERABILITY` + `207` heuristic `HEURISTIC_REVIEW_INDICATOR` = `209` flagged packages; `209` blast-radius seeds $\rightarrow$ `145` impacted downstream nodes (max 3-hop reach `23`); PageRank converged in `6` iterations; top integrated priority package: `hoek` (`63.1359`).
- **HDFS Outputs (`hdfs://127.0.0.1:9000/sentinelgraph/output/`):** `graph_nodes.parquet` (`1,000`), `graph_edges.parquet` (`2,223`), `flagged_packages.parquet` (`209`), `blast_radius_from_flagged.parquet` (`209`), and `final_risk_prioritization.parquet` (`1,000`), all with `_SUCCESS` markers and read-back verification.
- **History Server:** Event log `logs/spark-events/local-1795858484400` (`214,133,049` bytes) verified via `http://127.0.0.1:18080/api/v1/applications` (`completed: true`).
- **Test Suite:** `pytest tests/ --ignore=tests/live_test_npm_ingestion.py -v` $\rightarrow$ **`279 passed, 0 failed, 0 skipped`**.
- **Genuine Limitations:** Single-node Docker HDFS (`dfs.replication=1`, not a multi-node cluster); `scikit-learn` / `CatBoost` model fitting and `.predict_proba()` execute on the Python driver while Spark SQL handles feature split verification and 900-row prediction aggregation; `tests/live_test_npm_ingestion.py` was excluded from the offline suite run because it queries live external npm endpoints.
