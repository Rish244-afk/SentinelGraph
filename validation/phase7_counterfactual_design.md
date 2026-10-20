# SentinelGraph — Phase 7.0: Counterfactual Analysis Engine Design Specification

**Project Title:** Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization  
**Phase:** 7.0 — Counterfactual Analysis Engine Design and Implementation  
**Status:** Approved Specification  
**Date:** 2026-10-17  
**Artifact Path:** `validation/phase7_counterfactual_design.md` (mirrored to `dataset_bundle/validation/`)  

---

## 1. Executive Overview and Objective

Phase 7.0 builds a reproducible, deterministic **Counterfactual Analysis Engine** on top of the audited Phase 6 Simulation Engine.

While simulation models the mechanical mutation of a graph (removing nodes or edges and recording resulting metrics), **counterfactual analysis** establishes a formal causal-comparative framework:
- It defines counterfactual outcomes as explicit contrasts between an observed, factual baseline state ($G_0$) and one or more hypothetical intervention states ($G_I$).
- It categorizes the directional impact of interventions across individual dependencies (reachability reduced, increased, or unchanged).
- It enables **scenario-to-scenario comparisons** (evaluating competing remediation hypotheses, such as severing an edge vs. eliminating an entire package).
- It produces structured, data-grounded explanations explaining the structural mechanisms of risk mitigation while strictly enforcing scientific boundaries between topological changes and real-world remediation success.

---

## 2. Theoretical Grounding and Counterfactual Semantics

### 2.1 Formal Definition of Counterfactual Graph Comparison
In the SentinelGraph framework:
- **Factual Baseline ($G_0 = (V_0, E_0)$):** The empirically observed dependency graph constructed from the frozen Phase 3 dataset (primary: 1,000-package induced runtime graph; secondary: 1,000-package induced all-declarations graph).
- **Hypothetical Intervention ($\text{do}(I)$):** An explicit, counterfactual structural manipulation:
  1. $\text{do}(\text{RemoveNode}(v^*))$: Total elimination of package $v^*$ and all incident dependency arcs.
  2. $\text{do}(\text{RemoveEdge}(u^*, v^*))$: Decoupling of the declared dependency constraint from client $u^*$ to provider $v^*$.
- **Counterfactual State ($G_I = (V_I, E_I)$):** The graph that would exist if intervention $I$ had occurred in isolation.
- **Counterfactual Contrast ($\Delta_I$):** The vector of algebraic differences between $G_I$ and $G_0$:
  $$\Delta_I(M) = M(G_I) - M(G_0)$$

