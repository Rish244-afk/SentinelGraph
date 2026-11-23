"""
SentinelGraph API - Project Package Analyzer Router.
Analyzes user-imported package.json and optional package-lock.json manifests
against the SentinelGraph canonical knowledge graph.
Strictly in-memory: zero persistence or modification to frozen baseline artifacts.
"""

import json
from typing import Optional, Dict, Any, List
from pydantic import BaseModel, Field
from fastapi import APIRouter, HTTPException
from application.backend.services.data_service import DataService
from src.schemas.common import normalize_vulnerability_status

router = APIRouter(prefix="/api/project", tags=["Project Analyzer"])


class ProjectAnalyzeRequest(BaseModel):
    manifest_content: str = Field(..., description="Raw text of package.json or package-lock.json to analyze (max 512KB)")
    lockfile_content: Optional[str] = Field(default=None, description="Optional raw text of companion package-lock.json (max 2MB)")
    project_label: Optional[str] = Field(default="Imported Project", description="Optional label for the project")


def parse_lockfile_packages(lock_data: Dict[str, Any]) -> Dict[str, str]:
    """
    Extract exact installed package versions from npm package-lock.json (v1, v2, or v3).
    Supports root-level dependencies, scoped packages (@scope/pkg), nested dependency trees,
    npm aliases, and optional dependencies.
    """
    resolved: Dict[str, str] = {}
    if not isinstance(lock_data, dict):
        return resolved

    # npm lockfile v2/v3 structure: "packages": { "node_modules/foo": { "version": "1.2.3" } }
    packages = lock_data.get("packages")
    if isinstance(packages, dict):
        # Sort keys so root-level packages ("node_modules/foo") are processed before nested ones
        sorted_keys = sorted(packages.keys(), key=lambda k: k.count("node_modules/"))
        for path_key in sorted_keys:
            if not path_key or not isinstance(path_key, str) or "node_modules/" not in path_key:
                continue
            meta = packages[path_key]
            if not isinstance(meta, dict):
                continue
            ver = meta.get("version")
            if not ver or not isinstance(ver, str):
                continue
            ver_clean = ver.strip()

            # Record exact path-qualified key for multi-version installation identification
            resolved[path_key] = ver_clean

            # Extract leaf package name: root-level instances take precedence over nested dependencies
            leaf_name = path_key.split("node_modules/")[-1].strip()
            if leaf_name:
                if leaf_name not in resolved or path_key == f"node_modules/{leaf_name}":
                    resolved[leaf_name] = ver_clean

            # If an npm alias is defined via 'name' field in package metadata
            alias_name = meta.get("name")
            if alias_name and isinstance(alias_name, str) and alias_name.strip():
                alias_clean = alias_name.strip()
                if alias_clean not in resolved or path_key == f"node_modules/{leaf_name}":
                    resolved[alias_clean] = ver_clean

    # npm lockfile v1 fallback structure: "dependencies": { "foo": { "version": "1.2.3" } }
    dependencies = lock_data.get("dependencies")
    if isinstance(dependencies, dict):
        def extract_v1_deps(dep_dict: Dict[str, Any], prefix: str = "node_modules/"):
            for dep_name, dep_meta in dep_dict.items():
                if isinstance(dep_meta, dict):
                    ver = dep_meta.get("version")
                    dep_name_clean = dep_name.strip()
                    if ver and isinstance(ver, str):
                        ver_clean = ver.strip()
                        path_key = f"{prefix}{dep_name_clean}"
                        resolved[path_key] = ver_clean
                        if dep_name_clean not in resolved or prefix == "node_modules/":
                            resolved[dep_name_clean] = ver_clean
                    nested = dep_meta.get("dependencies")
                    if isinstance(nested, dict):
                        extract_v1_deps(nested, prefix=f"{prefix}{dep_name_clean}/node_modules/")
        extract_v1_deps(dependencies)

    return resolved


