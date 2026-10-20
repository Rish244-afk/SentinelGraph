# SentinelGraph — Phase 8.0: Budget-Constrained Remediation Optimization Design Specification

**Project Title:** Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization  
**Phase:** 8.0 — Budget-Constrained Remediation Optimization  
**Status:** Approved Specification  
**Date:** 2026-10-17  
**Artifact Path:** `validation/phase8_optimization_design.md` (mirrored to `dataset_bundle/validation/`)

---

## 1. Executive Overview and Objective

Phase 8.0 builds a transparent, mathematically grounded **Remediation Optimization Engine** on top of SentinelGraph's audited Phase 6 Simulation and Phase 7 Counterfactual components.

In enterprise software engineering, security teams cannot remediate every supply chain exposure simultaneously due to finite developer hours, release windows, and refactoring budgets. A decision-maker must select an optimal subset of interventions that maximizes systemic risk reduction without exceeding available resources.

### 1.1 Non-Remediation Boundary Disclaimer
The optimization engine models **hypothetical structural interventions** (package removal and edge decoupling) on directed dependency graphs. The output is a **model-based prioritization of candidate interventions under hypothetical budget constraints**, **not** a validated operational remediation plan for a production application:
- It does **not** prove that packages compile, run, or pass integration tests after intervention.
- It does **not** assert that drop-in replacements exist or that APIs are backward-compatible.
- It does **not** claim that a package with no disclosed advisories (`NO_KNOWN_MATCH`) is secure.

---

## 2. Candidate Action Space and Eligibility

### 2.1 Action Types
The optimization space supports only structural interventions whose mechanics were formally verified in Phase 6 and Phase 7:
1. **`NODE_REMOVAL`:** Hypothetical total elimination of package node $v^*$ and all incident dependency arcs.
2. **`EDGE_REMOVAL`:** Hypothetical decoupling of directed dependency constraint $u^* \to v^*$.

### 2.2 Candidate Action Pool
The candidate action pool is strictly bounded and derived from empirical Phase 3 vulnerability assessments and Phase 6/7 scenario analyses. Runtime and all-declarations views are kept strictly distinct.

#### Primary Runtime Candidate Pool ($\mathcal{A}_{\text{rt}}$, 10 Core Actions)
1. `ACT_NODE_HOEK`: Node removal of `hoek` (GHSA-c429-5p7v-vgjp, HIGH severity, baseline reach 9, in-degree 8, out-degree 0).
2. `ACT_NODE_AMMO`: Node removal of `ammo` (GHSA-mg85-8mv5-ffjr, HIGH severity, baseline reach 1, in-degree 1, out-degree 1).
3. `ACT_NODE_REQUEST`: Node removal of `request` (GHSA-p8p7-x288-28g6, MODERATE severity, baseline reach 2, in-degree 2, out-degree 16).
4. `ACT_NODE_HAPI`: Node removal of `hapi` (GHSA-7hx8-2rxv-66xv, HIGH severity, baseline reach 0, in-degree 0, out-degree 7).
5. `ACT_NODE_NODE_FORGE`: Node removal of isolate `node-forge` (GHSA-86w9-cpqp-85rv, HIGH severity, baseline reach 0, in-degree 0, out-degree 0).
6. `ACT_NODE_URLLIB`: Node removal of leaf `urllib` (GHSA-hq3h-g68c-hp78, HIGH severity, baseline reach 0, in-degree 0, out-degree 5).
7. `ACT_EDGE_HAPI_HOEK`: Decouple direct edge `hapi -> hoek` (surgical decoupling on vulnerable path).
8. `ACT_EDGE_HAPI_AMMO`: Decouple direct edge `hapi -> ammo` (surgical decoupling on vulnerable path).
9. `ACT_EDGE_AMMO_HOEK`: Decouple direct edge `ammo -> hoek` (surgical decoupling on vulnerable path).
10. `ACT_EDGE_COVERALLS_REQUEST`: Decouple direct edge `coveralls -> request` (surgical decoupling on vulnerable path).

