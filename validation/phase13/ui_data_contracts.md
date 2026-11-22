# SentinelGraph Phase 13.0 — UI Data Contracts Specification

**Document Version:** 1.0.0  
**Phase:** 13.0 — End-to-End Application Readiness & MVP Planning  
**Repository:** `E:\SentinelGraph`  
**Classification:** Analytical Design & Data Architecture Contract  
**Target Application:** Streamlit Python-First SentinelGraph MVP

---

## 1. Executive Summary & Design Principles

This document establishes the formal data contracts between the SentinelGraph analytical core (`dataset_bundle/processed/` and `src/`) and the proposed user interface presentation layer.

### Core Architectural Principles
1. **Zero-Side-Effect Data Ingestion:** All UI data loaders are strictly read-only. Data is accessed via pre-generated CSV and GraphML artifacts. Under no circumstances does the UI trigger mutating pipeline functions (`run_pipeline`, `run_graph_construction`, `run_scoring_pipeline`, etc.).
2. **Deterministic UTF-8-SIG Decoding:** All baseline CSV files in SentinelGraph contain a UTF-8 Byte Order Mark (`\ufeff`). All loaders must enforce `encoding='utf-8-sig'` to prevent garbled column headers like `\ufeffpackage_name`.
3. **In-Memory Caching & Latency Budget:** All dataset reads are wrapped with Streamlit's `@st.cache_data` (for tabular DataFrames/dicts) and `@st.cache_resource` (for NetworkX graph instances). Total cold-start data loading latency is budgeted at $<1.5$ seconds; interactive warm-cache query latency is budgeted at $<15$ milliseconds.
4. **Academic & Scientific Integrity Enforced by Contract:** Null values, failed queries, and absence of vulnerability records have explicit type contracts. `NO_KNOWN_MATCH` is never aliased as `SAFE` or `SECURE`. Downstream reach is strictly labeled as *estimated topological reachability within the modeled 1,000-package closed-world graph*.

---

## 2. Global Data Dictionary & Shared Types

```python
from typing import Dict, List, Literal, Optional, TypedDict, Union

AssessmentStatus = Literal[
    "MATCHED_VULNERABILITY",
    "NO_KNOWN_MATCH",
    "QUERY_FAILED",
    "INCONCLUSIVE"
]

SeverityLevel = Literal["CRITICAL", "HIGH", "MODERATE", "LOW", "NONE", "UNKNOWN"]

ReachTier = Literal["Tier 0", "Tier 1", "Tier 2", "Tier 3", "Tier 4"]

CostModel = Literal["UNIFORM", "COMPLEXITY"]
SolverMethod = Literal["EXACT_ILP", "GREEDY", "RANKING_HEURISTIC"]
ObjectiveType = Literal["STRUCTURAL_MITIGATION", "VULNERABILITY_FIRST", "BALANCED_HYBRID"]
```

---

## 3. Screen-by-Screen Data Contracts

### 3.1 Screen 1: System Overview & Baseline KPIs

#### Primary Objective
Deliver high-level dashboard metrics, dataset population counts, vulnerability discovery distribution, graph topological health, and scientific integrity notices.

#### Consumed Production Artifacts
| Artifact Path | Format | Size | Rows | Refresh Cadence |
| :--- | :--- | :--- | :--- | :--- |
| `dataset_bundle/processed/collection_manifest.csv` | CSV | 180.8 KB | 1,002 | Static / Precomputed |
| `dataset_bundle/processed/vulnerability_assessments.csv` | CSV | 216.9 KB | 1,002 | Static / Precomputed |
| `dataset_bundle/processed/graph_summary_report.csv` | CSV | 0.8 KB | 6 | Static / Precomputed |
| `dataset_bundle/processed/graph_analytics_summary.csv` | CSV | 1.7 KB | 10 | Static / Precomputed |
| `dataset_bundle/processed/advisory_matches.csv` | CSV | 0.9 KB | 6 | Static / Precomputed |

