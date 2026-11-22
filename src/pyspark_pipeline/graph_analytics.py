"""SentinelGraph PySpark Graph Analytics Engine.

Implements the three foundational graph analytics methods for software supply chain
risk detection in PySpark:
  - Model 1: In-Degree Centrality Ranking (Direct 1-Hop Citation Exposure)
  - Model 2: Power-Iteration PageRank Centrality (Recursive Topological Prestige)
  - Model 3: Downstream BFS Reachability Ranking (Transitive Cascade Blast Radius)

Edge Direction and Semantics:
  Directed edge A -> B signifies that source package A declares a dependency on package B.
  - Callers / Clients: Nodes with outgoing edges.
  - Libraries / Callee: Nodes with incoming edges.
  - In-Degree of B: Number of packages declaring a dependency on B.
  - Risk Propagation: Flows in the reversed direction (B -> A). If library B contains a flaw,
    all upstream packages that depend on B are exposed to potential cascade failures.
"""

from __future__ import annotations

import logging
import time
from dataclasses import dataclass, field
from typing import Any, Dict, List, Optional, Set, Tuple

from pyspark.sql import DataFrame, SparkSession
from pyspark.sql import functions as F
from pyspark.sql.types import (
    DoubleType,
    IntegerType,
    StringType,
    StructField,
    StructType,
)
from pyspark.sql.window import Window

logger = logging.getLogger("sentinelgraph.pyspark.graph_analytics")

# Schema definitions for graph metric outputs
IN_DEGREE_SCHEMA = StructType([
    StructField("package_name", StringType(), False),
    StructField("in_degree", IntegerType(), False),
    StructField("rank_in_degree", IntegerType(), False),
])

PAGERANK_SCHEMA = StructType([
    StructField("package_name", StringType(), False),
    StructField("pagerank", DoubleType(), False),
    StructField("rank_pagerank", IntegerType(), False),
])

REACHABILITY_SCHEMA = StructType([
    StructField("package_name", StringType(), False),
    StructField("downstream_reach", IntegerType(), False),
    StructField("rank_downstream_reach", IntegerType(), False),
])


@dataclass
class GraphAnalyticsResult:
    """Container holding DataFrames and execution metadata for all three graph methods."""
    in_degree_df: DataFrame
    pagerank_df: DataFrame
    reachability_df: DataFrame
    combined_df: DataFrame
    metadata: Dict[str, Any] = field(default_factory=dict)


def _extract_canonical_nodes_and_edges(
    packages_df: DataFrame,
    dependencies_df: DataFrame,
    runtime_only: bool = True,
    allow_self_loops: bool = False,
) -> Tuple[DataFrame, DataFrame]:
    """Extract and validate the induced node set and directed edge list.

    Args:
        packages_df: DataFrame containing canonical packages (`package_name`).
        dependencies_df: DataFrame containing dependency declarations
            (`source_package`, `dependency_name`, `dependency_type`).
        runtime_only: If True, filters strictly to `dependency_type == 'dependencies'`.
        allow_self_loops: If False, filters out self-referential edges (`source == target`).

    Returns:
        Tuple of (canonical_nodes_df, induced_edges_df).
    """
    nodes_df = packages_df.select("package_name").distinct()

    edges = dependencies_df
    if runtime_only and "dependency_type" in dependencies_df.columns:
        edges = edges.filter(F.col("dependency_type") == "dependencies")

    # Induce on canonical node set (both source and target must be in canonical nodes)
    edges = edges.join(
        nodes_df.withColumnRenamed("package_name", "src_check"),
        edges.source_package == F.col("src_check"),
    ).join(
        nodes_df.withColumnRenamed("package_name", "tgt_check"),
        edges.dependency_name == F.col("tgt_check"),
    )

    if not allow_self_loops:
        edges = edges.filter(F.col("source_package") != F.col("dependency_name"))

    induced_edges_df = edges.select("source_package", "dependency_name").distinct()
    return nodes_df, induced_edges_df


# =============================================================================
# Model 1: In-Degree Centrality Ranking
# =============================================================================