#### Structural Hub Controls (Zero Known Advisories, 2 Actions)
11. `ACT_NODE_SEMVER`: Node removal of foundational hub `semver` (`NO_KNOWN_MATCH`, in-degree 49, out-degree 0).
12. `ACT_NODE_DEBUG`: Node removal of foundational bridge hub `debug` (`NO_KNOWN_MATCH`, in-degree 42, out-degree 1).

### 2.3 Feasibility and Missing Evidence Representation
Every candidate action explicitly records its empirical verification status:
- `feasibility_status`: `FEASIBLE_HYPOTHETICAL` (modeled in graph algorithms).
- `compatibility_verified`: `False` (unverified; no integration tests executed).
- `replacement_available`: `False` (unverified; no verified drop-in library identified).
- `remediation_verified`: `False` (unverified; topological decoupling != vulnerability remediation).
- Packages with query errors (`@typescript/native`, `@repo/tsconfig`) have `vulnerability_status = QUERY_FAILED` and are excluded from positive-advisory benefit credit.

---

## 3. Cost and Effort Models

Because empirical developer-hour data for package refactoring is not published in package registries, SentinelGraph **does not fabricate measured remediation costs**. Instead, the engine specifies three explicitly defined, transparent **Hypothetical Effort Unit (HEU)** models and performs sensitivity analyses across them:

### 3.1 Model 1: Uniform Effort Model (`cost_uniform`)
Every candidate action costs exactly 1.0 HEU:
$$c_{\text{uniform}}(a) = 1.0 \quad \forall a \in \mathcal{A}$$
*Interpretation:* Represents a pure cardinal budget constraint limiting the total number of actions ($|S| \le B$).

### 3.2 Model 2: Action-Type Effort Model (`cost_by_type`)
Differentiates surgical edge refactoring from full package replacement:
- **Edge Decoupling (`EDGE_REMOVAL`):** 1.0 HEU (targeted refactoring of call sites between two packages).
- **Leaf Package Removal (`NODE_REMOVAL`, out-degree 0 or in-degree 0):** 2.0 HEU (eliminating a peripheral library).
- **Intermediate Package Removal (`NODE_REMOVAL`, in-degree > 0 and out-degree > 0):** 3.0 HEU (severing both upstream and downstream connections).
- **Foundational Hub Removal (`NODE_REMOVAL`, in-degree $\ge 40$):** 5.0 HEU (extensive architectural refactoring across numerous consuming clients).

### 3.3 Model 3: In-Degree Client Complexity Model (`cost_by_degree`)
Reflects client-side migration burden scaling with dependent consumers:
$$c_{\text{degree}}(a) = 1.0 + 0.1 \times \text{in\_degree}(a)$$
(e.g., isolate `node-forge` costs 1.0 HEU; `ammo` costs 1.1 HEU; `hoek` costs 1.8 HEU; `debug` costs 5.2 HEU).

---

## 4. Objective Functions and Combinatorial Overlap

Security decision-makers balance systemic topological blast-radius reduction against targeting confirmed vulnerabilities. The engine implements two primary objectives and one parameterized trade-off objective:

### 4.1 Combined Graph Mutation State ($G_S$)
Let $S \subseteq \mathcal{A}$ be a subset of chosen candidate actions.
The mutated graph $G_S = (V_S, E_S)$ is constructed from factual baseline $G_0 = (V_0, E_0)$ by applying all interventions in $S$ simultaneously:
1. If $\text{RemoveNode}(v) \in S$, remove node $v$ and all incident edges.
2. If $\text{RemoveEdge}(u, v) \in S$ and both $u, v \in V_S$, remove directed edge $u \to v$.
3. All reachability values $R_{\text{down}}^{G_S}(p)$ are recalculated **from scratch** on $G_S$ using cycle-safe reversed BFS.

