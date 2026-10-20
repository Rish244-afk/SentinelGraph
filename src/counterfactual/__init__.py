"""
SentinelGraph Counterfactual Analysis Engine.
Provides causal-comparative graph intervention analysis on top of the
audited Phase 6 Simulation Engine.
"""

from src.counterfactual.counterfactual_engine import (
    CounterfactualEngine,
    CounterfactualScenario,
    CounterfactualComparisonResult,
    PackageReachDelta,
    ScenarioContrastResult,
    ReachDirection,
    run_counterfactual_analysis,
)

__all__ = [
    "CounterfactualEngine",
    "CounterfactualScenario",
    "CounterfactualComparisonResult",
    "PackageReachDelta",
    "ScenarioContrastResult",
    "ReachDirection",
    "run_counterfactual_analysis",
]
