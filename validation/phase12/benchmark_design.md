# SentinelGraph — Phase 12.0: Historical Vulnerability Benchmark Design and Feasibility Audit

## 1. Executive Summary & Purpose

This document provides the authoritative **Benchmark Design Specification and Feasibility Audit** for constructing a separate, academically defensible historical vulnerability benchmark for SentinelGraph.

### Context & Problem Statement
The canonical SentinelGraph repository at `E:\SentinelGraph` is frozen at milestone commit [`2c045c9`](file:///E:/SentinelGraph). The canonical dataset comprises 1,000 npm packages evaluated at their latest stable releases (`dist-tags.latest`), yielding exactly **6 `MATCHED_VULNERABILITY`** and **994 `NO_KNOWN_MATCH`** records. As established in the Phase 11 audit ([`validation/phase11/coverage_audit.md`](file:///E:/SentinelGraph/validation/phase11/coverage_audit.md)), this outcome is not caused by matcher defects, but stems from the natural selection bias of sampling modern, actively maintained libraries whose latest versions are patched.

While 6 positive cases provide valuable qualitative case studies, they cannot support statistically meaningful evaluation of vulnerability prioritization models (e.g. NDCG, Top-$k$ recall, Wilcoxon rank-sum tests). To rigorously evaluate the ranking models (M1–M8) without corrupting or modifying the canonical 1,000-package baseline, a dedicated historical benchmark is required.

### Phase 12.0 Scope & Safeguards
- **Design & Feasibility Only:** Zero benchmark datasets were constructed, zero external bulk scraping was performed, and zero production code or frozen outputs were modified.
- **Repository Isolation:** All Phase 12 deliverables reside strictly under [`validation/phase12/`](file:///E:/SentinelGraph/validation/phase12/).
- **Baseline Stability:** 100% byte-identity verified across all 22 monitored baseline and Phase 11 artifacts.

### Overall Feasibility Status: `READY WITH EVIDENCE GAPS`
- **What is Ready:** The local repository already contains **56,129 historical package versions** across the 211 packages in `dataset_bundle/raw/npm/packages/` (covering all 186 canonical packages with active OSV advisories) and **20,330 normalized SemVer range intervals** in `dataset_bundle/processed/osv_affected_ranges.csv`. Algorithmic classification (Task A) and paired vulnerability ranking (Task B) are 100% feasible using existing local offline assets.
- **Evidence Gaps:** Historical whole-ecosystem graph snapshots (Task C) and exact release timestamps (Task D) are not stored in the cached packuments and require bounded retrieval or explicit synthetic modeling.

---

## 2. Definition of the Benchmark's Purpose & Scope

To maintain scientific integrity, the historical benchmark must explicitly delineate which research tasks can and cannot be evaluated.

### 2.1 Disentangling the Four Candidate Research Tasks

| Research Task | Description | Feasibility | Methodological Validity for SentinelGraph |
|---|---|:---:|---|
| **Task A: Advisory-Range Classification** | Evaluate whether concrete version $v$ falls inside active SemVer advisory ranges. | **FEASIBLE** | **Algorithmic Verification:** Demonstrates deterministic accuracy of `PureSemver` and range interval parsing. High reproducibility, but tests software implementation rather than risk modeling. |
| **Task B: Vulnerability-Aware Ranking** | Assess whether multi-criteria models (M6 gated multiplier, M7 additive hybrid) rank vulnerable package versions above patched or lower-severity counterparts. | **FEASIBLE** *(Recommended)* | **Core Scientific Objective:** Directly addresses research questions RQ2 and RQ3. Evaluates whether structural graph metrics effectively break ties among equal CVSS flaws and elevate compromised nodes. |
| **Task C: Downstream-Impact Analysis** | Measure whether graph-derived impact ($M_4$ reachability, transitive blast radius) matches empirical cascade propagation in real application dependency trees. | **CONDITIONALLY FEASIBLE** | **Ecosystem Validity:** Highly valuable for supply chain triage; requires historical application lockfiles or synthetic project subgraphs. Feasible as focused case studies. |
| **Task D: Future-Vulnerability Prediction** | Use graph metrics at historical cutoff date $T_0$ to predict which packages will experience unknown zero-day disclosures in $[T_0, T_1]$. | **OUT OF SCOPE / UNSUPPORTED** | **Methodologically Unsound:** SentinelGraph is a vulnerability *triage and prioritization framework*, not a predictive machine-learning engine trained on code churn or author metrics. Conflating triage with zero-day prediction is academically invalid. |

### 2.2 Formal Benchmark Research Questions
A historical benchmark should specifically address two questions that were unanswerable under the 6-positive canonical baseline:

- **BRQ-1 (Paired Inversion Sensitivity):** When evaluating a vulnerable package version $v_{\text{vuln}}$ against its immediate patched successor $v_{\text{fixed}}$, does the composite structural score ($M_6$ / $M_7$) reliably separate the two releases while breaking ties among distinct libraries with identical CVSS base scores?
- **BRQ-2 (Topological Priority Alignment):** Across a cohort of known-vulnerable historical packages, does structural centrality ($M_2$ PageRank, $M_3$ in-degree, $M_4$ reachability) prioritize high-impact supply chain choke points over leaf-node vulnerabilities of equivalent advisory severity?

---

## 3. Investigation of Historical Data Sources

Six potential data sources were evaluated for provenance, access methods, coverage, and limitations ([`validation/phase12/data_source_feasibility.csv`](file:///E:/SentinelGraph/validation/phase12/data_source_feasibility.csv)):

### 3.1 Source Feasibility Matrix

| Candidate Source | Provenance & Access | Content & Coverage | Feasibility Decision |
|---|---|---|:---:|
| **1. Local OSV Advisory Corpus** | Google OSV snapshot (`dataset_bundle/processed/osv_*.csv` and `raw/osv/records/`). Offline filesystem. | 18,008 unique advisory records, 20,330 range intervals, 186 active canonical packages. | **FEASIBLE — PRIMARY GROUND TRUTH** |
| **2. Local npm Packuments** | Cached npm registry files (`dataset_bundle/raw/npm/packages/*.json`). Offline filesystem. | 1,355 packages; 56,129 historical versions with declared dependencies and devDependencies. | **FEASIBLE — PRIMARY HISTORICAL VERSIONS** |
| **3. Live Google OSV API** | `https://api.osv.dev/v1/query`. HTTPS REST API. | Global OSV database; returns active advisories and CVSS scores per version query. | **FEASIBLE FOR AUDIT SPOT-CHECKS ONLY** |
| **4. Official npm Registry API** | `https://registry.npmjs.org/<package>`. HTTPS GET. | Full packuments including top-level `time` object (exact ISO 8601 release dates). | **CONDITIONALLY FEASIBLE (FOR TASK D TIMESTAMPS)** |
| **5. Historical Project Lockfiles** | Open-source GitHub repositories at release tags. Git clone / API. | Pinned dependency trees for real-world Node.js applications at concrete dates. | **CONDITIONALLY FEASIBLE (FOR TASK C CASE STUDIES)** |
| **6. Bulk Ecosystem Dumps (Libraries.io)** | BigQuery / compressed tarballs. External bulk download (>5 GB). | Historical ecosystem dependency graphs across multiple package registries. | **INFEASIBLE / OUT OF SCOPE (DATA BLOAT)** |

### 3.2 Key Architectural Finding: 56,129 Local Versions Available
The local repository already contains full package packuments for 1,355 packages under `dataset_bundle/raw/npm/packages/`. Across the 186 canonical packages with active OSV advisories, **56,129 concrete historical versions** with full declared dependency blocks are already stored on disk. No external downloads are required to construct a robust offline benchmark.

---

## 4. Benchmark Schema Specification

The proposed historical vulnerability benchmark must follow a strict, standardized schema that prevents data ambiguity and enforces provenance tracking.

### 4.1 Benchmark Record Fields

```text
benchmark_records.csv
├── ecosystem (string, fixed 'npm')
├── package_name (string, normalized lowercase, e.g. 'lodash', '@babel/core')
├── package_version (string, canonical SemVer string, e.g. '4.17.20')
├── advisory_id (string, primary OSV identifier, e.g. 'GHSA-35jh-r3h4-6jhm')
├── advisory_source (string, 'GHSA' | 'CVE' | 'OSV')
├── cve_aliases (string, semicolon-delimited CVE identifiers, e.g. 'CVE-2020-8203')
├── advisory_severity (string, 'CRITICAL' | 'HIGH' | 'MODERATE' | 'LOW' | 'UNKNOWN')
├── cvss_score (float, 0.0 - 10.0, base CVSS score)
├── ground_truth_label (string, 'VULNERABLE' | 'UNAFFECTED_PATCHED' | 'NO_KNOWN_MATCH_IN_INDEXED_DATABASE')
├── label_confidence (string, 'CONFIRMED_POSITIVE' | 'CONFIRMED_NEGATIVE_ADJACENT' | 'PROVISIONAL_NEGATIVE')
├── evidence_summary (string, exact SemVer range justification, e.g. 'Version 4.17.20 satisfies >= 0 and < 4.17.21')
├── range_type (string, 'SEMVER' | 'ECOSYSTEM')
├── introduced_boundary (string, e.g. '0')
├── fixed_boundary (string, e.g. '4.17.21')
├── last_affected_boundary (string, e.g. '4.17.20')
├── advisory_published_at (ISO 8601 string)
├── advisory_modified_at (ISO 8601 string)
├── is_withdrawn (boolean, true | false)
├── benchmark_pair_id (string, UUID linking paired vulnerable and patched versions)
├── benchmark_strategy (string, e.g. 'BOUNDARY_PAIRED_CONTRAST')
└── record_provenance_hash (string, SHA-256 hash of raw input evidence)
```

### 4.2 Explicit Labeling Rules & Edge Case Handling
Formal rules are documented in [`validation/phase12/labeling_rules.csv`](file:///E:/SentinelGraph/validation/phase12/labeling_rules.csv):

1. **Active Advisory Match (`VULNERABLE`):** Assigned when $v \in [\text{introduced}, \text{fixed})$ or $v \le \text{last\_affected}$.
2. **Adjacent Patched Version (`UNAFFECTED_PATCHED`):** Assigned to the immediate fixed release ($v \ge \text{fixed}$) specified in the advisory, provided no other concurrent active advisory affects $v$.
3. **Open-World Negative (`NO_KNOWN_MATCH_IN_INDEXED_DATABASE`):** Assigned to versions falling outside all active advisory ranges. **Never label as "verified secure" or "guaranteed safe".**
4. **Unindexed Packages (`UNINDEXED_OR_NO_ADVISORY`):** Packages with zero OSV records must not be treated as confirmed negatives in test sets; they may serve as neutral background nodes in graph topology only.
5. **Withdrawn Advisories (`WITHDRAWN_EXCLUDED`):** Strictly excluded from ground-truth labeling.
6. **Malicious Ephemeral Packages (`MALICIOUS_EPHEMERAL_EXCLUDED`):** OpenSSF malware feed entries (`MAL-*`) targeting unreleased or typosquatted versions are excluded from software defect benchmarks.

---

## 5. Sampling Strategies & Leakage Controls

Three sampling strategies were evaluated ([`validation/phase12/leakage_risk_register.csv`](file:///E:/SentinelGraph/validation/phase12/leakage_risk_register.csv)):

### 5.1 Comparison of Sampling Strategies

| Sampling Strategy | Positive / Negative Construction | Sample Size | Primary Strengths | Methodological Weaknesses |
|---|---|:---:|---|---|
| **Strategy 1: Boundary-Paired Historical Contrast** *(Recommended)* | For each verified advisory in the 186 packages, select: (1) earliest affected version, (2) latest affected version (`last_affected`), and (3) first patched version (`fixed`). | 300–500 package versions | Perfect within-package structural control; minimizes near-duplicate version noise; evaluates exact triage transitions. | Artificial 50/50 balance; does not reflect ecosystem-wide flaw prevalence. |
| **Strategy 2: Stratified Multi-Version Cohort** | Select all historical releases for 50 popular packages across 5 tiers (e.g. 5,000 versions). | 2,000–5,000 package versions | Models complete version lifecycles over time. | Massive version imbalance (popular libraries have hundreds of clean patch releases); high version-to-version dependency auto-correlation. |
| **Strategy 3: Strict Temporal Publication Cutoff** | Select all advisories published before $T_0$ (e.g. 2024-01-01) and evaluate on package releases published before $T_0$. | 200–400 package versions | Eliminates lookahead bias; realistic simulation of point-in-time triage. | Requires external npm `time` retrieval for release dates; historical whole-graph reconstruction required. |

### 5.2 Leakage Risk Mitigation Matrix

| Leakage Dimension | Risk Mechanism | Mitigation Protocol |
|---|---|---|
| **LK-01: Version Leakage** | Placing vulnerable $v_1$ and clean $v_2$ of the same package across train/test splits. | Enforce **Group-K-Fold by package name** or evaluate models strictly via within-package paired contrast metrics. |
| **LK-02: Advisory Leakage** | Shared advisories spanning multi-package monorepos split across evaluation partitions. | **Atomic Advisory Clustering:** group all packages sharing an advisory ID or CVE alias into the same partition. |
| **LK-03: Temporal Leakage** | Utilizing vulnerability disclosures or fixes published *after* point-in-time triage. | Enforce strict date assertion: $\text{published\_at} \le T_{\text{cutoff}}$. |
| **LK-04: Graph Asynchrony** | Placing historical 2020 versions into a 2026 dependency graph topology. | Clearly document as a **synthetic historical flaw injection into modern ecosystem graph**, or construct local ego-trees from packument dependencies. |
| **LK-05: Prevalence Distortion** | Artificially enriched sample (e.g. 40% positive) misrepresenting real-world npm ($0.6\%$). | Explicitly disclaim that benchmark is an **enriched diagnostic test set**; report rank-order metrics (NDCG, AUC-ROC) rather than raw precision. |
| **LK-06: Patch Redundancy** | Including 30 identical micro-patch releases with identical dependencies and flaws. | **Boundary Sampling:** filter strictly to the transition boundaries ($\text{introduced}$, $\text{last\_affected}$, and $\text{fixed}$). |

---

## 6. Baseline Comparisons & Evaluation Metrics

### 6.1 Supported Model Comparisons
The historical benchmark can evaluate and contrast:
- **Baseline 1 (Severity-Only, $M_1$):** Pure CVSS base score triage (current industry baseline).
- **Baseline 2 (Graph-Only, $M_2$ PageRank, $M_3$ In-Degree, $M_4$ Reachability):** Pure topological exposure without vulnerability gating.
- **Model 1 (Gated Triage Multiplier, $M_6$):** $M_1 \times M_5$ (prioritizes only nodes with active flaws, scaled by structural position).
- **Model 2 (Additive Posture Hybrid, $M_7$):** $\alpha M_1 + (1-\alpha) M_5$ (continuous attack-surface posture monitoring).
- **Simple Baselines:** Direct in-degree, downstream dependency reach, unweighted hub scores.

> [!IMPORTANT]
> **Topological Metrics Are Not Probabilities:**  
> Graph centrality, PageRank, and downstream reach measure *structural exposure and potential propagation impact*. They do NOT represent the probability that a package contains an undiscovered flaw. The benchmark documentation must maintain this formal distinction.

### 6.2 Recommended Evaluation Metrics
1. **Paired Inversion Rate (PIR):** Percentage of within-package pairs where $Score(v_{\text{vuln}}) > Score(v_{\text{fixed}})$. (Under pure CVSS, PIR is 100% since $Score(v_{\text{fixed}}) = 0$; the critical test is whether $M_6$ elevates high-centrality vulnerable packages over low-centrality vulnerable packages).
2. **Normalized Discounted Cumulative Gain (NDCG@K):** Evaluates ranking quality with graded relevance ($Gain = CVSS \times Centrality$).
3. **Top-$k$ Vulnerability Recall:** Fraction of total cohort vulnerabilities identified in the top 10, 20, and 50 ranked slots.
4. **Bootstrapped AUC-ROC (with 95% Confidence Intervals):** Discriminative capacity across the balanced boundary sample.

---

## 7. Implementation Roadmap & Feasibility Assessment

### 7.1 Practical Three-Tier Roadmap

```mermaid
flowchart TD
    subgraph Tier1["Tier 1: Minimum Viable Benchmark (Recommended)"]
        T1A["Local Packuments (56k versions)"] --> T1C["Extract Boundary Pairs (v_vuln, v_fixed)"]
        T1B["Local OSV Ranges (20k intervals)"] --> T1C
        T1C --> T1D["Phase 12.1 Dataset (300-500 rows)"]
        T1D --> T1E["Evaluate M1, M5, M6, M7 in Modern Graph"]
    end
    subgraph Tier2["Tier 2: Historical Application Subgraphs"]
        T2A["GitHub Release Lockfiles"] --> T2B["Construct Real App Trees"]
        T2B --> T2C["Evaluate Task C (Cascade Reach)"]
    end
    subgraph Tier3["Tier 3: Temporal Cutoff Cohort"]
        T3A["Query npm Full Time API"] --> T3B["Enrich Exact Release Dates"]
        T3B --> T3C["Time-Bounded Cutoff T0"]
    end
    Tier1 --> Tier2
    Tier1 --> Tier3
```

### 7.2 Implementation Estimates

| Milestone | Scope & Deliverables | Required Data Assets | Estimated Effort | Blockers / Risks |
|---|---|---|:---:|---|
| **Tier 1: Minimum Viable Benchmark (MVB)** *(Recommended Next Step)* | Boundary-Paired Historical Contrast Benchmark (Strategy 1). ~350 package-version records across 186 packages. Evaluates Tasks A & B. | 100% local: `raw/npm/packages/` + `processed/osv_*.csv`. | **12–16 hours** | **None.** Zero external downloads required. 100% offline. |
| **Tier 2: Application Subgraph Benchmark** | Curation of 10–20 historical Node.js project lockfiles to evaluate Task C (Downstream Blast Radius). | GitHub open-source repositories at historical release tags. | **24–32 hours** | Lockfile resolution overhead; project archetype bias. |
| **Tier 3: Strict Temporal Cutoff Cohort** | Time-cutoff benchmark with exact release dates to evaluate point-in-time triage without lookahead bias. | npm registry full packument API (for top-level `time` object). | **36–48 hours** | Network rate limits; temporal graph snapshot synchronization. |

---

## 8. Summary Audit Deliverables

All Phase 12 deliverables have been created and validated under [`validation/phase12/`](file:///E:/SentinelGraph/validation/phase12/):

1. [`validation/phase12/benchmark_design.md`](file:///E:/SentinelGraph/validation/phase12/benchmark_design.md) — This complete design specification.
2. [`validation/phase12/data_source_feasibility.csv`](file:///E:/SentinelGraph/validation/phase12/data_source_feasibility.csv) — 6-source feasibility assessment matrix.
3. [`validation/phase12/labeling_rules.csv`](file:///E:/SentinelGraph/validation/phase12/labeling_rules.csv) — 8 explicit ground-truth labeling and edge-case handling rules.
4. [`validation/phase12/leakage_risk_register.csv`](file:///E:/SentinelGraph/validation/phase12/leakage_risk_register.csv) — 6-risk register covering version, advisory, temporal, and graph leakage controls.
5. [`validation/phase12/phase12_readiness_summary.json`](file:///E:/SentinelGraph/validation/phase12/phase12_readiness_summary.json) — Machine-readable readiness conclusion and gap analysis.
6. [`validation/phase12/pre_audit_baseline_hashes.json`](file:///E:/SentinelGraph/validation/phase12/pre_audit_baseline_hashes.json) — Cryptographic hash manifest ensuring 100% baseline stability.

---

## 9. Baseline Stability Verification

Before completing this phase, SHA-256 hashes of all 22 monitored baseline and Phase 11 artifacts were recalculated:
- **Baseline Files Monitored:** 22 files.
- **Hash Discrepancies:** **ZERO**. All files remain 100% byte-identical.
- **Git Working Tree:** 0 staged files, 0 unstaged modifications.