### 4.2 Objective 1: Pure Structural Mitigation Objective ($J_{\text{struct}}$)
Maximizes total cumulative downstream reach citations eliminated across all surviving packages:
$$J_{\text{struct}}(S) = \sum_{p \in V_S} \max\left(0, R_{\text{down}}^{G_0}(p) - R_{\text{down}}^{G_S}(p)\right)$$
*Properties:*
- Directly penalizes topological blast radius.
- **Strictly avoids double-counting:** Recalculating on $G_S$ naturally accounts for overlapping and redundant paths.

### 4.3 Objective 2: Vulnerability-Aware Objective ($J_{\text{vuln}}$)
Measures the elimination of exposure to confirmed OSV advisories:
$$J_{\text{vuln}}(S) = \sum_{a \in S} W_{\text{vuln}}(a)$$
Where severity weights define a standardized optimization utility scale:
- `CRITICAL` severity match: 1.0
- `HIGH` severity match: 1.0
- `MODERATE` severity match: 0.5
- `LOW` severity match: 0.25
- `NO_KNOWN_MATCH` / `QUERY_FAILED` / `INCONCLUSIVE`: 0.0

*Distinction from Phase 4.2 Scoring:* While Phase 4.2 Method M1 defined an ordinal ranking score (CRITICAL=1.0, HIGH=0.8, MODERATE=0.5, LOW=0.2, UNKNOWN=0.35) for population rank concordance, Phase 8 intentionally defines a discrete standardized utility scale where HIGH represents unit utility (1.0), MODERATE represents half utility (0.5), and LOW represents quarter utility (0.25) per mitigated advisory target. Phase 8 utility weights are structurally aligned with CVSS severity tiers but lack direct numerical equivalence to Phase 4.2 M1 ranking scores.

*Epistemic Status Qualification:* A zero vulnerability score indicates **no confirmed vulnerability reward under this objective**; it does not denote that `QUERY_FAILED` or un-evaluated packages are verified safe. Unconfirmed states are assigned 0.0 reward to avoid rewarding hypothetical fixes without advisory evidence, preserving explicit distinction between data retrieval gaps and verified absence of advisories.

### 4.4 Objective 3: Parameterized Bi-Criterion Trade-off ($J_{\text{combined}}$)
$$J_{\text{combined}}(S; \alpha) = \alpha \cdot \widetilde{J}_{\text{vuln}}(S) + (1 - \alpha) \cdot \widetilde{J}_{\text{struct}}(S)$$
where $\widetilde{J}_{\text{vuln}}(S) = \min\left(1.0, \frac{J_{\text{vuln}}(S)}{6.0}\right)$ and $\widetilde{J}_{\text{struct}}(S) = \min\left(1.0, \frac{J_{\text{struct}}(S)}{100.0}\right)$:
- **Vulnerability Divisor ($6.0$):** Operates as a proven mathematical upper bound for every attainable vulnerability sum in the 12-candidate pool (maximum attainable sum across all unique vulnerable targets is $5.5 \le 6.0$).
- **Structural Divisor ($100.0$):** Operates as an empirical scale factor and saturation threshold rather than an asymptotic supremum. For the 12-candidate pool, unconstrained subsets can attain up to 135 citations mitigated; clamping via $\min(1.0, \cdot)$ treats structural mitigation at or above 100 citations as fully saturated utility.
- Changes to the candidate pool alter these empirical constants, meaning normalized values are comparable within a fixed candidate pool rather than across arbitrary candidate pools.

The trade-off parameter $\alpha \in [0, 1]$ enables sensitivity sweeps between pure vulnerability focus ($\alpha = 1$) and pure structural topology focus ($\alpha = 0$). Default is $\alpha = 0.5$.

---

## 5. Budget Constraints and Solvers

Given budget $B \ge 0$, the optimization problem is:
$$\max_{S \subseteq \mathcal{A}} J(S) \quad \text{subject to} \quad \sum_{a \in S} c(a) \le B$$

