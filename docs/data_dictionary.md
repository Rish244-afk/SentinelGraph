# SentinelGraph — Data Dictionary

This document defines the schema, field types, constraints, and provenance for all data entities used within SentinelGraph.

---

## 1. PackageMetadataRecord (npm Registry Metadata)

Collected directly from the official npm Registry (`https://registry.npmjs.org/<package>/latest` or `/<package>`).

| Field Name | Type | Nullable | Description & Provenance |
| :--- | :--- | :--- | :--- |
| `name` | string | No | Canonical package name in the npm registry (e.g., `lodash`). |
| `version` | string | No | Concrete observed semantic version (e.g., `4.17.21`). |
| `description` | string | Yes | Textual description provided by package maintainers. |
| `license` | string | Yes | Declared SPDX license identifier (e.g., `MIT`, `Apache-2.0`). |
| `repository_url` | string | Yes | Git/VCS repository URL declared in package manifest. |
| `direct_dependencies` | map<string, string> | No | Map of direct runtime dependencies to declared semver constraints. |
| `dev_dependencies` | map<string, string> | No | Map of development dependencies to declared semver constraints. |
| `peer_dependencies` | map<string, string> | No | Map of peer dependencies to declared semver constraints. |
| `optional_dependencies`| map<string, string> | No | Map of optional dependencies to declared semver constraints. |
| `published_at` | string (ISO 8601) | Yes | Timestamp of package version publication. |
| `ingestion_timestamp` | string (ISO 8601) | No | UTC timestamp when SentinelGraph collected this record. |
| `data_source` | string | No | Source identifier (default: `npm_registry`). |

---

## 2. DependencyEdge (Directed Graph Edge)

Represents a declared dependency relationship between packages.

* **Graph Semantics:** Directed edge $A \to B$ indicates that package $A$ declared a dependency on package $B$.

| Field Name | Type | Nullable | Description & Constraints |
| :--- | :--- | :--- | :--- |
| `source_package` | string | No | Package declaring the dependency (caller / consumer). |
| `source_version` | string | Yes | Specific version of the source package, if versioned graph. |
| `target_package` | string | No | Package depended upon (callee / supplier). |
| `declared_specifier` | string | No | Raw declared semver range string (e.g. `^4.17.15`, `~1.2.0`). **Not an installed version.** |
| `dependency_type` | string (enum) | No | One of: `dependencies`, `devDependencies`, `peerDependencies`, `optionalDependencies`. |
| `collection_timestamp`| string (ISO 8601)| No | UTC timestamp when edge was extracted. |

---

## 3. VulnerabilityQueryResult (OSV / Security Advisories)

Represents the outcome of querying known vulnerability databases for an observed package version.

| Field Name | Type | Nullable | Description & Constraints |
| :--- | :--- | :--- | :--- |
| `package_name` | string | No | Queried package name. |
| `ecosystem` | string | No | Ecosystem identifier. **Must strictly be lowercase `"npm"`**. |
| `queried_version` | string | No | Concrete observed semantic version queried. |
| `status` | string (enum) | No | One of the 5 explicit states: `SUCCESS_WITH_MATCHES`, `SUCCESS_NO_MATCH`, `REQUEST_FAILED`, `INVALID_INPUT`, `INCONCLUSIVE`. |
| `http_status_code` | integer | Yes | Exact HTTP status code returned by the API (e.g., 200, 400, 404, 500). |
| `query_timestamp` | string (ISO 8601) | No | UTC timestamp of query execution. |
| `advisories` | list<VulnerabilityAdvisory> | No | List of matched advisory objects (empty if no match). |
| `error_message` | string | Yes | Captured error or exception message if query was unsuccessful. |
| `raw_response_snapshot`| json / dict | Yes | Exact raw JSON response preserved for scientific auditability. |

---

## 4. GraphNodeMetrics (Structural Graph Features)

Structural network metrics derived purely from topology without vulnerability contamination.

| Field Name | Type | Description |
| :--- | :--- | :--- |
| `package_name` | string | Canonical package identifier. |
| `in_degree` | integer | Count of direct incoming edges (packages directly depending on this package). |
| `out_degree` | integer | Count of direct outgoing edges (packages this package depends upon). |
| `pagerank` | float | PageRank centrality score ($d=0.85$). |
| `downstream_dependents_count` | integer | Total unique reachable nodes discovered via reverse BFS (strictly excluding the source node itself). |
| `downstream_reach_depth` | integer | Maximum BFS hop distance reached in the reverse graph. |

---

## 5. PackagePrioritizationRecord (Explainable Prioritization)

Unified record synthesizing structural importance, downstream blast radius, and vulnerability evidence.

| Field Name | Type | Description |
| :--- | :--- | :--- |
| `package_name` | string | Canonical package identifier. |
| `queried_version` | string | Concrete observed version evaluated. |
| `structural_metrics` | GraphNodeMetrics | Sub-object containing structural metrics. |
| `vulnerability_result`| VulnerabilityQueryResult| Sub-object containing vulnerability query outcome. |
| `normalized_pagerank`| float [0.0, 1.0] | Legacy min-max scaled PageRank score (distinct from Phase 4.2 tie-aware fractional percentile rank `M4 = m4_pagerank_pct_score` used in `M5` and `M7`). |
| `normalized_downstream_impact` | float [0.0, 1.0] | Legacy min-max scaled downstream reach count (distinct from Phase 4.2 tie-aware fractional percentile rank `M3 = m3_downstream_reach_pct_score` used in `M5` and `M7`). |
| `normalized_vulnerability_severity`| float [0.0, 1.0] | Quantified advisory severity (Critical=1.0, High=0.75, Mod=0.5, Low=0.25, None=0.0). |
| `composite_priority_score` | float [0.0, 1.0] | Linear combination of normalized features weighted by config weights. |
| `prioritization_rationale` | string | Human-readable attribution string explaining the primary risk drivers. |
