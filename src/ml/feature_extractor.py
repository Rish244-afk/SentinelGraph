"""SentinelGraph Comprehensive Feature Extractor for Dual ML Research.

Centralizes deterministic feature extraction across:
1. Manifest Metadata (Baseline 11 features with fixed SemVer prerelease logic)
2. Enhanced Package Metadata (21 features: SemVer components, releases, name morphology, spec diversity, engines/bin/funding)
3. Graph-Aware Structural Features (11 features: in/out degrees, PageRank, betweenness, clustering, neighbor degrees, WCC)
4. Vulnerability Features (8 features: advisory counts by severity, mean/max CVSS, active vulnerability flag)

Supports the two research tasks:
Task 1 - Systemic Exposure Prediction:
  - E1: Baseline Manifest (11 features)
  - E2: Enhanced Metadata (21 features)
  - E3: Graph Features (11 features)
  - E4: Combined Metadata + Graph (32 features)
  - E5: Combined Metadata + Graph + Vulnerability (40 features)

Task 2 - Overall Risk Prioritization:
  - R1: Metadata Only (21 features)
  - R2: Metadata + Graph (32 features)
  - R3: Metadata + Vulnerability (29 features)
  - R4: Metadata + Graph + Vulnerability (40 features)

STRICT LEAKAGE CONTROLS:
- downstream_dependents_count_runtime and downstream_max_depth_runtime are STRICTLY EXCLUDED.
- M7 scores and M7 ranks are STRICTLY EXCLUDED.
- Transductive graph features represent positions in the observed 1,000-node runtime network.
"""

from __future__ import annotations

import csv
import json
import logging
import math
import os
import re
from pathlib import Path
from typing import Any, Dict, List, Optional, Sequence, Tuple, Union

import networkx as nx
import numpy as np

logger = logging.getLogger("sentinelgraph.ml.feature_extractor")

# Regex for strict SemVer parsing (SemVer 2.0.0 Section 9/10)
SEMVER_REGEX = re.compile(
    r"^v?(\d+)(?:\.(\d+))?(?:\.(\d+))?(?:-([0-9A-Za-z.-]+))?(?:\+([0-9A-Za-z.-]+))?$"
)

# ---------------------------------------------------------------------------
# Feature Names Taxonomy
# ---------------------------------------------------------------------------

E1_BASELINE_FEATURES: List[str] = [
    "direct_dependencies_count",
    "dev_dependencies_count",
    "peer_dependencies_count",
    "optional_dependencies_count",
    "total_dependencies_count",
    "dev_to_direct_ratio",
    "is_scoped",
    "version_major",
    "is_semver_prerelease",  # Bug fixed: 0.x.y is NOT a prerelease unless hyphenated tag exists
    "name_length",
    "has_hyphen",
]

E2_ENHANCED_METADATA_FEATURES: List[str] = [
    "declared_dependencies_count",
    "version_major",
    "version_minor",
    "version_patch",
    "is_semver_prerelease",
    "is_zero_major",
    "total_releases_count",
    "package_name_length",
    "has_namespace_scope",
    "has_hyphen",
    "has_numeric",
    "name_word_segments_count",
    "caret_spec_count",
    "tilde_spec_count",
    "exact_spec_count",
    "wildcard_unbounded_spec_count",
    "spec_diversity_score",
    "has_engines",
    "has_bin",
    "has_funding",
    "declared_to_name_length_ratio",
]

E3_GRAPH_FEATURES: List[str] = [
    "in_degree_runtime",
    "out_degree_runtime",
    "degree_centrality_runtime",
    "pagerank_runtime",
    "normalized_pagerank_runtime",
    "betweenness_centrality_runtime",
    "clustering_coefficient_runtime",
    "avg_neighbor_degree_runtime",
    "in_to_out_degree_ratio_runtime",
    "is_isolated_runtime",
    "wcc_size_runtime",
]