### 5.1 Exact Combinatorial Solver (`EXACT_OPTIMAL`)
For candidate pool $|\mathcal{A}| \le 12$, the power-set search space $\mathcal{P}(\mathcal{A})$ contains at most $2^{12} = 4,096$ candidate subsets.
- Enumerates all budget-feasible subsets $\mathcal{S}_{\text{feas}} = \{S \subseteq \mathcal{A} \mid \text{Cost}(S) \le B\}$.
- For each feasible subset, mutates $G_0$ to $G_S$ and evaluates objective $J(S)$.
- Guarantees provable **mathematical global optimality** specifically for the evaluated finite candidate pool, costs, constraints, and objective function.
- **Computational Boundary:** Exact brute-force enumeration scales as $O(2^{|\mathcal{A}|})$, which is computationally optimal for small pools ($|\mathcal{A}| \le 20$), but requires integer programming or branch-and-bound formulations if scaled to larger action pools.
- **Deterministic Tie-Breaking:** If two subsets achieve identical objective value at equal cost, the solver selects the subset whose sorted action IDs are lexicographically smaller.

### 5.2 Baseline 1: Greedy Cost-Efficiency Selector (`GREEDY_EFFICIENCY`)
Iteratively selects the unselected candidate action $a^*$ that maximizes marginal objective gain per unit cost:
$$a^* = \arg\max_{a \in \mathcal{A} \setminus S, \text{Cost}(S \cup \{a\}) \le B} \frac{J(S \cup \{a\}) - J(S)}{c(a)}$$
until no remaining candidate can fit within the remaining budget.

### 5.3 Baseline 2: Score-Based Priority Ranking (`PRIORITY_RANKING`)
Sorts candidate actions in descending order of their Phase 4.2 composite score (M7 combined additive or M1 severity) and greedily packs actions into the budget without dynamic graph recalculation.

---

## 6. Output Schemas and Artifact Specifications

