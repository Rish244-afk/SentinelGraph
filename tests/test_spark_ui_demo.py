"""Focused tests for the Spark Web UI live six-model and finalized architecture pipeline."""

from __future__ import annotations

import csv
import json
from pathlib import Path

import numpy as np

from src.ml.exposure_experiments import build_classifiers
from src.ml.feature_extractor import EXPERIMENT_FEATURE_MAP
from src.ml.spark_demo_six_model import run_live_six_model_spark_evaluation
from src.pyspark_pipeline.architecture_stages import (
    build_explicit_dependency_graph,
    compute_flagged_blast_radius,
    run_vulnerability_matching_and_suspicious_detection,
    verify_storage_layer,
)
from src.pyspark_pipeline.session import get_spark_session, stop_spark_session

EXPECTED_MODELS = [
    "CatBoost",
    "Extra Trees",
    "HistGradientBoosting",
    "Gradient Boosting",
    "CatBoost + Extra Trees (Hybrid)",
    "HistGradientBoosting + AdaBoost (Hybrid)",
]


def test_e4_clean_has_no_target_leakage_and_hybrids_average_probabilities() -> None:
    features = EXPERIMENT_FEATURE_MAP["E4_CLEAN"]
    assert len(features) == 29
    forbidden_leakage = {
        "downstream_dependents_count_runtime",
        "downstream_max_depth_runtime",
        "in_degree_runtime",
        "degree_centrality_runtime",
        "in_to_out_degree_ratio_runtime",
        "m7_combined_additive_score",
    }
    assert not (set(features) & forbidden_leakage)

    rng = np.random.default_rng(42)
    X = rng.normal(size=(80, 10))
    y = (X[:, 0] + 0.5 * X[:, 1] > 0).astype(int)

    classifiers = build_classifiers()
    assert list(classifiers.keys()) == EXPECTED_MODELS
    for hybrid_name in (
        "CatBoost + Extra Trees (Hybrid)",
        "HistGradientBoosting + AdaBoost (Hybrid)",
    ):
        hybrid = classifiers[hybrid_name]
        assert hybrid.voting == "soft"
        hybrid.fit(X[:60], y[:60])
        probs_hybrid = hybrid.predict_proba(X[60:])[:, 1]
        est_probs = [est.predict_proba(X[60:])[:, 1] for est in hybrid.estimators_]
        assert np.allclose(probs_hybrid, np.mean(est_probs, axis=0), atol=1e-6)


def test_architecture_stages_and_live_six_model_exports(tmp_path: Path, monkeypatch) -> None:
    monkeypatch.setenv("SENTINELGRAPH_STORAGE_BACKEND", "local")
    spark = get_spark_session(
        app_name="SentinelGraph-Test-Architecture",
        master="local[2]",
        extra_configs={"spark.ui.enabled": "false", "spark.sql.shuffle.partitions": "2"},
        log_level="ERROR",
    )
    try:
        storage_info = verify_storage_layer(spark=spark, out_dir=tmp_path)
        assert storage_info["active_backend"] == "local"
        assert storage_info["roundtrip_rows"] == 1

        # Synthetic tiny graph: pkg_a (clean, NO_KNOWN_MATCH) <- pkg_b <- pkg_c
        # Only pkg_vuln (MATCHED_VULNERABILITY) should seed blast radius; pkg_a must NOT be flagged.
        pkgs_df = spark.createDataFrame(
            [
                ("pkg_vuln", "1.0.0", 0, 0, 0, 0, 0, 8, 1),
                ("pkg_clean", "1.0.0", 1, 0, 0, 0, 0, 9, 1),
                ("pkg_downstream", "1.0.0", 1, 0, 0, 0, 0, 14, 1),
            ],
            schema=[
                "package_name",
                "latest_version",
                "direct_dependencies_count",
                "dev_dependencies_count",
                "peer_dependencies_count",
                "optional_dependencies_count",
                "is_scoped",
                "name_length",
                "has_hyphen",
            ],
        )
        deps_df = spark.createDataFrame(
            [
                ("pkg_downstream", "1.0.0", "pkg_clean", "^1.0.0", "dependencies"),
                ("pkg_clean", "1.0.0", "pkg_vuln", "^1.0.0", "dependencies"),
                ("pkg_vuln", "1.0.0", "pkg_vuln", "^1.0.0", "dependencies"),  # self-loop removed
            ],
            schema=[
                "source_package",
                "source_version",
                "dependency_name",
                "declared_version_range",
                "dependency_type",
            ],
        )
        nodes_df, edges_df, graph_meta = build_explicit_dependency_graph(spark, pkgs_df, deps_df)
        assert graph_meta["node_count"] == 3
        assert graph_meta["runtime_edge_count"] == 2

        vulns_df = spark.createDataFrame(
            [
                ("pkg_vuln", "1.0.0", "MATCHED_VULNERABILITY", 1, "GHSA-0001", "", "", "", "", ""),
                ("pkg_clean", "1.0.0", "NO_KNOWN_MATCH", 0, "", "", "", "", "", ""),
                ("pkg_downstream", "1.0.0", "NO_KNOWN_MATCH", 0, "", "", "", "", "", ""),
            ],
            schema=[
                "package_name",
                "version",
                "status",
                "matched_advisories_count",
                "matched_advisory_ids",
                "withdrawn_advisory_handling",
                "matching_evidence",
                "error_or_inconclusive_reason",
                "assessment_rationale",
                "assessed_at",
            ],
        )
        _, _, flagged_df, det_meta = run_vulnerability_matching_and_suspicious_detection(
            spark, vulns_df, nodes_df
        )
        assert det_meta["no_osv_match_auto_suspicious"] is False
        flagged_names = {r["package_name"] for r in flagged_df.collect()}
        assert flagged_names == {"pkg_vuln"}

        blast_seed_df, blast_impact_df, blast_meta = compute_flagged_blast_radius(
            spark, flagged_df, edges_df, max_hops=3
        )
        assert blast_meta["starts_from_flagged_only"] is True
        assert blast_meta["flagged_seed_count"] == 1
        seed_row = blast_seed_df.collect()[0].asDict()
        assert seed_row["package_name"] == "pkg_vuln"
        assert seed_row["blast_radius_1hop"] == 1
        assert seed_row["blast_radius_3hop"] == 2
        assert {r["package_name"] for r in blast_impact_df.collect()} == {"pkg_clean", "pkg_downstream"}

        result = run_live_six_model_spark_evaluation(spark=spark, out_dir=tmp_path)
    finally:
        stop_spark_session(spark)

    assert result["experiment_id"] == "E4_CLEAN"
    assert result["feature_count"] == 29
    assert result["split_counts"] == {"train": 700, "validation": 150, "test": 150}
    assert result["models_evaluated"] == EXPECTED_MODELS
    assert len(result["spark_sql_summary"]) == 6

    comp_json = json.loads((tmp_path / "six_model_comparison.json").read_text(encoding="utf-8"))
    assert len(comp_json) == 12
    for row in comp_json:
        assert row["inference_time_seconds"] > 0.0
        assert row["training_time_seconds"] > 0.0
        assert (
            row["true_positives"]
            + row["false_positives"]
            + row["true_negatives"]
            + row["false_negatives"]
        ) == 150

    with (tmp_path / "six_model_test_predictions.csv").open("r", encoding="utf-8") as fh:
        rows = list(csv.DictReader(fh))
    assert len(rows) == 150
