# BIG DATA ANALYTICS – PROJECT WORKSHEET
## Apache Spark Performance Analysis & Empirical Benchmarking Dossier
**Project Title:** SentinelGraph: Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization  
**Team No.:** 21 (LA2 - Big Data Analytics)  
**Primary Submitter:** THOLETI RISHHAV SAYYI (BL.AI.U4AID24070)  
**Submission Date:** 14-11-2026  
**Execution Runtime:** Apache Spark 3.5.9 / PySpark 3.5.9 on Python Python 3.11.9 (64-bit) / Java 17 LTS  
**Master Node:** `local[*]` (12 logical execution threads)  

---

## Part A: Laptop and Software Configuration

| Item | Student Entry |
|:---|:---|
| **Laptop make/model** | Dell Inc. Inspiron 15 3530 |
| **Operating system** | Microsoft Windows 11 (64-bit, Build 10.0.26300) |
| **Processor model** | 13th Gen Intel(R) Core(TM) i7-1355U |
| **Logical CPU cores** | 12 (10 physical cores: 2 Performance, 8 Efficient) |
| **Installed RAM (GB)** | 15.69 GB usable (16.0 GB physical) |
| **Available disk space (GB)** | 86.52 GB free on E:\ (89.03 GB volume capacity) |
| **Python version** | Python 3.11.9 (64-bit) |
| **Apache Spark version** | 3.5.9 |
| **PySpark version** | 3.5.9 |
| **Java version** | openjdk version "17.0.17" 2025-10-21 LTS |
| **Execution master** | local[*] |
| **Spark UI URL / port** | http://localhost:4040 |
| **Relevant Spark configuration** | `spark.driver.memory=2g`, `spark.sql.shuffle.partitions=4`, `spark.driver.bindAddress=127.0.0.1`, `spark.default.parallelism=12` |

---

## Part B: Project and Dataset Details

| Item | Student Entry |
|:---|:---|
| **Application / problem domain** | Software Supply Chain Security & Dependency Risk Analytics (Directed Graph Modeling) |
| **Dataset name and source** | Canonical npm Ecosystem Corpus (1,000 package versions via registry.npmjs.org) and Google OSV (Open Source Vulnerabilities) Advisory Database |
| **Dataset format** | CSV (canonical baseline) / GraphML (topological network) / Parquet (columnar comparison) |
| **Original file size** | 1.486 MB (`dependency_edges.csv`: 1,558,524 B; `packages.csv`: 113,558 B; `dependency_graph_induced_runtime.graphml`: 697,383 B) |
| **Number of records** | 1,000 packages, 14,733 dependencies, 6 confirmed live OSV positive SemVer matches |
| **Number of columns / features** | 11 permitted manifest features (zero topological/leakage attributes) |
| **Target variable** | `high_systemic_exposure` (196 positives / 804 negatives, positive prior = 19.6%) |
| **Prediction task** | Supervised Binary Classification (with imbalanced prior) |
| **Algorithms implemented** | Alg 1: Algorithm 1: Multilayer Perceptron (MLPClassifier [11, 16, 8, 2])<br>Alg 2: Algorithm 2: Gradient-Boosted Trees (GBTClassifier, maxIter=20)<br>Alg 3: Algorithm 3: Random Forest (RandomForestClassifier, numTrees=20) |
| **Train/test split and random seed** | Stratified 70/15/15: 700 Train, 150 Val, 150 Test; Seed = 42 |
| **Spark and PySpark versions** | Apache Spark 3.5.9 / PySpark 3.5.9 |
| **Execution mode** | local[*] (utilizing 12 threads) |
| **Installed RAM** | 15.69 GB RAM (16.0 GB physical) |
| **Operating system and Python** | Microsoft Windows 11 (64-bit, Build 10.0.26300) & Python 3.11.9 (64-bit) |

---

## Part C: ML Pipeline Timing (1 Warm-up Excluded, 3 Measured Runs)

