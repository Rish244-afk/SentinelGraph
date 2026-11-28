# SentinelGraph: Big Data Analytics Scalability and Runtime Analysis

**Course:** Big Data Analytics (Laboratory Assignment 2 )  
**System:** SentinelGraph — Large-Scale Dependency Graph Analytics  
**Execution Runtime:** Apache Spark 3.5.9 (local[2], 2g RAM)  
**Host Architecture:** Windows 11 Enterprise (x86_64)  

---

## 1. Executive Summary & Big Data Scaling Context

SentinelGraph processes an npm software dependency ecosystem consisting of **1,000 canonical packages**, **14,733 dependency declarations**, and verified Open Source Vulnerabilities (OSV) records. Because academic evaluation environments operate on bounded local or cloud-container instances, this analysis explicitly distinguishes between **empirically measured local workstation benchmarks** and **theoretical distributed asymptotic limits** at production registry scale (>3 million packages).

---

## 2. Empirical Execution Latencies

### 2.1 Ingestion and Shuffle Partition Sensitivity

| Shuffle Partitions (`spark.sql.shuffle.partitions`) | Ingestion & Schema Validation Time (s) | Observations |
|:---:|:---:|:---|
| **1** | 11.258s | Minimal task scheduling overhead. |
| **2** | 3.872s | Optimal throughput on 2 local cores. |
| **4** | 3.084s | Standard balanced PySpark configuration. |
| **8** | 2.886s | Partition fragmentation overhead on 1,000 rows. |

### 2.2 End-to-End Pipeline Stage Latencies

| Pipeline Stage | Measured Latency | Record Throughput | Computational Bottleneck |
|:---|:---:|:---:|:---|
| **Data Ingestion & Integrity Audit** | ~9.5s | 16,735 records total | CSV parsing, case-insensitive key normalization, and strict schema validation. |
| **Graph Analytics Engine (All 3 Methods)** | 25.058s | 1,000 nodes, 2,223 unique runtime edges | Deterministic power-iteration PageRank joins and cycle-safe reversed BFS reachability expansion. |
| **Targeting & Leakage-Free Scaling** | 6.992s | 700 train / 150 val / 150 test | Window-rank stratified partitioning and training-only `MaxAbsScaler` fitting. |

### 2.3 Supervised ML Model Training and Inference Latencies

| Model ID | Model Name | Training Latency (s) | Inference Latency (150 test rows) | Optimization Complexity |
|:---:|:---|:---:|:---:|:---|
| **Model 1** | Logistic Regression | **4.659s** | **0.209s** | Iterative L-BFGS or recursive tree partitioning |
| **Model 2** | Decision Tree | **1.805s** | **0.289s** | Iterative L-BFGS or recursive tree partitioning |
| **Model 3** | Gaussian Naive Bayes | **0.797s** | **0.315s** | Iterative L-BFGS or recursive tree partitioning |
| **Model 4** | Linear SVM | **12.483s** | **0.215s** | Iterative L-BFGS or recursive tree partitioning |
| **Model 5** | Random Forest | **1.627s** | **0.199s** | Iterative L-BFGS or recursive tree partitioning |
| **Model 6** | Gradient-Boosted Trees | **13.410s** | **0.213s** | Iterative L-BFGS or recursive tree partitioning |
| **Model 7** | Multilayer Perceptron | **4.730s** | **0.162s** | Iterative L-BFGS or recursive tree partitioning |

---

## 3. Theoretical Algorithmic Complexity Analysis

