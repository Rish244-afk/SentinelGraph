import React, { useEffect, useState } from "react";
import { api, OverviewKpis } from "../services/api";
import { DisclaimerBanner } from "./common/DisclaimerBanner";
import {
  Activity,
  ShieldAlert,
  GitBranch,
  Layers,
  Network,
  ChevronRight,
  TrendingUp,
  FileCode,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Cpu,
  CornerDownRight,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

interface CommandCenterProps {
  onSelectPackage: (name: string) => void;
  onNavigateTab: (tab: string) => void;
}

export const CommandCenter: React.FC<CommandCenterProps> = ({ onSelectPackage, onNavigateTab }) => {
  const [data, setData] = useState<OverviewKpis | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.getOverview()
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-3">
        <div className="w-9 h-9 border-3 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
        <p className="text-xs font-mono text-[#667085] tracking-wider uppercase font-medium">Loading Supply Chain Telemetry...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-8 text-center glass-panel glass-panel-threat max-w-xl mx-auto my-12 bg-white">
        <ShieldAlert className="w-10 h-10 text-red-600 mx-auto mb-3" />
        <h3 className="text-base font-bold text-[#172033] mb-2">Supply Chain Telemetry Unavailable</h3>
        <p className="text-xs text-[#667085] mb-4">{error || "Failed to load command center KPIs."}</p>
        <button onClick={() => window.location.reload()} className="btn-primary text-xs">
          Retry Ingestion
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* 1. Executive Editorial Hero Section */}
      <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm relative overflow-hidden">
        {/* Subtle decorative background glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-50/60 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 right-1/4 w-60 h-60 bg-blue-50/50 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 relative z-10">
          <div className="max-w-4xl space-y-3">
            <div className="flex items-center gap-2">
              <span className="editorial-hero-tag">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
                Empirical Supply Chain Intelligence
              </span>
              <span className="text-[11px] font-mono text-[#94A3B8] font-medium">// Population: dist-tags.latest</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#172033] tracking-tight leading-tight uppercase font-sans">
              Topological <span className="text-indigo-600">Attack Surface</span> Architecture
            </h2>

            <p className="text-sm text-[#475569] leading-relaxed max-w-3xl font-normal pt-0.5">
              SentinelGraph evaluates how vulnerability blast radius concentrates in recursive structural hubs. 
              Conventional CVE triage without topological modeling fundamentally misallocates security engineering effort.
            </p>
          </div>

          {/* Quick Archival Spec Box */}
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 rounded-xl font-mono text-xs text-[#475569] space-y-2 w-full lg:w-auto lg:min-w-[280px] shadow-2xs">
            <div className="text-[10px] text-[#94A3B8] uppercase font-bold tracking-wider">// Research Specification</div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#64748B]">Canonical Sample:</span>
              <span className="text-[#172033] font-bold">1,000 Pkgs</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <span className="text-[#64748B]">Graph Convention:</span>
              <span className="text-indigo-600 font-bold text-[11px]">A ──► B (A depends on B)</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#64748B]">OSV Matches:</span>
              <span className="text-red-600 font-bold">6 Verified (0.6%)</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Mandatory Scientific Integrity Disclaimer */}
      <DisclaimerBanner message={data.scientific_integrity_notice} variant="warning" />

      {/* 3. Primary Impact Metric Blocks */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Metric 1: Canonical Population (4 cols) */}
        <div className="md:col-span-4 glass-panel p-6 flex flex-col justify-between border-t-4 border-t-indigo-600 bg-white">
          <div>
            <div className="flex items-center justify-between text-[#64748B] mb-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#475569]">
                01 // Population
              </span>
              <div className="w-7 h-7 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                <Layers className="w-4 h-4" />
              </div>
            </div>
            <div className="text-4xl sm:text-5xl font-black text-[#172033] font-mono tracking-tight">
              {data.canonical_packages_count.toLocaleString()}
            </div>
            <div className="text-xs text-[#64748B] mt-2 font-medium">
              Canonical npm Packages Assessed
            </div>
          </div>
          <div className="mt-5 pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-xs font-mono text-[#64748B]">
            <span>dist-tags.latest</span>
            <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">100% Ingestion</span>
          </div>
        </div>

        {/* Metric 2: Topological Graph Density (5 cols) */}
        <div className="md:col-span-5 glass-panel p-6 flex flex-col justify-between border-t-4 border-t-slate-700 bg-white">
          <div>
            <div className="flex items-center justify-between text-[#64748B] mb-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#475569]">
                02 // Graph Topology
              </span>
              <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
                <GitBranch className="w-4 h-4" />
              </div>
            </div>
            <div className="text-4xl sm:text-5xl font-black text-indigo-600 font-mono tracking-tight">
              {data.runtime_induced_edges.toLocaleString()}
            </div>
            <div className="text-xs text-[#64748B] mt-2 font-medium">
              Runtime Induced Edges (14,733 raw declarations)
            </div>
          </div>
          <div className="mt-5 pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-xs font-mono text-[#475569]">
            <span>Giant Component:</span>
            <span className="text-[#172033] font-bold bg-[#F1F5F9] px-2 py-0.5 rounded">{(data.giant_component_fraction * 100).toFixed(1)}% ({data.giant_component_size} pkgs)</span>
          </div>
        </div>

        {/* Metric 3: Verified Vulnerabilities (3 cols - High Contrast) */}
        <div className="md:col-span-3 glass-panel p-6 flex flex-col justify-between border-t-4 border-t-red-600 bg-white">
          <div>
            <div className="flex items-center justify-between text-[#64748B] mb-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-red-700">
                03 // Threat Reality
              </span>
              <div className="w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center text-red-600">
                <ShieldAlert className="w-4 h-4" />
              </div>
            </div>
            <div className="text-4xl sm:text-5xl font-black text-red-600 font-mono tracking-tight flex items-baseline gap-2">
              {data.status_counts.MATCHED_VULNERABILITY}
              <span className="text-xs font-normal text-[#94A3B8] font-mono">/ 1,000</span>
            </div>
            <div className="text-xs text-[#475569] mt-2 font-medium">
              Verified OSV Advisory Matches (0.6%)
            </div>
          </div>
          <div className="mt-5 pt-3 border-t border-red-100 text-[11px] text-red-700 font-mono font-medium">
            Absence of evidence != Safe
          </div>
        </div>
      </div>

      {/* 4. Interactive Supply Chain Workspace Launchers */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono font-bold text-[#64748B] uppercase tracking-wider">
          <span>// Interactive Analysis Workspaces</span>
          <span>Click to Launch</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Launcher 1: Simulator */}
          <button
            onClick={() => onNavigateTab("simulation")}
            className="p-5 rounded-xl bg-white border border-[#E2E8F0] hover:border-indigo-500 hover:shadow-card-hover transition-all group text-left flex flex-col justify-between shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200/60">01 // DYNAMIC</span>
                <ChevronRight className="w-4 h-4 text-[#CBD5E1] group-hover:text-indigo-600 transition-colors" />
              </div>
              <h4 className="text-sm font-bold text-[#172033] group-hover:text-indigo-600 transition-colors">
                What-If Simulator
              </h4>
              <p className="text-xs text-[#667085] mt-1.5 leading-relaxed">
                Sever nodes and edges in-memory; compute real-time NetworkX topological deltas and severed dependents.
              </p>
            </div>
            <div className="text-xs font-mono font-bold text-indigo-600 mt-4 flex items-center gap-1.5">
              Launch Simulator <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>

          {/* Launcher 2: 3D Universe */}
          <button
            onClick={() => onNavigateTab("graph3d")}
            className="p-5 rounded-xl bg-white border border-[#E2E8F0] hover:border-indigo-500 hover:shadow-card-hover transition-all group text-left flex flex-col justify-between shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-violet-600 bg-violet-50 px-2 py-0.5 rounded border border-violet-200/60">02 // WEBGL</span>
                <ChevronRight className="w-4 h-4 text-[#CBD5E1] group-hover:text-violet-600 transition-colors" />
              </div>
              <h4 className="text-sm font-bold text-[#172033] group-hover:text-violet-700 transition-colors">
                Dependency Graph
              </h4>
              <p className="text-xs text-[#667085] mt-1.5 leading-relaxed">
                Sculptural 3D exploration with deterministic positioning, neighborhood highlight filters, and node telemetry.
              </p>
            </div>
            <div className="text-xs font-mono font-bold text-violet-600 mt-4 flex items-center gap-1.5">
              Explore 3D Graph <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>

          {/* Launcher 3: Project Scanner */}
          <button
            onClick={() => onNavigateTab("project")}
            className="p-5 rounded-xl bg-white border border-[#E2E8F0] hover:border-indigo-500 hover:shadow-card-hover transition-all group text-left flex flex-col justify-between shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60">03 // INGESTION</span>
                <ChevronRight className="w-4 h-4 text-[#CBD5E1] group-hover:text-emerald-700 transition-colors" />
              </div>
              <h4 className="text-sm font-bold text-[#172033] group-hover:text-emerald-700 transition-colors">
                Project Manifest Scanner
              </h4>
              <p className="text-xs text-[#667085] mt-1.5 leading-relaxed">
                Upload or paste <code className="text-[#172033] bg-[#F1F5F9] px-1 py-0.5 rounded font-mono">package.json</code> to evaluate exposure against the SentinelGraph knowledge base.
              </p>
            </div>
            <div className="text-xs font-mono font-bold text-emerald-700 mt-4 flex items-center gap-1.5">
              Analyze Manifest <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>

          {/* Launcher 4: Vulnerabilities & OSV */}
          <button
            onClick={() => onNavigateTab("vulnerabilities")}
            className="p-5 rounded-xl bg-white border border-[#E2E8F0] hover:border-red-400 hover:shadow-card-hover transition-all group text-left flex flex-col justify-between shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-200/60">04 // INTELLIGENCE</span>
                <ChevronRight className="w-4 h-4 text-[#CBD5E1] group-hover:text-red-600 transition-colors" />
              </div>
              <h4 className="text-sm font-bold text-[#172033] group-hover:text-red-600 transition-colors">
                Vulnerability Analysis
              </h4>
              <p className="text-xs text-[#667085] mt-1.5 leading-relaxed">
                Dynamic α-parameter weighting (M1–M8), verified positive spotlight, and live Google OSV queries.
              </p>
            </div>
            <div className="text-xs font-mono font-bold text-red-600 mt-4 flex items-center gap-1.5">
              Inspect Advisories <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      </div>

      {/* 5. Two-Column Layout: Assessment Distribution & Centrality Backbone */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Assessment Breakdown */}
        <div className="lg:col-span-5 xl:col-span-4 glass-panel p-6 space-y-4 bg-white">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
            <div>
              <h3 className="text-xs font-bold text-[#172033] uppercase tracking-wider font-mono">
                // Vulnerability Assessment Breakdown
              </h3>
              <p className="text-xs text-[#667085] mt-0.5">Assessed against official Google OSV advisory feeds</p>
            </div>
            <span className="text-xs font-mono text-[#94A3B8]">N=1,002</span>
          </div>

          <div className="space-y-3 pt-1">
            {/* Status 1: Matched (Red) */}
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-red-800">MATCHED_VULNERABILITY</span>
                <span className="font-extrabold text-red-600 text-sm">{data.status_counts.MATCHED_VULNERABILITY} packages</span>
              </div>
              <div className="w-full bg-red-200/60 rounded-full h-2 overflow-hidden">
                <div className="bg-red-600 h-2 rounded-full" style={{ width: "2%" }} />
              </div>
              <div className="text-[11px] font-mono text-red-900 pt-1">
                Verified: <span className="font-bold text-red-700">hoek, ammo, hapi, node-forge, urllib, request</span>
              </div>
            </div>

            {/* Status 2: No Known Match */}
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-[#172033]">NO_KNOWN_MATCH</span>
                <span className="font-extrabold text-indigo-700 text-sm">{data.status_counts.NO_KNOWN_MATCH} packages</span>
              </div>
              <div className="w-full bg-[#E2E8F0] rounded-full h-2 overflow-hidden">
                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: "99.2%" }} />
              </div>
              <p className="text-xs text-[#667085] pt-1 leading-relaxed">
                No matching advisory found in current OSV feeds. <em className="text-[#475569] font-medium">Absence of advisory evidence does NOT constitute proof of security.</em>
              </p>
            </div>

            {/* Status 3: Query Failed */}
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-amber-900">QUERY_FAILED</span>
                <span className="font-bold text-amber-700">{data.status_counts.QUERY_FAILED} packages</span>
              </div>
              <p className="text-[11px] text-amber-800 font-mono">
                @types/inquirer, inquirer (npm registry collection failure)
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Centrality Leaders */}
        <div className="lg:col-span-7 xl:col-span-8 glass-panel p-6 space-y-4 bg-white">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
            <div>
              <h3 className="text-xs font-bold text-[#172033] uppercase tracking-wider font-mono">
                // Structural Backbone Centrality Leaders
              </h3>
              <p className="text-xs text-[#667085] mt-0.5">Topological authority vs immediate blast radius</p>
            </div>
            <span className="text-xs font-mono text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 font-medium">Runtime Induced</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
            {/* Top PageRank */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-[#475569] font-mono uppercase tracking-wide">
                Top 5 // PageRank Authority
              </div>
              <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
                <table className="cyber-table">
                  <thead>
                    <tr>
                      <th>Package</th>
                      <th>PageRank</th>
                      <th>In-Deg</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.top_packages_pagerank.map((p, idx) => (
                      <tr key={p.package_name}>
                        <td>
                          <div className="flex items-center gap-1.5 font-mono font-medium text-[#172033]">
                            <span className="text-[#94A3B8] text-[10px]">{idx + 1}.</span>
                            {p.package_name}
                          </div>
                        </td>
                        <td className="font-mono text-indigo-600 text-xs font-bold">{p.pagerank.toFixed(5)}</td>
                        <td className="font-mono text-[#64748B] text-xs">{p.in_degree}</td>
                        <td>
                          <button
                            onClick={() => {
                              onSelectPackage(p.package_name);
                              onNavigateTab("graph3d");
                            }}
                            className="text-xs text-indigo-600 hover:text-indigo-800 font-medium hover:underline font-mono"
                          >
                            Inspect →
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Top In-Degree */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-[#475569] font-mono uppercase tracking-wide">
                Top 5 // In-Degree (Blast Radius)
              </div>
              <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
                <table className="cyber-table">
                  <thead>
                    <tr>
                      <th>Package</th>
                      <th>Dependents</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.top_packages_indegree.map((p, idx) => (
                      <tr key={p.package_name}>
                        <td>
                          <div className="flex items-center gap-1.5 font-mono font-medium text-[#172033]">
                            <span className="text-[#94A3B8] text-[10px]">{idx + 1}.</span>
                            {p.package_name}
                          </div>
                        </td>
                        <td className="font-mono font-bold text-[#172033] text-xs">{p.in_degree} pkgs</td>
                        <td>
                          <button
                            onClick={() => {
                              onSelectPackage(p.package_name);
                              onNavigateTab("graph3d");
                            }}
                            className="text-xs text-indigo-600 hover:text-indigo-800 font-medium hover:underline font-mono"
                          >
                            Inspect →
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
