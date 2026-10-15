# SentinelGraph — Architecture Documentation

This document describes the pipeline architecture, technology choices, directory design, and execution flow of SentinelGraph.

---

## 1. Pipeline Overview

The SentinelGraph system processes open-source dependency data through an end-to-end multi-stage pipeline:

```mermaid
flowchart TD
    subgraph S1["Stage 1: Ingestion & Provenance"]
        NPM["npm Registry API"] -->|Raw JSON| INGEST["npm Ingestion Engine"]
        INGEST -->|Write| RAW_NPM["data/raw/npm/"]
    end

    subgraph S2["Stage 2: Vulnerability Intelligence"]
        OSV["OSV API (npm)"] -->|5-State Query| VULN["Vulnerability Ingestion Engine"]
        GH["GitHub Advisories (Optional Token)"] -.->|Enrichment| VULN
        VULN -->|Write| RAW_OSV["data/raw/vulnerabilities/"]
    end

    subgraph S3["Stage 3: Normalization & Schema"]
        RAW_NPM --> NORM["Data Validation & Normalization"]
        RAW_OSV --> NORM
        NORM -->|Clean Tables| PROC["data/processed/"]
    end

    subgraph S4["Stage 4: Dependency Graph Analytics"]
        PROC --> GRAPH["Directed Graph Construction"]
        GRAPH --> PR["PageRank Centrality"]
        GRAPH --> DEG["In/Out Degree Distribution"]
        GRAPH --> BFS["Reverse BFS (Downstream Reach)"]
    end

    subgraph S5["Stage 5: Explainable Prioritization & Evaluation"]
        PR --> PRIO["Explainable Package Prioritization"]
        DEG --> PRIO
        BFS --> PRIO
        PROC --> PRIO
        PRIO --> SIM["Simulation & Counterfactuals"]
        PRIO --> OPT["Remediation Optimization"]
        SIM --> RES["results/tables/ & results/figures/"]
        OPT --> RES
    end
```

---

## 2. Technology Stack & Design Principles

* **Language:** Python 3.11+
* **Environment:** Isolated virtual environment at `E:\SentinelGraph\.venv`
* **Graph Modeling:** Directed Multigraph/DiGraph ($A \to B$ indicates $A$ declares dependency on $B$)
* **Data Processing & Analytics Engine:**
  - **PySpark:** Scalable distributed DataFrame transformations, edge-list projections, degree aggregations, and PageRank analytics. `[Status: Planned / Implementation Target: Phase 5]`
  - **NetworkX:** Deterministic validation engine for small-scale verification, unit tests, and cycle detection. `[Status: Planned / Implementation Target: Phase 5]`
* **Storage Layers:**
  - `data/raw/`: Immutable source snapshots preserving full HTTP provenance.
  - `data/processed/`: Normalized Parquet / CSV datasets conforming to the Data Dictionary.
  - `results/`: Tabular outputs, comparison matrices, and high-resolution visualizations.
* **Security & Confidentiality:** Zero API keys, passwords, or personal access tokens are stored in configuration or code. All optional credentials are read strictly from environment variables (`GITHUB_TOKEN`).