#### Field Schema Contract (`OverviewKpiPayload`)
```python
class OverviewKpiPayload(TypedDict):
    # Population KPIs
    total_canonical_packages: int               # 1000
    total_dependency_edges_all: int             # 14733
    total_dependency_edges_runtime: int         # 2223 (induced runtime) / 4113 (runtime with external)
    total_graph_nodes_all: int                  # 4488 (includes uncollected external leaves)
    
    # Vulnerability Assessment Status Counts
    matched_vulnerability_count: int            # 6 (0.60%)
    no_known_match_count: int                   # 994 (99.20%)
    query_failed_count: int                     # 2 (0.20%)
    inconclusive_count: int                     # 0 (0.00%)
    
    # Graph Topology Metrics (Runtime Induced View)
    density_runtime: float                      # 0.002225
    largest_wcc_size: int                       # 985 (98.5% giant component)
    isolated_nodes_count: int                   # 15 (1.5%)
    max_in_degree: int                          # 72 (e.g. chalk/tslib)
    max_downstream_reach: int                   # 984 (topological cascade breadth)
    
    # Baseline Integrity Status
    baseline_commit_hash: str                   # '2c045c9'
    cryptographic_integrity_verified: bool      # True
```

#### UI Rendering Requirements & Integrity Banner
- **KPI Cards:** Display 4 primary metrics: Total Packages (1,000), Runtime Dependency Edges (2,223), Known Vulnerability Matches (6), Graph Giant Component (98.5%).
- **Mandatory Integrity Banner:**
  > **Scientific Integrity Notice:**  
  > In this canonical baseline of 1,000 popular npm packages (`dist-tags.latest`), exactly **6 package versions** (0.6%) matched published OSV advisories. The remaining **994 packages** (`NO_KNOWN_MATCH`) must **NOT** be interpreted as verified vulnerability-free. This reflects the high maintenance velocity of top packages and open-world advisory database coverage bounds. Two packages (`@types/inquirer` and `inquirer`) failed registry collection (`QUERY_FAILED`) and are strictly partitioned from negative results.

---

### 3.2 Screen 2: Dependency Graph Explorer

#### Primary Objective
Enable deep interactive exploration of package dependency trees, upstream direct dependencies, downstream direct dependents, transitive blast radius, and graph centrality rankings.

#### Consumed Production Artifacts
| Artifact Path | Format | Size | Rows | Refresh Cadence |
| :--- | :--- | :--- | :--- | :--- |
| `dataset_bundle/processed/dependency_graph_induced_runtime.graphml` | GraphML | 681.0 KB | 1,000 nodes, 2,223 edges | Cached Resource |
| `dataset_bundle/processed/package_graph_metrics.csv` | CSV | 255.9 KB | 1,000 | Static / Precomputed |
| `dataset_bundle/processed/dependency_edges.csv` | CSV | 1,522.0 KB | 14,733 | Static / Precomputed |
| `dataset_bundle/processed/downstream_impact.csv` | CSV | 202.9 KB | 1,000 | Static / Precomputed |

#### Field Schema Contract (`PackageNodeMetricsRecord`)
| Field Name | Type | Nullable | Description / Range |
| :--- | :--- | :--- | :--- |
| `package_name` | `string` | No | Unique npm package identifier (e.g., `chalk`, `express`, `hoek`) |
| `collected_version` | `string` | No | Exact semver version analyzed (e.g., `5.3.0`, `4.18.2`) |
| `is_scoped` | `boolean` | No | Whether package has `@scope/` prefix |
| `in_degree_runtime` | `integer` | No | Number of direct packages that depend on this package ($\ge 0$) |
| `out_degree_runtime` | `integer` | No | Number of direct dependencies required by this package ($\ge 0$) |
| `pagerank_runtime` | `float` | No | Normalized PageRank score ($0.0 \le pr \le 1.0$) |
| `betweenness_centrality_runtime` | `float` | No | Fraction of shortest paths traversing node ($0.0 \le bc \le 1.0$) |
| `downstream_dependents_count_runtime`| `integer` | No | Total transitive downstream reach / blast radius ($0 \le reach \le 999$) |
| `downstream_max_depth_runtime` | `integer` | No | Maximum chain length in downstream dependency subgraph |
| `vulnerability_assessment_status` | `string` | No | `MATCHED_VULNERABILITY`, `NO_KNOWN_MATCH`, `QUERY_FAILED` |
| `has_active_vulnerability` | `boolean` | No | True if matching positive advisory exists |
| `matched_advisories_count` | `integer` | No | Count of matched OSV advisories ($\ge 0$) |
| `matched_advisory_ids` | `string` | Yes | Pipe-delimited list of IDs (e.g., `GHSA-87jh-pv97-x778\|GHSA-vg55-5p7v-hx5f`) |

