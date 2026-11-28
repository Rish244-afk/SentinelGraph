"""SentinelGraph Production Exposure Predictor.

Executes inference using the serialized models and fitted preprocessors across
experiments E1 through E5 (or the overall best selected model).
Predicts graph-derived high/low systemic exposure (downstream_dependents_count_runtime >= 8).
Supports input validation, feature contract verification, calibrated probability,
transductive graph disclosures, and empirical comparison against ground-truth graph measurements.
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
    E1_BASELINE_FEATURES,
    EXPERIMENT_FEATURE_MAP,
    FeatureExtractor,
    SEMVER_REGEX,
    get_default_extractor,
    parse_semver_components,
)

logger = logging.getLogger("sentinelgraph.ml.exposure_predictor")

PERMITTED_FEATURES: List[str] = E1_BASELINE_FEATURES


@dataclass
class ExposurePredictionOutput:
    """Standardized output structure for an exposure prediction."""
    package_name: str
    latest_version: str
    predicted_label: int  # 1 for high exposure, 0 for standard/low exposure
    exposure_classification: str  # "HIGH SYSTEMIC EXPOSURE" or "STANDARD / LOW EXPOSURE"
    calibrated_probability: float  # P(exposure >= 8)
    decision_threshold: float  # e.g. 0.33
    confidence_tier: str  # "High", "Moderate", "Borderline"
    extracted_features: Dict[str, float]
    feature_count: int
    academic_limitation: str
    model_name: str
    experiment_id: str
    ground_truth: Optional[Dict[str, Any]] = None
    warnings: List[str] = field(default_factory=list)

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


class ExposurePredictor:
    """Production inference engine for package systemic exposure prediction."""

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
        self.model: Optional[Any] = None
        self.preprocessor: Optional[Any] = None
        self.metadata: Dict[str, Any] = {}
        self.schema: Dict[str, Any] = {}
        self.bundle: Optional[Dict[str, Any]] = None
        self.ground_truth_cache: Optional[Dict[str, Dict[str, Any]]] = None
        self.feature_extractor = get_default_extractor()

        self._load_artifacts()

    def _load_artifacts(self) -> None:
        """Load serialized models, preprocessors, bundle, and metadata from disk."""
        model_file = self.artifacts_dir / "best_model.joblib"
        prep_file = self.artifacts_dir / "preprocessor.joblib"
        meta_file = self.artifacts_dir / "model_metadata.json"
        schema_file = self.artifacts_dir / "feature_schema.json"
        bundle_file = self.artifacts_dir / "exposure_models_bundle.joblib"

        if bundle_file.exists():
            try:
                self.bundle = joblib.load(bundle_file)
            except Exception as e:
                logger.warning("Could not load exposure_models_bundle: %s", e)

        if model_file.exists():
            self.model = joblib.load(model_file)
        elif self.bundle:
            # Fallback to bundle
            exp_id = self.bundle.get("selected_experiment", "E3")
            exp_data = self.bundle["experiments"].get(exp_id, list(self.bundle["experiments"].values())[0])
            b_name = exp_data["best_model_name"]
            self.model = exp_data["models"][b_name]

        if prep_file.exists():
            self.preprocessor = joblib.load(prep_file)
        elif self.bundle:
            exp_id = self.bundle.get("selected_experiment", "E3")
            exp_data = self.bundle["experiments"].get(exp_id, list(self.bundle["experiments"].values())[0])
            self.preprocessor = exp_data["scaler"]

        if meta_file.exists():
            with open(meta_file, "r", encoding="utf-8") as f:
                self.metadata = json.load(f)
        if schema_file.exists():
            with open(schema_file, "r", encoding="utf-8") as f:
                self.schema = json.load(f)

        logger.info("Successfully loaded ExposurePredictor artifacts from %s", self.artifacts_dir)

    def _load_ground_truth(self) -> Dict[str, Dict[str, Any]]:
        """Lazily load canonical package graph metrics for empirical ground-truth comparison."""
        if self.ground_truth_cache is not None:
            return self.ground_truth_cache

        gm_file = self.data_dir / "package_graph_metrics.csv"
        cache: Dict[str, Dict[str, Any]] = {}
        if gm_file.exists():
            seen_raw: Dict[str, str] = {}
            with open(gm_file, "r", encoding="utf-8") as f:
                reader = csv.DictReader(f)
                first_col = reader.fieldnames[0] if reader.fieldnames else "package_name"
                for row in reader:
                    name = row[first_col].lstrip("\ufeff").strip()
                    lower_name = name.lower()
                    if lower_name in seen_raw and seen_raw[lower_name] != name:
                        raise ValueError(
                            f"Case-normalization collision in package_graph_metrics.csv: "
                            f"'{seen_raw[lower_name]}' and '{name}' both map to '{lower_name}'."
                        )
                    seen_raw[lower_name] = name
                    reach = int(float(row.get("downstream_dependents_count_runtime") or 0))
                    in_deg = int(float(row.get("in_degree_runtime") or 0))
                    pr = float(row.get("pagerank_runtime") or 0.0)
                    cache[lower_name] = {
                        "package_name": name,
                        "downstream_dependents_count_runtime": reach,
                        "in_degree_runtime": in_deg,
                        "pagerank_runtime": round(pr, 6),
                        "actual_label": 1 if reach >= 8 else 0,
                        "actual_exposure_tier": (
                            "High Systemic Exposure" if reach >= 8 else "Standard / Low Exposure"
                        ),
                    }
        self.ground_truth_cache = cache
        return cache

    def validate_and_extract_features(
        self, manifest: Dict[str, Any], experiment_id: str = "E1"
    ) -> Tuple[np.ndarray, Dict[str, float], List[str]]:
        """Validate input payload and extract feature vector for the given experiment."""
        warnings: List[str] = []

        pkg_name = str(
            manifest.get("package_name")
            or manifest.get("\ufeffpackage_name")
            or manifest.get("name")
            or "custom-package"
        ).lstrip("\ufeff").strip()

        ver_str = str(manifest.get("latest_version") or manifest.get("version") or "1.0.0").strip()
        m_check = SEMVER_REGEX.match(ver_str)
        if not m_check:
            warnings.append(f"Non-standard SemVer string '{ver_str}'; parsed major version as 0.0.")

        # Input sanitization
        for k in ["direct_dependencies_count", "dev_dependencies_count", "peer_dependencies_count", "optional_dependencies_count"]:
            val = manifest.get(k)
            if val is not None and not isinstance(val, dict):
                try:
                    fval = float(val)
                    if fval < 0:
                        raise ValueError(f"Feature '{k}' cannot be negative ({val}).")
                    if fval > 500:
                        warnings.append(f"Unusually high value for '{k}' ({fval}); distribution tail.")
                except ValueError as err:
                    if "cannot be negative" in str(err):
                        raise
                    raise ValueError(f"Invalid non-numeric value for '{k}': {val}") from err

        exp_upper = experiment_id.upper()
        feature_names = EXPERIMENT_FEATURE_MAP.get(exp_upper, E1_BASELINE_FEATURES)

        # Extract features using FeatureExtractor
        feat_vals = self.feature_extractor.extract_features(exp_upper, pkg_name, manifest)
        feat_dict = {name: round(float(val), 6) for name, val in zip(feature_names, feat_vals)}
        feat_vec = np.array([feat_vals], dtype=np.float64)

        return feat_vec, feat_dict, warnings

    def predict(
        self,
        manifest: Dict[str, Any],
        experiment_id: Optional[str] = None,
        include_ground_truth: bool = True,
    ) -> ExposurePredictionOutput:
        """Execute exposure prediction for a package payload."""
        # Determine target experiment
        target_exp = (experiment_id or self.metadata.get("selected_experiment") or "E3").upper()

        # Resolve model and scaler
        model = None
        scaler = None
        threshold = 0.33
        model_name = "Gradient Boosting"

        if target_exp in ["LEGACY", "BASELINE"]:
            model = self.model
            scaler = self.preprocessor
            threshold = float(self.metadata.get("calibrated_decision_threshold") or 0.29)
            model_name = str(self.metadata.get("selected_model") or "CatBoost")
            target_exp = "E1"
        elif self.bundle and target_exp in self.bundle.get("experiments", {}):
            exp_data = self.bundle["experiments"][target_exp]
            b_name = exp_data["best_model_name"]
            model = exp_data["models"][b_name]
            scaler = exp_data["scaler"]
            threshold = float(exp_data["best_threshold"])
            model_name = b_name
        else:
            model = self.model
            scaler = self.preprocessor
            threshold = float(self.metadata.get("calibrated_decision_threshold") or 0.29)
            model_name = str(self.metadata.get("selected_model") or "CatBoost")
            target_exp = "E1"

        if model is None or scaler is None:
            raise RuntimeError("Model or preprocessor artifact is not available.")

        feat_vec, feat_dict, warnings = self.validate_and_extract_features(manifest, target_exp)
        feat_scaled = scaler.transform(feat_vec)

        # Predict calibrated probability
        prob = float(model.predict_proba(feat_scaled)[0, 1])
        pred_label = 1 if prob >= threshold else 0
        classification = (
            "HIGH SYSTEMIC EXPOSURE" if pred_label == 1 else "STANDARD / LOW EXPOSURE"
        )

        dist = abs(prob - threshold)
        if dist >= 0.25:
            confidence_tier = "High"
        elif dist >= 0.10:
            confidence_tier = "Moderate"
        else:
            confidence_tier = "Borderline"

        pkg_name = str(
            manifest.get("package_name")
            or manifest.get("\ufeffpackage_name")
            or manifest.get("name")
            or "custom-package"
        ).lstrip("\ufeff").strip()
        ver_str = str(manifest.get("latest_version") or manifest.get("version") or "1.0.0").strip()

        ground_truth_info: Optional[Dict[str, Any]] = None
        if include_ground_truth:
            gt_map = self._load_ground_truth()
            pkg_key = pkg_name.lower()
            if pkg_key in gt_map:
                actual = gt_map[pkg_key]
                act_reach = actual["downstream_dependents_count_runtime"]
                act_label = actual["actual_label"]
                match = (pred_label == act_label)
                ground_truth_info = {
                    "ground_truth_available": True,
                    "measured_downstream_reach": act_reach,
                    "measured_in_degree": actual["in_degree_runtime"],
                    "measured_pagerank": actual["pagerank_runtime"],
                    "ground_truth_label": act_label,
                    "ground_truth_exposure": actual["actual_exposure_tier"],
                    "prediction_matches_actual": match,
                    "assessment": (
                        "Correct Prediction (True Positive)" if match and pred_label == 1
                        else "Correct Prediction (True Negative)" if match and pred_label == 0
                        else "Prediction Error (False Positive)" if pred_label == 1
                        else "Prediction Error (False Negative)"
                    ),
                    "transductive_graph_position": (
                        "Package evaluated using observed runtime graph topological position."
                        if target_exp in ("E3", "E4", "E5")
                        else "Package evaluated without graph topology features."
                    ),
                }
            else:
                ground_truth_info = {
                    "ground_truth_available": False,
                    "note": f"Package '{pkg_name}' not present in the canonical 1,000 package baseline.",
                }

        limitation = (
            "Model predicts dependency-network systemic exposure (downstream dependents blast radius >= 8). "
            "It does NOT predict vulnerability presence, exploitability, or code maliciousness."
        )

        return ExposurePredictionOutput(
            package_name=pkg_name,
            latest_version=ver_str,
            predicted_label=pred_label,
            exposure_classification=classification,
            calibrated_probability=round(prob, 4),
            decision_threshold=round(threshold, 4),
            confidence_tier=confidence_tier,
            extracted_features=feat_dict,
            feature_count=len(feat_dict),
            academic_limitation=limitation,
            model_name=model_name,
            experiment_id=target_exp,
            ground_truth=ground_truth_info,
            warnings=warnings,
        )


_DEFAULT_PREDICTOR: Optional[ExposurePredictor] = None


def get_default_predictor() -> ExposurePredictor:
    """Return singleton ExposurePredictor instance."""
    global _DEFAULT_PREDICTOR
    if _DEFAULT_PREDICTOR is None:
        _DEFAULT_PREDICTOR = ExposurePredictor()
    return _DEFAULT_PREDICTOR
