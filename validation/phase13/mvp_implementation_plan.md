# SentinelGraph Phase 13.0 — MVP Implementation Plan

**Document Version:** 1.0.0  
**Phase:** 13.0 — End-to-End Application Readiness & MVP Planning  
**Repository:** `E:\SentinelGraph`  
**Classification:** Software Architecture & Implementation Blueprint  
**Target Framework:** Python 3.11 + Streamlit

---

## 1. Executive Summary & Application Scope

The objective of the SentinelGraph Minimum Viable Product (MVP) is to deliver an interactive, demonstrable, and academically rigorous graphical interface for the SentinelGraph software supply chain risk analytics platform.

The existing repository has accomplished:
- Ingestion and normalization of 1,000 canonical npm package versions (`dist-tags.latest`).
- Exact version matching against Google OSV vulnerability advisories (6 matched vulnerabilities, 994 negative matches, 2 collection failures).
- Large-scale graph construction (2,223 runtime edges; 14,733 all-declaration edges) and metric calculations (PageRank, In-Degree, Downstream Reach).
- Risk prioritization across models M1 through M8 with tie-breaking and rank correlation evaluations.
- 15 validated cascade simulation scenarios, causal counterfactual analyses, and multi-objective remediation optimizations.

**This MVP application will NOT rewrite or re-execute any of these analytical pipelines.** Instead, it provides a performant, modular, Python-first presentation layer built on **Streamlit**, consuming precomputed, cryptographically verified analytical artifacts with $<1.5\text{ s}$ cold-start loading and $<15\text{ ms}$ interactive response times.

---

## 2. Architectural Blueprint & Layered System Design

### 2.1 Multi-Layer Architecture Diagram

```
+-----------------------------------------------------------------------------------+
|                            PRESENTATION LAYER (Streamlit UI)                      |
|  +----------------+  +-------------------+  +------------------+  +-------------+ |
|  | 1. Overview    |  | 2. Dependency     |  | 3. Vulnerability |  | 4. What-If  | |
|  |    Dashboard   |  |    Explorer       |  |    & Ranking     |  |    & Opt    | |
|  +----------------+  +-------------------+  +------------------+  +-------------+ |
+-----------------------------------------------------------------------------------+
                                         │
                                         ▼
+-----------------------------------------------------------------------------------+
|                        SERVICE & DATA ACCESS LAYER (src/ui/)                      |
|  • DataLoader (@st.cache_data / @st.cache_resource)                              |
|  • GraphQueryService (Subgraph extraction, neighborhood ego-networks)            |
|  • DynamicScoringService (In-memory alpha sweeping & top-k tie-breaking)         |
|  • InputValidator (Whitelist enforcement, path traversal defense)                 |
+-----------------------------------------------------------------------------------+
                                         │
                                         ▼
+-----------------------------------------------------------------------------------+
|                         CORE DOMAIN REUSE (Read-Only)                             |
|  • src/graph/graph_analytics.py   (compute_reversed_downstream_reach, tiers)     |
|  • src/scoring/risk_prioritizer.py (calculate_prioritization_scores, top_k)      |
|  • src/scoring/evaluator.py        (spearman_rho, kendall_tau_b)                 |
|  • src/simulation/simulation_engine.py (simulate_node_removal in-memory)          |
|  • src/schemas/common.py          (Typed dataclasses & Enums)                     |
+-----------------------------------------------------------------------------------+
                                         │
                                         ▼
+-----------------------------------------------------------------------------------+
|                         FROZEN DATA LAYER (Filesystem)                            |
|  • dataset_bundle/processed/*.csv       (32 analytical datasets)                  |
|  • dataset_bundle/processed/*.graphml   (4 NetworkX directed graph models)        |
|  • reports/figures/*.svg               (Publication-quality SVG visualizations)   |
+-----------------------------------------------------------------------------------+
```

### 2.2 Layer Separation Guarantees
1. **Zero Pipeline Mutation:** The UI layer has no import or call dependencies on `run_pipeline`, `run_graph_construction`, `run_scoring_pipeline`, `OsvCollector.download_archive`, or `export_artifacts`.
2. **Encapsulated Data Loading:** All file reading logic resides exclusively in `src/ui/data_loader.py`. UI view scripts never issue raw file open calls.
3. **Pure Functional In-Memory Operations:** Any interactive computation (such as adjusting the $\alpha$ risk weighting parameter or testing hypothetical node dropouts) operates strictly in-memory on immutable data copies.

