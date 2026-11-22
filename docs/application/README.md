# SentinelGraph — Software Supply Chain Intelligence Application

**Application Version:** 1.0.0  
**Target Milestone:** `2c045c9 — feat(milestone): complete SentinelGraph core pipeline, analytical datasets, and validation suite`  
**Architecture:** Python FastAPI Backend + React 18 TypeScript Frontend + Three.js 3D Force Graph  
**Visual Theme:** Dark Cyber Command Center (Near-black `#050811`, Cyan `#06B6D4`, Violet `#8B5CF6`)

---

## 1. Overview & Architecture

SentinelGraph is an end-to-end cyber-intelligence platform turning large-scale npm dependency graph analytics into an interactive, visual decision-support tool. It is designed for software supply chain risk analysts, security researchers, and final-year academic viva presentations.

### Architecture Highlights
- **FastAPI Analytical Backend (`application/backend/`):** Exposes 100% read-only endpoints directly serving frozen precomputed datasets (`dataset_bundle/processed/`) and NetworkX GraphML models. Zero mutating pipelines are invoked.
- **React + TypeScript Frontend (`application/frontend/`):** Single-page application built with Vite and Tailwind/Cyberpunk CSS. Includes a 3D interactive WebGL force-directed dependency universe with Three.js.
- **Unified Single-Port Deployment:** FastAPI automatically serves the compiled frontend assets from `application/frontend/dist` on `http://127.0.0.1:8000/`.

---

## 2. Quickstart & Local Launch Instructions (Windows)

### Prerequisites
- Python 3.11+ installed with virtual environment at `.venv`
- Node.js v20+ / v24+ (only required if modifying the frontend)

### Option A: Launch Unified Application (Recommended)
Run the backend with Uvicorn. The compiled frontend will be served automatically on the root URL:

```powershell
cd E:\SentinelGraph
.\.venv\Scripts\python.exe -m uvicorn application.backend.main:app --host 127.0.0.1 --port 8000
```

Open your browser to:
- **Application UI:** [http://127.0.0.1:8000/](http://127.0.0.1:8000/)
- **Interactive Swagger API Docs:** [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
- **API Status Endpoint:** [http://127.0.0.1:8000/api](http://127.0.0.1:8000/api)

---

### Option B: Development Mode (Split Frontend / Backend)
For active frontend development with hot-module replacement (HMR):

**Terminal 1 (Backend API):**
```powershell
cd E:\SentinelGraph
.\.venv\Scripts\python.exe -m uvicorn application.backend.main:app --host 127.0.0.1 --port 8000 --reload
```

**Terminal 2 (Frontend Dev Server):**
```powershell
cd E:\SentinelGraph\application\frontend
npm run dev
```
Open your browser to [http://localhost:5173/](http://localhost:5173/). API requests to `/api/*` are automatically proxied to port 8000.

---

## 3. Application Screens & Capabilities

### Screen 1: Command Center (`/overview`)
- **Key Metrics:** 1,000 canonical packages, 2,223 runtime directed edges, 14,733 all-declaration edges, 98.5% giant connected component.
- **Status Breakdown:** 6 `MATCHED_VULNERABILITY` (0.6%), 994 `NO_KNOWN_MATCH` (99.2%), 2 `QUERY_FAILED` (0.2%).
- **Backbone Packages:** Live tables of top 5 PageRank centrality hubs and top 5 direct dependent packages.
- **Integrity Notice:** Explicit warning that `NO_KNOWN_MATCH` does not prove a package is safe or vulnerability-free.

### Screen 2: 3D Dependency Universe (`/graph3d`)
- **Interactive 3D Canvas:** Three.js force-directed graph rendering real nodes and links.
- **Controls:** Orbit drag rotation, mouse wheel zoom, search autocomplete, node hover tooltips, and click-to-inspect drawer.
- **Visual Distinction:** Crimson nodes denote verified OSV advisory matches (`hoek`, `ammo`, etc.); violet denotes high-centrality hubs; cyan denotes standard packages.
- **Orientation:** Directed edges `A -> B` denote that Package A declares a dependency on Package B.
- **2D Fallback:** Instant toggle to a high-density 2D tabular view.

### Screen 3: Vulnerability Intelligence (`/vulnerabilities`)
- **6 Positive Matches Spotlight:** Dedicated interactive drawer for `hoek`, `ammo`, `hapi`, `node-forge`, `urllib`, `request` with advisory summaries, CVE aliases, and trajectory narratives.
- **Search & Filter:** Search by package name, filter by status (`MATCHED_VULNERABILITY`, `NO_KNOWN_MATCH`, `QUERY_FAILED`).
- **Dynamic M7 Alpha Slider:** Adjusting $\alpha \in [0.0, 1.0]$ recalculates the hybrid risk score $M7 = \alpha \cdot M1 + (1-\alpha) \cdot M5$ dynamically.
- **Export:** Export filtered views directly to CSV.

### Screen 4: What-If Simulation Lab (`/simulation`)
- **15 Validated Scenarios:** Inspect precomputed node removals (`SCEN_NODE_HOEK`, `SCEN_NODE_CHALK`, etc.) and edge severances.
- **Metric Shifts:** Compare pre- and post-intervention graph nodes, edges, giant component sizes, and downstream reaches.
- **Affected Packages Table:** Detailed table showing reachability deltas ($\Delta \text{Reach}$) for all impacted downstream nodes.

### Screen 5: Remediation Optimization Explorer (`/optimization`)
- **16 Optimization Solutions:** Explore exact ILP, greedy heuristic, and M7 ranking solutions across budgets and cost models (`UNIFORM` vs `COMPLEXITY`).
- **Funded Actions:** Detailed table of remediation targets, costs, and standalone reach mitigations.
- **Pareto Curve:** Tabular view of diminishing marginal returns as budget expands.

### Screen 6: Methodology & About (`/about`)
- Comprehensive documentation of graph edge direction, mathematical definitions for models M1 through M8, assessment statuses, and academic limitations.

---

## 4. Automated Testing

To run the backend test suite:
```powershell
cd E:\SentinelGraph
.\.venv\Scripts\pytest.exe application\backend\tests\test_api.py -v
```

All 15 tests execute in $<4$ seconds, verifying API status codes, schema consistency, exact positive match counts, simulation scenario results, and error handling.
