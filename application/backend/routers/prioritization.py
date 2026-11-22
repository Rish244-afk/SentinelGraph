"""
SentinelGraph API - Risk Prioritization & Evaluation Router.
"""

from typing import Optional
from fastapi import APIRouter, Query
from application.backend.services.data_service import DataService

router = APIRouter(prefix="/api/prioritization", tags=["Prioritization & Scoring"])


@router.get("/scores")
def get_prioritization_scores(
    model: str = Query("M7", description="Model code: M1, M2, M3, M4, M5, M6, M7, M8"),
    alpha: Optional[float] = Query(None, description="Optional dynamic alpha for M7 recalculation [0.0 - 1.0]", ge=0.0, le=1.0),
    search: Optional[str] = Query(None, description="Filter package name"),
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=1000),
):
    ds = DataService.get_instance()
    scores = ds.get_package_prioritization_scores()

    # Column mappings
    score_col = f"{model.lower()}_score"
    rank_col = f"{model.lower()}_avg_rank"

    # Map model to exact CSV column names
    col_map = {
        "M1": ("m1_vuln_severity_score", "m1_vuln_severity_avg_rank"),
        "M2": ("m2_graph_pagerank_score", "m2_graph_pagerank_avg_rank"),
        "M3": ("m3_graph_indegree_score", "m3_graph_indegree_avg_rank"),
        "M4": ("m4_graph_reach_score", "m4_graph_reach_avg_rank"),
        "M5": ("m5_graph_composite_score", "m5_graph_composite_avg_rank"),
        "M6": ("m6_combined_gated_score", "m6_combined_gated_avg_rank"),
        "M7": ("m7_combined_additive_score", "m7_combined_additive_avg_rank"),
        "M8": ("m8_sensitivity_all_score", "m8_sensitivity_all_avg_rank"),
    }

    s_col, r_col = col_map.get(model.upper(), ("m7_combined_additive_score", "m7_combined_additive_avg_rank"))

    items = []
    for s in scores:
        pkg = s["package_name"]
        if search and search.lower() not in pkg.lower():
            continue

        raw_score = float(s.get(s_col, 0))
        raw_rank = float(s.get(r_col, 0))

        # Dynamic alpha recalculation for M7 if alpha is requested
        if model.upper() == "M7" and alpha is not None:
            m1 = float(s.get("m1_vuln_severity_score", 0))
            m5 = float(s.get("m5_graph_composite_score", 0))
            raw_score = (alpha * m1) + ((1.0 - alpha) * m5)

        items.append({
            "package_name": pkg,
            "version": s.get("collected_version", ""),
            "status": s.get("vulnerability_assessment_status", "NO_KNOWN_MATCH"),
            "matched_advisories_count": int(s.get("matched_advisories_count", 0)),
            "mapped_vulnerability_severity": float(s.get("mapped_vulnerability_severity", 0)),
            "m1_score": float(s.get("m1_vuln_severity_score", 0)),
            "m1_rank": float(s.get("m1_vuln_severity_avg_rank", 0)),
            "m5_score": float(s.get("m5_graph_composite_score", 0)),
            "m5_rank": float(s.get("m5_graph_composite_avg_rank", 0)),
            "m6_score": float(s.get("m6_combined_gated_score", 0)),
            "m6_rank": float(s.get("m6_combined_gated_avg_rank", 0)),
            "m7_score": float(s.get("m7_combined_additive_score", 0)),
            "m7_rank": float(s.get("m7_combined_additive_avg_rank", 0)),
            "active_model_score": raw_score,
            "active_model_rank": raw_rank,
        })

    # If dynamic alpha was used, recalculate ranks across items
    if model.upper() == "M7" and alpha is not None:
        items.sort(key=lambda x: x["active_model_score"], reverse=True)
        for idx, item in enumerate(items, 1):
            item["active_model_rank"] = idx
    else:
        items.sort(key=lambda x: x["active_model_score"], reverse=True)

    total_records = len(items)
    start_idx = (page - 1) * page_size
    end_idx = start_idx + page_size

    return {
        "model": model.upper(),
        "alpha_applied": alpha if alpha is not None else 0.5,
        "total": total_records,
        "page": page,
        "page_size": page_size,
        "total_pages": (total_records + page_size - 1) // page_size,
        "items": items[start_idx:end_idx],
    }


@router.get("/correlations")
def get_correlations():
    """Return pairwise rank correlations between prioritization models."""
    ds = DataService.get_instance()
    rows = ds.get_prioritization_correlations()
    return {
        "correlations": [
            {
                "method_a": r.get("method_a_id"),
                "method_a_name": r.get("method_a_name"),
                "method_b": r.get("method_b_id"),
                "method_b_name": r.get("method_b_name"),
                "spearman_rho": float(r.get("spearman_rho", 0)),
                "kendall_tau_b": float(r.get("kendall_tau_b", 0)),
                "n_observations": int(r.get("n_observations", 1000)),
                "notes": r.get("interpretation_notes", ""),
            }
            for r in rows
        ]
    }


@router.get("/alpha-sweep")
def get_alpha_sweep():
    """Return empirical alpha sensitivity results from alpha 0.0 to 1.0."""
    ds = DataService.get_instance()
    rows = ds.get_alpha_sensitivity()
    return {
        "sweep_points": [
            {
                "alpha": float(r.get("alpha", 0)),
                "spearman_rho_vs_baseline": float(r.get("spearman_rho_vs_baseline_0_5", 0)),
                "mean_score": float(r.get("mean_score", 0)),
                "hoek_rank": float(r.get("hoek_rank", 0)),
                "ammo_rank": float(r.get("ammo_rank", 0)),
                "hapi_rank": float(r.get("hapi_rank", 0)),
                "node_forge_rank": float(r.get("node_forge_rank", 0)),
                "urllib_rank": float(r.get("urllib_rank", 0)),
                "request_rank": float(r.get("request_rank", 0)),
                "characterization": r.get("operational_characterization", ""),
            }
            for r in rows
        ]
    }
