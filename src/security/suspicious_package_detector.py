"""SentinelGraph Phase 4: Explainable Suspicious-Package Heuristic Indicators.

Isolated, read-only security triage module that surfaces explainable heuristic
review indicators across four categories:
  1. Name similarity / potential typosquatting (length-aware Damerau-Levenshtein
     against reference packages in the available canonical corpus).
  2. Install-time execution indicators (distinguishing abbreviated npm
     `hasInstallScript` metadata from explicit `scripts` contents).
  3. Deprecated-package indicators.
  4. Unbounded dependency-specification indicators (`*`, `latest`, `>=`, `>`, `x`).

STRICT SAFEGUARDS:
- Never classifies a package as confirmed malware. Every result uses either
  `HEURISTIC_REVIEW_INDICATOR` or `NO_HEURISTIC_FLAGS`.
- Never infers script contents from the boolean `hasInstallScript` flag.
- Never executes submitted scripts, accesses external networks, or persists
  submitted manifests.
- Deterministic `heuristic_indicator_score` in [0.0, 100.0] is strictly a triage
  prioritization aid—NOT a malware probability and NOT a replacement for M1–M8.
"""

from __future__ import annotations

import csv
import json
import re
from pathlib import Path
from typing import Any, Dict, List, Optional, Sequence, Tuple

CLASSIFICATION_FLAGGED = "HEURISTIC_REVIEW_INDICATOR"
CLASSIFICATION_CLEAN = "NO_HEURISTIC_FLAGS"

MANDATORY_DISCLAIMER = (
    "Heuristic review indicators are deterministic triage signals only—NOT proof of "
    "malicious intent or confirmed malware. Legitimate build/native packages (e.g., "
    "esbuild, bcrypt, sqlite3) routinely use install scripts, and name similarity "
    "checks are bounded to the available canonical corpus."
)

# Deterministic indicator weights (bounded additive sum, capped at 100.0)
WEIGHT_SUSPICIOUS_SCRIPT_TOKENS = 40.0
WEIGHT_NAME_SIMILARITY = 30.0
WEIGHT_INSTALL_SCRIPT_PRESENCE = 20.0
WEIGHT_DEPRECATED_PACKAGE = 15.0
WEIGHT_UNBOUNDED_SPEC_BASE = 10.0
WEIGHT_UNBOUNDED_SPEC_MULTI = 15.0  # When >= 3 unbounded specs

LIFECYCLE_HOOK_KEYS = ("preinstall", "install", "postinstall", "prepare")

# Static token patterns inspected purely as strings (never executed)
SUSPICIOUS_SCRIPT_PATTERNS: List[Tuple[str, re.Pattern[str]]] = [
    ("network_fetch_curl", re.compile(r"\bcurl\b", re.IGNORECASE)),
    ("network_fetch_wget", re.compile(r"\bwget\b", re.IGNORECASE)),
    ("shell_powershell", re.compile(r"\bpowershell(\.exe)?\b", re.IGNORECASE)),
    ("shell_exec_inline", re.compile(r"\b(bash|sh|cmd\.exe)\s+(-c|/c)\b", re.IGNORECASE)),
    ("dynamic_eval", re.compile(r"\beval\s*\(", re.IGNORECASE)),
    ("base64_decode", re.compile(r"\bbase64\b|from\s*\([^)]*['\"]base64['\"]\)", re.IGNORECASE)),
    ("node_inline_eval", re.compile(r"\bnode\s+(-e|--eval)\b", re.IGNORECASE)),
]


def damerau_levenshtein_distance(a: str, b: str) -> int:
    """Compute optimal string alignment (restricted Damerau-Levenshtein) distance."""
    la, lb = len(a), len(b)
    if a == b:
        return 0
    if la == 0:
        return lb
    if lb == 0:
        return la

    d = [[0] * (lb + 1) for _ in range(la + 1)]
    for i in range(la + 1):
        d[i][0] = i
    for j in range(lb + 1):
        d[0][j] = j

    for i in range(1, la + 1):
        for j in range(1, lb + 1):
            cost = 0 if a[i - 1] == b[j - 1] else 1
            d[i][j] = min(
                d[i - 1][j] + 1,      # deletion
                d[i][j - 1] + 1,      # insertion
                d[i - 1][j - 1] + cost,  # substitution
            )
            if i > 1 and j > 1 and a[i - 1] == b[j - 2] and a[i - 2] == b[j - 1]:
                d[i][j] = min(d[i][j], d[i - 2][j - 2] + 1)  # transposition

    return d[la][lb]


