import React, { useEffect, useState } from "react";
import { api } from "../services/api";
import { BookOpen, GitFork, ShieldCheck, HelpCircle, Layers, FileCode, CheckCircle2, ArrowRight } from "lucide-react";

interface MethodologyAboutProps {
  onNavigateTab?: (tab: string) => void;
}

export const MethodologyAbout: React.FC<MethodologyAboutProps> = ({ onNavigateTab }) => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    api.getAbout().then((res) => setData(res));
  }, []);

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Banner */}
      <div className="border-b border-[#E2E8F0] pb-4">
        <h2 className="text-xl font-bold tracking-tight text-[#172033] flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-600" />
          Research Methodology &amp; Architectural Specification
        </h2>
        <p className="text-xs text-[#667085] mt-1">
          Formal academic foundations, graph orientation conventions, scoring algorithms, and scientific limitations
        </p>
      </div>

      {/* Grid: Graph Conventions & Assessment Statuses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Graph Conventions */}
        <div className="glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2.5">
            <GitFork className="w-4 h-4 text-indigo-600" />
            <h3 className="text-xs font-mono font-bold text-[#172033] uppercase tracking-wider">
              Graph Direction &amp; Topological Conventions
            </h3>
          </div>

          <div className="space-y-3 text-xs leading-relaxed text-[#475569]">
            <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200/80 font-mono">
              <strong className="text-indigo-950 font-bold">Edge Direction (A ──► B):</strong>
              <div className="my-2 p-2 rounded-lg bg-white border border-indigo-200/60 text-[11px] text-center text-indigo-700 font-semibold shadow-2xs">
                Package A [Consumer / Caller] ────► Package B [Dependency / Library]
              </div>
              <p className="text-indigo-900 font-normal">
                A directed edge from Package A to Package B denotes that <em>Package A declares a dependency on Package B</em>.
              </p>
            </div>

            <ul className="space-y-2 list-disc list-inside text-[#64748B] font-mono text-[11px]">
              <li>
                <strong className="text-[#172033]">In-Degree (N_in):</strong> Count of packages declaring a direct dependency on this package. Directly measures immediate blast radius.
              </li>
              <li>
                <strong className="text-[#172033]">Out-Degree (N_out):</strong> Count of packages this package depends upon. Measures inherited transitive attack surface.
              </li>
              <li>
                <strong className="text-[#172033]">PageRank:</strong> Power-iteration centrality measuring how recursive structural authority concentrates in this package.
              </li>
              <li>
                <strong className="text-[#172033]">Downstream Reach:</strong> Total unique packages reachable in the reverse dependency graph (full cascading blast radius).
              </li>
            </ul>

            {onNavigateTab && (
              <button
                onClick={() => onNavigateTab("graph3d")}
                className="text-xs font-mono text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 pt-1 font-semibold"
              >
                Inspect Topological Graph in 3D Universe →
              </button>
            )}
          </div>
        </div>

        {/* Assessment Statuses */}
        <div className="glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2.5">
            <ShieldCheck className="w-4 h-4 text-red-600" />
            <h3 className="text-xs font-mono font-bold text-[#172033] uppercase tracking-wider">
              Vulnerability Assessment Semantics
            </h3>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-xl bg-red-50/70 border border-red-200">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-red-800">MATCHED_VULNERABILITY (n=6)</span>
                <span className="badge badge-threat text-[9px]">Verified Threat</span>
              </div>
              <p className="text-[11px] text-red-950 mt-1 leading-relaxed">
                Exact semantic version matched an active, non-withdrawn Google OSV advisory. Verified packages: <code className="text-red-700 font-bold bg-white px-1 py-0.5 rounded border border-red-200">hoek</code>, <code className="text-red-700 font-bold bg-white px-1 py-0.5 rounded border border-red-200">ammo</code>, <code className="text-red-700 font-bold bg-white px-1 py-0.5 rounded border border-red-200">hapi</code>, <code className="text-red-700 font-bold bg-white px-1 py-0.5 rounded border border-red-200">node-forge</code>, <code className="text-red-700 font-bold bg-white px-1 py-0.5 rounded border border-red-200">urllib</code>, <code className="text-red-700 font-bold bg-white px-1 py-0.5 rounded border border-red-200">request</code>.
              </p>
              {onNavigateTab && (
                <button
                  onClick={() => onNavigateTab("vulnerabilities")}
                  className="mt-2 text-xs font-mono text-red-700 hover:underline flex items-center gap-1 font-semibold"
                >
                  View 6 Positives in Vulnerability Analysis →
                </button>
              )}
            </div>

            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <span className="font-mono font-bold text-[#172033]">NO_KNOWN_MATCH (n=994)</span>
              <p className="text-[11px] text-[#667085] mt-1 leading-relaxed">
                No matching advisory found in OSV feeds for this version. <em className="text-[#172033] font-medium">Crucially, absence of advisory evidence is NOT proof of security.</em>
              </p>
            </div>

            <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200">
              <span className="font-mono font-bold text-amber-900">QUERY_FAILED (n=2)</span>
              <p className="text-[11px] text-amber-900 mt-1 leading-relaxed">
                Metadata collection from npm registry failed (<code className="text-amber-800 font-semibold bg-white px-1 py-0.5 rounded border border-amber-200">@types/inquirer</code>, <code className="text-amber-800 font-semibold bg-white px-1 py-0.5 rounded border border-amber-200">inquirer</code>). Strictly segregated from negative outcomes.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Prioritization Models M1 - M8 Table */}
      <div className="glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-600" />
            <h3 className="text-xs font-mono font-bold text-[#172033] uppercase tracking-wider">
              Risk Prioritization Models (M1 through M8)
            </h3>
          </div>
          {onNavigateTab && (
            <button
              onClick={() => onNavigateTab("vulnerabilities")}
              className="text-xs font-mono text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 font-semibold"
            >
              Interactive α-Slider &amp; Model Comparison →
            </button>
          )}
        </div>

        <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
          <table className="cyber-table">
            <thead>
              <tr>
                <th>Model ID</th>
                <th>Model Designation</th>
                <th>Mathematical Formulation</th>
                <th>Academic Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-mono font-bold text-[#172033]">M1</td>
                <td className="font-mono text-xs text-[#475569] font-medium">Maximum OSV Severity</td>
                <td className="font-mono text-xs text-indigo-700 font-semibold">max(MappedSeverity(a)) ∈ [0.0, 1.0]</td>
                <td className="text-xs text-[#667085]">Traditional CVE/OSV advisory triage ranking</td>
              </tr>
              <tr>
                <td className="font-mono font-bold text-[#172033]">M2</td>
                <td className="font-mono text-xs text-[#475569] font-medium">Runtime PageRank Percentile</td>
                <td className="font-mono text-xs text-indigo-700 font-semibold">PctRank(PageRank_runtime)</td>
                <td className="text-xs text-[#667085]">Pure graph centrality triage</td>
              </tr>
              <tr>
                <td className="font-mono font-bold text-[#172033]">M3</td>
                <td className="font-mono text-xs text-[#475569] font-medium">Runtime In-Degree Percentile</td>
                <td className="font-mono text-xs text-indigo-700 font-semibold">PctRank(InDegree_runtime)</td>
                <td className="text-xs text-[#667085]">Direct popularity triage</td>
              </tr>
              <tr>
                <td className="font-mono font-bold text-[#172033]">M4</td>
                <td className="font-mono text-xs text-[#475569] font-medium">Runtime Downstream Reach</td>
                <td className="font-mono text-xs text-indigo-700 font-semibold">PctRank(DownstreamReach_runtime)</td>
                <td className="text-xs text-[#667085]">Full transitive blast radius</td>
              </tr>
              <tr>
                <td className="font-mono font-bold text-[#172033]">M5</td>
                <td className="font-mono text-xs text-[#475569] font-medium">Composite Exposure Baseline</td>
                <td className="font-mono text-xs text-indigo-700 font-semibold">(M2 + M3 + M4) / 3</td>
                <td className="text-xs text-[#667085]">Equal-weighted average of PR, In-Degree, and Reach percentiles</td>
              </tr>
              <tr>
                <td className="font-mono font-bold text-[#172033]">M6</td>
                <td className="font-mono text-xs text-[#475569] font-medium">Gated Remediation Multiplier</td>
                <td className="font-mono text-xs text-red-600 font-semibold">S_vuln · (1 + S_graph)</td>
                <td className="text-xs text-[#667085]">Zeroes unlabelled nodes; graph structure breaks ties among confirmed flaws</td>
              </tr>
              <tr>
                <td className="font-mono font-bold text-[#172033]">M7</td>
                <td className="font-mono text-xs text-[#475569] font-medium">Additive Hybrid Model</td>
                <td className="font-mono text-xs text-indigo-700 font-semibold">α·S_vuln + (1 - α)·S_graph</td>
                <td className="text-xs text-[#667085]">Additive hybrid (default α = 0.5) for proactive attack-surface monitoring</td>
              </tr>
              <tr>
                <td className="font-mono font-bold text-[#172033]">M8</td>
                <td className="font-mono text-xs text-[#475569] font-medium">All-Declarations Sensitivity</td>
                <td className="font-mono text-xs text-indigo-700 font-semibold">S_vuln · (1 + S_graph_all)</td>
                <td className="text-xs text-[#667085]">Sensitivity variant testing dev/peer/optional dependency distortion</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Scientific Limitations & Academic Integrity */}
      <div className="glass-panel p-5 space-y-3 border-l-4 border-l-amber-600 bg-white border border-[#E2E8F0] shadow-sm">
        <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2.5">
          <HelpCircle className="w-4 h-4 text-amber-600" />
          <h3 className="text-xs font-mono font-bold text-[#172033] uppercase tracking-wider">
            Scientific Limitations &amp; Boundary Disclosures
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#475569] leading-relaxed">
          <div className="space-y-1">
            <strong className="text-amber-900 font-mono">1. Open-World Graph Truncation:</strong>
            <p className="text-[#667085]">
              Dependencies pointing outside the canonical 1,000 package population are modeled as boundary leaves in induced views.
            </p>
          </div>
          <div className="space-y-1">
            <strong className="text-amber-900 font-mono">2. Static Package-Level Topologies:</strong>
            <p className="text-[#667085]">
              SentinelGraph evaluates package manifest declarations, not dynamic execution call-trees or dead-code elimination.
            </p>
          </div>
          <div className="space-y-1">
            <strong className="text-amber-900 font-mono">3. No Zero-Day Synthesis:</strong>
            <p className="text-[#667085]">
              The platform matches published advisories (CVE/GHSA) and measures structural exposure; it does not claim zero-day forecasting.
            </p>
          </div>
          <div className="space-y-1">
            <strong className="text-amber-900 font-mono">4. Hypothetical Remediation Heuristics:</strong>
            <p className="text-[#667085]">
              Simulations and optimization actions represent mathematical graph state transitions, not verified production code refactorings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