---

## 3. Directory Layout & Proposed Code Organization

The UI will be organized cleanly within a dedicated `src/ui/` module and an entry point `app.py` at the repository root:

```
E:\SentinelGraph\
├── app.py                           # Application entrypoint & sidebar navigation
├── src\
│   └── ui\
│       ├── __init__.py              # UI package marker
│       ├── data_loader.py           # Cached dataset & graph loaders (@st.cache_data)
│       ├── formatting.py            # Badges, metric cards, scientific disclaimer helpers
│       ├── graph_visualizer.py      # Subgraph ego-network rendering (HTML/SVG/PyVis)
│       └── views\
│           ├── __init__.py
│           ├── view_overview.py     # Screen 1: Dashboard KPIs & Integrity
│           ├── view_dependencies.py # Screen 2: Dependency Graph Explorer
│           ├── view_prioritization.py# Screen 3: Vulnerability & Prioritization Explorer
│           ├── view_simulation.py   # Screen 4: What-If Simulation Analysis
│           └── view_optimization.py # Screen 5: Remediation Optimization
├── tests\
│   └── ui\
│       ├── __init__.py
│       ├── test_data_loader.py      # Verifies read-only caching and UTF-8-SIG parsing
│       └── test_ui_smoke.py         # Headless Streamlit AppTest execution
```

---

## 4. Screen-by-Screen Specification & User Interactions

### 4.1 Screen 1: Overview Dashboard & Analytical Health

#### UI Layout & Components
- **Header:** Title *"SentinelGraph Software Supply Chain Intelligence Platform"*, version info, and cryptographic baseline verification badge (`2c045c9`).
- **Top Metrics Row (KPI Cards):**
  - **Analyzed Packages:** `1,000` (Canonical npm `dist-tags.latest`).
  - **Runtime Dependency Edges:** `2,223` (Direct runtime invocation links).
  - **Verified Vulnerability Matches:** `6` (0.60% positive rate).
  - **Giant Component Coverage:** `98.5%` (985 packages connected in giant WCC).
- **Scientific Integrity Banner (Warning Callout):**
  - Text explaining that `NO_KNOWN_MATCH` ($n=994$) represents *absence of published advisories in current OSV feeds*, not guaranteed absence of vulnerabilities.
  - Distinguishes 2 failed ingestion packages (`@types/inquirer`, `inquirer`) as `QUERY_FAILED`.
- **Visual Distribution Grid (Two Columns):**
  - *Left Column:* In-degree and Out-degree percentile distribution table (p25, median, p75, p90, max).
  - *Right Column:* Pre-rendered publication figure `reports/figures/fig1_rank_correlation_matrix.svg`.

---

### 4.2 Screen 2: Dependency Graph Explorer

#### UI Layout & Components
- **Search & Selection Control:**
  - Searchable dropdown / text input with fuzzy auto-complete across the 1,000 package names.
  - Quick-select pills for key structural packages (`chalk`, `express`, `tslib`, `lodash`, `hoek`).
- **Package Intelligence Card:**
  - Package name, collected version, scope status.
  - Vulnerability Status Badge: Crimson `MATCHED_VULNERABILITY` or Slate `NO_KNOWN_MATCH`.
  - Topological Centrality Metrics: In-Degree, Out-Degree, PageRank score & rank, Betweenness Centrality, Downstream Reach count (transitive dependents) & Max Depth.
  - Reachability Tier Badge (`Tier 0` to `Tier 4`).
- **Ego-Network Visualization Canvas:**
  - Interactive direct neighborhood visualization (1-hop or 2-hop radius).
  - Node color by vulnerability status; node size proportional to in-degree.
- **Dependency Lists (Tabbed View):**
  - *Tab A — Upstream Dependencies ($N_{\text{out}}$):* Table of packages required by the selected package.
  - *Tab B — Downstream Dependents ($N_{\text{in}}$):* Table of packages that rely on the selected package.
  - *Tab C — Transitive Blast Radius:* Full downstream cascade tree.

