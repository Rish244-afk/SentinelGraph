import React, { useState, useEffect } from "react";
import {
  Layers,
  AlertTriangle,
  Info,
  Clock,
  Filter,
  CheckCircle2,
  Database,
  ArrowRight,
  Sparkles,
  Search,
  Check,
  X,
  Target,
  Sliders,
  FileCode,
  Gauge,
  HelpCircle,
  TrendingUp,
  ShieldAlert,
  Network,
  Cpu,
  BarChart3,
  GitBranch,
} from "lucide-react";
import {
  api,
  ExposureExperimentRecord,
  ExposureExperimentsResponse,
  RiskExperimentsResponse,
  RiskRegressionRecord,
  RiskClassificationRecord,
  PredictionResult,
  RiskPredictionResult,
} from "../services/api";

interface MLNineModelData {
  metadata: {
    target: string;
    positive_negative_distribution: string;
    split: string;
    cohort_size: number;
    status: string;
    framing: string;
    clarification: string;
  };
  model_count: number;
  evaluation_views: string[];
  metrics: Array<any>;
}

export const MLExperimentView: React.FC = () => {
  // Top-Level Active Tab
  const [activeMainTab, setActiveMainTab] = useState<"exposure" | "risk" | "historical">("exposure");

  // Task 1 (Exposure) State
  const [exposureData, setExposureData] = useState<ExposureExperimentsResponse | null>(null);
  const [verifiedAblationData, setVerifiedAblationData] = useState<any | null>(null);
  const [selectedExposureExp, setSelectedExposureExp] = useState<string>("E3");
  const [exposureViewFilter, setExposureViewFilter] = useState<"VIEW_B" | "VIEW_A" | "ALL">("VIEW_B");

  // Task 1 Live Predictor State
  const [expPkgName, setExpPkgName] = useState<string>("chalk");
  const [expVersion, setExpVersion] = useState<string>("5.3.0");
  const [expDirectDeps, setExpDirectDeps] = useState<number>(0);
  const [expDevDeps, setExpDevDeps] = useState<number>(10);
  const [expPredictResult, setExpPredictResult] = useState<PredictionResult | null>(null);
  const [expPredicting, setExpPredicting] = useState<boolean>(false);
  const [expPredictError, setExpPredictError] = useState<string | null>(null);

  // Task 2 (Risk) State
  const [riskData, setRiskData] = useState<RiskExperimentsResponse | null>(null);
  const [selectedRiskExp, setSelectedRiskExp] = useState<string>("R4");
  const [riskCutoffTier, setRiskCutoffTier] = useState<string>("Top 20% (Primary)");

  // Task 2 Live Predictor State
  const [riskPkgName, setRiskPkgName] = useState<string>("chalk");
  const [riskVersion, setRiskVersion] = useState<string>("5.3.0");
  const [riskDirectDeps, setRiskDirectDeps] = useState<number>(0);
  const [riskAdvisories, setRiskAdvisories] = useState<number>(0);
  const [riskPredictResult, setRiskPredictResult] = useState<RiskPredictionResult | null>(null);
  const [riskPredicting, setRiskPredicting] = useState<boolean>(false);
  const [riskPredictError, setRiskPredictError] = useState<string | null>(null);

  // Historical 9-Model State
  const [nineModelsData, setNineModelsData] = useState<MLNineModelData | null>(null);

  // Overall Loading State
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Fetch initial data
  useEffect(() => {
    let mounted = true;
    setLoading(true);

    Promise.allSettled([
      api.getExposureExperiments(),
      api.getRiskExperiments(),
      api.getMLMetrics(),
      api.getVerifiedAblations(),
    ]).then(([resExp, resRisk, resNine, resVerified]) => {
      if (!mounted) return;

      if (resExp.status === "fulfilled") {
        setExposureData(resExp.value);
        if (resExp.value.selected_experiment) {
          setSelectedExposureExp(resExp.value.selected_experiment);
        }
      }
      if (resRisk.status === "fulfilled") {
        setRiskData(resRisk.value);
      }
      if (resNine.status === "fulfilled") {
        setNineModelsData(resNine.value);
      }
      if (resVerified.status === "fulfilled") {
        setVerifiedAblationData(resVerified.value);
      }
      setLoading(false);
    }).catch((err) => {
      if (mounted) {
        setLoadError(err.message || "Failed to load ML artifacts.");
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  // Handle Exposure Prediction
  const handleExposurePredict = async (pkgToLookup?: string) => {
    const targetName = pkgToLookup || expPkgName;
    setExpPredicting(true);
    setExpPredictError(null);

    try {
      const res = await api.predictExposureV2(
        {
          package_name: targetName,
          latest_version: expVersion,
          direct_dependencies_count: Number(expDirectDeps),
          dev_dependencies_count: Number(expDevDeps),
        },
        selectedExposureExp,
        true
      );
      setExpPredictResult(res);
    } catch (err: any) {
      setExpPredictError(err.message || "Prediction failed.");
    } finally {
      setExpPredicting(false);
    }
  };

  // Handle Risk Prediction
  const handleRiskPredict = async (pkgToLookup?: string) => {
    const targetName = pkgToLookup || riskPkgName;
    setRiskPredicting(true);
    setRiskPredictError(null);

    try {
      const res = await api.predictRisk(
        {
          package_name: targetName,
          latest_version: riskVersion,
          direct_dependencies_count: Number(riskDirectDeps),
          matched_advisories_count: Number(riskAdvisories),
        },
        selectedRiskExp,
        true
      );
      setRiskPredictResult(res);
    } catch (err: any) {
      setRiskPredictError(err.message || "Risk prediction failed.");
    } finally {
      setRiskPredicting(false);
    }
  };

  // Quick Preset Handlers
  const handleSelectExposurePreset = (name: string, ver: string, deps: number) => {
    setExpPkgName(name);
    setExpVersion(ver);
    setExpDirectDeps(deps);
    handleExposurePredict(name);
  };

  const handleSelectRiskPreset = (name: string, ver: string, deps: number, advs: number) => {
    setRiskPkgName(name);
    setRiskVersion(ver);
    setRiskDirectDeps(deps);
    setRiskAdvisories(advs);
    handleRiskPredict(name);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-16 space-y-3">
        <div className="animate-spin rounded-full h-9 w-9 border-3 border-indigo-200 border-t-indigo-600" />
        <p className="text-[#64748B] text-xs font-mono font-medium">Loading Dual ML Research Benchmarks...</p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 rounded-xl m-6 text-red-900 flex items-center space-x-3">
        <AlertTriangle className="w-6 h-6 flex-shrink-0 text-red-600" />
        <div>
          <h4 className="font-bold text-sm">Failed to Load ML Benchmarks</h4>
          <p className="text-xs text-red-700 mt-0.5">{loadError}</p>
        </div>
      </div>
    );
  }

  // Filter Exposure Records
  const filteredExposureRecords = (exposureData?.metrics || []).filter((r) => {
    if (r.experiment_id !== selectedExposureExp) return false;
    if (exposureViewFilter === "VIEW_B") return r.view.includes("View B");
    if (exposureViewFilter === "VIEW_A") return r.view.includes("View A");
    return true;
  });

  // Filter Risk Records
  const currentRiskRegRecords = (riskData?.regression_metrics || []).filter(
    (r) => r.experiment_id === selectedRiskExp
  );
  const currentRiskClfRecords = (riskData?.classification_metrics || []).filter(
    (r) => r.experiment_id === selectedRiskExp && r.cutoff_tier.includes(riskCutoffTier.split(" ")[0])
  );

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-600 font-semibold tracking-wider text-xs uppercase mb-1 font-mono">
              <Sparkles className="w-4 h-4" />
              <span>SentinelGraph Dual ML Research Suite</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-[#172033] tracking-tight">
              Graph-Aware Exposure &amp; Risk Prioritization
            </h1>
            <p className="text-[#667085] text-sm mt-1 max-w-3xl leading-relaxed">
              Rigorous comparative investigation of package metadata, graph topology, and vulnerability features
              for structural systemic exposure prediction and M7 multi-metric risk ranking surrogate learning.
            </p>
          </div>
          <div className="flex items-center space-x-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-2.5 shrink-0 shadow-2xs">
            <Database className="w-5 h-5 text-indigo-600" />
            <div className="text-xs">
              <div className="text-[#64748B] font-medium">Canonical Cohort</div>
              <div className="text-[#172033] font-bold font-mono">1,000 Pkgs (700/150/150)</div>
            </div>
          </div>
        </div>

        {/* Top-Level Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mt-6 border-t border-[#E2E8F0] pt-4">
          <button
            onClick={() => setActiveMainTab("exposure")}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeMainTab === "exposure"
                ? "bg-indigo-600 text-white shadow-xs"
                : "bg-[#F8FAFC] text-[#475569] hover:text-[#172033] hover:bg-[#F1F5F9] border border-[#E2E8F0]"
            }`}
          >
            <Network className="w-4 h-4" />
            <span>Task 1: Systemic Exposure (E1–E5)</span>
          </button>
          <button
            onClick={() => setActiveMainTab("risk")}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeMainTab === "risk"
                ? "bg-indigo-600 text-white shadow-xs"
                : "bg-[#F8FAFC] text-[#475569] hover:text-[#172033] hover:bg-[#F1F5F9] border border-[#E2E8F0]"
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Task 2: Risk Prioritization (R1–R4)</span>
          </button>
          <button
            onClick={() => setActiveMainTab("historical")}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeMainTab === "historical"
                ? "bg-indigo-600 text-white shadow-xs"
                : "bg-[#F8FAFC] text-[#475569] hover:text-[#172033] hover:bg-[#F1F5F9] border border-[#E2E8F0]"
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Historical 9-Model Baseline</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TASK 1: SYSTEMIC EXPOSURE PREDICTION                                     */}
      {/* ========================================================================= */}
      {activeMainTab === "exposure" && (
        <div className="space-y-6">
          {/* Key Empirical Insight Box */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {(verifiedAblationData?.clean_cards || [
              { id: "E1", filterId: "E1", name: "Manifest Baseline", feats: "11 feats", f1: "0.4545", prauc: "0.3311", roc: "0.7149", highlight: false },
              { id: "E2", filterId: "E2", name: "Enhanced Metadata", feats: "21 feats", f1: "0.4348", prauc: "0.5672", roc: "0.7992", highlight: false },
              { id: "E3_CLEAN", filterId: "E3", name: "Graph-Aware (Clean)", feats: "8 feats", f1: "0.8125", prauc: "0.8897", roc: "0.9703", highlight: true },
              { id: "E4_CLEAN", filterId: "E4", name: "Metadata + Graph (Clean)", feats: "29 feats", f1: "0.7941", prauc: "0.8885", roc: "0.9675", highlight: false },
              { id: "E5_CLEAN", filterId: "E5", name: "Full + Vuln (Clean)", feats: "37 feats", f1: "0.7812", prauc: "0.8810", roc: "0.9681", highlight: false },
            ]).map((exp: any) => (
              <div
                key={exp.id}
                onClick={() => setSelectedExposureExp(exp.filterId)}
                className={`cursor-pointer p-4 rounded-xl border transition-all ${
                  selectedExposureExp === exp.filterId
                    ? "bg-indigo-50/70 border-indigo-300 shadow-xs ring-1 ring-indigo-200"
                    : "bg-white border-[#E2E8F0] hover:border-slate-300 hover:bg-[#F8FAFC]"
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-indigo-700 font-mono">{exp.id}</span>
                  <span className="text-[#94A3B8] text-[11px] font-mono">{exp.feats}</span>
                </div>
                <div className="text-xs font-bold text-[#172033] truncate">{exp.name}</div>
                <div className="mt-2 flex items-baseline justify-between font-mono">
                  <span className="text-xs text-[#64748B]">Best F1:</span>
                  <span className={`text-sm font-bold ${exp.highlight ? "text-emerald-700" : "text-[#172033]"}`}>
                    {exp.f1}
                  </span>
                </div>
                <div className="flex items-baseline justify-between text-xs text-[#64748B] mt-0.5 font-mono">
                  <span>PR-AUC:</span>
                  <span className="font-semibold text-indigo-700">{exp.prauc}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Academic Limitation Banner */}
          <div className="p-4 bg-amber-50/80 border border-amber-200 rounded-xl flex items-start space-x-3 text-amber-950 text-xs shadow-2xs">
            <Info className="w-5 h-5 flex-shrink-0 text-amber-600 mt-0.5" />
            <div className="space-y-1">
              <div>
                <span className="font-bold text-amber-900 uppercase tracking-wide mr-2 font-mono text-[11px]">Scientific Framing:</span>
                Task 1 predicts <strong>graph-derived systemic exposure</strong> (downstream dependents blast radius &ge; 8)
                derived from the induced runtime dependency network. It does <em>not</em> predict software vulnerability
                presence or malware.
              </div>
              <div className="text-amber-900/90 leading-relaxed">
                <strong>Transductive &amp; Temporal Disclosures:</strong> Cards above show the validation-selected leakage-reduced results (<code>E3_CLEAN</code>–<code>E5_CLEAN</code>, 8/29/37 feats); historical leaky baselines <code>E3</code>–<code>E5</code> (11/32/40 feats with <code>in_degree_runtime</code>, F1=0.8136–0.8475) are preserved separately. Graph metrics are evaluated in a transductive setting on the observed 1,000-node graph (inductive cold-start generalization to unobserved external nodes is not claimed). Enhanced metadata features reflect cumulative cross-sectional snapshot state. Adding available OSV vulnerability features (E5 vs E4) did not produce a measurable improvement in exposure prediction.
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Benchmark Table */}
            <div className="lg:col-span-2 bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-[#E2E8F0] pb-3">
                <div>
                  <h3 className="text-base font-bold text-[#172033] flex items-center space-x-2">
                    <Sliders className="w-4 h-4 text-indigo-600" />
                    <span>Six-Model Benchmark — {selectedExposureExp}</span>
                  </h3>
                  <p className="text-xs text-[#667085] mt-0.5">
                    {exposureData?.experiment_descriptions[selectedExposureExp]}
                  </p>
                </div>

                {/* View Filter Switch */}
                <div className="flex items-center space-x-1 bg-[#F1F5F9] p-1 rounded-lg text-xs border border-[#E2E8F0]">
                  <button
                    onClick={() => setExposureViewFilter("VIEW_B")}
                    className={`px-2.5 py-1 rounded font-medium transition-all ${
                      exposureViewFilter === "VIEW_B" ? "bg-white text-indigo-700 shadow-2xs font-semibold" : "text-[#64748B] hover:text-[#172033]"
                    }`}
                  >
                    View B (&tau;*)
                  </button>
                  <button
                    onClick={() => setExposureViewFilter("VIEW_A")}
                    className={`px-2.5 py-1 rounded font-medium transition-all ${
                      exposureViewFilter === "VIEW_A" ? "bg-white text-indigo-700 shadow-2xs font-semibold" : "text-[#64748B] hover:text-[#172033]"
                    }`}
                  >
                    View A (0.50)
                  </button>
                  <button
                    onClick={() => setExposureViewFilter("ALL")}
                    className={`px-2.5 py-1 rounded font-medium transition-all ${
                      exposureViewFilter === "ALL" ? "bg-white text-indigo-700 shadow-2xs font-semibold" : "text-[#64748B] hover:text-[#172033]"
                    }`}
                  >
                    All Views
                  </button>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
                <table className="cyber-table">
                  <thead>
                    <tr>
                      <th>Model</th>
                      <th>View (&tau;)</th>
                      <th>Accuracy</th>
                      <th>Precision</th>
                      <th>Recall</th>
                      <th>F1 Score</th>
                      <th>PR-AUC</th>
                      <th>ROC-AUC</th>
                      <th>CM (TP/FP/TN/FN)</th>
                      <th>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredExposureRecords.map((r, idx) => {
                      const isBestInExp = r.f1_score >= 0.84 || (selectedExposureExp === "E1" && r.f1_score >= 0.46);
                      return (
                        <tr
                          key={idx}
                          className={`hover:bg-[#F8FAFC] transition-colors ${
                            isBestInExp && r.view.includes("View B") ? "bg-emerald-50/50" : ""
                          }`}
                        >
                          <td className="font-medium text-[#172033]">
                            <div className="flex items-center space-x-1.5">
                              {isBestInExp && r.view.includes("View B") && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              )}
                              <span>{r.model_name}</span>
                            </div>
                          </td>
                          <td className="text-[#64748B] whitespace-nowrap font-mono text-[11px]">
                            &tau;={r.decision_threshold.toFixed(2)}
                          </td>
                          <td className="text-[#172033] font-mono">{(r.accuracy * 100).toFixed(1)}%</td>
                          <td className="text-[#172033] font-mono">{r.precision.toFixed(4)}</td>
                          <td className="text-[#172033] font-mono">{r.recall.toFixed(4)}</td>
                          <td className="font-bold text-emerald-700 font-mono">{r.f1_score.toFixed(4)}</td>
                          <td className="text-indigo-700 font-medium font-mono">{r.pr_auc.toFixed(4)}</td>
                          <td className="text-[#172033] font-mono">{r.roc_auc.toFixed(4)}</td>
                          <td className="text-[#64748B] font-mono text-[11px]">
                            {r.true_positives}/{r.false_positives}/{r.true_negatives}/{r.false_negatives}
                          </td>
                          <td className="text-[#94A3B8] font-mono text-[11px]">{r.training_time_seconds.toFixed(2)}s</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right Col: Live Systemic Exposure Predictor */}
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-[#172033] flex items-center space-x-2">
                  <Gauge className="w-4 h-4 text-indigo-600" />
                  <span>Live Exposure Predictor</span>
                </h3>
                <p className="text-xs text-[#667085] mt-0.5">
                  Interactive prediction across E1–E5 with ground-truth comparison.
                </p>

                {/* Quick Presets */}
                <div className="mt-3">
                  <div className="text-[11px] text-[#64748B] font-semibold mb-1">Quick Benchmarks:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { name: "chalk", ver: "5.3.0", deps: 0 },
                      { name: "express", ver: "4.19.2", deps: 31 },
                      { name: "semver", ver: "7.6.0", deps: 0 },
                      { name: "lodash", ver: "4.17.21", deps: 0 },
                      { name: "yargs", ver: "17.7.2", deps: 8 },
                    ].map((p) => (
                      <button
                        key={p.name}
                        onClick={() => handleSelectExposurePreset(p.name, p.ver, p.deps)}
                        className="px-2 py-1 bg-[#F1F5F9] hover:bg-indigo-50 text-[#475569] hover:text-indigo-700 rounded text-xs transition border border-[#E2E8F0] font-mono"
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Inputs */}
                <div className="space-y-3 mt-4">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] font-semibold text-[#475569]">Package Name</label>
                      <input
                        type="text"
                        value={expPkgName}
                        onChange={(e) => setExpPkgName(e.target.value)}
                        className="w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-[#475569]">SemVer Release</label>
                      <input
                        type="text"
                        value={expVersion}
                        onChange={(e) => setExpVersion(e.target.value)}
                        className="w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] font-semibold text-[#475569]">Direct Deps</label>
                      <input
                        type="number"
                        min="0"
                        value={expDirectDeps}
                        onChange={(e) => setExpDirectDeps(Number(e.target.value))}
                        className="w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-[#475569]">Active Feature Set</label>
                      <select
                        value={selectedExposureExp}
                        onChange={(e) => setSelectedExposureExp(e.target.value)}
                        className="w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600 font-medium"
                      >
                        <option value="E1">E1: Manifest Baseline (11 feats)</option>
                        <option value="E2">E2: Enhanced Metadata (21 feats)</option>
                        <option value="E3">E3: Graph-Aware (11 feats - Best)</option>
                        <option value="E4">E4: Metadata + Graph (32 feats)</option>
                        <option value="E5">E5: Full Features (40 feats)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={() => handleExposurePredict()}
                    disabled={expPredicting}
                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold rounded-lg text-xs shadow-xs transition flex items-center justify-center space-x-2"
                  >
                    {expPredicting ? (
                      <span>Running Inference...</span>
                    ) : (
                      <>
                        <Target className="w-4 h-4" />
                        <span>Predict Systemic Exposure</span>
                      </>
                    )}
                  </button>
                  {expPredictError && (
                    <div className="text-red-600 text-xs mt-1 font-medium">{expPredictError}</div>
                  )}
                </div>

                {/* Prediction Result Display */}
                {expPredictResult && (
                  <div className="mt-4 p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl space-y-2.5 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#64748B]">Predicted Classification:</span>
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-bold ${
                          expPredictResult.predicted_label === 1
                            ? "bg-red-50 text-red-700 border border-red-200"
                            : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        }`}
                      >
                        {expPredictResult.exposure_classification}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#64748B]">Calibrated Probability:</span>
                      <span className="font-mono font-bold text-[#172033]">
                        {(expPredictResult.calibrated_probability * 100).toFixed(1)}% (Threshold: &ge;{" "}
                        {(expPredictResult.decision_threshold * 100).toFixed(1)}%)
                      </span>
                    </div>

                    {expPredictResult.ground_truth?.ground_truth_available && (
                      <div className="pt-2 border-t border-[#E2E8F0] text-[11px] space-y-1">
                        <div className="text-[#64748B] font-semibold">Observed Ground Truth:</div>
                        <div className="flex justify-between text-[#172033] font-mono">
                          <span>Downstream Reach:</span>
                          <span className="font-bold">{expPredictResult.ground_truth.measured_downstream_reach} packages</span>
                        </div>
                        <div className="flex justify-between text-[#172033] font-mono">
                          <span>Validation Assessment:</span>
                          <span className="font-bold text-emerald-700">{expPredictResult.ground_truth.assessment}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TASK 2: OVERALL RISK PRIORITIZATION (M7 SURROGATE)                        */}
      {/* ========================================================================= */}
      {activeMainTab === "risk" && (
        <div className="space-y-6">
          {/* Scientific Disclaimer Alert */}
          <div className="p-4 bg-indigo-50/80 border border-indigo-200 rounded-xl flex items-start space-x-3 text-indigo-950 text-xs shadow-2xs">
            <Info className="w-5 h-5 flex-shrink-0 text-indigo-600 mt-0.5" />
            <div className="space-y-1">
              <div>
                <span className="font-bold text-indigo-900 uppercase tracking-wide mr-2 font-mono text-[11px]">M7 Surrogate Framing:</span>
                Task 2 investigates learning SentinelGraph's multi-metric risk ranking formula:
                <code className="mx-1 px-1.5 py-0.5 bg-white border border-indigo-200 rounded text-indigo-900 font-mono">
                  M7 = 0.5 &times; S_vuln + 0.5 &times; S_graph
                </code>
                This operates as an explicit machine learning surrogate to evaluate whether ML models can approximate
                analytical multi-metric cybersecurity triage when graph or vulnerability features are withheld or provided.
              </div>
              <div className="text-indigo-900/90 leading-relaxed">
                <strong>Cutoff &amp; Real-World Disclosures:</strong> Evaluated across retrospective cohort-relative cutoffs (Top 20% = 40.17) and prospective-safe training-derived cutoffs (Top 20% = 40.34, F1=0.9388). High surrogate accuracy demonstrates formula learnability without direct target leakage, NOT real-world incident probabilities.
              </div>
            </div>
          </div>

          {/* Experiment Cards: R1, R2, R3, R4 */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { id: "R1", name: "Metadata Only", feats: "21 feats", r2: "0.1582", f1: "0.4086", sp: "0.4245" },
              { id: "R2", name: "Metadata + Graph", feats: "32 feats", r2: "0.9925", f1: "0.9412", sp: "0.9641" },
              { id: "R3", name: "Metadata + Vulnerability", feats: "29 feats", r2: "0.1650", f1: "0.4000", sp: "0.4324" },
              { id: "R4", name: "All Signals Combined", feats: "40 feats", r2: "0.9948", f1: "0.9615", sp: "0.9960" },
            ].map((exp) => (
              <div
                key={exp.id}
                onClick={() => setSelectedRiskExp(exp.id)}
                className={`cursor-pointer p-4 rounded-xl border transition-all ${
                  selectedRiskExp === exp.id
                    ? "bg-indigo-50/70 border-indigo-300 shadow-xs ring-1 ring-indigo-200"
                    : "bg-white border-[#E2E8F0] hover:border-slate-300 hover:bg-[#F8FAFC]"
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-indigo-700 font-mono">{exp.id}</span>
                  <span className="text-[#94A3B8] text-[11px] font-mono">{exp.feats}</span>
                </div>
                <div className="text-sm font-bold text-[#172033]">{exp.name}</div>
                <div className="mt-2.5 space-y-1 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Regression R&sup2;:</span>
                    <span className={`font-bold ${parseFloat(exp.r2) > 0.9 ? "text-emerald-700" : "text-amber-700"}`}>
                      {exp.r2}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Spearman &rho;:</span>
                    <span className="font-semibold text-indigo-700">{exp.sp}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Top 20% F1:</span>
                    <span className={`font-bold ${parseFloat(exp.f1) > 0.9 ? "text-emerald-700" : "text-[#172033]"}`}>
                      {exp.f1}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Benchmark Tables (Regression & Classification) */}
            <div className="lg:col-span-2 space-y-6">
              {/* Continuous Regression Table */}
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm">
                <div className="border-b border-[#E2E8F0] pb-3 mb-3">
                  <h3 className="text-base font-bold text-[#172033] flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-indigo-600" />
                    <span>Continuous M7 Regression — {selectedRiskExp}</span>
                  </h3>
                  <p className="text-xs text-[#667085] mt-0.5">
                    Predicting continuous risk score M7 &isin; [0, 100]. Notice how R&sup2; leaps from 0.16 to &gt;0.99
                    when dependency graph metrics are provided.
                  </p>
                </div>

                <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
                  <table className="cyber-table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>MAE</th>
                        <th>RMSE</th>
                        <th>R&sup2; Score</th>
                        <th>Spearman &rho;</th>
                        <th>Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentRiskRegRecords.map((r, idx) => (
                        <tr key={idx} className="hover:bg-[#F8FAFC] transition-colors">
                          <td className="font-medium text-[#172033]">{r.model_name}</td>
                          <td className="text-[#172033] font-mono">{r.mae.toFixed(4)}</td>
                          <td className="text-[#172033] font-mono">{r.rmse.toFixed(4)}</td>
                          <td className={`font-bold font-mono ${r.r2_score > 0.9 ? "text-emerald-700" : "text-amber-700"}`}>
                            {r.r2_score.toFixed(4)}
                          </td>
                          <td className="font-bold text-indigo-700 font-mono">{r.spearman_rho.toFixed(4)}</td>
                          <td className="text-[#94A3B8] font-mono text-[11px]">{r.training_time_seconds.toFixed(2)}s</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* High-Priority Classification Table */}
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 border-b border-[#E2E8F0] pb-3">
                  <div>
                    <h3 className="text-base font-bold text-[#172033] flex items-center space-x-2">
                      <ShieldAlert className="w-4 h-4 text-indigo-600" />
                      <span>High-Priority Classification &amp; Sensitivity — {selectedRiskExp}</span>
                    </h3>
                    <p className="text-xs text-[#667085] mt-0.5">
                      Classifying packages into cohort-relative top priority tiers.
                    </p>
                  </div>
                  <div className="flex items-center space-x-1 bg-[#F1F5F9] p-1 rounded-lg text-xs border border-[#E2E8F0]">
                    {["Top 20% (Primary)", "Top 10%", "Top 25%"].map((tier) => (
                      <button
                        key={tier}
                        onClick={() => setRiskCutoffTier(tier)}
                        className={`px-2.5 py-1 rounded font-medium transition-all ${
                          riskCutoffTier.startsWith(tier.split(" ")[0])
                            ? "bg-white text-indigo-700 shadow-2xs font-semibold"
                            : "text-[#64748B] hover:text-[#172033]"
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
                  <table className="cyber-table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Threshold (&tau;*)</th>
                        <th>Accuracy</th>
                        <th>Precision</th>
                        <th>Recall</th>
                        <th>F1 Score</th>
                        <th>PR-AUC</th>
                        <th>ROC-AUC</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentRiskClfRecords.map((r, idx) => (
                        <tr key={idx} className="hover:bg-[#F8FAFC] transition-colors">
                          <td className="font-medium text-[#172033]">{r.model_name}</td>
                          <td className="text-[#64748B] font-mono text-[11px]">&tau;={r.decision_threshold.toFixed(2)}</td>
                          <td className="text-[#172033] font-mono">{(r.accuracy * 100).toFixed(1)}%</td>
                          <td className="text-[#172033] font-mono">{r.precision.toFixed(4)}</td>
                          <td className="text-[#172033] font-mono">{r.recall.toFixed(4)}</td>
                          <td className={`font-bold font-mono ${r.f1_score > 0.9 ? "text-emerald-700" : "text-amber-700"}`}>
                            {r.f1_score.toFixed(4)}
                          </td>
                          <td className="text-indigo-700 font-medium font-mono">{r.pr_auc.toFixed(4)}</td>
                          <td className="text-[#172033] font-mono">{r.roc_auc.toFixed(4)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Right Col: Live Risk Predictor */}
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-[#172033] flex items-center space-x-2">
                  <Gauge className="w-4 h-4 text-indigo-600" />
                  <span>Live Risk Prioritizer</span>
                </h3>
                <p className="text-xs text-[#667085] mt-0.5">
                  Evaluate package continuous M7 risk score and high-priority classification.
                </p>

                {/* Quick Presets */}
                <div className="mt-3">
                  <div className="text-[11px] text-[#64748B] font-semibold mb-1">Canonical Benchmarks:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { name: "hoek", ver: "6.1.3", deps: 0, advs: 1 },
                      { name: "request", ver: "2.88.2", deps: 18, advs: 1 },
                      { name: "express", ver: "4.19.2", deps: 31, advs: 0 },
                      { name: "chalk", ver: "5.3.0", deps: 0, advs: 0 },
                    ].map((p) => (
                      <button
                        key={p.name}
                        onClick={() => handleSelectRiskPreset(p.name, p.ver, p.deps, p.advs)}
                        className="px-2 py-1 bg-[#F1F5F9] hover:bg-indigo-50 text-[#475569] hover:text-indigo-700 rounded text-xs transition border border-[#E2E8F0] font-mono"
                      >
                        {p.name} ({p.advs > 0 ? "CVE" : "No CVE"})
                      </button>
                    ))}
                  </div>
                </div>

                {/* Inputs */}
                <div className="space-y-3 mt-4">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] font-semibold text-[#475569]">Package Name</label>
                      <input
                        type="text"
                        value={riskPkgName}
                        onChange={(e) => setRiskPkgName(e.target.value)}
                        className="w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-[#475569]">Version</label>
                      <input
                        type="text"
                        value={riskVersion}
                        onChange={(e) => setRiskVersion(e.target.value)}
                        className="w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] font-semibold text-[#475569]">Direct Deps</label>
                      <input
                        type="number"
                        min="0"
                        value={riskDirectDeps}
                        onChange={(e) => setRiskDirectDeps(Number(e.target.value))}
                        className="w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-[#475569]">OSV Advisories</label>
                      <input
                        type="number"
                        min="0"
                        value={riskAdvisories}
                        onChange={(e) => setRiskAdvisories(Number(e.target.value))}
                        className="w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-[#475569]">Feature Group</label>
                    <select
                      value={selectedRiskExp}
                      onChange={(e) => setSelectedRiskExp(e.target.value)}
                      className="w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600 font-medium"
                    >
                      <option value="R1">R1: Metadata Only (21 feats)</option>
                      <option value="R2">R2: Metadata + Graph (32 feats)</option>
                      <option value="R3">R3: Metadata + Vulnerability (29 feats)</option>
                      <option value="R4">R4: All Signals Combined (40 feats - Best)</option>
                    </select>
                  </div>

                  <button
                    onClick={() => handleRiskPredict()}
                    disabled={riskPredicting}
                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold rounded-lg text-xs shadow-xs transition flex items-center justify-center space-x-2"
                  >
                    {riskPredicting ? (
                      <span>Computing Risk...</span>
                    ) : (
                      <>
                        <ShieldAlert className="w-4 h-4" />
                        <span>Predict Overall Risk Prioritization</span>
                      </>
                    )}
                  </button>
                  {riskPredictError && (
                    <div className="text-red-600 text-xs mt-1 font-medium">{riskPredictError}</div>
                  )}
                </div>

                {/* Risk Prediction Result Display */}
                {riskPredictResult && (
                  <div className="mt-4 p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl space-y-2.5 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#64748B]">Predicted M7 Risk Score:</span>
                      <span className="text-base font-extrabold text-indigo-700 font-mono">
                        {riskPredictResult.predicted_risk_score.toFixed(2)} / 100
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#64748B]">Risk Tier &amp; Priority:</span>
                      <div className="flex space-x-1.5">
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                            riskPredictResult.risk_tier.includes("CRITICAL")
                              ? "bg-red-50 text-red-700 border border-red-200"
                              : riskPredictResult.risk_tier.includes("HIGH")
                              ? "bg-amber-50 text-amber-700 border border-amber-200"
                              : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          }`}
                        >
                          {riskPredictResult.risk_tier}
                        </span>
                        {riskPredictResult.is_high_priority && (
                          <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                            Top 20%
                          </span>
                        )}
                      </div>
                    </div>

                    {riskPredictResult.ground_truth?.ground_truth_available && (
                      <div className="pt-2 border-t border-[#E2E8F0] text-[11px] space-y-1">
                        <div className="text-[#64748B] font-semibold">Canonical M7 Ground Truth:</div>
                        <div className="flex justify-between text-[#172033] font-mono">
                          <span>Analytical M7 Score:</span>
                          <span className="font-bold">{riskPredictResult.ground_truth.canonical_m7_score?.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-[#172033] font-mono">
                          <span>Canonical Rank:</span>
                          <span className="font-bold">Rank #{riskPredictResult.ground_truth.canonical_m7_rank}</span>
                        </div>
                        <div className="flex justify-between text-[#172033] font-mono">
                          <span>Surrogate Absolute Error:</span>
                          <span className="font-bold text-emerald-700">
                            &Delta; = {riskPredictResult.ground_truth.score_absolute_error?.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* HISTORICAL 9-MODEL BASELINE PROVENANCE                                    */}
      {/* ========================================================================= */}
      {activeMainTab === "historical" && (
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center space-x-3 text-[#172033] border-b border-[#E2E8F0] pb-3">
            <BarChart3 className="w-5 h-5 text-indigo-600" />
            <div>
              <h3 className="text-lg font-bold text-[#172033]">Historical 9-Model Benchmark Provenance</h3>
              <p className="text-xs text-[#667085]">
                Authoritative evaluation records across 7 Apache Spark MLlib implementations and 2 native models
                (all_model_metrics.csv).
              </p>
            </div>
          </div>

          <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
            <table className="cyber-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Model</th>
                  <th>Library</th>
                  <th>View (&tau;)</th>
                  <th>Accuracy</th>
                  <th>Precision</th>
                  <th>Recall</th>
                  <th>F1 Score</th>
                  <th>ROC-AUC</th>
                  <th>PR-AUC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {(nineModelsData?.metrics || []).map((m, idx) => (
                  <tr key={idx} className="hover:bg-[#F8FAFC] transition-colors">
                    <td className="text-[#94A3B8] font-mono text-[11px]">#{m.model_id}</td>
                    <td className="font-medium text-[#172033]">{m.model_name}</td>
                    <td className="text-[#64748B] text-xs">{m.implementation_library}</td>
                    <td className="text-[#64748B] font-mono text-[11px]">&tau;={m.decision_threshold.toFixed(2)}</td>
                    <td className="text-[#172033] font-mono">{(m.accuracy * 100).toFixed(1)}%</td>
                    <td className="text-[#172033] font-mono">{m.precision.toFixed(4)}</td>
                    <td className="text-[#172033] font-mono">{m.recall.toFixed(4)}</td>
                    <td className="font-bold text-emerald-700 font-mono">{m.f1_score.toFixed(4)}</td>
                    <td className="text-[#172033] font-mono">{m.roc_auc.toFixed(4)}</td>
                    <td className="text-indigo-700 font-medium font-mono">{m.pr_auc.toFixed(4)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