| Method | Algorithm Family | Time Complexity | Space Complexity | Distributed Spark Bottlenecks |
|:---|:---|:---:|:---:|:---|
| **In-Degree Centrality** | Graph Aggregation | $\mathcal{O}(|E|)$ | $\mathcal{O}(|V|)$ | Map-side combine with narrow shuffle dependency. Highly scalable. |
| **PageRank Centrality** | Power Iteration | $\mathcal{O}(K \cdot (|V| + |E|))$ | $\mathcal{O}(|V|)$ | Shuffle exchange per iteration $K$. Lineage accumulation requires periodic checkpointing. |
| **Downstream BFS Reach** | Frontier Graph Traversal | $\mathcal{O}(D \cdot |E|)$ | $\mathcal{O}(|V| + |E|)$ | Iterative self-joins on edge DataFrame across graph diameter $D$. Skewed hub nodes induce shuffle skew. |
| **Logistic Regression** | Quasi-Newton L-BFGS | $\mathcal{O}(I \cdot N \cdot d)$ | $\mathcal{O}(d)$ | TreeAggregate reduces gradient vectors across executors. Very fast convergence. |
| **Linear SVM (SVC)** | Regularized Hinge L-BFGS | $\mathcal{O}(I \cdot N \cdot d)$ | $\mathcal{O}(d)$ | Soft-margin subgradient synchronization across iterations. |
| **Decision Tree** | Exact Recursive Splitting | $\mathcal{O}(\text{depth} \cdot N \cdot B_{bins})$ | $\mathcal{O}(B_{bins} \cdot d)$ | Worker-side histogram aggregation for candidate split evaluation. |
| **Random Forest** | Bootstrap Bagging | $\mathcal{O}(B \cdot \text{depth} \cdot N \cdot B_{bins})$ | $\mathcal{O}(B \cdot \text{nodes})$ | Embarrassingly parallel tree construction across Spark executors. |
| **Gradient-Boosted Trees** | Sequential Boosting | $\mathcal{O}(M \cdot \text{depth} \cdot N \cdot B_{bins})$ | $\mathcal{O}(M \cdot \text{nodes})$ | Sequential tree dependency: iteration $m$ strictly requires output of $m-1$. |
| **Multilayer Perceptron** | Mini-Block Neural Net | $\mathcal{O}(E \cdot N \cdot \sum d_l d_{l-1})$ | $\mathcal{O}(\sum d_l d_{l-1})$ | Block matrix multiplications and driver gradient parameter broadcast. |

---

## 4. Distributed Scaling Boundaries & Production Extrapolation

1. **The 1,000-Package Population Limitation:** The curated corpus of 1,000 canonical packages demonstrates pipeline correctness and reproducible ML training. However, it is insufficient by itself to prove multi-node cluster saturation.
2. **Extrapolation to Full npm Registry (3.2M Packages):**
   - Graph Size: $|V| \approx 3.2 \times 10^6$ packages, $|E| \approx 4.5 \times 10^7$ dependency edges.
   - In-degree and PageRank scale linearly $\mathcal{O}(|V| + |E|)$ and execute efficiently on Spark clusters with 8–16 worker nodes.
   - All-pairs BFS reachability scales $\mathcal{O}(|V| \cdot |E|)$, which becomes computationally intractable without localized seed sampling or approximated HyperLogLog cardinality counters (e.g., Flajolet-Martin counters).
3. **Worker Memory & Garbage Collection:** In local mode (`local[2]`), Spark driver heap memory was capped at `2g`. For production workloads, executor memory must scale to $\ge 16\text{GB}$ to prevent Java garbage collection pauses during large shuffle shuffles.

---

## 5. Phase 3.1 Controlled NetworkX vs. PySpark (`local[4]`) Benchmark

To evaluate scaling behavior fairly without comparing Parquet disk ingestion against in-memory graph construction, Phase 3.1 (`scripts/benchmark_scalability_phase3_1.py`, saved to `artifacts/benchmarks/phase3_1/`) separates **Parquet read time**, **graph/DataFrame preparation**, **pure algorithm execution**, and **Py4J collection overhead** across identical inputs:
- **Real Dataset (`REAL`):** Canonical 1,000-node, 2,223-edge induced runtime npm graph.
- **Controlled Synthetic DAGs (`SYNTHETIC`):** Preferential-attachment DAGs (`seed=42`, 2.223 edges/node) at 1K, 10K, 100K, and 1M nodes.
- **Execution Environment:** Single-machine `local[4]` with `driver_memory=512m` and `-XX:+UseSerialGC` (NOT a multi-node distributed cluster). Host free virtual commit charge during testing was ~2.58 GB (`Win32_OperatingSystem.FreeVirtualMemory`).

### 5.1 Measured Results Summary

