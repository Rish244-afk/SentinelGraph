# SentinelGraph — Phase 6.0: Simulation Engine Design Specification

**Project Title:** Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization  
**Phase:** 6.0 — Simulation Engine Design and Implementation  
**Status:** Approved Specification  
**Date:** 2026-10-17  
**Artifact Path:** `validation/phase6_simulation_design.md`  

---

## 1. Executive Overview

Phase 6.0 introduces the **SentinelGraph Simulation Engine**, a reproducible, deterministic counterfactual evaluation module designed to simulate hypothetical structural interventions on software dependency graphs.

Modern software security tools typically report vulnerability presence and recommend updates without modeling how removing a package or severing a dependency edge reshapes the overall topology of the software supply chain. The SentinelGraph Simulation Engine enables security engineers and researchers to ask *what-if* questions:
- *What is the systemic structural impact if a vulnerable package is completely eliminated from the dependency network?*
- *How much downstream exposure is mitigated if a specific high-blast-radius dependency edge is decoupled?*
- *Does severing an edge break connected components or isolate transitive dependents?*

This document defines the simulation engine's architectural principles, formal graph semantics, scenario types, input/output schemas, error-handling conventions, and testing protocol before implementation code is written.

---

## 2. Verified Graph Orientation and Semantics

Prior to designing simulation operations, the physical graph representations and serialization artifacts in SentinelGraph were inspected and verified against `src/graph/graph_builder.py`, `src/graph/graph_analytics.py`, and the frozen GraphML files (`dataset_bundle/processed/`).

### 2.1 Edge Orientation Convention
In all SentinelGraph graph representations:
$$\text{Directed Edge } A \longrightarrow B$$
signifies that **package $A$ declares a dependency on package $B$**.

- **Out-Degree ($k_{\text{out}}$):** The number of immediate dependencies that package $A$ declares upon other packages.
- **In-Degree ($k_{\text{in}}$):** The number of packages that declare an immediate dependency upon package $B$ (client citations).
- **Upstream vs. Downstream Terminology:**
  - In software supply chain engineering, package $B$ is an *upstream provider*, and package $A$ is a *downstream consumer*.
  - A vulnerability originating in package $B$ propagates *downstream* to package $A$.
  - Therefore, to find the **downstream blast radius** (potential dependents) of package $B$, one must traverse the graph in reverse (following $B \longrightarrow A$ in the reversed graph $G^{\text{rev}}$).
  - Traversal is implemented via Breadth-First Search (BFS) on $G^{\text{rev}}$:
    - **Cycle-Safe:** Managed via a `visited` set to guarantee termination on directed cycles.
    - **Self-Excluded:** The origin package $B$ is strictly excluded from its downstream dependent count ($R_{\text{down}}(B) = |V_{\text{visited}}| - 1$).
    - **Direct Dependents:** Immediate predecessors of $B$ in $G$ ($\text{Pred}(B)$), equivalent to immediate neighbors in $G^{\text{rev}}$.

### 2.2 Node Representation and Granularity
- **Node Identifier:** The node identifier in NetworkX and GraphML is the canonical lowercase package name (e.g., `'hoek'`, `'ammo'`, `'@commitlint/load'`).
- **Package Versions vs. Package Entities:**
  - Graph nodes represent **package-level entities** within the npm ecosystem.
  - Each node contains metadata attributes, including `collected_version` (the canonical version resolved via npm `dist-tags.latest`), `in_collected_1000` (boolean), and `is_scoped` (boolean).
  - **Important Architectural Constraint:** Nodes do **not** represent exact, co-installed dependency instances in a localized application `package-lock.json`. Simulated package removal models the architectural elimination of the package entity from the ecosystem subgraph, not a local package-manager uninstall command.
- **Declared Version Ranges:**
  - Edge attributes store `declared_version_range` (e.g., `'^14.0.0'`), `source_version`, and `dependency_type` (`dependencies`, `devDependencies`, `peerDependencies`, `optionalDependencies`).
  - Declared ranges are semver compatibility specifications recorded at collection time, **not** dynamic dependency solver resolutions.

---

## 3. Simulation Engine Architecture and Semantics

The simulation engine is implemented under `src/simulation/` with pure Python 3.11+ and standard NetworkX.

### 3.1 Core Simulation Principles

1. **Strict Graph Isolation:**
   Every simulation scenario must operate on an isolated deep copy of the baseline graph:
   $$G_{\text{scenario}} = G_{\text{baseline}}.\text{copy}()$$
   Under no circumstances shall any baseline graph artifact or in-memory graph instance be modified in place.
2. **Deterministic Reproducibility:**
   Identical input graphs and scenario definitions must produce byte-for-byte identical output metrics, affected-node sets, and deltas across multiple runs on any platform.
