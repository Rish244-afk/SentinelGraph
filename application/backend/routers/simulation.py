"""
SentinelGraph API - What-If Simulation Lab Router.
"""

from typing import Optional, List
import networkx as nx
from pydantic import BaseModel, Field
from fastapi import APIRouter, HTTPException
from application.backend.services.data_service import DataService

router = APIRouter(prefix="/api/simulation", tags=["Simulation Lab"])


class SimulationRunRequest(BaseModel):
    graph_view: str = Field(default="runtime_induced", description="Graph view: 'runtime_induced' or 'all'")
    action_type: str = Field(..., description="Action to simulate: 'REMOVE_NODE' or 'REMOVE_EDGE'")
    target_node: Optional[str] = Field(default=None, description="Package name to remove (for REMOVE_NODE)")
    source_package: Optional[str] = Field(default=None, description="Source package (consumer) of edge to sever")
    target_package: Optional[str] = Field(default=None, description="Target package (dependency) of edge to sever")


@router.post("/run")
def run_interactive_simulation(req: SimulationRunRequest):
    """
    Execute real-time on-the-fly graph simulation over an in-memory clone of the dependency graph.
    Computes exact topological deltas (nodes, edges, largest WCC, components) and affected downstream dependents.
    """
    ds = DataService.get_instance()
    try:
        base_g = ds.get_graph(req.graph_view)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Invalid graph view: {req.graph_view}")

    # Strictly execute on an in-memory clone to preserve zero-mutation safeguards
    sim_g = base_g.copy()

    baseline_nodes = sim_g.number_of_nodes()
    baseline_edges = sim_g.number_of_edges()

    wcc_baseline = [len(c) for c in nx.weakly_connected_components(sim_g)]
    baseline_largest_wcc = max(wcc_baseline) if wcc_baseline else 0
    baseline_components_count = len(wcc_baseline)

    affected_packages = []

    if req.action_type == "REMOVE_NODE":
        if not req.target_node:
            raise HTTPException(status_code=422, detail="target_node is required for REMOVE_NODE action.")
        target = req.target_node.strip()
        if not sim_g.has_node(target):
            raise HTTPException(status_code=404, detail=f"Package '{target}' not found in the {req.graph_view} graph.")

        # In SentinelGraph convention: Edge A -> B denotes Package A depends on Package B.
        # Direct dependents (callers): predecessors of target (A such that A -> target)
        direct_dependents = list(sim_g.predecessors(target))
        # Transitive dependents: all ancestors in directed graph (nodes with a directed path to target)
        try:
            downstream_ancestors = list(nx.ancestors(sim_g, target))
        except Exception:
            downstream_ancestors = []

        # Remove the node from the clone
        sim_g.remove_node(target)

        # Record impact on top direct and transitive dependents
        candidate_affected = direct_dependents + [a for a in downstream_ancestors if a not in direct_dependents]
        for dep in candidate_affected[:50]:
            post_in = sim_g.in_degree(dep) if sim_g.has_node(dep) else 0
            post_out = sim_g.out_degree(dep) if sim_g.has_node(dep) else 0
            affected_packages.append({
                "package_name": dep,
                "relationship": "DIRECT_DEPENDENT" if dep in direct_dependents else "TRANSITIVE_DEPENDENT",
                "pre_in_degree": base_g.in_degree(dep),
                "post_in_degree": post_in,
                "pre_out_degree": base_g.out_degree(dep),
                "post_out_degree": post_out,
                "delta_out_degree": post_out - base_g.out_degree(dep),
            })

    elif req.action_type == "REMOVE_EDGE":
        if not req.source_package or not req.target_package:
            raise HTTPException(status_code=422, detail="Both source_package and target_package are required for REMOVE_EDGE.")
        u = req.source_package.strip()
        v = req.target_package.strip()
        if not sim_g.has_edge(u, v):
            raise HTTPException(status_code=404, detail=f"Directed edge '{u}' -> '{v}' not found in the graph.")

        sim_g.remove_edge(u, v)

        affected_packages.append({
            "package_name": u,
            "relationship": "EDGE_SOURCE_CALLER",
            "pre_out_degree": base_g.out_degree(u),
            "post_out_degree": sim_g.out_degree(u),
            "delta_out_degree": -1,
            "pre_in_degree": base_g.in_degree(u),
            "post_in_degree": sim_g.in_degree(u),
        })
        affected_packages.append({
            "package_name": v,
            "relationship": "EDGE_TARGET_DEPENDENCY",
            "pre_in_degree": base_g.in_degree(v),
            "post_in_degree": sim_g.in_degree(v),
            "delta_in_degree": -1,
            "pre_out_degree": base_g.out_degree(v),
            "post_out_degree": sim_g.out_degree(v),
        })
    else:
        raise HTTPException(
            status_code=422,
            detail=f"Unsupported action_type: '{req.action_type}'. Supported actions: 'REMOVE_NODE', 'REMOVE_EDGE'."
        )

    # Post simulation graph metrics
    post_nodes = sim_g.number_of_nodes()
    post_edges = sim_g.number_of_edges()
    wcc_post = [len(c) for c in nx.weakly_connected_components(sim_g)]
    post_largest_wcc = max(wcc_post) if wcc_post else 0
    post_components_count = len(wcc_post)

    delta_nodes = post_nodes - baseline_nodes
    delta_edges = post_edges - baseline_edges
    delta_wcc_size = post_largest_wcc - baseline_largest_wcc
    delta_components = post_components_count - baseline_components_count

    return {
        "status": "SIMULATION_SUCCESS",
        "action_type": req.action_type,
        "graph_view": req.graph_view,
        "target": req.target_node if req.action_type == "REMOVE_NODE" else f"{req.source_package} -> {req.target_package}",
        "metrics": {
            "baseline_nodes": baseline_nodes,
            "post_nodes": post_nodes,
            "delta_nodes": delta_nodes,
            "baseline_edges": baseline_edges,
            "post_edges": post_edges,
            "delta_edges": delta_edges,
            "baseline_largest_wcc_size": baseline_largest_wcc,
            "post_largest_wcc_size": post_largest_wcc,
            "delta_largest_wcc_size": delta_wcc_size,
            "baseline_components_count": baseline_components_count,
            "post_components_count": post_components_count,
            "delta_components_count": delta_components,
            "affected_nodes_count": len(affected_packages),
        },
        "affected_nodes": affected_packages,
        "scientific_disclaimer": (
            "Hypothetical Cascade Modeling: Computed dynamically on an in-memory clone of the frozen research graph. "
            "Simulated removals represent topological graph states, not production package refactorings."
        ),
    }