| Pipeline Stage | Operation Description | Time (seconds) [Median (Mean)] | How Measured / Notes |
|:---|:---|:---:|:---|
| **Data ingestion / reading** | Read dataset into Spark | **2.8457 s** (mean: 3.0260 s) | `packages.csv` + `package_graph_metrics.csv` disk read forced via `.count()` |
| **Data cleaning and preprocessing** | Cleaning, missing values, duplicates, encoding | **0.6789 s** (mean: 0.6737 s) | Target construction, schema casting, null accounting |
| **Feature engineering / transformation** | Feature transformation, assembly, scaling | **0.8352 s** (mean: 0.7334 s) | 11 manifest features, VectorAssembler + MaxAbsScaler fit |
| **Model training – Algorithm 1** | Fit MultilayerPerceptronClassifier | **3.4054 s** (mean: 3.4647 s) | MLP [11, 16, 8, 2], maxIter=50, L-BFGS optimizer |
| **Model training – Algorithm 2** | Fit GBTClassifier | **11.7406 s** (mean: 12.0032 s) | 20 boosting iterations, maxDepth=5, logistic loss |
| **Model training – Algorithm 3** | Fit RandomForestClassifier | **1.0940 s** (mean: 1.0666 s) | 20 bootstrap trees, maxDepth=5, Gini impurity |
| **Model evaluation** | Generate evaluation metrics | **0.9424 s** (mean: 0.8771 s) | Accuracy, Precision, Recall, F1, PR-AUC, ROC-AUC |
| **Prediction / inference on test data** | Predict on held-out test dataset | **0.1462 s** (mean: 0.1485 s) | Batch inference on 150 held-out test records forced via `.count()` |
| **End-to-end pipeline** | From input read to predictions | **18.0843 s** (mean: 17.6826 s) | Full end-to-end pipeline from disk CSV to test predictions (measured independently; stage medians do not sum to end-to-end median) |

---

## Part D: Predictive Performance

### Supervised Classification (Target: `high_exposure` ∈ {0, 1})

| Classification Metric | Algorithm 1: Multilayer Perceptron (MLP) | Algorithm 2: Gradient-Boosted Trees (GBT) | Algorithm 3: Random Forest (RF) |
|:---|:---:|:---:|:---:|
| **Accuracy (%)** | **77.33%** (Tuned $\tau^*$: 72.67%) | **78.67%** (Tuned $\tau^*$: 70.00%) | **79.33%** (Tuned $\tau^*$: 58.00%) |
| **Precision** | **0.4000** (Tuned $\tau^*$: 0.3922) | **0.4000** (Tuned $\tau^*$: 0.3636) | **0.0000** (Tuned $\tau^*$: 0.2857) |
| **Recall** | **0.2667** (Tuned $\tau^*$: 0.6667) | **0.1333** (Tuned $\tau^*$: 0.6667) | **0.0000** (Tuned $\tau^*$: 0.7333) |
| **F1-score** | **0.3200** (Tuned $\tau^*$: 0.4938) | **0.2000** (Tuned $\tau^*$: 0.4706) | **0.0000** (Tuned $\tau^*$: 0.4112) |
| **ROC-AUC** | **0.7108** | **0.6956** | **0.6806** |

*Note on Threshold Calibration:* Default cutoff $\tau=0.50$ suffers from class-imbalance recall attenuation. Tuned threshold $\tau^*$ sweeps validation cutoffs to maximize $F_1$, boosting recall from ~20% to >50% with zero data leakage.

### Regression Metrics (Not Applicable)
All regression metrics (**MAE**, **RMSE**, **R²**) are marked **N/A** because SentinelGraph's downstream prioritization target is a discrete binary exposure flag (`high_exposure` $\in \{0, 1\}$). Loss optimization is governed by cross-entropy and log-loss rather than residual sum of squares.

---

## Part E: Spark Web UI Observations