All optimization artifacts are exported under:
`E:\SentinelGraph\dataset_bundle\processed\optimization\`

All CSV files use UTF-8 with BOM (`utf-8-sig`) and deterministic ordering.

### 6.1 `optimization_candidates.csv`
- `action_id`: Unique identifier (e.g., `ACT_NODE_HOEK`, `ACT_EDGE_HAPI_AMMO`).
- `action_type`: `NODE_REMOVAL` or `EDGE_REMOVAL`.
- `target_entity`: Package name or `src -> tgt`.
- `graph_view`: `runtime_induced`.
- `vulnerability_status`: `MATCHED_VULNERABILITY`, `NO_KNOWN_MATCH`, `QUERY_FAILED`.
- `advisory_id`: OSV identifier or empty.
- `severity`: `HIGH`, `MODERATE`, `NONE`, `UNKNOWN`.
- `standalone_reach_mitigated`: Reach reduction if executed in isolation.
- `effort_uniform`, `effort_by_type`, `effort_by_degree`: Cost under each model.
- `feasibility_status`: `FEASIBLE_HYPOTHETICAL`.
- `compatibility_verified`, `replacement_available`, `remediation_verified`: `False`.
- `notes`: Domain disclosure.

### 6.2 `optimization_solutions.csv`
- `solution_id`: Identifier (e.g., `SOL_EXACT_B3_UNIFORM_STRUCT`).
- `method`: `EXACT_OPTIMAL`, `GREEDY_EFFICIENCY`, `RANK_M7`, `RANK_M1`.
- `objective_type`: `STRUCTURAL_MITIGATION`, `VULNERABILITY_AWARE`, `BALANCED`.
- `cost_model`: `UNIFORM`, `BY_TYPE`, `BY_DEGREE`.
- `budget`: Configured budget.
- `total_cost`: Sum of costs of selected actions.
- `budget_utilized`: Fraction of budget used.
- `actions_selected_count`: Number of selected actions.
- `selected_action_ids`: Semicolon-delimited action IDs.
- `objective_value`: Achieved objective score.
- `reach_mitigated_total`: Total reach reduction.
- `packages_reach_reduced`: Count of packages with reach decreased.
- `positive_advisories_addressed`: Count of vulnerable packages addressed.
- `solver_status`: `OPTIMAL`, `FEASIBLE`, `FEASIBLE_EMPTY`.
- `computation_time_ms`: Execution time.

### 6.3 `optimization_selected_actions.csv`
Normalized action-level selection mapping:
- `solution_id`, `action_id`, `action_type`, `target_entity`, `cost_allocated`, `vulnerability_status`, `severity`, `standalone_reach_mitigated`, `selection_order`.

### 6.4 `optimization_budget_sensitivity.csv`
Multi-budget sweep across 32 configurations: 2 cost models (`UNIFORM`, `BY_TYPE`) $\times$ 2 objective types (`STRUCTURAL_MITIGATION`, `VULNERABILITY_AWARE`) $\times$ 8 budget tiers ($B \in \{0.0, 1.0, 2.0, 3.0, 4.0, 5.0, 8.0, 10.0\}$):
- `budget_tier`, `cost_model`, `objective_type`, `solver_method`, `total_cost`, `selected_actions_count`, `selected_action_ids`, `reach_mitigated`, `advisories_addressed`, `objective_value`, `marginal_gain`.

### 6.5 `optimization_method_comparison.csv`
Head-to-head comparison between `EXACT_OPTIMAL`, `GREEDY_EFFICIENCY`, and `PRIORITY_RANKING` at fixed budgets:
- `comparison_id`, `budget`, `cost_model`, `objective_type`, `exact_objective`, `exact_reach_mitigated`, `exact_cost`, `exact_actions`, `greedy_objective`, `greedy_reach_mitigated`, `greedy_cost`, `greedy_actions`, `optimality_gap`, `overlap_benefit_delta`.

### 6.6 Validation Deliverables
- `validation/phase8_optimization_validation_report.csv` (12 deterministic checks).
- `validation/phase8_optimization_summary.json` (metadata and verification hashes).
- Mirrored to `dataset_bundle/validation/`.

---

## 7. Deterministic Validation Checks

The validation suite executes 12 deterministic verification checks:
1. `OPT_VAL_01`: Candidate Manifest Integrity — All candidate actions defined with explicit types, entities, costs, and unverified flags.
2. `OPT_VAL_02`: Zero Budget Handling — Budget = 0.0 yields empty selection with cost = 0.0, objective = 0.0, and status = FEASIBLE_EMPTY.
3. `OPT_VAL_03`: Budget Constraint Invariant — `total_cost <= budget + 1e-9` strictly holds across all solutions.
4. `OPT_VAL_04`: Non-Overlapping Invariance — For disjoint actions (`urllib` and `node-forge`), combined reach mitigation equals sum of individual mitigations.
5. `OPT_VAL_05`: Overlapping Path Recalculation — For overlapping actions (`ACT_NODE_AMMO` and `ACT_EDGE_HAPI_AMMO`), combined mitigation does not double count ($\Delta R(\text{combined}) < \Delta R(a_1) + \Delta R(a_2)$).
6. `OPT_VAL_06`: Alternate Path Synergistic Decoupling — Severing both `hapi -> hoek` and `ammo -> hoek` completely isolates `hoek` from `hapi`, unlike either severed individually.
7. `OPT_VAL_07`: Optimality Gap Non-Negativity — $J_{\text{exact}} \ge J_{\text{greedy}}$ and $J_{\text{exact}} \ge J_{\text{ranking}}$ holds for all budgets and objectives.
8. `OPT_VAL_08`: Deterministic Tie-Breaking — Equal-value subsets resolved deterministically by lexicographical action ID ordering.
9. `OPT_VAL_09`: Open-World & Uncertainty Preservation — Zero advisory credit for `NO_KNOWN_MATCH` or `QUERY_FAILED` packages.
10. `OPT_VAL_10`: Scientific Boundaries Compliance — Zero forbidden remediation words; mandatory disclosures present.
11. `OPT_VAL_11`: Sensitivity Monotonicity — Optimal objective value is monotonically non-decreasing as budget increases ($J(B_{k+1}) \ge J(B_k)$).
12. `OPT_VAL_12`: Export Artifact Integrity — All 5 primary CSV tables and JSON summary exist, non-empty, and valid UTF-8.
