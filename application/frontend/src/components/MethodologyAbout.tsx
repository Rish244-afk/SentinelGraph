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
      <div className="border-b border-white/5 pb-3">
        <h2 className="text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-cyan-400" />
          RESEARCH METHODOLOGY &amp; ARCHITECTURAL SPECIFICATION
        </h2>
        <p className="text-xs text-slate-400">
          Formal academic foundations, graph orientation conventions, scoring algorithms, and scientific limitations
        </p>
      </div>

      {/* Grid: Graph Conventions & Assessment Statuses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Graph Conventions */}
        <div className="glass-panel p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2.5">
            <GitFork className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Graph Direction &amp; Topological Conventions
            </h3>
          </div>

          <div className="space-y-3 text-xs leading-relaxed text-slate-300">
            <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/30 font-mono">
              <strong className="text-cyan-300">Edge Direction (A -&gt; B):</strong>
              <div className="my-2 p-2 rounded bg-[#060911] border border-white/5 text-[11px] text-center text-cyan-400">
                Package A [Consumer / Caller] ────► Package B [Dependency / Library]
              </div>
              <p className="text-slate-300">
                A directed edge from Package A to Package B denotes that <em>Package A declares a dependency on Package B</em>.
              </p>
            </div>

            <ul className="space-y-2 list-disc list-inside text-slate-400 font-mono text-[11px]">
              <li>
                <strong className="text-slate-200">In-Degree (N_in):</strong> Count of packages declaring a direct dependency on this package. Directly measures immediate blast radius.
              </li>
              <li>
                <strong className="text-slate-200">Out-Degree (N_out):</strong> Count of packages this package depends upon. Measures inherited transitive attack surface.
              </li>
              <li>
                <strong className="text-slate-200">PageRank:</strong> Power-iteration centrality measuring how recursive structural authority concentrates in this package.
              </li>
              <li>
                <strong className="text-slate-200">Downstream Reach:</strong> Total unique packages reachable in the reverse dependency graph (full cascading blast radius).
              </li>
            </ul>

            {onNavigateTab && (
              <button
                onClick={() => onNavigateTab("graph3d")}
                className="text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1 pt-1"
              >
                Inspect Topological Graph in 3D Universe →
              </button>
            )}
          </div>
        </div>

        {/* Assessment Statuses */}
        <div className="glass-panel p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2.5">
            <ShieldCheck className="w-4 h-4 text-rose-400" />
            <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Vulnerability Assessment Semantics
            </h3>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/25">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-rose-400">MATCHED_VULNERABILITY (n=6)</span>
                <span className="badge badge-threat text-[9px]">Verified Threat</span>
              </div>
              <p className="text-[11px] text-slate-300 mt-1">
                Exact semantic version matched an active, non-withdrawn Google OSV advisory. Verified packages: <code className="text-rose-300">hoek</code>, <code className="text-rose-300">ammo</code>, <code className="text-rose-300">hapi</code>, <code className="text-rose-300">node-forge</code>, <code className="text-rose-300">urllib</code>, <code className="text-rose-300">request</code>.
              </p>
              {onNavigateTab && (
                <button
                  onClick={() => onNavigateTab("vulnerabilities")}
                  className="mt-2 text-xs font-mono text-rose-300 hover:underline flex items-center gap-1 font-semibold"
                >
                  View 6 Positives in Vulnerability Intel →
                </button>
              )}
            </div>

            <div className="p-3 rounded-lg bg-slate-800/40 border border-white/5">
              <span className="font-mono font-bold text-slate-300">NO_KNOWN_MATCH (n=994)</span>
              <p className="text-[11px] text-slate-400 mt-1">
                No matching advisory found in OSV feeds for this version. <em>Crucially, absence of advisory evidence is NOT proof of security.</em>
              </p>
            </div>

            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/25">
              <span className="font-mono font-bold text-amber-400">QUERY_FAILED (n=2)</span>
              <p className="text-[11px] text-slate-300 mt-1">
                Metadata collection from npm registry failed (<code className="text-amber-300">@types/inquirer</code>, <code className="text-amber-300">inquirer</code>). Strictly segregated from negative outcomes.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Prioritization Models M1 - M8 Table */}
      <div className="glass-panel p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2.5">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-violet-400" />
            <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Risk Prioritization Models (M1 through M8)
            </h3>
          </div>
          {onNavigateTab && (
            <button
              onClick={() => onNavigateTab("vulnerabilities")}
              className="text-xs font-mono text-violet-400 hover:underline flex items-center gap-1"
            >
              Interactive α-Slider &amp; Model Comparison →
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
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
                <td className="font-mono font-bold text-white">M1</td>
                <td className="font-mono text-xs text-slate-300">Maximum OSV Severity</td>
                <td className="font-mono text-xs text-cyan-400">max(MappedSeverity(a)) ∈ [0.0, 1.0]</td>
                <td className="text-xs text-slate-400">Traditional CVE/OSV advisory triage ranking</td>
              </tr>
              <tr>
                <td className="font-mono font-bold text-white">M2</td>
                <td className="font-mono text-xs text-slate-300">Runtime PageRank Percentile</td>
                <td className="font-mono text-xs text-cyan-400">PctRank(PageRank_runtime)</td>
                <td className="text-xs text-slate-400">Pure graph centrality triage</td>
              </tr>
              <tr>
                <td className="font-mono font-bold text-white">M3</td>
                <td className="font-mono text-xs text-slate-300">Runtime In-Degree Percentile</td>
                <td className="font-mono text-xs text-cyan-400">PctRank(InDegree_runtime)</td>
                <td className="text-xs text-slate-400">Direct popularity triage</td>
              </tr>
              <tr>
                <td className="font-mono font-bold text-white">M4</td>
                <td className="font-mono text-xs text-slate-300">Runtime Downstream Reach</td>
                <td className="font-mono text-xs text-cyan-400">PctRank(DownstreamReach_runtime)</td>
                <td className="text-xs text-slate-400">Full transitive blast radius</td>
              </tr>
              <tr>
                <td className="font-mono font-bold text-white">M5</td>
                <td className="font-mono text-xs text-slate-300">Composite Exposure Baseline</td>
                <td className="font-mono text-xs text-cyan-400">(M2 + M3 + M4) / 3</td>
                <td className="text-xs text-slate-400">Equal-weighted average of PR, In-Degree, and Reach percentiles</td>
              </tr>
              <tr>
                <td className="font-mono font-bold text-white">M6</td>
                <td className="font-mono text-xs text-slate-300">Gated Remediation Multiplier</td>
                <td className="font-mono text-xs text-rose-400">S_vuln · (1 + S_graph)</td>
                <td className="text-xs text-slate-400">Zeroes unlabelled nodes; graph structure breaks ties among confirmed flaws</td>
              </tr>
              <tr>
                <td className="font-mono font-bold text-white">M7</td>
                <td className="font-mono text-xs text-slate-300">Additive Hybrid Model</td>
                <td className="font-mono text-xs text-cyan-400">α·S_vuln + (1 - α)·S_graph</td>
                <td className="text-xs text-slate-400">Additive hybrid (default α = 0.5) for proactive attack-surface monitoring</td>
              </tr>
              <tr>
                <td className="font-mono font-bold text-white">M8</td>
                <td className="font-mono text-xs text-slate-300">All-Declarations Sensitivity</td>
                <td className="font-mono text-xs text-violet-400">S_vuln · (1 + S_graph_all)</td>
                <td className="text-xs text-slate-400">Sensitivity variant testing dev/peer/optional dependency distortion</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Scientific Limitations & Academic Integrity */}
      <div className="glass-panel p-5 space-y-3 border-l-4 border-l-amber-500">
        <div className="flex items-center gap-2 border-b border-white/5 pb-2.5">
          <HelpCircle className="w-4 h-4 text-amber-400" />
          <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
            Scientific Limitations &amp; Boundary Disclosures
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300 leading-relaxed">
          <div className="space-y-1">
            <strong className="text-amber-300 font-mono">1. Open-World Graph Truncation:</strong>
            <p className="text-slate-400">
              Dependencies pointing outside the canonical 1,000 package population are modeled as boundary leaves in induced views.
            </p>
          </div>
          <div className="space-y-1">
            <strong className="text-amber-300 font-mono">2. Static Package-Level Topologies:</strong>
            <p className="text-slate-400">
              SentinelGraph evaluates package manifest declarations, not dynamic execution call-trees or dead-code elimination.
            </p>
          </div>
          <div className="space-y-1">
            <strong className="text-amber-300 font-mono">3. No Zero-Day Synthesis:</strong>
            <p className="text-slate-400">
              The platform matches published advisories (CVE/GHSA) and measures structural exposure; it does not claim zero-day forecasting.
            </p>
          </div>
          <div className="space-y-1">
            <strong className="text-amber-300 font-mono">4. Hypothetical Remediation Heuristics:</strong>
            <p className="text-slate-400">
              Simulations and optimization actions represent mathematical graph state transitions, not verified production code refactorings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