VULNERABILITY_FEATURES: List[str] = [
    "advisory_count",
    "critical_severity_count",
    "high_severity_count",
    "medium_severity_count",
    "low_severity_count",
    "mean_cvss_score",
    "max_cvss_score",
    "has_known_vulnerability",
]

# Combined Experiments for Task 1
E4_COMBINED_FEATURES: List[str] = E2_ENHANCED_METADATA_FEATURES + E3_GRAPH_FEATURES
E5_FULL_FEATURES: List[str] = E4_COMBINED_FEATURES + VULNERABILITY_FEATURES

# Combined Experiments for Task 2
R1_FEATURES: List[str] = E2_ENHANCED_METADATA_FEATURES
R2_FEATURES: List[str] = E4_COMBINED_FEATURES
R3_FEATURES: List[str] = E2_ENHANCED_METADATA_FEATURES + VULNERABILITY_FEATURES
R4_FEATURES: List[str] = E5_FULL_FEATURES

EXPERIMENT_FEATURE_MAP: Dict[str, List[str]] = {
    "E1": E1_BASELINE_FEATURES,
    "E2": E2_ENHANCED_METADATA_FEATURES,
    "E3": E3_GRAPH_FEATURES,
    "E4": E4_COMBINED_FEATURES,
    "E5": E5_FULL_FEATURES,
    "R1": R1_FEATURES,
    "R2": R2_FEATURES,
    "R3": R3_FEATURES,
    "R4": R4_FEATURES,
}


def parse_semver_components(version_str: str) -> Tuple[float, float, float, float, float]:
    """Parse SemVer string into (major, minor, patch, is_prerelease, is_zero_major).

    Follows SemVer 2.0.0 specification:
    - 0.x.y releases are initial development releases (is_zero_major=1.0, is_prerelease=0.0).
    - Prerelease requires hyphenated identifier (e.g. 1.0.0-alpha.1 or 0.2.0-beta.0).
    """
    clean_v = str(version_str or "").strip()
    m = SEMVER_REGEX.match(clean_v)
    if m:
        major = float(m.group(1)) if m.group(1) is not None else 0.0
        minor = float(m.group(2)) if m.group(2) is not None else 0.0
        patch = float(m.group(3)) if m.group(3) is not None else 0.0
        is_prerelease = 1.0 if m.group(4) is not None else 0.0
    else:
        m_fallback = re.match(r"^v?(\d+)", clean_v)
        major = float(m_fallback.group(1)) if m_fallback else 0.0
        minor = 0.0
        patch = 0.0
        is_prerelease = 1.0 if "-" in clean_v else 0.0

    is_zero_major = 1.0 if major == 0.0 else 0.0
    return major, minor, patch, is_prerelease, is_zero_major


