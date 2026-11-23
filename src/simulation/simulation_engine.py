"""
SentinelGraph Dependency Simulation Engine (Phase 6.0).

Provides reproducible, deterministic counterfactual simulation of hypothetical
structural interventions on dependency graphs:
1. Baseline topological analysis (nodes, edges, isolates, WCC components, downstream reach).
2. Hypothetical package-node removal (NODE_REMOVAL): complete elimination of a package entity
   and all its incident dependency links.
3. Hypothetical dependency-edge removal (EDGE_REMOVAL): severance of a directed dependency constraint
   A -> B without removing either package node.
4. Before-and-after scenario comparison, calculating exact structural deltas and identifying
   affected nodes.
5. Deterministic export to CSV (UTF-8 with BOM) and JSON artifacts under dataset_bundle/processed/simulation/
   and dataset_bundle/validation/.

Edge Semantics:
Directed edge A -> B signifies that package A declares a dependency on package B.
Reversed edge B -> A represents the downstream cascade path where B's dependents are traversed.
"""

from __future__ import annotations

import csv
import json
import logging
import time
from collections import deque
from dataclasses import dataclass, field
from datetime import datetime, timezone
from enum import Enum
from pathlib import Path
from typing import Any, Dict, List, Optional, Sequence, Set, Tuple

import networkx as nx

from src.utils.logger import get_logger

DEFAULT_DATASET_BUNDLE_DIR: Path = Path(__file__).resolve().parents[2] / "dataset_bundle"

logger = get_logger("sentinelgraph.simulation")


# =============================================================================
# Custom Exception Hierarchy
# =============================================================================

class SimulationError(Exception):
    """Base exception for all simulation engine errors."""
    pass


class NodeNotFoundError(SimulationError):
    """Raised when an operation targets a nonexistent graph node."""
    pass


class EdgeNotFoundError(SimulationError):
    """Raised when an operation targets a nonexistent directed edge."""
    pass


class InvalidScenarioError(SimulationError):
    """Raised when a scenario configuration or type is invalid."""
    pass


# =============================================================================
# Scenario and Metric Data Models
# =============================================================================

class ScenarioType(str, Enum):
    """Supported counterfactual intervention primitives."""
    NODE_REMOVAL = "NODE_REMOVAL"
    EDGE_REMOVAL = "EDGE_REMOVAL"


@dataclass(frozen=True)
class ScenarioDefinition:
    """Configuration specification for a simulation scenario."""
    scenario_id: str
    scenario_type: ScenarioType
    graph_view: str  # e.g., 'runtime_induced' or 'all_declarations_induced'
    target_node: Optional[str] = None
    source_package: Optional[str] = None
    target_package: Optional[str] = None
    description: str = ""
    metadata: Dict[str, Any] = field(default_factory=dict)

    def validate(self) -> None:
        """Validates internal consistency of scenario definition parameters."""
        if not self.scenario_id or not self.scenario_id.strip():
            raise InvalidScenarioError("ScenarioDefinition must possess a non-empty scenario_id.")
        if self.scenario_type == ScenarioType.NODE_REMOVAL:
            if not self.target_node or not self.target_node.strip():
                raise InvalidScenarioError(
                    f"NODE_REMOVAL scenario '{self.scenario_id}' requires a valid target_node."
                )
        elif self.scenario_type == ScenarioType.EDGE_REMOVAL:
            if not self.source_package or not self.source_package.strip():
                raise InvalidScenarioError(
                    f"EDGE_REMOVAL scenario '{self.scenario_id}' requires a valid source_package."
                )
            if not self.target_package or not self.target_package.strip():
                raise InvalidScenarioError(
                    f"EDGE_REMOVAL scenario '{self.scenario_id}' requires a valid target_package."
                )
        else:
            raise InvalidScenarioError(f"Unsupported scenario type: {self.scenario_type}")


@dataclass
class GraphStateMetrics:
    """Snapshot of structural metrics for a graph state."""
    graph_view: str
    node_count: int
    edge_count: int
    isolated_node_count: int
    wcc_count: int
    largest_wcc_size: int
    largest_wcc_fraction: float
    # Mapping: node -> {in_degree, out_degree, downstream_reach, max_depth, direct_dependents}
    node_metrics: Dict[str, Dict[str, Any]] = field(default_factory=dict)


@dataclass
class ScenarioDelta:
    """Exact algebraic deltas between post-scenario and baseline graph states."""
    delta_nodes: int
    delta_edges: int
    delta_isolates: int
    delta_wcc_count: int
    delta_largest_wcc_size: int
    delta_largest_wcc_fraction: float


@dataclass
class AffectedNodeRecord:
    """Detailed structural metric change for a specific package."""
    scenario_id: str
    package_name: str
    pre_in_degree: int
    post_in_degree: int
    delta_in_degree: int
    pre_out_degree: int
    post_out_degree: int
    delta_out_degree: int
    pre_downstream_reach: int
    post_downstream_reach: int
    delta_downstream_reach: int
    pre_max_depth: int
    post_max_depth: int
    delta_max_depth: int
    change_type: str


@dataclass
class SimulationScenarioResult:
    """Complete results of executing a simulation scenario."""
    definition: ScenarioDefinition
    baseline_metrics: GraphStateMetrics
    post_metrics: GraphStateMetrics
    deltas: ScenarioDelta
    affected_nodes: List[AffectedNodeRecord]
    execution_status: str  # 'SUCCESS' or 'FAILED'
    error_message: str = ""
    execution_time_ms: float = 0.0


# =============================================================================
# Core Simulation Engine
# =============================================================================