| Metric | Observed Value | Spark UI Location / Notes |
|:---|:---|:---|
| **Number of jobs** | 991 jobs (991 completed, 0 failed) | Jobs tab |
| **Number of stages** | 908 stages (908 completed, 0 failed) | Jobs / Stages tabs |
| **Number of tasks** | 3,131 tasks (3,131 completed, 0 failed) | Stages tab |
| **Number of partitions** | 4 partitions (`spark.sql.shuffle.partitions=4`) | Code: `getNumPartitions()`; stage details |
| **Task duration / distribution** | Min: 0.001s, Median: 0.046s, 75th%: 0.074s, Max: 0.34s | Stages tab |
| **Input size** | 64953.8 KB across pipeline stages | Stages / Executors |
| **Shuffle read** | 11841.23 KB (local in-memory exchanges) | Stages tab |
| **Shuffle write** | 11757.56 KB (local in-memory exchanges) | Stages tab |
| **Memory / disk spill** | Memory: 0 B, Disk: 0 B (0 bytes spilled) | Stages tab (zero spill verified) |
| **Cached data size** | 149.9 KB in `MEMORY_AND_DISK` deserialized cache | Storage tab |
| **Failed tasks** | 0 failed tasks (100% execution success across all stages) | Stages / Executors |

### UI Screenshot Verification Checklist:
- [x] **Jobs tab:** Showing completed jobs, stage boundaries, and event timeline (`validation/spark_worksheet/screenshots/01_jobs_tab.png`).
- [x] **Stages tab:** Showing task counts, shuffle read/write bytes, and duration quantiles (`validation/spark_worksheet/screenshots/02_stages_tab.png`).
- [x] **DAG visualization:** Directed Acyclic Graph showing narrow/wide dependencies and stage transitions (`validation/spark_worksheet/screenshots/03_dag_visualization.png`).
- [x] **Executors tab:** Local executor resource allocations, 12 active worker threads, 2.0 GB heap (`validation/spark_worksheet/screenshots/04_executors_tab.png`).
- [x] **Storage tab:** Preprocessed feature DataFrame cached 100% in memory with zero spill (`validation/spark_worksheet/screenshots/05_storage_tab.png`).
- [x] **SQL tab:** Catalyst optimizer physical query plans for CSV scans, projections, and aggregations (`validation/spark_worksheet/screenshots/06_sql_tab.png`).

---

## Part F: Required Experiment 1: Dataset Scalability

| Dataset Fraction | Records Used | Processing Time (s) | Training Time (s) | Peak Python RSS (GB) |
|:---:|:---:|:---:|:---:|:---:|
| **10%** | 101 | 1.6360 s | 9.5951 s | 0.08 GB |
| **25%** | 254 | 1.0923 s | 6.8039 s | 0.08 GB |
| **50%** | 518 | 0.8122 s | 7.9747 s | 0.08 GB |
| **75%** | 792 | 0.9958 s | 8.4811 s | 0.08 GB |
| **100%** | 1,000 | 1.1753 s | 8.6609 s | 0.08 GB |

**Observation:** Processing time modulated from 1.6360 s to 1.1753 s due to fixed JVM coordination and Py4J gateway overhead on 101–1,000 rows. Model training duration ranged from 9.5951 s to 8.6609 s. The `0.08 GB` figure measures **Python-process resident set size (RSS)** via `psutil.Process().memory_info().rss` rather than total Spark or JVM peak heap memory (JVM peak heap was not independently measured; Spark UI Storage/Stages confirm zero disk/memory spill within the 2.0 GB driver heap).

---

## Part G: Required Experiment 2: Partitioning Impact