| Tier (`Type`) | Nodes / Edges | Operation | NX Algo (s) | Spark Algo (s) | Spark Collect (s) | Status & Correctness |
| :--- | :---: | :--- | :---: | :---: | :---: | :--- |
| `real_npm_1k` (`REAL`) | 1,000 / 2,223 | `in_degree` | 0.0005 | 5.4687 | 1.9242 | **PASS** (`max_abs_diff=0`) |
| | | `pagerank` (6 iters) | 0.0862 | 22.8534 | 0.0629 | **PASS** (`sum=1.000000, rho=1.000000`) |
| | | `reachability_all_pairs` | 0.1221 | 10.8313 | 4.4501 | **PASS** (`max_abs_diff=0`) |
| `synthetic_1k` (`SYNTHETIC`) | 1,000 / 2,223 | `in_degree` | 0.0010 | 7.2930 | 2.4459 | **PASS** (`max_abs_diff=0`) |
| | | `pagerank` (10 iters) | 0.1264 | 40.8732 | 0.1200 | **PASS** (`sum=1.000000, rho=1.000000`) |
| | | `reachability_all_pairs` | 0.2788 | 27.6367 | 7.5845 | **PASS** (`max_abs_diff=0`) |
| `synthetic_10k` (`SYNTHETIC`) | 10,000 / 22,230 | `in_degree` | 0.0029 | 9.9350 | 3.6256 | **PASS** (`max_abs_diff=0`) |
| | | `pagerank` (8 iters) | 0.3614 | 46.5495 | 0.2303 | **PASS** (`sum=1.000000, rho=1.000000`) |
| | | `reachability_all_pairs` | 1.5277 | 34.9723 | 14.0133 | **PASS** (`max_abs_diff=0`) |
| `synthetic_100k` (`SYNTHETIC`) | 100,000 / 222,300 | `in_degree` | 0.1407 | 16.0138 | 12.3948 | **PASS** (`cnt=100K, sum=222.3K, top100_diff=0`) |
| | | `pagerank` (5 iters) | 9.3670 | 58.8748 | 0.4525 | **PASS** (`sum=1.000000, top100_rho=1.000000`) |
| | | `reachability_all_pairs` | — | — | — | **SKIPPED** ($\mathcal{O}(V(V+E))$ infeasible) |
| `synthetic_1m` (`SYNTHETIC`) | 1,000,000 / 2,223,000 | `data_loading_and_prep` | **OOM** | 12.2367 (prep) | — | **NX `MemoryError`**; Spark DF prep succeeded |
| | | `in_degree` | — | — | — | **FAILED** (JVM native `malloc` `Chunk::new` limit under 512m / tight Windows commit; succeeded in isolated `1g` `local[4]` diagnostic) |
| | | `pagerank` / `reachability` | — | — | — | **SKIPPED** (Single-node `local[4]` resource limit) |

### 5.2 Honest Scalability Conclusions
- **Spark does NOT universally outperform NetworkX:** On single-node `local[4]` for 1K–100K nodes, in-memory NetworkX is significantly faster for raw graph algorithm execution (e.g., `0.1407s` vs `16.0138s` for 100K `in_degree`; `9.3670s` vs `58.8748s` for 100K `pagerank`) because Spark incurs JVM task scheduling, shuffle, and checkpoint overhead.
- **Where Spark demonstrates scalability:** Removing `Window.orderBy` (`include_rank=False`) enabled distributed `in_degree` aggregation through **100K nodes** (`16.0138s`, exact parity), and DataFrame-based iterative `compute_pagerank` scaled to **100K nodes** (`58.8748s`, `top100_rho=1.000000`) without Python worker broadcast `MemoryError`. At **1M nodes**, NetworkX hit `MemoryError` constructing the graph while Spark prepared the 1M-node/2.223M-edge DataFrame in `12.2367s`.
- **Remaining Limits:** On this Windows host (~2.58 GB free virtual commit charge), 1M `in_degree` under `512m` driver heap hit native JVM `malloc` (`Chunk::new`), whereas an isolated `local[4]` `1g` run completed 1M `in_degree` (`1000000, 2223000, max=14751`). True production scaling at $\ge 1\text{M}$ nodes requires a multi-node Spark cluster.
