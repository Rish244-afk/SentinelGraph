# SentinelGraph Phase 13.4 — Design & Codebase Audit Report

**Audit Date:** 2026-10-20  
**Repository:** `E:\SentinelGraph`  
**Milestone Baseline:** `2c045c9`  
**Evaluator:** SentinelGraph Product Engineering Team  

---

## 1. Executive Summary & Problem Diagnosis

While the SentinelGraph application has achieved full functional data connectivity across all research artifacts (FastAPI backend, React/TypeScript frontend, 15/15 passing tests, Three.js 3D graph visualization, and 21/21 verified baseline hashes), the existing user interface suffers from stylistic and architectural shortcomings that detract from its academic and professional credibility.

Specifically, the UI was designed around stereotypical "cyberpunk / hacker console" tropes:
- Excessive neon cyan and violet glow borders on almost every card.
- Monospace font (`JetBrains Mono`) applied universally to standard headings, buttons, and descriptive paragraphs.
- Monotonous dark boxes with identical visual weights, resulting in a flat information hierarchy.
- Repetitive KPI metrics displayed multiple times across tabs without progressive disclosure.
- Static "Read-Only Mode" badges that imply the system is frozen rather than communicating active local computational capabilities.
- Lack of genuine on-the-fly interactive workflows: simulations were restricted to 15 pre-rendered CSV scenario rows, with no capability for the user to select an arbitrary package, simulate its removal, and see real-time topological blast radius deltas.
- No project import workflow: unable to evaluate external user `package.json` files against the canonical dependency graph.

**Core Goal:** Transform SentinelGraph into an authoritative, enterprise-grade software supply-chain risk intelligence platform (comparable in design dignity to Wiz, Snyk, Datadog Security, and Sonatype) combining restrained aesthetics, clear hierarchy, and genuine interactive graph computation.

---

## 2. Component-by-Component Design & Code Audit

### 2.1 Design Tokens & CSS Architecture (`cyberpunk.css`)
- **Issue:** Named `cyberpunk.css`, relying heavily on saturated cyan (`#06B6D4`), violet (`#8B5CF6`), and bright neon glows (`box-shadow: 0 0 14px rgba(6, 182, 212, 0.25)`).
- **Typography:** Overuse of uppercase `font-mono tracking-wider` on body text, subtitles, table headers, and buttons. This creates visual fatigue and reduces legibility for academic and operational evaluators.
- **Remedy:** Migrate to a modern enterprise design system (`enterprise.css` / refined design tokens):
  - Deep obsidian and charcoal surfaces (`#0B0F17`, `#111827`, `#1F2937`, `#374151`) with refined 1px borders (`rgba(255, 255, 255, 0.08)`).
  - Clean primary accent (refined slate-blue/indigo `#3B82F6` / `#6366F1`) and subtle cyan highlights.
  - Rose/red strictly reserved for confirmed positive vulnerability matches and critical alerts.
  - Amber reserved for warnings and inconclusive outcomes (`QUERY_FAILED`).
  - Emerald strictly reserved for genuine operational health or confirmed mitigations.
  - Sans-serif (`Plus Jakarta Sans`) for all UI labels, headings, body text, and buttons. Monospace (`JetBrains Mono`) strictly reserved for package names, versions, hashes, and mathematical formulas.

### 2.2 Shell & Navigation (`App.tsx`)
- **Issue:** The fixed desktop sidebar and header use high-contrast cyan borders and static labels. The badge "Read-Only Mode" suggests the application cannot calculate anything, even though the backend possesses a full NetworkX graph engine.
- **Remedy:**
  - Modernize the navigation bar with understated icons, clear active states, and refined typography.
  - Replace the "Read-Only Mode" badge with dynamic capability indicators: `Local Analysis: Ready`, `External Advisory Lookup: Available (Bounded)`.
  - Expand navigation to accommodate the new interactive workflows:
    1. **Overview (Command Center)**
    2. **Dependency Graph (3D / 2D Scientific Explorer)**
    3. **Risk Prioritization & Advisories (Dynamic α-Slider)**
    4. **Interactive What-If Simulator (On-The-Fly Graph Modeling)**
    5. **Project Package Analyzer (Import `package.json`)**
    6. **Remediation & Optimization (Pareto Tradeoffs)**
    7. **Research Methodology & Integrity (Formal Specifications)**

### 2.3 Command Center (`CommandCenter.tsx`)
- **Issue:** 4 large KPI cards followed by repeated text. Flat visual rhythm; lack of immediate actionable launchpads into deeper workflows.
- **Remedy:**
  - Provide a high-value dataset summary (1,000 canonical packages, 2,223 runtime edges, 6 positive matches, 994 no known matches, 2 query failures).
  - Clear, proportional assessment distribution breakdown.
  - Quick action launcher cards ("Launch Interactive Simulator", "Upload Project Manifest", "Explore 3D Graph", "Analyze Risk Scores").
  - Concise scientific integrity mandate with clean visual hierarchy.

