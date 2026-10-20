"""
SentinelGraph Simulation Package (Phase 6.0).

Exposes the dependency simulation engine, scenario models, and exception classes.
"""

from src.simulation.simulation_engine import (
    DependencySimulationEngine,
    ScenarioDefinition,
    ScenarioType,
    GraphStateMetrics,
    ScenarioDelta,
    AffectedNodeRecord,
    SimulationScenarioResult,
    SimulationError,
    NodeNotFoundError,
    EdgeNotFoundError,
    InvalidScenarioError,
)

__all__ = [
    "DependencySimulationEngine",
    "ScenarioDefinition",
    "ScenarioType",
    "GraphStateMetrics",
    "ScenarioDelta",
    "AffectedNodeRecord",
    "SimulationScenarioResult",
    "SimulationError",
    "NodeNotFoundError",
    "EdgeNotFoundError",
    "InvalidScenarioError",
]
