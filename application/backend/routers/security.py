"""
SentinelGraph API - Explainable Security Heuristics Router (Phase 4).

Exposes strictly read-only endpoints for heuristic package triage indicators
and in-memory manifest heuristic scanning. Never executes scripts, never
accesses external networks, and never persists submitted manifests.
"""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any, Dict, Optional

from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel, Field

from src.security.suspicious_package_detector import (
    CLASSIFICATION_FLAGGED,
    get_default_detector,
)

router = APIRouter(prefix="/api/security", tags=["Security Heuristics"])

REPO_ROOT = Path(__file__).resolve().parents[3]
CANONICAL_ARTIFACT_PATH = REPO_ROOT / "artifacts" / "security" / "canonical_heuristic_indicators.json"


class ManifestHeuristicRequest(BaseModel):
    manifest_content: str = Field(
        ...,
        description="Raw JSON text of package.json to scan in-memory (max 512KB)",
    )


@router.get("/heuristics")
def get_canonical_heuristics(
    only_flagged: bool = Query(default=True, description="If true, return only flagged review-indicator packages"),
    category: Optional[str] = Query(default=None, description="Filter by indicator category"),
    limit: int = Query(default=50, ge=1, le=1000, description="Maximum number of package records to return"),
) -> Dict[str, Any]:
    """Return explainable heuristic triage indicators for the 1,000 canonical packages."""
    if CANONICAL_ARTIFACT_PATH.exists():
        data = json.loads(CANONICAL_ARTIFACT_PATH.read_text(encoding="utf-8"))
    else:
        data = get_default_detector().scan_canonical_corpus()

    records = data.get("records", [])
    if only_flagged:
        records = [r for r in records if r.get("classification") == CLASSIFICATION_FLAGGED]
    if category:
        cat_clean = category.strip().lower()
        records = [
            r for r in records
            if any(ind.get("category") == cat_clean for ind in r.get("indicators", []))
        ]

    return {
        "schema_version": data.get("schema_version", "1.0.0"),
        "scope_and_limitations": data.get("scope_and_limitations"),
        "total_packages_scanned": data.get("total_packages_scanned", 0),
        "flagged_packages_count": data.get("flagged_packages_count", 0),
        "clean_packages_count": data.get("clean_packages_count", 0),
        "indicator_category_counts": data.get("indicator_category_counts", {}),
        "disclaimer": data.get("disclaimer"),
        "returned_count": min(len(records), limit),
        "records": records[:limit],
    }


@router.post("/analyze-manifest")
def analyze_manifest_heuristics(req: ManifestHeuristicRequest) -> Dict[str, Any]:
    """Perform in-memory explainable heuristic triage on a submitted package.json."""
    raw = req.manifest_content.strip()
    if not raw:
        raise HTTPException(status_code=400, detail="Empty manifest_content provided.")
    if len(raw) > 512 * 1024:
        raise HTTPException(status_code=413, detail="manifest_content exceeds 512KB limit.")

    try:
        payload = json.loads(raw)
    except json.JSONDecodeError as exc:
        raise HTTPException(status_code=400, detail=f"Malformed JSON manifest: {exc.msg}") from exc

    if not isinstance(payload, dict):
        raise HTTPException(status_code=400, detail="Manifest JSON must be a top-level JSON object.")

    pkg_name = str(payload.get("name") or payload.get("package_name") or "unnamed-package").strip()
    detector = get_default_detector()
    result = detector.analyze_package_record(
        package_name=pkg_name,
        abbreviated_version_meta=payload,
        manifest_payload=payload,
    )
    return result