#### Subgraph Ego-Network Contract (`EgoNetworkPayload`)
```python
class EgoNetworkPayload(TypedDict):
    center_package: str
    direct_dependencies: List[str]     # Out-degree neighbors
    direct_dependents: List[str]       # In-degree neighbors
    reachability_tier: ReachTier       # Tier 0 (0), Tier 1 (1-5), Tier 2 (6-20), Tier 3 (21-50), Tier 4 (51+)
    subgraph_nodes: List[Dict[str, Union[str, float, int]]]
    subgraph_edges: List[Dict[str, str]]
```

#### Node Styling Rules for Graph Visualizer
- **Node Size:** Logarithmically scaled by `in_degree_runtime` or `pagerank_runtime`.
- **Node Color:**
  - `#D9381E` (Crimson Red): `has_active_vulnerability == True` (`MATCHED_VULNERABILITY`).
  - `#2E6B9E` (Deep Blue): `in_degree_runtime >= 20` (High-centrality structural backbone).
  - `#6C757D` (Slate Gray): Standard package node (`NO_KNOWN_MATCH`).
- **Edge Direction:** Directed arrows pointing from `source_package` (dependent) to `target_package` (dependency).

---

### 3.3 Screen 3: Vulnerability & Prioritization Explorer

#### Primary Objective
Display the 6 positive vulnerability matches, explore advisory evidence, compare risk prioritization models M1 through M8, provide interactive $\alpha$ re-weighting, and explain ranking tie-breaks.

#### Consumed Production Artifacts
| Artifact Path | Format | Size | Rows | Refresh Cadence |
| :--- | :--- | :--- | :--- | :--- |
| `dataset_bundle/processed/advisory_matches.csv` | CSV | 0.9 KB | 6 | Static / Precomputed |
| `dataset_bundle/processed/vulnerability_assessments.csv` | CSV | 216.9 KB | 1,002 | Static / Precomputed |
| `dataset_bundle/processed/package_prioritization_scores.csv` | CSV | 451.6 KB | 1,000 | Static / Precomputed |
| `dataset_bundle/processed/positive_case_ranking_comparison.csv` | CSV | 4.4 KB | 6 | Static / Precomputed |
| `dataset_bundle/processed/prioritization_pairwise_correlations.csv` | CSV | 10.2 KB | 64 | Static / Precomputed |
| `dataset_bundle/processed/prioritization_topk_comparison.csv` | CSV | 31.5 KB | 144 | Static / Precomputed |
| `dataset_bundle/processed/alpha_sensitivity_results.csv` | CSV | 3.7 KB | 11 | Static / Precomputed |

#### Field Schema Contract (`AdvisoryMatchDetail`)
| Field Name | Type | Value Range / Example |
| :--- | :--- | :--- |
| `package_name` | `string` | `hoek`, `ammo`, `hapi`, `node-forge`, `urllib`, `request` |
| `version` | `string` | `0.9.1`, `1.0.0`, `18.1.0`, `0.7.0`, `2.2.0`, `2.88.2` |
| `advisory_id` | `string` | `GHSA-87jh-pv97-x778`, `GHSA-m6fv-jmc7-4pcq`, etc. |
| `severity` | `string` | `HIGH`, `MODERATE`, `LOW`, `CRITICAL` |
| `summary` | `string` | Human-readable advisory title / vulnerability mechanism |
| `published_at` | `string` | ISO 8601 Timestamp |
| `aliases` | `string` | Comma-delimited CVE IDs (e.g., `CVE-2020-36604`) |
| `source_origin` | `string` | `OSV_GITHUB_ADVISORY` |

