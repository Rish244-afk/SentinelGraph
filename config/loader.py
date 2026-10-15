"""
Configuration loader, path resolver, and schema validator for SentinelGraph.
Validates mandatory sections, key types, and values with actionable error messages.
"""
import os
from pathlib import Path
from typing import Any, Dict
import yaml


def get_project_root() -> Path:
    """Returns the absolute Path to the SentinelGraph project root directory."""
    return Path(__file__).resolve().parent.parent


VALID_LOG_LEVELS = {"DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"}


def validate_config(raw: Dict[str, Any]) -> None:
    """
    Validates mandatory sections, required keys, and value types in SentinelGraph configuration.
    Raises ValueError with an actionable message if validation fails.
    """
    if not isinstance(raw, dict):
        raise ValueError("Configuration root must be a YAML dictionary")

    # 1. Mandatory Top-Level Sections
    required_sections = [
        "project", "storage", "logging", "ingestion",
        "vulnerability", "graph", "prioritization", "remediation"
    ]
    for section in required_sections:
        if section not in raw or not isinstance(raw[section], dict):
            raise ValueError(
                f"Missing or invalid mandatory configuration section: '{section}'. "
                f"Expected a dictionary."
            )

    # 2. Project Section Validation
    proj = raw["project"]
    if not proj.get("name") or not isinstance(proj.get("name"), str):
        raise ValueError("Configuration 'project.name' must be a non-empty string.")
    if not proj.get("version") or not isinstance(proj.get("version"), str):
        raise ValueError("Configuration 'project.version' must be a non-empty string.")

    # 3. Storage Section Validation
    st = raw["storage"]
    required_storage_keys = [
        "raw_data_dir", "processed_data_dir", "results_tables_dir",
        "results_figures_dir", "logs_dir"
    ]
    for k in required_storage_keys:
        if not st.get(k) or not isinstance(st.get(k), str):
            raise ValueError(f"Configuration 'storage.{k}' must be a non-empty path string.")

    # 4. Logging Section Validation
    log_cfg = raw["logging"]
    level = str(log_cfg.get("level", "")).upper()
    if level not in VALID_LOG_LEVELS:
        raise ValueError(
            f"Invalid 'logging.level': '{log_cfg.get('level')}'. "
            f"Must be one of {sorted(VALID_LOG_LEVELS)}."
        )
    if not log_cfg.get("log_file") or not isinstance(log_cfg.get("log_file"), str):
        raise ValueError("Configuration 'logging.log_file' must be a non-empty string.")

    # 5. Ingestion Section Validation
    ing = raw["ingestion"]
    npm_reg = ing.get("npm_registry")
    if not isinstance(npm_reg, dict):
        raise ValueError("Configuration 'ingestion.npm_registry' must be a dictionary.")
    if not npm_reg.get("base_url") or not str(npm_reg.get("base_url")).startswith("http"):
        raise ValueError("Configuration 'ingestion.npm_registry.base_url' must be a valid HTTP(S) URL.")
    timeout = npm_reg.get("timeout_seconds")
    if not isinstance(timeout, (int, float)) or timeout <= 0:
        raise ValueError(f"Configuration 'ingestion.npm_registry.timeout_seconds' must be positive, got {timeout}.")

    # Validate optional safety budget fields if present
    budget_keys = [
        "max_single_response_bytes", "max_total_bytes",
        "max_total_attempts", "max_queue_size", "checkpoint_interval"
    ]
    for bk in budget_keys:
        if bk in npm_reg:
            val = npm_reg[bk]
            if not isinstance(val, int) or val <= 0:
                raise ValueError(f"Configuration 'ingestion.npm_registry.{bk}' must be a positive integer, got {val}.")
    if "max_elapsed_seconds" in npm_reg:
        val = npm_reg["max_elapsed_seconds"]
        if not isinstance(val, (int, float)) or val <= 0:
            raise ValueError(f"Configuration 'ingestion.npm_registry.max_elapsed_seconds' must be positive, got {val}.")

    # 6. Vulnerability Section Validation
    vuln = raw["vulnerability"]
    osv = vuln.get("osv")
    if not isinstance(osv, dict):
        raise ValueError("Configuration 'vulnerability.osv' must be a dictionary.")
    ecosystem = osv.get("ecosystem")
    if ecosystem != "npm":
        raise ValueError(
            f"Configuration 'vulnerability.osv.ecosystem' must be strictly lowercase 'npm', "
            f"got '{ecosystem}'."
        )

    # 7. Graph Section Validation
    gr = raw["graph"]
    pr = gr.get("pagerank")
    if not isinstance(pr, dict):
        raise ValueError("Configuration 'graph.pagerank' must be a dictionary.")
    damping = pr.get("damping_factor")
    if not isinstance(damping, (int, float)) or not (0.0 < damping < 1.0):
        raise ValueError(
            f"Configuration 'graph.pagerank.damping_factor' must be a float between 0.0 and 1.0, "
            f"got {damping}."
        )

    # 8. Prioritization Section Validation
    prio = raw["prioritization"]
    weights = prio.get("weights")
    if not isinstance(weights, dict) or not weights:
        raise ValueError("Configuration 'prioritization.weights' must be a non-empty dictionary.")

    # 9. Remediation Section Validation
    rem = raw["remediation"]
    budget = rem.get("knapsack_budget_default")
    if not isinstance(budget, int) or budget <= 0:
        raise ValueError(
            f"Configuration 'remediation.knapsack_budget_default' must be a positive integer, "
            f"got {budget}."
        )


