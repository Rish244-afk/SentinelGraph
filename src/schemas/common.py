"""
Core data schemas for SentinelGraph.
Enforces strict provenance, separates graph metrics from vulnerability evidence,
and implements the mandatory 5-state query status model with defensive consistency checks.
"""
from dataclasses import dataclass, field, asdict
from enum import Enum
from typing import Optional, List, Dict, Any
from datetime import datetime, timezone


class QueryStatus(str, Enum):
    """
    Mandatory 5-state vulnerability query outcome model.
    CRITICAL: Non-matching queries must NEVER be conflated with failed/inconclusive queries.
    """
    SUCCESS_WITH_MATCHES = "SUCCESS_WITH_MATCHES"  # Query succeeded; >=1 matching advisory confirmed
    SUCCESS_NO_MATCH = "SUCCESS_NO_MATCH"          # Query succeeded; 0 matching advisories confirmed
    REQUEST_FAILED = "REQUEST_FAILED"              # HTTP error, network timeout, rate limit exceeded
    INVALID_INPUT = "INVALID_INPUT"                # Malformed package name or empty version
    INCONCLUSIVE = "INCONCLUSIVE"                  # Ambiguous version range, conflicting source records

    @property
    def is_confirmed_vulnerable(self) -> bool:
        """True ONLY when a successful query confirmed vulnerability advisories."""
        return self == QueryStatus.SUCCESS_WITH_MATCHES

    @property
    def is_confirmed_no_advisory(self) -> bool:
        """True ONLY when a successful query confirmed no advisories exist."""
        return self == QueryStatus.SUCCESS_NO_MATCH

    @property
    def is_failure_or_inconclusive(self) -> bool:
        """True if the query failed, was invalid, or was inconclusive."""
        return self in (QueryStatus.REQUEST_FAILED, QueryStatus.INVALID_INPUT, QueryStatus.INCONCLUSIVE)


class DependencyType(str, Enum):
    """npm package dependency categories."""
    DEPENDENCIES = "dependencies"
    DEV_DEPENDENCIES = "devDependencies"
    PEER_DEPENDENCIES = "peerDependencies"
    OPTIONAL_DEPENDENCIES = "optionalDependencies"


@dataclass(frozen=True)
class DependencyEdge:
    """
    Represents a directed dependency declaration: source depends on target.
    Important: declared_specifier is a semver constraint, NOT an installed version.
    """
    source_package: str
    target_package: str
    declared_specifier: str
    dependency_type: DependencyType = DependencyType.DEPENDENCIES
    source_version: Optional[str] = None
    collection_timestamp: str = field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )

    def __post_init__(self):
        if not self.source_package or not self.source_package.strip():
            raise ValueError("DependencyEdge 'source_package' must be a non-empty string.")
        if not self.target_package or not self.target_package.strip():
            raise ValueError("DependencyEdge 'target_package' must be a non-empty string.")
        if not self.declared_specifier or not self.declared_specifier.strip():
            raise ValueError("DependencyEdge 'declared_specifier' must be a non-empty string.")

    def to_dict(self) -> Dict[str, Any]:
        d = asdict(self)
        d["dependency_type"] = self.dependency_type.value
        return d


@dataclass
class PackageMetadataRecord:
    """
    Authentic package metadata collected from npm registry.
    Preserves raw declared dependency maps and publication timestamps.
    """
    name: str
    version: str
    description: Optional[str] = None
    license: Optional[str] = None
    repository_url: Optional[str] = None
    direct_dependencies: Dict[str, str] = field(default_factory=dict)
    dev_dependencies: Dict[str, str] = field(default_factory=dict)
    peer_dependencies: Dict[str, str] = field(default_factory=dict)
    optional_dependencies: Dict[str, str] = field(default_factory=dict)
    published_at: Optional[str] = None
    ingestion_timestamp: str = field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )
    data_source: str = "npm_registry"

    def __post_init__(self):
        if not self.name or not self.name.strip():
            raise ValueError("PackageMetadataRecord 'name' must be a non-empty string.")
        if not self.version or not self.version.strip():
            raise ValueError("PackageMetadataRecord 'version' must be a non-empty string.")

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


@dataclass
class VulnerabilityAdvisory:
    """Detailed security advisory associated with a package."""
    advisory_id: str                      # e.g., GHSA-xxxx-xxxx-xxxx or CVE-202X-XXXXX
    source: str                           # OSV or GITHUB_ADVISORY
    summary: str
    details: Optional[str] = None
    severity: Optional[str] = None        # CRITICAL, HIGH, MODERATE, LOW
    cvss_score: Optional[float] = None
    affected_version_ranges: List[str] = field(default_factory=list)
    fixed_versions: List[str] = field(default_factory=list)
    references: List[str] = field(default_factory=list)

    def __post_init__(self):
        if not self.advisory_id or not self.advisory_id.strip():
            raise ValueError("VulnerabilityAdvisory 'advisory_id' must be a non-empty string.")
        if not self.source or not self.source.strip():
            raise ValueError("VulnerabilityAdvisory 'source' must be a non-empty string.")

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