#### Prioritization Models Contract (M1–M8)
| Model ID | Model Name | Formula / Description | Core Use Case |
| :--- | :--- | :--- | :--- |
| **M1** | Vulnerability Severity Baseline | $S_{M1} = \text{MappedSeverity}(v)$ | Traditional CVE triage |
| **M2** | Runtime PageRank Baseline | $S_{M2} = \text{PercentileRank}(\text{PR})$ | Pure topological centrality |
| **M3** | Runtime In-Degree Baseline | $S_{M3} = \text{PercentileRank}(\text{InDeg})$ | Direct dependent count |
| **M4** | Runtime Downstream Reach Baseline | $S_{M4} = \text{PercentileRank}(\text{Reach})$ | Full downstream blast radius |
| **M5** | Runtime Composite Exposure Baseline | $S_{M5} = 0.4 \cdot \text{PR} + 0.3 \cdot \text{InDeg} + 0.3 \cdot \text{Reach}$ | Graph structural exposure index |
| **M6** | Gated Remediation Triage | $S_{M6} = S_{M1} \cdot S_{M5}$ | Vuln-gated structural impact |
| **M7** | Additive Attack-Surface Hybrid | $S_{M7} = \alpha \cdot S_{M1} + (1-\alpha) \cdot S_{M5}$ | Balanced remediation triage |
| **M8** | All-Declarations Sensitivity Model | $S_{M8} = \alpha \cdot S_{M1} + (1-\alpha) \cdot S_{M5}^{\text{all}}$ | Full manifest boundary test |

#### Dynamic Interaction Contract
- **Interactive $\alpha$ Slider:** $\alpha \in [0.0, 1.0]$ with step $0.05$. When manipulated, UI invokes `calculate_prioritization_scores(records, alpha=selected_alpha)` entirely in-memory using cached metrics, recomputing $M7$ scores and fractional ranks within $<10$ ms.
- **Tie-Breaking Explanation Tool:** When the user inspects Top-$K$ (e.g. $K=10$), the contract specifies both `top_k_strict` ($K$ items) and `top_k_expanded` (all items sharing cutoff score). In M1, 994 packages have score $0.0$, making top-10 tie-breaking expanded size 1,000. In M6, 994 packages have score $0.0$, expanding to 1,000. In M7, the graph component breaks ties cleanly among non-vulnerable packages.

---

### 3.4 Screen 4: What-If Simulation Analysis

#### Primary Objective
Display the recorded results of the 15 production cascade simulation scenarios, visualize structural topology deltas, and provide an optional read-only in-memory sandbox for ad-hoc node removals without disk writes.

#### Consumed Production Artifacts
| Artifact Path | Format | Size | Rows | Refresh Cadence |
| :--- | :--- | :--- | :--- | :--- |
| `dataset_bundle/processed/simulation/simulation_scenarios.csv` | CSV | 2.4 KB | 15 | Static / Precomputed |
| `dataset_bundle/processed/simulation/simulation_results.csv` | CSV | 2.4 KB | 15 | Static / Precomputed |
| `dataset_bundle/processed/simulation/simulation_affected_nodes.csv` | CSV | 181.0 KB | 2,089 | Static / Precomputed |
| `dataset_bundle/processed/counterfactual/counterfactual_scenarios.csv` | CSV | 2.2 KB | 15 | Static / Precomputed |
| `dataset_bundle/processed/counterfactual/counterfactual_comparison_results.csv`| CSV | 9.8 KB | 15 | Static / Precomputed |
| `dataset_bundle/processed/counterfactual/counterfactual_package_deltas.csv` | CSV | 357.7 KB | 2,089 | Static / Precomputed |

