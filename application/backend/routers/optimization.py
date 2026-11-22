"""
SentinelGraph API - Remediation Optimization Router.
"""

from fastapi import APIRouter
from application.backend.services.data_service import DataService

router = APIRouter(prefix="/api/optimization", tags=["Optimization Explorer"])


@router.get("/solutions")
def list_solutions():
    ds = DataService.get_instance()
    solutions = ds.get_optimization_solutions()
    actions = ds.get_optimization_selected_actions()

    actions_by_sol = {}
    for a in actions:
        sol_id = a["solution_id"]
        actions_by_sol.setdefault(sol_id, []).append({
            "action_id": a.get("action_id"),
            "action_type": a.get("action_type"),
            "target_entity": a.get("target_entity"),
            "cost_allocated": float(a.get("cost_allocated", 1.0)),
            "vulnerability_status": a.get("vulnerability_status"),
            "severity": a.get("severity"),
            "standalone_reach_mitigated": int(a.get("standalone_reach_mitigated", 0)),
            "selection_order": int(a.get("selection_order", 1)),
        })

    items = []
    for s in solutions:
        sol_id = s["solution_id"]
        items.append({
            "solution_id": sol_id,
            "method": s.get("method"),
            "objective_type": s.get("objective_type"),
            "cost_model": s.get("cost_model"),
            "budget": float(s.get("budget", 0)),
            "total_cost": float(s.get("total_cost", 0)),
            "budget_utilized": float(s.get("budget_utilized", 0)),
            "actions_selected_count": int(s.get("actions_selected_count", 0)),
            "objective_value": float(s.get("objective_value", 0)),
            "reach_mitigated_total": int(s.get("reach_mitigated_total", 0)),
            "packages_reach_reduced": int(s.get("packages_reach_reduced", 0)),
            "positive_advisories_addressed": int(s.get("positive_advisories_addressed", 0)),
            "solver_status": s.get("solver_status"),
            "computation_time_ms": float(s.get("computation_time_ms", 0)),
            "actions": actions_by_sol.get(sol_id, []),
        })

    return {
        "count": len(items),
        "solutions": items,
        "academic_disclaimer": (
            "Hypothetical Remediation Heuristic: Effort models and mitigation rewards represent mathematical "
            "optimization over static dependency graph abstractions. They do not represent verified pull requests "
            "or operational software changes."
        ),
    }


@router.get("/budget-sensitivity")
def get_budget_sensitivity():
    ds = DataService.get_instance()
    rows = ds.get_optimization_budget_sensitivity()
    return {
        "sensitivity_records": [
            {
                "budget_tier": float(r.get("budget_tier", 0)),
                "cost_model": r.get("cost_model"),
                "objective_type": r.get("objective_type"),
                "solver_method": r.get("solver_method"),
                "total_cost": float(r.get("total_cost", 0)),
                "selected_actions_count": int(r.get("selected_actions_count", 0)),
                "reach_mitigated": int(r.get("reach_mitigated", 0)),
                "advisories_addressed": int(r.get("advisories_addressed", 0)),
                "objective_value": float(r.get("objective_value", 0)),
                "marginal_gain": float(r.get("marginal_gain", 0)),
            }
            for r in rows
        ]
    }


@router.get("/candidates")
def get_candidate_actions():
    ds = DataService.get_instance()
    candidates = ds.get_optimization_candidates()
    return {
        "count": len(candidates),
        "candidates": [
            {
                "action_id": c.get("action_id"),
                "action_type": c.get("action_type"),
                "target_entity": c.get("target_entity"),
                "uniform_cost": float(c.get("uniform_cost", 1.0)),
                "complexity_cost": float(c.get("complexity_cost", 1.0)),
                "standalone_reach_mitigated": int(c.get("standalone_reach_mitigated", 0)),
                "is_vulnerable": c.get("is_vulnerable") == "True",
                "severity": c.get("severity"),
            }
            for c in candidates
        ],
    }
