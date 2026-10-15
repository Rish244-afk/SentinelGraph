# SentinelGraph — Scientific Dataset Design (10,000-Package Target)

**Document Version:** 1.0.0  
**Status:** Approved Architecture Specification  
**Project:** SentinelGraph (Big Data Analytics for Software Supply Chain Risk)  
**Workspace:** `E:\SentinelGraph`  
**Dataset Path:** `E:\SentinelGraph\data\raw\npm\`  

---

## 1. Metric Definition: What the Target of 10,000 Counts

In SentinelGraph, the target metric of **10,000** is strictly defined as:
> **10,000 unique, successfully ingested `PackageMetadataRecord` entities collected from the official npm Registry.**

### Explicit Exclusions from the Target Count
1. **Application-Level HTTP Attempts:** The target does *not* count total HTTP attempts. Because of transient network errors, rate limits, and server-side 503 retries, total HTTP attempts will generally exceed 10,000. Conversely, if packages are already cached locally from previous bounded runs, attempts will be lower.
2. **Failed or Missing Packages:** Requests resulting in HTTP 404 (`NOT_FOUND`), HTTP 429 (`RATE_LIMITED`), HTTP 5xx (`SERVER_ERROR`), network timeouts, or malformed JSON do **not** increment the completed package count. They are recorded separately in `failures` and `status_counts`.
3. **Dependency Edges:** The target does *not* count directed edges ($A \to B$). In the npm ecosystem, an average package declares between 5 and 15 direct runtime dependencies; a dataset of 10,000 packages is estimated to yield **50,000 to 120,000+ directed dependency edges**.
4. **Historical Versions:** The target counts unique *package namespaces*, not the Cartesian product of all historical releases for each package. For each package, the full raw packument is preserved on disk, and the canonical metadata record is resolved against `dist-tags.latest` (or an explicit target version).

---

## 2. Reproducible Package Selection & Candidate Source

### A. Selection Methodology
To ensure scientific reproducibility and avoid selection bias toward toy or unmaintained libraries, SentinelGraph employs a **hybrid stratified seed + bounded BFS expansion** strategy.

```mermaid
flowchart TD
    subgraph SeedLayer ["Stratified Seed Selection (Top Ecosystem Libraries)"]
        S1["Web Frameworks & Servers<br/>(express, next, koa, fastify, nest)"]
        S2["Core Utilities & State<br/>(lodash, ramda, rxjs, chalk, debug)"]
        S3["Build Tools & Compilers<br/>(webpack, vite, esbuild, babel, rollup)"]
        S4["Security & Authentication<br/>(jsonwebtoken, bcrypt, helmet, passport)"]
        S5["Network & Data Access<br/>(axios, got, mongoose, pg, redis)"]
    end

    subgraph ExpansionLayer ["Controlled BFS Crawl (Volume E:)"]
        Queue["Persistent BFS Queue<br/>(queue_checkpoint.json)"]
        Filter["Visited Set & Cycle Deduplication"]
        Fetch["npm Client (Pacing, Backoff, Chunked Read)"]
    end

    subgraph StorageLayer ["Durable Provenance"]
        Raw["Raw JSON Packuments<br/>(data/raw/npm/packages/*.json)"]
        Manifest["Deterministic Manifest<br/>(manifest.json with SHA-256)"]
    end

    S1 & S2 & S3 & S4 & S5 --> Queue
    Queue --> Filter --> Fetch --> Raw
    Raw --> Manifest
