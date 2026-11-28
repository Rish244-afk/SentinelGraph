"""SentinelGraph Production Risk Predictor (Task 2: M7 Surrogate).

Executes inference using the serialized models and preprocessors across
experiments R1 through R4 (or selected best models).
Predicts continuous risk score (M7 in [0, 100]) and high-priority classification
(Top 20% cohort cutoff).
Provides empirical comparison against canonical M7 prioritization scores and ranks.
"""

from __future__ import annotations

import csv
import json
import logging
import math
import os
import re
from dataclasses import asdict, dataclass, field
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple, Union

import joblib
import numpy as np

from src.ml.feature_extractor import (
    EXPERIMENT_FEATURE_MAP,
    FeatureExtractor,
    get_default_extractor,
)

logger = logging.getLogger("sentinelgraph.ml.risk_predictor")

M7_TOP20_CUTOFF = 40.1735


@dataclass
class RiskPredictionOutput:
    """Standardized output structure for a package risk prioritization prediction."""
    package_name: str
    latest_version: str
    experiment_id: str
    predicted_risk_score: float  # continuous [0, 100]
    risk_tier: str  # "CRITICAL RISK", "HIGH RISK", "MODERATE RISK", "LOW RISK"
    is_high_priority: bool
    priority_classification: str
    calibrated_probability: float  # P(top 20%)
    decision_threshold: float
    confidence_tier: str
    regressor_name: str
    classifier_name: str
    extracted_features: Dict[str, float]
    feature_count: int
    academic_limitation: str
    ground_truth: Optional[Dict[str, Any]] = None
    warnings: List[str] = field(default_factory=list)

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


