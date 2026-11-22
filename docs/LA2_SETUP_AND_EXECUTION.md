# SentinelGraph: LA2 Setup and Execution Guide

**Laboratory Assignment 2 (LA2) — Big Data Analytics **  
**Official Project Title:** SentinelGraph: Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization  
**Target Execution Environment:** Google Colab / Apache Spark 3.5.9  
**Source Repository:** `E:\SentinelGraph` (Master Source of Truth)

---

## 1. Architectural Roles

SentinelGraph strictly decouples the software engineering environment from the Big Data execution runtime:

1. **Antigravity (Local Environment):**
   - Serves as the central repository, version control manager, and software engineering workbench.
   - Houses the pure-Python historical baseline (`src/graph/`, `src/scoring/`, `src/counterfactual/`, `src/optimization/`) and comprehensive unit test regression suites (170 tests).
   - Authoring environment for modular PySpark pipelines (`src/pyspark_pipeline/`).
2. **Google Colab (Execution & Evaluation Environment):**
   - Cloud-hosted Jupyter runtime used for running distributed PySpark workflows, training ML models, executing timing benchmarks, and rendering final visualizations.
   - Operates in standalone local mode (`local[*]`) using ephemeral cloud hardware (typically 2 vCPUs, 12 GB RAM).

---

## 2. Environment Compatibility Matrix

| Component | Target Version | Google Colab Status | Local Workstation Status |
| :--- | :---: | :---: | :---: |
| **Python** | 3.10.x – 3.11.x | Python 3.10 / 3.11 default | Python 3.11.9 (`.venv`) |
| **Java Runtime (JDK)** | OpenJDK 11 or 17 LTS | OpenJDK 11/17 pre-installed | OpenJDK 17.0.17 LTS (`JAVA_HOME`) |
| **Apache Spark / PySpark** | 3.5.9 | Installed via `pip install pyspark==3.5.9` | Spark 3.5.9 (`SPARK_HOME`) |
| **Operating System** | Linux (Ubuntu 22.04 LTS) | Native cloud container | Windows 11 Enterprise |

---

## 3. Google Colab Setup and Step-by-Step Execution

### Step 1: Open the Notebook in Google Colab
1. Navigate to [Google Colab](https://colab.research.google.com).
2. Select **Upload** and upload [`notebooks/SentinelGraph_LA2.ipynb`](file:///E:/SentinelGraph/notebooks/SentinelGraph_LA2.ipynb).
3. Ensure the runtime type is set to **Python 3** (CPU is sufficient; GPU is not required for PySpark).

### Step 2: Upload or Mount the Canonical Datasets
Choose one of the following methods to provide the data to the Colab runtime:

#### Method A: Direct File Upload (Fastest for Phase 01)
1. Open the left sidebar in Colab and click on the **Files** icon (`📁`).
2. Create the directory path: `dataset_bundle/processed`
   ```bash
   mkdir -p /content/dataset_bundle/processed
   ```
3. Upload the five processed CSV files from `E:\SentinelGraph\dataset_bundle\processed\`:
   - `packages.csv` (113.5 KB)
   - `dependencies.csv` (828.4 KB)
   - `vulnerability_assessments.csv` (222.1 KB)
   - `package_graph_metrics.csv` (262.0 KB)
   - `package_prioritization_scores.csv` (462.4 KB)

#### Method B: Google Drive Mount (Recommended for Persistence)
1. Upload the `dataset_bundle` folder to your Google Drive under a folder named `SentinelGraph`.
2. In Colab, run:
   ```python
   from google.colab import drive
   drive.mount('/content/drive')
   DATA_DIR = Path('/content/drive/MyDrive/SentinelGraph/dataset_bundle/processed')
   ```

### Step 3: Run Cells Sequentially
Execute the notebook cells from top to bottom (`Shift + Enter` or `Runtime -> Run all`):
- **Cell 1–3:** Verifies Python, Java, and environment architecture.
- **Cell 4–5:** Installs `pyspark==3.5.9` and initializes the SparkSession (`local[*]`, UTC timezone).
- **Cell 6:** Resolves `DATA_DIR` automatically.
- **Cell 7–8:** Declares explicit `StructType` schemas and loads all five CSVs into typed DataFrames.
- **Cell 9:** Executes deterministic validation (row counts, column existence, primary key uniqueness, null counts).
- **Cell 10–13:** Computes exploratory data quality distributions (vulnerability query status breakdown, positive case studies, dependency types).
- **Cell 14–15:** Displays initial dataset inventories and presents the Phase 01 certification summary.

---

## 4. Expected Baseline Values & Validation Criteria

When executing Cell 9, the validation report must output `PASSED` across all datasets matching these exact verified baseline figures:

| Dataset Name | Expected Row Count | Expected Columns | Primary Key Columns | Duplicate Key Count | Expected Null Observations |
| :--- | :---: | :---: | :--- | :---: | :--- |
| `packages.csv` | **1,000** | 12 | `package_name` | **0** | `description`, `repository_url`, `published_at` may contain nulls; `package_name` & `latest_version` must have 0 nulls. |
| `dependencies.csv` | **14,733** | 5 | `source_package`, `dependency_name`, `dependency_type` | **0** | `declared_version_range` contains 3 nulls (bare dependency declarations). |
| `vulnerability_assessments.csv` | **1,002** | 10 | `package_name` | **0** | 994 `NO_KNOWN_MATCH`, 6 `MATCHED_VULNERABILITY`, 2 `QUERY_FAILED`. |
| `package_graph_metrics.csv` | **1,000** | 28 | `package_name` | **0** | Zero nulls across all 28 structural metric fields. |
| `package_prioritization_scores.csv` | **1,000** | 26 | `package_name` | **0** | Zero nulls across all 26 scoring fields. |

---

## 5. Troubleshooting and Common Errors

### Error: `FileNotFoundError: Required dataset 'packages' not found`
- **Cause:** The notebook cannot locate `packages.csv` in `CANDIDATE_PATHS`.
- **Remedy:** Ensure the files are uploaded to `/content/dataset_bundle/processed/` or update `DATA_DIR` in Section 4 to match your exact upload path.

### Error: `java.io.IOException: Cannot run program "python3"` (Windows Local Only)
- **Cause:** On Windows, Spark defaults to looking for `python3` instead of `python.exe`.
- **Remedy:** SentinelGraph's `src/pyspark_pipeline/session.py` explicitly sets `spark.pyspark.python` and `spark.pyspark.driver.python` to `sys.executable`. In standalone scripts, ensure `PYTHONPATH` points to your virtual environment's Python binary.

### Error: `OutOfMemoryError: Java heap space`
- **Cause:** Insufficient RAM allocated to the Spark driver.
- **Remedy:** The default SparkSession is configured with `spark.driver.memory=2g`. For Google Colab, this fits comfortably within the standard 12 GB RAM quota. Avoid increasing driver memory beyond 4 GB in Colab.

---

## 6. Academic Integrity & Scientific Boundaries

1. **No Simulated Data:** All DataFrames are populated strictly from real npm registry packuments and authentic OSV database snapshots. No mock or synthetic data is mixed into canonical results.
2. **Open-World Assumption:** Status `NO_KNOWN_MATCH` does not mean safe. The notebook explicitly displays the Open-World disclaimer alongside scoring columns.
3. **Reproducibility Guarantee:** Ingestion uses explicit PySpark `StructType` schemas with `mode=FAILFAST` to prevent silent column dropping or type distortion.
4. **Zero Phase 01 Overreach:** Model algorithms (M1–M9) and scalability benchmarks are not pre-executed or fabricated. Phase 01 delivers the certified data foundation only.
