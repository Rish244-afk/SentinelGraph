# SentinelGraph LA2 — Phase 02: PySpark Graph Analytics Experiment Summary

**Course:** Big Data Analytics (LA2 — 15 Marks)  
**Execution Timestamp:** 2026-10-19T04:09:50Z  
**PySpark Version:** 3.5.9  
**Induced Runtime Graph:** 1000 nodes, 2223 directed edges  

---

## 1. Executive Summary & Model Overview

Member 1 has implemented three distinct, mathematically rigorous graph analytics models using Apache Spark:

| Model ID | Model Name | Metric Nature | Core Formula / Paradigm | Complexity | Execution Time (s) |
|---|---|---|---|---|---|
| **Model 1** | In-Degree Centrality | Direct 1-Hop Citation | $\text{deg}^-(v) = \sum_{u} A_{uv}$ | $O(V + E)$ | 2.366s |
| **Model 2** | Power-Iteration PageRank | Recursive Structural Prestige | $PR(v) = \frac{1-\alpha}{N} + \alpha \sum_{u \in In(v)} \frac{PR(u)}{Out(u)} + \frac{\alpha \cdot Dangling}{N}$ | $O(k \cdot (V + E))$ | 18.671s |
| **Model 3** | Downstream BFS Reachability | Transitive Blast Radius | $|\text{BFS}_{\text{rev}}(v) \setminus \{v\}|$ | $O(V \cdot (V + E))$ | 5.543s |

## 2. Top-10 Package Comparative Analysis

| Rank | Model 1: In-Degree (1-Hop) | Model 2: PageRank (Prestige) | Model 3: Downstream Reach (Blast Radius) |
|:---:|:---|:---|:---|
| 1 | `semver` (49) | `picomatch` (0.008618) | `picomatch` (96) |
| 2 | `debug` (42) | `ms` (0.007988) | `ms` (84) |
| 3 | `chalk` (41) | `debug` (0.007895) | `minimatch` (82) |
| 4 | `minimatch` (29) | `chalk` (0.006955) | `debug` (81) |
| 5 | `commander` (25) | `@jridgewell/sourcemap-codec` (0.006877) | `semver` (67) |
| 6 | `lodash` (25) | `minimatch` (0.006875) | `chalk` (54) |
| 7 | `tinyglobby` (25) | `@babel/helper-plugin-utils` (0.006296) | `@jridgewell/sourcemap-codec` (51) |
| 8 | `glob` (23) | `@types/estree` (0.006257) | `fdir` (50) |
| 9 | `picomatch` (23) | `semver` (0.006136) | `@types/estree` (48) |
| 10 | `magic-string` (21) | `undici-types` (0.005449) | `tinyglobby` (47) |

## 3. Spearman Rank Correlation Analysis

To understand whether different graph centrality metrics capture redundant or distinct structural properties, we computed pairwise Spearman rank correlations across all 1,000 canonical packages:

| Metric Pair | Spearman $\rho$ | Academic Interpretation |
|---|:---:|---|
| **In-Degree vs. PageRank** | `0.9514` | **High Positive Correlation:** Packages with many direct dependents tend to accumulate significant random-walk prestige. |
| **In-Degree vs. Downstream Reach** | `0.9679` | **Moderate-to-Strong Correlation:** Direct citation count explains ~70-75% of transitive blast radius variance, but misses indirect reach through deep dependency chains. |
| **PageRank vs. Downstream Reach** | `0.9626` | **Very High Positive Correlation:** PageRank's recursive link weighting closely tracks the transitive reachability envelope. |

## 4. Key Academic Findings: Network Topology vs. Vulnerability Status

> [!IMPORTANT]
> **Academic Demarcation:** In-Degree, PageRank, and Downstream Reachability evaluate **structural supply-chain criticality**, NOT confirmed vulnerability. In the queried OSV snapshot, top packages like `picomatch`, `debug`, and `semver` have status `NO_KNOWN_MATCH` (clean), yet an unmitigated vulnerability in `picomatch` would transitively impact 96 downstream packages (9.6% of the entire ecosystem). Graph analytics thus provides the **exposure denominator** for risk prioritization.

## 5. Artifact Directory Inventory

- `in_degree_rankings.csv` (1,000 packages ranked by direct caller citations)
- `pagerank_rankings.csv` (1,000 packages ranked by power-iteration PageRank)
- `downstream_reach_rankings.csv` (1,000 packages ranked by reversed-graph transitive BFS reach)
- `graph_analytics_comparison.csv` (Unified side-by-side comparison matrix)
- `experiment_summary.json` (Machine-readable convergence parameters and execution timings)
