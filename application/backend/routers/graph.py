"""
SentinelGraph API - Graph Intelligence & 3D Universe Router.
"""

from typing import Optional
from fastapi import APIRouter, HTTPException, Query
from application.backend.services.data_service import DataService

router = APIRouter(prefix="/api/graph", tags=["Graph Intelligence"])


@router.get("/data")
def get_graph_data(
    view: str = Query("runtime_induced", description="GraphML view: runtime_induced, runtime, or all"),
    limit: int = Query(1000, description="Maximum nodes for progressive rendering", ge=10, le=4500),
    focus: Optional[str] = Query(None, description="Optional package name to isolate ego-network"),
):
    ds = DataService.get_instance()
    try:
        return ds.get_3d_graph_data(view=view, limit=limit, focus_package=focus)
    except FileNotFoundError as e:
        raise HTTPException(status_code=404, detail=str(e))


@router.get("/package/{package_name}")
def get_package_intel(package_name: str):
    ds = DataService.get_instance()
    detail = ds.get_package_detail(package_name)
    if detail is None:
        raise HTTPException(
            status_code=404,
            detail=f"Package '{package_name}' not found in canonical dataset.",
        )
    return detail


@router.get("/search")
def search_packages(q: str = Query("", min_length=1, description="Query prefix")):
    ds = DataService.get_instance()
    query = q.strip().lower()
    whitelist = sorted(list(ds.get_package_whitelist()))
    matches = [name for name in whitelist if query in name.lower()][:25]
    return {"query": q, "count": len(matches), "results": matches}
