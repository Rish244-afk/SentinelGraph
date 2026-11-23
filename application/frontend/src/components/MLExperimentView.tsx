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
} from "lucide-react";
import {
  api,
  SixModelRecord,
  BestModelDetails,
  PredictionResult,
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
  const [activeSubTab, setActiveSubTab] = useState<"predict" | "six_models" | "best_model" | "nine_models">("predict");

  // State for Six Models
  const [sixModels, setSixModels] = useState<SixModelRecord[]>([]);
  const [selectedModelName, setSelectedModelName] = useState<string>("CatBoost");
  const [filterView, setFilterView] = useState<"ALL" | "VIEW_B" | "VIEW_A">("VIEW_B");

  // State for Best Model
  const [bestModel, setBestModel] = useState<BestModelDetails | null>(null);

  // State for Historical 9 Models
  const [nineModelsData, setNineModelsData] = useState<MLNineModelData | null>(null);

  // State for Prediction Form
  const [packageName, setPackageName] = useState<string>("chalk");
  const [version, setVersion] = useState<string>("5.3.0");
  const [directDeps, setDirectDeps] = useState<number>(0);
  const [devDeps, setDevDeps] = useState<number>(10);
  const [peerDeps, setPeerDeps] = useState<number>(0);
  const [optionalDeps, setOptionalDeps] = useState<number>(0);
  const [predictionResult, setPredictionResult] = useState<PredictionResult | null>(null);
  const [predicting, setPredicting] = useState<boolean>(false);
  const [predictError, setPredictError] = useState<string | null>(null);

  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Load initial benchmark data
  useEffect(() => {
    let mounted = true;
    setLoading(true);

    Promise.allSettled([
      api.getSixModels(),
      api.getBestModel(),
      api.getMLMetrics(),
    ]).then(([resSix, resBest, resNine]) => {
      if (!mounted) return;

      if (resSix.status === "fulfilled") {
        setSixModels(resSix.value.metrics);
        setSelectedModelName(resSix.value.selected_model);
      }
      if (resBest.status === "fulfilled") {
        setBestModel(resBest.value);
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

  // Pre-fill helper
  const handleLoadPreset = (
    name: string,
    ver: string,
    direct: number,
    dev: number,
    peer: number = 0,
    opt: number = 0
  ) => {
    setPackageName(name);
    setVersion(ver);
    setDirectDeps(direct);
    setDevDeps(dev);
    setPeerDeps(peer);
    setOptionalDeps(opt);
    setPredictError(null);
  };

  // Run prediction
  const handleExecutePrediction = async () => {
    setPredicting(true);
    setPredictError(null);
    try {
      const res = await api.predictExposure(
        {
          package_name: packageName,
          latest_version: version,
          direct_dependencies_count: directDeps,
          dev_dependencies_count: devDeps,
          peer_dependencies_count: peerDeps,
          optional_dependencies_count: optionalDeps,
        },
        true
      );
      setPredictionResult(res);
    } catch (err: any) {
      setPredictError(err.message || "Prediction execution failed.");
    } finally {
      setPredicting(false);
    }
  };

  // Auto-run first prediction on mount for preset
  useEffect(() => {
    if (!predictionResult) {
      handleExecutePrediction();
    }
  }, []);

  const filteredSixModels = sixModels.filter((m) => {
    if (filterView === "ALL") return true;
    if (filterView === "VIEW_B") return m.view.includes("View B");
    if (filterView === "VIEW_A") return m.view.includes("View A");
    return true;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* 1. Header & Mandatory Scientific Boundary Notice */}
      <div className="glass-panel p-6 space-y-4 border-l-4 border-l-[#D4FF32]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold text-[#D4FF32] bg-[#D4FF32]/10 px-2 py-0.5 rounded border border-[#D4FF32]/20 uppercase">
                Machine Learning Module
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                Six Evaluated Approaches • Calibrated CatBoost In Production
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
              Topological Exposure Prediction &amp; Model Benchmark
            </h1>
            <p className="text-xs text-slate-400">
              Inference pipeline predicting transitive supply chain blast radius (&ge; 8 dependents) from publish-time manifest metadata.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 flex items-center gap-2 text-xs font-mono">
              <Target className="w-3.5 h-3.5 text-[#D4FF32]" />
              <span className="text-slate-400">Production Model:</span>
              <span className="text-white font-bold">{selectedModelName}</span>
              <span className="text-[#D4FF32] text-[11px]">(&tau;*=0.29)</span>
            </div>
          </div>
        </div>

        {/* Honest Scientific Framing Banner */}
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3.5">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs">
            <div className="font-bold text-amber-300 font-mono tracking-wide uppercase">
              Scientific Framing &amp; Boundary Notice
            </div>
            <p className="text-amber-200/90 font-medium leading-relaxed">
              "Offline experiment. Predicts a graph-derived label from manifest metadata. Weak but real signal; not used by the risk scores."
            </p>
            <p className="text-slate-300 text-[11px] leading-relaxed pt-1">
              <strong>Exposure Prominence vs. Vulnerability:</strong> This ML pipeline predicts whether a package will occupy the top ~20% of
              downstream dependency blast radius in the verified runtime network (transitive reach &ge; 8),
              <strong> NOT whether a package contains security vulnerabilities (CVEs)</strong>. Manifest signals (such as dependency counts and SemVer stability)
              reflect developer usage patterns, not software defect frequency. All M1–M8 risk prioritizations and remediation knapsack solvers operate strictly independently.
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 pt-2 border-t border-white/5 overflow-x-auto text-xs font-mono">
          <button
            onClick={() => setActiveSubTab("predict")}
            className={`px-3.5 py-2 rounded-lg font-bold transition-all flex items-center gap-2 ${
              activeSubTab === "predict"
                ? "bg-[#D4FF32] text-[#07080C] shadow-sm"
                : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
            }`}
          >
            <Gauge className="w-3.5 h-3.5" />
            Live Exposure Predictor
          </button>
          <button
            onClick={() => setActiveSubTab("six_models")}
            className={`px-3.5 py-2 rounded-lg font-bold transition-all flex items-center gap-2 ${
              activeSubTab === "six_models"
                ? "bg-[#D4FF32] text-[#07080C] shadow-sm"
                : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            Six-Model Benchmark
          </button>
          <button
            onClick={() => setActiveSubTab("best_model")}
            className={`px-3.5 py-2 rounded-lg font-bold transition-all flex items-center gap-2 ${
              activeSubTab === "best_model"
                ? "bg-[#D4FF32] text-[#07080C] shadow-sm"
                : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Best Model &amp; Selection Rationale
          </button>
          <button
            onClick={() => setActiveSubTab("nine_models")}
            className={`px-3.5 py-2 rounded-lg font-bold transition-all flex items-center gap-2 ${
              activeSubTab === "nine_models"
                ? "bg-[#D4FF32] text-[#07080C] shadow-sm"
                : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Historical Baseline (9 Models)
          </button>
        </div>
      </div>

      {/* 2. Sub-Tab 1: Live Exposure Predictor */}
      {activeSubTab === "predict" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Input Form Column */}
            <div className="lg:col-span-5 glass-panel p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <FileCode className="w-4 h-4 text-[#D4FF32]" />
                  <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wide">
                    Package Manifest Input
                  </h3>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">11 Pure Manifest Predictors</span>
              </div>

              {/* Presets */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                  Load Preset Scenarios:
                </label>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleLoadPreset("chalk", "5.3.0", 0, 10, 0, 0)}
                    className="px-2 py-1 rounded bg-white/[0.04] hover:bg-[#D4FF32]/20 hover:text-[#D4FF32] text-[11px] font-mono text-slate-300 border border-white/5 transition-all"
                  >
                    chalk (High Reach=54)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLoadPreset("semver", "7.6.3", 0, 8, 0, 0)}
                    className="px-2 py-1 rounded bg-white/[0.04] hover:bg-[#D4FF32]/20 hover:text-[#D4FF32] text-[11px] font-mono text-slate-300 border border-white/5 transition-all"
                  >
                    semver (High Reach=67)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLoadPreset("picomatch", "4.0.2", 0, 12, 0, 0)}
                    className="px-2 py-1 rounded bg-white/[0.04] hover:bg-[#D4FF32]/20 hover:text-[#D4FF32] text-[11px] font-mono text-slate-300 border border-white/5 transition-all"
                  >
                    picomatch (High Reach=96)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLoadPreset("express", "4.18.2", 28, 16, 0, 0)}
                    className="px-2 py-1 rounded bg-white/[0.04] hover:bg-[#D4FF32]/20 hover:text-[#D4FF32] text-[11px] font-mono text-slate-300 border border-white/5 transition-all"
                  >
                    express (Low Reach=5)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLoadPreset("internal-auth-service", "0.9.1", 4, 18, 1, 0)}
                    className="px-2 py-1 rounded bg-white/[0.04] hover:bg-cyan-500/20 hover:text-cyan-400 text-[11px] font-mono text-slate-300 border border-white/5 transition-all"
                  >
                    custom-app (External)
                  </button>
                </div>
              </div>

              {/* Form Inputs */}
              <div className="space-y-3 pt-2">
                <div>
                  <label className="text-[11px] font-mono text-slate-400 block mb-1">Package Name</label>
                  <input
                    type="text"
                    value={packageName}
                    onChange={(e) => setPackageName(e.target.value)}
                    className="w-full bg-[#07080C] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#D4FF32]"
                    placeholder="e.g. lodash, @babel/core"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono text-slate-400 block mb-1">Latest Version (SemVer)</label>
                  <input
                    type="text"
                    value={version}
                    onChange={(e) => setVersion(e.target.value)}
                    className="w-full bg-[#07080C] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#D4FF32]"
                    placeholder="e.g. 1.0.0, 0.4.2"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-mono text-slate-400 block mb-1">Direct Dependencies</label>
                    <input
                      type="number"
                      min="0"
                      value={directDeps}
                      onChange={(e) => setDirectDeps(Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-full bg-[#07080C] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#D4FF32]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-slate-400 block mb-1">Dev Dependencies</label>
                    <input
                      type="number"
                      min="0"
                      value={devDeps}
                      onChange={(e) => setDevDeps(Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-full bg-[#07080C] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#D4FF32]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-mono text-slate-400 block mb-1">Peer Dependencies</label>
                    <input
                      type="number"
                      min="0"
                      value={peerDeps}
                      onChange={(e) => setPeerDeps(Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-full bg-[#07080C] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#D4FF32]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-slate-400 block mb-1">Optional Dependencies</label>
                    <input
                      type="number"
                      min="0"
                      value={optionalDeps}
                      onChange={(e) => setOptionalDeps(Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-full bg-[#07080C] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#D4FF32]"
                    />
                  </div>
                </div>
              </div>

              {predictError && (
                <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                  {predictError}
                </div>
              )}

              <button
                type="button"
                onClick={handleExecutePrediction}
                disabled={predicting}
                className="w-full btn-primary text-xs flex items-center justify-center gap-2 mt-2"
              >
                {predicting ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-[#07080C]/30 border-t-[#07080C] rounded-full animate-spin" />
                    Running In-Memory Inference...
                  </>
                ) : (
                  <>
                    <Target className="w-4 h-4 fill-current" />
                    Predict Systemic Exposure
                  </>
                )}
              </button>
            </div>

            {/* Inference Output Column */}
            <div className="lg:col-span-7 space-y-6">
              {predictionResult ? (
                <div className="glass-panel p-5 space-y-5 animate-fadeIn">
                  {/* Top Result Banner */}
                  <div
                    className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      predictionResult.predicted_label === 1
                        ? "bg-rose-500/10 border-rose-500/30 text-rose-200"
                        : "bg-emerald-500/10 border-emerald-500/30 text-emerald-200"
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="text-[10px] font-mono uppercase tracking-wider opacity-80">
                        Predicted Exposure Classification
                      </div>
                      <div className="text-lg font-extrabold font-mono tracking-tight flex items-center gap-2">
                        {predictionResult.exposure_classification}
                        {predictionResult.predicted_label === 1 ? (
                          <AlertTriangle className="w-5 h-5 text-rose-400" />
                        ) : (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        )}
                      </div>
                    </div>

                    <div className="text-right sm:text-right">
                      <div className="text-[10px] font-mono uppercase tracking-wider opacity-80">
                        Confidence Tier
                      </div>
                      <div className="text-sm font-bold font-mono">
                        {predictionResult.confidence_tier} Confidence
                      </div>
                    </div>
                  </div>

                  {/* Calibrated Probability Gauge */}
                  <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-400">Calibrated Exposure Probability:</span>
                      <span className="text-white font-bold">
                        {(predictionResult.calibrated_probability * 100).toFixed(2)}%
                      </span>
                    </div>

                    {/* Progress Bar with Threshold Marker */}
                    <div className="relative w-full h-3 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 rounded-full ${
                          predictionResult.predicted_label === 1 ? "bg-rose-500" : "bg-emerald-500"
                        }`}
                        style={{ width: `${Math.min(100, predictionResult.calibrated_probability * 100)}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                      <span>0%</span>
                      <span className="text-amber-400 font-bold">
                        Calibrated Threshold &tau;* = {predictionResult.decision_threshold.toFixed(2)}
                      </span>
                      <span>100%</span>
                    </div>
                  </div>

                  {/* Ground-Truth Empirical Comparison Card */}
                  {predictionResult.ground_truth && (
                    <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3">
                      <div className="flex items-center justify-between border-b border-white/10 pb-2">
                        <div className="flex items-center gap-2 text-xs font-mono font-bold text-white uppercase">
                          <Database className="w-3.5 h-3.5 text-[#D4FF32]" />
                          Empirical Graph Ground-Truth Comparison
                        </div>
                        {predictionResult.ground_truth.ground_truth_available && (
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                              predictionResult.ground_truth.prediction_matches_actual
                                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                : "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                            }`}
                          >
                            {predictionResult.ground_truth.assessment}
                          </span>
                        )}
                      </div>

                      {predictionResult.ground_truth.ground_truth_available ? (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                          <div className="p-2.5 rounded bg-white/[0.02] border border-white/5">
                            <span className="text-[10px] text-slate-500 block uppercase">Measured Reach</span>
                            <span className="text-white font-bold text-sm">
                              {predictionResult.ground_truth.measured_downstream_reach}
                            </span>
                            <span className="text-[10px] text-slate-500 block">runtime dependents</span>
                          </div>
                          <div className="p-2.5 rounded bg-white/[0.02] border border-white/5">
                            <span className="text-[10px] text-slate-500 block uppercase">Measured In-Degree</span>
                            <span className="text-white font-bold text-sm">
                              {predictionResult.ground_truth.measured_in_degree}
                            </span>
                            <span className="text-[10px] text-slate-500 block">direct callers</span>
                          </div>
                          <div className="p-2.5 rounded bg-white/[0.02] border border-white/5">
                            <span className="text-[10px] text-slate-500 block uppercase">Measured PageRank</span>
                            <span className="text-white font-bold text-sm">
                              {predictionResult.ground_truth.measured_pagerank}
                            </span>
                            <span className="text-[10px] text-slate-500 block">&alpha;=0.85 centrality</span>
                          </div>
                          <div className="p-2.5 rounded bg-white/[0.02] border border-white/5">
                            <span className="text-[10px] text-slate-500 block uppercase">Observed Tier</span>
                            <span className="text-white font-bold text-xs truncate" title={predictionResult.ground_truth.ground_truth_exposure}>
                              {predictionResult.ground_truth.ground_truth_exposure}
                            </span>
                            <span className="text-[10px] text-slate-500 block">
                              Y={predictionResult.ground_truth.ground_truth_label}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="p-3 rounded bg-white/[0.02] text-xs text-slate-400">
                          {predictionResult.ground_truth.note}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Extracted 11 Predictors Table */}
                  <div className="space-y-2">
                    <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wide">
                      Extracted Manifest Predictors (X):
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
                      {Object.entries(predictionResult.extracted_features).map(([k, v]) => (
                        <div key={k} className="p-2 rounded bg-white/[0.02] border border-white/5 flex justify-between items-center">
                          <span className="text-slate-500 truncate mr-2" title={k}>{k}:</span>
                          <span className="text-white font-bold">{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Warnings if any */}
                  {predictionResult.warnings && predictionResult.warnings.length > 0 && (
                    <div className="p-3 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs space-y-1">
                      <div className="font-bold flex items-center gap-1.5 font-mono">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Input Diagnostics:
                      </div>
                      {predictionResult.warnings.map((w, idx) => (
                        <div key={idx}>• {w}</div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="glass-panel p-12 text-center text-slate-500 text-xs font-mono">
                  Loading prediction engine...
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. Sub-Tab 2: Six-Model Benchmark */}
      {activeSubTab === "six_models" && (
        <div className="glass-panel p-6 space-y-5 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wide flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#D4FF32]" />
                Six Evaluated Machine Learning Approaches
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Evaluated under identical stratified partitions (700 Train / 150 Val / 150 Test) with training-only MaxAbs scaling.
              </p>
            </div>

            {/* View Filter */}
            <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-lg border border-white/10 text-xs font-mono">
              <button
                onClick={() => setFilterView("VIEW_B")}
                className={`px-2.5 py-1 rounded transition-all ${
                  filterView === "VIEW_B" ? "bg-[#D4FF32] text-[#07080C] font-bold" : "text-slate-400 hover:text-white"
                }`}
              >
                View B (Tuned &tau;*)
              </button>
              <button
                onClick={() => setFilterView("VIEW_A")}
                className={`px-2.5 py-1 rounded transition-all ${
                  filterView === "VIEW_A" ? "bg-[#D4FF32] text-[#07080C] font-bold" : "text-slate-400 hover:text-white"
                }`}
              >
                View A (Default 0.50)
              </button>
              <button
                onClick={() => setFilterView("ALL")}
                className={`px-2.5 py-1 rounded transition-all ${
                  filterView === "ALL" ? "bg-[#D4FF32] text-[#07080C] font-bold" : "text-slate-400 hover:text-white"
                }`}
              >
                All Views
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02] text-slate-400 text-[11px]">
                  <th className="py-2.5 px-3">Model Approach</th>
                  <th className="py-2.5 px-3">Evaluation View</th>
                  <th className="py-2.5 px-3">&tau;</th>
                  <th className="py-2.5 px-3">Accuracy</th>
                  <th className="py-2.5 px-3">Precision</th>
                  <th className="py-2.5 px-3">Recall</th>
                  <th className="py-2.5 px-3">F1-Score</th>
                  <th className="py-2.5 px-3">PR-AUC</th>
                  <th className="py-2.5 px-3">ROC-AUC</th>
                  <th className="py-2.5 px-3">TP/FP/TN/FN</th>
                  <th className="py-2.5 px-3">Train Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredSixModels.map((m, idx) => {
                  const isWinning = m.model_name === selectedModelName && m.view.includes("View B");
                  return (
                    <tr
                      key={idx}
                      className={`hover:bg-white/[0.02] transition-colors ${
                        isWinning ? "bg-[#D4FF32]/5 border-l-2 border-l-[#D4FF32]" : ""
                      }`}
                    >
                      <td className="py-2.5 px-3 font-bold text-white flex items-center gap-2">
                        {m.model_name}
                        {isWinning && (
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#D4FF32]/20 text-[#D4FF32] border border-[#D4FF32]/30 font-bold uppercase">
                            Selected
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-slate-300">{m.view}</td>
                      <td className="py-2.5 px-3 text-amber-400 font-bold">{m.decision_threshold.toFixed(2)}</td>
                      <td className="py-2.5 px-3 text-slate-200">{(m.accuracy * 100).toFixed(1)}%</td>
                      <td className="py-2.5 px-3 text-slate-200">{(m.precision * 100).toFixed(1)}%</td>
                      <td className="py-2.5 px-3 text-slate-200">{(m.recall * 100).toFixed(1)}%</td>
                      <td className={`py-2.5 px-3 font-bold ${isWinning ? "text-[#D4FF32]" : "text-white"}`}>
                        {m.f1_score.toFixed(4)}
                      </td>
                      <td className="py-2.5 px-3 text-slate-300">{m.pr_auc.toFixed(4)}</td>
                      <td className="py-2.5 px-3 text-slate-300">{m.roc_auc.toFixed(4)}</td>
                      <td className="py-2.5 px-3 text-slate-400">
                        {m.true_positives}/{m.false_positives}/{m.true_negatives}/{m.false_negatives}
                      </td>
                      <td className="py-2.5 px-3 text-slate-500">{m.training_time_seconds.toFixed(2)}s</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Empirical Findings Callout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 text-xs">
            <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1.5">
              <div className="font-bold text-white font-mono flex items-center gap-1.5">
                <Info className="w-4 h-4 text-[#D4FF32]" />
                Class Imbalance &amp; Threshold Calibration
              </div>
              <p className="text-slate-400 leading-relaxed text-[11px]">
                Under the empirical 19.6% positive prior, View A (&tau;=0.50) collapses into degenerate majority-class
                predictions (80% accuracy with 0% recall and F1=0.00). Calibrating decision thresholds on the validation
                set (&tau;* &approx; 0.22–0.29) restores balanced positive detection (recall &ge; 50%).
              </p>
            </div>
            <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1.5">
              <div className="font-bold text-white font-mono flex items-center gap-1.5">
                <Target className="w-4 h-4 text-[#D4FF32]" />
                Individual vs. Ensemble Hybrid Performance
              </div>
              <p className="text-slate-400 leading-relaxed text-[11px]">
                While the hybrid ensemble (CatBoost + Extra Trees) achieves the highest raw discrimination (ROC-AUC 0.6789),
                standalone CatBoost significantly outperforms the ensemble on F1-score (0.4225 vs. 0.3662) and precision (36.6% vs. 31.7%),
                demonstrating that ensembles do not uniformly improve performance under small, imbalanced distributions.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 4. Sub-Tab 3: Best Model & Selection Rationale */}
      {activeSubTab === "best_model" && bestModel && (
        <div className="space-y-6 animate-fadeIn">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Winning Model Card */}
            <div className="glass-panel p-5 space-y-4 border-l-4 border-l-[#D4FF32]">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D4FF32]" />
                  <h3 className="text-sm font-bold text-white font-mono uppercase">
                    Selected Model Artifact
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-[#D4FF32] bg-[#D4FF32]/10 px-2 py-0.5 rounded">
                  v{bestModel.model_metadata.version}
                </span>
              </div>

              <div className="space-y-3 text-xs font-mono">
                <div>
                  <span className="text-slate-500 block">Model Architecture:</span>
                  <span className="text-white font-bold text-sm">
                    {bestModel.model_metadata.selected_model} ({bestModel.model_metadata.algorithm_class})
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Calibrated Decision Threshold:</span>
                  <span className="text-amber-400 font-bold">
                    &tau;* = {bestModel.model_metadata.calibrated_decision_threshold.toFixed(2)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Trained &amp; Validated Metrics (View B):</span>
                  <div className="grid grid-cols-3 gap-2 pt-1 text-slate-300">
                    <div className="p-2 rounded bg-black/40 border border-white/5">
                      F1-Score: <span className="text-white font-bold">{bestModel.model_metadata.performance_summary.view_b_calibrated.f1_score.toFixed(4)}</span>
                    </div>
                    <div className="p-2 rounded bg-black/40 border border-white/5">
                      Precision: <span className="text-white font-bold">{bestModel.model_metadata.performance_summary.view_b_calibrated.precision.toFixed(4)}</span>
                    </div>
                    <div className="p-2 rounded bg-black/40 border border-white/5">
                      Recall: <span className="text-white font-bold">{bestModel.model_metadata.performance_summary.view_b_calibrated.recall.toFixed(4)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-lg bg-black/50 border border-white/10 text-xs text-slate-300 space-y-1 leading-relaxed">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">
                  Selection Rationale:
                </span>
                <p className="text-[11px] text-slate-300">
                  {bestModel.model_metadata.selection_rationale}
                </p>
              </div>
            </div>

            {/* Feature Schema Contract */}
            <div className="glass-panel p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-sm font-bold text-white font-mono uppercase">
                    11-Feature Invariance Contract
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded">
                  Zero Network Leakage
                </span>
              </div>

              <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                {bestModel.feature_schema.features.map((feat, idx) => (
                  <div key={feat} className="p-2 rounded bg-white/[0.02] border border-white/5 text-xs font-mono">
                    <div className="flex items-center justify-between text-white font-bold">
                      <span>{idx + 1}. {feat}</span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      {bestModel.feature_schema.feature_descriptions[feat] || "Manifest predictor"}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. Sub-Tab 4: Historical Baseline (9 Models) */}
      {activeSubTab === "nine_models" && (
        <div className="glass-panel p-6 space-y-5 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wide flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-400" />
                Historical 9-Model Benchmark (Coursework Baseline)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Archival benchmark comparing 7 PySpark MLlib models and 2 native boosting libraries from all_model_metrics.csv.
              </p>
            </div>
          </div>

          {nineModelsData ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.02] text-slate-400 text-[11px]">
                    <th className="py-2.5 px-3">#</th>
                    <th className="py-2.5 px-3">Model Name</th>
                    <th className="py-2.5 px-3">Family / Library</th>
                    <th className="py-2.5 px-3">View</th>
                    <th className="py-2.5 px-3">&tau;</th>
                    <th className="py-2.5 px-3">Accuracy</th>
                    <th className="py-2.5 px-3">Precision</th>
                    <th className="py-2.5 px-3">Recall</th>
                    <th className="py-2.5 px-3">F1-Score</th>
                    <th className="py-2.5 px-3">PR-AUC</th>
                    <th className="py-2.5 px-3">ROC-AUC</th>
                    <th className="py-2.5 px-3">TP/FP/TN/FN</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {nineModelsData.metrics.map((m, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-2 px-3 text-slate-500">{m.model_id}</td>
                      <td className="py-2 px-3 font-bold text-white">{m.model_name}</td>
                      <td className="py-2 px-3 text-slate-400 text-[11px]">{m.algorithm_family} ({m.implementation_library})</td>
                      <td className="py-2 px-3 text-slate-300">{m.evaluation_view}</td>
                      <td className="py-2 px-3 text-amber-400 font-bold">{m.decision_threshold.toFixed(2)}</td>
                      <td className="py-2 px-3 text-slate-200">{(m.accuracy * 100).toFixed(1)}%</td>
                      <td className="py-2 px-3 text-slate-200">{(m.precision * 100).toFixed(1)}%</td>
                      <td className="py-2 px-3 text-slate-200">{(m.recall * 100).toFixed(1)}%</td>
                      <td className="py-2 px-3 text-white font-bold">{m.f1_score.toFixed(4)}</td>
                      <td className="py-2 px-3 text-slate-300">{m.pr_auc.toFixed(4)}</td>
                      <td className="py-2 px-3 text-slate-300">{m.roc_auc.toFixed(4)}</td>
                      <td className="py-2 px-3 text-slate-400">{m.tp}/{m.fp}/{m.tn}/{m.fn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-500 text-xs font-mono">
              Loading historical baseline data...
            </div>
          )}
        </div>
      )}
    </div>
  );
};