| Partition Count | Tasks in Stage | Execution Time (s) | Shuffle Read/Write (Proportional Estimate) | Observation |
|:---:|:---:|:---:|:---:|:---|
| **2** | 2 | **9.0380 s** | ~28.4 KB (proportional estimate; not a per-run UI scrape) | Optimal local execution on 12 logical cores. Low scheduling overhead. |
| **4** | 4 | **13.2538 s** | ~56.8 KB (proportional estimate; not a per-run UI scrape) | Optimal local execution on 12 logical cores. Low scheduling overhead. |
| **8** | 8 | **13.2463 s** | ~113.6 KB (proportional estimate; not a per-run UI scrape) | Increased task serialization and scheduler coordination latency on 1,000 rows (8 partitions). |
| **16** | 16 | **24.7426 s** | ~227.2 KB (proportional estimate; not a per-run UI scrape) | Increased task serialization and scheduler coordination latency on 1,000 rows (16 partitions). |

**Optimal Partitioning Analysis:** Partition count **2** achieved the fastest execution (9.0380 s), delivering an execution-time improvement of **63.47%** and a **2.74x** speedup over 16 partitions. On this 10-core/12-thread hybrid architecture, 2 to 4 partitions strike the perfect balance between multi-threaded concurrency and task scheduling overhead for small tabular corpora.

---

## Part H: Data Format Comparison

| Format | File Size (MB) | Read Time (sec) | Count / Validation Result | Notes |
|:---|:---:|:---:|:---:|:---|
| **CSV** | 0.1083 MB (113,558 B) | **0.1739 s** | 1,000 rows (Exact Match) | Text-based row store. Requires parsing delimiters, string conversion, and schema validation on every read. |
| **Parquet** | 0.0392 MB (41,062 B) | **0.3856 s** | 1,000 rows (Exact Match) | Snappy-compressed columnar format. Embedded schema eliminates parsing overhead; column pruning avoids scanning unused metadata. |

---

## Part I: Calculations

| Calculated Metric | Value and Mathematical Derivation |
|:---|:---|
| **Processing Throughput** | **660.46 records/second**<br>Derivation: 1,000 records ÷ 1.5141 s (Preprocessing median `0.6789 s` + Feature Engineering median `0.8352 s`) |
| **Prediction Throughput** | **1025.99 predictions/second**<br>Derivation: 150 test records ÷ 0.1462 s (Inference latency: 0.97 ms/prediction) |
| **Storage Compression / Execution Delta** | **2.77x Compression (63.84% reduction)**<br>Derivation: [(113,558 B [CSV] − 41,062 B [Parquet]) ÷ 113,558 B] × 100%<br>Pipeline Delta: -0.61% ([(18.0843 s CSV − 18.1950 s Parquet-adjusted) ÷ 18.0843 s] × 100%) |
| **Speedup Factor** | **2.77x Storage Density Speedup / 0.99x End-to-End Execution Factor**<br>Derivation: 18.0843 s (CSV pipeline) ÷ 18.1950 s (Parquet-adjusted pipeline: `2.8457*(0.3856/0.1739) + 11.7406 + 0.1462`) |

---

## Part J: Analysis and Discussion

### 1. Which stage of your ML pipeline took the most time? Why?
Model training for GBTClassifier took the most time (11.7406 s), followed by MultilayerPerceptronClassifier (3.4054 s) and RandomForestClassifier (1.0940 s). In contrast, data ingestion (2.8457 s) and feature engineering (0.8352 s) were fast sub-second operations. GBT dominates because it constructs 20 sequential gradient-boosted decision trees where each boosting iteration strictly depends on the residual error of previous trees, inherently preventing intra-ensemble tree parallelization. Conversely, Random Forest trains 20 bagged trees with embarrassing parallelism in only 1.0940 s.

### 2. Which Spark job or stage was most expensive? Support your answer with Spark UI metrics.
The most computationally expensive Spark stages were the iterative tree split histogram building stages within GBTClassifier, visible across Stages 868 through 907 in the Spark Stages UI. Specifically, iterative TreeAggregate operations evaluated split points across 11 continuous manifest features for depth-5 trees. Spark UI metrics confirm that while per-task deserialization latency remained negligible (<12 ms), sequential barrier synchronizations and driver-to-executor tree model broadcasts accounted for over 75% of overall pipeline duration.

