"""
Core data schemas for SentinelGraph.
Enforces strict provenance, separates graph metrics from vulnerability evidence,
and implements the mandatory 5-state query status model with defensive consistency checks.
"""
from dataclasses import dataclass, field, asdict
from enum import Enum
from typing import Optional, List, Dict, Any, Tuple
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


def normalize_vulnerability_status(
    raw_status: Optional[str],
    default_for_missing: str = "INCONCLUSIVE",
) -> str:
    """
    Centralized normalization function mapping legacy dataset status strings
    and conceptual 5-state QueryStatus values consistently.
    
    Strict Open-World Invariant:
    A missing assessment record, failed query, or unassessed package must
    NEVER silently default to NO_KNOWN_MATCH or SUCCESS_NO_MATCH.
    """
    if raw_status is None:
        return default_for_missing
    s = str(raw_status).strip()
    if not s:
        return default_for_missing

    s_upper = s.upper()
    if s_upper in ("MATCHED_VULNERABILITY", "SUCCESS_WITH_MATCHES"):
        return "MATCHED_VULNERABILITY"
    if s_upper in ("NO_KNOWN_MATCH", "SUCCESS_NO_MATCH"):
        return "NO_KNOWN_MATCH"
    if s_upper in ("QUERY_FAILED", "REQUEST_FAILED"):
        return "QUERY_FAILED"
    if s_upper in ("INVALID_INPUT",):
        return "INVALID_INPUT"
    if s_upper in ("INCONCLUSIVE", "UNASSESSED", "UNASSESSED_EXTERNAL", "VERSION_UNRESOLVED"):
        return s_upper

    return default_for_missing


def to_query_status(
    raw_status: Optional[str],
    default_for_missing: QueryStatus = QueryStatus.INCONCLUSIVE,
) -> QueryStatus:
    """Map any raw status string to the conceptual 5-state QueryStatus enum."""
    norm = normalize_vulnerability_status(raw_status, default_for_missing=default_for_missing.value)
    mapping = {
        "MATCHED_VULNERABILITY": QueryStatus.SUCCESS_WITH_MATCHES,
        "SUCCESS_WITH_MATCHES": QueryStatus.SUCCESS_WITH_MATCHES,
        "NO_KNOWN_MATCH": QueryStatus.SUCCESS_NO_MATCH,
        "SUCCESS_NO_MATCH": QueryStatus.SUCCESS_NO_MATCH,
        "QUERY_FAILED": QueryStatus.REQUEST_FAILED,
        "REQUEST_FAILED": QueryStatus.REQUEST_FAILED,
        "INVALID_INPUT": QueryStatus.INVALID_INPUT,
        "INCONCLUSIVE": QueryStatus.INCONCLUSIVE,
        "UNASSESSED": QueryStatus.INCONCLUSIVE,
        "UNASSESSED_EXTERNAL": QueryStatus.INCONCLUSIVE,
        "VERSION_UNRESOLVED": QueryStatus.INCONCLUSIVE,
    }
    return mapping.get(norm, default_for_missing)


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


class CollectionStopReason(str, Enum):
    """Reason why dependency collection terminated."""
    TARGET_REACHED = "TARGET_REACHED"                    # Reached target number of unique packages
    QUEUE_EMPTY = "QUEUE_EMPTY"                          # All reachable dependencies within max_depth explored
    MAX_ATTEMPTS_EXHAUSTED = "MAX_ATTEMPTS_EXHAUSTED"    # Hit application-level fetch attempt limit
    MAX_TIME_EXHAUSTED = "MAX_TIME_EXHAUSTED"            # Reached maximum allowed elapsed wall-clock seconds
    MAX_BYTES_EXHAUSTED = "MAX_BYTES_EXHAUSTED"          # Total downloaded bytes exceeded budget
    QUEUE_OVERFLOW = "QUEUE_OVERFLOW"                    # Pending queue exceeded max_queue_size
    INTERRUPTED = "INTERRUPTED"                          # Explicitly cancelled or interrupted