---

### 4.3 Screen 3: Vulnerability & Prioritization Explorer

#### UI Layout & Components
- **Positive Case Spotlight (6 Packages):**
  - Prominent interactive table of the 6 positive packages: `hoek`, `ammo`, `hapi`, `node-forge`, `urllib`, `request`.
  - Detail drawer/expander showing Advisory ID, CVE aliases, severity rating, affected range, and advisory summary.
- **Model Comparison & Triage Engine:**
  - Model selector allowing side-by-side comparison of M1 (Vulnerability Severity), M5 (Graph Composite Exposure), M6 (Gated Multiplier), and M7 (Additive Hybrid).
  - **Interactive $\alpha$ Slider:** $\alpha \in [0.0, 1.0]$, default $0.5$. Adjusting the slider instantly recalculates $M7$ scores dynamically:
    $$S_{M7} = \alpha \cdot S_{M1} + (1 - \alpha) \cdot S_{M5}$$
    Displaying the updated top-25 ranking with zero disk recomputation.
- **Tie-Breaking Explanation Panel:**
  - Clarifies why M1 and M6 suffer from tie saturation (994 packages tied at score 0.0), whereas M7 and M5 provide granular discrimination.
  - Interactive top-$K$ selector ($K \in \{10, 25, 50, 100\}$) displaying strict vs expanded set sizes.
- **Correlations & Sensitivity:**
  - Pre-rendered SVG charts: `reports/figures/fig2_alpha_sensitivity_sweep.svg` and `reports/figures/fig3_positive_cases_trajectory.svg`.

---

### 4.4 Screen 4: What-If Simulation Analysis

#### UI Layout & Components
- **Scenario Selector:**
  - Dropdown covering the 15 production-validated scenarios (`SCEN-01` to `SCEN-15`).
  - Filter by scenario type: `High-Centrality Node Removal`, `Positive Vulnerability Remediation`, `Bridge Edge Severance`.
- **Comparative Impact Card:**
  - Pre-intervention vs Post-intervention metrics:
    - $\Delta$ Nodes, $\Delta$ Edges, $\Delta$ Isolated Packages.
    - Giant Component fragmentation ($\Delta \text{WCC Size}$).
    - Aggregate Downstream Reach mitigated.
- **Affected Packages Table:**
  - Searchable table of packages experiencing reachability shifts, showing `pre_reach`, `post_reach`, and `delta_downstream_reach`.
- **Optional In-Memory Sandbox:**
  - Allows the user to select any arbitrary package to simulate hypothetical removal on an in-memory graph copy, returning instant $\Delta \text{Edges}$ and isolate deltas without touching the filesystem.
- **Hypothetical Disclaimer:**
  - Explicit notification that cascades represent modeled topological disruptions under closed-world assumptions.

---

### 4.5 Screen 5: Remediation Optimization & Pareto Tradeoffs

#### UI Layout & Components
- **Optimization Solutions Grid:**
  - Solutions table from `optimization_solutions.csv` comparing `EXACT_ILP`, `GREEDY`, and `RANKING_M7`.
  - Budget selector: $B \in \{1.0, 2.0, 3.0, 4.0, 5.0, 10.0\}$.
  - Cost model selector: `UNIFORM` ($1.0$ unit per action) vs `COMPLEXITY` (degree-weighted).
- **Selected Actions Drilldown:**
  - Table of funded actions for the chosen solution: Action ID, Target Package/Edge, Action Type, Cost Allocated, Standalone Reach Mitigated.
- **Pareto Tradeoff & Budget Sensitivity:**
  - Interactive or tabular view of `optimization_budget_sensitivity.csv` showing diminishing marginal returns as budget increases.
- **Engineering Reality Disclaimer:**
  - Explains that optimization costs represent modeled heuristic proxies rather than empirical developer refactoring hours.

---

## 5. Technical Dependencies & Environment Compatibility

### 5.1 Existing Virtual Environment Baseline
- **Python:** 3.11.9
- **Installed Packages:**
  - `networkx==3.6.1`
  - `packaging==26.3`
  - `PyYAML==6.0.3`
  - `semver==3.1.0`
  - Standard library: `csv`, `json`, `math`, `pathlib`, `typing`, `dataclasses`, `collections`.