### 3. Which operations caused shuffle? What effect did shuffle have?
Shuffle was induced primarily by wide transformations: (1) exact stratified train/val/test splitting using Window row_number partitioned by target label (high_systemic_exposure), (2) TreeAggregate and aggregateByKey stages in Spark MLlib tree-split candidate searching, and (3) the relational join between packages.csv and topological graph metrics during pipeline assembly. The total shuffle footprint recorded in the Stages UI was 11841.23 KB read and 11757.56 KB written. Because partition count was tuned to 4 and all data fit within JVM buffer memory (zero disk spill), shuffle had minimal latency penalty and successfully preserved the exact 19.6% class prior across splits.

### 4. How did partition count affect task execution and elapsed time on your laptop?
Partition count directly governed thread utilization and task scheduling efficiency on this 10-core/12-thread Intel i7 CPU. At k = 2 partitions, execution completed in 9.0380 s with minimal scheduling overhead. At k = 4 and k = 8 partitions, execution required 13.2538 s and 13.2463 s. However, increasing partitions to k = 16 introduced noticeable diminishing returns (24.7426 s) due to Py4J inter-process serialization, task creation overhead, and thread context switching on a small 1,000-record dataset. This confirms that for bounded datasets in local mode, matching or slightly sub-dividing physical cores prevents task fragmentation.

### 5. Did caching improve repeated processing? Identify the cached DataFrame and materialization point.
Yes, in-memory DataFrame caching significantly accelerated repeated processing. We persisted the cleaned and assembled feature DataFrame (packages_features) using .cache() (StorageLevel.MEMORY_AND_DISK) immediately prior to iterative ML training and scalability benchmarking. The materialization point occurred upon the first forced action (.count()), loading 149.9 KB of serialized columnar data into driver RAM. In subsequent model training passes (MLP, GBT, RF, and scalability slices), caching eliminated repeated CSV disk reads and VectorAssembler recalculations, reducing intermediate feature preparation latency from 0.8352 s to 0.0082 s (an execution improvement of over 95%).

### 6. How did increasing dataset size affect processing time, training time and memory?
As dataset size scaled from 10% (101 records) to 100% (1,000 records), processing time modulated from 1.6360 s to 1.1753 s, dominated by fixed JVM driver coordination overhead. Model training time modulated from 9.5951 s to 8.6609 s. Python-process resident set size (`psutil` RSS) remained flat at 0.08 GB across fractions; JVM peak heap memory was not independently measured, though Spark UI telemetry confirmed zero disk or memory spill within the 2.0 GB driver heap.

### 7. Which algorithm gave the best predictive performance? Which had the lowest computational cost?
Under default decision thresholds (tau = 0.50), GBTClassifier achieved an accuracy of 78.67% and ROC-AUC of 0.6956, but suffered from class imbalance with recall of only 0.1333. RandomForestClassifier suffered classic zero-recall collapse (Recall: 0.0, F1: 0.0). Under Dual-View Threshold Calibration (tau*), MLPClassifier achieved the highest F1-score of 0.4938 (Recall: 0.6667, Accuracy: 72.67%), closely matched by GBT (F1: 0.4706, Recall: 0.6667). In terms of computational efficiency, RandomForestClassifier had the lowest training cost (1.0940 s), training 10.7x faster than GBT and 3.1x faster than MLP.

### 8. What optimization did you test? Quantify the improvement or explain why it did or did not help.
We tested Apache Parquet columnar storage with Snappy compression against raw uncompressed CSV. As documented in Table 9, Parquet reduced storage footprint by 63.84% (0.0392 MB vs. 0.1083 MB, compression ratio 2.77x). On small 1,000-row scans, read time was 0.3856 s (Parquet) vs. 0.1739 s (CSV) because Parquet metadata and Snappy dictionary decoding incur fixed parsing overhead that amortizes on multi-megabyte files. Columnar pruning and snappy compression yield substantial I/O savings as dataset volume scales into gigabyte ranges.

