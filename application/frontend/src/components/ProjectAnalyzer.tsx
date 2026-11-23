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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#172033] flex items-center gap-2">
            <FileCode className="w-5 h-5 text-indigo-600" />
            Project Dependency Manifest Scanner
          </h2>
          <p className="text-xs text-[#667085] mt-1">
            Import an external <code className="text-[#172033] bg-[#F1F5F9] px-1 py-0.5 rounded font-mono">package.json</code> to evaluate vulnerability overlap and topological exposure against the SentinelGraph knowledge graph
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label className="btn-secondary text-xs cursor-pointer shadow-2xs">
            <Upload className="w-3.5 h-3.5 text-[#64748B]" />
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
      <div className="glass-panel p-5 space-y-4 border-l-4 border-l-indigo-600 bg-white border border-[#E2E8F0] shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-indigo-600" />
            <h3 className="text-sm font-bold text-[#172033]">Project Manifest (<span className="font-mono text-xs">package.json</span>)</h3>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#64748B]">Load Template:</span>
            <button
              type="button"
              onClick={() => setManifestText(TEMPLATE_ENTERPRISE)}
              className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] hover:bg-white text-[#475569] hover:text-indigo-700 font-medium border border-[#E2E8F0] shadow-2xs transition-all"
            >
              Enterprise App (With Vulnerabilities)
            </button>
            <button
              type="button"
              onClick={() => setManifestText(TEMPLATE_CLEAN)}
              className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] hover:bg-white text-[#475569] hover:text-indigo-700 font-medium border border-[#E2E8F0] shadow-2xs transition-all"
            >
              Clean Microservice
            </button>
          </div>
        </div>

        <textarea
          value={manifestText}
          onChange={(e) => setManifestText(e.target.value)}
          rows={9}
          className="w-full bg-white border border-[#E2E8F0] rounded-xl p-3.5 text-xs font-mono text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600 leading-relaxed resize-y"
          placeholder="Paste package.json contents here..."
        />

        <div className="flex items-center justify-between pt-1">
          <span className="text-xs text-[#64748B]">
            Supports standard npm <span className="font-mono text-[#172033]">dependencies</span> and <span className="font-mono text-[#172033]">devDependencies</span>.
          </span>
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="btn-primary text-xs shadow-xs"
          >
            {isAnalyzing ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-1" />
                Cross-Referencing Knowledge Base...
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current mr-1" />
                Analyze Project Manifest
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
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
            <div className="p-4 rounded-xl bg-white border border-[#E2E8F0] shadow-sm">
              <div className="text-xs text-[#64748B] font-medium">Total Dependencies</div>
              <div className="text-2xl font-bold text-[#172033] font-mono mt-1">
                {result.summary.total_dependencies}
              </div>
              <div className="text-[11px] text-[#94A3B8] mt-1 font-mono">
                {result.summary.runtime_dependencies} runtime • {result.summary.dev_dependencies} dev
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-[#E2E8F0] shadow-sm">
              <div className="text-xs text-[#64748B] font-medium">Canonical Overlap</div>
              <div className="text-2xl font-bold text-indigo-600 font-mono mt-1">
                {result.summary.canonical_overlap_pct}%
              </div>
              <div className="text-[11px] text-[#64748B] mt-1 font-mono">
                {result.summary.canonical_overlap_count} of {result.summary.total_dependencies} in 1,000 baseline
              </div>
            </div>

            <div className={`p-4 rounded-xl border shadow-sm ${result.summary.vulnerable_dependencies_count > 0 ? "bg-red-50/50 border-red-200" : "bg-white border-[#E2E8F0]"}`}>
              <div className="text-xs text-[#64748B] font-medium">Confirmed Vulnerabilities</div>
              <div className={`text-2xl font-bold font-mono mt-1 ${result.summary.vulnerable_dependencies_count > 0 ? "text-red-600" : "text-emerald-700"}`}>
                {result.summary.vulnerable_dependencies_count}
              </div>
              <div className="text-[11px] text-[#64748B] mt-1 font-mono">
                {result.summary.vulnerable_dependencies_count > 0 ? "Matches verified advisory" : "Zero known matches"}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-[#E2E8F0] shadow-sm">
              <div className="text-xs text-[#64748B] font-medium">Composite Risk Score</div>
              <div className="text-2xl font-bold text-indigo-700 font-mono mt-1">
                {result.summary.composite_exposure_score} / 100
              </div>
              <div className="text-[11px] text-[#94A3B8] mt-1 font-mono">
                Topological + advisory exposure
              </div>
            </div>
          </div>

          {/* Confirmed Vulnerabilities Spotlight */}
          {result.vulnerable_packages.length > 0 && (
            <div className="glass-panel p-5 space-y-4 border-l-4 border-l-red-600 bg-white border border-[#E2E8F0] shadow-sm">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                <h4 className="text-sm font-bold text-[#172033] flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-red-600" />
                  Confirmed Vulnerable Packages in Project ({result.vulnerable_packages.length})
                </h4>
                <span className="badge badge-threat">Action Required</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.vulnerable_packages.map((v) => (
                  <div
                    key={v.package_name}
                    className="p-4 rounded-xl bg-red-50/60 border border-red-200 space-y-2.5 shadow-2xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-[#172033] text-sm">{v.package_name}</span>
                      <span className="badge badge-threat">{v.severity}</span>
                    </div>

                    <div className="text-xs text-[#475569] font-mono">
                      Declared Range: <span className="text-[#172033] font-semibold">{v.declared_version_range}</span>
                      {v.canonical_assessed_version && (
                        <span> • Assessed: <span className="text-red-700 font-bold">{v.canonical_assessed_version}</span></span>
                      )}
                    </div>

                    <p className="text-xs text-[#475569] leading-relaxed font-medium">
                      {v.advisory_summary || "Active security advisory detected in canonical database."}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-red-200 text-xs font-mono">
                      <span className="text-[#64748B]">Blast Radius: {v.downstream_reach} pkgs</span>
                      <button
                        onClick={() => {
                          onSelectPackage(v.package_name);
                          onNavigateTab("graph3d");
                        }}
                        className="text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 font-semibold"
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
          <div className="glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <h4 className="text-sm font-bold text-[#172033] flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-600" />
                Parsed Project Dependencies Breakdown ({result.dependencies.length})
              </h4>
              <span className="text-xs text-[#64748B]">Cross-referenced against SentinelGraph</span>
            </div>

            <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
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
                      <td className="font-mono font-medium text-[#172033]">{dep.package_name}</td>
                      <td className="font-mono text-[#64748B] text-xs">{dep.declared_version_range}</td>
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
                      <td className="font-mono text-[#172033]">{dep.in_degree_runtime}</td>
                      <td className="font-mono text-[#172033]">{dep.downstream_reach}</td>
                      <td className="font-mono font-semibold text-indigo-700">
                        {dep.in_canonical_baseline ? dep.m7_score.toFixed(3) : "—"}
                      </td>
                      <td>
                        {dep.in_canonical_baseline ? (
                          <button
                            onClick={() => {
                              onSelectPackage(dep.package_name);
                              onNavigateTab("graph3d");
                            }}
                            className="text-xs text-indigo-600 hover:text-indigo-800 hover:underline font-mono font-semibold"
                          >
                            View Node →
                          </button>
                        ) : (
                          <span className="text-xs text-[#94A3B8] font-mono">External</span>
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
