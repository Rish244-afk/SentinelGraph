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
        <div className="w-10 h-10 border-2 border-[#D4FF32]/20 border-t-[#D4FF32] rounded-full animate-spin" />
        <p className="text-xs font-mono text-[#D4FF32] tracking-widest uppercase">Loading Supply Chain Matrix...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-8 text-center glass-panel glass-panel-threat max-w-xl mx-auto my-12">
        <ShieldAlert className="w-10 h-10 text-[#FF1A75] mx-auto mb-3" />
        <h3 className="text-base font-bold text-white mb-2">Supply Chain Telemetry Unavailable</h3>
        <p className="text-xs text-slate-400 mb-4">{error || "Failed to load command center KPIs."}</p>
        <button onClick={() => window.location.reload()} className="btn-lime text-xs">
          Retry Ingestion
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn pb-14">
      {/* 1. Dramatic Editorial Hero Section */}
      <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0F121C] via-[#090A10] to-[#07080C] border border-white/10 relative overflow-hidden">
        {/* Subtle background glow cues */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4FF32]/[0.025] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-[#FF1A75]/[0.025] rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 relative z-10">
          <div className="max-w-4xl space-y-3">
            <div className="flex items-center gap-2">
              <span className="editorial-hero-tag">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4FF32] animate-pulse" />
                EMPIRICAL SUPPLY CHAIN INTELLIGENCE
              </span>
              <span className="text-[11px] font-mono text-slate-500">// POPULATION: DIST-TAGS.LATEST</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#F5F4EE] tracking-tight leading-[1.08] uppercase">
              TOPOLOGICAL <span className="text-[#D4FF32]">ATTACK SURFACE</span> ARCHITECTURE
            </h1>

            <p className="text-sm text-slate-300 leading-relaxed max-w-3xl font-normal pt-1">
              SentinelGraph evaluates how vulnerability blast radius concentrates in recursive structural hubs. 
              Conventional CVE triage without topological modeling fundamentally misallocates security engineering effort.
            </p>
          </div>

          {/* Quick Archival Spec Box */}
          <div className="bg-[#07080C]/80 border border-white/10 p-4 rounded-xl font-mono text-xs text-slate-400 space-y-2 w-full lg:w-auto lg:min-w-[280px]">
            <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">// Research Spec</div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-slate-400">CANONICAL SAMPLE:</span>
              <span className="text-white font-bold">1,000 PKGS</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <span className="text-slate-400">GRAPH CONVENTION:</span>
              <span className="text-[#D4FF32] font-bold text-[11px]">A ──► B (A depends on B)</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-slate-400">OSV MATCHES:</span>
              <span className="text-[#FF1A75] font-bold">6 VERIFIED (0.6%)</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Mandatory Scientific Integrity Disclaimer */}
      <DisclaimerBanner message={data.scientific_integrity_notice} variant="warning" />

      {/* 3. Asymmetric High-Impact Metric Blocks */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Metric 1: Canonical Population (4 cols) */}
        <div className="md:col-span-4 glass-panel p-6 flex flex-col justify-between border-t-2 border-t-[#D4FF32]">
          <div>
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                01 // Population
              </span>
              <Layers className="w-4 h-4 text-[#D4FF32]" />
            </div>
            <div className="text-5xl font-black text-white font-mono tracking-tighter">
              {data.canonical_packages_count.toLocaleString()}
            </div>
            <div className="text-xs text-slate-400 mt-2 font-medium">
              Canonical npm Packages Assessed
            </div>
          </div>
          <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-500">
            <span>dist-tags.latest</span>
            <span className="text-[#D4FF32] font-semibold">100% Ingestion</span>
          </div>
        </div>

        {/* Metric 2: Topological Graph Density (5 cols) */}
        <div className="md:col-span-5 glass-panel p-6 flex flex-col justify-between border-t-2 border-t-slate-500">
          <div>
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                02 // Graph Topology
              </span>
              <GitBranch className="w-4 h-4 text-slate-300" />
            </div>
            <div className="text-5xl font-black text-[#D4FF32] font-mono tracking-tighter">
              {data.runtime_induced_edges.toLocaleString()}
            </div>
            <div className="text-xs text-slate-400 mt-2 font-medium">
              Runtime Induced Edges (14,733 raw declarations)
            </div>
          </div>
          <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Giant Component:</span>
            <span className="text-white font-bold">{(data.giant_component_fraction * 100).toFixed(1)}% ({data.giant_component_size} pkgs)</span>
          </div>
        </div>

        {/* Metric 3: Verified Vulnerabilities (3 cols - High Contrast Magenta) */}
        <div className="md:col-span-3 glass-panel glass-panel-magenta p-6 flex flex-col justify-between border-t-2 border-t-[#FF1A75]">
          <div>
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#FF4D94]">
                03 // Threat Reality
              </span>
              <ShieldAlert className="w-4 h-4 text-[#FF1A75]" />
            </div>
            <div className="text-5xl font-black text-[#FF1A75] font-mono tracking-tighter flex items-baseline gap-2">
              {data.status_counts.MATCHED_VULNERABILITY}
              <span className="text-xs font-normal text-slate-400 font-mono">/ 1,000</span>
            </div>
            <div className="text-xs text-slate-300 mt-2 font-medium">
              Verified OSV Advisory Matches (0.6%)
            </div>
          </div>
          <div className="mt-5 pt-3 border-t border-[#FF1A75]/20 text-[11px] text-[#FF4D94] font-mono">
            Absence of evidence != Safe
          </div>
        </div>
      </div>

      {/* 4. Interactive Supply Chain Workspace Launchers */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
          <span>// Interactive Analysis Workspaces</span>
          <span>Click to Launch</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Launcher 1: Simulator */}
          <button
            onClick={() => onNavigateTab("simulation")}
            className="p-5 rounded-xl bg-[#0E1017] border border-white/10 hover:border-[#D4FF32] transition-all group text-left flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-[#D4FF32]">01 // DYNAMIC</span>
                <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-[#D4FF32] transition-colors" />
              </div>
              <h4 className="text-sm font-bold text-white group-hover:text-[#D4FF32] transition-colors">
                What-If Simulator
              </h4>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Sever nodes and edges in-memory; compute real-time NetworkX topological deltas and severed dependents.
              </p>
            </div>
            <div className="text-xs font-mono font-bold text-[#D4FF32] mt-4 flex items-center gap-1.5">
              Launch Simulator <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>

          {/* Launcher 2: 3D Universe */}
          <button
            onClick={() => onNavigateTab("graph3d")}
            className="p-5 rounded-xl bg-[#0E1017] border border-white/10 hover:border-violet-400 transition-all group text-left flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-violet-400">02 // WEBGL</span>
                <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-violet-400 transition-colors" />
              </div>
              <h4 className="text-sm font-bold text-white group-hover:text-violet-300 transition-colors">
                3D Topology Universe
              </h4>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Sculptural 3D exploration with deterministic positioning, neighborhood highlight filters, and node telemetry.
              </p>
            </div>
            <div className="text-xs font-mono font-bold text-violet-400 mt-4 flex items-center gap-1.5">
              Explore 3D Graph <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>

          {/* Launcher 3: Project Scanner */}
          <button
            onClick={() => onNavigateTab("project")}
            className="p-5 rounded-xl bg-[#0E1017] border border-white/10 hover:border-[#D4FF32] transition-all group text-left flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-[#D4FF32]">03 // INGESTION</span>
                <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-[#D4FF32] transition-colors" />
              </div>
              <h4 className="text-sm font-bold text-white group-hover:text-[#D4FF32] transition-colors">
                Project Manifest Scanner
              </h4>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Upload or paste <code className="text-slate-300 font-mono">package.json</code> to evaluate exposure against the SentinelGraph knowledge base.
              </p>
            </div>
            <div className="text-xs font-mono font-bold text-[#D4FF32] mt-4 flex items-center gap-1.5">
              Analyze Manifest <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>

          {/* Launcher 4: Vulnerabilities & OSV */}
          <button
            onClick={() => onNavigateTab("vulnerabilities")}
            className="p-5 rounded-xl bg-[#0E1017] border border-white/10 hover:border-[#FF1A75] transition-all group text-left flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-[#FF1A75]">04 // INTELLIGENCE</span>
                <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-[#FF1A75] transition-colors" />
              </div>
              <h4 className="text-sm font-bold text-white group-hover:text-[#FF4D94] transition-colors">
                Vulnerability Intel &amp; OSV
              </h4>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Dynamic α-parameter weighting (M1–M8), verified positive spotlight, and live Google OSV queries.
              </p>
            </div>
            <div className="text-xs font-mono font-bold text-[#FF1A75] mt-4 flex items-center gap-1.5">
              Inspect Advisories <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      </div>

      {/* 5. Two-Column Layout: Assessment Distribution & Centrality Backbone */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Assessment Breakdown (5 cols on lg, 4 cols on xl) */}
        <div className="lg:col-span-5 xl:col-span-4 glass-panel p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                // Vulnerability Assessment Breakdown
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Assessed against official Google OSV advisory feeds</p>
            </div>
            <span className="text-xs font-mono text-slate-500">N=1,002</span>
          </div>

          <div className="space-y-3 pt-1">
            {/* Status 1: Matched (Magenta) */}
            <div className="p-4 rounded-xl bg-[#FF1A75]/[0.08] border border-[#FF1A75]/30 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-[#FF4D94]">MATCHED_VULNERABILITY</span>
                <span className="font-extrabold text-[#FF1A75] text-sm">{data.status_counts.MATCHED_VULNERABILITY} packages</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden">
                <div className="bg-[#FF1A75] h-2 rounded-full" style={{ width: "2%" }} />
              </div>
              <div className="text-[11px] font-mono text-slate-300 pt-1">
                Verified: <span className="text-[#FF4D94] font-bold">hoek, ammo, hapi, node-forge, urllib, request</span>
              </div>
            </div>

            {/* Status 2: No Known Match */}
            <div className="p-4 rounded-xl bg-[#0E1017] border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-slate-300">NO_KNOWN_MATCH</span>
                <span className="font-extrabold text-white text-sm">{data.status_counts.NO_KNOWN_MATCH} packages</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden">
                <div className="bg-[#D4FF32] h-2 rounded-full" style={{ width: "99.2%" }} />
              </div>
              <p className="text-xs text-slate-400 pt-1 leading-relaxed">
                No matching advisory found in current OSV feeds. <em>Absence of advisory evidence does NOT constitute proof of security.</em>
              </p>
            </div>

            {/* Status 3: Query Failed */}
            <div className="p-3.5 rounded-xl bg-amber-500/[0.08] border border-amber-500/25 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-amber-300">QUERY_FAILED</span>
                <span className="font-bold text-amber-400">{data.status_counts.QUERY_FAILED} packages</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                @types/inquirer, inquirer (npm registry collection failure)
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Centrality Leaders (7 cols on lg, 8 cols on xl) */}
        <div className="lg:col-span-7 xl:col-span-8 glass-panel p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                // Structural Backbone Centrality Leaders
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Topological authority vs immediate blast radius</p>
            </div>
            <span className="text-xs font-mono text-[#D4FF32]">Runtime Induced</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
            {/* Top PageRank */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wide">
                Top 5 // PageRank
              </div>
              <div className="overflow-x-auto">
                <table className="cyber-table">
                  <thead>
                    <tr>
                      <th>Package</th>
                      <th>PageRank</th>
                      <th>In-Deg</th>
                      <th>View</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.top_packages_pagerank.map((p, idx) => (
                      <tr key={p.package_name}>
                        <td>
                          <div className="flex items-center gap-1.5 font-mono font-medium text-white">
                            <span className="text-slate-500 text-[10px]">{idx + 1}.</span>
                            {p.package_name}
                          </div>
                        </td>
                        <td className="font-mono text-[#D4FF32] text-xs font-bold">{p.pagerank.toFixed(5)}</td>
                        <td className="font-mono text-slate-400 text-xs">{p.in_degree}</td>
                        <td>
                          <button
                            onClick={() => {
                              onSelectPackage(p.package_name);
                              onNavigateTab("graph3d");
                            }}
                            className="text-xs text-[#D4FF32] hover:underline font-mono"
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
              <div className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wide">
                Top 5 // In-Degree (Blast Radius)
              </div>
              <div className="overflow-x-auto">
                <table className="cyber-table">
                  <thead>
                    <tr>
                      <th>Package</th>
                      <th>Dependents</th>
                      <th>View</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.top_packages_indegree.map((p, idx) => (
                      <tr key={p.package_name}>
                        <td>
                          <div className="flex items-center gap-1.5 font-mono font-medium text-white">
                            <span className="text-slate-500 text-[10px]">{idx + 1}.</span>
                            {p.package_name}
                          </div>
                        </td>
                        <td className="font-mono font-bold text-white text-xs">{p.in_degree} pkgs</td>
                        <td>
                          <button
                            onClick={() => {
                              onSelectPackage(p.package_name);
                              onNavigateTab("graph3d");
                            }}
                            className="text-xs text-[#D4FF32] hover:underline font-mono"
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
