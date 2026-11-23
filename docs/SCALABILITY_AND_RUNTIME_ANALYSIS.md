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
