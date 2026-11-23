"""SentinelGraph Production Exposure Predictor.

Executes inference using the serialized best model and fitted preprocessor.
Predicts graph-derived high/low exposure from package manifest metadata.
Supports input validation, feature contract verification, calibrated probability,
and empirical comparison against ground-truth graph measurements.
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

logger = logging.getLogger("sentinelgraph.ml.exposure_predictor")

PERMITTED_FEATURES: List[str] = [
    "direct_dependencies_count",
    "dev_dependencies_count",
    "peer_dependencies_count",
    "optional_dependencies_count",
    "total_dependencies_count",
    "dev_to_direct_ratio",
    "is_scoped",
    "version_major",
    "is_pre_release",
    "name_length",
    "has_hyphen",
]


@dataclass
class ExposurePredictionOutput:
    """Standardized output structure for an exposure prediction."""
    package_name: str
    latest_version: str
    predicted_label: int  # 1 for high exposure, 0 for standard/low exposure
    exposure_classification: str  # "HIGH SYSTEMIC EXPOSURE" or "STANDARD / LOW EXPOSURE"
    calibrated_probability: float  # P(exposure >= 8)
    decision_threshold: float  # e.g. 0.29
    confidence_tier: str  # "High", "Moderate", "Borderline"
    extracted_features: Dict[str, float]
    academic_limitation: str
    model_name: str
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
        self.ground_truth_cache: Optional[Dict[str, Dict[str, Any]]] = None

        self._load_artifacts()

    def _load_artifacts(self) -> None:
        """Load serialized model, preprocessor, and metadata from disk."""
        model_file = self.artifacts_dir / "best_model.joblib"
        prep_file = self.artifacts_dir / "preprocessor.joblib"
        meta_file = self.artifacts_dir / "model_metadata.json"
        schema_file = self.artifacts_dir / "feature_schema.json"

        if not model_file.exists():
            raise FileNotFoundError(f"Serialized model artifact not found at: {model_file}")
        if not prep_file.exists():
            raise FileNotFoundError(f"Preprocessor artifact not found at: {prep_file}")

        self.model = joblib.load(model_file)
        self.preprocessor = joblib.load(prep_file)

        if meta_file.exists():
            with open(meta_file, "r", encoding="utf-8") as f:
                self.metadata = json.load(f)
        if schema_file.exists():
            with open(schema_file, "r", encoding="utf-8") as f:
                self.schema = json.load(f)

        logger.info("Successfully loaded ML model and preprocessor from %s", self.artifacts_dir)

    def _load_ground_truth(self) -> Dict[str, Dict[str, Any]]:
        """Lazily load canonical package graph metrics for empirical ground-truth comparison."""
        if self.ground_truth_cache is not None:
            return self.ground_truth_cache

        gm_file = self.data_dir / "package_graph_metrics.csv"
        cache: Dict[str, Dict[str, Any]] = {}
        if gm_file.exists():
            with open(gm_file, "r", encoding="utf-8") as f:
                reader = csv.DictReader(f)
                first_col = reader.fieldnames[0] if reader.fieldnames else "package_name"
                for row in reader:
                    name = row[first_col].lstrip("\ufeff").strip()
                    reach = int(float(row.get("downstream_dependents_count_runtime") or 0))
                    in_deg = int(float(row.get("in_degree_runtime") or 0))
                    pr = float(row.get("pagerank_runtime") or 0.0)
                    cache[name] = {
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
        self, manifest: Dict[str, Any]
    ) -> Tuple[np.ndarray, Dict[str, float], List[str]]:
        """Validate input manifest dict and extract the 11 feature values.

        Raises:
            ValueError: If input structure contains negative values or invalid types.
        """
        warnings: List[str] = []

        # Parse package name
        pkg_name = str(
            manifest.get("package_name")
            or manifest.get("\ufeffpackage_name")
            or manifest.get("name")
            or "unknown-package"
        ).lstrip("\ufeff").strip()
        is_scoped = 1.0 if pkg_name.startswith("@") else 0.0

        # Parse version
        ver_str = str(manifest.get("latest_version") or manifest.get("version") or "1.0.0").strip()
        m = re.match(r"^(\d+)", ver_str)
        if m:
            version_major = float(m.group(1))
        else:
            version_major = 0.0
            warnings.append(f"Non-standard SemVer string '{ver_str}'; parsed major version as 0.0.")

        is_pre_release = 1.0 if version_major == 0.0 else 0.0
        name_length = float(len(pkg_name))
        has_hyphen = 1.0 if "-" in pkg_name else 0.0

        # Helper to parse dependency counts from either dict or integer/float
        def parse_dep_count(field_key: str, fallback_key: str) -> float:
            val = manifest.get(field_key)
            if val is None:
                val = manifest.get(fallback_key)
            if val is None:
                return 0.0
            if isinstance(val, dict):
                return float(len(val))
            try:
                numeric_val = float(val)
                if numeric_val < 0:
                    raise ValueError(f"Dependency count for '{field_key}' cannot be negative ({val}).")
                if numeric_val > 500:
                    warnings.append(
                        f"Unusually high dependency count for '{field_key}' ({numeric_val}); input is in outer distribution tail."
                    )
                return numeric_val
            except (TypeError, ValueError) as err:
                if "cannot be negative" in str(err):
                    raise
                raise ValueError(f"Invalid non-numeric value for '{field_key}': {val}") from err

        direct = parse_dep_count("direct_dependencies_count", "dependencies")
        dev = parse_dep_count("dev_dependencies_count", "devDependencies")
        peer = parse_dep_count("peer_dependencies_count", "peerDependencies")
        optional = parse_dep_count("optional_dependencies_count", "optionalDependencies")

        total = direct + dev + peer + optional
        dev_ratio = dev / (direct + 1.0)

        feat_dict: Dict[str, float] = {
            "direct_dependencies_count": direct,
            "dev_dependencies_count": dev,
            "peer_dependencies_count": peer,
            "optional_dependencies_count": optional,
            "total_dependencies_count": total,
            "dev_to_direct_ratio": round(dev_ratio, 4),
            "is_scoped": is_scoped,
            "version_major": version_major,
            "is_pre_release": is_pre_release,
            "name_length": name_length,
            "has_hyphen": has_hyphen,
        }

        # Vector in exact schema order
        feat_vec = np.array([[feat_dict[k] for k in PERMITTED_FEATURES]], dtype=np.float64)
        return feat_vec, feat_dict, warnings

    def predict(
        self, manifest: Dict[str, Any], include_ground_truth: bool = True
    ) -> ExposurePredictionOutput:
        """Execute full prediction pipeline for a package manifest."""
        if self.model is None or self.preprocessor is None:
            raise RuntimeError("Model or preprocessor artifact is not loaded.")

        feat_vec, feat_dict, warnings = self.validate_and_extract_features(manifest)

        # Scale features using fitted MaxAbsScaler
        feat_scaled = self.preprocessor.transform(feat_vec)

        # Predict calibrated probability
        prob = float(self.model.predict_proba(feat_scaled)[0, 1])

        # Retrieve calibrated decision threshold (default to 0.29)
        threshold = float(self.metadata.get("calibrated_decision_threshold") or 0.29)

        pred_label = 1 if prob >= threshold else 0
        classification = (
            "HIGH SYSTEMIC EXPOSURE" if pred_label == 1 else "STANDARD / LOW EXPOSURE"
        )

        # Confidence tier calculation
        dist_from_threshold = abs(prob - threshold)
        if dist_from_threshold >= 0.25:
            confidence_tier = "High"
        elif dist_from_threshold >= 0.10:
            confidence_tier = "Moderate"
        else:
            confidence_tier = "Borderline"

        pkg_name = str(
            manifest.get("package_name")
            or manifest.get("\ufeffpackage_name")
            or manifest.get("name")
            or "unknown-package"
        ).lstrip("\ufeff").strip()
        version_str = str(manifest.get("latest_version") or manifest.get("version") or "1.0.0").strip()
        model_name = str(self.metadata.get("selected_model") or "CatBoost")

        # Ground truth comparison if available
        gt_info: Optional[Dict[str, Any]] = None
        if include_ground_truth:
            gt_data = self._load_ground_truth()
            if pkg_name in gt_data:
                actual = gt_data[pkg_name]
                matches = (pred_label == actual["actual_label"])
                gt_info = {
                    "ground_truth_available": True,
                    "measured_downstream_reach": actual["downstream_dependents_count_runtime"],
                    "measured_in_degree": actual["in_degree_runtime"],
                    "measured_pagerank": actual["pagerank_runtime"],
                    "ground_truth_label": actual["actual_label"],
                    "ground_truth_exposure": actual["actual_exposure_tier"],
                    "prediction_matches_actual": matches,
                    "assessment": (
                        "MATCH (True Positive)" if matches and pred_label == 1
                        else "MATCH (True Negative)" if matches and pred_label == 0
                        else "DISCREPANCY (False Positive: Predicted High, Actual Low)" if pred_label == 1
                        else "DISCREPANCY (False Negative: Predicted Low, Actual High)"
                    ),
                }
            else:
                gt_info = {
                    "ground_truth_available": False,
                    "note": (
                        f"Package '{pkg_name}' was not present in the canonical 1,000 package graph; "
                        f"empirical network measurement is unavailable."
                    ),
                }

        limitation_desc = (
            "Predicts structural ecosystem exposure prominence (downstream dependent reach >= 8 in the verified "
            "runtime graph) from manifest metadata. This prediction reflects graph centrality and blast-radius potential, "
            "NOT code vulnerability or CVE presence."
        )

        return ExposurePredictionOutput(
            package_name=pkg_name,
            latest_version=version_str,
            predicted_label=pred_label,
            exposure_classification=classification,
            calibrated_probability=round(prob, 4),
            decision_threshold=round(threshold, 2),
            confidence_tier=confidence_tier,
            extracted_features=feat_dict,
            academic_limitation=limitation_desc,
            model_name=model_name,
            ground_truth=gt_info,
            warnings=warnings,
        )


_default_predictor: Optional[ExposurePredictor] = None


def get_default_predictor() -> ExposurePredictor:
    """Return singleton instance of ExposurePredictor."""
    global _default_predictor
    if _default_predictor is None:
        _default_predictor = ExposurePredictor()
    return _default_predictor