#### Field Schema Contract (`SimulationScenarioResultRecord`)
| Field Name | Type | Value Range / Unit | Description |
| :--- | :--- | :--- | :--- |
| `scenario_id` | `string` | `SCEN-01` to `SCEN-15` | Unique scenario identifier |
| `graph_view` | `string` | `runtime_induced` | Modeled graph perspective |
| `scenario_type` | `string` | `NODE_REMOVAL`, `EDGE_REMOVAL` | Intervention operator applied |
| `baseline_nodes` | `integer` | 1,000 | Pre-intervention node count |
| `baseline_edges` | `integer` | 2,223 | Pre-intervention edge count |
| `baseline_largest_wcc_size` | `integer` | 985 | Pre-intervention giant component |
| `post_nodes` | `integer` | 999 (for node removals) | Post-intervention node count |
| `post_edges` | `integer` | Post-intervention edge count |
| `delta_nodes` | `integer` | $-1$ or $0$ | Change in graph nodes |
| `delta_edges` | `integer` | Negative integer | Direct and cascade edges severed |
| `delta_isolates` | `integer` | $\ge 0$ | New isolated packages created |
| `delta_wcc_count` | `integer` | $\ge 0$ | Component fragmentation delta |
| `delta_largest_wcc_size` | `integer` | Negative integer | Fragmentation of giant component |
| `affected_nodes_count` | `integer` | $0 \le n \le 1000$ | Packages experiencing reachability shifts |
| `execution_status` | `string` | `SUCCESS` | Verification execution status |

#### Interactive What-If Sandbox Contract (Optional In-Memory Mode)
```python
def run_in_memory_whatif(
    target_package: str,
    base_graph: nx.DiGraph
) -> Dict[str, Any]:
    """
    Contract for dynamic node-removal simulation.
    Operates strictly on an in-memory deep copy of base_graph.
    No file I/O or pipeline execution permitted.
    """
    cloned_g = base_graph.copy()
    if target_package not in cloned_g:
        return {"error": f"Package '{target_package}' not found in canonical graph."}
    
    # Compute in-memory deltas
    pre_nodes = cloned_g.number_of_nodes()
    pre_edges = cloned_g.number_of_edges()
    cloned_g.remove_node(target_package)
    post_nodes = cloned_g.number_of_nodes()
    post_edges = cloned_g.number_of_edges()
    
    return {
        "target_package": target_package,
        "delta_nodes": post_nodes - pre_nodes,
        "delta_edges": post_edges - pre_edges,
        "status": "COMPUTED_IN_MEMORY_EPHEMERAL"
    }
```

---

### 3.5 Screen 5: Remediation Optimization & Pareto Tradeoffs

#### Primary Objective
Expose precomputed multi-objective optimization solutions, compare solver methods (Exact ILP vs Greedy vs M7 Heuristic), visualize budget sensitivity curves, and explain candidate remediation tradeoffs.

#### Consumed Production Artifacts
| Artifact Path | Format | Size | Rows | Refresh Cadence |
| :--- | :--- | :--- | :--- | :--- |
| `dataset_bundle/processed/optimization/optimization_solutions.csv` | CSV | 3.8 KB | 16 | Static / Precomputed |
| `dataset_bundle/processed/optimization/optimization_selected_actions.csv` | CSV | 4.9 KB | 44 | Static / Precomputed |
| `dataset_bundle/processed/optimization/optimization_budget_sensitivity.csv` | CSV | 3.8 KB | 32 | Static / Precomputed |
| `dataset_bundle/processed/optimization/optimization_candidates.csv` | CSV | 3.3 KB | 12 | Static / Precomputed |
| `dataset_bundle/processed/optimization/optimization_method_comparison.csv` | CSV | 1.6 KB | 8 | Static / Precomputed |