### 2.4 3D Dependency Universe (`GraphUniverse3D.tsx`)
- **Issue:** Visual presentation currently has bright colored nodes that can feel chaotic; camera controls and neighborhood filters need to be streamlined.
- **Remedy:**
  - Refine node palette: subtle slate nodes for standard packages, indigo/cyan for high-degree hubs, rose for verified vulnerable nodes.
  - Subdued edge rendering so the graph structure is legible without visual clutter.
  - One-click neighborhood focus (highlight direct dependencies and direct dependents).
  - Deterministic layout preservation with smooth camera reset.
  - Fully functional 2D tabular fallback.

### 2.5 What-If Simulation Lab (`SimulationLab.tsx` -> `InteractiveSimulator.tsx`)
- **Issue:** Currently displays ONLY 15 precomputed static scenarios from CSV files. The user cannot input their own package or edge, nor can they run an arbitrary simulation.
- **Remedy:**
  - Implement a **Real-Time Interactive Graph Simulation Engine**:
    - Backend endpoint: `POST /api/simulation/run` accepting `{ "graph_view": "runtime_induced", "action_type": "REMOVE_NODE" | "REMOVE_EDGE", "target": "package_name" | "source->target" }`.
    - Backend executes simulation on an in-memory `DiGraph.copy()`.
    - Computes exact topological deltas: $\Delta$ nodes, $\Delta$ edges, $\Delta$ WCC, $\Delta$ reach, and lists all affected downstream packages.
    - Frontend provides package search, action selector, one-click execution, and before/after comparison tables.
    - Preserves precomputed baseline scenario library for historical reference.

### 2.6 Vulnerability Intelligence & External Advisory Lookup
- **Issue:** The user cannot query Google's live OSV database for an arbitrary package version; all data was purely historical.
- **Remedy:**
  - Add **External Live Advisory Lookup**:
    - Backend endpoint: `POST /api/vulnerabilities/live-lookup` that queries the official Google OSV API (`https://api.osv.dev/v1/query`) with a strict 6.0s timeout.
    - Formats returned CVE/GHSA advisories.
    - Cleanly distinguishes live external lookups from the frozen 2026 historical research baseline.
    - Maintains the interactive $\alpha$-slider for dynamic M7 recalculation.

### 2.7 Project Package Analyzer (New Interactive Workflow)
- **Issue:** No way for a user to test their own application or third-party `package.json` against the SentinelGraph knowledge base.
- **Remedy:**
  - Build **Project Package Analyzer**:
    - Backend endpoint: `POST /api/project/analyze` accepting `package.json` JSON text or file upload.
    - Parses runtime dependencies and `devDependencies`.
    - Cross-references packages against SentinelGraph's 1,000-package canonical database.
    - Flags direct and transitive vulnerability matches (e.g., if the user imports `urllib: "2.38.0"` or `request: "2.88.2"`).
    - Computes total attack surface exposure score.
    - Completely in-memory, zero filesystem storage of user uploads.

---

## 3. Technical Safeguards & Baseline Preservation

1. **Frozen Dataset Immutability:** All 21 core baseline CSVs, GraphML files, manifests, and precomputed simulation/optimization results under `dataset_bundle/processed/` must remain untouched. All 21 SHA-256 hashes must be verified bit-for-bit before and after implementation.
2. **Read-Only / In-Memory Execution:** All live simulations and project analyses must execute strictly on memory copies (`nx.DiGraph.copy()`) or temporary data structures.
3. **No Unsafe Execution:** Never execute uploaded code or run `npm install`. Only parse JSON syntax.
4. **Git Hygiene:** No git commits, no git staging, no git pushes. Master branch remains on commit `2c045c9`.

---

## 4. Next Steps for Implementation

1. **Backend Extensions:**
   - Add `POST /api/simulation/run` in `application/backend/routers/simulation.py`.
   - Add `POST /api/vulnerabilities/live-lookup` in `application/backend/routers/vulnerabilities.py`.
   - Add `application/backend/routers/project.py` with `POST /api/project/analyze`.
   - Register the router in `application/backend/main.py`.
   - Write unit tests in `application/backend/tests/test_api.py`.
2. **Frontend Styling & Design Tokens:**
   - Update `application/frontend/src/styles/cyberpunk.css` with clean enterprise styling tokens, muted charcoal backgrounds, subtle borders, and professional sans-serif typography.
3. **Frontend Workflow Components:**
   - Update `CommandCenter.tsx` with refined metrics and action launchers.
   - Build `InteractiveSimulator.tsx` (live on-the-fly simulation + precomputed scenario library).
   - Build `ProjectAnalyzer.tsx` (upload/paste `package.json` with dependency vulnerability matching).
   - Update `VulnerabilityIntelligence.tsx` with the live OSV lookup tool.
   - Update `App.tsx` shell, navigation, and capability indicators.
4. **Build, Test & Visual Verification:**
   - Run backend pytest suite (all tests passing).
   - Run frontend Vite build (zero errors).
   - Verify SHA-256 baseline hashes.
   - Capture headless Chrome screenshots across desktop and mobile.
   - Write `validation/phase13/phase13_4_implementation_report.md`.
