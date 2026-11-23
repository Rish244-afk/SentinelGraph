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
    ]).then(([resExp, resRisk, resNine]) => {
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
      <div className="flex flex-col items-center justify-center p-16 space-y-4">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-indigo-500 border-t-transparent" />
        <p className="text-gray-400 font-medium">Loading SentinelGraph Dual ML Research Benchmarks...</p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="p-6 bg-red-900/20 border border-red-500/30 rounded-xl m-6 text-red-300 flex items-center space-x-3">
        <AlertTriangle className="w-6 h-6 flex-shrink-0 text-red-400" />
        <div>
          <h4 className="font-semibold">Failed to Load ML Benchmarks</h4>
          <p className="text-sm opacity-90">{loadError}</p>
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
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/20 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 font-semibold tracking-wider text-xs uppercase mb-1">
              <Sparkles className="w-4 h-4" />
              <span>SentinelGraph Dual ML Research Suite</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">
              Graph-Aware Exposure &amp; Risk Prioritization
            </h1>
            <p className="text-slate-400 text-sm mt-1 max-w-3xl">
              Rigorous comparative investigation of package metadata, graph topology, and vulnerability features
              for structural systemic exposure prediction and M7 multi-metric risk ranking surrogate learning.
            </p>
          </div>
          <div className="flex items-center space-x-2 bg-slate-800/80 border border-slate-700/60 rounded-xl px-4 py-2.5">
            <Database className="w-5 h-5 text-indigo-400" />
            <div className="text-xs">
              <div className="text-slate-400">Canonical Cohort</div>
              <div className="text-white font-bold">1,000 Packages (700/150/150)</div>
            </div>
          </div>
        </div>

        {/* Top-Level Navigation Tabs */}
        <div className="flex space-x-2 mt-6 border-b border-slate-800 pb-3">
          <button
            onClick={() => setActiveMainTab("exposure")}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeMainTab === "exposure"
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                : "bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
          >
            <Network className="w-4 h-4" />
            <span>Task 1: Systemic Exposure (E1–E5)</span>
          </button>
          <button
            onClick={() => setActiveMainTab("risk")}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeMainTab === "risk"
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                : "bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Task 2: Risk Prioritization (R1–R4)</span>
          </button>
          <button
            onClick={() => setActiveMainTab("historical")}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeMainTab === "historical"
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                : "bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800"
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
            {[
              { id: "E1", name: "Manifest Baseline", feats: "11 feats", f1: "0.4660", prauc: "0.2880", roc: "0.6418", highlight: false },
              { id: "E2", name: "Enhanced Metadata", feats: "21 feats", f1: "0.5517", prauc: "0.5237", roc: "0.8062", highlight: false },
              { id: "E3", name: "Graph-Aware (Best)", feats: "11 feats", f1: "0.8475", prauc: "0.8984", roc: "0.9700", highlight: true },
              { id: "E4", name: "Metadata + Graph", feats: "32 feats", f1: "0.8136", prauc: "0.8923", roc: "0.9681", highlight: false },
              { id: "E5", name: "Full Features + Vuln", feats: "40 feats", f1: "0.8136", prauc: "0.8923", roc: "0.9681", highlight: false },
            ].map((exp) => (
              <div
                key={exp.id}
                onClick={() => setSelectedExposureExp(exp.id)}
                className={`cursor-pointer p-4 rounded-xl border transition-all ${
                  selectedExposureExp === exp.id
                    ? "bg-indigo-950/60 border-indigo-500 shadow-md ring-1 ring-indigo-500"
                    : "bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40"
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-indigo-400">{exp.id}</span>
                  <span className="text-slate-500">{exp.feats}</span>
                </div>
                <div className="text-sm font-semibold text-white truncate">{exp.name}</div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-xs text-slate-400">Best F1:</span>
                  <span className={`text-base font-bold ${exp.highlight ? "text-emerald-400" : "text-slate-200"}`}>
                    {exp.f1}
                  </span>
                </div>
                <div className="flex items-baseline justify-between text-xs text-slate-400 mt-0.5">
                  <span>PR-AUC:</span>
                  <span className="font-medium text-slate-300">{exp.prauc}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Academic Limitation Banner */}
          <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-start space-x-3 text-amber-200 text-xs">
            <Info className="w-5 h-5 flex-shrink-0 text-amber-400 mt-0.5" />
            <div className="space-y-1">
              <div>
                <span className="font-bold text-amber-300 uppercase tracking-wide mr-2">Scientific Framing:</span>
                Task 1 predicts <strong>graph-derived systemic exposure</strong> (downstream dependents blast radius &ge; 8)
                derived from the induced runtime dependency network. It does <em>not</em> predict software vulnerability
                presence or malware.
              </div>
              <div className="text-amber-200/80">
                <strong>Transductive &amp; Temporal Disclosures:</strong> Graph metrics (E3–E5) are evaluated in a transductive setting on the observed 1,000-node graph (inductive cold-start generalization to unobserved external nodes is not claimed). Enhanced metadata features reflect cumulative cross-sectional snapshot state. Adding available OSV vulnerability features (E5 vs E4) did not produce a measurable improvement in exposure prediction.
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Benchmark Table */}
            <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                    <Sliders className="w-5 h-5 text-indigo-400" />
                    <span>Six-Model Benchmark — {selectedExposureExp}</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {exposureData?.experiment_descriptions[selectedExposureExp]}
                  </p>
                </div>

                {/* View Filter Switch */}
                <div className="flex items-center space-x-1 bg-slate-800 p-1 rounded-lg text-xs">
                  <button
                    onClick={() => setExposureViewFilter("VIEW_B")}
                    className={`px-2.5 py-1 rounded font-medium ${
                      exposureViewFilter === "VIEW_B" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    View B (&tau;*)
                  </button>
                  <button
                    onClick={() => setExposureViewFilter("VIEW_A")}
                    className={`px-2.5 py-1 rounded font-medium ${
                      exposureViewFilter === "VIEW_A" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    View A (0.50)
                  </button>
                  <button
                    onClick={() => setExposureViewFilter("ALL")}
                    className={`px-2.5 py-1 rounded font-medium ${
                      exposureViewFilter === "ALL" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    All Views
                  </button>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-800/40">
                      <th className="py-2.5 px-3">Model</th>
                      <th className="py-2.5 px-2">View (&tau;)</th>
                      <th className="py-2.5 px-2">Accuracy</th>
                      <th className="py-2.5 px-2">Precision</th>
                      <th className="py-2.5 px-2">Recall</th>
                      <th className="py-2.5 px-2 font-bold text-white">F1 Score</th>
                      <th className="py-2.5 px-2">PR-AUC</th>
                      <th className="py-2.5 px-2">ROC-AUC</th>
                      <th className="py-2.5 px-2">CM (TP/FP/TN/FN)</th>
                      <th className="py-2.5 px-2">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {filteredExposureRecords.map((r, idx) => {
                      const isBestInExp = r.f1_score >= 0.84 || (selectedExposureExp === "E1" && r.f1_score >= 0.46);
                      return (
                        <tr
                          key={idx}
                          className={`hover:bg-slate-800/30 transition-colors ${
                            isBestInExp && r.view.includes("View B") ? "bg-emerald-950/20" : ""
                          }`}
                        >
                          <td className="py-2 px-3 font-medium text-white flex items-center space-x-1.5">
                            {isBestInExp && r.view.includes("View B") && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            )}
                            <span>{r.model_name}</span>
                          </td>
                          <td className="py-2 px-2 text-slate-400 whitespace-nowrap">
                            &tau;={r.decision_threshold.toFixed(2)}
                          </td>
                          <td className="py-2 px-2 text-slate-300">{(r.accuracy * 100).toFixed(1)}%</td>
                          <td className="py-2 px-2 text-slate-300">{r.precision.toFixed(4)}</td>
                          <td className="py-2 px-2 text-slate-300">{r.recall.toFixed(4)}</td>
                          <td className="py-2 px-2 font-bold text-emerald-400">{r.f1_score.toFixed(4)}</td>
                          <td className="py-2 px-2 text-indigo-300 font-medium">{r.pr_auc.toFixed(4)}</td>
                          <td className="py-2 px-2 text-slate-300">{r.roc_auc.toFixed(4)}</td>
                          <td className="py-2 px-2 text-slate-400 font-mono text-[11px]">
                            {r.true_positives}/{r.false_positives}/{r.true_negatives}/{r.false_negatives}
                          </td>
                          <td className="py-2 px-2 text-slate-500">{r.training_time_seconds.toFixed(2)}s</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right Col: Live Systemic Exposure Predictor */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <Gauge className="w-5 h-5 text-indigo-400" />
                  <span>Live Exposure Predictor</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Interactive prediction across E1–E5 with ground-truth comparison.
                </p>

                {/* Quick Presets */}
                <div className="mt-3">
                  <div className="text-xs text-slate-500 font-semibold mb-1">Quick Benchmarks:</div>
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
                        className="px-2 py-1 bg-slate-800 hover:bg-indigo-600/30 text-slate-300 hover:text-white rounded text-xs transition"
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
                      <label className="text-[11px] font-semibold text-slate-400">Package Name</label>
                      <input
                        type="text"
                        value={expPkgName}
                        onChange={(e) => setExpPkgName(e.target.value)}
                        className="w-full mt-1 bg-slate-800/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-slate-400">SemVer Release</label>
                      <input
                        type="text"
                        value={expVersion}
                        onChange={(e) => setExpVersion(e.target.value)}
                        className="w-full mt-1 bg-slate-800/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] font-semibold text-slate-400">Direct Deps</label>
                      <input
                        type="number"
                        min="0"
                        value={expDirectDeps}
                        onChange={(e) => setExpDirectDeps(Number(e.target.value))}
                        className="w-full mt-1 bg-slate-800/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-slate-400">Active Feature Set</label>
                      <select
                        value={selectedExposureExp}
                        onChange={(e) => setSelectedExposureExp(e.target.value)}
                        className="w-full mt-1 bg-slate-800/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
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
                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold rounded-lg text-xs shadow-md transition flex items-center justify-center space-x-2"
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
                    <div className="text-red-400 text-xs mt-1">{expPredictError}</div>
                  )}
                </div>

                {/* Prediction Result Display */}
                {expPredictResult && (
                  <div className="mt-4 p-3 bg-slate-800/80 border border-slate-700/60 rounded-xl space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">Predicted Classification:</span>
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-bold ${
                          expPredictResult.predicted_label === 1
                            ? "bg-red-500/20 text-red-400 border border-red-500/30"
                            : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                        }`}
                      >
                        {expPredictResult.exposure_classification}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Calibrated Probability:</span>
                      <span className="font-mono font-bold text-white">
                        {(expPredictResult.calibrated_probability * 100).toFixed(1)}% (Threshold: &ge;{" "}
                        {(expPredictResult.decision_threshold * 100).toFixed(1)}%)
                      </span>
                    </div>

                    {expPredictResult.ground_truth?.ground_truth_available && (
                      <div className="pt-2 border-t border-slate-700/50 text-[11px] space-y-1">
                        <div className="text-slate-400 font-semibold">Observed Ground Truth:</div>
                        <div className="flex justify-between text-slate-300">
                          <span>Downstream Reach:</span>
                          <span className="font-bold">{expPredictResult.ground_truth.measured_downstream_reach} packages</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span>Validation Assessment:</span>
                          <span className="font-bold text-emerald-400">{expPredictResult.ground_truth.assessment}</span>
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
          <div className="p-4 bg-indigo-950/40 border border-indigo-500/30 rounded-xl flex items-start space-x-3 text-indigo-200 text-xs">
            <Info className="w-5 h-5 flex-shrink-0 text-indigo-400 mt-0.5" />
            <div className="space-y-1">
              <div>
                <span className="font-bold text-white uppercase tracking-wide mr-2">M7 Surrogate Framing:</span>
                Task 2 investigates learning SentinelGraph's multi-metric risk ranking formula:
                <code className="mx-1 px-1.5 py-0.5 bg-slate-800 rounded text-amber-300 font-mono">
                  M7 = 0.5 &times; S_vuln + 0.5 &times; S_graph
                </code>
                This operates as an explicit machine learning surrogate to evaluate whether ML models can approximate
                analytical multi-metric cybersecurity triage when graph or vulnerability features are withheld or provided.
              </div>
              <div className="text-indigo-200/80">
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
                    ? "bg-indigo-950/60 border-indigo-500 shadow-md ring-1 ring-indigo-500"
                    : "bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40"
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-indigo-400">{exp.id}</span>
                  <span className="text-slate-500">{exp.feats}</span>
                </div>
                <div className="text-sm font-semibold text-white">{exp.name}</div>
                <div className="mt-2.5 space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Regression R&sup2;:</span>
                    <span className={`font-bold ${parseFloat(exp.r2) > 0.9 ? "text-emerald-400" : "text-amber-400"}`}>
                      {exp.r2}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Spearman &rho;:</span>
                    <span className="font-medium text-slate-300">{exp.sp}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Top 20% F1:</span>
                    <span className={`font-bold ${parseFloat(exp.f1) > 0.9 ? "text-emerald-400" : "text-slate-300"}`}>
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
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg">
                <h3 className="text-lg font-bold text-white flex items-center space-x-2 mb-1">
                  <TrendingUp className="w-5 h-5 text-indigo-400" />
                  <span>Continuous M7 Regression — {selectedRiskExp}</span>
                </h3>
                <p className="text-xs text-slate-400 mb-3">
                  Predicting continuous risk score M7 &isin; [0, 100]. Notice how R&sup2; leaps from 0.16 to &gt;0.99
                  when dependency graph metrics are provided.
                </p>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-800/40">
                        <th className="py-2.5 px-3">Model</th>
                        <th className="py-2.5 px-2">MAE</th>
                        <th className="py-2.5 px-2">RMSE</th>
                        <th className="py-2.5 px-2 font-bold text-white">R&sup2; Score</th>
                        <th className="py-2.5 px-2 font-bold text-indigo-300">Spearman &rho;</th>
                        <th className="py-2.5 px-2">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {currentRiskRegRecords.map((r, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                          <td className="py-2 px-3 font-medium text-white">{r.model_name}</td>
                          <td className="py-2 px-2 text-slate-300">{r.mae.toFixed(4)}</td>
                          <td className="py-2 px-2 text-slate-300">{r.rmse.toFixed(4)}</td>
                          <td className={`py-2 px-2 font-bold ${r.r2_score > 0.9 ? "text-emerald-400" : "text-amber-400"}`}>
                            {r.r2_score.toFixed(4)}
                          </td>
                          <td className="py-2 px-2 font-bold text-indigo-300">{r.spearman_rho.toFixed(4)}</td>
                          <td className="py-2 px-2 text-slate-500">{r.training_time_seconds.toFixed(2)}s</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* High-Priority Classification Table */}
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                      <ShieldAlert className="w-5 h-5 text-indigo-400" />
                      <span>High-Priority Classification &amp; Sensitivity — {selectedRiskExp}</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Classifying packages into cohort-relative top priority tiers.
                    </p>
                  </div>
                  <div className="flex items-center space-x-1 bg-slate-800 p-1 rounded-lg text-xs">
                    {["Top 20% (Primary)", "Top 10%", "Top 25%"].map((tier) => (
                      <button
                        key={tier}
                        onClick={() => setRiskCutoffTier(tier)}
                        className={`px-2.5 py-1 rounded font-medium ${
                          riskCutoffTier.startsWith(tier.split(" ")[0])
                            ? "bg-indigo-600 text-white"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-800/40">
                        <th className="py-2.5 px-3">Model</th>
                        <th className="py-2.5 px-2">Threshold (&tau;*)</th>
                        <th className="py-2.5 px-2">Accuracy</th>
                        <th className="py-2.5 px-2">Precision</th>
                        <th className="py-2.5 px-2">Recall</th>
                        <th className="py-2.5 px-2 font-bold text-white">F1 Score</th>
                        <th className="py-2.5 px-2">PR-AUC</th>
                        <th className="py-2.5 px-2">ROC-AUC</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {currentRiskClfRecords.map((r, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                          <td className="py-2 px-3 font-medium text-white">{r.model_name}</td>
                          <td className="py-2 px-2 text-slate-400">&tau;={r.decision_threshold.toFixed(2)}</td>
                          <td className="py-2 px-2 text-slate-300">{(r.accuracy * 100).toFixed(1)}%</td>
                          <td className="py-2 px-2 text-slate-300">{r.precision.toFixed(4)}</td>
                          <td className="py-2 px-2 text-slate-300">{r.recall.toFixed(4)}</td>
                          <td className={`py-2 px-2 font-bold ${r.f1_score > 0.9 ? "text-emerald-400" : "text-amber-400"}`}>
                            {r.f1_score.toFixed(4)}
                          </td>
                          <td className="py-2 px-2 text-indigo-300 font-medium">{r.pr_auc.toFixed(4)}</td>
                          <td className="py-2 px-2 text-slate-300">{r.roc_auc.toFixed(4)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Right Col: Live Risk Predictor */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <Gauge className="w-5 h-5 text-indigo-400" />
                  <span>Live Risk Prioritizer</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Evaluate package continuous M7 risk score and high-priority classification.
                </p>

                {/* Quick Presets */}
                <div className="mt-3">
                  <div className="text-xs text-slate-500 font-semibold mb-1">Canonical Benchmarks:</div>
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
                        className="px-2 py-1 bg-slate-800 hover:bg-indigo-600/30 text-slate-300 hover:text-white rounded text-xs transition"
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
                      <label className="text-[11px] font-semibold text-slate-400">Package Name</label>
                      <input
                        type="text"
                        value={riskPkgName}
                        onChange={(e) => setRiskPkgName(e.target.value)}
                        className="w-full mt-1 bg-slate-800/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-slate-400">Version</label>
                      <input
                        type="text"
                        value={riskVersion}
                        onChange={(e) => setRiskVersion(e.target.value)}
                        className="w-full mt-1 bg-slate-800/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] font-semibold text-slate-400">Direct Deps</label>
                      <input
                        type="number"
                        min="0"
                        value={riskDirectDeps}
                        onChange={(e) => setRiskDirectDeps(Number(e.target.value))}
                        className="w-full mt-1 bg-slate-800/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-slate-400">OSV Advisories</label>
                      <input
                        type="number"
                        min="0"
                        value={riskAdvisories}
                        onChange={(e) => setRiskAdvisories(Number(e.target.value))}
                        className="w-full mt-1 bg-slate-800/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-400">Feature Group</label>
                    <select
                      value={selectedRiskExp}
                      onChange={(e) => setSelectedRiskExp(e.target.value)}
                      className="w-full mt-1 bg-slate-800/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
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
                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold rounded-lg text-xs shadow-md transition flex items-center justify-center space-x-2"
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
                    <div className="text-red-400 text-xs mt-1">{riskPredictError}</div>
                  )}
                </div>

                {/* Risk Prediction Result Display */}
                {riskPredictResult && (
                  <div className="mt-4 p-3.5 bg-slate-800/80 border border-slate-700/60 rounded-xl space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">Predicted M7 Risk Score:</span>
                      <span className="text-lg font-extrabold text-white font-mono">
                        {riskPredictResult.predicted_risk_score.toFixed(2)} / 100
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">Risk Tier &amp; Priority:</span>
                      <div className="flex space-x-1.5">
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                            riskPredictResult.risk_tier.includes("CRITICAL")
                              ? "bg-red-500/20 text-red-400 border border-red-500/30"
                              : riskPredictResult.risk_tier.includes("HIGH")
                              ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                              : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          }`}
                        >
                          {riskPredictResult.risk_tier}
                        </span>
                        {riskPredictResult.is_high_priority && (
                          <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                            Top 20%
                          </span>
                        )}
                      </div>
                    </div>

                    {riskPredictResult.ground_truth?.ground_truth_available && (
                      <div className="pt-2 border-t border-slate-700/50 text-[11px] space-y-1">
                        <div className="text-slate-400 font-semibold">Canonical M7 Ground Truth:</div>
                        <div className="flex justify-between text-slate-300">
                          <span>Analytical M7 Score:</span>
                          <span className="font-bold">{riskPredictResult.ground_truth.canonical_m7_score?.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span>Canonical Rank:</span>
                          <span className="font-bold">Rank #{riskPredictResult.ground_truth.canonical_m7_rank}</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span>Surrogate Absolute Error:</span>
                          <span className="font-bold text-emerald-400">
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
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center space-x-3 text-slate-300">
            <BarChart3 className="w-6 h-6 text-indigo-400" />
            <div>
              <h3 className="text-xl font-bold text-white">Historical 9-Model Benchmark Provenance</h3>
              <p className="text-xs text-slate-400">
                Authoritative evaluation records across 7 Apache Spark MLlib implementations and 2 native models
                (all_model_metrics.csv).
              </p>
            </div>
          </div>

          <div className="overflow-x-auto mt-4">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-800/40">
                  <th className="py-2.5 px-3">ID</th>
                  <th className="py-2.5 px-3">Model</th>
                  <th className="py-2.5 px-2">Library</th>
                  <th className="py-2.5 px-2">View (&tau;)</th>
                  <th className="py-2.5 px-2">Accuracy</th>
                  <th className="py-2.5 px-2">Precision</th>
                  <th className="py-2.5 px-2">Recall</th>
                  <th className="py-2.5 px-2 font-bold text-white">F1 Score</th>
                  <th className="py-2.5 px-2">ROC-AUC</th>
                  <th className="py-2.5 px-2">PR-AUC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {(nineModelsData?.metrics || []).map((m, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                    <td className="py-2 px-3 text-slate-500 font-mono">#{m.model_id}</td>
                    <td className="py-2 px-3 font-medium text-white">{m.model_name}</td>
                    <td className="py-2 px-2 text-slate-400">{m.implementation_library}</td>
                    <td className="py-2 px-2 text-slate-400">&tau;={m.decision_threshold.toFixed(2)}</td>
                    <td className="py-2 px-2 text-slate-300">{(m.accuracy * 100).toFixed(1)}%</td>
                    <td className="py-2 px-2 text-slate-300">{m.precision.toFixed(4)}</td>
                    <td className="py-2 px-2 text-slate-300">{m.recall.toFixed(4)}</td>
                    <td className="py-2 px-2 font-bold text-emerald-400">{m.f1_score.toFixed(4)}</td>
                    <td className="py-2 px-2 text-slate-300">{m.roc_auc.toFixed(4)}</td>
                    <td className="py-2 px-2 text-indigo-300 font-medium">{m.pr_auc.toFixed(4)}</td>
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