def compute_in_degree(
    packages_df: DataFrame,
    dependencies_df: DataFrame,
    runtime_only: bool = True,
    allow_self_loops: bool = False,
) -> DataFrame:
    """Compute in-degree centrality and deterministic rankings for all packages.

    Edge Semantics:
        Directed edge A -> B signifies that package A declares a dependency on package B.
        In-degree of B = count of distinct packages A that depend on B.
        High in-degree reflects direct 1-hop ecosystem citation exposure.

    Note on Academic Categorization:
        In-Degree is a descriptive graph topological centrality metric. It is NOT
        a trained machine learning model or predictive classifier.

    Args:
        packages_df: Canonical package nodes.
        dependencies_df: Raw or processed dependency declarations.
        runtime_only: If True, uses runtime `dependencies` only (default: True).
        allow_self_loops: If True, retains self-loops (default: False).

    Returns:
        PySpark DataFrame with columns:
        `package_name` (string), `in_degree` (int), `rank_in_degree` (int).
    """
    nodes_df, edges_df = _extract_canonical_nodes_and_edges(
        packages_df, dependencies_df, runtime_only=runtime_only, allow_self_loops=allow_self_loops
    )

    # Aggregate incoming edges per target package
    incoming_counts = edges_df.groupBy("dependency_name").agg(
        F.count("*").alias("in_degree")
    )

    # Left-join with all canonical nodes to ensure zero-degree nodes receive 0
    in_degree_df = nodes_df.join(
        incoming_counts,
        nodes_df.package_name == incoming_counts.dependency_name,
        "left",
    ).select(
        nodes_df.package_name,
        F.coalesce(F.col("in_degree"), F.lit(0)).cast(IntegerType()).alias("in_degree"),
    )

    # Assign deterministic ranking with tie-breaking on package_name ASC
    window_spec = Window.orderBy(F.col("in_degree").desc(), F.col("package_name").asc())
    ranked_df = in_degree_df.withColumn(
        "rank_in_degree", F.row_number().over(window_spec).cast(IntegerType())
    )

    return ranked_df


# =============================================================================
# Model 2: Power-Iteration PageRank Centrality
# =============================================================================

def compute_pagerank(
    packages_df: DataFrame,
    dependencies_df: DataFrame,
    alpha: float = 0.85,
    tol: float = 1.0e-6,
    max_iter: int = 100,
    runtime_only: bool = True,
    allow_self_loops: bool = False,
) -> Tuple[DataFrame, Dict[str, Any]]:
    """Compute PageRank centrality using deterministic power-iteration with dangling redistribution.

    Transition Operator & Formulation:
        Let G = (V, E) be a directed dependency graph with N = |V| nodes.
        Edge A -> B means A declares a dependency on B (A transfers citation prestige to B).
        
        For each iteration t:
            dangle_sum = sum_{d in Dangling} PR_t(d)
            base = (1 - alpha) / N + alpha * dangle_sum / N
            PR_{t+1}(v) = base + alpha * sum_{u in Incoming(v)} (PR_t(u) / OutDegree(u))
        
        Properties:
        - Uniform dangling node mass redistribution ensures total mass sum(PR) == 1.0.
        - Convergence criteria: L1-norm residual sum_{v} |PR_{t+1}(v) - PR_t(v)| < N * tol.
        - Empty graph handling: Returns empty DataFrame with 0 iterations if N == 0.

    Args:
        packages_df: Canonical package nodes.
        dependencies_df: Dependency declarations.
        alpha: Damping factor (default: 0.85).
        tol: Convergence tolerance per node (default: 1e-6).
        max_iter: Maximum power iterations (default: 100).
        runtime_only: If True, uses runtime dependencies only.
        allow_self_loops: If True, retains self-loops.

    Returns:
        Tuple of (pagerank_df, metadata_dict).
        pagerank_df contains: `package_name`, `pagerank`, `rank_pagerank`.
    """
    nodes_df, edges_df = _extract_canonical_nodes_and_edges(
        packages_df, dependencies_df, runtime_only=runtime_only, allow_self_loops=allow_self_loops
    )

    spark = nodes_df.sparkSession
    pkgs_list = [r.package_name for r in nodes_df.collect()]
    pkgs_set = set(pkgs_list)
    N = len(pkgs_list)

    if N == 0:
        empty_df = spark.createDataFrame([], PAGERANK_SCHEMA)
        return empty_df, {
            "converged": True,
            "iterations_completed": 0,
            "final_l1_error": 0.0,
            "node_count": 0,
            "edge_count": 0,
            "dangling_node_count": 0,
            "alpha": alpha,
            "tol": tol,
            "execution_time_seconds": 0.0,
        }

    t0 = time.time()

    # Extract directed edge pairs as RDD: (source_package, dependency_name)
    edges_rdd = (
        edges_df.select("source_package", "dependency_name")
        .rdd.map(lambda r: (r[0], r[1]))
        .cache()
    )
    edge_count = edges_rdd.count()

    # Build forward adjacency: source -> [targets]
    links_rdd = edges_rdd.groupByKey().mapValues(list).cache()
    dangling_nodes = pkgs_set - set(links_rdd.map(lambda x: x[0]).collect())
    dangling_count = len(dangling_nodes)

    # Initialize uniform PageRank vector: 1.0 / N
    ranks = {p: 1.0 / N for p in pkgs_list}
    converged = False
    final_err = 0.0
    iteration = 0

    for it in range(1, max_iter + 1):
        iteration = it
        dangle_sum = sum(ranks[p] for p in dangling_nodes)
        base = (1.0 - alpha) / N + alpha * dangle_sum / N

        b_ranks = spark.sparkContext.broadcast(ranks)

        # Distribute mass across outgoing edges: (target, contribution)
        contribs = links_rdd.flatMap(
            lambda x: [(tgt, b_ranks.value[x[0]] / len(x[1])) for tgt in x[1]]
        )
        incoming = contribs.reduceByKey(lambda a, b: a + b).collectAsMap()

        new_ranks = {}
        err = 0.0
        for p in pkgs_list:
            new_val = base + alpha * incoming.get(p, 0.0)
            err += abs(new_val - ranks[p])
            new_ranks[p] = new_val

        ranks = new_ranks
        final_err = err
        b_ranks.unpersist()

        if err < N * tol:
            converged = True
            break

    elapsed = time.time() - t0

    # Build output DataFrame
    rows = [(p, float(ranks[p])) for p in pkgs_list]
    raw_df = spark.createDataFrame(rows, ["package_name", "pagerank"])

    window_spec = Window.orderBy(F.col("pagerank").desc(), F.col("package_name").asc())
    ranked_df = raw_df.withColumn(
        "rank_pagerank", F.row_number().over(window_spec).cast(IntegerType())
    )

    metadata = {
        "converged": converged,
        "iterations_completed": iteration,
        "final_l1_error": float(final_err),
        "node_count": N,
        "edge_count": edge_count,
        "dangling_node_count": dangling_count,
        "alpha": alpha,
        "tol": tol,
        "execution_time_seconds": round(elapsed, 4),
    }

    return ranked_df, metadata