```

### B. Functional Stratification Pillars
The candidate seed list of 250 packages is drawn from the npm Registry's highest-dependent packages, categorized across five functional pillars:
1. **Web Application Frameworks & HTTP Servers:** Foundation of modern web backends (`express`, `koa`, `fastify`, `next`, `@nestjs/core`, `hapi`).
2. **Utilities, Collections & CLI Interfaces:** Foundational runtime tools (`lodash`, `underscore`, `chalk`, `commander`, `yargs`, `debug`, `semver`, `uuid`).
3. **Build Pipelines, Bundlers & Transpilers:** Infrastructure and developer tooling (`webpack`, `vite`, `esbuild`, `@babel/core`, `rollup`, `postcss`, `typescript`).
4. **Authentication, Cryptography & Security:** High-impact vulnerability targets (`jsonwebtoken`, `bcrypt`, `crypto-js`, `helmet`, `cors`, `passport`).
5. **Database Drivers & HTTP Clients:** External boundary interfaces (`axios`, `got`, `node-fetch`, `mongoose`, `pg`, `mysql2`, `redis`).

### C. Scientific Disclaimer Regarding BFS Reachability
> [!IMPORTANT]
> The dependency graph of open-source packages is an empirical network. It is mathematically invalid to *guarantee* that BFS starting from an initial seed list of $N$ packages will terminate at exactly 10,000 unique packages at a fixed depth $D$ without empirical validation.
>
> If the BFS queue empties (`QUEUE_EMPTY`) prior to reaching 10,000 packages (due to shallow dependency trees or isolated components), the collection orchestrator halts safely, records `QUEUE_EMPTY`, and awaits supplementary seeds rather than manufacturing fake synthetic nodes.

---

## 3. Ontological Distinctions: Graph Entities & Dependencies

To preserve scientific precision, SentinelGraph strictly distinguishes four foundational entities:

| Entity Name | Mathematical Notation | Concrete Example | Definition & Semantic Meaning |
|:---|:---|:---|:---|
| **Package Name** | $P \in \mathcal{P}$ | `"express"`, `"@angular/core"` | The unique namespace identifier registered on the npm registry. Includes scoped package notation with `@`. |
| **Package-Version Record** | $P@V \in \mathcal{V}$ | `"express@4.18.2"` | An immutable, published release of package $P$ with semver version $V$. Associated with specific publication timestamps and license declarations. |
| **Declared Dependency Edge** | $P_A \xrightarrow{\text{range}} P_B$ | `express` $\xrightarrow{\text{"^1.3.8"}}` `accepts` | A static declaration inside `package.json` indicating that $P_A$ requires a version of $P_B$ satisfying semver constraint `range`. **Not** an installed version. |
| **Resolved Dependency Edge** | $P_A@V_A \to P_B@V_B$ | `express@4.18.2` $\to$ `accepts@1.3.8` | A concrete runtime link where constraint `range` is resolved to a specific concrete version $V_B$ via lockfile resolution or registry `latest` tag. |

### Version Constraint Representation
- Declared dependencies are stored as `DependencyEdge` objects with `declared_specifier`.
- Ranges follow semver semantics:
  - Caret ranges (`^1.2.3` $\iff$ `>=1.2.3 <2.0.0`)
  - Tilde ranges (`~1.2.3` $\iff$ `>=1.2.3 <1.3.0`)
  - Inequality ranges (`>=2.0.0 <3.5.0`)
  - Wildcard ranges (`*`, `latest`)
- Dependency categories are partitioned into distinct `DependencyType` enums:
  - `DEPENDENCIES` (Production runtime dependencies — included in primary attack surface graph)
  - `DEV_DEPENDENCIES` (Build/test dependencies — excluded by default to avoid non-production graph inflation)
  - `PEER_DEPENDENCIES` (Host environment requirements)
  - `OPTIONAL_DEPENDENCIES` (Conditional feature requirements)

---

## 4. Anomaly Reporting & Graph Resilience

### A. Cycle Avoidance & Resolution
- The dependency graph of npm packages contains directed cycles (e.g. mutual dependencies or circular optional/peer requirements, $A \to B \to A$).
- **Handling:**
  - The collector checks `visited: Dict[str, str]` before popping any package from the queue.
  - If package $B$ declares dependency $A$, and $A$ was already visited, the directed edge $B \to A$ is recorded in `edges`, but $A$ is **not** re-enqueued.
  - This guarantees complete cycle termination and preserves the true cyclic topology in the extracted edge list without infinite loops.

