"""
SentinelGraph API - Main Application Server.

FastAPI server exposing strictly read-only analytical endpoints for the
SentinelGraph Cybersecurity Intelligence Platform.
"""

from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from application.backend.routers import (
    about,
    graph,
    ml,
    optimization,
    overview,
    prioritization,
    project,
    security,
    simulation,
    vulnerabilities,
)

app = FastAPI(
    title="SentinelGraph API",
    description="Software Supply Chain Intelligence & Dependency Graph Analytics Platform",
    version="1.0.0",
)

# Enable CORS for local development (e.g. Vite on http://localhost:5173)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API Routers
app.include_router(overview.router)
app.include_router(graph.router)
app.include_router(vulnerabilities.router)
app.include_router(prioritization.router)
app.include_router(simulation.router)
app.include_router(optimization.router)
app.include_router(project.router)
app.include_router(about.router)
app.include_router(ml.router)
app.include_router(security.router)


@app.get("/api")
def api_root():
    return {
        "status": "ONLINE",
        "platform": "SentinelGraph Cyber Intelligence Platform",
        "version": "1.0.0",
        "baseline_commit": "2c045c9",
        "documentation": "/docs",
    }


# Static frontend mounting (if production build exists)
FRONTEND_DIST = Path(__file__).resolve().parent.parent / "frontend" / "dist"
if FRONTEND_DIST.exists():
    app.mount("/", StaticFiles(directory=str(FRONTEND_DIST), html=True), name="frontend")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("application.backend.main:app", host="127.0.0.1", port=8000, reload=True)
