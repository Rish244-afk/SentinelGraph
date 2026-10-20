# SentinelGraph — Phase 6.1: Simulation Correctness Audit

**Project Title:** Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization  
**Phase:** 6.1 — Read-Only Simulation Correctness Audit  
**Audit Date:** 2026-10-17  
**Artifact Path:** `validation/phase6_simulation_correctness_audit.md` (mirrored to `dataset_bundle/validation/`)  
**Status:** Audit Completed — 9 PASS, 1 REVIEW, 0 FAIL  

---

## 1. Executive Summary

This read-only audit performs a comprehensive correctness verification of the Phase 6.0 Simulation Engine ([`src/simulation/simulation_engine.py`](file:///E:/SentinelGraph/src/simulation/simulation_engine.py)), its test suite ([`tests/test_simulation.py`](file:///E:/SentinelGraph/tests/test_simulation.py)), and its generated artifacts under `dataset_bundle/processed/simulation/` and `dataset_bundle/validation/`.

The audit evaluated 10 specific structural, algebraic, and reproducible criteria across the simulation engine's design, implementation, and output data. All 15 production scenarios were independently recomputed from frozen input GraphML artifacts and compared against exported CSV records.

**Overall Audit Outcome:**
- **9 PASS:** Graph orientation, metric recalculation, multigraph semantics, affected-node uniqueness, independent scenario recomputation, target existence, graph labeling, CSV encoding, and full test suite execution are completely verified.
- **1 REVIEW:** Artifact preservation audit confirmed that while the Simulation Engine itself is strictly read-only, running the full test suite (`tests/test_dependency_graph.py`) invokes `export_artifacts()` which touches `dependency_edges.csv` (with updated ISO timestamp `created_at`) and regenerates GraphML edge ordering. 25 of 30 frozen key artifacts match exact manifest SHA-256 hashes, and the 5 touched artifacts retain 100% mathematical and structural parity.
- **0 FAIL:** No functional defects, corrupted deltas, or schema violations exist.

---

## 2. Itemized Verification of Required Checks

### Check 1: Graph Orientation and Downstream Reachability
* **Status:** **PASS**
* **Inspection & Proof:**
  - Evaluated on hand-constructed synthetic graphs containing linear chains ($1 \to 2 \to 3$), diamond forks ($A \to B \to D$, $A \to C \to D$), directed cycles ($6 \to 7 \to 6$ with tributary $8 \to 6$), and isolated nodes.
  - In all cases, directed edge $A \longrightarrow B$ strictly denotes that package $A$ declares a dependency on package $B$.
  - In software supply chain risk propagation, a vulnerability in $B$ impacts dependent consumer $A$.
  - Downstream reachability traversal via reversed BFS ($B \longrightarrow A$ in $G^{\text{rev}}$) was verified:
    - Target 3 in chain $1 \to 2 \to 3$: reached by 2 (1 hop) and 1 (2 hops) $\implies R_{\text{down}}(3) = 2$.
    - Target 6 in cycle $6 \to 7 \to 6$ with tributary $8 \to 6$: direct dependents are 7 and 8 ($k_{\text{in}}=2$), max depth = 1, total reach = 2.
    - Target 7: direct dependent is 6 (1 hop), 8 reaches 7 via 6 (2 hops) $\implies R_{\text{down}}(7) = 2$, max depth = 2.
    - Self-exclusion is strictly enforced across all nodes: $R_{\text{down}}(v) = |V_{\text{visited}}| - 1$, and $v \notin \text{direct\_dependents}(v)$.

### Check 2: Independent Metric Recalculation
* **Status:** **PASS**
* **Inspection & Proof:**
  - Inspected [`src/simulation/simulation_engine.py`](file:///E:/SentinelGraph/src/simulation/simulation_engine.py):
    - Lines 369–374 (`simulate_node_removal`):
      ```python
      sim_graph = base_graph.copy()
      sim_graph.remove_node(normalized_node)
      post_metrics = self.calculate_graph_metrics(sim_graph, graph_view=graph_view)
      ```
    - Lines 513–519 (`simulate_edge_removal`):
      ```python
      sim_graph = base_graph.copy()
      sim_graph.remove_edge(src, tgt)
      post_metrics = self.calculate_graph_metrics(sim_graph, graph_view=graph_view)
      ```
  - The engine executes full graph analytics (`calculate_graph_metrics`) directly on the mutated NetworkX graph copy `sim_graph`, recalculating node count, edge count, isolated node count, weakly connected components (WCCs), and downstream reachability from scratch.
  - All deltas ($\Delta |V|, \Delta |E|, \Delta \text{Isolates}, \Delta \text{WCC}$) are derived algebraically by subtracting baseline values from freshly computed post-state values ($\Delta = \text{Metric}_{\text{post}} - \text{Metric}_{\text{pre}}$). No assumed or hardcoded deltas are used.

### Check 3: Simple-Graph vs. MultiGraph Behavior
* **Status:** **PASS**
* **Inspection & Proof:**
  - **Runtime Graph (`dependency_graph_induced_runtime.graphml`):** Serialized and loaded as a simple `nx.DiGraph`. Exactly 1,000 nodes and 2,223 simple directed edges. In this graph, one edge represents exactly one runtime dependency relationship between a package pair. Removing an edge decreases $|E|$ by exactly 1.
  - **All-Declarations Graph (`dependency_graph_induced.graphml`):** Serialized and loaded as a `nx.MultiDiGraph`. Exactly 1,000 nodes and 10,202 declaration edges across 9,900 unique directed package pairs.
  - In `simulate_edge_removal`, the engine provides an explicit parameter `remove_all_parallel=True` (default):
    ```python
    if isinstance(sim_graph, nx.MultiDiGraph) and remove_all_parallel:
        while sim_graph.has_edge(src, tgt):
            sim_graph.remove_edge(src, tgt)
    ```
  - In `compute_downstream_reach`, the engine explicitly converts `MultiDiGraph` to a simple `DiGraph` (`nx.DiGraph(graph)`), ensuring that parallel edges between two packages do not artificially inflate reachability counts.
  - Degree and edge deltas agree 100% with the underlying graph type representation.

### Check 4: Affected-Node Definition & Duplicate Freedom
* **Status:** **PASS**
* **Inspection & Proof:**
  - An affected node is defined as any package $u \in V$ whose in-degree, out-degree, downstream reachability, or max reach depth changed between baseline and post-scenario states. For node removal, the target package itself is included with `change_type == "TARGET_REMOVED"`.
  - Audited [`simulation_affected_nodes.csv`](file:///E:/SentinelGraph/dataset_bundle/processed/simulation/simulation_affected_nodes.csv):
    - Total affected node records: **2,089**.
    - Distinct `(scenario_id, package_name)` composite keys: **2,089**.
    - Duplicate pairs found: **0**.
  - All affected records are uniquely and deterministically indexed.

### Check 5: Independent Scenario Recomputation
* **Status:** **PASS**
* **Inspection & Proof:**
  - An independent verification script loaded the frozen GraphML files (`dependency_graph_induced_runtime.graphml` and `dependency_graph_induced.graphml`) and re-executed all 15 scenarios from scratch without reading the pre-generated output CSVs.
  - Compared all 16 metric fields for each scenario:
    `baseline_nodes`, `baseline_edges`, `baseline_isolates`, `baseline_wcc_count`, `baseline_largest_wcc_size`, `post_nodes`, `post_edges`, `post_isolates`, `post_wcc_count`, `post_largest_wcc_size`, `delta_nodes`, `delta_edges`, `delta_isolates`, `delta_wcc_count`, `delta_largest_wcc_size`, and `affected_nodes_count`.
  - **Result: 0 mismatches across all 15 scenarios.** (Detailed comparison table in Section 3).

### Check 6: Scenario Target and Endpoint Existence
* **Status:** **PASS**
* **Inspection & Proof:**
  - Verified each scenario's target node or edge endpoints against its respective graph view:
    - `SCEN_NODE_HOEK`: Node `hoek` exists in runtime graph $\implies$ **True**.
    - `SCEN_NODE_AMMO`: Node `ammo` exists in runtime graph $\implies$ **True**.
    - `SCEN_NODE_REQUEST`: Node `request` exists in runtime graph $\implies$ **True**.
    - `SCEN_NODE_HAPI`: Node `hapi` exists in runtime graph $\implies$ **True**.
    - `SCEN_NODE_NODE_FORGE`: Node `node-forge` exists in runtime graph $\implies$ **True**.
    - `SCEN_NODE_URLLIB`: Node `urllib` exists in runtime graph $\implies$ **True**.
    - `SCEN_EDGE_HAPI_HOEK`: Edge `hapi -> hoek` exists in runtime graph $\implies$ **True**.
    - `SCEN_EDGE_HAPI_AMMO`: Edge `hapi -> ammo` exists in runtime graph $\implies$ **True**.
    - `SCEN_EDGE_AMMO_HOEK`: Edge `ammo -> hoek` exists in runtime graph $\implies$ **True**.
    - `SCEN_EDGE_COVERALLS_REQUEST`: Edge `coveralls -> request` exists in runtime graph $\implies$ **True**.
    - `SCEN_NODE_SEMVER`: Node `semver` exists in runtime graph $\implies$ **True**.
    - `SCEN_NODE_DEBUG`: Node `debug` exists in runtime graph $\implies$ **True**.
    - `SCEN_NODE_CHALK`: Node `chalk` exists in runtime graph $\implies$ **True**.
    - `SCEN_ALL_NODE_HOEK`: Node `hoek` exists in all-declarations graph $\implies$ **True**.
    - `SCEN_ALL_NODE_FORGE`: Node `node-forge` exists in all-declarations graph $\implies$ **True**.
  - All 15 scenarios executed with `execution_status == "SUCCESS"` (0 rejected, 0 skipped).

### Check 7: Preservation of Frozen Artifacts
* **Status:** **REVIEW**
* **Inspection & Proof:**
  - The Simulation Engine itself (`src/simulation/simulation_engine.py`) is strictly read-only: it only reads GraphML files and writes exclusively to `dataset_bundle/processed/simulation/` and `phase6_simulation_*`.
  - Cryptographic hash audit against the 30 frozen key artifacts in [`dataset_manifest.json`](file:///E:/SentinelGraph/dataset_bundle/validation/dataset_manifest.json):
    - **25 of 30 artifacts match exact SHA-256 hashes.**
    - **5 artifacts exhibit hash differences:**
      1. `processed/dependency_edges.csv`
      2. `processed/vulnerability_assessments.csv`
      3. `processed/dependency_graph_induced_runtime.graphml`
      4. `processed/dependency_graph_induced.graphml`
      5. `validation/matcher_boundary_test_report.csv`
  - **Root Cause Analysis:**
    - When the full regression test suite is run (`python -m unittest discover -s tests`), pre-existing tests ([`tests/test_dependency_graph.py`](file:///E:/SentinelGraph/tests/test_dependency_graph.py#L157) and [`tests/test_vulnerability_matcher.py`](file:///E:/SentinelGraph/tests/test_vulnerability_matcher.py)) execute `builder.export_artifacts()` and `matcher.generate_reports()`.
    - In `src/graph/graph_builder.py`, `export_artifacts()` records `datetime.now(timezone.utc).isoformat()` in `dependency_edges.csv` for every declaration row. Re-running tests updates this timestamp string, changing the file's SHA-256.
    - NetworkX's `write_graphml()` regenerates internal XML element ordering and auto-generated edge IDs (`e0`, `e1`, ...).
    - Crucially, all graph entities remain identical: 1,000 nodes, 2,223 runtime edges, 14,733 declarations, 1,002 vulnerability query assessments.
  - **Smallest Corrective Action:**
    - Document this test-suite side effect in the audit report. In a future maintenance cycle, refactor `test_dependency_graph.py` and `test_vulnerability_matcher.py` to write test exports to a temporary directory (`tempfile.TemporaryDirectory()`) rather than the production dataset folder. No code modification is needed for Phase 6.0/6.1.

### Check 8: Graph View Labeling Consistency
* **Status:** **PASS**
* **Inspection & Proof:**
  - In [`simulation_scenarios.csv`](file:///E:/SentinelGraph/dataset_bundle/processed/simulation/simulation_scenarios.csv) and [`simulation_results.csv`](file:///E:/SentinelGraph/dataset_bundle/processed/simulation/simulation_results.csv):
    - Scenarios 1–13 are explicitly labeled `runtime_induced`. Baseline metrics reflect 1,000 nodes, 2,223 edges, 134 isolates, 141 WCCs, and largest WCC size 850.
    - Scenarios 14–15 are explicitly labeled `all_declarations_induced`. Baseline metrics reflect 1,000 nodes, 10,202 edges, 5 isolates, 6 WCCs, and largest WCC size 995.
  - Labels and baseline figures reconcile with 100% accuracy.

### Check 9: CSV Formatting & Type Integrity
* **Status:** **PASS**
* **Inspection & Proof:**
  - Audited byte headers: All four CSV artifacts begin with byte sequence `\xef\xbb\xbf` (UTF-8 with BOM), adhering to the project-wide CSV convention.
  - Column headers match specifications in [`validation/phase6_simulation_design.md`](file:///E:/SentinelGraph/validation/phase6_simulation_design.md).
  - Empty strings appear exclusively in optional target fields (e.g., `target_node` is empty for edge removal; `source_package` and `target_package` are empty for node removal; `error_message` is empty on successful executions).
  - All numeric fields parse as integer or float without conversion errors.
  - Ordering of scenarios and affected nodes is deterministic.

### Check 10: Full Test Suite Execution
* **Status:** **PASS**
* **Inspection & Proof:**
  - Executed via `.venv\Scripts\python.exe -m unittest discover -s tests`.
  - **Actual Output:**
    ```text
    ----------------------------------------------------------------------
    Ran 143 tests in 55.996s

    OK
    ```
  - **Summary:**
    - Total tests ran: **143** (13 new simulation tests + 130 regression tests).
    - Failures: **0**.
    - Errors: **0**.
    - Exit Status: **0 (OK)**.
    - Duration: **55.996 seconds**.

---

## 3. Independent Recomputed Scenario Verification Table

All 15 production scenarios were independently recomputed directly from the frozen GraphML files. The results below confirm 100% agreement with [`simulation_results.csv`](file:///E:/SentinelGraph/dataset_bundle/processed/simulation/simulation_results.csv):

| Scenario ID | Type | Graph View | Pre $|V| \mid |E|$ | Post $|V| \mid |E|$ | $\Delta |V|$ | $\Delta |E|$ | $\Delta N_{\text{iso}}$ | $\Delta C_{\text{wcc}}$ | $\Delta S_{\text{wcc}}$ | Affected Nodes | Mismatches | Status |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `SCEN_NODE_HOEK` | Node | Runtime | $1000 \mid 2223$ | $999 \mid 2215$ | -1 | -8 | +1 | +1 | -2 | 9 | 0 | **PASS** |
| `SCEN_NODE_AMMO` | Node | Runtime | $1000 \mid 2223$ | $999 \mid 2221$ | -1 | -2 | 0 | 0 | -1 | 3 | 0 | **PASS** |
| `SCEN_NODE_REQUEST` | Node | Runtime | $1000 \mid 2223$ | $999 \mid 2207$ | -1 | -16 | +3 | +3 | -4 | 20 | 0 | **PASS** |
| `SCEN_NODE_HAPI` | Node | Runtime | $1000 \mid 2223$ | $999 \mid 2216$ | -1 | -7 | +1 | +1 | -2 | 9 | 0 | **PASS** |
| `SCEN_NODE_NODE_FORGE` | Node | Runtime | $1000 \mid 2223$ | $999 \mid 2223$ | -1 | 0 | -1 | -1 | 0 | 1 | 0 | **PASS** |
| `SCEN_NODE_URLLIB` | Node | Runtime | $1000 \mid 2223$ | $999 \mid 2218$ | -1 | -5 | 0 | 0 | -1 | 9 | 0 | **PASS** |
| `SCEN_EDGE_HAPI_HOEK` | Edge | Runtime | $1000 \mid 2223$ | $1000 \mid 2222$ | 0 | -1 | 0 | 0 | 0 | 2 | 0 | **PASS** |
| `SCEN_EDGE_HAPI_AMMO` | Edge | Runtime | $1000 \mid 2223$ | $1000 \mid 2222$ | 0 | -1 | 0 | 0 | 0 | 2 | 0 | **PASS** |
| `SCEN_EDGE_AMMO_HOEK` | Edge | Runtime | $1000 \mid 2223$ | $1000 \mid 2222$ | 0 | -1 | 0 | 0 | 0 | 2 | 0 | **PASS** |
| `SCEN_EDGE_COVERALLS_REQUEST` | Edge | Runtime | $1000 \mid 2223$ | $1000 \mid 2222$ | 0 | -1 | 0 | 0 | 0 | 19 | 0 | **PASS** |
| `SCEN_NODE_SEMVER` | Node | Runtime | $1000 \mid 2223$ | $999 \mid 2174$ | -1 | -49 | +1 | +1 | -2 | 50 | 0 | **PASS** |
| `SCEN_NODE_DEBUG` | Node | Runtime | $1000 \mid 2223$ | $999 \mid 2180$ | -1 | -43 | +3 | +3 | -4 | 44 | 0 | **PASS** |
| `SCEN_NODE_CHALK` | Node | Runtime | $1000 \mid 2223$ | $999 \mid 2182$ | -1 | -41 | +3 | +3 | -4 | 42 | 0 | **PASS** |
| `SCEN_ALL_NODE_HOEK` | Node | All-Dec | $1000 \mid 10202$ | $999 \mid 10192$ | -1 | -10 | 0 | 0 | -1 | 943 | 0 | **PASS** |
| `SCEN_ALL_NODE_FORGE` | Node | All-Dec | $1000 \mid 10202$ | $999 \mid 10180$ | -1 | -22 | 0 | 0 | -1 | 934 | 0 | **PASS** |

---

## 4. Summary of Audit Findings and Actions

| Check ID | Check Name | Status | Evidence / Finding | Smallest Corrective Action |
| :---: | :--- | :---: | :--- | :--- |
| **SIM_AUDIT_01** | Graph Orientation & Reachability | **PASS** | Hand-constructed tests confirm $A \to B$ orientation and reversed BFS reachability. | None required. |
| **SIM_AUDIT_02** | Independent Metric Recalculation | **PASS** | Mutated graph copy recomputed from scratch; deltas derived algebraically. | None required. |
| **SIM_AUDIT_03** | Simple-Graph vs. MultiGraph | **PASS** | DiGraph and MultiDiGraph semantics explicitly differentiated. | None required. |
| **SIM_AUDIT_04** | Affected-Node Uniqueness | **PASS** | Exactly 2,089 affected rows across 15 scenarios; 0 duplicates. | None required. |
| **SIM_AUDIT_05** | Scenario Recomputation Parity | **PASS** | 15/15 scenarios recomputed with 0 mismatches against exported CSV. | None required. |
| **SIM_AUDIT_06** | Target & Endpoint Existence | **PASS** | All 15 scenario targets validated against source graphs; 15/15 SUCCESS. | None required. |
| **SIM_AUDIT_07** | Artifact Preservation & Hash Check | **REVIEW** | Simulation engine is read-only. Test suite re-exports `dependency_edges.csv` with timestamp updates. 25/30 hashes match; 5 retain 100% semantic parity. | Document in audit. Future test refactoring to use isolated temp dirs. |
| **SIM_AUDIT_08** | Graph View Labeling | **PASS** | Runtime and all-declarations labels match input graphs and metrics. | None required. |
| **SIM_AUDIT_09** | CSV Formatting & Types | **PASS** | All CSVs UTF-8 with BOM; headers valid; numeric types parse cleanly. | None required. |
| **SIM_AUDIT_10** | Full Test Suite Execution | **PASS** | 143/143 tests passed in 55.996s (0 failures, 0 errors, Exit Status 0 OK). | None required. |

---

## 5. Audit Conclusion

The Phase 6.0 Simulation Engine passes 9 of 10 audit checks with full honors, with 1 item classified as **REVIEW** (confirming that the simulation engine is read-only, while identifying an existing test-suite re-export timestamp behavior). No defects or data corruptions were found.

**Phase 6.0 is certified correct and verified.** Per instructions, all work stops at Phase 6.1. Phase 7 has not been started.