### B. Missing & Unreachable Packages (HTTP 404)
- Packages may be unpublished, deleted, or misnamed in declared dependencies.
- **Handling:**
  - Returns `NpmFetchStatus.NOT_FOUND`.
  - Appends record to `summary.failures` and logs to `data/raw/npm/collection_log.jsonl`.
  - Never synthesized or fabricated as an empty metadata record.

### C. Rate Limits & Transient Failures (HTTP 429 / 5xx / Timeouts)
- If transient errors persist beyond `max_retries=3`:
  - Returns explicit error status (`RATE_LIMITED`, `SERVER_ERROR`, `TIMEOUT`).
  - Recorded in `failures` list with HTTP code and error message.
  - Application-level attempt count increments; completed package count does **not** increment.

---

## 5. Linkage to Vulnerability Data (OSV & GitHub Advisories)

In subsequent phases (Phase 3 & 4), the collected dependency graph will be joined against vulnerability databases.

```mermaid
sequenceDiagram
    participant Graph as Dependency Graph (PackageMetadataRecord)
    participant Engine as Vulnerability Query Engine
    participant OSV as OSV.dev REST API (/v1/query)

    Graph->>Engine: Concrete version identity (e.g. "express@4.18.2")
    Note over Engine: Strict lowercase ecosystem: "npm"
    Engine->>OSV: POST {"package": {"name": "express", "ecosystem": "npm"}, "version": "4.18.2"}
    OSV-->>Engine: 200 OK {"vulns": [...]} or {}
    Engine->>Engine: Match against QueryStatus (5-state model)
    Engine-->>Graph: Link VulnerabilityQueryResult to Node
```

### Key Linkage Rules
1. **Strict Lowercase Ecosystem:** OSV requires `ecosystem: "npm"`. Uppercase `"NPM"` returns HTTP 400 (diagnosed in Phase 0 audit).
2. **5-State Query Model:**
   - `SUCCESS_WITH_MATCHES`: Confirmed vulnerable with $\ge 1$ security advisory.
   - `SUCCESS_NO_MATCH`: Confirmed non-vulnerable (query succeeded, 0 advisories).
   - `REQUEST_FAILED`: Network error, rate limit, or HTTP 5xx. **Never** treated as non-vulnerable.
   - `INVALID_INPUT`: Malformed package name or empty version.
   - `INCONCLUSIVE`: Conflicting source records or ambiguous version.
3. **Advisory Fields:** Links `GHSA-xxxx` and `CVE-xxxx` identifiers, CVSS v3.x vector scores, severity tiers (`CRITICAL`, `HIGH`, `MODERATE`, `LOW`), and affected version ranges.

---

## 6. Acceptance Criteria for Collection Completion

The 10,000-package collection phase can only be designated as **COMPLETE** when all following evidence criteria are satisfied:

1. **Target Verification:** Exactly 10,000 unique `PackageMetadataRecord`s written to disk under `E:\SentinelGraph\data\raw\npm\packages/`.
2. **Checkpoint State:** `checkpoint.json` exists, is valid JSON, and records `stop_reason: "TARGET_REACHED"`.
3. **Cryptographic Manifest:** `manifest.json` generated containing exactly 10,000 package file entries, each with an independently recomputed SHA-256 hash matching disk contents with 0 mismatches.
4. **Header Sanitization:** Automated audit confirms 0 occurrences of `set-cookie`, `cookie`, `authorization`, or credential patterns in `collection_log.jsonl`.
5. **Git Repository Hygiene:** Git working directory remains clean; no raw JSON files staged or tracked in Git index.
6. **No Silent Conflation:** 0 failed or incomplete requests represented as successful package ingestions.