### 2.2 Re-Use of Phase 6 Simulation Primitives
The Counterfactual Engine does **not** reimplement graph traversal, NetworkX mutation, or reachability BFS from scratch. Instead, it reuses the audited [`DependencySimulationEngine`](file:///E:/SentinelGraph/src/simulation/simulation_engine.py#L104) from Phase 6 as its computational backend:
- Relies on Phase 6's verified copy isolation (`base_graph.copy()`).
- Relies on Phase 6's cycle-safe, self-excluded reversed BFS reachability.
- Extends the simulation output by calculating package-level reachability directionalities, comparative trade-offs between competing scenarios, and automated structural explanations.

---

## 3. Package-Level Reachability Impact Classification

For every package $p \in V_0$ in the baseline graph, the Counterfactual Engine determines the directional impact of intervention $I$ on downstream blast radius:

$$\Delta R_{\text{down}}(p) = R_{\text{down}}^{G_I}(p) - R_{\text{down}}^{G_0}(p)$$

| Classification | Condition | Structural Meaning |
| :--- | :---: | :--- |
| **`REMOVED`** | $p = v^*$ in `NODE_REMOVAL` | The target package itself was eliminated from the network. |
| **`REDUCED`** | $\Delta R_{\text{down}}(p) < 0$ | Downstream exposure decreased; fewer packages now depend transitively on $p$. |
| **`INCREASED`** | $\Delta R_{\text{down}}(p) > 0$ | Downstream exposure increased (theoretically possible in rerouted topologies or component mergers). |
| **`UNCHANGED`** | $\Delta R_{\text{down}}(p) = 0$ | The intervention had zero impact on $p$'s downstream reachability. |

### Aggregate Counterfactual Mitigation Metrics
For each scenario, the engine aggregates:
- $N_{\text{reduced}}$: Count of surviving packages whose downstream reachability was reduced.
- $N_{\text{increased}}$: Count of surviving packages whose downstream reachability increased.
- $N_{\text{unchanged}}$: Count of surviving packages whose downstream reachability remained identical.
- $\Sigma \Delta R_{\text{down}}$: Total cumulative reduction in downstream citations across the network:
  $$\Sigma \Delta R_{\text{down}} = \sum_{p \in V_I} \max(0, -\Delta R_{\text{down}}(p))$$

---

## 4. Scenario-to-Scenario Comparative Framework

Security decision-makers often face multiple competing intervention strategies. The Counterfactual Engine supports pairwise and group-wise scenario comparisons:

1. **Package Elimination vs. Edge Decoupling:**
   - Comparing $\text{do}(\text{RemoveNode}(\text{ammo}))$ vs. $\text{do}(\text{RemoveEdge}(\text{hapi}, \text{ammo}))$.
   - Evaluates whether surgical edge removal achieves equivalent risk reduction to complete package removal without severing other dependencies.
2. **Alternative Dependency Severing:**
   - Comparing $\text{do}(\text{RemoveEdge}(\text{hapi}, \text{hoek}))$ vs. $\text{do}(\text{RemoveEdge}(\text{ammo}, \text{hoek}))$.
   - Determines which client decoupling yields the greatest systemic blast-radius reduction.
3. **Hub Vulnerability Contrast:**
   - Comparing structural disruption of removing different foundational hubs (`semver` vs. `debug` vs. `chalk`).

---

## 5. Counterfactual Interpretation Rules and Scientific Boundaries

To preserve strict scientific integrity, the Counterfactual Engine generates natural language summaries governed by programmatic safety rules:

1. **Rule 1 — Non-Remediation Equivalence:**
   A structural change in the graph is a topological counterfactual. It does **not** prove that a package's vulnerability is fixed, nor that the application compiles, runs, or preserves functional compatibility.
   *Enforcement:* Explanations must use phrasing like *"Topologically severs the dependency path..."* rather than *"Remediates the vulnerability..."*.
2. **Rule 2 — Open-World Assumption Preservation:**
   Packages with status `NO_KNOWN_MATCH` must never be described as "safe", "secure", or "verified clean". They represent packages with no disclosed OSV advisories as of the collection snapshot.
3. **Rule 3 — Boundary Horizon Awareness:**
   All reachability metrics describe the 1,000-package induced subgraph. Reductions are strictly relative to this induced baseline, not the entire multi-million package npm registry.
4. **Rule 4 — Objective Metric Grounding:**
   Every generated narrative sentence must be directly traceable to specific numerical deltas ($\Delta |V|, \Delta |E|, \Delta R_{\text{down}}, \Delta C_{\text{wcc}}$).

---

## 6. Output Schemas and Artifact Specifications

All counterfactual outputs are saved under a dedicated directory:
`E:\SentinelGraph\dataset_bundle\processed\counterfactual\`

All CSVs are written using UTF-8 with BOM (`utf-8-sig`) with deterministic row ordering.

### 6.1 `counterfactual_scenarios.csv`
Manifest of evaluated counterfactual interventions:
- `counterfactual_id`: Unique identifier (e.g., `CF_NODE_HOEK`, `CF_EDGE_HAPI_AMMO`).
- `scenario_id`: Underlying Phase 6 scenario ID.
- `baseline_graph_view`: `runtime_induced` or `all_declarations_induced`.
- `intervention_type`: `NODE_REMOVAL` or `EDGE_REMOVAL`.
- `target_entity`: Package name (for node removal) or `source -> target` (for edge removal).
- `description`: Narrative description of the counterfactual intervention.
- `execution_status`: `SUCCESS`, `FAILED`, or `SKIPPED`.
- `error_message`: Error details if failed.
- `execution_time_ms`: Computation time.

### 6.2 `counterfactual_comparison_results.csv`
Summary comparing baseline vs. counterfactual states:
- `counterfactual_id`, `scenario_id`, `baseline_graph_view`, `intervention_type`, `target_entity`
- `baseline_nodes`, `post_nodes`, `delta_nodes`
- `baseline_edges`, `post_edges`, `delta_edges`
- `baseline_isolates`, `post_isolates`, `delta_isolates`
- `baseline_wcc_count`, `post_wcc_count`, `delta_wcc_count`
- `baseline_largest_wcc_size`, `post_largest_wcc_size`, `delta_largest_wcc_size`
- `packages_reach_reduced`: Count of packages with $\Delta R_{\text{down}} < 0$.
- `packages_reach_increased`: Count of packages with $\Delta R_{\text{down}} > 0$.
- `packages_reach_unchanged`: Count of packages with $\Delta R_{\text{down}} == 0$.
- `total_downstream_reach_mitigated`: $\Sigma \Delta R_{\text{down}}$.
- `structured_explanation`: Concise, metric-grounded explanation of the structural impact.

### 6.3 `counterfactual_package_deltas.csv`
Granular package-level delta log for all affected and boundary packages:
- `counterfactual_id`, `scenario_id`, `package_name`
- `pre_in_degree`, `post_in_degree`, `delta_in_degree`
- `pre_out_degree`, `post_out_degree`, `delta_out_degree`
- `pre_downstream_reach`, `post_downstream_reach`, `delta_downstream_reach`
- `reach_direction`: `REDUCED`, `INCREASED`, `UNCHANGED`, or `REMOVED`.
- `structural_interpretation`: Brief explanation of the package's specific role in the intervention.

### 6.4 `validation/phase7_counterfactual_validation_report.csv`
Deterministic validation checks:
- `check_id`, `check_name`, `target_scenario`, `expected_condition`, `observed_value`, `status` (`PASS`/`FAIL`), `details`.

### 6.5 `validation/phase7_counterfactual_summary.json`
Machine-readable summary containing run metadata, pass/fail counts, total reach mitigated, and integrity hashes.

---

## 7. Concrete Counterfactual Scenarios to Evaluate

The engine will evaluate a comprehensive suite of counterfactual scenarios:
1. **Primary Runtime Graph Vulnerability Counterfactuals (6):**
   - `CF_NODE_HOEK`: Elimination of `hoek` (HIGH severity, reach 9).
   - `CF_NODE_AMMO`: Elimination of `ammo` (HIGH severity, reach 1).
   - `CF_NODE_REQUEST`: Elimination of `request` (MODERATE severity, reach 2).
   - `CF_NODE_HAPI`: Elimination of leaf `hapi` (HIGH severity, reach 0).
   - `CF_NODE_NODE_FORGE`: Elimination of isolate `node-forge` (HIGH severity, reach 0).
   - `CF_NODE_URLLIB`: Elimination of leaf `urllib` (HIGH severity, reach 0).
2. **Primary Runtime Graph Targeted Edge Decoupling (4):**
   - `CF_EDGE_HAPI_HOEK`: Decoupling `hapi -> hoek`.
   - `CF_EDGE_HAPI_AMMO`: Decoupling `hapi -> ammo`.
   - `CF_EDGE_AMMO_HOEK`: Decoupling `ammo -> hoek`.
   - `CF_EDGE_COVERALLS_REQUEST`: Decoupling `coveralls -> request`.
3. **Primary Runtime Graph Foundational Hub Counterfactuals (3):**
   - `CF_NODE_SEMVER`: Elimination of `semver` (in-degree 49).
   - `CF_NODE_DEBUG`: Elimination of `debug` (in-degree 42).
   - `CF_NODE_CHALK`: Elimination of `chalk` (in-degree 41).
4. **Secondary All-Declarations Sensitivity Counterfactuals (2):**
   - `CF_ALL_NODE_HOEK`: Elimination of `hoek` on the 9,900-edge all-declarations graph.
   - `CF_ALL_NODE_FORGE`: Elimination of `node-forge` on all-declarations graph.
5. **Scenario-to-Scenario Comparative Studies (3):**
   - `COMP_AMMO_NODE_VS_EDGE`: Removal of package `ammo` vs. decoupling edge `hapi -> ammo`.
   - `COMP_HOEK_EDGE_CHOICE`: Decoupling `hapi -> hoek` vs. decoupling `ammo -> hoek`.
   - `COMP_HUB_FRAGILITY`: Structural comparison of removing `semver` vs. removing `debug`.

---

## 8. Test Isolation Strategy

To resolve the finding identified in Phase 6.1 Check 7:
- All unit and integration tests in `tests/test_counterfactual.py` will write test artifacts exclusively to temporary directories (`tempfile.TemporaryDirectory()`).
- Pre-existing tests in `tests/test_dependency_graph.py` will be audited and refactored to prevent in-place overwriting of frozen `dataset_bundle/processed/` files during test execution.
- This guarantees that running `python -m unittest discover -s tests` leaves all frozen baseline checksums strictly invariant.
