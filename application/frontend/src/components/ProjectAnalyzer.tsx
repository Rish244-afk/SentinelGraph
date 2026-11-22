import React, { useState } from "react";
import { api, ProjectAnalysisResult } from "../services/api";
import { DisclaimerBanner } from "./common/DisclaimerBanner";
import {
  FileCode,
  Upload,
  Play,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Layers,
  ArrowRight,
  ExternalLink,
  Code2,
  Sparkles,
} from "lucide-react";

interface ProjectAnalyzerProps {
  onSelectPackage: (name: string) => void;
  onNavigateTab: (tab: string) => void;
}

const TEMPLATE_ENTERPRISE = `{
  "name": "enterprise-portal-service",
  "version": "2.4.0",
  "dependencies": {
    "express": "^4.18.2",
    "request": "2.88.2",
    "urllib": "^2.38.0",
    "lodash": "^4.17.21",
    "body-parser": "^1.20.1",
    "debug": "^4.3.4"
  },
  "devDependencies": {
    "mocha": "^10.2.0",
    "chai": "^4.3.7"
  }
}`;

const TEMPLATE_CLEAN = `{
  "name": "modern-microservice",
  "version": "1.0.0",
  "dependencies": {
    "chalk": "^5.0.0",
    "commander": "^10.0.0",
    "semver": "^7.5.0",
    "uuid": "^9.0.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0"
  }
}`;