### 5.2 Required Dependency Additions for MVP
To implement this MVP in Phase 14, only the following lightweight additions are required:

| Package | Recommended Version | Size / Footprint | Purpose |
| :--- | :--- | :--- | :--- |
| `streamlit` | `1.38.0+` | ~35 MB | Web UI framework, reactive widgets, caching |
| `pandas` | `2.2.2+` | ~15 MB | Fast tabular data structures and filtering for Streamlit |
| `pyvis` (Optional) | `0.3.2` | < 1 MB | Interactive HTML/JavaScript graph network visualizer |

*Note: In accordance with Phase 13.0 safeguards, no packages are installed and `requirements.txt` is NOT modified during this planning phase.*

---

## 6. Performance, Latency Budget & Caching Strategy

```
+───────────────────────────+──────────────────────+────────────────────────+
| Operation                 | Target Latency       | Implementation Strategy|
+───────────────────────────+──────────────────────+────────────────────────+
| Cold-start app launch     | < 1.5 seconds        | Parallel file loading  |
| GraphML model load        | < 0.4 seconds        | @st.cache_resource     |
| 32 CSV artifact loads     | < 0.2 seconds total  | @st.cache_data         |
| Package search / filter   | < 5 milliseconds     | In-memory DataFrame    |
| Dynamic alpha re-scoring  | < 10 milliseconds    | In-memory pure Python  |
| In-memory node removal    | < 25 milliseconds    | Graph copy & local BFS |
+───────────────────────────+──────────────────────+────────────────────────+
```

### 6.1 Streamlit Caching Primitives
- `@st.cache_data`: Applied to CSV reader functions in `data_loader.py`. Tabular datasets are deserialized once and stored in memory.
- `@st.cache_resource`: Applied to `nx.read_graphml()`. The directed graph object is retained in memory across user sessions, avoiding redundant XML parsing.

---

## 7. Security, Input Sanitization & Defensive Boundaries

1. **Strict Package Whitelist Validation:** User search inputs are validated against the 1,000 package list. Unrecognized strings return an empty-state message without query propagation.
2. **Path Traversal Defense:** No user input is concatenated into file system paths. All loaded artifacts use hardcoded, repository-relative paths resolved via `REPO_ROOT / 'dataset_bundle' / 'processed' / ...`.
3. **No Shell / Subprocess Execution:** The UI layer never executes `os.system()`, `subprocess.Popen()`, or shell commands.
4. **Data Isolation:** Raw API tokens, raw OSV JSON archives (100+ MB), and machine-specific file paths are excluded from UI display.

---

## 8. Staged Implementation Plan (Phase 14 Readiness)

### Phase 14.1 — Foundation & Data Access Layer
- Add `streamlit` and `pandas` to environment.
- Implement `src/ui/data_loader.py` with `@st.cache_data` and UTF-8-SIG decoding.
- Create unit tests verifying all 36 artifacts load cleanly without schema errors.

### Phase 14.2 — Core Explorer Screens (Screens 1 & 2)
- Build `app.py` navigation framework.
- Implement Screen 1 (`view_overview.py`) with KPI cards, distributions, and integrity banner.
- Implement Screen 2 (`view_dependencies.py`) with package search, centrality cards, and neighbor tabs.

### Phase 14.3 — Vulnerability & Risk Prioritization (Screen 3)
- Implement Screen 3 (`view_prioritization.py`) with 6 positive package drawer, M1-M8 comparative table, and interactive $\alpha$ slider.
- Embed SVG correlation and trajectory figures.

### Phase 14.4 — Simulation & Optimization Views (Screens 4 & 5)
- Implement Screen 4 (`view_simulation.py`) displaying precomputed 15 scenarios and affected nodes.
- Implement Screen 5 (`view_optimization.py`) displaying Pareto frontiers and remediation actions.

### Phase 14.5 — Automated UI Testing & Final Verification
- Write headless Streamlit `AppTest` regression suite.
- Verify zero production file mutations during full test runs.
- Final user demonstration and deployment documentation.