@router.get("/scenarios")
def list_scenarios():
    ds = DataService.get_instance()
    scenarios = ds.get_simulation_scenarios()
    results = {r["scenario_id"]: r for r in ds.get_simulation_results()}

    items = []
    for s in scenarios:
        sc_id = s["scenario_id"]
        res = results.get(sc_id, {})
        items.append({
            "scenario_id": sc_id,
            "scenario_type": s.get("scenario_type"),
            "graph_view": s.get("graph_view"),
            "target_node": s.get("target_node"),
            "source_package": s.get("source_package"),
            "target_package": s.get("target_package"),
            "description": s.get("description"),
            "execution_status": s.get("execution_status"),
            "delta_nodes": int(res.get("delta_nodes", 0)) if res else 0,
            "delta_edges": int(res.get("delta_edges", 0)) if res else 0,
            "delta_isolates": int(res.get("delta_isolates", 0)) if res else 0,
            "delta_wcc_size": int(res.get("delta_largest_wcc_size", 0)) if res else 0,
            "affected_nodes_count": int(res.get("affected_nodes_count", 0)) if res else 0,
        })

    return {
        "count": len(items),
        "scenarios": items,
        "disclaimer": (
            "Hypothetical Cascade Modeling: Results reflect structural simulation over the frozen 1,000-package "
            "induced runtime graph under closed-world static assumptions. No live software packages were uninstalled."
        ),
    }


@router.get("/scenarios/{scenario_id}")
def get_scenario_detail(scenario_id: str):
    ds = DataService.get_instance()
    scenarios = ds.get_simulation_scenarios()
    sc = next((s for s in scenarios if s["scenario_id"] == scenario_id), None)
    if sc is None:
        raise HTTPException(status_code=404, detail=f"Scenario '{scenario_id}' not found.")

    results = {r["scenario_id"]: r for r in ds.get_simulation_results()}
    res = results.get(scenario_id, {})

    all_affected = ds.get_simulation_affected_nodes()
    scenario_affected = [a for a in all_affected if a["scenario_id"] == scenario_id]

    affected_nodes = [
        {
            "package_name": a["package_name"],
            "pre_in_degree": int(a.get("pre_in_degree", 0)),
            "post_in_degree": int(a.get("post_in_degree", 0)),
            "delta_in_degree": int(a.get("delta_in_degree", 0)),
            "pre_out_degree": int(a.get("pre_out_degree", 0)),
            "post_out_degree": int(a.get("post_out_degree", 0)),
            "delta_out_degree": int(a.get("delta_out_degree", 0)),
            "pre_downstream_reach": int(a.get("pre_downstream_reach", 0)),
            "post_downstream_reach": int(a.get("post_downstream_reach", 0)),
            "delta_downstream_reach": int(a.get("delta_downstream_reach", 0)),
            "change_type": a.get("change_type", "MODIFIED"),
        }
        for a in scenario_affected
    ]

    return {
        "scenario_id": scenario_id,
        "scenario_type": sc.get("scenario_type"),
        "target_node": sc.get("target_node"),
        "description": sc.get("description"),
        "execution_status": sc.get("execution_status"),
        "metrics": {
            "baseline_nodes": int(res.get("baseline_nodes", 1000)),
            "baseline_edges": int(res.get("baseline_edges", 2223)),
            "baseline_largest_wcc_size": int(res.get("baseline_largest_wcc_size", 985)),
            "post_nodes": int(res.get("post_nodes", 1000)),
            "post_edges": int(res.get("post_edges", 2223)),
            "post_largest_wcc_size": int(res.get("post_largest_wcc_size", 985)),
            "delta_nodes": int(res.get("delta_nodes", 0)),
            "delta_edges": int(res.get("delta_edges", 0)),
            "delta_isolates": int(res.get("delta_isolates", 0)),
            "delta_wcc_size": int(res.get("delta_largest_wcc_size", 0)),
            "affected_nodes_count": int(res.get("affected_nodes_count", 0)),
        },
        "affected_nodes": affected_nodes[:100],  # Return up to 100 top affected nodes for performance
    }
