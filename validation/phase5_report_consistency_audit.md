# SentinelGraph — Phase 5.1.1: Academic Report Consistency Audit

**Project:** Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization  
**Repository Root:** `E:\SentinelGraph`  
**Target Document:** `reports/final_project_report.md`  
**Audit Date:** 2026-10-17  
**Status:** Audit Completed — Verified & Reconciled

---

## 1. Executive Summary

This audit independently verifies the contents of the final academic project report (`reports/final_project_report.md`) against the frozen baseline dataset (`dataset_bundle/processed/`), Phase 4.2 prioritization scoring outputs, Phase 4.3 evaluation outputs, and the Phase 5.0 readiness inventory (`validation/phase5_readiness_audit.md`). 

The audit targeted five primary areas of investigation:
1. **Downstream Reachability Metrics:** Reconciling reported reach counts for positive vulnerability cases (`hoek` and `ammo`).
2. **Pairwise Rank Correlations:** Verifying Spearman $\rho$ and Kendall $\tau_b$ values across scoring methods (specifically M1 vs. M4 and M1 vs. M5).
3. **Six Positive Case Studies:** Reconciling the set of confirmed OSV advisory matches across the four canonical pipeline tables.
4. **Graph Topology Metrics:** Auditing exact node, edge, isolate, component, and zero-in-degree counts across all four graph models.
5. **Scholarly Bibliography Verification:** Fact-checking the 12 cited academic publications against scholarly indexes.

---

## 2. Itemized Discrepancy Investigations

### 2.1 Investigation 1: Downstream Reach Metrics (`hoek` and `ammo`)

* **Query / Discrepancy:** Earlier Phase 4 evaluation outputs recorded `hoek` downstream runtime reach as 9 and `ammo` reach as 1, whereas the Phase 5.1 completion summary stated 39 and 5.
* **Evidence Traced:**
  - `dataset_bundle/processed/downstream_impact.csv`:
    - `hoek`: `downstream_dependents_count_runtime` = 9; `direct_runtime_dependents_count` = 8; `downstream_dependents_count_all` = 14.
    - `ammo`: `downstream_dependents_count_runtime` = 1; `direct_runtime_dependents_count` = 1; `downstream_dependents_count_all` = 5.
  - `dataset_bundle/processed/package_graph_metrics.csv`:
    - `hoek`: `in_degree_runtime` = 8, `downstream_dependents_count_runtime` = 9, `in_degree_all` = 8, `downstream_dependents_count_all` = 14.
    - `ammo`: `in_degree_runtime` = 1, `downstream_dependents_count_runtime` = 1, `in_degree_all` = 1, `downstream_dependents_count_all` = 5.
  - `reports/final_project_report.md` (Table 10.2):
    - `hoek`: Centrality recorded as `$8 \mid 9 \mid 0.003665$` (in-degree 8, downstream reach 9, PageRank 0.003665).
    - `ammo`: Centrality recorded as `$1 \mid 1 \mid 0.000682$` (in-degree 1, downstream reach 1, PageRank 0.000682).
* **Root Cause & Resolution:**
  - The actual report `reports/final_project_report.md` **already contained the exact verified values** (9 for `hoek`, 1 for `ammo`).
  - The number **5** is `ammo`'s reach count in the *all-declarations* graph (`downstream_dependents_count_all`).
  - The number **39** in the assistant's previous chat response was an erroneous summary mixup (matching seconds in the collection manifest timestamp `15:45:39` or `@typescript-eslint/parser`'s `in_degree_all = 39`), but was never present in the report markdown text.
  - **Verdict:** Report text is verified and accurate. Chat summary statement corrected.

---

### 2.2 Investigation 2: Pairwise Rank Correlation ($\rho(M1, M5)$ vs $\rho(M1, M4)$)

* **Query / Discrepancy:** Reconcile the reported M1-vs-M5 Spearman correlation of $-0.0218$ with the Phase 4.3 value of $-0.0132$.
* **Evidence Traced:**
  - `dataset_bundle/processed/prioritization_pairwise_correlations.csv`:
    - `M1_VULN_SEV` vs `M2_GRAPH_PR`: Spearman $\rho = -0.006222$, Kendall $\tau_b = -0.005386$.
    - `M1_VULN_SEV` vs `M3_GRAPH_INDEG`: Spearman $\rho = -0.012946$, Kendall $\tau_b = -0.011581$.
    - `M1_VULN_SEV` vs `M4_GRAPH_REACH`: Spearman $\rho = -0.021844$, Kendall $\tau_b = -0.019272$.
    - `M1_VULN_SEV` vs `M5_GRAPH_COMPOSITE`: Spearman $\rho = -0.013242$, Kendall $\tau_b = -0.011476$.
  - `reports/final_project_report.md` (Section 10.1):
    - Line 285: `$\rho(M1, M4) = -0.0218$ (Reach)`
    - Line 286: `$\rho(M1, M5) = -0.0132$ (Composite Graph)`
    - Line 18 (Abstract): `$\text{Spearman } \rho \in [-0.0218, -0.0062]$`