class DependencySimulationEngine:
    """
    Simulation engine orchestrating counterfactual structural interventions
    on SentinelGraph dependency networks.
    """

    def __init__(
        self,
        dataset_bundle_dir: str = str(DEFAULT_DATASET_BUNDLE_DIR),
        output_dir: Optional[str] = None,
        validation_dir: Optional[str] = None,
        mirror_to_root_validation: bool = True
    ) -> None:
        self.dataset_bundle_dir = Path(dataset_bundle_dir)
        self.processed_dir = self.dataset_bundle_dir / "processed"

        if output_dir:
            self.simulation_dir = Path(output_dir)
        else:
            self.simulation_dir = self.processed_dir / "simulation"

        if validation_dir:
            self.validation_dir = Path(validation_dir)
        else:
            self.validation_dir = self.dataset_bundle_dir / "validation"

        self.mirror_to_root_validation = mirror_to_root_validation if (output_dir is None and validation_dir is None) else False

        # Ensure directories exist
        self.simulation_dir.mkdir(parents=True, exist_ok=True)
        self.validation_dir.mkdir(parents=True, exist_ok=True)

        self.runtime_graphml_path = self.processed_dir / "dependency_graph_induced_runtime.graphml"
        self.all_graphml_path = self.processed_dir / "dependency_graph_induced.graphml"

        self._cached_runtime_graph: Optional[nx.DiGraph] = None
        self._cached_all_graph: Optional[nx.MultiDiGraph] = None

    def load_runtime_graph(self, force_reload: bool = False) -> nx.DiGraph:
        """Loads and returns the primary induced runtime dependency graph."""
        if self._cached_runtime_graph is None or force_reload:
            if not self.runtime_graphml_path.exists():
                raise FileNotFoundError(f"Runtime GraphML not found at {self.runtime_graphml_path}")
            logger.info(f"Loading induced runtime graph from {self.runtime_graphml_path}...")
            # Runtime GraphML is serialized from DiGraph (2,223 simple edges)
            raw_g = nx.read_graphml(str(self.runtime_graphml_path))
            self._cached_runtime_graph = nx.DiGraph(raw_g)
            logger.info(
                f"Loaded runtime graph: {self._cached_runtime_graph.number_of_nodes()} nodes, "
                f"{self._cached_runtime_graph.number_of_edges()} edges."
            )
        return self._cached_runtime_graph

    def load_all_declarations_graph(self, force_reload: bool = False) -> nx.MultiDiGraph:
        """Loads and returns the secondary induced all-declarations graph."""
        if self._cached_all_graph is None or force_reload:
            if not self.all_graphml_path.exists():
                raise FileNotFoundError(f"All-declarations GraphML not found at {self.all_graphml_path}")
            logger.info(f"Loading induced all-declarations graph from {self.all_graphml_path}...")
            raw_g = nx.read_graphml(str(self.all_graphml_path))
            self._cached_all_graph = nx.MultiDiGraph(raw_g)
            logger.info(
                f"Loaded all-declarations graph: {self._cached_all_graph.number_of_nodes()} nodes, "
                f"{self._cached_all_graph.number_of_edges()} edges."
            )
        return self._cached_all_graph

    # -------------------------------------------------------------------------
    # Baseline Metric Computation
    # -------------------------------------------------------------------------

    @staticmethod
    def compute_downstream_reach(graph: nx.DiGraph | nx.MultiDiGraph) -> Dict[str, Tuple[int, int, List[str]]]:
        """
        Computes potential downstream dependents for every node in the graph.
        
        Orientation:
        Directed edge A -> B signifies that A depends on B.
        Downstream blast radius of B consists of all packages that can reach B
        by traversing dependency edges in reverse (B -> A in the reversed graph).
        
        Semantics:
        - Cycle-safe via BFS visited set.
        - Node self-exclusion strictly enforced.
        - In MultiDiGraph, parallel edges collapse to simple reachability (distinct nodes).
        
        Returns:
            Dict mapping node -> (downstream_count, max_depth, list_of_direct_dependents)
        """
        # Collapse MultiDiGraph to simple DiGraph for reachability traversal
        simple_di = nx.DiGraph(graph) if isinstance(graph, nx.MultiDiGraph) else graph
        rev_g = simple_di.reverse(copy=True)
        results: Dict[str, Tuple[int, int, List[str]]] = {}

        for node in simple_di.nodes():
            direct_dependents = sorted(list(rev_g.neighbors(node)))
            visited: Set[str] = {node}
            queue: deque[Tuple[str, int]] = deque([(node, 0)])
            max_depth = 0

            while queue:
                curr, depth = queue.popleft()
                if depth > max_depth:
                    max_depth = depth
                for nbr in rev_g.neighbors(curr):
                    if nbr not in visited:
                        visited.add(nbr)
                        queue.append((nbr, depth + 1))

            downstream_count = len(visited) - 1  # Exclude origin node itself
            results[node] = (downstream_count, max_depth, direct_dependents)

        return results

    def calculate_graph_metrics(
        self,
        graph: nx.DiGraph | nx.MultiDiGraph,
        graph_view: str = "runtime_induced"
    ) -> GraphStateMetrics:
        """
        Computes complete structural metrics for a given graph state deterministically.
        """
        node_count = graph.number_of_nodes()
        edge_count = graph.number_of_edges()

        if node_count == 0:
            return GraphStateMetrics(
                graph_view=graph_view,
                node_count=0,
                edge_count=0,
                isolated_node_count=0,
                wcc_count=0,
                largest_wcc_size=0,
                largest_wcc_fraction=0.0,
                node_metrics={}
            )

        # Isolated nodes: in_degree == 0 and out_degree == 0
        isolates = [n for n in graph.nodes() if graph.in_degree(n) == 0 and graph.out_degree(n) == 0]
        isolated_count = len(isolates)

        # Weakly connected components
        wccs = list(nx.weakly_connected_components(graph))
        wcc_count = len(wccs)
        largest_wcc_size = max(len(c) for c in wccs) if wccs else 0
        largest_wcc_fraction = round(largest_wcc_size / node_count, 6) if node_count > 0 else 0.0

        # Downstream reachability
        reach_results = self.compute_downstream_reach(graph)

        node_metrics: Dict[str, Dict[str, Any]] = {}
        for n in graph.nodes():
            downstream_count, max_depth, direct_deps = reach_results.get(n, (0, 0, []))
            node_metrics[n] = {
                "in_degree": int(graph.in_degree(n)),
                "out_degree": int(graph.out_degree(n)),
                "downstream_reach": downstream_count,
                "max_depth": max_depth,
                "direct_dependents": direct_deps
            }

        return GraphStateMetrics(
            graph_view=graph_view,
            node_count=node_count,
            edge_count=edge_count,
            isolated_node_count=isolated_count,
            wcc_count=wcc_count,
            largest_wcc_size=largest_wcc_size,
            largest_wcc_fraction=largest_wcc_fraction,
            node_metrics=node_metrics
        )

    # -------------------------------------------------------------------------
    # Scenario Simulation Implementations
    # -------------------------------------------------------------------------

    def simulate_node_removal(
        self,
        base_graph: nx.DiGraph | nx.MultiDiGraph,
        target_node: str,
        scenario_id: str,
        graph_view: str = "runtime_induced",
        description: str = "",
        metadata: Optional[Dict[str, Any]] = None
    ) -> SimulationScenarioResult:
        """
        Simulates the hypothetical complete removal of a package node and all incident edges.
        
        Strict Semantics:
        - Operates on a deep copy of base_graph.
        - Raises NodeNotFoundError if target_node does not exist.
        - Tracks affected nodes whose in-degree, out-degree, or downstream reach changed.
        """
        start_time = time.perf_counter()
        raw_node = target_node.strip()
        if base_graph.has_node(raw_node):
            normalized_node = raw_node
        elif base_graph.has_node(raw_node.lower()):
            normalized_node = raw_node.lower()
        else:
            raise NodeNotFoundError(
                f"Node '{raw_node}' does not exist in graph view '{graph_view}' "
                f"(total nodes: {base_graph.number_of_nodes()})."
            )

        definition = ScenarioDefinition(
            scenario_id=scenario_id,
            scenario_type=ScenarioType.NODE_REMOVAL,
            graph_view=graph_view,
            target_node=normalized_node,
            description=description or f"Hypothetical removal of package '{normalized_node}'",
            metadata=metadata or {}
        )

        # Baseline metrics computed on input graph
        baseline_metrics = self.calculate_graph_metrics(base_graph, graph_view=graph_view)

        # Execute intervention on an isolated copy
        sim_graph = base_graph.copy()
        sim_graph.remove_node(normalized_node)

        # Compute post-intervention metrics
        post_metrics = self.calculate_graph_metrics(sim_graph, graph_view=graph_view)

        # Compute deltas
        deltas = ScenarioDelta(
            delta_nodes=post_metrics.node_count - baseline_metrics.node_count,
            delta_edges=post_metrics.edge_count - baseline_metrics.edge_count,
            delta_isolates=post_metrics.isolated_node_count - baseline_metrics.isolated_node_count,
            delta_wcc_count=post_metrics.wcc_count - baseline_metrics.wcc_count,
            delta_largest_wcc_size=post_metrics.largest_wcc_size - baseline_metrics.largest_wcc_size,
            delta_largest_wcc_fraction=round(
                post_metrics.largest_wcc_fraction - baseline_metrics.largest_wcc_fraction, 6
            )
        )

        # Identify affected nodes
        affected_nodes: List[AffectedNodeRecord] = []

        # 1. Target node itself
        base_target_data = baseline_metrics.node_metrics[normalized_node]
        affected_nodes.append(
            AffectedNodeRecord(
                scenario_id=scenario_id,
                package_name=normalized_node,
                pre_in_degree=base_target_data["in_degree"],
                post_in_degree=0,
                delta_in_degree=-base_target_data["in_degree"],
                pre_out_degree=base_target_data["out_degree"],
                post_out_degree=0,
                delta_out_degree=-base_target_data["out_degree"],
                pre_downstream_reach=base_target_data["downstream_reach"],
                post_downstream_reach=0,
                delta_downstream_reach=-base_target_data["downstream_reach"],
                pre_max_depth=base_target_data["max_depth"],
                post_max_depth=0,
                delta_max_depth=-base_target_data["max_depth"],
                change_type="TARGET_REMOVED"
            )
        )

        # 2. Surviving nodes
        for node, post_data in post_metrics.node_metrics.items():
            pre_data = baseline_metrics.node_metrics[node]
            d_in = post_data["in_degree"] - pre_data["in_degree"]
            d_out = post_data["out_degree"] - pre_data["out_degree"]
            d_reach = post_data["downstream_reach"] - pre_data["downstream_reach"]
            d_depth = post_data["max_depth"] - pre_data["max_depth"]

            if d_in != 0 or d_out != 0 or d_reach != 0 or d_depth != 0:
                change_types: List[str] = []
                if d_out < 0:
                    change_types.append("DIRECT_DEPENDENCY_LOST")
                if d_in < 0:
                    change_types.append("DIRECT_CLIENT_LOST")
                if d_reach < 0 and d_in == 0 and d_out == 0:
                    change_types.append("TRANSITIVE_REACH_REDUCED")
                elif d_reach < 0:
                    change_types.append("DOWNSTREAM_REACH_REDUCED")

                affected_nodes.append(
                    AffectedNodeRecord(
                        scenario_id=scenario_id,
                        package_name=node,
                        pre_in_degree=pre_data["in_degree"],
                        post_in_degree=post_data["in_degree"],
                        delta_in_degree=d_in,
                        pre_out_degree=pre_data["out_degree"],
                        post_out_degree=post_data["out_degree"],
                        delta_out_degree=d_out,
                        pre_downstream_reach=pre_data["downstream_reach"],
                        post_downstream_reach=post_data["downstream_reach"],
                        delta_downstream_reach=d_reach,
                        pre_max_depth=pre_data["max_depth"],
                        post_max_depth=post_data["max_depth"],
                        delta_max_depth=d_depth,
                        change_type=";".join(change_types) if change_types else "METRIC_CHANGED"
                    )
                )

        # Sort affected nodes deterministically: TARGET_REMOVED first, then by package_name
        affected_nodes.sort(key=lambda r: (0 if r.change_type == "TARGET_REMOVED" else 1, r.package_name))

        elapsed_ms = round((time.perf_counter() - start_time) * 1000, 2)
        return SimulationScenarioResult(
            definition=definition,
            baseline_metrics=baseline_metrics,
            post_metrics=post_metrics,
            deltas=deltas,
            affected_nodes=affected_nodes,
            execution_status="SUCCESS",
            execution_time_ms=elapsed_ms
        )

    def simulate_edge_removal(
        self,
        base_graph: nx.DiGraph | nx.MultiDiGraph,
        source_package: str,
        target_package: str,
        scenario_id: str,
        graph_view: str = "runtime_induced",
        description: str = "",
        remove_all_parallel: bool = True,
        metadata: Optional[Dict[str, Any]] = None
    ) -> SimulationScenarioResult:
        """
        Simulates the hypothetical decoupling of a directed dependency constraint source -> target.
        
        Strict Semantics:
        - Operates on a deep copy of base_graph.
        - Preserves all nodes: delta_nodes is strictly 0.
        - Raises NodeNotFoundError if source or target do not exist.
        - Raises EdgeNotFoundError if directed edge source -> target does not exist.
        """
        start_time = time.perf_counter()
        raw_src = source_package.strip()
        raw_tgt = target_package.strip()

        if base_graph.has_node(raw_src):
            src = raw_src
        elif base_graph.has_node(raw_src.lower()):
            src = raw_src.lower()
        else:
            raise NodeNotFoundError(f"Source node '{raw_src}' does not exist in graph view '{graph_view}'.")

        if base_graph.has_node(raw_tgt):
            tgt = raw_tgt
        elif base_graph.has_node(raw_tgt.lower()):
            tgt = raw_tgt.lower()
        else:
            raise NodeNotFoundError(f"Target node '{raw_tgt}' does not exist in graph view '{graph_view}'.")

        if not base_graph.has_edge(src, tgt):
            raise EdgeNotFoundError(
                f"Directed edge '{src}' -> '{tgt}' does not exist in graph view '{graph_view}'."
            )

        definition = ScenarioDefinition(
            scenario_id=scenario_id,
            scenario_type=ScenarioType.EDGE_REMOVAL,
            graph_view=graph_view,
            source_package=src,
            target_package=tgt,
            description=description or f"Hypothetical edge decoupling '{src}' -> '{tgt}'",
            metadata=metadata or {}
        )

        # Baseline metrics computed on input graph
        baseline_metrics = self.calculate_graph_metrics(base_graph, graph_view=graph_view)

        # Execute intervention on an isolated copy
        sim_graph = base_graph.copy()
        if isinstance(sim_graph, nx.MultiDiGraph) and remove_all_parallel:
            # Remove all parallel edges between src and tgt
            while sim_graph.has_edge(src, tgt):
                sim_graph.remove_edge(src, tgt)
        else:
            sim_graph.remove_edge(src, tgt)

        # Compute post-intervention metrics
        post_metrics = self.calculate_graph_metrics(sim_graph, graph_view=graph_view)

        # Compute deltas
        deltas = ScenarioDelta(
            delta_nodes=post_metrics.node_count - baseline_metrics.node_count,
            delta_edges=post_metrics.edge_count - baseline_metrics.edge_count,
            delta_isolates=post_metrics.isolated_node_count - baseline_metrics.isolated_node_count,
            delta_wcc_count=post_metrics.wcc_count - baseline_metrics.wcc_count,
            delta_largest_wcc_size=post_metrics.largest_wcc_size - baseline_metrics.largest_wcc_size,
            delta_largest_wcc_fraction=round(
                post_metrics.largest_wcc_fraction - baseline_metrics.largest_wcc_fraction, 6
            )
        )

        # Identify affected nodes
        affected_nodes: List[AffectedNodeRecord] = []
        for node, post_data in post_metrics.node_metrics.items():
            pre_data = baseline_metrics.node_metrics[node]
            d_in = post_data["in_degree"] - pre_data["in_degree"]
            d_out = post_data["out_degree"] - pre_data["out_degree"]
            d_reach = post_data["downstream_reach"] - pre_data["downstream_reach"]
            d_depth = post_data["max_depth"] - pre_data["max_depth"]

            if d_in != 0 or d_out != 0 or d_reach != 0 or d_depth != 0:
                change_types: List[str] = []
                if node == src and d_out < 0:
                    change_types.append("DEPENDENCY_DECOUPLED_SOURCE")
                elif d_out < 0:
                    change_types.append("DIRECT_DEPENDENCY_LOST")

                if node == tgt and d_in < 0:
                    change_types.append("DEPENDENCY_DECOUPLED_TARGET")
                elif d_in < 0:
                    change_types.append("DIRECT_CLIENT_LOST")

                if d_reach < 0 and d_in == 0 and d_out == 0:
                    change_types.append("TRANSITIVE_REACH_REDUCED")
                elif d_reach < 0:
                    change_types.append("DOWNSTREAM_REACH_REDUCED")

                affected_nodes.append(
                    AffectedNodeRecord(
                        scenario_id=scenario_id,
                        package_name=node,
                        pre_in_degree=pre_data["in_degree"],
                        post_in_degree=post_data["in_degree"],
                        delta_in_degree=d_in,
                        pre_out_degree=pre_data["out_degree"],
                        post_out_degree=post_data["out_degree"],
                        delta_out_degree=d_out,
                        pre_downstream_reach=pre_data["downstream_reach"],
                        post_downstream_reach=post_data["downstream_reach"],
                        delta_downstream_reach=d_reach,
                        pre_max_depth=pre_data["max_depth"],
                        post_max_depth=post_data["max_depth"],
                        delta_max_depth=d_depth,
                        change_type=";".join(change_types) if change_types else "METRIC_CHANGED"
                    )
                )

        affected_nodes.sort(key=lambda r: (
            0 if r.package_name == src else (1 if r.package_name == tgt else 2),
            r.package_name
        ))

        elapsed_ms = round((time.perf_counter() - start_time) * 1000, 2)
        return SimulationScenarioResult(
            definition=definition,
            baseline_metrics=baseline_metrics,
            post_metrics=post_metrics,
            deltas=deltas,
            affected_nodes=affected_nodes,
            execution_status="SUCCESS",
            execution_time_ms=elapsed_ms
        )

    def run_scenario(
        self,
        scenario: ScenarioDefinition,
        custom_graph: Optional[nx.DiGraph | nx.MultiDiGraph] = None
    ) -> SimulationScenarioResult:
        """Dispatches and executes a single scenario deterministically."""
        scenario.validate()

        # Select graph
        if custom_graph is not None:
            target_graph = custom_graph
        elif scenario.graph_view == "all_declarations_induced":
            target_graph = self.load_all_declarations_graph()
        else:
            target_graph = self.load_runtime_graph()

        if scenario.scenario_type == ScenarioType.NODE_REMOVAL:
            assert scenario.target_node is not None
            return self.simulate_node_removal(
                base_graph=target_graph,
                target_node=scenario.target_node,
                scenario_id=scenario.scenario_id,
                graph_view=scenario.graph_view,
                description=scenario.description,
                metadata=scenario.metadata
            )
        elif scenario.scenario_type == ScenarioType.EDGE_REMOVAL:
            assert scenario.source_package is not None
            assert scenario.target_package is not None
            return self.simulate_edge_removal(
                base_graph=target_graph,
                source_package=scenario.source_package,
                target_package=scenario.target_package,
                scenario_id=scenario.scenario_id,
                graph_view=scenario.graph_view,
                description=scenario.description,
                metadata=scenario.metadata
            )
        else:
            raise InvalidScenarioError(f"Unsupported scenario type: {scenario.scenario_type}")

    def run_scenarios(
        self,
        scenarios: Sequence[ScenarioDefinition],
        custom_graph: Optional[nx.DiGraph | nx.MultiDiGraph] = None
    ) -> List[SimulationScenarioResult]:
        """Runs a sequence of scenarios, logging progress and collecting results."""
        results: List[SimulationScenarioResult] = []
        logger.info(f"Executing batch of {len(scenarios)} simulation scenarios...")

        for idx, sc in enumerate(scenarios, 1):
            logger.info(f"[{idx}/{len(scenarios)}] Simulating '{sc.scenario_id}' ({sc.scenario_type})...")
            try:
                res = self.run_scenario(sc, custom_graph=custom_graph)
                results.append(res)
            except Exception as e:
                logger.error(f"Scenario '{sc.scenario_id}' failed: {e}")
                # Create a placeholder failed result
                dummy_metrics = GraphStateMetrics(sc.graph_view, 0, 0, 0, 0, 0, 0.0, {})
                dummy_delta = ScenarioDelta(0, 0, 0, 0, 0, 0.0)
                results.append(
                    SimulationScenarioResult(
                        definition=sc,
                        baseline_metrics=dummy_metrics,
                        post_metrics=dummy_metrics,
                        deltas=dummy_delta,
                        affected_nodes=[],
                        execution_status="FAILED",
                        error_message=str(e),
                        execution_time_ms=0.0
                    )
                )

        logger.info(f"Completed {len(results)} simulation scenarios.")
        return results

    # -------------------------------------------------------------------------
    # Curated Production Scenarios
    # -------------------------------------------------------------------------

    @staticmethod
    def get_default_production_scenarios() -> List[ScenarioDefinition]:
        """
        Returns the standard suite of curated production scenarios across the
        1,000-package primary runtime graph and secondary all-declarations graph.
        """
        return [
            # 1. Vulnerable Package Decoupling (Runtime Graph)
            ScenarioDefinition(
                scenario_id="SCEN_NODE_HOEK",
                scenario_type=ScenarioType.NODE_REMOVAL,
                graph_view="runtime_induced",
                target_node="hoek",
                description="Simulate complete removal of HIGH severity package 'hoek' (in-degree 8, reach 9)",
                metadata={"flaw_severity": "HIGH", "reach": 9}
            ),
            ScenarioDefinition(
                scenario_id="SCEN_NODE_AMMO",
                scenario_type=ScenarioType.NODE_REMOVAL,
                graph_view="runtime_induced",
                target_node="ammo",
                description="Simulate complete removal of HIGH severity package 'ammo' (in-degree 1, reach 1)",
                metadata={"flaw_severity": "HIGH", "reach": 1}
            ),
            ScenarioDefinition(
                scenario_id="SCEN_NODE_REQUEST",
                scenario_type=ScenarioType.NODE_REMOVAL,
                graph_view="runtime_induced",
                target_node="request",
                description="Simulate complete removal of MODERATE severity package 'request' (in-degree 2, reach 2, out-degree 14)",
                metadata={"flaw_severity": "MODERATE", "reach": 2}
            ),
            ScenarioDefinition(
                scenario_id="SCEN_NODE_HAPI",
                scenario_type=ScenarioType.NODE_REMOVAL,
                graph_view="runtime_induced",
                target_node="hapi",
                description="Simulate complete removal of leaf vulnerable package 'hapi' (in-degree 0, out-degree 7)",
                metadata={"flaw_severity": "HIGH", "reach": 0}
            ),
            ScenarioDefinition(
                scenario_id="SCEN_NODE_NODE_FORGE",
                scenario_type=ScenarioType.NODE_REMOVAL,
                graph_view="runtime_induced",
                target_node="node-forge",
                description="Simulate complete removal of runtime isolate vulnerable package 'node-forge' (in-degree 0, out-degree 0)",
                metadata={"flaw_severity": "HIGH", "reach": 0}
            ),
            ScenarioDefinition(
                scenario_id="SCEN_NODE_URLLIB",
                scenario_type=ScenarioType.NODE_REMOVAL,
                graph_view="runtime_induced",
                target_node="urllib",
                description="Simulate complete removal of leaf vulnerable package 'urllib' (in-degree 0, out-degree 5)",
                metadata={"flaw_severity": "HIGH", "reach": 0}
            ),

            # 2. Targeted Edge Decoupling (Runtime Graph)
            ScenarioDefinition(
                scenario_id="SCEN_EDGE_HAPI_HOEK",
                scenario_type=ScenarioType.EDGE_REMOVAL,
                graph_view="runtime_induced",
                source_package="hapi",
                target_package="hoek",
                description="Simulate targeted decoupling of direct runtime dependency 'hapi' -> 'hoek'",
                metadata={"source": "hapi", "target": "hoek"}
            ),
            ScenarioDefinition(
                scenario_id="SCEN_EDGE_HAPI_AMMO",
                scenario_type=ScenarioType.EDGE_REMOVAL,
                graph_view="runtime_induced",
                source_package="hapi",
                target_package="ammo",
                description="Simulate targeted decoupling of direct runtime dependency 'hapi' -> 'ammo'",
                metadata={"source": "hapi", "target": "ammo"}
            ),
            ScenarioDefinition(
                scenario_id="SCEN_EDGE_AMMO_HOEK",
                scenario_type=ScenarioType.EDGE_REMOVAL,
                graph_view="runtime_induced",
                source_package="ammo",
                target_package="hoek",
                description="Simulate targeted decoupling of transitive conduit dependency 'ammo' -> 'hoek'",
                metadata={"source": "ammo", "target": "hoek"}
            ),
            ScenarioDefinition(
                scenario_id="SCEN_EDGE_COVERALLS_REQUEST",
                scenario_type=ScenarioType.EDGE_REMOVAL,
                graph_view="runtime_induced",
                source_package="coveralls",
                target_package="request",
                description="Simulate targeted decoupling of client dependency 'coveralls' -> 'request'",
                metadata={"source": "coveralls", "target": "request"}
            ),

            # 3. Foundational Hub Removal (Structural Fragility Baseline)
            ScenarioDefinition(
                scenario_id="SCEN_NODE_SEMVER",
                scenario_type=ScenarioType.NODE_REMOVAL,
                graph_view="runtime_induced",
                target_node="semver",
                description="Simulate removal of top-in-degree foundational hub 'semver' (in-degree 49)",
                metadata={"in_degree": 49}
            ),
            ScenarioDefinition(
                scenario_id="SCEN_NODE_DEBUG",
                scenario_type=ScenarioType.NODE_REMOVAL,
                graph_view="runtime_induced",
                target_node="debug",
                description="Simulate removal of foundational logging hub 'debug' (in-degree 42)",
                metadata={"in_degree": 42}
            ),
            ScenarioDefinition(
                scenario_id="SCEN_NODE_CHALK",
                scenario_type=ScenarioType.NODE_REMOVAL,
                graph_view="runtime_induced",
                target_node="chalk",
                description="Simulate removal of terminal styling hub 'chalk' (in-degree 41)",
                metadata={"in_degree": 41}
            ),

            # 4. Secondary Sensitivity Scenarios (All-Declarations Graph)
            ScenarioDefinition(
                scenario_id="SCEN_ALL_NODE_HOEK",
                scenario_type=ScenarioType.NODE_REMOVAL,
                graph_view="all_declarations_induced",
                target_node="hoek",
                description="Simulate removal of 'hoek' on the 9,900-edge all-declarations graph",
                metadata={"graph": "all_declarations"}
            ),
            ScenarioDefinition(
                scenario_id="SCEN_ALL_NODE_FORGE",
                scenario_type=ScenarioType.NODE_REMOVAL,
                graph_view="all_declarations_induced",
                target_node="node-forge",
                description="Simulate removal of 'node-forge' on the all-declarations graph (trapped in 785-node SCC)",
                metadata={"graph": "all_declarations"}
            )
        ]

    # -------------------------------------------------------------------------
    # Artifact Serialization
    # -------------------------------------------------------------------------

    def export_results(
        self,
        results: Sequence[SimulationScenarioResult]
    ) -> Dict[str, str]:
        """
        Exports simulation results to dedicated CSV and JSON files under
        dataset_bundle/processed/simulation/ and dataset_bundle/validation/.
        All CSVs are written using UTF-8 with BOM (utf-8-sig).
        """
        exported: Dict[str, str] = {}

        # 1. simulation_scenarios.csv
        scenarios_csv = self.simulation_dir / "simulation_scenarios.csv"
        scenarios_fields = [
            "scenario_id", "scenario_type", "graph_view", "target_node",
            "source_package", "target_package", "description",
            "execution_status", "error_message", "execution_time_ms"
        ]
        with open(scenarios_csv, "w", encoding="utf-8-sig", newline="") as f:
            writer = csv.DictWriter(f, fieldnames=scenarios_fields)
            writer.writeheader()
            for r in results:
                writer.writerow({
                    "scenario_id": r.definition.scenario_id,
                    "scenario_type": r.definition.scenario_type.value,
                    "graph_view": r.definition.graph_view,
                    "target_node": r.definition.target_node or "",
                    "source_package": r.definition.source_package or "",
                    "target_package": r.definition.target_package or "",
                    "description": r.definition.description,
                    "execution_status": r.execution_status,
                    "error_message": r.error_message,
                    "execution_time_ms": r.execution_time_ms
                })
        exported["simulation_scenarios_csv"] = str(scenarios_csv)

        # 2. simulation_results.csv
        results_csv = self.simulation_dir / "simulation_results.csv"
        results_fields = [
            "scenario_id", "graph_view", "scenario_type",
            "baseline_nodes", "baseline_edges", "baseline_isolates", "baseline_wcc_count",
            "baseline_largest_wcc_size", "baseline_largest_wcc_fraction",
            "post_nodes", "post_edges", "post_isolates", "post_wcc_count",
            "post_largest_wcc_size", "post_largest_wcc_fraction",
            "delta_nodes", "delta_edges", "delta_isolates", "delta_wcc_count",
            "delta_largest_wcc_size", "delta_largest_wcc_fraction",
            "affected_nodes_count", "execution_status"
        ]
        with open(results_csv, "w", encoding="utf-8-sig", newline="") as f:
            writer = csv.DictWriter(f, fieldnames=results_fields)
            writer.writeheader()
            for r in results:
                writer.writerow({
                    "scenario_id": r.definition.scenario_id,
                    "graph_view": r.definition.graph_view,
                    "scenario_type": r.definition.scenario_type.value,
                    "baseline_nodes": r.baseline_metrics.node_count,
                    "baseline_edges": r.baseline_metrics.edge_count,
                    "baseline_isolates": r.baseline_metrics.isolated_node_count,
                    "baseline_wcc_count": r.baseline_metrics.wcc_count,
                    "baseline_largest_wcc_size": r.baseline_metrics.largest_wcc_size,
                    "baseline_largest_wcc_fraction": r.baseline_metrics.largest_wcc_fraction,
                    "post_nodes": r.post_metrics.node_count,
                    "post_edges": r.post_metrics.edge_count,
                    "post_isolates": r.post_metrics.isolated_node_count,
                    "post_wcc_count": r.post_metrics.wcc_count,
                    "post_largest_wcc_size": r.post_metrics.largest_wcc_size,
                    "post_largest_wcc_fraction": r.post_metrics.largest_wcc_fraction,
                    "delta_nodes": r.deltas.delta_nodes,
                    "delta_edges": r.deltas.delta_edges,
                    "delta_isolates": r.deltas.delta_isolates,
                    "delta_wcc_count": r.deltas.delta_wcc_count,
                    "delta_largest_wcc_size": r.deltas.delta_largest_wcc_size,
                    "delta_largest_wcc_fraction": r.deltas.delta_largest_wcc_fraction,
                    "affected_nodes_count": len(r.affected_nodes),
                    "execution_status": r.execution_status
                })
        exported["simulation_results_csv"] = str(results_csv)

        # 3. simulation_affected_nodes.csv
        affected_csv = self.simulation_dir / "simulation_affected_nodes.csv"
        affected_fields = [
            "scenario_id", "package_name",
            "pre_in_degree", "post_in_degree", "delta_in_degree",
            "pre_out_degree", "post_out_degree", "delta_out_degree",
            "pre_downstream_reach", "post_downstream_reach", "delta_downstream_reach",
            "pre_max_depth", "post_max_depth", "delta_max_depth",
            "change_type"
        ]
        with open(affected_csv, "w", encoding="utf-8-sig", newline="") as f:
            writer = csv.DictWriter(f, fieldnames=affected_fields)
            writer.writeheader()
            for r in results:
                for a in r.affected_nodes:
                    writer.writerow({
                        "scenario_id": a.scenario_id,
                        "package_name": a.package_name,
                        "pre_in_degree": a.pre_in_degree,
                        "post_in_degree": a.post_in_degree,
                        "delta_in_degree": a.delta_in_degree,
                        "pre_out_degree": a.pre_out_degree,
                        "post_out_degree": a.post_out_degree,
                        "delta_out_degree": a.delta_out_degree,
                        "pre_downstream_reach": a.pre_downstream_reach,
                        "post_downstream_reach": a.post_downstream_reach,
                        "delta_downstream_reach": a.delta_downstream_reach,
                        "pre_max_depth": a.pre_max_depth,
                        "post_max_depth": a.post_max_depth,
                        "delta_max_depth": a.delta_max_depth,
                        "change_type": a.change_type
                    })
        exported["simulation_affected_nodes_csv"] = str(affected_csv)

        # 4. validation/phase6_simulation_validation_report.csv
        validation_checks = self.validate_simulation_results(results)
        val_csv = self.validation_dir / "phase6_simulation_validation_report.csv"
        val_fields = ["check_id", "check_name", "target_scenario", "expected_condition", "observed_value", "status", "details"]
        with open(val_csv, "w", encoding="utf-8-sig", newline="") as f:
            writer = csv.DictWriter(f, fieldnames=val_fields)
            writer.writeheader()
            writer.writerows(validation_checks)
        exported["phase6_simulation_validation_report_csv"] = str(val_csv)

        # Also write copy to root validation/ only if mirroring is enabled
        if self.mirror_to_root_validation:
            root_val_csv = Path(r"E:\SentinelGraph\validation\phase6_simulation_validation_report.csv")
            if root_val_csv.parent.exists():
                with open(root_val_csv, "w", encoding="utf-8-sig", newline="") as f:
                    writer = csv.DictWriter(f, fieldnames=val_fields)
                    writer.writeheader()
                    writer.writerows(validation_checks)

        # 5. validation/phase6_simulation_summary.json
        summary_data = {
            "pipeline_stage": "Phase 6.0 Simulation Engine",
            "generated_at": datetime.now(timezone.utc).isoformat(),
            "scenarios_evaluated": len(results),
            "scenarios_succeeded": sum(1 for r in results if r.execution_status == "SUCCESS"),
            "scenarios_failed": sum(1 for r in results if r.execution_status != "SUCCESS"),
            "validation_checks_total": len(validation_checks),
            "validation_checks_passed": sum(1 for c in validation_checks if c["status"] == "PASS"),
            "validation_checks_failed": sum(1 for c in validation_checks if c["status"] != "PASS"),
            "artifacts_generated": {k: str(v) for k, v in exported.items()}
        }
        val_json = self.validation_dir / "phase6_simulation_summary.json"
        with open(val_json, "w", encoding="utf-8") as f:
            json.dump(summary_data, f, indent=2)
        exported["phase6_simulation_summary_json"] = str(val_json)

        if self.mirror_to_root_validation:
            root_val_json = Path(r"E:\SentinelGraph\validation\phase6_simulation_summary.json")
            if root_val_json.parent.exists():
                with open(root_val_json, "w", encoding="utf-8") as f:
                    json.dump(summary_data, f, indent=2)

        logger.info(f"Successfully exported all {len(exported)} simulation artifacts.")
        return exported

    # -------------------------------------------------------------------------
    # Validation Suite
    # -------------------------------------------------------------------------

    @staticmethod
    def validate_simulation_results(
        results: Sequence[SimulationScenarioResult]
    ) -> List[Dict[str, Any]]:
        """
        Executes rigorous deterministic verification checks across simulation results.
        """
        checks: List[Dict[str, Any]] = []

        # Check 1: All scenarios executed successfully
        total_scen = len(results)
        succeeded = sum(1 for r in results if r.execution_status == "SUCCESS")
        checks.append({
            "check_id": "SIM_VAL_01",
            "check_name": "Scenario Execution Status",
            "target_scenario": "ALL",
            "expected_condition": f"All {total_scen} scenarios return execution_status == SUCCESS",
            "observed_value": f"{succeeded}/{total_scen} SUCCESS",
            "status": "PASS" if succeeded == total_scen else "FAIL",
            "details": f"All {total_scen} simulation scenarios executed deterministically."
        })

        # Check 2: Node removal preserves delta_nodes == -1
        node_removals = [r for r in results if r.definition.scenario_type == ScenarioType.NODE_REMOVAL and r.execution_status == "SUCCESS"]
        node_deltas_correct = all(r.deltas.delta_nodes == -1 for r in node_removals)
        checks.append({
            "check_id": "SIM_VAL_02",
            "check_name": "Node Removal Vertex Conservation",
            "target_scenario": "NODE_REMOVAL",
            "expected_condition": "delta_nodes == -1 for all NODE_REMOVAL scenarios",
            "observed_value": f"Verified on {len(node_removals)} scenarios",
            "status": "PASS" if node_deltas_correct else "FAIL",
            "details": "Exactly one node removed per NODE_REMOVAL scenario."
        })

        # Check 3: Edge removal preserves delta_nodes == 0
        edge_removals = [r for r in results if r.definition.scenario_type == ScenarioType.EDGE_REMOVAL and r.execution_status == "SUCCESS"]
        edge_nodes_correct = all(r.deltas.delta_nodes == 0 for r in edge_removals)
        checks.append({
            "check_id": "SIM_VAL_03",
            "check_name": "Edge Removal Vertex Invariance",
            "target_scenario": "EDGE_REMOVAL",
            "expected_condition": "delta_nodes == 0 for all EDGE_REMOVAL scenarios",
            "observed_value": f"Verified on {len(edge_removals)} scenarios",
            "status": "PASS" if edge_nodes_correct else "FAIL",
            "details": "Node set remains strictly invariant during edge removal."
        })

        # Check 4: Edge removal decreases edge count
        edge_deltas_correct = all(r.deltas.delta_edges < 0 for r in edge_removals)
        checks.append({
            "check_id": "SIM_VAL_04",
            "check_name": "Edge Removal Arc Reduction",
            "target_scenario": "EDGE_REMOVAL",
            "expected_condition": "delta_edges < 0 for all EDGE_REMOVAL scenarios",
            "observed_value": f"Verified on {len(edge_removals)} scenarios",
            "status": "PASS" if edge_deltas_correct else "FAIL",
            "details": "Targeted dependency edges successfully severed."
        })

        # Check 5: Target node is marked as TARGET_REMOVED in affected nodes
        target_marked = all(
            any(a.package_name == r.definition.target_node and a.change_type == "TARGET_REMOVED" for a in r.affected_nodes)
            for r in node_removals
        )
        checks.append({
            "check_id": "SIM_VAL_05",
            "check_name": "Target Node Accounting in Affected Log",
            "target_scenario": "NODE_REMOVAL",
            "expected_condition": "Target node present with change_type == 'TARGET_REMOVED'",
            "observed_value": f"Verified on {len(node_removals)} scenarios",
            "status": "PASS" if target_marked else "FAIL",
            "details": "Removed node correctly logged in affected nodes output."
        })

        # Check 6: Non-negative downstream reachability values post-scenario
        non_negative_reach = all(
            all(d["downstream_reach"] >= 0 for d in r.post_metrics.node_metrics.values())
            for r in results if r.execution_status == "SUCCESS"
        )
        checks.append({
            "check_id": "SIM_VAL_06",
            "check_name": "Reachability Metric Boundary",
            "target_scenario": "ALL",
            "expected_condition": "All post-scenario downstream_reach >= 0",
            "observed_value": "All post downstream_reach non-negative",
            "status": "PASS" if non_negative_reach else "FAIL",
            "details": "Reachability values satisfy non-negativity boundary."
        })

        # Check 7: Hoek node removal reduces downstream reach of its clients
        hoek_res = next((r for r in results if r.definition.scenario_id == "SCEN_NODE_HOEK"), None)
        if hoek_res and hoek_res.execution_status == "SUCCESS":
            # 8 direct dependents should have out-degree reduced by 1
            clients_reduced = [a for a in hoek_res.affected_nodes if a.delta_out_degree < 0 and a.package_name != "hoek"]
            checks.append({
                "check_id": "SIM_VAL_07",
                "check_name": "Hoek Direct Dependents Decoupling",
                "target_scenario": "SCEN_NODE_HOEK",
                "expected_condition": "Exactly 8 surviving dependents lose 1 out-degree",
                "observed_value": f"{len(clients_reduced)} clients lost out-degree",
                "status": "PASS" if len(clients_reduced) == 8 else "FAIL",
                "details": f"Clients: {[c.package_name for c in clients_reduced]}"
            })

        return checks

    # -------------------------------------------------------------------------
    # Full Pipeline Execution
    # -------------------------------------------------------------------------

    def run_production_pipeline(self) -> Dict[str, Any]:
        """
        Executes the complete Phase 6.0 production simulation pipeline:
        1. Loads baseline graphs.
        2. Executes default production scenario suite.
        3. Exports output CSVs and validation reports.
        """
        logger.info("Starting SentinelGraph Phase 6.0 Production Simulation Pipeline...")
        scenarios = self.get_default_production_scenarios()
        results = self.run_scenarios(scenarios)
        exported = self.export_results(results)
        logger.info("SentinelGraph Phase 6.0 Production Simulation Pipeline completed successfully.")
        return {
            "scenarios_count": len(results),
            "exported_artifacts": exported
        }


# =============================================================================
# Direct Script Execution Entry Point
# =============================================================================

if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="[%(asctime)s] [%(levelname)s] [%(name)s]: %(message)s")
    engine = DependencySimulationEngine()
    summary = engine.run_production_pipeline()
    print("\n=== Phase 6.0 Simulation Pipeline Execution Complete ===")
    for k, v in summary["exported_artifacts"].items():
        print(f"  {k}: {v}")