3. **Explicit Precondition Enforcement:**
   Interventions on nonexistent entities must fail loudly and informatively:
   - Attempting to remove an unknown node raises `NodeNotFoundError(f"Node '{node}' does not exist in graph '{graph_view}'")`.
   - Attempting to remove an unknown edge raises `EdgeNotFoundError(f"Directed edge '{u}' -> '{v}' does not exist in graph '{graph_view}'")`.
   - Unknown scenario types raise `InvalidScenarioError`.
4. **Decoupled Graph Views:**
   Simulations must clearly specify whether they are executing on the primary baseline (**Induced Runtime Graph**, `dependency_graph_induced_runtime.graphml`) or the secondary sensitivity comparison (**Induced All-Declarations Graph**, `dependency_graph_induced.graphml`).
5. **Parallel Edge Handling:**
   - In simple directed graphs (`DiGraph`), at most one edge exists between $u$ and $v$. Removing $(u, v)$ removes the unique dependency link.
   - In multigraphs (`MultiDiGraph`), parallel edges can exist across declaration types (e.g., both `dependencies` and `devDependencies`). The simulation engine must support:
     - `remove_all_parallel=True` (default): removes all parallel edges from $u$ to $v$.
     - `dependency_type='...'`: removes only edges matching the specified declaration type.

---

## 4. Scenario Types and Mathematical Formulations

The engine supports two fundamental structural intervention primitives:

### 4.1 Scenario 1: Hypothetical Package-Node Removal (`NODE_REMOVAL`)
Simulates the total elimination of package $v^* \in V$ from the dependency network (e.g., complete deprecation, unpublishing, or complete internal replacement).

**Graph Mutation:**
$$V' = V \setminus \{v^*\}$$
$$E' = E \setminus \{(u, v) \in E \mid u = v^* \lor v = v^*\}$$

**Structural Consequences:**
- All $k_{\text{out}}(v^*)$ outgoing edges are severed.
- All $k_{\text{in}}(v^*)$ incoming client dependency edges are severed.
- Direct dependents of $v^*$ lose an upstream supplier.
- Connected components (WCC) may fragment into smaller components or create new isolated nodes.
- Downstream reachability $R_{\text{down}}(w)$ of upstream nodes $w$ reachable from $v^*$ changes.

### 4.2 Scenario 2: Hypothetical Dependency-Edge Removal (`EDGE_REMOVAL`)
Simulates decoupling a specific dependency declaration $u^* \longrightarrow v^*$ (e.g., package $u^*$ refactors its codebase to eliminate its dependence on package $v^*$, such as inlining a small utility or migrating to an alternative library).

**Graph Mutation:**
$$V' = V$$
$$E' = E \setminus \{(u^*, v^*)\}$$

**Structural Consequences:**
- Node count $|V|$ remains strictly invariant ($\Delta |V| = 0$).
- Edge count decreases: $|E'| = |E| - 1$ (for simple graphs).
- Out-degree of source decreases: $k_{\text{out}}'(u^*) = k_{\text{out}}(u^*) - 1$.
- In-degree of target decreases: $k_{\text{in}}'(v^*) = k_{\text{in}}(v^*) - 1$.
- Downstream reachability of $v^*$ and its upstream dependencies may decrease if $u^*$ was an exclusive conduit to downstream dependents.

---

## 5. Metric Calculations and Delta Accounting

For each scenario $S$, the engine computes baseline metrics before modification, scenario metrics after modification, and exact algebraic deltas ($\Delta = \text{Metric}_{\text{post}} - \text{Metric}_{\text{pre}}$).

### 5.1 Global Graph Metrics

| Metric Name | Symbol | Description | Delta Formula |
| :--- | :---: | :--- | :--- |
| **Node Count** | $|V|$ | Total vertices in the graph | $\Delta |V| = |V|_{\text{post}} - |V|_{\text{pre}}$ |
| **Edge Count** | $|E|$ | Total directed edges in the graph | $\Delta |E| = |E|_{\text{post}} - |E|_{\text{pre}}$ |
| **Isolated Nodes** | $N_{\text{iso}}$ | Nodes with $k_{\text{in}} = 0$ and $k_{\text{out}} = 0$ | $\Delta N_{\text{iso}} = N_{\text{iso}}^{\text{post}} - N_{\text{iso}}^{\text{pre}}$ |
| **WCC Count** | $C_{\text{wcc}}$ | Number of weakly connected components | $\Delta C_{\text{wcc}} = C_{\text{wcc}}^{\text{post}} - C_{\text{wcc}}^{\text{pre}}$ |
| **Largest WCC Size** | $S_{\text{wcc}}$ | Number of nodes in the largest WCC | $\Delta S_{\text{wcc}} = S_{\text{wcc}}^{\text{post}} - S_{\text{wcc}}^{\text{pre}}$ |
| **Largest WCC Fraction** | $F_{\text{wcc}}$ | Fraction of all nodes in the largest WCC | $\Delta F_{\text{wcc}} = F_{\text{wcc}}^{\text{post}} - F_{\text{wcc}}^{\text{pre}}$ |

