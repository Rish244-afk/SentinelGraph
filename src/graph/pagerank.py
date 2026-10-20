"""
Deterministic Pure-Python PageRank Engine for SentinelGraph.

Provides a self-contained, fully documented, and reproducible implementation of the
PageRank power iteration algorithm, eliminating reliance on private NetworkX internal APIs
(_pagerank_python) and heavy external scientific libraries (numpy/scipy).

Mathematical Formulation:
Let G = (V, E) be a directed dependency graph with N = |V| nodes.
Edge A -> B signifies that package A declares a dependency on package B.
In this orientation, node B accumulates PageRank mass from incoming edges (packages that depend on B).

Transition Operator:
For each iteration t:
    x^(t+1) = alpha * x^(t) * W + (alpha * dangling_sum + (1 - alpha)) * p

Where:
- W is the right-stochastic transition matrix where W[u, v] = wt(u, v) / out_degree_weight(u)
  for non-dangling nodes (out_degree > 0), and 0 for dangling nodes.
- dangling_nodes are nodes with out_degree == 0. Their mass alpha * sum_{d in dangling} x^(t)[d]
  is redistributed according to the dangling distribution (defaults to uniform p).
- alpha is the damping factor (default: 0.85).
- p is the teleportation personalization vector (default: uniform 1/N for all nodes).
- Stopping criterion: L1 norm residual sum_{v in V} |x^(t+1)[v] - x^(t)[v]| < N * tol.
"""
from typing import Dict, Optional, Tuple, Any
import networkx as nx


def compute_pagerank(
    G: nx.DiGraph,
    alpha: float = 0.85,
    max_iter: int = 200,
    tol: float = 1.0e-6,
    weight: Optional[str] = "weight",
    nstart: Optional[Dict[str, float]] = None,
    personalization: Optional[Dict[str, float]] = None,
    dangling: Optional[Dict[str, float]] = None,
) -> Dict[str, float]:
    """
    Computes PageRank centrality scores on a directed graph using power iteration.

    Parameters
    ----------
    G : nx.DiGraph
        A NetworkX DiGraph. Edge A -> B transfers PageRank mass from A to B.
    alpha : float, optional (default=0.85)
        Damping factor representing the probability of continuing random traversal.
    max_iter : int, optional (default=200)
        Maximum number of power iterations before raising PowerIterationFailedConvergence.
    tol : float, optional (default=1e-6)
        Convergence tolerance on L1 norm residual (checked as err < N * tol).
    weight : str or None, optional (default="weight")
        Edge attribute key to use as weight. If None or not found, unit weight 1.0 is used.
    nstart : dict, optional
        Initial starting vector for power iteration. Defaults to uniform 1/N.
    personalization : dict, optional
        Personalization / teleportation vector. Defaults to uniform 1/N.
    dangling : dict, optional
        Redistribution vector for dangling nodes (nodes with 0 out-degree). Defaults to personalization.

    Returns
    -------
    Dict[str, float]
        Dictionary mapping node names to PageRank scores, summing to 1.0.

    Raises
    ------
    nx.PowerIterationFailedConvergence
        If power iteration does not converge within max_iter iterations.
    """
    scores, _ = compute_pagerank_with_metadata(
        G,
        alpha=alpha,
        max_iter=max_iter,
        tol=tol,
        weight=weight,
        nstart=nstart,
        personalization=personalization,
        dangling=dangling,
    )
    return scores


def compute_pagerank_with_metadata(
    G: nx.DiGraph,
    alpha: float = 0.85,
    max_iter: int = 200,
    tol: float = 1.0e-6,
    weight: Optional[str] = "weight",
    nstart: Optional[Dict[str, float]] = None,
    personalization: Optional[Dict[str, float]] = None,
    dangling: Optional[Dict[str, float]] = None,
) -> Tuple[Dict[str, float], Dict[str, Any]]:
    """
    Computes PageRank centrality scores and returns execution convergence metadata.

    Returns
    -------
    Tuple[Dict[str, float], Dict[str, Any]]
        - Mapping of node name to PageRank score.
        - Metadata dict containing: iterations_completed, final_l1_error, converged,
          node_count, edge_count, dangling_node_count, alpha, tol.
    """
    N = len(G)
    if N == 0:
        return {}, {
            "converged": True,
            "iterations_completed": 0,
            "final_l1_error": 0.0,
            "node_count": 0,
            "edge_count": 0,
            "dangling_node_count": 0,
            "alpha": alpha,
            "tol": tol,
        }

    # Ensure directed graph representation
    D = G.to_directed() if not G.is_directed() else G

    # Build right-stochastic representation using public NetworkX API
    W = nx.stochastic_graph(D, weight=weight)

    # Initial vector x (normalized)
    if nstart is None:
        x = dict.fromkeys(W, 1.0 / N)
    else:
        s = sum(nstart.values())
        if s == 0:
            raise ZeroDivisionError("Sum of nstart weights is zero.")
        x = {k: v / s for k, v in nstart.items()}

    # Teleportation personalization vector p
    if personalization is None:
        p = dict.fromkeys(W, 1.0 / N)
    else:
        s = sum(personalization.values())
        if s == 0:
            raise ZeroDivisionError("Sum of personalization weights is zero.")
        p = {k: v / s for k, v in personalization.items()}

    # Dangling node handling
    if dangling is None:
        dangling_weights = p
    else:
        s = sum(dangling.values())
        if s == 0:
            raise ZeroDivisionError("Sum of dangling weights is zero.")
        dangling_weights = {k: v / s for k, v in dangling.items()}

    # Nodes with 0 outgoing edges (dangling nodes in forward graph)
    dangling_nodes = [n for n in W if W.out_degree(n, weight=weight) == 0.0]

    final_err = 0.0
    for iteration in range(1, max_iter + 1):
        xlast = x
        x = dict.fromkeys(xlast.keys(), 0.0)

        # Sum of mass from dangling nodes to be teleported
        danglesum = alpha * sum(xlast[n] for n in dangling_nodes)

        # Power iteration step: x^(t+1) = alpha * x^(t) * W + teleportation
        for n in x:
            # Propagate mass across outgoing edges (n -> nbr)
            for _, nbr, wt in W.edges(n, data=weight):
                x[nbr] += alpha * xlast[n] * wt
            # Add uniform teleportation and dangling redistribution
            x[n] += danglesum * dangling_weights.get(n, 0.0) + (1.0 - alpha) * p.get(n, 0.0)

        # Convergence check: L1 norm residual
        final_err = sum(abs(x[n] - xlast[n]) for n in x)
        if final_err < N * tol:
            metadata = {
                "converged": True,
                "iterations_completed": iteration,
                "final_l1_error": final_err,
                "node_count": N,
                "edge_count": D.number_of_edges(),
                "dangling_node_count": len(dangling_nodes),
                "alpha": alpha,
                "tol": tol,
            }
            return x, metadata

    raise nx.PowerIterationFailedConvergence(
        f"PageRank power iteration failed to converge within {max_iter} iterations (final L1 error: {final_err:.6e})."
    )