# =============================================================================
# Model 3: Downstream BFS Reachability Ranking
# =============================================================================

def compute_downstream_reachability(
    packages_df: DataFrame,
    dependencies_df: DataFrame,
    max_depth: int = 20,
    runtime_only: bool = True,
    allow_self_loops: bool = False,
) -> Tuple[DataFrame, Dict[str, Any]]:
    """Compute downstream reachable node counts (transitive blast radius) using cycle-safe reversed BFS.

    Risk Propagation Direction:
        If package A declares a dependency on library B (A -> B), then if B contains a flaw,
        package A is exposed.
        Downstream reachability of B is the number of distinct upstream packages A that can
        reach B via directed dependency paths (i.e., reachable from B in the reversed graph).

    Traverses reversed graph:
        - Cycle-safe: visited set prevents infinite loops on circular dependencies.
        - Self-excluded: origin package B is strictly excluded from its reach count.
        - Isolates: packages with no dependents receive downstream_reach = 0.
        - Safeguard: bounded by max_depth to prevent unconstrained traversal.

    Args:
        packages_df: Canonical package nodes.
        dependencies_df: Dependency declarations.
        max_depth: Maximum BFS exploration depth (default: 20).
        runtime_only: If True, uses runtime dependencies only.
        allow_self_loops: If True, retains self-loops.

    Returns:
        Tuple of (reachability_df, metadata_dict).
        reachability_df contains: `package_name`, `downstream_reach`, `rank_downstream_reach`.
    """
    nodes_df, edges_df = _extract_canonical_nodes_and_edges(
        packages_df, dependencies_df, runtime_only=runtime_only, allow_self_loops=allow_self_loops
    )

    spark = nodes_df.sparkSession
    pkgs_list = [r.package_name for r in nodes_df.collect()]
    pkgs_set = set(pkgs_list)
    N = len(pkgs_list)

    if N == 0:
        empty_df = spark.createDataFrame([], REACHABILITY_SCHEMA)
        return empty_df, {
            "node_count": 0,
            "edge_count": 0,
            "max_reach": 0,
            "mean_reach": 0.0,
            "max_depth_explored": 0,
            "execution_time_seconds": 0.0,
        }

    t0 = time.time()

    # Reversed edge mapping: target -> [callers that depend on target]
    edges_rdd = (
        edges_df.select("source_package", "dependency_name")
        .rdd.map(lambda r: (r[0], r[1]))
        .cache()
    )
    edge_count = edges_rdd.count()

    # In reversed graph: dependency_name -> [source_packages that depend on it]
    rev_links = edges_rdd.map(lambda r: (r[1], r[0])).groupByKey().mapValues(list).cache()
    rev_adj = rev_links.collectAsMap()

    # Compute cycle-safe BFS reachability for each package
    reach_counts: Dict[str, int] = {}
    max_depth_observed = 0

    for p in pkgs_list:
        visited: Set[str] = set()
        queue: List[Tuple[str, int]] = [(p, 0)]

        while queue:
            curr, depth = queue.pop(0)
            if depth > max_depth_observed:
                max_depth_observed = depth

            if depth < max_depth:
                for nbr in rev_adj.get(curr, []):
                    if nbr not in visited and nbr != p:
                        visited.add(nbr)
                        queue.append((nbr, depth + 1))

        reach_counts[p] = len(visited)

    elapsed = time.time() - t0

    # Build output DataFrame
    rows = [(p, int(reach_counts[p])) for p in pkgs_list]
    raw_df = spark.createDataFrame(rows, ["package_name", "downstream_reach"])

    window_spec = Window.orderBy(
        F.col("downstream_reach").desc(), F.col("package_name").asc()
    )
    ranked_df = raw_df.withColumn(
        "rank_downstream_reach", F.row_number().over(window_spec).cast(IntegerType())
    )

    all_reaches = list(reach_counts.values())
    metadata = {
        "node_count": N,
        "edge_count": edge_count,
        "max_reach": max(all_reaches) if all_reaches else 0,
        "mean_reach": round(sum(all_reaches) / N, 2) if N > 0 else 0.0,
        "max_depth_explored": max_depth_observed,
        "execution_time_seconds": round(elapsed, 4),
    }

    return ranked_df, metadata


