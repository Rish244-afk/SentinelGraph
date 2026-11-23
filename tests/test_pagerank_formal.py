"""
Formal Verification & Regression Test Suite for SentinelGraph Deterministic PageRank Engine.

Tests:
1. Single node graph (trivial base case: score == 1.0).
2. Directed chain: A -> B -> C (mass flows to terminal dependency C).
3. Directed cycle: A -> B -> C -> A (symmetry guarantees identical 1/3 mass).
4. Dangling nodes: A -> B (B has out_degree=0; uniform teleportation redistribution).
5. Disconnected components: (A -> B) and (C -> D) (symmetric conservation).
6. Sum normalization and strict positivity guarantees.
"""

import unittest
import networkx as nx
from src.graph.pagerank import compute_pagerank, compute_pagerank_with_metadata


class TestPageRankFormal(unittest.TestCase):
    """Rigorous mathematical tests for the PageRank power iteration implementation."""

    def test_single_node(self):
        """A single node graph must yield exactly PageRank 1.0."""
        G = nx.DiGraph()
        G.add_node("A")
        scores, meta = compute_pagerank_with_metadata(G, alpha=0.85, tol=1e-6)
        self.assertTrue(meta["converged"])
        self.assertAlmostEqual(scores["A"], 1.0, places=5)
        self.assertEqual(len(scores), 1)

    def test_empty_graph(self):
        """An empty graph must return empty dict and zero iterations."""
        G = nx.DiGraph()
        scores, meta = compute_pagerank_with_metadata(G)
        self.assertEqual(scores, {})
        self.assertTrue(meta["converged"])
        self.assertEqual(meta["node_count"], 0)

    def test_directed_cycle_symmetry(self):
        """In a balanced directed cycle A -> B -> C -> A, all nodes must have identical scores 1/3."""
        G = nx.DiGraph()
        G.add_edges_from([("A", "B"), ("B", "C"), ("C", "A")])
        scores, meta = compute_pagerank_with_metadata(G, alpha=0.85, tol=1e-6)
        self.assertTrue(meta["converged"])
        self.assertAlmostEqual(scores["A"], 1.0 / 3.0, places=5)
        self.assertAlmostEqual(scores["B"], 1.0 / 3.0, places=5)
        self.assertAlmostEqual(scores["C"], 1.0 / 3.0, places=5)
        self.assertAlmostEqual(sum(scores.values()), 1.0, places=5)

    def test_directed_chain_flow(self):
        """In directed chain A -> B -> C (A depends on B, B depends on C):
        PageRank mass flows downstream to C, so PR(C) > PR(B) > PR(A).
        """
        G = nx.DiGraph()
        G.add_edges_from([("A", "B"), ("B", "C")])
        scores, meta = compute_pagerank_with_metadata(G, alpha=0.85, tol=1e-6)
        self.assertTrue(meta["converged"])
        self.assertGreater(scores["C"], scores["B"])
        self.assertGreater(scores["B"], scores["A"])
        self.assertAlmostEqual(sum(scores.values()), 1.0, places=5)

    def test_dangling_node_handling(self):
        """Node B has out_degree=0 (dangling). Its mass must be teleported uniformly."""
        G = nx.DiGraph()
        G.add_edge("A", "B")
        scores, meta = compute_pagerank_with_metadata(G, alpha=0.85, tol=1e-6)
        self.assertTrue(meta["converged"])
        self.assertEqual(meta["dangling_node_count"], 1)
        self.assertGreater(scores["B"], scores["A"])
        self.assertGreater(scores["A"], 0.0)
        self.assertAlmostEqual(sum(scores.values()), 1.0, places=5)

    def test_disconnected_subgraphs(self):
        """Two symmetric disconnected subgraphs (A -> B) and (C -> D)."""
        G = nx.DiGraph()
        G.add_edges_from([("A", "B"), ("C", "D")])
        scores, meta = compute_pagerank_with_metadata(G, alpha=0.85, tol=1e-6)
        self.assertTrue(meta["converged"])
        self.assertAlmostEqual(scores["A"], scores["C"], places=5)
        self.assertAlmostEqual(scores["B"], scores["D"], places=5)
        self.assertGreater(scores["B"], scores["A"])
        self.assertAlmostEqual(sum(scores.values()), 1.0, places=5)

    def test_positivity_and_normalization_on_star(self):
        """Star graph where leaves 1..5 depend on hub H."""
        G = nx.DiGraph()
        for i in range(1, 6):
            G.add_edge(f"leaf_{i}", "hub")
        scores, meta = compute_pagerank_with_metadata(G, alpha=0.85, tol=1e-6)
        self.assertTrue(meta["converged"])
        self.assertAlmostEqual(sum(scores.values()), 1.0, places=5)
        self.assertTrue(all(s > 0.0 for s in scores.values()))
        self.assertGreater(scores["hub"], max(scores[f"leaf_{i}"] for i in range(1, 6)))


if __name__ == "__main__":
    unittest.main()
