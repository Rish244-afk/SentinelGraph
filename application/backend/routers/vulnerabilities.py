"""
SentinelGraph API - Vulnerability Intelligence Router.
"""

from typing import Optional, List
from datetime import datetime, timezone
import httpx
from pydantic import BaseModel, Field
from fastapi import APIRouter, Query
from application.backend.services.data_service import DataService

router = APIRouter(prefix="/api/vulnerabilities", tags=["Vulnerability Intelligence"])


class LiveLookupRequest(BaseModel):
    package_name: str = Field(..., description="npm package name, e.g. 'request', 'lodash'")
    version: str = Field(..., description="Exact package version, e.g. '2.88.2'")
    ecosystem: str = Field(default="npm", description="Package ecosystem, default 'npm'")


@router.post("/live-lookup")
def live_osv_lookup(req: LiveLookupRequest):
    """
    Perform a bounded, explicit live query against the official Google OSV API (https://api.osv.dev/v1/query).
    Strictly isolated: does not alter the historical canonical baseline.
    """
    pkg_name = req.package_name.strip()
    ver = req.version.strip()
    ecosystem = req.ecosystem.strip()

    if not pkg_name or not ver:
        return {
            "status": "INVALID_INPUT",
            "message": "Both package_name and version must be provided.",
            "advisories": [],
        }

    osv_url = "https://api.osv.dev/v1/query"
    payload = {
        "version": ver,
        "package": {
            "name": pkg_name,
            "ecosystem": ecosystem,
        },
    }

    try:
        with httpx.Client(timeout=6.0) as client:
            resp = client.post(osv_url, json=payload)
            if resp.status_code == 200:
                data = resp.json()
                raw_vulns = data.get("vulns", [])
                advisories = []
                for v in raw_vulns:
                    aliases = v.get("aliases", [])
                    cve_aliases = [a for a in aliases if a.startswith("CVE-")]
                    advisories.append({
                        "advisory_id": v.get("id"),
                        "summary": v.get("summary") or v.get("details", "")[:120],
                        "details": v.get("details", ""),
                        "aliases": aliases,
                        "cve_aliases": cve_aliases,
                        "published": v.get("published", ""),
                        "modified": v.get("modified", ""),
                        "severity": v.get("database_specific", {}).get("severity", "UNKNOWN"),
                    })

                status = "MATCHED_VULNERABILITY" if len(advisories) > 0 else "NO_KNOWN_MATCH"
                return {
                    "status": status,
                    "package_name": pkg_name,
                    "version": ver,
                    "ecosystem": ecosystem,
                    "query_timestamp": datetime.now(timezone.utc).isoformat(),
                    "advisories_count": len(advisories),
                    "advisories": advisories,
                    "source": "Google OSV API (Live Query)",
                    "integrity_note": (
                        "This result was retrieved in real-time from external OSV feeds and is strictly separate "
                        "from the frozen 2026 historical baseline."
                    ),
                }
            else:
                return {
                    "status": "QUERY_FAILED",
                    "package_name": pkg_name,
                    "version": ver,
                    "ecosystem": ecosystem,
                    "http_status": resp.status_code,
                    "message": f"OSV API returned HTTP {resp.status_code}",
                    "advisories": [],
                }
    except (httpx.TimeoutException, httpx.RequestError) as e:
        return {
            "status": "NETWORK_UNAVAILABLE",
            "package_name": pkg_name,
            "version": ver,
            "ecosystem": ecosystem,
            "message": f"External OSV API could not be reached (Network or Timeout): {str(e)[:100]}. Offline research baseline remains fully functional.",
            "advisories": [],
        }


@router.get("")
def list_vulnerabilities(
    status: Optional[str] = Query(None, description="Filter by status: MATCHED_VULNERABILITY, NO_KNOWN_MATCH, QUERY_FAILED"),
    search: Optional[str] = Query(None, description="Search package name"),
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=1000),
):
    ds = DataService.get_instance()
    assessments = ds.get_vulnerability_assessments()
    metrics = {m["package_name"]: m for m in ds.get_package_graph_metrics()}
    advisories = ds.get_advisory_matches()
    adv_by_pkg = {}
    for a in advisories:
        adv_by_pkg.setdefault(a["package_name"], []).append(a)

    rows = []
    for a in assessments:
        pkg = a["package_name"]
        st = a.get("status", "NO_KNOWN_MATCH")
        if status and st != status:
            continue
        if search and search.lower() not in pkg.lower():
            continue

        pkg_metrics = metrics.get(pkg, {})
        pkg_adv = adv_by_pkg.get(pkg, [])

        rows.append({
            "package_name": pkg,
            "version": a.get("version", ""),
            "status": st,
            "matched_advisories_count": len(pkg_adv),
            "advisories": [
                {
                    "advisory_id": item.get("advisory_id"),
                    "severity": item.get("severity"),
                    "summary": item.get("summary"),
                    "aliases": item.get("aliases"),
                }
                for item in pkg_adv
            ],
            "in_degree_runtime": int(pkg_metrics.get("in_degree_runtime", 0)),
            "out_degree_runtime": int(pkg_metrics.get("out_degree_runtime", 0)),
            "pagerank_runtime": float(pkg_metrics.get("pagerank_runtime", 0)),
            "downstream_reach": int(pkg_metrics.get("downstream_dependents_count_runtime", 0)),
        })

    # Sort: MATCHED_VULNERABILITY first, then by in_degree descending
    def sort_key(item):
        is_matched = 1 if item["status"] == "MATCHED_VULNERABILITY" else 0
        return (is_matched, item["in_degree_runtime"], item["pagerank_runtime"])

    rows.sort(key=sort_key, reverse=True)

    total_records = len(rows)
    start_idx = (page - 1) * page_size
    end_idx = start_idx + page_size
    paginated_items = rows[start_idx:end_idx]

    return {
        "total": total_records,
        "page": page,
        "page_size": page_size,
        "total_pages": (total_records + page_size - 1) // page_size,
        "items": paginated_items,
    }


@router.get("/positives")
def get_positive_cases():
    """Return detailed spotlight data on the 6 verified positive packages."""
    ds = DataService.get_instance()
    pos_comparison = ds.get_positive_case_comparison()
    advisories = ds.get_advisory_matches()
    adv_by_pkg = {a["package_name"]: a for a in advisories}

    results = []
    for row in pos_comparison:
        pkg = row["package_name"]
        adv = adv_by_pkg.get(pkg, {})
        results.append({
            "package_name": pkg,
            "canonical_version": row.get("canonical_version"),
            "advisory_id": row.get("advisory_id"),
            "severity": row.get("recorded_severity"),
            "advisory_summary": adv.get("summary", ""),
            "aliases": adv.get("aliases", ""),
            "m1_score": float(row.get("m1_score", 0)),
            "m1_rank": float(row.get("m1_avg_rank", 0)),
            "m5_score": float(row.get("m5_score", 0)),
            "m5_rank": float(row.get("m5_avg_rank", 0)),
            "m6_score": float(row.get("m6_score", 0)),
            "m6_rank": float(row.get("m6_avg_rank", 0)),
            "m7_score": float(row.get("m7_score", 0)),
            "m7_rank": float(row.get("m7_avg_rank", 0)),
            "trajectory_narrative": row.get("rank_trajectory_narrative", ""),
        })

    return {
        "count": len(results),
        "positive_packages": results,
        "integrity_notice": (
            "These 6 packages are the only verified positive matches in the canonical 1,000-package sample. "
            "Their presence illustrates that popular open-source packages in active use can carry known CVE/GHSA advisories."
        ),
    }