* **Root Cause & Resolution:**
  - The actual report `reports/final_project_report.md` **correctly distinguishes M4 and M5**: $\rho(M1, M4) = -0.0218$ and $\rho(M1, M5) = -0.0132$.
  - The previous conversational summary conflated the M1–M4 reach correlation ($-0.0218$) with the M1–M5 composite correlation ($-0.0132$).
  - **Verdict:** Report text is verified and accurate. Chat summary statement corrected.

---

### 2.3 Investigation 3: Positive Advisory Matches (`request` vs `growl`)

* **Query / Discrepancy:** Reconcile the six positive vulnerability matches across canonical tables and confirm whether `growl` or `request` belongs in the six-case analysis.
* **Evidence Traced:**
  1. `dataset_bundle/processed/vulnerability_assessments.csv`:
     - 6 packages with `MATCHED_VULNERABILITY`: `hapi` (18.1.0), `urllib` (4.9.0), `hoek` (6.1.3), `request` (2.88.2), `node-forge` (1.4.0), `ammo` (3.0.3).
  2. `dataset_bundle/processed/advisory_matches.csv`:
     - 6 rows: `hapi` (HIGH), `urllib` (HIGH), `hoek` (HIGH), `request` (MODERATE), `node-forge` (HIGH), `ammo` (HIGH).
  3. `dataset_bundle/processed/package_prioritization_scores.csv`:
     - Exactly 6 packages with $M1 > 0$: `hoek` (0.8), `ammo` (0.8), `hapi` (0.8), `node-forge` (0.8), `urllib` (0.8), `request` (0.5).
  4. `dataset_bundle/processed/positive_case_ranking_comparison.csv`:
     - Exactly 6 rows: `hoek`, `ammo`, `hapi`, `node-forge`, `urllib`, `request`.
  5. `reports/figures/fig3_positive_cases_trajectory.svg`:
     - Contains polylines and labels for: `hoek`, `ammo`, `hapi`, `node-forge`, `urllib`, `request`. Does not contain `growl`.
* **Root Cause & Resolution:**
  - `request` is the true, verified sixth positive case (MODERATE severity 0.5, GHSA-p8p7-x288-28g6, CVE-2023-28155).
  - `growl` does not exist anywhere in the dataset, code, or report; it was an erroneous hallucination in the conversational completion message.
  - `reports/final_project_report.md` uses `request` exclusively across Sections 5.3, 10.2, and 10.3.
  - **Verdict:** Confirmed `request` belongs in the six-case analysis. Report text and figures are 100% consistent with the frozen evidence.

---

### 2.4 Investigation 4: Graph Topologies and Metrics Reconciliation

* **Query / Discrepancy:** Confirm exact node, edge, isolate, zero-in-degree, and component counts across all graph views.
* **Evidence Traced:**
  - `dataset_bundle/processed/graph_summary_report.csv`
  - `dataset_bundle/validation/dataset_manifest.json`
  - `dataset_bundle/processed/package_graph_metrics.csv`

#### Summary of Reconciled Topological Metrics

| Graph View | Nodes $|V|$ | Directed Edges $|E|$ | Isolates | Zero $k_{\text{in}}$ | Zero $k_{\text{out}}$ | Giant WCC | Giant SCC | Operational Scope |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Induced Runtime (Primary)** | **1,000** | **2,223** | **134** | **418** | **447** | **850 (85.0%)** | 2 (998 SCCs total) | 1,000 internal nodes, runtime `dependencies` only |
| **Induced All-Declarations (Sensitivity)** | **1,000** | **9,900** | **5** | **24** | **104** | **995 (99.5%)** | **785 (78.5%)** | 1,000 internal nodes; all 4 edge types (10,202 declarations) |
| **Runtime Full Citation** | **2,599** | **4,113** | **91** | — | — | **2,357 (90.7%)** | 2 (2,597 SCCs total) | 1,000 internal + 1,599 external dependencies |
| **All-Declarations Full** | **4,488** | **14,733** | **4** | — | — | **4,484 (99.9%)** | **785 (17.5%)** | 1,000 internal + 3,488 external dependencies (14,328 unique pairs) |

