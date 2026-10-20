# SentinelGraph — Phase 8.1 / 8.2: Optimization Methodology Audit & Targeted Remediation

**Project Title:** Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization  
**Phase:** 8.1 (Audit) & 8.2 (Targeted Remediation)  
**Audit Date:** 2026-10-17  
**Artifact Paths:**
- Primary: [`validation/phase8_optimization_methodology_audit.md`](file:///E:/SentinelGraph/validation/phase8_optimization_methodology_audit.md)
- Mirror: [`dataset_bundle/validation/phase8_optimization_methodology_audit.md`](file:///E:/SentinelGraph/dataset_bundle/validation/phase8_optimization_methodology_audit.md)
- Audit CSV: [`dataset_bundle/validation/phase8_optimization_methodology_audit.csv`](file:///E:/SentinelGraph/dataset_bundle/validation/phase8_optimization_methodology_audit.csv)  
**Status:** Audit Completed & Remediated — **10/10 RESOLVED / PASS** (Prior Phase 8.1 Audit: 9 PASS, 1 REVIEW, 0 FAIL)

---

## 1. Executive Summary & Remediation Change Log

This document records the comprehensive academic, mathematical, and empirical audit of the Phase 8.0 Remediation Optimization Engine ([`src/optimization/optimization_engine.py`](file:///E:/SentinelGraph/src/optimization/optimization_engine.py)), together with the targeted Phase 8.2 remediations.

### Historical Audit & Remediation Log
- **Phase 8.1 Baseline Audit:** Completed with **9 PASS, 1 REVIEW, 0 FAIL**. The single `REVIEW` item (OPT_AUDIT_01) identified that assigning $W_{\text{vuln}} = 0.0$ to non-matched packages without explicit distinction between `QUERY_FAILED` and `NO_KNOWN_MATCH` risked conflating data retrieval failure with verified absence of vulnerabilities. Additionally, recommendations were made to formalize normalization divisors and strictly qualify non-submodularity claims.
- **Phase 8.2 Targeted Remediation:**
  1. *Task 1 (Epistemic Status Distinction):* Verified that `CandidateAction` and output tables strictly preserve raw `vulnerability_status` (`MATCHED_VULNERABILITY`, `NO_KNOWN_MATCH`, `QUERY_FAILED`, `INCONCLUSIVE`, `INVALID_INPUT`). Formally documented that a zero vulnerability score indicates **no confirmed vulnerability reward under this objective**, not "confirmed safe." Added regression test [`test_epistemic_status_distinction_and_zero_reward`](file:///E:/SentinelGraph/tests/test_optimization.py#L305). Status updated to **RESOLVED**.
  2. *Task 2 (Normalization Bounds & Scale Semantics):* Proved that $6.0$ is a strict mathematical upper bound for the candidate pool's vulnerability sum ($5.5 \le 6.0$). Qualified that $100.0$ operates as an empirical scale factor and saturation threshold with $\min(1.0, \cdot)$ clamping, where unconstrained subsets can reach up to 135 citations. Added regression test [`test_normalization_scale_and_saturation_semantics`](file:///E:/SentinelGraph/tests/test_optimization.py#L397).
  3. *Task 3 (Non-Submodularity Correction):* Verified supermodular complementarity on a minimal 3-node synthetic graph ($A \to B, B \to C, A \to C$). Formally proved $J(\{a_1, a_2\}) - J(\{a_1\}) = 1 > 0 = J(\{a_2\}) - J(\emptyset)$. Strictly qualified that non-submodularity applies specifically to the cumulative reach mitigation objective on topologies with multi-path redundancies, and does not generalize universally. Added regression test [`test_non_submodular_complementarity_minimal_graph`](file:///E:/SentinelGraph/tests/test_optimization.py#L435).
  4. *Task 4 (Qualified Comparative Claims):* Re-framed comparative claims to explicitly state the experimental scope: 12-candidate pool, `EFFORT_BY_TYPE` cost model, budget $B=3.0$, and balanced objective. Removed universal causal generalizations, noting that greedy matched exact search under `EFFORT_UNIFORM` ($J=0.575$).
  5. *Regression Verification:* Test suite expanded from 163 to **166 tests**, all passing cleanly.

---

## 2. Itemized Verification of Audited Checks

### Check 1: Advisory Uncertainty Representation (OPT_AUDIT_01)
* **Status:** **RESOLVED** (Prior Phase 8.1: `REVIEW`)
* **Category:** Advisory Uncertainty & Epistemics
* **Observed Evidence:**
  - In `dataset_bundle/processed/vulnerability_assessments.csv`, 1,000 canonical package evaluations contain:
    - 6 packages with `MATCHED_VULNERABILITY` (`hoek`, `ammo`, `request`, `hapi`, `node-forge`, `urllib`).
    - 2 packages with `QUERY_FAILED` (`@typescript/native` v1.0.0, `@repo/tsconfig` v0.0.0) resulting from upstream OSV HTTP 404 responses.
    - 992 packages with `NO_KNOWN_MATCH`.
  - In [`src/optimization/optimization_engine.py`](file:///E:/SentinelGraph/src/optimization/optimization_engine.py), `CandidateAction` preserves the raw source `vulnerability_status`.
  - In `evaluate_objective()`, non-matched packages receive $W_{\text{vuln}} = 0.0$.
  - Phase 8.2 added comprehensive docstrings and design documentation in [`validation/phase8_optimization_design.md`](file:///E:/SentinelGraph/validation/phase8_optimization_design.md#L102-L110) clarifying:
    > "A zero vulnerability score indicates **no confirmed vulnerability reward under this objective**; it does not denote that `QUERY_FAILED` or un-evaluated packages are verified safe. Unconfirmed states are assigned 0.0 reward to avoid rewarding hypothetical fixes without advisory evidence, preserving explicit distinction between data retrieval gaps and verified absence of advisories."
  - Regression test [`test_epistemic_status_distinction_and_zero_reward`](file:///E:/SentinelGraph/tests/test_optimization.py#L305) confirms that five distinct statuses (`MATCHED_VULNERABILITY`, `NO_KNOWN_MATCH`, `QUERY_FAILED`, `INCONCLUSIVE`, `INVALID_INPUT`) remain strictly distinguishable and that zero rewards are correctly applied without string collapsing.
* **Evaluation:**
  - Epistemic status values remain distinct and uncorrupted. The methodology avoids false positives (rewarding unconfirmed fixes) while explicitly disclaiming false negatives (claiming safety without evidence).

---

### Check 2: Objective Function Normalization, Scaling, and Units (OPT_AUDIT_02)
* **Status:** **PASS**
* **Category:** Objective Function Formulation
* **Observed Evidence:**
  - The optimization engine defines three distinct objective functions:
    1. **Structural Objective ($J_{\text{struct}}$):**
       $$J_{\text{struct}}(S) = \sum_{v \in V} \max\left(0, R_{\text{down}}^{\text{base}}(v) - R_{\text{down}}^{G_S}(v)\right)$$
       - **Unit:** Integer count of reachable transitive dependency citations eliminated from the dependency network.
       - **Attainable Bound:** Exhaustive evaluation of all $2^{12} = 4,096$ candidate subsets proved that the unconstrained maximum attainable reach mitigation across the 12-candidate pool is **135 citations** (attained by subset `['ACT_NODE_REQUEST', 'ACT_NODE_HAPI', 'ACT_NODE_URLLIB', 'ACT_EDGE_AMMO_HOEK', 'ACT_NODE_DEBUG']`).
    2. **Vulnerability Objective ($J_{\text{vuln}}$):**
       $$J_{\text{vuln}}(S) = \sum_{a \in S_{\text{node}}} W(a)$$
       - **Unit:** Cumulative severity weight points mitigated ($W \in \{1.0, 0.5, 0.25\}$).
       - **Attainable Bound:** The candidate pool contains 6 unique vulnerable target packages (`hoek` 1.0, `ammo` 1.0, `request` 0.5, `hapi` 1.0, `node-forge` 1.0, `urllib` 1.0). The maximum attainable sum across all 4,096 subsets is **$5.5$**.
    3. **Combined Multi-Objective ($J_{\text{combined}}$):**
       $$J_{\text{combined}}(S, \alpha) = \alpha \cdot \min\left(1.0, \frac{J_{\text{vuln}}(S)}{6.0}\right) + (1 - \alpha) \cdot \min\left(1.0, \frac{J_{\text{struct}}(S)}{100.0}\right)$$
       - **Vulnerability Divisor ($6.0$):** Proven mathematical upper bound for every attainable subset on the 12-candidate pool ($J_{\text{vuln}}(S) \le 5.5 \le 6.0$).
       - **Structural Divisor ($100.0$):** Empirical scale factor and saturation threshold. Reach mitigation at or above 100 citations saturates to $1.0$ via $\min(1.0, \cdot)$.
       - **Comparability:** Normalization parameters are calibrated to the specific candidate pool; cross-run comparability holds within a fixed pool, but requires recalibration if candidate pools vary.
  - Regression test [`test_normalization_scale_and_saturation_semantics`](file:///E:/SentinelGraph/tests/test_optimization.py#L397) verifies that $5.5 \le 6.0$, and validates clamping at 50, 100, and 135 reach mitigation.
* **Evaluation:**
  - Normalization mechanics are mathematically proven and qualified as scale/saturation factors bounded in $[0, 1]$.

---

### Check 3: Severity-to-Weight Mapping and Ordinal Semantics (OPT_AUDIT_03)
* **Status:** **PASS**
* **Category:** Severity Weight Modeling
* **Observed Evidence:**
  - Weight definitions: CRITICAL=1.0, HIGH=1.0, MODERATE=0.5, LOW=0.25, unmapped/failed=0.0.
  - Mirrored directly from Phase 4.2 Prioritization Method M1.
  - Design document Section 4.3 explicitly establishes these as ordinal heuristic modeling assumptions derived from CVSS score tiers rather than empirical exploit probabilities.
* **Evaluation:**
  - Fully transparent, reproducible, and methodologically harmonized.

---

### Check 4: Exact Combinatorial Solver and Tie-Breaking Verification (OPT_AUDIT_04)
* **Status:** **PASS**
* **Category:** Optimization Algorithmic Correctness
* **Observed Evidence:**
  - Exact solver evaluates all $2^{12} = 4,096$ candidate subsets.
  - **Deterministic Tie-Breaking:** 1) higher objective, 2) lower cost, 3) lexicographically smaller sorted tuple of action IDs.
  - Verified on synthetic 5-node graph in `TestOptimizationSynthetic`.
  - **Qualification:** Exact combinatorial enumeration guarantees provable global optimality **specifically for the evaluated finite candidate pool, costs, constraints, and objective function**. Brute-force enumeration scales as $O(2^{|\mathcal{A}|})$, which is exact and fast for $|\mathcal{A}| \le 20$, but requires integer linear programming (ILP) or branch-and-bound if scaled to larger action sets.
* **Evaluation:**
  - Solver optimality claims are strictly and mathematically qualified.

---

### Check 5: Multi-Intervention Graph Recalculation & Overlap Resolution (OPT_AUDIT_05)
* **Status:** **PASS**
* **Category:** Structural Overlap & Graph Mechanics
* **Observed Evidence:**
  - Phase 8.0 directly mutates the graph $G_S$ and recomputes reachability, naturally accounting for path overlaps.
  - Empirical test case: `ACT_NODE_AMMO` (standalone reach 1) + `ACT_EDGE_HAPI_AMMO` (standalone reach 1) yields combined reach **1** (1 citation overlap resolved with 0 double-counting).
  - Minimal synthetic verification on 3-node graph ($A \to B, B \to C, A \to C$):
    - $a_1$: remove $B \to C \implies J(a_1) = 1$ (decouples $B$ from $C$).
    - $a_2$: remove $A \to C \implies J(a_2) = 0$ ($A$ still reaches $C$ via $B \to C$).
    - $\{a_1, a_2\}$: both removed $\implies J(a_1, a_2) = 2$ (both decoupled from $C$).
    - Marginal gains: $J(\{a_2\}) - J(\emptyset) = 0 - 0 = 0$; $J(\{a_1, a_2\}) - J(\{a_1\}) = 2 - 1 = 1$.
    - Because $J(\{a_1, a_2\}) - J(\{a_1\}) > J(\{a_2\}) - J(\emptyset)$ ($1 > 0$), this demonstrates **supermodular complementarity**.
  - **Qualification:** This non-submodular complementarity applies specifically to the cumulative reachability mitigation objective on topologies with multi-path redundancies. It does not generalize universally to all graph metrics or all topologies (e.g. tree structures).
  - Regression test [`test_non_submodular_complementarity_minimal_graph`](file:///E:/SentinelGraph/tests/test_optimization.py#L435) verifies this property.
* **Evaluation:**
  - Graph recalculation and non-submodularity proofs are exact, minimal, and properly qualified.

---

### Check 6: Budget Feasibility & Sensitivity Monotonicity (OPT_AUDIT_06)
* **Status:** **PASS**
* **Category:** Constraint Satisfaction & Sensitivity
* **Observed Evidence:**
  - All 16 production solutions strictly satisfy $\text{Cost}(S) \le B$.
  - In `optimization_budget_sensitivity.csv`, all 32 steps across 4 cost models and 8 budget tiers satisfy strict monotonicity: $J(B_{k+1}) \ge J(B_k)$ with 0 violations.
* **Evaluation:**
  - Hard constraint enforcement and objective monotonicity are verified.

---

### Check 7: Baseline Comparison Equivalence and Fairness (OPT_AUDIT_07)
* **Status:** **PASS**
* **Category:** Comparative Evaluation Rigor
* **Observed Evidence:**
  - Baselines (`EXACT_OPTIMAL`, `GREEDY_EFFICIENCY`, `RANK_M7`) evaluated under identical candidate pools ($|\mathcal{A}|=12$), cost functions, and budgets ($B=3.0$).
  - **Qualified Findings:**
    - Under the evaluated 12-candidate pool, `EFFORT_BY_TYPE` cost model, budget $B=3.0$, and balanced objective, the exact solver selected three edge decoupling actions mitigating **20 citations** ($J=0.555$), whereas greedy and rank-based selection chose node actions mitigating 1 and 0 citations ($J=0.430$ and $J=0.395$, respectively).
    - Under the `EFFORT_UNIFORM` cost model at budget $B=3.0$, greedy selection matched the exact solver ($J=0.575$).
  - Universal or causal claims that greedy selection universally fails on dependency networks have been removed; claims are strictly scoped to the tested experimental conditions.
* **Evaluation:**
  - Comparative claims are rigorous, fair, and bounded by experimental evidence.

---

### Check 8: Scientific Scoping, Claims Verification, and Disclaimers (OPT_AUDIT_08)
* **Status:** **PASS**
* **Category:** Scientific Integrity & Claims
* **Observed Evidence:**
  - All candidate actions carry `compatibility_verified = False`, `replacement_available = False`, `remediation_verified = False`, and `feasibility_status = FEASIBLE_HYPOTHETICAL`.
  - Solutions carry mandatory disclaimers framing interventions as structural graph models rather than guaranteed software engineering patches.
  - Regex audit verified 0 occurrences of prohibited terms (`remediates`, `fixes`, `secures`).
* **Evaluation:**
  - Academic integrity boundaries are rigorously upheld.

---

### Check 9: Preservation of Frozen Baseline Artifacts (OPT_AUDIT_09)
* **Status:** **PASS**
* **Category:** Artifact Integrity & Traceability
* **Observed Evidence:**
  - Upstream artifact SHA-256 checksums verified identical before and after edits:
    - `package_prioritization_scores.csv`: `F3F01D3AFF618DDE60E141058035DA164919E4A94E91401FE90EED006688DBBB`
    - `dependency_graph_induced_runtime.graphml`: 1,000 nodes, 2,223 edges, 697,383 bytes
    - `simulation_results.csv`: `675DA0147F0B3F3EA3DBC3285C7225F0F8303D5BCCCF7AC3E5C325D5850D2A3E`
    - `counterfactual_comparison_results.csv`: `6E84196C58C15BBDD4663D38F262339211DA12F1BDAC5AF2D9B9FBC73E78B52B`
    - `vulnerability_assessments.csv`: `0A2290A4AF845CDD904EEEE073C562C5BA22E8125D3713A1DCE39C3409753997`
* **Evaluation:**
  - Zero baseline drift or unauthorized mutations.

---

### Check 10: Regression Test Suite Execution (OPT_AUDIT_10)
* **Status:** **PASS**
* **Category:** Test Suite & Code Verification
* **Observed Evidence:**
  - The complete SentinelGraph regression suite executed synchronously:
    - Test Suite Count: 8 test modules.
    - Total Tests: **166 tests** (expanded by 3 targeted regression tests in `test_optimization.py`).
    - Failures: **0**
    - Errors: **0**
    - Duration: **51.8 seconds**
    - Exit Code: **0 (OK)**
* **Evaluation:**
  - Total test pass rate is 100%.

---

## 3. Mathematical Formulations & Non-Submodularity Correction

### 3.1 Knapsack Problem Formalization
The optimization problem is defined as:
$$\max_{S \subseteq \mathcal{A}} J(S) \quad \text{subject to} \quad \sum_{a \in S} c(a) \le B$$
for finite candidate pool $\mathcal{A}$ ($|\mathcal{A}|=12$). Exact enumeration guarantees global optimality for this specific combinatorial instance.

### 3.2 Non-Submodularity on Redundant Graph Topologies
In dependency networks, the structural benefit function $J_{\text{struct}}(S)$ can exhibit non-submodular behavior due to path redundancy.

Consider a minimal 3-node graph with multi-path redundancy:
$$V = \{A, B, C\}, \quad E = \{(A, B), (B, C), (A, C)\}$$
Direct dependents:
- $C$ is depended on by $B$ (via $B \to C$) and $A$ (via $A \to C$ and $A \to B \to C$). Thus $R_{\text{down}}(C) = 2$.
- $B$ is depended on by $A$ ($A \to B$). Thus $R_{\text{down}}(B) = 1$.
- Total baseline reach citations: $2 + 1 = 3$.

Now consider two candidate edge-removal interventions:
- $a_1$: Remove edge $B \to C$.
- $a_2$: Remove edge $A \to C$.

Evaluating individual and combined interventions:
1. Under intervention $\{a_1\}$: $B \to C$ is removed. $B$ no longer reaches $C$. However, $A$ still reaches $C$ via the direct edge $A \to C$. Thus $R_{\text{down}}(C)$ decreases from 2 to 1. Reach mitigated: $J(\{a_1\}) = 1$.
2. Under intervention $\{a_2\}$: $A \to C$ is removed. However, $A$ still reaches $C$ transitively via $A \to B \to C$. Both $B$ and $A$ remain in $C$'s blast radius. Reach mitigated: $J(\{a_2\}) = 0$.
3. Under combined intervention $\{a_1, a_2\}$: Both paths from $A$ and $B$ to $C$ are severed. $R_{\text{down}}(C)$ becomes 0. Total reach mitigated: $J(\{a_1, a_2\}) = 2$.

Analyzing marginal returns:
- Marginal gain of $a_2$ from the empty set:
  $$J(\emptyset \cup \{a_2\}) - J(\emptyset) = 0 - 0 = 0$$
- Marginal gain of $a_2$ in the presence of $a_1$:
  $$J(\{a_1\} \cup \{a_2\}) - J(\{a_1\}) = 2 - 1 = 1$$

Because the marginal benefit of adding $a_2$ increases when $a_1$ is already present ($1 > 0$), the objective function exhibits **supermodular complementarity**:
$$J(\{a_1, a_2\}) - J(\{a_1\}) > J(\{a_2\}) - J(\emptyset)$$

*Topological Boundaries & Qualifications:*
- This complementarity is a consequence of **multi-path topological redundancy** under the cumulative downstream reachability objective.
- It does **not** imply that all graph metrics or all dependency graphs are non-submodular. On trees, linear hierarchies, or graphs without alternative bypass routes, reachability can exhibit modular or submodular diminishing returns.
- This result demonstrates why greedy algorithms lack a universal constant-factor approximation guarantee on graphs with redundant alternate paths, providing clear mathematical rationale for exact combinatorial evaluation on small-to-moderate candidate action pools.

---

## 4. Conclusion & Readiness Certification

Phase 8.2 has successfully resolved the outstanding Phase 8.1 methodology review:
- Epistemic advisory statuses remain distinct and non-collapsing.
- Normalization bounds are proven ($6.0$ upper bound) and qualified ($100.0$ saturation threshold).
- Non-submodularity is mathematically demonstrated on a minimal synthetic graph and properly scoped.
- Comparative optimality claims are strictly bound to experimental parameters.
- All **166 tests** in the SentinelGraph test suite pass cleanly.

Phase 8.0 and 8.2 remediation optimization is formally certified and ready for Phase 9.