@dataclass
class VulnerabilityQueryResult:
    """
    Vulnerability query outcome for an observed concrete package version.
    Guarantees that query status is explicitly preserved with HTTP provenance.
    Enforces strict consistency so failed/invalid queries cannot hold contradictory findings.
    """
    package_name: str
    ecosystem: str                       # Must be lowercase 'npm'
    queried_version: str                 # Concrete observed version
    status: QueryStatus                  # One of the 5 explicit QueryStatus values
    http_status_code: Optional[int] = None
    query_timestamp: str = field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )
    advisories: List[VulnerabilityAdvisory] = field(default_factory=list)
    error_message: Optional[str] = None
    raw_response_snapshot: Optional[Dict[str, Any]] = None

    def __post_init__(self):
        # 1. Package name validation
        if not self.package_name or not self.package_name.strip():
            raise ValueError("VulnerabilityQueryResult 'package_name' must be a non-empty string.")

        # 2. Ecosystem casing: OSV returns HTTP 400 for uppercase
        if self.ecosystem != self.ecosystem.lower():
            raise ValueError(
                f"Ecosystem must be strictly lowercase (got '{self.ecosystem}'). "
                f"OSV API returns HTTP 400 for uppercase ecosystem strings."
            )

        # 3. Status consistency: SUCCESS_WITH_MATCHES requires non-empty version and >=1 advisory
        if self.status == QueryStatus.SUCCESS_WITH_MATCHES:
            if not self.queried_version or not self.queried_version.strip():
                raise ValueError("QueryStatus.SUCCESS_WITH_MATCHES requires a non-empty 'queried_version'.")
            if not self.advisories:
                raise ValueError(
                    "QueryStatus.SUCCESS_WITH_MATCHES declared, but advisories list is empty."
                )

        # 4. Status consistency: SUCCESS_NO_MATCH requires non-empty version and 0 advisories
        elif self.status == QueryStatus.SUCCESS_NO_MATCH:
            if not self.queried_version or not self.queried_version.strip():
                raise ValueError("QueryStatus.SUCCESS_NO_MATCH requires a non-empty 'queried_version'.")
            if self.advisories:
                raise ValueError(
                    "QueryStatus.SUCCESS_NO_MATCH declared, but advisories list contains records."
                )

        # 5. Status consistency: REQUEST_FAILED must NOT carry confirmed advisory findings
        elif self.status == QueryStatus.REQUEST_FAILED:
            if self.advisories:
                raise ValueError(
                    "QueryStatus.REQUEST_FAILED cannot carry confirmed advisories. "
                    "Failed queries must never represent confirmed advisory findings."
                )

        # 6. Status consistency: INVALID_INPUT must NOT carry confirmed advisory findings
        elif self.status == QueryStatus.INVALID_INPUT:
            if self.advisories:
                raise ValueError(
                    "QueryStatus.INVALID_INPUT cannot carry confirmed advisories. "
                    "Input errors must never represent confirmed advisory findings."
                )

    def to_dict(self) -> Dict[str, Any]:
        d = asdict(self)
        d["status"] = self.status.value
        d["advisories"] = [adv.to_dict() for adv in self.advisories]
        return d


@dataclass
class GraphNodeMetrics:
    """
    Structural graph properties computed on the dependency graph.
    Decoupled from vulnerability information.
    """
    package_name: str
    in_degree: int = 0                    # Number of packages directly depending on this package
    out_degree: int = 0                   # Number of packages this package directly depends on
    pagerank: float = 0.0                 # PageRank centrality score
    downstream_dependents_count: int = 0  # Total unique downstream packages reached via reverse BFS
    downstream_reach_depth: int = 0       # Maximum BFS hops reached downstream

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


@dataclass
class PackagePrioritizationRecord:
    """
    Combines structural importance, downstream impact, and verified vulnerability evidence
    into an explainable prioritization assessment.
    """
    package_name: str
    queried_version: str
    structural_metrics: GraphNodeMetrics
    vulnerability_result: VulnerabilityQueryResult
    normalized_pagerank: float = 0.0
    normalized_downstream_impact: float = 0.0
    normalized_vulnerability_severity: float = 0.0
    composite_priority_score: float = 0.0
    prioritization_rationale: str = ""

    def to_dict(self) -> Dict[str, Any]:
        d = asdict(self)
        d["structural_metrics"] = self.structural_metrics.to_dict()
        d["vulnerability_result"] = self.vulnerability_result.to_dict()
        return d