* **Report Discrepancy Found in Section 6.1 (Table of Graph Views):**
  - Section 6.1 incorrectly listed:
    - `Runtime Full Citation`: 2,751 nodes, 134 isolates, 2,601 WCC.
    - `All-Declarations Full`: 5,595 nodes, 5 isolates, 5,586 WCC.
  - **Verdict:** True verified values from `graph_summary_report.csv` are **2,599 nodes, 91 isolates, 2,357 WCC** (Runtime Full) and **4,488 nodes, 4 isolates, 4,484 WCC** (All-Declarations Full). Section 6.1 of the report must be updated to correct these two rows.

---

### 2.5 Investigation 5: Scholarly References Fact-Check

Each of the 12 bibliographic references in `reports/final_project_report.md` was verified against academic indexes (IEEE Xplore, ACM Digital Library, SpringerLink, USENIX, NIST, FIRST).

| # | Reported Citation | Status | Verified Bibliographic Truth & Corrections Required |
| :-: | :--- | :---: | :--- |
| **1** | Decan et al. (2018), *IEEE TSE*, 45(5), 493–510. DOI: `10.1109/TSE.2017.2789291` | **CORRECTION REQUIRED** | Published in *Empirical Software Engineering*, 24(1), 381–416 (2019). DOI: `10.1007/s10664-017-9589-y`. Title: *An Empirical Comparison of Dependency Network Evolution in Seven Software Packaging Ecosystems*. |
| **2** | Zimmermann et al. (2019), *USENIX Security 19*, pp. 995–1010. | **VERIFIED** | 100% accurate match. |
| **3** | Kula et al. (2018), *Empirical Software Engineering*, 23(1), 384–417. DOI: `10.1007/s10664-017-9521-5`. | **VERIFIED** | 100% accurate match. |
| **4** | Mell, Scarfone, & Roman (2006), *NIST IR 7435*. | **CORRECTION REQUIRED** | Published August 2007. Title: *The Common Vulnerability Scoring System (CVSS) and Its Applicability to Federal Agency Systems*. Third author is Sasha Romanosky (not Roman, S.). |
| **5** | FIRST (2019), *CVSS v3.1 Specification Document*. | **VERIFIED** | 100% accurate match. |
| **6** | Alfadel et al. (2021), *IEEE TSE*, 49(1), 374–394. DOI: `10.1109/TSE.2021.3130635`. | **CORRECTION REQUIRED** | Reported title and DOI are unindexed/hallucinated. Authors' actual peer-reviewed work on npm vulnerability discovery is: Alfadel, Costa, Shihab, & Adams (2023), *On the Discoverability of npm Vulnerabilities in Node.js Projects*, *ACM TOSEM*, 32(4), Article 86, pp. 1–29. DOI: `10.1145/3576039`. In-text narrative updated accordingly. |
| **7** | Prana et al. (2019), *Empirical Software Engineering*, 24(4), 1966–1996. DOI: `10.1007/s10664-018-9659-3`. | **VERIFIED** | 100% accurate match. |
| **8** | Cox et al. (2015), *ICSE 2015*, pp. 109–118. DOI: `10.1109/ICSE.2015.140`. | **VERIFIED** | 100% accurate match. |
| **9** | Page et al. (1999), *Stanford InfoLab Technical Report 1999-66*. | **VERIFIED** | 100% accurate match. |
| **10** | Jacobs et al. (2021), *ACM DTRAP*, 2(3), 1–17. DOI: `10.1145/3436242`. | **CORRECTION REQUIRED** | Accurate paper, but omitted co-author Michael Roytman and article number: Article 19, pp. 1–17. |
| **11** | Ohm et al. (2020), *DIMVA 2020*, Springer LNCS 12223, pp. 23–43. DOI: `10.1007/978-3-030-52683-2_2`. | **VERIFIED** | 100% accurate match. |
| **12** | OpenSSF (2021), *OSV Schema Specification v1.6.0*. | **VERIFIED** | 100% accurate match. |

---

## 3. Discrepancy Table

