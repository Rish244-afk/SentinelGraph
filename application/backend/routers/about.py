"""
SentinelGraph API - About & Methodology Router.
"""

from fastapi import APIRouter

router = APIRouter(prefix="/api/about", tags=["About & Methodology"])


@router.get("")
def get_about_methodology():
    return {
        "project_title": "SentinelGraph: Software Supply Chain Intelligence",
        "description": (
            "Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization. "
            "A comprehensive research framework and cyber-intelligence platform evaluating npm dependency network topologies."
        ),
        "milestone_baseline": "2c045c9 (Committed Core Pipeline, Baseline Datasets & Validation Suite)",
        "population_scope": {
            "canonical_sample": "1,000 highly ranked npm package versions collected from npm registry dist-tags.latest.",
            "dependency_types": "Runtime dependencies (production induced view) and full manifest declarations.",
            "vulnerability_source": "Google Open Source Vulnerabilities (OSV) database (npm ecosystem advisories).",
        },
        "graph_conventions": {
            "edge_orientation": "A -> B denotes: Package A declares a dependency on Package B (A relies on B).",
            "in_degree": "Number of packages directly declaring a dependency on this package (direct blast radius / popularity).",
            "out_degree": "Number of direct dependencies required by this package (attack surface inheritance).",
            "downstream_reach": "Total transitive packages in the reverse dependency graph that depend on this package.",
        },
        "assessment_statuses": {
            "MATCHED_VULNERABILITY": "Exact semantic version match against an active, non-withdrawn OSV advisory range (6 canonical packages).",
            "NO_KNOWN_MATCH": "No matching advisory found in the ingested OSV feeds (994 canonical packages). Does NOT imply proven security.",
            "QUERY_FAILED": "Registry metadata acquisition failed during collection (2 packages: @types/inquirer, inquirer).",
            "INCONCLUSIVE": "Advisory range could not be deterministically evaluated (0 packages in baseline).",
        },
        "prioritization_models": [
            {"id": "M1", "name": "Maximum OSV Severity", "formula": "max OSV advisory mapped severity: S_vuln(v) = max w_sev(a) in [0.0, 1.0]."},
            {"id": "M2", "name": "Runtime PageRank Percentile", "formula": "Percentile-ranked runtime PageRank: PctRank(PR_runtime(v))."},
            {"id": "M3", "name": "Runtime In-Degree Percentile", "formula": "Percentile-ranked runtime distinct in-degree: PctRank(k_in,runtime(v))."},
            {"id": "M4", "name": "Runtime Downstream Reach Percentile", "formula": "Percentile-ranked runtime transitive downstream reach: PctRank(R_down,runtime(v))."},
            {"id": "M5", "name": "Composite Exposure Baseline", "formula": "Equal-weighted average of M2, M3, and M4: (M2 + M3 + M4) / 3."},
            {"id": "M6", "name": "Gated Remediation Triage Multiplier", "formula": "S_vuln * (1 + S_graph). Zero for packages without confirmed advisories; graph breaks ties."},
            {"id": "M7", "name": "Additive Attack-Surface Hybrid", "formula": "alpha * S_vuln + (1 - alpha) * S_graph (default alpha = 0.5). Additive hybrid for proactive posture monitoring."},
            {"id": "M8", "name": "All-Declarations Sensitivity Model", "formula": "All-declarations sensitivity variant using all-edge graph metrics: S_vuln * (1 + S_graph_all)."},
        ],
        "research_limitations": [
            "Open-world truncation: Dependencies outside the 1,000 seed population are treated as boundary leaves in induced views.",
            "Absence of evidence != evidence of absence: Unmatched packages may contain undiscovered or unpublished vulnerabilities.",
            "Static topology: Graph models represent package-level declaration graphs, not function-level call graphs.",
            "No zero-day prediction: SentinelGraph identifies topological exposure and matches known advisories; it does not synthesize zero-days.",
        ],
    }
