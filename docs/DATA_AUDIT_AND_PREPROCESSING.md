# SentinelGraph: Comprehensive Data Audit and Preprocessing Specification

**Project:** SentinelGraph — Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization  
**Assignment:** Laboratory Assignment 2 (LA2) — Big Data Analytics  
**Repository:** `E:\SentinelGraph`  
**Dataset Directory:** `dataset_bundle/processed/`  
**Audit Timestamp:** October 2026  

---

## 1. Executive Summary of Audit Findings

A rigorous audit of the five processed datasets in `dataset_bundle/processed/` was executed against schema, data types, null counts, duplicate records, case-normalization rules, and graph construction semantics.

### Primary Dataset Inventory

| Dataset File | Exact Rows | Columns | Primary Key Candidate | Duplicate Keys | Null Columns & Observations |
| :--- | :---: | :---: | :--- | :---: | :--- |
| `packages.csv` | **1,000** | 12 | `package_name` | **0** | `description` (1000 nulls), `repository_url` (1000 nulls), `published_at` (1000 nulls). All 9 numeric metadata and identifier columns have **0 nulls**. |
| `dependencies.csv` | **14,733** | 5 | (`source_package`, `dependency_name`, `dependency_type`) | **0** | **0 nulls** across all records. |
| `vulnerability_assessments.csv` | **1,002** | 10 | `package_name` | **0** | `matched_advisory_ids` has 996 empty values (expected for 994 `NO_KNOWN_MATCH` and 2 `QUERY_FAILED` packages). |
| `package_graph_metrics.csv` | **1,000** | 28 | `package_name` | **0** | **0 nulls** across all 28 structural graph metrics. `matched_advisory_ids` and `advisory_severities` have 994 empty values. |
| `package_prioritization_scores.csv` | **1,000** | 26 | `package_name` | **0** | **0 nulls** across all 26 scoring columns. `matched_advisory_ids` and `advisory_severities` have 994 empty values. |

---

## 2. Package Identity and Case-Normalization Behavior

### The `JSONStream` vs. `jsonstream` Case Sensitivity Issue
- **Audit Discovery:** In `packages.csv`, row 65 contains the original npm registry display casing: `JSONStream`. In `vulnerability_assessments.csv`, `package_graph_metrics.csv`, and `package_prioritization_scores.csv`, the package is stored as `jsonstream`.
- **Root Cause:** The npm registry API historically permitted mixed-case package names, whereas OSV API endpoints and modern npm registry standards enforce strict lowercase normalization (`package_name.lower()`).
- **Resolution Strategy:**
  1. The canonical package identifier is defined as `lower(package_name)`.
  2. The original display name is preserved in `packages.csv` as `display_name` when required.
  3. All relational joins between `packages.csv`, `dependencies.csv`, `vulnerability_assessments.csv`, and downstream analytics use case-insensitive matching (`F.lower(col("package_name"))`).
  4. With this normalization, **exact 1-to-1 matching across all 1,000 canonical packages** is achieved with zero data loss.

---

## 3. Discrepancy Reconciliation: 1,002 Assessments vs. 1,000 Canonical Packages

The audit traced every individual record in `vulnerability_assessments.csv`:

```
Total records in vulnerability_assessments.csv: 1,002
├── NO_KNOWN_MATCH:          994 packages (99.20%)
├── MATCHED_VULNERABILITY:     6 packages ( 0.60%)
└── QUERY_FAILED:              2 packages ( 0.20%)
```

### Identification of the Two `QUERY_FAILED` Records

1. **`@typescript/native`**
   - Version: `UNKNOWN`
   - Error Reason: `Registry fetch failed: NOT_FOUND (HTTP 404: Not Found)`
   - Assessment Rationale: Collection failure prevented version resolution
2. **`@repo/tsconfig`**
   - Version: `UNKNOWN`
   - Error Reason: `Registry fetch failed: NOT_FOUND (HTTP 404: Not Found)`
   - Assessment Rationale: Collection failure prevented version resolution

### Academic & Scientific Principles:
- **No False Safety Assumption:** A failed query is **never** imputed as `NO_KNOWN_MATCH` or treated as "safe".
- **Canonical Corpus Boundary:** Because `@typescript/native` and `@repo/tsconfig` do not exist on the public npm registry, their metadata and versions could not be resolved. Consequently, they were excluded from `packages.csv`, leaving exactly **1,000 canonical, verified packages** in the study population.
- **Open-World Assumption:** The 994 `NO_KNOWN_MATCH` packages are explicitly documented as having "no catalogued advisory in the OSV snapshot at assessment time." This is scientifically distinct from proving absence of vulnerabilities.

### Verified Vulnerability Matches (6 Ground-Truth Positive Packages)

| Package Name | Analyzed Version | Matched Advisory ID | Ecosystem Severity |
| :--- | :---: | :--- | :--- |
| `hapi` | `18.1.0` | `GHSA-7hx8-2rxv-66xv` | HIGH |
| `urllib` | `4.9.0` | `GHSA-hq3h-g68c-hp78` | HIGH |
| `hoek` | `6.1.3` | `GHSA-c429-5p7v-vgjp` | HIGH |
| `request` | `2.88.2` | `GHSA-p8p7-x288-28g6` | MODERATE |
| `node-forge` | `1.4.0` | `GHSA-86w9-cpqp-85rv` | HIGH |
| `ammo` | `3.0.3` | `GHSA-mg85-8mv5-ffjr` | HIGH |

