"""
Unit and integration tests for SentinelGraph Phase 2 Dependency Graph Construction.
Validates:
- Edge direction and source/target identity
- Preservation of declared ranges and dependency types
- Scoped package names handling
- External target marking and induced subgraph membership
- Multiple dependency types between the same package pair
- Self-loops, missing values, and invalid rows
- Consistency between CSV edge counts and graph counts
- Separation of runtime strict vs optionalDependencies
- GraphML serialization integrity
"""
import os
import csv
import tempfile
import unittest
from pathlib import Path
import networkx as nx

from src.graph.graph_builder import DependencyGraphBuilder, run_graph_construction


class TestDependencyGraphConstruction(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.bundle_dir = Path(r"E:\SentinelGraph\dataset_bundle")
        cls.builder = DependencyGraphBuilder(dataset_bundle_dir=str(cls.bundle_dir))
        cls.builder.load_inputs()
        cls.builder.build_graphs()
        cls.builder.compute_all_summaries()

        # Isolate export and validation artifacts to temporary directory to prevent mutating frozen files
        cls.temp_dir = tempfile.TemporaryDirectory()
        cls.temp_path = Path(cls.temp_dir.name)
        cls.builder.processed_dir = cls.temp_path / "processed"
        cls.builder.validation_dir = cls.temp_path / "validation"
        cls.builder.manifest_dir = cls.temp_path / "manifests"
        cls.builder.processed_dir.mkdir(parents=True, exist_ok=True)
        cls.builder.validation_dir.mkdir(parents=True, exist_ok=True)
        cls.builder.manifest_dir.mkdir(parents=True, exist_ok=True)

    @classmethod
    def tearDownClass(cls):
        if hasattr(cls, "temp_dir"):
            cls.temp_dir.cleanup()

    def test_collected_packages_node_parity(self):
        """All 1,000 collected packages must exist as nodes with in_collected_1000=True."""
        self.assertEqual(len(self.builder.collected_packages), 1000)
        for pkg, ver in self.builder.collected_packages.items():
            self.assertTrue(self.builder.G_all_di.has_node(pkg), f"Missing node for collected package {pkg}")
            data = self.builder.G_all_di.nodes[pkg]
            self.assertTrue(data["in_collected_1000"])
            self.assertEqual(data["collected_version"], ver)

    def test_external_target_nodes(self):
        """External targets must have in_collected_1000=False and empty collected_version."""
        total_nodes = self.builder.G_all_di.number_of_nodes()
        self.assertEqual(total_nodes, 4488)
        external_nodes = [
            n for n, d in self.builder.G_all_di.nodes(data=True)
            if not d.get("in_collected_1000")
        ]
        self.assertEqual(len(external_nodes), 3488)
        for n in external_nodes[:20]:
            data = self.builder.G_all_di.nodes[n]
            self.assertFalse(data["in_collected_1000"])
            self.assertEqual(data["collected_version"], "")

    def test_edge_direction_semantics(self):
        """Edge A -> B strictly denotes source A declares dependency on target B."""
        # 'express' declares dependency on 'accepts'
        self.assertTrue(self.builder.G_all_multi.has_edge("express", "accepts"))
        # 'accepts' does NOT declare dependency on 'express'
        self.assertFalse(self.builder.G_all_multi.has_edge("accepts", "express"))

    def test_edge_declaration_counts(self):
        """All 14,733 declarations in dependencies.csv must be preserved in G_all_multi."""
        self.assertEqual(len(self.builder.raw_dependency_rows), 14733)
        self.assertEqual(self.builder.G_all_multi.number_of_edges(), 14733)
        self.assertEqual(len(self.builder.edge_records), 14733)

    def test_collapsed_digraph_pair_count(self):
        """DiGraph must collapse multi-type declarations to exactly 14,328 unique directed pairs."""
        di_edges = self.builder.G_all_di.number_of_edges()
        self.assertEqual(di_edges, 14328)
        # 14,733 declarations - 14,328 unique pairs = 405 collapsed parallel declarations
        collapsed_count = self.builder.G_all_multi.number_of_edges() - di_edges
        self.assertEqual(collapsed_count, 405)

    def test_declared_ranges_and_types_preservation(self):
        """Zero empty ranges and correct counts across all 4 dependency types."""
        types_counter = {}
        for e in self.builder.edge_records:
            self.assertTrue(len(e["declared_version_range"]) > 0, f"Empty range in edge {e}")
            t = e["dependency_type"]
            types_counter[t] = types_counter.get(t, 0) + 1

        self.assertEqual(types_counter.get("devDependencies"), 9841)
        self.assertEqual(types_counter.get("dependencies"), 4113)
        self.assertEqual(types_counter.get("peerDependencies"), 478)
        self.assertEqual(types_counter.get("optionalDependencies"), 301)

    def test_scoped_package_normalization(self):
        """Scoped packages (@scope/name) must be correctly flagged and preserved."""
        scoped_nodes = [
            n for n, d in self.builder.G_all_di.nodes(data=True) if d.get("is_scoped")
        ]
        self.assertEqual(len(scoped_nodes), 1393)
        scoped_collected = [
            n for n in scoped_nodes if self.builder.G_all_di.nodes[n].get("in_collected_1000")
        ]
        self.assertEqual(len(scoped_collected), 217)
        for s in scoped_nodes:
            self.assertTrue(s.startswith("@"), f"Scoped package missing @ prefix: {s}")
            self.assertEqual(s.count("/"), 1, f"Invalid scoped package format: {s}")

    def test_self_loops_handling(self):
        """Exactly 27 self-loops in devDependencies; 0 self-loops in runtime strict."""
        all_self_loops = list(nx.selfloop_edges(self.builder.G_all_di))
        self.assertEqual(len(all_self_loops), 27)

        rt_self_loops = list(nx.selfloop_edges(self.builder.G_runtime_strict_di))
        self.assertEqual(len(rt_self_loops), 0)

        # Confirm all 27 self-loops are from devDependencies
        self_loop_edges = [
            e for e in self.builder.edge_records if e["is_self_loop"]
        ]
        self.assertEqual(len(self_loop_edges), 27)
        for sle in self_loop_edges:
            self.assertEqual(sle["dependency_type"], "devDependencies")

    def test_multiple_dependency_types_between_same_pair(self):
        """Pairs with multi-type declarations must record aggregated types."""
        # Example: 'nuxt' -> 'rolldown' has peerDependencies & devDependencies
        self.assertTrue(self.builder.G_all_di.has_edge("nuxt", "rolldown"))
        edge_data = self.builder.G_all_di["nuxt"]["rolldown"]
        self.assertGreater(edge_data["declaration_count"], 1)
        types = edge_data["dependency_types"].split(";")
        self.assertIn("devDependencies", types)
        self.assertIn("peerDependencies", types)

    def test_induced_subgraph_closure(self):
        """Induced subgraph must contain only collected 1,000 nodes and internal edges."""
        ind_nodes = self.builder.G_induced_all_di.number_of_nodes()
        self.assertEqual(ind_nodes, 1000)

        # Zero external nodes
        for n, d in self.builder.G_induced_all_di.nodes(data=True):
            self.assertTrue(d.get("in_collected_1000"))

        # 10,202 internal declarations and 9,900 unique pairs
        self.assertEqual(self.builder.G_induced_all_multi.number_of_edges(), 10202)
        self.assertEqual(self.builder.G_induced_all_di.number_of_edges(), 9900)

    def test_runtime_strict_vs_optional_separation(self):
        """Runtime strict must strictly contain 4,113 edges; optionalDependencies kept separate."""
        self.assertEqual(self.builder.G_runtime_strict_multi.number_of_edges(), 4113)
        self.assertEqual(self.builder.G_runtime_strict_di.number_of_edges(), 4113)

        # Optional dependencies alone
        opt_edges = [e for e in self.builder.edge_records if e["dependency_type"] == "optionalDependencies"]
        self.assertEqual(len(opt_edges), 301)

        # Combined runtime + optional
        self.assertEqual(self.builder.G_runtime_optional_multi.number_of_edges(), 4414)
        self.assertEqual(self.builder.G_runtime_optional_di.number_of_edges(), 4377)

    def test_graphml_serialization(self):
        """GraphML files must exist, be non-empty, and loadable via NetworkX."""
        artifacts = self.builder.export_artifacts()
        
        all_graphml = Path(artifacts["dependency_graph_all_graphml"])
        self.assertTrue(all_graphml.exists())
        self.assertGreater(all_graphml.stat().st_size, 100000)
        loaded_g = nx.read_graphml(str(all_graphml))
        self.assertEqual(loaded_g.number_of_nodes(), 4488)

        rt_graphml = Path(artifacts["dependency_graph_runtime_graphml"])
        self.assertTrue(rt_graphml.exists())
        loaded_rt = nx.read_graphml(str(rt_graphml))
        self.assertEqual(loaded_rt.number_of_nodes(), 2599)

        ind_graphml = Path(artifacts["dependency_graph_induced_graphml"])
        self.assertTrue(ind_graphml.exists())
        loaded_ind = nx.read_graphml(str(ind_graphml))
        self.assertEqual(loaded_ind.number_of_nodes(), 1000)

    def test_graph_validation_report_all_pass(self):
        """All 11 checks in graph_validation_report.csv must have status PASS."""
        val_summary = self.builder.validate_graphs()
        self.assertEqual(val_summary["total_checks"], 11)
        self.assertEqual(val_summary["failed_checks"], 0)
        self.assertEqual(val_summary["passed_checks"], 11)


if __name__ == "__main__":
    unittest.main()