@dataclass(frozen=True)
class CollectionBudget:
    """
    Hard collection budgets and safety bounds for large-scale ingestion.
    Prevents uncontrolled crawling, runaway memory, disk bloat, or registry ban.
    """
    max_successful_packages: int = 10000
    max_total_attempts: int = 15000
    max_queue_size: int = 50000
    max_total_bytes: int = 10 * 1024 * 1024 * 1024       # 10 GB
    max_single_response_bytes: int = 50 * 1024 * 1024    # 50 MB
    max_elapsed_seconds: float = 43200.0                 # 12 hours
    checkpoint_interval: int = 100                       # Checkpoint every N packages

    def __post_init__(self):
        if self.max_successful_packages <= 0:
            raise ValueError("CollectionBudget 'max_successful_packages' must be positive.")
        if self.max_total_attempts <= 0:
            raise ValueError("CollectionBudget 'max_total_attempts' must be positive.")
        if self.max_queue_size <= 0:
            raise ValueError("CollectionBudget 'max_queue_size' must be positive.")
        if self.max_total_bytes <= 0:
            raise ValueError("CollectionBudget 'max_total_bytes' must be positive.")
        if self.max_single_response_bytes <= 0:
            raise ValueError("CollectionBudget 'max_single_response_bytes' must be positive.")
        if self.max_elapsed_seconds <= 0:
            raise ValueError("CollectionBudget 'max_elapsed_seconds' must be positive.")
        if self.checkpoint_interval <= 0:
            raise ValueError("CollectionBudget 'checkpoint_interval' must be positive.")

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


@dataclass
class CheckpointData:
    """
    Durable, versioned checkpoint capturing collection state for safe resumption.
    Ensures crash-consistency and prevents state loss or corruption.
    """
    schema_version: str = "1.0.0"
    run_id: str = ""
    created_at: str = field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )
    config_fingerprint: str = ""
    seed_packages: List[str] = field(default_factory=list)
    max_depth: int = 1
    pending_queue: List[Tuple[str, int]] = field(default_factory=list)
    visited_packages: Dict[str, str] = field(default_factory=dict)
    completed_packages_count: int = 0
    total_attempts_count: int = 0
    total_bytes_downloaded: int = 0
    total_edges_extracted: int = 0
    stop_reason: Optional[str] = None

    def __post_init__(self):
        if not self.schema_version or not self.schema_version.strip():
            raise ValueError("CheckpointData 'schema_version' must not be empty.")
        if not self.run_id or not self.run_id.strip():
            raise ValueError("CheckpointData 'run_id' must not be empty.")

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)

    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> "CheckpointData":
        if not isinstance(data, dict):
            raise ValueError("Checkpoint data must be a dictionary.")
        ver = data.get("schema_version")
        if ver != "1.0.0":
            raise ValueError(f"Unsupported checkpoint schema_version: '{ver}'. Expected '1.0.0'.")
        run_id = data.get("run_id")
        if not run_id:
            raise ValueError("Checkpoint data missing required 'run_id'.")
        return cls(
            schema_version=data.get("schema_version", "1.0.0"),
            run_id=run_id,
            created_at=data.get("created_at", ""),
            config_fingerprint=data.get("config_fingerprint", ""),
            seed_packages=list(data.get("seed_packages", [])),
            max_depth=int(data.get("max_depth", 1)),
            pending_queue=[(item[0], int(item[1])) for item in data.get("pending_queue", [])],
            visited_packages=dict(data.get("visited_packages", {})),
            completed_packages_count=int(data.get("completed_packages_count", 0)),
            total_attempts_count=int(data.get("total_attempts_count", 0)),
            total_bytes_downloaded=int(data.get("total_bytes_downloaded", 0)),
            total_edges_extracted=int(data.get("total_edges_extracted", 0)),
            stop_reason=data.get("stop_reason"),
        )