### 5.2 Local Node Metrics and Affected Nodes

An **affected node** is any node $u \in V'$ whose structural metrics differ between baseline and scenario states:
$$\text{Affected}(S) = \left\{ u \in V' \;\middle|\; \begin{aligned} k_{\text{in}}^{\text{post}}(u) &\ne k_{\text{in}}^{\text{pre}}(u) \lor k_{\text{out}}^{\text{post}}(u) \ne k_{\text{out}}^{\text{pre}}(u) \\ &\lor R_{\text{down}}^{\text{post}}(u) \ne R_{\text{down}}^{\text{pre}}(u) \lor D_{\text{max}}^{\text{post}}(u) \ne D_{\text{max}}^{\text{pre}}(u) \end{aligned} \right\}$$

For node removal ($v^*$), $v^*$ itself is recorded with change type `NODE_REMOVED`.

---

## 6. Output Schemas and Artifact Specifications

All simulation outputs are generated under a dedicated directory:
`E:\SentinelGraph\dataset_bundle\processed\simulation\`

CSVs are encoded in UTF-8 with BOM (`utf-8-sig`) to maintain project-wide CSV consistency.

### 6.1 `simulation_scenarios.csv`
Defines scenario definitions and execution status:
- `scenario_id`: Unique identifier (e.g., `SCEN_NODE_HOEK`, `SCEN_EDGE_HAPI_AMMO`).
- `scenario_type`: `NODE_REMOVAL` or `EDGE_REMOVAL`.
- `graph_view`: `runtime_induced` or `all_declarations_induced`.
- `target_node`: Target package name for node removal (empty for edge removal).
- `source_package`: Source package for edge removal (empty for node removal).
- `target_package`: Target package for edge removal (empty for node removal).
- `description`: Narrative description of the counterfactual intervention.
- `execution_status`: `SUCCESS`, `FAILED`, or `SKIPPED`.
- `error_message`: Error details if execution failed.
- `execution_time_ms`: Milliseconds elapsed during scenario computation.

### 6.2 `simulation_results.csv`
Summary before-and-after metrics and global deltas:
- `scenario_id`, `graph_view`, `scenario_type`
- `baseline_nodes`, `baseline_edges`, `baseline_isolates`, `baseline_wcc_count`, `baseline_largest_wcc_size`, `baseline_largest_wcc_fraction`
- `post_nodes`, `post_edges`, `post_isolates`, `post_wcc_count`, `post_largest_wcc_size`, `post_largest_wcc_fraction`
- `delta_nodes`, `delta_edges`, `delta_isolates`, `delta_wcc_count`, `delta_largest_wcc_size`, `delta_largest_wcc_fraction`
- `affected_nodes_count`: Total number of surviving nodes whose in-degree, out-degree, or downstream reach changed.
- `execution_status`: `SUCCESS` or error code.

### 6.3 `simulation_affected_nodes.csv`
Granular node-level delta log:
- `scenario_id`: Reference to the scenario.
- `package_name`: Affected package name.
- `pre_in_degree`, `post_in_degree`, `delta_in_degree`
- `pre_out_degree`, `post_out_degree`, `delta_out_degree`
- `pre_downstream_reach`, `post_downstream_reach`, `delta_downstream_reach`
- `pre_max_depth`, `post_max_depth`, `delta_max_depth`
- `change_type`: Categorical reason (`TARGET_REMOVED`, `DIRECT_DEPENDENCY_LOST`, `DIRECT_CLIENT_LOST`, `TRANSITIVE_REACH_REDUCED`).

### 6.4 `validation/phase6_simulation_validation_report.csv`
Validation checks verifying simulation integrity:
- `check_id`, `check_name`, `target_scenario`, `expected_condition`, `observed_value`, `status` (`PASS`/`FAIL`), `details`.

### 6.5 `validation/phase6_simulation_summary.json`
Machine-readable metadata, run timestamps, total scenarios executed, pass/fail counts, and integrity checksums.

---

## 7. Concrete Production Scenarios to Evaluate

The simulation suite will execute a curated set of deterministic, domain-relevant scenarios across the 1,000-package graphs:

1. **Vulnerable Package Decoupling Scenarios (Primary Runtime Graph):**
   - `SCEN_NODE_HOEK`: Node removal of high-reach vulnerable package `hoek` ($k_{\text{in}}=8$, $R_{\text{down}}=9$).
   - `SCEN_NODE_AMMO`: Node removal of vulnerable package `ammo` ($k_{\text{in}}=1$, $R_{\text{down}}=1$).
   - `SCEN_NODE_REQUEST`: Node removal of multi-client vulnerable package `request` ($k_{\text{in}}=2$, $R_{\text{down}}=2$, $k_{\text{out}}=14$).
   - `SCEN_NODE_HAPI`: Node removal of leaf vulnerable package `hapi` ($k_{\text{in}}=0$, $k_{\text{out}}=7$).
   - `SCEN_NODE_NODE_FORGE`: Node removal of isolate vulnerable package `node-forge` ($k_{\text{in}}=0$, $k_{\text{out}}=0$).
   - `SCEN_NODE_URLLIB`: Node removal of leaf vulnerable package `urllib` ($k_{\text{in}}=0$, $k_{\text{out}}=5$).
2. **Targeted Edge Severing Scenarios (Primary Runtime Graph):**
   - `SCEN_EDGE_HAPI_HOEK`: Edge removal of direct dependency `hapi -> hoek`.
   - `SCEN_EDGE_HAPI_AMMO`: Edge removal of direct dependency `hapi -> ammo`.
   - `SCEN_EDGE_AMMO_HOEK`: Edge removal of transitive link `ammo -> hoek`.
   - `SCEN_EDGE_COVERALLS_REQUEST`: Edge removal of client dependency `coveralls -> request`.
3. **Foundational Hub Removal Scenarios (Structural Fragility Baseline):**
   - `SCEN_NODE_SEMVER`: Node removal of top-in-degree hub `semver` ($k_{\text{in}}=49$).
   - `SCEN_NODE_DEBUG`: Node removal of ubiquitous hub `debug` ($k_{\text{in}}=42$).
   - `SCEN_NODE_CHALK`: Node removal of terminal styling hub `chalk` ($k_{\text{in}}=41$).
4. **All-Declarations Sensitivity Scenarios (Secondary Graph):**
   - `SCEN_ALL_NODE_HOEK`: Removal of `hoek` on the 9,900-edge all-declarations graph.
   - `SCEN_ALL_NODE_FORGE`: Removal of `node-forge` (which was trapped in the 785-node SCC in M8).

---

## 8. Limitations and Scientific Caveats

1. **Non-Remediation Equivalence:**
   Simulating the removal of an edge $A \longrightarrow B$ models topological elimination. It does **not** prove that package $A$ can compile, run, or pass integration tests without package $B$. Real-world remediation requires code refactoring, alternative library adoption, or semantic version upgrade verification.
2. **Induced Graph Horizon:**
   All reachability calculations are constrained within the 1,000-package induced dataset. Dependents residing outside the 1,000-package sample are not captured in the metric deltas.
3. **Static Topology vs. Dynamic Call-Graph:**
   Simulated removal severs declared module-level citation links. It does not measure whether vulnerable functions inside package $B$ were dynamically reachable or invoked by package $A$.
4. **Preservation of Baselines:**
   The simulation engine is read-only with respect to frozen Phase 3 and Phase 4 datasets.

---

## 9. Comprehensive Test Plan

A dedicated test module [`tests/test_simulation.py`](file:///E:/SentinelGraph/tests/test_simulation.py) will be authored with synthetic and real fixtures verifying:
- **Test 1: Edge Orientation and Directionality:** Verify that edge removal decreases source out-degree and target in-degree, not vice versa.
- **Test 2: Transitive Reachability Delta:** In a linear chain $A \to B \to C \to D$, removing edge $B \to C$ reduces reachability of $C$ and $D$ for $A$ and $B$, but leaves $C \to D$ intact.
- **Test 3: Directed Cycle Handling:** On cycle $X \to Y \to Z \to X$ with upstream tributary $T \to X$, removing $Z \to X$ breaks the cycle and updates downstream reachability deterministically.
- **Test 4: Node Removal Cascade:** Removing node $V$ deletes $V$, all incident edges, increments isolated counts where appropriate, and updates affected nodes.
- **Test 5: Graph Isolation and Non-Destructive Invariance:** Assert that `baseline_graph` retains identical node count, edge count, and adjacency before and after 100 scenario simulations.
- **Test 6: Exception Handling on Unknown Entities:** Assert that removing a nonexistent node raises `NodeNotFoundError` and nonexistent edge raises `EdgeNotFoundError`.
- **Test 7: Empty and Disconnected Graphs:** Verify graceful execution on empty graphs and disjoint isolate graphs.
- **Test 8: Output CSV/JSON Schema Compliance:** Verify column headers, BOM encoding, and JSON schema formatting.
- **Test 9: Full Production Scenario Execution:** Verify that all planned production scenarios execute with `status == SUCCESS`.