class RiskPredictor:
    """Production inference engine for overall package risk prioritization."""

    def __init__(
        self,
        artifacts_dir: Optional[Path] = None,
        data_dir: Optional[Path] = None,
    ) -> None:
        self.artifacts_dir = artifacts_dir or (
            Path(__file__).resolve().parents[2] / "artifacts" / "ml_models"
        )
        self.data_dir = data_dir or (
            Path(__file__).resolve().parents[2] / "dataset_bundle" / "processed"
        )
        self.regressor: Optional[Any] = None
        self.classifier: Optional[Any] = None
        self.preprocessor: Optional[Any] = None
        self.metadata: Dict[str, Any] = {}
        self.schema: Dict[str, Any] = {}
        self.bundle: Optional[Dict[str, Any]] = None
        self.ground_truth_cache: Optional[Dict[str, Dict[str, Any]]] = None
        self.feature_extractor = get_default_extractor()

        self._load_artifacts()

    def _load_artifacts(self) -> None:
        """Load serialized models, bundle, and metadata."""
        bundle_file = self.artifacts_dir / "risk_models_bundle.joblib"
        reg_file = self.artifacts_dir / "risk_best_regressor.joblib"
        clf_file = self.artifacts_dir / "risk_best_classifier.joblib"
        prep_file = self.artifacts_dir / "risk_preprocessor.joblib"
        meta_file = self.artifacts_dir / "risk_model_metadata.json"
        schema_file = self.artifacts_dir / "risk_feature_schema.json"

        if bundle_file.exists():
            try:
                self.bundle = joblib.load(bundle_file)
            except Exception as e:
                logger.warning("Could not load risk_models_bundle: %s", e)

        if reg_file.exists():
            self.regressor = joblib.load(reg_file)
        if clf_file.exists():
            self.classifier = joblib.load(clf_file)
        if prep_file.exists():
            self.preprocessor = joblib.load(prep_file)

        if meta_file.exists():
            with open(meta_file, "r", encoding="utf-8") as f:
                self.metadata = json.load(f)
        if schema_file.exists():
            with open(schema_file, "r", encoding="utf-8") as f:
                self.schema = json.load(f)

        logger.info("Successfully loaded RiskPredictor artifacts from %s", self.artifacts_dir)

    def _load_ground_truth(self) -> Dict[str, Dict[str, Any]]:
        """Lazily load canonical prioritization scores for ground truth comparison."""
        if self.ground_truth_cache is not None:
            return self.ground_truth_cache

        ps_file = self.data_dir / "package_prioritization_scores.csv"
        cache: Dict[str, Dict[str, Any]] = {}
        if ps_file.exists():
            seen_raw: Dict[str, str] = {}
            with open(ps_file, "r", encoding="utf-8") as f:
                reader = csv.DictReader(f)
                first_col = reader.fieldnames[0] if reader.fieldnames else "package_name"
                for row in reader:
                    name = row[first_col].lstrip("\ufeff").strip()
                    lower_name = name.lower()
                    if lower_name in seen_raw and seen_raw[lower_name] != name:
                        raise ValueError(
                            f"Case-normalization collision in package_prioritization_scores.csv: "
                            f"'{seen_raw[lower_name]}' and '{name}' both map to '{lower_name}'."
                        )
                    seen_raw[lower_name] = name
                    m7_raw = float(row.get("m7_combined_additive_score") or 0.0)
                    m7_score = round(m7_raw * 100.0, 4)
                    rank = float(row.get("m7_combined_additive_avg_rank") or 1000.0)
                    adv_cnt = int(float(row.get("matched_advisories_count") or 0))
                    is_top20 = m7_score >= M7_TOP20_CUTOFF
                    cache[lower_name] = {
                        "package_name": name,
                        "canonical_m7_score": m7_score,
                        "canonical_m7_rank": rank,
                        "matched_advisories_count": adv_cnt,
                        "is_top20_actual": is_top20,
                        "actual_priority_tier": (
                            "HIGH PRIORITY (Top 20%)" if is_top20 else "STANDARD PRIORITY"
                        ),
                    }
        self.ground_truth_cache = cache
        return cache

    def predict(
        self,
        manifest: Dict[str, Any],
        experiment_id: Optional[str] = None,
        include_ground_truth: bool = True,
    ) -> RiskPredictionOutput:
        """Execute risk prediction for a package payload."""
        target_exp = (experiment_id or "R4").upper()
        if target_exp not in ("R1", "R2", "R3", "R4"):
            target_exp = "R4"

        pkg_name = str(
            manifest.get("package_name")
            or manifest.get("\ufeffpackage_name")
            or manifest.get("name")
            or "custom-package"
        ).lstrip("\ufeff").strip()
        ver_str = str(manifest.get("latest_version") or manifest.get("version") or "1.0.0").strip()

        # Resolve models, scaler, and threshold
        regressor = None
        classifier = None
        scaler = None
        threshold = 0.38
        reg_name = "Gradient Boosting"
        clf_name = "CatBoost + Extra Trees (Hybrid)"

        if self.bundle and target_exp in self.bundle.get("experiments", {}):
            exp_data = self.bundle["experiments"][target_exp]
            r_name = exp_data["best_regressor_name"]
            c_name = exp_data["best_classifier_name"]
            regressor = exp_data["regressors"][r_name]
            classifier = exp_data["classifiers"][c_name]
            scaler = exp_data["scaler"]
            threshold = float(exp_data["best_classifier_threshold"])
            reg_name = r_name
            clf_name = c_name
        else:
            regressor = self.regressor
            classifier = self.classifier
            scaler = self.preprocessor

        if regressor is None or classifier is None or scaler is None:
            raise RuntimeError("Risk models or preprocessor not loaded.")

        # Extract features
        feature_names = EXPERIMENT_FEATURE_MAP[target_exp]
        feat_vals = self.feature_extractor.extract_features(target_exp, pkg_name, manifest)
        feat_dict = {name: round(float(val), 6) for name, val in zip(feature_names, feat_vals)}
        feat_vec = np.array([feat_vals], dtype=np.float64)
        feat_scaled = scaler.transform(feat_vec)

        # Predict continuous risk score
        pred_score = float(regressor.predict(feat_scaled)[0])
        pred_score_bounded = max(0.0, min(100.0, round(pred_score, 2)))

        # Predict classification probability
        prob = float(classifier.predict_proba(feat_scaled)[0, 1])
        is_high_priority = prob >= threshold
        priority_class = (
            "HIGH PRIORITY (Top 20% Surrogate)" if is_high_priority else "STANDARD PRIORITY"
        )

        # Risk tier assignment
        if pred_score_bounded >= 60.0:
            risk_tier = "CRITICAL RISK"
        elif pred_score_bounded >= 40.0:
            risk_tier = "HIGH RISK"
        elif pred_score_bounded >= 25.0:
            risk_tier = "MODERATE RISK"
        else:
            risk_tier = "LOW RISK"

        # Confidence tier
        dist = abs(prob - threshold)
        if dist >= 0.25:
            confidence_tier = "High"
        elif dist >= 0.10:
            confidence_tier = "Moderate"
        else:
            confidence_tier = "Borderline"

        # Ground truth lookup
        ground_truth_info: Optional[Dict[str, Any]] = None
        if include_ground_truth:
            gt_map = self._load_ground_truth()
            pkg_key = pkg_name.lower()
            if pkg_key in gt_map:
                actual = gt_map[pkg_key]
                act_m7 = actual["canonical_m7_score"]
                act_top20 = actual["is_top20_actual"]
                match = (is_high_priority == act_top20)
                ground_truth_info = {
                    "ground_truth_available": True,
                    "canonical_m7_score": act_m7,
                    "canonical_m7_rank": actual["canonical_m7_rank"],
                    "matched_advisories_count": actual["matched_advisories_count"],
                    "actual_priority_tier": actual["actual_priority_tier"],
                    "score_absolute_error": round(abs(pred_score_bounded - act_m7), 4),
                    "priority_classification_matches": match,
                    "surrogate_disclaimer": (
                        "Approximating SentinelGraph M7 ranking formula (0.5*S_vuln + 0.5*S_graph)."
                    ),
                }
            else:
                ground_truth_info = {
                    "ground_truth_available": False,
                    "note": f"Package '{pkg_name}' not in canonical 1,000 package baseline.",
                }

        limitation = (
            "Model acts as a machine learning surrogate approximating the analytical M7 "
            "vulnerability-plus-graph prioritization formula. It evaluates multi-metric triage, "
            "not actual exploit probability in the wild."
        )

        return RiskPredictionOutput(
            package_name=pkg_name,
            latest_version=ver_str,
            experiment_id=target_exp,
            predicted_risk_score=pred_score_bounded,
            risk_tier=risk_tier,
            is_high_priority=is_high_priority,
            priority_classification=priority_class,
            calibrated_probability=round(prob, 4),
            decision_threshold=round(threshold, 4),
            confidence_tier=confidence_tier,
            regressor_name=reg_name,
            classifier_name=clf_name,
            extracted_features=feat_dict,
            feature_count=len(feat_dict),
            academic_limitation=limitation,
            ground_truth=ground_truth_info,
            warnings=[],
        )


_DEFAULT_RISK_PREDICTOR: Optional[RiskPredictor] = None


def get_default_risk_predictor() -> RiskPredictor:
    """Return singleton RiskPredictor instance."""
    global _DEFAULT_RISK_PREDICTOR
    if _DEFAULT_RISK_PREDICTOR is None:
        _DEFAULT_RISK_PREDICTOR = RiskPredictor()
    return _DEFAULT_RISK_PREDICTOR