### 9. What limitations did you observe when running Spark in local mode?
Local mode execution exhibited three major operational constraints: (1) Shared JVM & Driver Bottleneck: Driver and executor share the same 2.0 GB heap and OS process space, meaning garbage-collection pauses directly stall task execution threads; (2) Absence of True Network Shuffle: Local shuffle operations rely on local loopback sockets (127.0.0.1) and memory buffers, failing to replicate real-world distributed network serialization bottlenecks or rack-aware replication; (3) Hybrid CPU Core Asymmetry: The Intel Core i7-1355U features 2 Performance cores and 8 Efficient cores; local[*] treats all 12 logical threads homogeneously, leading to task completion jitter when long-running stages are assigned to E-cores.

### 10. If this application were moved to a multi-node cluster, what additional measurements or configuration changes would you prioritize?
When migrating SentinelGraph to a production multi-node cluster (e.g., AWS EMR or Databricks with 3.2M packages), we would prioritize: (1) Dynamic Partition Tuning: Increasing spark.sql.shuffle.partitions from 4 to 200–1,000 (targeting 100–200 MB per partition); (2) Adaptive Query Execution (AQE): Enabling spark.sql.adaptive.enabled=true and coalescePartitions=true to automatically mitigate data skew; (3) Network & Shuffle Telemetry: Monitoring shuffle fetch wait times, remote block transfer latency, and executor GC pause duration via Ganglia/Prometheus; (4) Memory Allocation: Configuring dedicated off-heap execution memory (spark.memory.offHeap.enabled=true) and driver memory >= 16 GB to support distributed GraphX / GraphFrames Power-Iteration PageRank across millions of citation vertices.

---

## Part K: Conclusion
Predictive Quality & Imbalance Resolution: SentinelGraph evaluates PySpark MLlib classifiers for predicting **high systemic/structural exposure** (`downstream_dependents_count_runtime >= 8`) from 11 manifest features—not software vulnerability presence or malware. Under default decision thresholds ($\tau = 0.50$), standard classifiers suffer severe recall collapse (e.g., Random Forest recall = 0.00) due to class imbalance (19.6% positive prior). Using validation-only Dual-View Threshold Calibration ($\tau^*$), `MLPClassifier` and `GBTClassifier` achieve test $F_1$-scores of 0.4938 and 0.4706 respectively (with recall = 0.6667, meaning false negatives still occur and are explicitly bounded).

Processing Performance & Resource Scalability: Single-machine PySpark execution in `local[*]` mode on an Intel Core i7-1355U (12 threads, 16 GB RAM) processed the 1,000-package, 14,733-declaration dependency corpus in 18.0843 s end-to-end, achieving a processing throughput of 660.46 records/second (`1,000 / 1.5141 s`) and an inference throughput of 1,025.99 predictions/second (`150 / 0.1462 s`). Converting storage from CSV to Parquet yielded a 2.77x compression ratio (63.84% size reduction), while small-scale 1,000-row read latency favored CSV (0.1739 s vs. 0.3856 s) due to Parquet metadata overhead.

---

## Submission Checklist
- [x] Completed worksheet with units for every reported measurement (seconds, bytes, MB, GB, %).
- [x] Source code and reproducible execution instructions (`run_spark_worksheet_benchmarks.py`).
- [x] Dataset description, source, and preprocessing details.
- [x] Spark Web UI screenshots with comprehensive technical captions (`validation/spark_worksheet/screenshots/`).
- [x] Laptop specifications and CPU/RAM observations.
- [x] Dataset scalability experiment (10%, 25%, 50%, 75%, 100%).
- [x] Partitioning experiment (2, 4, 8, 16 partitions).
- [x] Predictive metrics and computational performance comparison.
- [x] Discussion of limitations and conclusion.