@router.post("/analyze")
def analyze_project_manifest(req: ProjectAnalyzeRequest):
    """
    Parse a user-submitted package.json and optional package-lock.json,
    extract runtime, dev, peer, and optional dependencies,
    cross-reference with SentinelGraph's canonical 1,000 package database,
    and identify verified vulnerabilities, version resolution states, and topological exposure.
    """
    raw_content = req.manifest_content.strip()
    if not raw_content:
        raise HTTPException(status_code=400, detail="Empty package.json content provided.")

    if len(raw_content) > 2 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="Manifest exceeds maximum allowed size of 2 MB.")

    try:
        data = json.loads(raw_content)
    except json.JSONDecodeError as e:
        raise HTTPException(status_code=400, detail=f"Invalid JSON format in package.json: {str(e)}")

    if not isinstance(data, dict):
        raise HTTPException(status_code=400, detail="Root of package manifest must be a JSON object.")

    # Parse optional companion lockfile if provided
    locked_versions: Dict[str, str] = {}
    if req.lockfile_content and req.lockfile_content.strip():
        try:
            lock_json = json.loads(req.lockfile_content.strip())
            locked_versions = parse_lockfile_packages(lock_json)
        except Exception:
            pass  # Non-fatal if lockfile is unparseable

    # If the user uploaded a package-lock.json directly as manifest_content
    if "lockfileVersion" in data and not locked_versions:
        locked_versions = parse_lockfile_packages(data)

    project_name = data.get("name", req.project_label or "unnamed-project")
    project_version = data.get("version", "1.0.0")

    raw_deps: Dict[str, str] = data.get("dependencies", {})
    raw_dev_deps: Dict[str, str] = data.get("devDependencies", {})
    raw_peer_deps: Dict[str, str] = data.get("peerDependencies", {})
    raw_opt_deps: Dict[str, str] = data.get("optionalDependencies", {})

    if not isinstance(raw_deps, dict):
        raw_deps = {}
    if not isinstance(raw_dev_deps, dict):
        raw_dev_deps = {}
    if not isinstance(raw_peer_deps, dict):
        raw_peer_deps = {}
    if not isinstance(raw_opt_deps, dict):
        raw_opt_deps = {}

    ds = DataService.get_instance()
    assessments_by_pkg = {a["package_name"]: a for a in ds.get_vulnerability_assessments()}
    metrics_by_pkg = {m["package_name"]: m for m in ds.get_package_graph_metrics()}
    scores_by_pkg = {s["package_name"]: s for s in ds.get_package_prioritization_scores()}

    advisories = ds.get_advisory_matches()
    adv_by_pkg: Dict[str, List[Dict[str, Any]]] = {}
    for a in advisories:
        adv_by_pkg.setdefault(a["package_name"], []).append(a)

    analyzed_dependencies: List[Dict[str, Any]] = []
    canonical_overlap_count = 0
    vulnerable_deps_count = 0
    vulnerable_packages: List[Dict[str, Any]] = []

    # Helper to evaluate dependency list
    def evaluate_dep(pkg: str, declared_ver: str, dep_type: str):
        nonlocal canonical_overlap_count, vulnerable_deps_count

        pkg_clean = pkg.strip()
        in_canonical = pkg_clean in assessments_by_pkg

        # Version resolution check
        installed_ver = locked_versions.get(pkg_clean)
        is_version_resolved = installed_ver is not None

        if in_canonical:
            canonical_overlap_count += 1
            assessment = assessments_by_pkg[pkg_clean]
            metric = metrics_by_pkg.get(pkg_clean, {})
            score = scores_by_pkg.get(pkg_clean, {})
            pkg_advs = adv_by_pkg.get(pkg_clean, [])

            raw_status = assessment.get("status")
            status = normalize_vulnerability_status(raw_status, default_for_missing="INCONCLUSIVE")
            is_vulnerable = status in ("MATCHED_VULNERABILITY", "SUCCESS_WITH_MATCHES")

            canonical_ver = assessment.get("version")
            if is_version_resolved:
                if installed_ver == canonical_ver:
                    version_status = "RESOLVED_MATCHES_CANONICAL"
                else:
                    version_status = f"RESOLVED_DIVERGENT (installed: {installed_ver}, canonical: {canonical_ver})"
            else:
                version_status = "VERSION_UNRESOLVED_RANGE"

            if is_vulnerable:
                vulnerable_deps_count += 1
                vulnerable_packages.append({
                    "package_name": pkg_clean,
                    "declared_version_range": declared_ver,
                    "installed_version_resolved": installed_ver,
                    "is_version_resolved": is_version_resolved,
                    "canonical_assessed_version": canonical_ver,
                    "version_status": version_status,
                    "dep_type": dep_type,
                    "advisories_count": len(pkg_advs),
                    "primary_cve": pkg_advs[0].get("aliases", "") if pkg_advs else "",
                    "advisory_summary": pkg_advs[0].get("summary", "") if pkg_advs else "",
                    "severity": pkg_advs[0].get("severity", "UNKNOWN") if pkg_advs else "UNKNOWN",
                    "in_degree_runtime": int(metric.get("in_degree_runtime", 0)),
                    "downstream_reach": int(metric.get("downstream_dependents_count_runtime", 0)),
                })

            analyzed_dependencies.append({
                "package_name": pkg_clean,
                "declared_version_range": declared_ver,
                "installed_version_resolved": installed_ver,
                "is_version_resolved": is_version_resolved,
                "version_status": version_status,
                "dep_type": dep_type,
                "in_canonical_baseline": True,
                "canonical_version": canonical_ver,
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
                "package_name": pkg_clean,
                "declared_version_range": declared_ver,
                "installed_version_resolved": installed_ver,
                "is_version_resolved": is_version_resolved,
                "version_status": "EXTERNAL_UNASSESSED",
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
    for p, v in raw_opt_deps.items():
        evaluate_dep(p, str(v), "optional")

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
    peer_deps_count = len(raw_peer_deps)
    opt_deps_count = len(raw_opt_deps)

    # Heuristic project exposure score [0, 100]
    vuln_weight = vulnerable_deps_count * 30.0
    coverage_ratio = (canonical_overlap_count / max(1, total_deps))
    avg_reach = (
        sum(d["downstream_reach"] for d in analyzed_dependencies) / max(1, canonical_overlap_count)
        if canonical_overlap_count > 0 else 0.0
    )
    composite_exposure = min(100.0, vuln_weight + (avg_reach * 0.5))

    return {
        "status": "ANALYSIS_SUCCESS",
        "project_name": project_name,
        "project_version": project_version,
        "summary": {
            "total_dependencies": total_deps,
            "runtime_dependencies": runtime_deps_count,
            "dev_dependencies": dev_deps_count,
            "peer_dependencies": peer_deps_count,
            "optional_dependencies": opt_deps_count,
            "canonical_overlap_count": canonical_overlap_count,
            "canonical_overlap_pct": round((canonical_overlap_count / max(1, total_deps)) * 100, 1),
            "vulnerable_dependencies_count": vulnerable_deps_count,
            "external_unassessed_count": total_deps - canonical_overlap_count,
            "lockfile_resolved": bool(locked_versions),
            "unresolved_versions_count": sum(1 for d in analyzed_dependencies if not d.get("is_version_resolved")),
            "composite_exposure_score": round(composite_exposure, 1),
        },
        "vulnerable_packages": vulnerable_packages,
        "dependencies": analyzed_dependencies,
        "integrity_disclaimer": (
            "Open-World & Isolation Disclaimers: Direct declared dependencies are matched against SentinelGraph's "
            "canonical 1,000-package knowledge base. External uncollected packages are strictly classified as "
            "UNASSESSED_EXTERNAL and are never assumed to be clean or safe. If a package-lock.json is not provided, "
            "declared SemVer ranges reflect historical canonical versions. This scanner does not perform unbounded "
            "transitive resolution beyond the canonical graph."
        ),
    }