def is_unbounded_version_spec(spec: str) -> bool:
    """Return True if a SemVer dependency range is explicitly unbounded/wildcard."""
    s = str(spec or "").strip().lower()
    if not s:
        return False
    if s in ("*", "x", "latest", "*.*.*"):
        return True
    if s.startswith(">=") or (s.startswith(">") and not s.startswith(">=")):
        # Unbounded upper bound if no '<' upper constraint is present
        if "<" not in s:
            return True
    return False


def _strip_delimiters(name: str) -> str:
    return re.sub(r"[-_.]", "", name.lower())


class SuspiciousPackageDetector:
    """Read-only, deterministic, explainable heuristic triage analyzer."""

    def __init__(self, repo_root: Optional[Path] = None) -> None:
        self.repo_root = repo_root or Path(__file__).resolve().parents[2]
        self.processed_dir = self.repo_root / "dataset_bundle" / "processed"
        self.raw_npm_dir = self.repo_root / "dataset_bundle" / "raw" / "npm" / "packages"
        self._reference_packages: Optional[List[str]] = None
        self._corpus_deps_map: Optional[Dict[str, List[Dict[str, str]]]] = None

    def _load_reference_packages(self) -> List[str]:
        """Load high-exposure reference packages strictly from the available canonical corpus."""
        if self._reference_packages is not None:
            return self._reference_packages

        gm_path = self.processed_dir / "package_graph_metrics.csv"
        refs: List[str] = []
        if gm_path.exists():
            with open(gm_path, "r", encoding="utf-8-sig") as f:
                rows = list(csv.DictReader(f))
            # Top 150 packages by downstream reach / in-degree within the available canonical corpus
            rows.sort(
                key=lambda r: (
                    -int(float(r.get("downstream_dependents_count_runtime") or 0)),
                    -int(float(r.get("in_degree_runtime") or 0)),
                    str(r.get("package_name") or ""),
                )
            )
            refs = [r["package_name"].strip().lower() for r in rows[:150] if r.get("package_name")]

        self._reference_packages = refs
        return self._reference_packages

    def _load_corpus_dependencies(self) -> Dict[str, List[Dict[str, str]]]:
        """Load declared dependency specs from dataset_bundle/processed/dependencies.csv."""
        if self._corpus_deps_map is not None:
            return self._corpus_deps_map

        deps_map: Dict[str, List[Dict[str, str]]] = {}
        dep_path = self.processed_dir / "dependencies.csv"
        if dep_path.exists():
            with open(dep_path, "r", encoding="utf-8-sig") as f:
                for row in csv.DictReader(f):
                    src = (row.get("source_package") or "").strip().lower()
                    if src:
                        deps_map.setdefault(src, []).append(dict(row))
        self._corpus_deps_map = deps_map
        return self._corpus_deps_map

    def _check_name_similarity(self, pkg_name: str) -> Optional[Dict[str, Any]]:
        """Check length-aware Damerau-Levenshtein similarity against canonical corpus references."""
        clean = pkg_name.strip().lower()
        if not clean:
            return None

        refs = self._load_reference_packages()
        if clean in refs:
            return None  # Canonical reference package itself is not flagged against itself

        best_match: Optional[Tuple[int, str, str]] = None
        clean_nodelim = _strip_delimiters(clean)

        for ref in refs:
            if ref == clean:
                continue
            # Length-aware threshold: skip ultra-short <=3 char names to prevent 50-100% edit false positives
            min_len = min(len(clean), len(ref))
            if min_len < 4:
                continue
            if min_len <= 8:
                max_dist = 1
            else:
                max_dist = 2

            # Quick length-difference prune
            if abs(len(clean) - len(ref)) > max_dist and _strip_delimiters(ref) != clean_nodelim:
                continue

            # Check delimiter-stripped collision (e.g., cross-env vs crossenv)
            if len(clean_nodelim) >= 5 and _strip_delimiters(ref) == clean_nodelim:
                best_match = (0, ref, "delimiter_collision")
                break

            dist = damerau_levenshtein_distance(clean, ref)
            if 1 <= dist <= max_dist:
                if best_match is None or dist < best_match[0]:
                    best_match = (dist, ref, f"damerau_levenshtein_d{dist}")

        if best_match is None:
            return None

        dist, ref_name, match_mode = best_match
        return {
            "indicator": "NAME_SIMILARITY_TYPOSQUAT_CANDIDATE",
            "category": "name_similarity",
            "weight": WEIGHT_NAME_SIMILARITY,
            "matched_reference": ref_name,
            "evidence": f"{match_mode} (target='{clean}', reference='{ref_name}', max_len={max(len(clean), len(ref_name))})",
            "explanation": (
                f"Package name '{clean}' is lexically close to canonical high-exposure package '{ref_name}' "
                f"({match_mode}). Review package provenance before installation; lexical similarity alone "
                "does not confirm malicious typosquatting."
            ),
        }

    def analyze_package_record(
        self,
        package_name: str,
        abbreviated_version_meta: Optional[Dict[str, Any]] = None,
        manifest_payload: Optional[Dict[str, Any]] = None,
        declared_dependencies: Optional[Sequence[Dict[str, str]]] = None,
    ) -> Dict[str, Any]:
        """Run all four explainable heuristic checks on a single package or manifest payload."""
        clean_name = str(package_name or "").strip()
        indicators: List[Dict[str, Any]] = []

        # 1. Name similarity / potential typosquatting
        name_finding = self._check_name_similarity(clean_name)
        if name_finding is not None:
            indicators.append(name_finding)

        # 2. Install-time execution indicators (distinguishing metadata vs actual scripts)
        scripts_dict = None
        if isinstance(manifest_payload, dict) and isinstance(manifest_payload.get("scripts"), dict):
            scripts_dict = manifest_payload["scripts"]

        if scripts_dict is not None:
            present_hooks = [
                h for h in LIFECYCLE_HOOK_KEYS
                if h in scripts_dict and isinstance(scripts_dict[h], str) and scripts_dict[h].strip()
            ]
            if present_hooks:
                matched_tokens: List[str] = []
                hook_snippets: List[str] = []
                for h in present_hooks:
                    cmd_str = scripts_dict[h].strip()
                    hook_snippets.append(f"{h}='{cmd_str[:120]}'")
                    for tok_name, pat in SUSPICIOUS_SCRIPT_PATTERNS:
                        if pat.search(cmd_str):
                            matched_tokens.append(f"{h}:{tok_name}")

                if matched_tokens:
                    indicators.append({
                        "indicator": "LIFECYCLE_SCRIPT_SUSPICIOUS_TOKENS",
                        "category": "install_execution",
                        "weight": WEIGHT_SUSPICIOUS_SCRIPT_TOKENS,
                        "matched_reference": None,
                        "evidence": f"hooks={present_hooks}; tokens={matched_tokens}; {'; '.join(hook_snippets)}",
                        "explanation": (
                            "Manifest declares install/lifecycle scripts containing network or shell execution "
                            "patterns. Inspect script commands manually; scripts are never executed by SentinelGraph."
                        ),
                    })
                else:
                    indicators.append({
                        "indicator": "LIFECYCLE_SCRIPT_PRESENT",
                        "category": "install_execution",
                        "weight": WEIGHT_INSTALL_SCRIPT_PRESENCE,
                        "matched_reference": None,
                        "evidence": f"hooks={present_hooks}; {'; '.join(hook_snippets)}",
                        "explanation": (
                            "Manifest declares install/lifecycle scripts without flagged high-risk shell/network "
                            "tokens. Common in legitimate build/native packages."
                        ),
                    })
        elif isinstance(abbreviated_version_meta, dict) and abbreviated_version_meta.get("hasInstallScript") is True:
            # Strictly report metadata flag without inferring script contents
            indicators.append({
                "indicator": "INSTALL_SCRIPT_METADATA_FLAG",
                "category": "install_execution",
                "weight": WEIGHT_INSTALL_SCRIPT_PRESENCE,
                "matched_reference": None,
                "evidence": "hasInstallScript=True (abbreviated npm metadata; script body unavailable)",
                "explanation": (
                    "npm abbreviated metadata indicates an install-time script flag (hasInstallScript=True). "
                    "Actual script contents are not present in abbreviated metadata and are NOT inferred. "
                    "Legitimate native/build packages (e.g., esbuild, bcrypt, sqlite3) set this flag."
                ),
            })

        # 3. Deprecated-package indicator
        deprecated_val = None
        if isinstance(manifest_payload, dict) and manifest_payload.get("deprecated"):
            deprecated_val = str(manifest_payload["deprecated"])
        elif isinstance(abbreviated_version_meta, dict) and abbreviated_version_meta.get("deprecated"):
            deprecated_val = str(abbreviated_version_meta["deprecated"])

        if deprecated_val:
            indicators.append({
                "indicator": "DEPRECATED_PACKAGE",
                "category": "deprecation",
                "weight": WEIGHT_DEPRECATED_PACKAGE,
                "matched_reference": None,
                "evidence": f"deprecated='{deprecated_val[:200]}'",
                "explanation": (
                    "Package version is marked deprecated in registry metadata, indicating unmaintained "
                    "status or recommended migration."
                ),
            })

        # 4. Unbounded dependency-specification indicator
        unbounded_specs: List[str] = []
        if isinstance(manifest_payload, dict):
            for dep_group in ("dependencies", "devDependencies", "peerDependencies", "optionalDependencies"):
                grp = manifest_payload.get(dep_group)
                if isinstance(grp, dict):
                    for dep_name, spec in grp.items():
                        if is_unbounded_version_spec(str(spec)):
                            unbounded_specs.append(f"{dep_name}@{spec} ({dep_group})")
        elif declared_dependencies:
            for d in declared_dependencies:
                spec = str(d.get("declared_version_range") or d.get("version_spec") or "")
                if is_unbounded_version_spec(spec):
                    dep_name = str(d.get("dependency_name") or "")
                    dep_type = str(d.get("dependency_type") or "dependencies")
                    unbounded_specs.append(f"{dep_name}@{spec} ({dep_type})")

        if unbounded_specs:
            w = WEIGHT_UNBOUNDED_SPEC_MULTI if len(unbounded_specs) >= 3 else WEIGHT_UNBOUNDED_SPEC_BASE
            indicators.append({
                "indicator": "UNBOUNDED_DEPENDENCY_SPEC",
                "category": "dependency_hygiene",
                "weight": w,
                "matched_reference": None,
                "evidence": f"count={len(unbounded_specs)}; specs={unbounded_specs[:10]}",
                "explanation": (
                    f"Package declares {len(unbounded_specs)} unbounded or wildcard dependency range(s) "
                    "(e.g., '*', 'latest', '>=' without upper bound), increasing exposure to unexpected "
                    "upstream version resolution."
                ),
            })

        raw_score = sum(float(ind["weight"]) for ind in indicators)
        score = round(min(100.0, raw_score), 2)
        classification = CLASSIFICATION_FLAGGED if indicators else CLASSIFICATION_CLEAN

        return {
            "package_name": clean_name,
            "classification": classification,
            "heuristic_indicator_score": score,
            "indicator_count": len(indicators),
            "indicators": indicators,
            "disclaimer": MANDATORY_DISCLAIMER,
        }

    def scan_canonical_corpus(self) -> Dict[str, Any]:
        """Scan all 1,000 canonical packages read-only and return summary + per-package findings."""
        pkg_csv = self.processed_dir / "packages.csv"
        if not pkg_csv.exists():
            raise FileNotFoundError(f"Canonical packages file not found: {pkg_csv}")

        with open(pkg_csv, "r", encoding="utf-8-sig") as f:
            pkg_rows = list(csv.DictReader(f))

        deps_map = self._load_corpus_dependencies()
        results: List[Dict[str, Any]] = []
        category_counts: Dict[str, int] = {
            "name_similarity": 0,
            "install_execution": 0,
            "deprecation": 0,
            "dependency_hygiene": 0,
        }

        for row in pkg_rows:
            pkg_name = row["package_name"].strip()
            safe_name = pkg_name.lower().replace("/", "__")
            raw_json_path = self.raw_npm_dir / f"{safe_name}.json"

            ver_meta: Optional[Dict[str, Any]] = None
            if raw_json_path.exists():
                try:
                    raw_data = json.loads(raw_json_path.read_text(encoding="utf-8", errors="ignore"))
                    latest_tag = raw_data.get("dist-tags", {}).get("latest")
                    versions = raw_data.get("versions", {})
                    if latest_tag and latest_tag in versions:
                        ver_meta = versions[latest_tag]
                    elif versions:
                        ver_meta = list(versions.values())[-1]
                except Exception:
                    ver_meta = None

            pkg_deps = deps_map.get(pkg_name.lower(), [])
            record = self.analyze_package_record(
                package_name=pkg_name,
                abbreviated_version_meta=ver_meta,
                declared_dependencies=pkg_deps,
            )
            results.append(record)
            for ind in record["indicators"]:
                cat = ind["category"]
                category_counts[cat] = category_counts.get(cat, 0) + 1

        # Deterministic sort: score desc, package_name asc
        results.sort(key=lambda r: (-r["heuristic_indicator_score"], r["package_name"].lower()))
        flagged = [r for r in results if r["classification"] == CLASSIFICATION_FLAGGED]

        return {
            "schema_version": "1.0.0",
            "scope_and_limitations": (
                "Evaluated strictly across the 1,000 canonical packages using abbreviated npm metadata "
                "(hasInstallScript, deprecated), processed dependency specs, and canonical corpus name "
                "references (top 150 by runtime exposure). Abbreviated metadata does not include full "
                "scripts bodies or maintainer histories."
            ),
            "total_packages_scanned": len(results),
            "flagged_packages_count": len(flagged),
            "clean_packages_count": len(results) - len(flagged),
            "indicator_category_counts": category_counts,
            "disclaimer": MANDATORY_DISCLAIMER,
            "records": results,
        }


_DEFAULT_DETECTOR: Optional[SuspiciousPackageDetector] = None


def get_default_detector() -> SuspiciousPackageDetector:
    global _DEFAULT_DETECTOR
    if _DEFAULT_DETECTOR is None:
        _DEFAULT_DETECTOR = SuspiciousPackageDetector()
    return _DEFAULT_DETECTOR