---

## 4. Dependency Graph Edge Semantics and Topological Audit

Analysis of the 14,733 records in `dependencies.csv` reveals the following properties:

### 4.1 Dependency Types Breakdown

| Dependency Type | Edge Count | Share | Graph Role in SentinelGraph |
| :--- | :---: | :---: | :--- |
| `devDependencies` | 9,841 | 66.80% | Build/test-time tools. Included in `all_declarations` graph; excluded from runtime graph. |
| `dependencies` | 4,113 | 27.92% | Production runtime dependencies. Forms the primary `runtime` operational graph. |
| `peerDependencies` | 478 | 3.24% | Expected host environment dependencies. |
| `optionalDependencies` | 301 | 2.04% | Non-critical optional dependencies. |
| **Total** | **14,733** | **100.0%** | |

### 4.2 Edge Direction & Graph Semantics
- **Edge Orientation:** A directed edge $(u \to v)$ indicates that package $u$ **depends on** package $v$.
- **Downstream Blast Radius (Exposure):** If package $v$ is compromised, all packages that depend on $v$ (directly or transitively) are exposed. Therefore, exposure propagation follows the **reverse edges** $(v \leftarrow u)$.
- **In-Degree vs. Out-Degree:**
  - `in_degree(v)`: Number of packages that directly declare $v$ as a dependency (structural popularity / direct exposure).
  - `out_degree(u)`: Number of libraries that package $u$ requires to operate (attack surface ingestion).

### 4.3 Topological Anomalies Audit
- **Self-Loops:** Exactly **27 self-loops** exist in `dependencies.csv` (packages declaring themselves as development/build dependencies). These are filtered out during graph analytics construction.
- **Duplicate Edges:** Exactly **0 duplicate edges** exist across `(source_package, dependency_name, dependency_type)`.
- **Source Package Coverage:** 930 of the 1,000 canonical packages declare $\ge 1$ dependency in `dependencies.csv`. The remaining 70 packages are pure leaf utilities declaring 0 dependencies.
- **Target Endpoints:** 4,464 distinct target packages are referenced across all declarations. 976 of these target packages belong to the 1,000 canonical package corpus; the remainder represent external registry dependencies.

---

## 5. Machine Learning Target Definition & Feature Leakage Audit

### 5.1 Proxy Target Definition
- **Target Variable:** `high_exposure_label` $\in \{0, 1\}$.
- **Formula:** $y = 1$ if `downstream_dependents_count_runtime >= 8`, else $0$.
- **Population Distribution:**
  - Positive ($y=1$): **196 packages** (19.60%)
  - Negative ($y=0$): **804 packages** (80.40%)
- **Scientific Justification:**
  - Resolves tie boundaries: Threshold $\ge 8$ cleanly isolates the upper quintile without splitting 26 packages tied at score 7.
  - Proxy distinction: Classifies **systemic topological exposure**, NOT vulnerability presence. The sparse 6-match ground truth makes direct ML vulnerability classification statistically unidentifiable on 1,000 packages.

### 5.2 Strict Manifest-Only Feature Contract (11 Predictors)
To eliminate feature leakage, all graph metrics (`in_degree`, `pagerank`, `wcc`, `downstream_dependents_count`) and prioritization scores are strictly excluded from the feature matrix. Only static metadata available at package manifest ingestion time are retained:

1. `direct_dependencies_count`: Number of declared production dependencies.
2. `dev_dependencies_count`: Number of declared developer dependencies.
3. `peer_dependencies_count`: Number of declared peer dependencies.
4. `optional_dependencies_count`: Number of declared optional dependencies.
5. `total_dependencies_count`: Sum of all declared dependencies.
6. `dev_to_direct_ratio`: Ratio $\frac{\text{dev\_dependencies}}{\text{direct\_dependencies} + 1}$.
7. `is_scoped`: Binary indicator (1 if scoped package e.g. `@org/pkg`, 0 otherwise).
8. `version_major`: Major SemVer integer.
9. `is_pre_release`: Binary indicator (1 if major version is 0, 0 otherwise).
10. `name_length`: Character length of the package name.
11. `has_hyphen`: Binary indicator (1 if name contains hyphen, 0 otherwise).

### 5.3 Leakage Prevention Protocol
- **Scaling:** `MaxAbsScaler` is fitted **exclusively on the 700-row training partition**. The fitted model then transforms the validation and test partitions.
- **Partitioning:** Stratified random split (seed 42) creates disjoint subsets:
  - Training: **700 packages** (137 pos, 563 neg)
  - Validation: **150 packages** (29 pos, 121 neg)
  - Testing: **150 packages** (30 pos, 120 neg)
- **Zero Test Leakage:** The test set is evaluated exactly once using thresholds selected exclusively on the validation partition.