class FeatureExtractor:
    """Production feature extraction engine with corpus caching and fallback inference."""

    def __init__(self, repo_root: Optional[Path] = None) -> None:
        self.repo_root = repo_root or Path(__file__).resolve().parents[2]
        self.data_dir = self.repo_root / "dataset_bundle" / "processed"
        self.raw_npm_dir = self.repo_root / "dataset_bundle" / "raw" / "npm" / "packages"
        self.raw_osv_dir = self.repo_root / "dataset_bundle" / "raw" / "osv" / "records"

        # Cached datasets
        self._packages_cache: Optional[Dict[str, Dict[str, Any]]] = None
        self._dependencies_cache: Optional[Dict[str, List[Dict[str, Any]]]] = None
        self._graph_metrics_cache: Optional[Dict[str, Dict[str, Any]]] = None
        self._graph_nx: Optional[nx.DiGraph] = None
        self._clustering_cache: Optional[Dict[str, float]] = None
        self._avg_neighbor_deg_cache: Optional[Dict[str, float]] = None
        self._advisories_cache: Optional[Dict[str, List[Dict[str, Any]]]] = None
        self._prioritization_scores_cache: Optional[Dict[str, Dict[str, Any]]] = None

        # Precomputed feature caches for canonical corpus
        self._npm_metadata_cache: Dict[str, Dict[str, Any]] = {}
        self._e1_cache: Dict[str, List[float]] = {}
        self._e2_cache: Dict[str, List[float]] = {}
        self._e3_cache: Dict[str, List[float]] = {}
        self._vuln_cache: Dict[str, List[float]] = {}

    def _ensure_loaded(self) -> None:
        """Load and cache canonical datasets on demand."""
        if self._packages_cache is not None:
            return

        # 1. Packages
        self._packages_cache = {}
        pkg_file = self.data_dir / "packages.csv"
        if pkg_file.exists():
            with open(pkg_file, "r", encoding="utf-8") as f:
                r = csv.DictReader(f)
                first_col = r.fieldnames[0]
                for row in r:
                    name = row[first_col].lstrip("\ufeff").strip()
                    self._packages_cache[name] = row

        # 2. Dependencies
        self._dependencies_cache = {p: [] for p in self._packages_cache}
        dep_file = self.data_dir / "dependencies.csv"
        if dep_file.exists():
            with open(dep_file, "r", encoding="utf-8") as f:
                r = csv.DictReader(f)
                first_col = r.fieldnames[0]
                for row in r:
                    name = row[first_col].lstrip("\ufeff").strip()
                    if name in self._dependencies_cache:
                        self._dependencies_cache[name].append(row)

        # 3. Graph metrics
        self._graph_metrics_cache = {}
        gm_file = self.data_dir / "package_graph_metrics.csv"
        if gm_file.exists():
            with open(gm_file, "r", encoding="utf-8") as f:
                r = csv.DictReader(f)
                first_col = r.fieldnames[0]
                for row in r:
                    name = row[first_col].lstrip("\ufeff").strip()
                    self._graph_metrics_cache[name] = row

        # 4. GraphML & Precalculated topological metrics
        g_file = self.data_dir / "dependency_graph_induced_runtime.graphml"
        if g_file.exists():
            try:
                self._graph_nx = nx.read_graphml(g_file)
                self._clustering_cache = nx.clustering(self._graph_nx.to_undirected())
                self._avg_neighbor_deg_cache = nx.average_neighbor_degree(self._graph_nx)
            except Exception as e:
                logger.warning("Could not read graphml file: %s", e)
                self._graph_nx = None
                self._clustering_cache = {}
                self._avg_neighbor_deg_cache = {}

        # 5. Advisories
        self._advisories_cache = {p: [] for p in self._packages_cache}
        adv_file = self.data_dir / "advisory_matches.csv"
        if adv_file.exists():
            with open(adv_file, "r", encoding="utf-8") as f:
                r = csv.DictReader(f)
                first_col = r.fieldnames[0]
                for row in r:
                    name = row[first_col].lstrip("\ufeff").strip()
                    if name in self._advisories_cache:
                        self._advisories_cache[name].append(row)

        # 6. Prioritization scores (for Task 2 target and ground truth)
        self._prioritization_scores_cache = {}
        ps_file = self.data_dir / "package_prioritization_scores.csv"
        if ps_file.exists():
            with open(ps_file, "r", encoding="utf-8") as f:
                r = csv.DictReader(f)
                first_col = r.fieldnames[0]
                for row in r:
                    name = row[first_col].lstrip("\ufeff").strip()
                    self._prioritization_scores_cache[name] = row

    def get_canonical_package_names(self) -> List[str]:
        """Return ordered list of 1,000 canonical package names."""
        self._ensure_loaded()
        return list(self._packages_cache.keys())

    def _get_npm_metadata(self, pkg_name_clean: str) -> Dict[str, Any]:
        """Load and cache extracted metadata for an npm package from raw JSON."""
        if pkg_name_clean in self._npm_metadata_cache:
            return self._npm_metadata_cache[pkg_name_clean]

        safe_name = pkg_name_clean.replace("/", "__")
        raw_json_path = self.raw_npm_dir / f"{safe_name}.json"
        raw_data: Dict[str, Any] = {}
        if raw_json_path.exists():
            try:
                with open(raw_json_path, "r", encoding="utf-8") as jf:
                    raw_data = json.load(jf)
            except Exception:
                pass

        versions_dict = raw_data.get("versions", {})
        total_releases = len(versions_dict) if versions_dict else 1

        dist_tags = raw_data.get("dist-tags", {})
        latest_tag = dist_tags.get("latest")
        manifest: Dict[str, Any] = {}
        if latest_tag and latest_tag in versions_dict:
            manifest = versions_dict[latest_tag]
        elif versions_dict:
            manifest = list(versions_dict.values())[-1]
        elif raw_data:
            manifest = raw_data

        meta = {
            "total_releases": total_releases,
            "version": manifest.get("version", ""),
            "has_engines": 1.0 if manifest.get("engines") else 0.0,
            "has_bin": 1.0 if manifest.get("bin") else 0.0,
            "has_funding": 1.0 if manifest.get("funding") else 0.0,
        }
        self._npm_metadata_cache[pkg_name_clean] = meta
        return meta

    def extract_e1_features(self, payload: Dict[str, Any]) -> List[float]:
        """Extract 11 Baseline manifest features with corrected SemVer prerelease check."""
        pkg_name = str(payload.get("package_name") or payload.get("name") or "").lstrip("\ufeff").strip()
        is_scoped = 1.0 if pkg_name.startswith("@") else 0.0

        # Check cache if purely canonical package without custom payload overrides
        is_custom_payload = any(k in payload for k in [
            "direct_dependencies_count", "dev_dependencies_count", "dependencies", "devDependencies"
        ])
        if not is_custom_payload and pkg_name in self._e1_cache:
            return self._e1_cache[pkg_name]

        self._ensure_loaded()
        deps = self._dependencies_cache.get(pkg_name, [])
        direct_val = payload.get("direct_dependencies_count")
        if direct_val is None and "dependencies" in payload and isinstance(payload["dependencies"], dict):
            direct_val = len(payload["dependencies"])
        direct = float(direct_val) if direct_val is not None else float(len(deps) if deps else 0.0)

        dev_val = payload.get("dev_dependencies_count")
        if dev_val is None and "devDependencies" in payload and isinstance(payload["devDependencies"], dict):
            dev_val = len(payload["devDependencies"])
        dev = float(dev_val) if dev_val is not None else 0.0

        peer_val = payload.get("peer_dependencies_count")
        if peer_val is None and "peerDependencies" in payload and isinstance(payload["peerDependencies"], dict):
            peer_val = len(payload["peerDependencies"])
        peer = float(peer_val) if peer_val is not None else 0.0

        opt_val = payload.get("optional_dependencies_count")
        if opt_val is None and "optionalDependencies" in payload and isinstance(payload["optionalDependencies"], dict):
            opt_val = len(payload["optionalDependencies"])
        optional = float(opt_val) if opt_val is not None else 0.0

        total = direct + dev + peer + optional
        dev_ratio = dev / (direct + 1.0)

        ver_str = str(payload.get("latest_version") or payload.get("version") or (
            self._packages_cache.get(pkg_name, {}).get("latest_version")
        ) or "").strip()
        major, _, _, is_prerelease, _ = parse_semver_components(ver_str)
        name_length = float(len(pkg_name))
        has_hyphen = 1.0 if "-" in pkg_name else 0.0

        feats = [
            direct,
            dev,
            peer,
            optional,
            total,
            dev_ratio,
            is_scoped,
            major,
            is_prerelease,
            name_length,
            has_hyphen,
        ]
        if not is_custom_payload:
            self._e1_cache[pkg_name] = feats
        return feats

    def extract_e2_features(self, pkg_name: str, payload: Optional[Dict[str, Any]] = None) -> List[float]:
        """Extract 21 Enhanced Package Metadata features."""
        pkg_name_clean = pkg_name.lstrip("\ufeff").strip()

        # Check cache if purely canonical package without custom payload overrides
        is_custom_payload = payload is not None and bool(payload)
        if not is_custom_payload and pkg_name_clean in self._e2_cache:
            return self._e2_cache[pkg_name_clean]

        self._ensure_loaded()
        npm_meta = self._get_npm_metadata(pkg_name_clean)
        tot_rel = payload.get("total_releases_count") if payload else None
        total_releases = int(tot_rel) if tot_rel is not None else npm_meta["total_releases"]
        eng = payload.get("has_engines") if payload else None
        has_engines = float(eng) if eng is not None else npm_meta["has_engines"]
        b = payload.get("has_bin") if payload else None
        has_bin = float(b) if b is not None else npm_meta["has_bin"]
        fnd = payload.get("has_funding") if payload else None
        has_funding = float(fnd) if fnd is not None else npm_meta["has_funding"]

        # SemVer parsing
        ver_str = str(
            (payload and (payload.get("latest_version") or payload.get("version")))
            or npm_meta.get("version")
            or (self._packages_cache.get(pkg_name_clean, {}).get("latest_version"))
            or ""
        ).strip()
        v_maj, v_min, v_pat, is_prerelease, is_zero_major = parse_semver_components(ver_str)

        # Dependencies
        deps = self._dependencies_cache.get(pkg_name_clean, [])
        if payload and "dependencies" in payload and isinstance(payload["dependencies"], dict):
            deps_dict = payload["dependencies"]
            declared_count = float(len(deps_dict))
            caret_cnt = sum(1 for v in deps_dict.values() if str(v).strip().startswith("^"))
            tilde_cnt = sum(1 for v in deps_dict.values() if str(v).strip().startswith("~"))
            wildcard_cnt = sum(
                1 for v in deps_dict.values()
                if str(v).strip().startswith("*") or str(v).strip().startswith(">=") or str(v).strip() == "latest"
            )
            exact_cnt = int(declared_count - caret_cnt - tilde_cnt - wildcard_cnt)
        elif deps:
            declared_count = float(len(deps))
            caret_cnt = 0
            tilde_cnt = 0
            exact_cnt = 0
            wildcard_cnt = 0
            for d in deps:
                spec = (d.get("version_spec") or "").strip()
                if spec.startswith("^"):
                    caret_cnt += 1
                elif spec.startswith("~"):
                    tilde_cnt += 1
                elif spec.startswith("*") or spec.startswith(">=") or spec.startswith(">") or spec == "latest":
                    wildcard_cnt += 1
                else:
                    exact_cnt += 1
        else:
            declared_count = float(payload.get("direct_dependencies_count") or 0.0) if payload else 0.0
            caret_cnt, tilde_cnt, exact_cnt, wildcard_cnt = 0, 0, int(declared_count), 0

        # Spec diversity entropy
        if declared_count > 0:
            probs = [c / declared_count for c in [caret_cnt, tilde_cnt, exact_cnt, wildcard_cnt] if c > 0]
            spec_entropy = max(0.0, -sum(p * math.log2(p) for p in probs))
        else:
            spec_entropy = 0.0

        # Name morphology
        name_len = float(len(pkg_name_clean))
        has_scope = 1.0 if pkg_name_clean.startswith("@") else 0.0
        has_hyphen = 1.0 if "-" in pkg_name_clean else 0.0
        has_numeric = 1.0 if any(c.isdigit() for c in pkg_name_clean) else 0.0
        segments = [s for s in re.split(r"[-_./@]", pkg_name_clean) if s]
        word_segments_count = float(len(segments))
        decl_to_len_ratio = declared_count / (name_len if name_len > 0 else 1.0)

        feats = [
            declared_count,
            v_maj,
            v_min,
            v_pat,
            is_prerelease,
            is_zero_major,
            float(total_releases),
            name_len,
            has_scope,
            has_hyphen,
            has_numeric,
            word_segments_count,
            float(caret_cnt),
            float(tilde_cnt),
            float(exact_cnt),
            float(wildcard_cnt),
            float(round(spec_entropy, 4)),
            has_engines,
            has_bin,
            has_funding,
            float(round(decl_to_len_ratio, 4)),
        ]
        if not is_custom_payload:
            self._e2_cache[pkg_name_clean] = feats
        return feats

    def extract_e3_features(self, pkg_name: str, payload: Optional[Dict[str, Any]] = None) -> List[float]:
        """Extract 11 Graph-Aware features from the observed runtime dependency graph."""
        pkg_name_clean = pkg_name.lstrip("\ufeff").strip()

        is_custom_payload = payload is not None and bool(payload)
        if not is_custom_payload and pkg_name_clean in self._e3_cache:
            return self._e3_cache[pkg_name_clean]

        self._ensure_loaded()
        gm = self._graph_metrics_cache.get(pkg_name_clean, {})
        in_deg_val = payload.get("in_degree") if payload else None
        in_degree = float(in_deg_val) if in_deg_val is not None else float(gm.get("in_degree_runtime") or 0.0)

        out_deg_val = payload.get("out_degree") if payload else None
        out_degree = float(out_deg_val) if out_deg_val is not None else float(gm.get("out_degree_runtime") or 0.0)

        degree_centrality = (in_degree + out_degree) / 999.0
        pr_val = payload.get("pagerank") if payload else None
        pagerank = float(pr_val) if pr_val is not None else float(gm.get("pagerank_runtime") or 0.0006)
        norm_pagerank = min(1.0, max(0.0, (pagerank - 0.000607) / (0.05727 - 0.000607)))

        betweenness = float(gm.get("betweenness_centrality_runtime") or 0.0)
        clustering = float(self._clustering_cache.get(pkg_name_clean, 0.0)) if self._clustering_cache else 0.0
        avg_neigh_deg = float(self._avg_neighbor_deg_cache.get(pkg_name_clean, 0.0)) if self._avg_neighbor_deg_cache else 0.0

        in_to_out_ratio = in_degree / (out_degree + 1.0)
        is_isolated = 1.0 if (in_degree == 0.0 and out_degree == 0.0) else 0.0
        wcc_size = float(gm.get("wcc_size_runtime") or 1.0)

        feats = [
            in_degree,
            out_degree,
            float(round(degree_centrality, 6)),
            pagerank,
            float(round(norm_pagerank, 6)),
            betweenness,
            float(round(clustering, 4)),
            float(round(avg_neigh_deg, 4)),
            float(round(in_to_out_ratio, 4)),
            is_isolated,
            wcc_size,
        ]
        if not is_custom_payload:
            self._e3_cache[pkg_name_clean] = feats
        return feats

    def extract_vulnerability_features(self, pkg_name: str, payload: Optional[Dict[str, Any]] = None) -> List[float]:
        """Extract 8 Vulnerability features from OSV advisories and prioritization mapping."""
        pkg_name_clean = pkg_name.lstrip("\ufeff").strip()

        is_custom_payload = payload is not None and bool(payload)
        if not is_custom_payload and pkg_name_clean in self._vuln_cache:
            return self._vuln_cache[pkg_name_clean]

        self._ensure_loaded()
        advisories = self._advisories_cache.get(pkg_name_clean, [])
        adv_count = float(len(advisories))

        crit_cnt = 0.0
        high_cnt = 0.0
        med_cnt = 0.0
        low_cnt = 0.0
        cvss_scores: List[float] = []

        sev_map = {"CRITICAL": 9.5, "HIGH": 7.5, "MODERATE": 5.5, "MEDIUM": 5.5, "LOW": 2.5}

        for adv in advisories:
            sev = str(adv.get("severity") or "").upper().strip()
            if sev == "CRITICAL":
                crit_cnt += 1.0
                cvss_scores.append(sev_map["CRITICAL"])
            elif sev == "HIGH":
                high_cnt += 1.0
                cvss_scores.append(sev_map["HIGH"])
            elif sev in ("MODERATE", "MEDIUM"):
                med_cnt += 1.0
                cvss_scores.append(sev_map["MODERATE"])
            elif sev == "LOW":
                low_cnt += 1.0
                cvss_scores.append(sev_map["LOW"])
            else:
                cvss_scores.append(3.5)

        adv_val = payload.get("matched_advisories_count") if payload else None
        if adv_val is not None:
            adv_count = float(adv_val)
        elif adv_count == 0.0 and pkg_name_clean in self._prioritization_scores_cache:
            ps = self._prioritization_scores_cache[pkg_name_clean]
            adv_count = float(ps.get("matched_advisories_count") or 0.0)
            sev_str = str(ps.get("advisory_severities") or "").upper()
            if "HIGH" in sev_str:
                high_cnt = adv_count
                cvss_scores.append(7.5)
            elif "MODERATE" in sev_str or "MEDIUM" in sev_str:
                med_cnt = adv_count
                cvss_scores.append(5.5)

        mean_cvss = float(np.mean(cvss_scores)) if cvss_scores else 0.0
        max_cvss = float(np.max(cvss_scores)) if cvss_scores else 0.0
        has_vuln = 1.0 if adv_count > 0.0 else 0.0

        feats = [
            adv_count,
            crit_cnt,
            high_cnt,
            med_cnt,
            low_cnt,
            float(round(mean_cvss, 2)),
            float(round(max_cvss, 2)),
            has_vuln,
        ]
        if not is_custom_payload:
            self._vuln_cache[pkg_name_clean] = feats
        return feats

    def extract_features(
        self,
        experiment_id: str,
        pkg_name: str,
        payload: Optional[Dict[str, Any]] = None,
    ) -> List[float]:
        """Extract the exact feature vector for a specified experiment (E1..E5, R1..R4)."""
        exp = experiment_id.upper()
        if exp == "E1":
            pl = payload or {"package_name": pkg_name}
            return self.extract_e1_features(pl)
        elif exp in ("E2", "R1"):
            return self.extract_e2_features(pkg_name, payload)
        elif exp == "E3":
            return self.extract_e3_features(pkg_name, payload)
        elif exp in ("E4", "R2"):
            f_meta = self.extract_e2_features(pkg_name, payload)
            f_graph = self.extract_e3_features(pkg_name, payload)
            return f_meta + f_graph
        elif exp in ("E5", "R4"):
            f_meta = self.extract_e2_features(pkg_name, payload)
            f_graph = self.extract_e3_features(pkg_name, payload)
            f_vuln = self.extract_vulnerability_features(pkg_name, payload)
            return f_meta + f_graph + f_vuln
        elif exp == "R3":
            f_meta = self.extract_e2_features(pkg_name, payload)
            f_vuln = self.extract_vulnerability_features(pkg_name, payload)
            return f_meta + f_vuln
        else:
            raise ValueError(f"Unknown experiment ID '{experiment_id}'. Permitted: E1..E5, R1..R4.")

    def build_dataset_matrix(
        self, experiment_id: str
    ) -> Tuple[np.ndarray, List[str], List[str]]:
        """Build the full 1,000-instance feature matrix X for an experiment.

        Returns:
            Tuple of (X, package_names, feature_names).
        """
        self._ensure_loaded()
        pkg_names = self.get_canonical_package_names()
        feature_names = EXPERIMENT_FEATURE_MAP[experiment_id.upper()]

        X_rows: List[List[float]] = []
        for name in pkg_names:
            feats = self.extract_features(experiment_id, name)
            X_rows.append(feats)

        X = np.array(X_rows, dtype=np.float64)
        return X, pkg_names, feature_names


_DEFAULT_EXTRACTOR: Optional[FeatureExtractor] = None


def get_default_extractor() -> FeatureExtractor:
    """Return singleton FeatureExtractor instance."""
    global _DEFAULT_EXTRACTOR
    if _DEFAULT_EXTRACTOR is None:
        _DEFAULT_EXTRACTOR = FeatureExtractor()
    return _DEFAULT_EXTRACTOR
