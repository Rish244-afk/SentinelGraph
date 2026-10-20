"""
SentinelGraph Remediation Optimization Package.
Provides budget-constrained candidate selection, combinatorial overlap
protection, and sensitivity analysis under configurable cost models.
"""

from src.optimization.optimization_engine import (
    CandidateAction,
    CostModelType,
    MethodComparisonRecord,
    ObjectiveType,
    OptimizationSolution,
    RemediationOptimizationEngine,
    SelectedActionRecord,
    SensitivityRecord,
    SolverMethod,
    run_optimization_pipeline,
)

__all__ = [
    "CandidateAction",
    "CostModelType",
    "MethodComparisonRecord",
    "ObjectiveType",
    "OptimizationSolution",
    "RemediationOptimizationEngine",
    "SelectedActionRecord",
    "SensitivityRecord",
    "SolverMethod",
    "run_optimization_pipeline",
]