| Item | Context | Reported Value | Verified Truth | Evidence Path | Status / Resolution |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **D-01** | `hoek` Downstream Reach | 39 (in chat summary) | 9 (Runtime), 14 (All-Dec) | `downstream_impact.csv` | Report markdown had 9; chat summary statement corrected. |
| **D-02** | `ammo` Downstream Reach | 5 (in chat summary) | 1 (Runtime), 5 (All-Dec) | `downstream_impact.csv` | Report markdown had 1 (runtime); 5 is all-declarations reach. |
| **D-03** | Correlation M1 vs M5 | -0.0218 (in chat summary) | -0.0132 (M1 vs M5), -0.0218 (M1 vs M4) | `prioritization_pairwise_correlations.csv` | Report markdown had -0.0132; chat summary statement corrected. |
| **D-04** | 6th Positive Case Package | `growl` (in chat summary) | `request` (2.88.2, MODERATE) | `positive_case_ranking_comparison.csv` | Report markdown had `request`; chat summary statement corrected. |
| **D-05** | Runtime Full Node Count | 2,751 (Section 6.1) | 2,599 (1,000 int + 1,599 ext) | `graph_summary_report.csv` | Update Section 6.1 table in report. |
| **D-06** | Runtime Full Isolate Count | 134 (Section 6.1) | 91 | `graph_summary_report.csv` | Update Section 6.1 table in report. |
| **D-07** | Runtime Full Giant WCC | 2,601 (Section 6.1) | 2,357 (90.7%) | `graph_summary_report.csv` | Update Section 6.1 table in report. |
| **D-08** | All-Dec Full Node Count | 5,595 (Section 6.1) | 4,488 (1,000 int + 3,488 ext) | `graph_summary_report.csv` | Update Section 6.1 table in report. |
| **D-09** | All-Dec Full Isolate Count | 5 (Section 6.1) | 4 | `graph_summary_report.csv` | Update Section 6.1 table in report. |
| **D-10** | All-Dec Full Giant WCC | 5,586 (Section 6.1) | 4,484 (99.9%) | `graph_summary_report.csv` | Update Section 6.1 table in report. |
| **D-11** | Decan et al. Venue & DOI | *IEEE TSE*, `10.1109/TSE...` | *EMSE*, `10.1007/s10664-017-9589-y` | DOI Resolver / SpringerLink | Update Reference 1 in report. |
| **D-12** | Mell et al. Title & Author | CVSS v2.0, Roman, S., 2006 | NISTIR 7435, Romanosky, S., 2007 | NIST Publication Catalog | Update Reference 4 in report. |
| **D-13** | Alfadel et al. Title & DOI | Unindexed TSE title/DOI | *ACM TOSEM* 32(4), `10.1145/3576039` | ACM Digital Library | Update Reference 6 and line 71 narrative in report. |
| **D-14** | Jacobs et al. Authorship | Michael Roytman omitted | Jay Jacobs, Sasha Romanosky, Benjamin Edwards, Michael Roytman, Idris Adjerid | ACM Digital Library | Update Reference 10 in report. |

---

## 4. Unsupported or Ambiguous Claims Audit

1. **Open-World Assumption Integrity:**  
   The report clearly emphasizes that `NO_KNOWN_MATCH` does not imply confirmed safety. Section 3.2 and Section 11 explicitly uphold this distinction.
2. **Top-$k$ Saturation Beyond $k=6$:**  
   The report explicitly documents that at $k \in \{10, 25, 50, 100\}$, cutoff scores for M1 and M6 hit 0.0000, expanding tie-aware sets to all 1,000 packages. Any strict display ordering beyond position 6 relies purely on alphabetical sorting of package names and does not represent analytical discrimination.
3. **Induced Subgraph Scope vs. Ecosystem Generalization:**  
   The report maintains clear boundaries that all graph centrality metrics reflect the induced network of the 1,000 collected canonical npm packages, not the entire multi-million package npm registry.

---

## 5. Required Report Corrections

1. **Section 3.2 (Line 71):** Update in-text reference narrative for Alfadel et al. to reflect their published work on the discoverability of npm vulnerabilities in Node.js projects (*ACM TOSEM* 2023).
2. **Section 6.1 (Lines 162–163):** Replace uninduced full graph row metrics with verified values from `graph_summary_report.csv`:
   - Runtime Full Citation: 2,599 nodes, 4,113 edges, 91 isolates, 2,357 WCC.
   - All-Declarations Full: 4,488 nodes, 14,733 edges (14,328 unique pairs), 4 isolates, 4,484 WCC.
3. **Section 13 (References 1, 4, 6, 10):** Update bibliographic entries with verified titles, authors, years, venues, and DOIs.
4. **Typographical & Unicode Encoding:** Normalize Unicode en-dashes (`\u2013`) in page ranges to standard hyphens/en-dashes for robust rendering.

---

## 6. Figure Consistency Audit

- **`reports/figures/fig1_rank_correlation_matrix.svg`:** Plots exact matrix values from `prioritization_pairwise_correlations.csv` (M1 vs M4 = -0.02, M1 vs M5 = -0.01). **No regeneration needed.**
- **`reports/figures/fig2_alpha_sensitivity_sweep.svg`:** Plots exact values from `alpha_sensitivity_results.csv`. **No regeneration needed.**
- **`reports/figures/fig3_positive_cases_trajectory.svg`:** Plots exact coordinates and analytical ranks for `hoek`, `ammo`, `hapi`, `node-forge`, `urllib`, and `request`. **No regeneration needed.**

All figures remain fully consistent with the frozen evidence.