class SentinelGraphConfig:
    """Encapsulates SentinelGraph configuration parameters with path resolution."""

    def __init__(self, raw_config: Dict[str, Any], root_dir: Path):
        self._raw = raw_config
        self.root_dir = root_dir

    @property
    def project(self) -> Dict[str, Any]:
        return self._raw.get("project", {})

    @property
    def storage(self) -> Dict[str, Path]:
        st = self._raw.get("storage", {})
        return {
            k: (self.root_dir / v).resolve()
            for k, v in st.items()
        }

    @property
    def logging(self) -> Dict[str, Any]:
        log_cfg = dict(self._raw.get("logging", {}))
        if "log_file" in log_cfg:
            log_cfg["log_file"] = str(self.root_dir / log_cfg["log_file"])
        if "json_log_file" in log_cfg:
            log_cfg["json_log_file"] = str(self.root_dir / log_cfg["json_log_file"])
        return log_cfg

    @property
    def ingestion(self) -> Dict[str, Any]:
        return self._raw.get("ingestion", {})

    @property
    def vulnerability(self) -> Dict[str, Any]:
        return self._raw.get("vulnerability", {})

    @property
    def graph(self) -> Dict[str, Any]:
        return self._raw.get("graph", {})

    @property
    def prioritization(self) -> Dict[str, Any]:
        return self._raw.get("prioritization", {})

    @property
    def remediation(self) -> Dict[str, Any]:
        """Provides access to remediation parameters (e.g., knapsack budget)."""
        return self._raw.get("remediation", {})

    def get_raw(self) -> Dict[str, Any]:
        return self._raw


def load_config(config_path: str = None) -> SentinelGraphConfig:
    """
    Loads, validates YAML configuration and returns a SentinelGraphConfig instance.
    If config_path is None, defaults to config/config.yaml under project root.
    """
    root = get_project_root()
    if config_path is None:
        target_path = root / "config" / "config.yaml"
    else:
        target_path = Path(config_path)
        if not target_path.is_absolute():
            target_path = root / target_path

    if not target_path.exists():
        raise FileNotFoundError(f"Configuration file not found at: {target_path}")

    with open(target_path, "r", encoding="utf-8") as f:
        data = yaml.safe_load(f)

    if not isinstance(data, dict):
        raise ValueError(f"Invalid YAML structure in {target_path}: expected dictionary root")

    # Perform mandatory validation
    validate_config(data)

    return SentinelGraphConfig(data, root)
