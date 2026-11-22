"""
SentinelGraph API - Project Package Analyzer Router.
Analyzes user-imported package.json manifests against the SentinelGraph canonical knowledge graph.
Strictly in-memory: zero persistence or modification to frozen baseline artifacts.
"""

import json
from typing import Optional, Dict, Any, List
from pydantic import BaseModel, Field
from fastapi import APIRouter, HTTPException
from application.backend.services.data_service import DataService

router = APIRouter(prefix="/api/project", tags=["Project Analyzer"])


class ProjectAnalyzeRequest(BaseModel):
    manifest_content: str = Field(..., description="Raw text of package.json to analyze (max 512KB)")
    project_label: Optional[str] = Field(default="Imported Project", description="Optional label for the project")


@router.post("/analyze")
def analyze_project_manifest(req: ProjectAnalyzeRequest):
    """
    Parse a user-submitted package.json, extract runtime and dev dependencies,
    cross-reference with SentinelGraph's canonical 1,000 package database,
    identify known positive vulnerabilities and topological exposure.
    """
    raw_content = req.manifest_content.strip()
    if not raw_content:
        raise HTTPException(status_code=400, detail="Empty package.json content provided.")

    if len(raw_content) > 512 * 1024:
        raise HTTPException(status_code=413, detail="Manifest exceeds maximum allowed size of 512 KB.")

    try:
        data = json.loads(raw_content)
    except json.JSONDecodeError as e:
        raise HTTPException(status_code=400, detail=f"Invalid JSON format in package.json: {str(e)}")

    if not isinstance(data, dict):
        raise HTTPException(status_code=400, detail="Root of package.json must be a JSON object.")

    project_name = data.get("name", req.project_label or "unnamed-project")
    project_version = data.get("version", "1.0.0")

    raw_deps: Dict[str, str] = data.get("dependencies", {})
    raw_dev_deps: Dict[str, str] = data.get("devDependencies", {})
    raw_peer_deps: Dict[str, str] = data.get("peerDependencies", {})

    if not isinstance(raw_deps, dict):
        raw_deps = {}
    if not isinstance(raw_dev_deps, dict):
        raw_dev_deps = {}
    if not isinstance(raw_peer_deps, dict):
        raw_peer_deps = {}

    ds = DataService.get_instance()
    assessments_by_pkg = {a["package_name"]: a for a in ds.get_vulnerability_assessments()}
    metrics_by_pkg = {m["package_name"]: m for m in ds.get_package_graph_metrics()}
    scores_by_pkg = {s["package_name"]: s for s in ds.get_package_prioritization_scores()}

    advisories = ds.get_advisory_matches()
    adv_by_pkg = {}
    for a in advisories:
        adv_by_pkg.setdefault(a["package_name"], []).append(a)

    analyzed_dependencies: List[Dict[str, Any]] = []
    canonical_overlap_count = 0
    vulnerable_deps_count = 0
    vulnerable_packages: List[Dict[str, Any]] = []

    # Helper to evaluate dependency list
    def evaluate_dep(pkg: str, declared_ver: str, dep_type: str):
        nonlocal canonical_overlap_count, vulnerable_deps_count

        in_canonical = pkg in assessments_by_pkg
        if in_canonical:
            canonical_overlap_count += 1
            assessment = assessments_by_pkg[pkg]
            metric = metrics_by_pkg.get(pkg, {})
            score = scores_by_pkg.get(pkg, {})
            pkg_advs = adv_by_pkg.get(pkg, [])

            status = assessment.get("status", "NO_KNOWN_MATCH")
            is_vulnerable = status == "MATCHED_VULNERABILITY"

            if is_vulnerable:
                vulnerable_deps_count += 1
                vulnerable_packages.append({
                    "package_name": pkg,
                    "declared_version_range": declared_ver,
                    "canonical_assessed_version": assessment.get("version"),
                    "dep_type": dep_type,
                    "advisories_count": len(pkg_advs),
                    "primary_cve": pkg_advs[0].get("aliases", "") if pkg_advs else "",
                    "advisory_summary": pkg_advs[0].get("summary", "") if pkg_advs else "",
                    "severity": pkg_advs[0].get("severity", "UNKNOWN") if pkg_advs else "UNKNOWN",
                    "in_degree_runtime": int(metric.get("in_degree_runtime", 0)),
                    "downstream_reach": int(metric.get("downstream_dependents_count_runtime", 0)),
                })

            analyzed_dependencies.append({
                "package_name": pkg,
                "declared_version_range": declared_ver,
                "dep_type": dep_type,
                "in_canonical_baseline": True,
                "canonical_version": assessment.get("version"),
                "status": status,
                "is_vulnerable": is_vulnerable,
                "in_degree_runtime": int(metric.get("in_degree_runtime", 0)),
                "out_degree_runtime": int(metric.get("out_degree_runtime", 0)),
                "pagerank_runtime": float(metric.get("pagerank_runtime", 0)),
                "downstream_reach": int(metric.get("downstream_dependents_count_runtime", 0)),
                "m1_score": float(score.get("m1_score", 0)),
                "m5_score": float(score.get("m5_score", 0)),
                "m7_score": float(score.get("m7_score", 0)),
                "advisories": [
                    {
                        "advisory_id": item.get("advisory_id"),
                        "severity": item.get("severity"),
                        "summary": item.get("summary"),
                        "aliases": item.get("aliases"),
                    }
                    for item in pkg_advs
                ],
            })
        else:
            analyzed_dependencies.append({
                "package_name": pkg,
                "declared_version_range": declared_ver,
                "dep_type": dep_type,
                "in_canonical_baseline": False,
                "canonical_version": None,
                "status": "UNASSESSED_EXTERNAL",
                "is_vulnerable": False,
                "in_degree_runtime": 0,
                "out_degree_runtime": 0,
                "pagerank_runtime": 0.0,
                "downstream_reach": 0,
                "m1_score": 0.0,
                "m5_score": 0.0,
                "m7_score": 0.0,
                "advisories": [],
            })

    for p, v in raw_deps.items():
        evaluate_dep(p, str(v), "runtime")
    for p, v in raw_dev_deps.items():
        evaluate_dep(p, str(v), "dev")
    for p, v in raw_peer_deps.items():
        evaluate_dep(p, str(v), "peer")

    # Sort analyzed dependencies: vulnerable first, then canonical, then by in_degree
    def dep_sort_key(d):
        return (
            1 if d["is_vulnerable"] else 0,
            1 if d["in_canonical_baseline"] else 0,
            d["in_degree_runtime"],
        )

    analyzed_dependencies.sort(key=dep_sort_key, reverse=True)

    total_deps = len(analyzed_dependencies)
    runtime_deps_count = len(raw_deps)
    dev_deps_count = len(raw_dev_deps)

    # Heuristic project exposure score [0, 100]
    vuln_weight = vulnerable_deps_count * 30.0
    coverage_ratio = (canonical_overlap_count / max(1, total_deps))
    avg_reach = sum(d["downstream_reach"] for d in analyzed_dependencies) / max(1, canonical_overlap_count)
    composite_exposure = min(100.0, vuln_weight + (avg_reach * 0.5))

    return {
        "status": "ANALYSIS_SUCCESS",
        "project_name": project_name,
        "project_version": project_version,
        "summary": {
            "total_dependencies": total_deps,
            "runtime_dependencies": runtime_deps_count,
            "dev_dependencies": dev_deps_count,
            "canonical_overlap_count": canonical_overlap_count,
            "canonical_overlap_pct": round((canonical_overlap_count / max(1, total_deps)) * 100, 1),
            "vulnerable_dependencies_count": vulnerable_deps_count,
            "external_unassessed_count": total_deps - canonical_overlap_count,
            "composite_exposure_score": round(composite_exposure, 1),
        },
        "vulnerable_packages": vulnerable_packages,
        "dependencies": analyzed_dependencies,
        "integrity_disclaimer": (
            "Imported Project Isolation: This analysis was computed purely in-memory. Imported packages, dependencies, "
            "and version ranges are strictly isolated and never persisted or merged into the frozen canonical research dataset."
        ),
    }