export const ProjectAnalyzer: React.FC<ProjectAnalyzerProps> = ({
  onSelectPackage,
  onNavigateTab,
}) => {
  const [manifestText, setManifestText] = useState<string>(TEMPLATE_ENTERPRISE);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [result, setResult] = useState<ProjectAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const res = await api.analyzeProject({
        manifest_content: manifestText,
        project_label: "Imported Manifest",
      });
      setResult(res);
    } catch (err: any) {
      setError(err.message || "Failed to analyze project manifest.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setManifestText(content);
      setError(null);
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <FileCode className="w-5 h-5 text-indigo-400" />
            Project Dependency Manifest Analyzer
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Import an external <code className="text-slate-300 font-mono">package.json</code> to evaluate vulnerability overlap and topological exposure against the SentinelGraph knowledge graph
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label className="btn-secondary text-xs cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            Upload File
            <input
              type="file"
              accept=".json"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Scientific Integrity Disclaimer */}
      <DisclaimerBanner
        message="Strict In-Memory Isolation: Uploaded manifests and parsed dependency trees are evaluated strictly in transient memory. No external packages are installed, no scripts are executed, and no data is merged into the frozen canonical research baseline."
        variant="info"
      />

      {/* Manifest Input Section */}
      <div className="glass-panel p-5 space-y-4 border-l-4 border-l-indigo-500">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-indigo-400" />
            <h3 className="text-sm font-semibold text-white">Project Manifest (<span className="font-mono text-xs">package.json</span>)</h3>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400">Load Template:</span>
            <button
              type="button"
              onClick={() => setManifestText(TEMPLATE_ENTERPRISE)}
              className="px-2 py-1 rounded bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 font-medium"
            >
              Enterprise App (Vulnerabilities)
            </button>
            <button
              type="button"
              onClick={() => setManifestText(TEMPLATE_CLEAN)}
              className="px-2 py-1 rounded bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 font-medium"
            >
              Clean Service
            </button>
          </div>
        </div>

        <textarea
          value={manifestText}
          onChange={(e) => setManifestText(e.target.value)}
          rows={9}
          className="w-full bg-[#0B0F17] border border-white/10 rounded-lg p-3 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500 leading-relaxed resize-y"
          placeholder="Paste package.json contents here..."
        />

        <div className="flex items-center justify-between pt-1">
          <span className="text-xs text-slate-500">
            Supports standard npm <span className="font-mono">dependencies</span> and <span className="font-mono">devDependencies</span>.
          </span>
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="btn-primary text-xs"
          >
            {isAnalyzing ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Cross-Referencing Knowledge Base...
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                Analyze Project Manifest
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Analysis Results View */}
      {result && (
        <div className="space-y-6 animate-fadeIn">
          {/* Summary KPIs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[#0F172A] border border-white/10">
              <div className="text-xs text-slate-400">Total Dependencies</div>
              <div className="text-2xl font-bold text-white font-mono mt-1">
                {result.summary.total_dependencies}
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                {result.summary.runtime_dependencies} runtime • {result.summary.dev_dependencies} dev
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#0F172A] border border-white/10">
              <div className="text-xs text-slate-400">Canonical Overlap</div>
              <div className="text-2xl font-bold text-indigo-400 font-mono mt-1">
                {result.summary.canonical_overlap_pct}%
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                {result.summary.canonical_overlap_count} of {result.summary.total_dependencies} in 1,000 baseline
              </div>
            </div>

            <div className={`p-4 rounded-xl border ${result.summary.vulnerable_dependencies_count > 0 ? "bg-rose-500/10 border-rose-500/30" : "bg-[#0F172A] border-white/10"}`}>
              <div className="text-xs text-slate-400">Confirmed Vulnerabilities</div>
              <div className={`text-2xl font-bold font-mono mt-1 ${result.summary.vulnerable_dependencies_count > 0 ? "text-rose-400" : "text-emerald-400"}`}>
                {result.summary.vulnerable_dependencies_count}
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                {result.summary.vulnerable_dependencies_count > 0 ? "Matches verified advisory" : "Zero known matches"}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#0F172A] border border-white/10">
              <div className="text-xs text-slate-400">Composite Risk Score</div>
              <div className="text-2xl font-bold text-amber-400 font-mono mt-1">
                {result.summary.composite_exposure_score} / 100
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                Topological + advisory exposure
              </div>
            </div>
          </div>

          {/* Confirmed Vulnerabilities Spotlight */}
          {result.vulnerable_packages.length > 0 && (
            <div className="glass-panel p-5 space-y-4 border-l-4 border-l-rose-500">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-rose-400" />
                  Confirmed Vulnerable Packages in Project ({result.vulnerable_packages.length})
                </h4>
                <span className="badge badge-threat">Action Required</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.vulnerable_packages.map((v) => (
                  <div
                    key={v.package_name}
                    className="p-4 rounded-lg bg-rose-500/[0.06] border border-rose-500/20 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-white text-sm">{v.package_name}</span>
                      <span className="badge badge-threat">{v.severity}</span>
                    </div>

                    <div className="text-xs text-slate-300 font-mono">
                      Declared Range: <span className="text-white font-semibold">{v.declared_version_range}</span>
                      {v.canonical_assessed_version && (
                        <span> • Assessed: <span className="text-rose-300">{v.canonical_assessed_version}</span></span>
                      )}
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      {v.advisory_summary || "Active security advisory detected in canonical database."}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-rose-500/20 text-xs font-mono">
                      <span className="text-slate-400">Blast Radius: {v.downstream_reach} pkgs</span>
                      <button
                        onClick={() => {
                          onSelectPackage(v.package_name);
                          onNavigateTab("graph3d");
                        }}
                        className="text-rose-400 hover:text-rose-300 hover:underline flex items-center gap-1 font-semibold"
                      >
                        Inspect in 3D Universe →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Full Dependencies Breakdown Table */}
          <div className="glass-panel p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-400" />
                Parsed Project Dependencies Breakdown ({result.dependencies.length})
              </h4>
              <span className="text-xs text-slate-400">Cross-referenced against SentinelGraph</span>
            </div>

            <div className="overflow-x-auto">
              <table className="cyber-table">
                <thead>
                  <tr>
                    <th>Package Name</th>
                    <th>Declared Range</th>
                    <th>Type</th>
                    <th>SentinelGraph Baseline</th>
                    <th>In-Degree</th>
                    <th>Downstream Reach</th>
                    <th>Risk (M7)</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {result.dependencies.map((dep) => (
                    <tr key={dep.package_name}>
                      <td className="font-mono font-medium text-white">{dep.package_name}</td>
                      <td className="font-mono text-slate-300 text-xs">{dep.declared_version_range}</td>
                      <td>
                        <span className="badge badge-neutral text-[10px]">{dep.dep_type}</span>
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            dep.is_vulnerable
                              ? "badge-threat"
                              : dep.in_canonical_baseline
                              ? "badge-safe"
                              : "badge-neutral"
                          }`}
                        >
                          {dep.is_vulnerable
                            ? "MATCHED_VULNERABILITY"
                            : dep.in_canonical_baseline
                            ? "CANONICAL (NO KNOWN MATCH)"
                            : "EXTERNAL (UNASSESSED)"}
                        </span>
                      </td>
                      <td className="font-mono text-slate-300">{dep.in_degree_runtime}</td>
                      <td className="font-mono text-slate-300">{dep.downstream_reach}</td>
                      <td className="font-mono font-semibold text-indigo-400">
                        {dep.in_canonical_baseline ? dep.m7_score.toFixed(3) : "—"}
                      </td>
                      <td>
                        {dep.in_canonical_baseline ? (
                          <button
                            onClick={() => {
                              onSelectPackage(dep.package_name);
                              onNavigateTab("graph3d");
                            }}
                            className="text-xs text-indigo-400 hover:underline font-mono"
                          >
                            View Node →
                          </button>
                        ) : (
                          <span className="text-xs text-slate-600 font-mono">External</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
