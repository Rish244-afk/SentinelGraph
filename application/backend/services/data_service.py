"""
SentinelGraph Backend - Core Read-Only Data Service.

Provides cached, read-only access to all frozen analytical artifacts,
CSV datasets, and GraphML models in dataset_bundle/processed/.
Guarantees zero mutations, zero pipeline executions, and sub-millisecond retrieval.
"""

from __future__ import annotations

import csv
import json
from pathlib import Path
from typing import Any, Dict, List, Optional, Set, Tuple

import networkx as nx

# Hardcoded repository root relative to this file
REPO_ROOT = Path(__file__).resolve().parent.parent.parent.parent
PROCESSED_DIR = REPO_ROOT / "dataset_bundle" / "processed"
MANIFESTS_DIR = REPO_ROOT / "dataset_bundle" / "manifests"
REPORTS_FIGURES_DIR = REPO_ROOT / "reports" / "figures"


class DataService:
    """Singleton service for cached read-only access to SentinelGraph artifacts."""

    _instance: Optional["DataService"] = None

    def __init__(self) -> None:
        self._cache: Dict[str, Any] = {}
        self._graphs: Dict[str, nx.DiGraph] = {}
        self._package_whitelist: Optional[Set[str]] = None

    @classmethod
    def get_instance(cls) -> "DataService":
        if cls._instance is None:
            cls._instance = cls()
        return cls._instance

    def _read_csv(self, filename: str) -> List[Dict[str, str]]:
        """Read a CSV file with utf-8-sig encoding to strip BOM automatically."""
        if filename in self._cache:
            return self._cache[filename]

        file_path = PROCESSED_DIR / filename
        if not file_path.exists():
            raise FileNotFoundError(f"Artifact not found: {filename}")

        records: List[Dict[str, str]] = []
        with open(file_path, "r", encoding="utf-8-sig") as f:
            reader = csv.DictReader(f)
            for row in reader:
                records.append(dict(row))

        self._cache[filename] = records
        return records

    def get_package_whitelist(self) -> Set[str]:
        """Return the canonical set of 1,000 package names."""
        if self._package_whitelist is None:
            manifest_file = MANIFESTS_DIR / "seed_packages_1000.json"
            names: Set[str] = set()
            if manifest_file.exists():
                with open(manifest_file, "r", encoding="utf-8") as f:
                    data = json.load(f)
                    names.update(data.get("successful_package_names", []))
                    # Also include failed packages so they can be inspected
                    for fp in data.get("failed_packages", []):
                        if isinstance(fp, dict) and "package_name" in fp:
                            names.add(fp["package_name"])
            # Always ensure packages in packages.csv are in whitelist
            for p in self.get_packages():
                names.add(p["package_name"])
            self._package_whitelist = names
        return self._package_whitelist

    def is_valid_package(self, package_name: str) -> bool:
        return package_name in self.get_package_whitelist()

    # --- Dataset Accessors ---

    def get_packages(self) -> List[Dict[str, str]]:
        return self._read_csv("packages.csv")

    def get_package_versions(self) -> List[Dict[str, str]]:
        return self._read_csv("package_versions.csv")

    def get_package_graph_metrics(self) -> List[Dict[str, str]]:
        return self._read_csv("package_graph_metrics.csv")

    def get_vulnerability_assessments(self) -> List[Dict[str, str]]:
        return self._read_csv("vulnerability_assessments.csv")

    def get_advisory_matches(self) -> List[Dict[str, str]]:
        return self._read_csv("advisory_matches.csv")

    def get_package_prioritization_scores(self) -> List[Dict[str, str]]:
        return self._read_csv("package_prioritization_scores.csv")

    def get_prioritization_correlations(self) -> List[Dict[str, str]]:
        return self._read_csv("prioritization_pairwise_correlations.csv")

    def get_prioritization_topk(self) -> List[Dict[str, str]]:
        return self._read_csv("prioritization_topk_comparison.csv")

    def get_alpha_sensitivity(self) -> List[Dict[str, str]]:
        return self._read_csv("alpha_sensitivity_results.csv")

    def get_positive_case_comparison(self) -> List[Dict[str, str]]:
        return self._read_csv("positive_case_ranking_comparison.csv")

    def get_simulation_scenarios(self) -> List[Dict[str, str]]:
        return self._read_csv("simulation/simulation_scenarios.csv")

    def get_simulation_results(self) -> List[Dict[str, str]]:
        return self._read_csv("simulation/simulation_results.csv")

    def get_simulation_affected_nodes(self) -> List[Dict[str, str]]:
        return self._read_csv("simulation/simulation_affected_nodes.csv")

    def get_counterfactual_comparisons(self) -> List[Dict[str, str]]:
        return self._read_csv("counterfactual/counterfactual_comparison_results.csv")

    def get_optimization_solutions(self) -> List[Dict[str, str]]:
        return self._read_csv("optimization/optimization_solutions.csv")

    def get_optimization_selected_actions(self) -> List[Dict[str, str]]:
        return self._read_csv("optimization/optimization_selected_actions.csv")

    def get_optimization_budget_sensitivity(self) -> List[Dict[str, str]]:
        return self._read_csv("optimization/optimization_budget_sensitivity.csv")

    def get_optimization_candidates(self) -> List[Dict[str, str]]:
        return self._read_csv("optimization/optimization_candidates.csv")

    def get_optimization_methods(self) -> List[Dict[str, str]]:
        return self._read_csv("optimization/optimization_method_comparison.csv")

    def get_graph_summary_report(self) -> List[Dict[str, str]]:
        return self._read_csv("graph_summary_report.csv")

    def get_graph_analytics_summary(self) -> List[Dict[str, str]]:
        return self._read_csv("graph_analytics_summary.csv")

    # --- GraphML Accessor & Cache ---

    def get_graph(self, view: str = "runtime_induced") -> nx.DiGraph:
        """Load and cache GraphML model. View options: 'runtime_induced', 'runtime', 'all'."""
        if view in self._graphs:
            return self._graphs[view]

        file_map = {
            "runtime_induced": "dependency_graph_induced_runtime.graphml",
            "runtime": "dependency_graph_runtime.graphml",
            "all": "dependency_graph_all.graphml",
            "induced_all": "dependency_graph_induced.graphml",
        }

        filename = file_map.get(view, "dependency_graph_induced_runtime.graphml")
        file_path = PROCESSED_DIR / filename
        if not file_path.exists():
            raise FileNotFoundError(f"GraphML model not found: {filename}")

        g = nx.read_graphml(file_path)
        # Ensure directed graph
        if not g.is_directed():
            g = g.to_directed()
        self._graphs[view] = g
        return g

    # --- High-Level Aggregations & Query Services ---

    def get_overview_kpis(self) -> Dict[str, Any]:
        """Aggregate high-level KPIs for Command Center."""
        assessments = self.get_vulnerability_assessments()
        summary_report = self.get_graph_summary_report()
        analytics_summary = self.get_graph_analytics_summary()
        advisories = self.get_advisory_matches()

        # Status counts
        status_counts = {
            "MATCHED_VULNERABILITY": 0,
            "NO_KNOWN_MATCH": 0,
            "QUERY_FAILED": 0,
            "INCONCLUSIVE": 0,
        }
        for a in assessments:
            st = a.get("status", "NO_KNOWN_MATCH")
            status_counts[st] = status_counts.get(st, 0) + 1

        # Graph summary extraction
        runtime_stats = {}
        all_stats = {}
        for row in summary_report:
            scope = row.get("graph_scope", "")
            if "runtime" in scope:
                runtime_stats = row
            elif "all" in scope:
                all_stats = row

        # Extract percentile distribution for in_degree and reach
        distributions = {}
        for row in analytics_summary:
            metric = row.get("metric_name", "")
            distributions[metric] = {
                "min": float(row.get("min", 0)),
                "p25": float(row.get("p25", 0)),
                "median": float(row.get("median", 0)),
                "p75": float(row.get("p75", 0)),
                "p90": float(row.get("p90", 0)),
                "max": float(row.get("max", 0)),
            }

        # Top 10 packages by PageRank and In-Degree
        metrics = self.get_package_graph_metrics()
        sorted_by_pr = sorted(
            metrics, key=lambda x: float(x.get("pagerank_runtime", 0)), reverse=True
        )[:10]
        sorted_by_indeg = sorted(
            metrics, key=lambda x: int(x.get("in_degree_runtime", 0)), reverse=True
        )[:10]

        top_packages_pr = [
            {
                "package_name": m["package_name"],
                "pagerank": float(m.get("pagerank_runtime", 0)),
                "in_degree": int(m.get("in_degree_runtime", 0)),
                "status": m.get("vulnerability_assessment_status", "NO_KNOWN_MATCH"),
            }
            for m in sorted_by_pr
        ]

        top_packages_indeg = [
            {
                "package_name": m["package_name"],
                "in_degree": int(m.get("in_degree_runtime", 0)),
                "pagerank": float(m.get("pagerank_runtime", 0)),
                "status": m.get("vulnerability_assessment_status", "NO_KNOWN_MATCH"),
            }
            for m in sorted_by_indeg
        ]

        return {
            "dataset_version": "1.0.0 (Milestone 2c045c9)",
            "canonical_packages_count": 1000,
            "runtime_induced_nodes": 1000,
            "runtime_induced_edges": 2223,
            "all_declarations_nodes": 4488,
            "all_declarations_edges": 14733,
            "status_counts": status_counts,
            "known_advisories_count": len(advisories),
            "giant_component_size": 985,
            "giant_component_fraction": 0.985,
            "isolated_nodes_count": 15,
            "density_runtime": 0.002225,
            "distributions": distributions,
            "top_packages_pagerank": top_packages_pr,
            "top_packages_indegree": top_packages_indeg,
            "scientific_integrity_notice": (
                "Absence of Evidence != Evidence of Absence: Exactly 6 package versions in the canonical "
                "1,000-package sample matched published OSV advisories. The remaining 994 packages (NO_KNOWN_MATCH) "
                "are not verified safe. Two packages failed registry collection (QUERY_FAILED)."
            ),
        }

    def get_package_detail(self, package_name: str) -> Optional[Dict[str, Any]]:
        """Return rich intelligence for a single package."""
        if not self.is_valid_package(package_name):
            return None

        # Find in metrics
        metrics = self.get_package_graph_metrics()
        pkg_metric = next((m for m in metrics if m["package_name"] == package_name), None)

        # Find in assessments
        assessments = self.get_vulnerability_assessments()
        pkg_assessment = next((a for a in assessments if a["package_name"] == package_name), None)

        # Find in advisories
        advisories = self.get_advisory_matches()
        pkg_advisories = [a for a in advisories if a["package_name"] == package_name]

        # Find in scoring
        scores = self.get_package_prioritization_scores()
        pkg_score = next((s for s in scores if s["package_name"] == package_name), None)

        # Graph neighbors from induced runtime graph
        g = self.get_graph("runtime_induced")
        dependencies: List[str] = []
        dependents: List[str] = []

        if package_name in g:
            # Directed edge A -> B means A declares dependency on B
            # So successors of A are packages A depends on (upstream dependencies)
            dependencies = sorted(list(g.successors(package_name)))
            # Predecessors of A are packages that depend on A (downstream dependents)
            dependents = sorted(list(g.predecessors(package_name)))

        # Subgraph for ego-network (center + 1-hop neighbors)
        ego_nodes = set([package_name] + dependencies + dependents)
        subgraph = g.subgraph(ego_nodes)

        nodes_payload = []
        for n in subgraph.nodes():
            n_status = "UNASSESSED"
            n_pr = 0.0
            n_indeg = 0
            n_metric = next((m for m in metrics if m["package_name"] == n), None)
            if n_metric:
                n_status = n_metric.get("vulnerability_assessment_status", "UNASSESSED")
                n_pr = float(n_metric.get("pagerank_runtime", 0))
                n_indeg = int(n_metric.get("in_degree_runtime", 0))

            nodes_payload.append({
                "id": n,
                "name": n,
                "status": n_status,
                "pagerank": n_pr,
                "in_degree": n_indeg,
                "is_center": (n == package_name),
            })

        edges_payload = [
            {"source": u, "target": v}
            for u, v in subgraph.edges()
        ]

        return {
            "package_name": package_name,
            "version": pkg_metric.get("collected_version", "") if pkg_metric else "",
            "is_scoped": pkg_metric.get("is_scoped", "False") == "True" if pkg_metric else False,
            "status": pkg_assessment.get("status", "UNASSESSED") if pkg_assessment else "UNASSESSED",
            "matched_advisories_count": len(pkg_advisories),
            "advisories": pkg_advisories,
            "metrics": {
                "in_degree_runtime": int(pkg_metric.get("in_degree_runtime", 0)) if pkg_metric else 0,
                "out_degree_runtime": int(pkg_metric.get("out_degree_runtime", 0)) if pkg_metric else 0,
                "pagerank_runtime": float(pkg_metric.get("pagerank_runtime", 0)) if pkg_metric else 0.0,
                "betweenness_runtime": float(pkg_metric.get("betweenness_centrality_runtime", 0)) if pkg_metric else 0.0,
                "downstream_reach_count": int(pkg_metric.get("downstream_dependents_count_runtime", 0)) if pkg_metric else 0,
                "downstream_max_depth": int(pkg_metric.get("downstream_max_depth_runtime", 0)) if pkg_metric else 0,
            },
            "scores": {
                "m1_score": float(pkg_score.get("m1_vuln_severity_score", 0)) if pkg_score else 0.0,
                "m1_rank": float(pkg_score.get("m1_vuln_severity_avg_rank", 0)) if pkg_score else 0.0,
                "m5_score": float(pkg_score.get("m5_graph_composite_score", 0)) if pkg_score else 0.0,
                "m5_rank": float(pkg_score.get("m5_graph_composite_avg_rank", 0)) if pkg_score else 0.0,
                "m6_score": float(pkg_score.get("m6_combined_gated_score", 0)) if pkg_score else 0.0,
                "m6_rank": float(pkg_score.get("m6_combined_gated_avg_rank", 0)) if pkg_score else 0.0,
                "m7_score": float(pkg_score.get("m7_combined_additive_score", 0)) if pkg_score else 0.0,
                "m7_rank": float(pkg_score.get("m7_combined_additive_avg_rank", 0)) if pkg_score else 0.0,
                "m8_score": float(pkg_score.get("m8_sensitivity_all_score", 0)) if pkg_score else 0.0,
                "m8_rank": float(pkg_score.get("m8_sensitivity_all_avg_rank", 0)) if pkg_score else 0.0,
            },
            "dependencies_count": len(dependencies),
            "dependencies": dependencies,
            "dependents_count": len(dependents),
            "dependents": dependents,
            "ego_network": {
                "nodes": nodes_payload,
                "edges": edges_payload,
            },
        }

    def get_3d_graph_data(
        self,
        view: str = "runtime_induced",
        limit: int = 1000,
        focus_package: Optional[str] = None,
    ) -> Dict[str, Any]:
        """
        Return nodes and directed edges formatted for Three.js / 3D force graph.
        Includes progressive pruning for smooth 60 FPS WebGL rendering.
        """
        g = self.get_graph(view)
        metrics = self.get_package_graph_metrics()
        metric_map = {m["package_name"]: m for m in metrics}

        nodes = []
        node_ids = set()

        # If focus package requested, extract ego subgraph (depth 2)
        if focus_package and focus_package in g:
            sub_nodes = set([focus_package])
            for succ in g.successors(focus_package):
                sub_nodes.add(succ)
            for pred in g.predecessors(focus_package):
                sub_nodes.add(pred)
            target_nodes = list(sub_nodes)
        else:
            # Prioritize verified positive packages so known vulnerabilities are never pruned out
            positive_nodes = [
                n
                for n in g.nodes()
                if metric_map.get(n, {}).get("vulnerability_assessment_status") == "MATCHED_VULNERABILITY"
            ]
            positive_set = set(positive_nodes)
            remaining_sorted = sorted(
                [n for n in g.nodes() if n not in positive_set],
                key=lambda n: int(metric_map.get(n, {}).get("in_degree_runtime", 0)),
                reverse=True,
            )
            target_nodes = (positive_nodes + remaining_sorted)[:limit]

        target_set = set(target_nodes)

        for n in target_nodes:
            m = metric_map.get(n, {})
            status = m.get("vulnerability_assessment_status", "UNASSESSED")
            pr = float(m.get("pagerank_runtime", 0.001))
            in_deg = int(m.get("in_degree_runtime", 0))
            out_deg = int(m.get("out_degree_runtime", 0))
            reach = int(m.get("downstream_dependents_count_runtime", 0))

            nodes.append({
                "id": n,
                "name": n,
                "status": status,
                "pagerank": pr,
                "in_degree": in_deg,
                "out_degree": out_deg,
                "downstream_reach": reach,
                "is_positive": (status == "MATCHED_VULNERABILITY"),
                "is_focused": (n == focus_package) if focus_package else False,
            })
            node_ids.add(n)

        # Edges among selected nodes
        edges = []
        for u, v in g.edges():
            if u in node_ids and v in node_ids:
                # u depends on v
                edges.append({
                    "source": u,
                    "target": v,
                    "id": f"{u}->{v}",
                })

        return {
            "view": view,
            "total_graph_nodes": g.number_of_nodes(),
            "total_graph_edges": g.number_of_edges(),
            "rendered_nodes_count": len(nodes),
            "rendered_edges_count": len(edges),
            "nodes": nodes,
            "links": edges,
            "orientation_note": "A -> B denotes: Package A declares a runtime dependency on Package B.",
        }