# =============================================================================
# Composite Execution API
# =============================================================================

def run_all_graph_analytics(
    packages_df: DataFrame,
    dependencies_df: DataFrame,
    alpha: float = 0.85,
    tol: float = 1.0e-6,
    max_iter: int = 100,
    max_depth: int = 20,
    runtime_only: bool = True,
) -> GraphAnalyticsResult:
    """Execute all three graph analytics methods in a single unified pipeline.

    Computes:
    - Model 1: In-Degree Centrality Ranking
    - Model 2: Power-Iteration PageRank Centrality Ranking
    - Model 3: Downstream BFS Reachability Ranking

    Joins all three outputs on `package_name` into a unified comparison DataFrame.

    Args:
        packages_df: Canonical package nodes DataFrame.
        dependencies_df: Dependency declarations DataFrame.
        alpha: PageRank damping factor.
        tol: PageRank convergence tolerance.
        max_iter: PageRank maximum iterations.
        max_depth: BFS reachability maximum exploration depth.
        runtime_only: If True, uses runtime dependencies only.

    Returns:
        GraphAnalyticsResult containing individual DataFrames, combined DataFrame,
        and comprehensive execution metadata.
    """
    t_start = time.time()
    logger.info("Executing Phase 02 Graph Analytics Suite across all three models...")

    # Model 1: In-Degree
    t1 = time.time()
    in_deg_df = compute_in_degree(packages_df, dependencies_df, runtime_only=runtime_only)
    in_deg_time = round(time.time() - t1, 4)

    # Model 2: PageRank
    t2 = time.time()
    pr_df, pr_meta = compute_pagerank(
        packages_df,
        dependencies_df,
        alpha=alpha,
        tol=tol,
        max_iter=max_iter,
        runtime_only=runtime_only,
    )
    pr_time = round(time.time() - t2, 4)

    # Model 3: Downstream Reachability
    t3 = time.time()
    reach_df, reach_meta = compute_downstream_reachability(
        packages_df,
        dependencies_df,
        max_depth=max_depth,
        runtime_only=runtime_only,
    )
    reach_time = round(time.time() - t3, 4)

    # Combine all three metrics into a unified comparison DataFrame
    combined_df = (
        in_deg_df.join(pr_df, "package_name")
        .join(reach_df, "package_name")
        .select(
            "package_name",
            "in_degree",
            "rank_in_degree",
            "pagerank",
            "rank_pagerank",
            "downstream_reach",
            "rank_downstream_reach",
        )
    )

    total_time = round(time.time() - t_start, 4)

    metadata = {
        "runtime_only": runtime_only,
        "total_nodes": in_deg_df.count(),
        "pagerank_metadata": pr_meta,
        "reachability_metadata": reach_meta,
        "execution_times": {
            "in_degree_seconds": in_deg_time,
            "pagerank_seconds": pr_time,
            "reachability_seconds": reach_time,
            "total_pipeline_seconds": total_time,
        },
    }

    logger.info("Phase 02 Graph Analytics Suite completed in %.4fs.", total_time)
    return GraphAnalyticsResult(
        in_degree_df=in_deg_df,
        pagerank_df=pr_df,
        reachability_df=reach_df,
        combined_df=combined_df,
        metadata=metadata,
    )