#### Field Schema Contract (`OptimizationSolutionRecord`)
| Field Name | Type | Value Range / Unit | Description |
| :--- | :--- | :--- | :--- |
| `solution_id` | `string` | `SOL-01` to `SOL-16` | Unique solution run ID |
| `method` | `string` | `EXACT_ILP`, `GREEDY`, `RANKING_M7` | Algorithmic solver utilized |
| `objective_type` | `string` | `STRUCTURAL_MITIGATION`, `BALANCED` | Mathematical objective optimized |
| `cost_model` | `string` | `UNIFORM`, `COMPLEXITY` | Cost allocation function |
| `budget` | `float` | $1.0, 2.0, 3.0, 4.0, 5.0, 10.0$ | Permitted remediation expenditure |
| `total_cost` | `float` | $\le \text{budget}$ | Actual cost of selected action bundle |
| `budget_utilized` | `float` | Percentage ($0.0 \le u \le 100.0$) | Budget consumption efficiency |
| `actions_selected_count`| `integer` | Count of actions | Number of remediation actions funded |
| `selected_action_ids` | `string` | Semicolon-delimited action IDs | e.g., `ACT-01;ACT-04;ACT-09` |
| `objective_value` | `float` | Numerical score | Objective function score achieved |
| `reach_mitigated_total`| `integer` | Reach reduction count | Aggregate downstream reach mitigated |
| `packages_reach_reduced`| `integer` | Package count | Distinct packages benefiting from reach drop |
| `positive_advisories_addressed` | `integer` | $0 \le n \le 6$ | Known-positive packages remediated |
| `solver_status` | `string` | `OPTIMAL`, `FEASIBLE` | Solver termination status |
| `computation_time_ms` | `float` | Milliseconds | Solver execution latency |

#### Field Schema Contract (`SelectedActionRecord`)
| Field Name | Type | Description |
| :--- | :--- | :--- |
| `solution_id` | `string` | Solution identifier referencing `optimization_solutions.csv` |
| `action_id` | `string` | Candidate action identifier (e.g., `ACT-01`, `ACT-02`) |
| `action_type` | `string` | `PACKAGE_REMOVAL`, `EDGE_SEVERANCE`, `PATCH_UPGRADE` |
| `target_entity` | `string` | Package name or edge pair (`hoek`, `chalk -> ansi-styles`) |
| `cost_allocated` | `float` | Modeled engineering effort cost ($1.0, 1.5, \dots$) |
| `vulnerability_status`| `string` | `MATCHED_VULNERABILITY` or `NO_KNOWN_MATCH` |
| `severity` | `string` | Advisory severity or `NONE` |
| `standalone_reach_mitigated` | `integer` | Independent reach reduction without synergy |
| `selection_order` | `integer` | Order in which solver added action ($1, 2, \dots$) |

#### Academic Limitations Disclaimer Contract
The UI must render the following notice on Screen 5:
> **Hypothetical Modeling Disclaimer:**  
> The remediation costs ($1.0$ unit uniform, complexity heuristics) and mitigation benefits displayed on this screen represent mathematical optimization over a frozen graph model. They do not represent completed code refactoring, breaking change verification, or verified operational remediation in live software projects.

---

## 4. Error Handling, Validation, and Defensive Data Policies

### 4.1 Missing File / Schema Deviation Resilience
- If any precomputed CSV file is missing or contains missing headers, the data loader must raise a typed `DatasetSchemaError` caught by the UI, displaying an informative Streamlit alert:
  ```python
  st.error("⚠️ Data Artifact Error: dataset_bundle/processed/package_graph_metrics.csv is unavailable or malformed. Please verify the frozen dataset baseline.")
  ```
- No screen may crash with unhandled tracebacks or `KeyError` exceptions.

### 4.2 Malformed Input & Injection Prevention
- Package search inputs must be strictly matched against the canonical 1,000 package name whitelist (`seed_packages_1000.json`).
- Path traversal sequences (`../`, `..\\`, absolute drive letters) in user queries must be rejected immediately at the service boundary.
- All rendered package metadata and advisory summaries must be sanitized to prevent markdown injection or cross-site scripting.

### 4.3 Null & Inconclusive Data Handling
- Where metrics are non-applicable (e.g. betweenness centrality on disconnected isolates or advisory IDs for `NO_KNOWN_MATCH`), values must be displayed as an explicit dash (`—`) or `N/A`, never manufactured as `0.0` if that implies a misleading quantitative measurement.
