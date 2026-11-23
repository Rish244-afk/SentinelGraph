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
} from "lucide-react";
import { api } from "../services/api";

interface MLMetricRecord {
  model_id: number;
  team_member: string;
  model_name: string;
  algorithm_family: string;
  implementation_library: string;
  evaluation_view: string;
  decision_threshold: number;
  accuracy: number;
  precision: number;
  recall: number;
  f1_score: number;
  pr_auc: number;
  roc_auc: number;
  tp: number;
  fp: number;
  tn: number;
  fn: number;
  training_time_seconds: number;
  inference_time_seconds: number;
  execution_status: string;
}

interface MLData {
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
  metrics: MLMetricRecord[];
}

export const MLExperimentView: React.FC = () => {
  const [data, setData] = useState<MLData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedView, setSelectedView] = useState<string>("ALL");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    api
      .getMLMetrics()
      .then((res) => {
        if (mounted) {
          setData(res);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(err.message || "Failed to load ML experiment metrics.");
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  const filteredMetrics = data
    ? data.metrics.filter((m) => {
        if (selectedView === "ALL") return true;
        if (selectedView === "VIEW_A") return m.evaluation_view.includes("Default 0.50");
        if (selectedView === "VIEW_B") return m.evaluation_view.includes("Validation-Tuned");
        return true;
      })
    : [];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* 1. Header Banner & Honest Scientific Framing */}
      <div className="glass-panel p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold text-[#D4FF32] bg-[#D4FF32]/10 px-2 py-0.5 rounded border border-[#D4FF32]/20 uppercase">
                Offline Supervised Learning Benchmark
              </span>
              <span className="text-[10px] font-mono text-slate-400">9 Models • Dual-View Evaluation</span>
            </div>
            <h1 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
              Machine Learning Systemic-Exposure Experiments
            </h1>
            <p className="text-xs text-slate-400">
              Comparative benchmark of 7 Apache Spark MLlib and 2 native tree-boosting estimators.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Database className="w-4 h-4 text-[#D4FF32]" />
            <span>Artifact: all_model_metrics.csv</span>
          </div>
        </div>

        {/* Mandatory Honest-Framing Banner */}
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
              <strong>Clarification:</strong> This experiment predicts topological exposure (whether a package has 8 or more runtime dependents),
              <strong> not OSV/CVE vulnerability status</strong>. Manifest predictors contain weak signals regarding popularity and scale;
              they do not predict software flaw occurrence or exploitability. These ML predictions are kept strictly offline and are not connected to
              the heuristic risk prioritizer (M1–M8) or the remediation knapsack optimizer.
            </p>
          </div>
        </div>

        {/* Experiment Context Cards */}
        {data && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Target Variable</span>
              <div className="text-xs font-mono font-bold text-white truncate" title={data.metadata.target}>
                dependents &ge; 8
              </div>
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Class Prior</span>
              <div className="text-xs font-mono font-bold text-white">
                {data.metadata.positive_negative_distribution} (19.6%)
              </div>
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Stratified Split</span>
              <div className="text-xs font-mono font-bold text-white">
                {data.metadata.split}
              </div>
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Status</span>
              <div className="text-xs font-mono font-bold text-emerald-400">
                Offline Verified
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2. Loading State */}
      {loading && (
        <div className="glass-panel p-12 text-center space-y-3">
          <div className="w-8 h-8 border-2 border-[#D4FF32]/20 border-t-[#D4FF32] rounded-full animate-spin mx-auto" />
          <p className="text-xs font-mono text-slate-400">Loading saved ML metrics from repository artifact...</p>
        </div>
      )}

      {/* 3. Error / Missing Artifact State */}
      {error && !loading && (
        <div className="glass-panel p-8 text-center space-y-3 border-l-4 border-l-rose-500">
          <AlertTriangle className="w-8 h-8 text-rose-400 mx-auto" />
          <h3 className="text-sm font-bold text-white">ML Metrics Artifact Unavailable</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">{error}</p>
          <p className="text-[11px] font-mono text-slate-500">
            Expected location: artifacts/ml_experiments/all_model_metrics.csv
          </p>
        </div>
      )}

      {/* 4. Table Controls & Filter */}
      {!loading && !error && data && (
        <div className="glass-panel p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                // Nine-Model Dual-View Benchmark Table
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Exact recorded metrics from authoritative CSV. No calculated or synthetic fields.
              </p>
            </div>

            {/* Threshold View Toggle */}
            <div className="flex items-center gap-1.5 bg-[#0B0D14] border border-white/10 rounded-lg p-0.5 text-xs font-mono">
              <button
                onClick={() => setSelectedView("ALL")}
                className={`px-3 py-1 rounded transition-colors ${
                  selectedView === "ALL"
                    ? "bg-[#D4FF32]/20 text-[#D4FF32] font-semibold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                All Views ({data.metrics.length})
              </button>
              <button
                onClick={() => setSelectedView("VIEW_B")}
                className={`px-3 py-1 rounded transition-colors ${
                  selectedView === "VIEW_B"
                    ? "bg-[#D4FF32]/20 text-[#D4FF32] font-semibold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Validation-Tuned (&tau;*)
              </button>
              <button
                onClick={() => setSelectedView("VIEW_A")}
                className={`px-3 py-1 rounded transition-colors ${
                  selectedView === "VIEW_A"
                    ? "bg-[#D4FF32]/20 text-[#D4FF32] font-semibold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Default 0.50
              </button>
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto">
            <table className="cyber-table">
              <thead>
                <tr>
                  <th>Model</th>
                  <th>Library</th>
                  <th>Threshold View</th>
                  <th>Decision &tau;</th>
                  <th>Precision</th>
                  <th>Recall</th>
                  <th>F1-Score</th>
                  <th>PR-AUC</th>
                  <th>ROC-AUC</th>
                  <th>TP</th>
                  <th>FP</th>
                  <th>TN</th>
                  <th>FN</th>
                  <th>Fit Time</th>
                </tr>
              </thead>
              <tbody>
                {filteredMetrics.map((m, idx) => {
                  const isTuned = m.evaluation_view.includes("Validation-Tuned");
                  return (
                    <tr key={`${m.model_id}-${m.evaluation_view}`} className={isTuned ? "bg-white/[0.015]" : ""}>
                      <td>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-slate-500 text-[10px]">M{m.model_id}</span>
                          <span className="font-medium text-white text-xs">{m.model_name}</span>
                        </div>
                      </td>
                      <td>
                        <span className="font-mono text-[11px] text-cyan-400 bg-cyan-400/10 px-1.5 py-0.5 rounded border border-cyan-400/20">
                          {m.implementation_library}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`font-mono text-[11px] px-2 py-0.5 rounded ${
                            isTuned
                              ? "bg-[#D4FF32]/10 text-[#D4FF32] border border-[#D4FF32]/20 font-semibold"
                              : "bg-slate-800 text-slate-300"
                          }`}
                        >
                          {m.evaluation_view}
                        </span>
                      </td>
                      <td className="font-mono text-xs font-bold text-white">
                        {m.decision_threshold.toFixed(2)}
                      </td>
                      <td className="font-mono text-xs text-slate-300">
                        {m.precision.toFixed(4)}
                      </td>
                      <td className="font-mono text-xs text-slate-300">
                        {m.recall.toFixed(4)}
                      </td>
                      <td className="font-mono text-xs font-bold text-[#D4FF32]">
                        {m.f1_score.toFixed(4)}
                      </td>
                      <td className="font-mono text-xs text-cyan-300">
                        {m.pr_auc.toFixed(4)}
                      </td>
                      <td className="font-mono text-xs text-violet-300">
                        {m.roc_auc.toFixed(4)}
                      </td>
                      <td className="font-mono text-xs text-emerald-400 font-semibold">{m.tp}</td>
                      <td className="font-mono text-xs text-rose-400 font-semibold">{m.fp}</td>
                      <td className="font-mono text-xs text-slate-400">{m.tn}</td>
                      <td className="font-mono text-xs text-amber-400 font-semibold">{m.fn}</td>
                      <td className="font-mono text-xs text-slate-400">{m.training_time_seconds.toFixed(2)}s</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-500 font-mono gap-2 border-t border-white/5">
            <span>Displaying {filteredMetrics.length} evaluation records across {data.model_count} models</span>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400" /> TP: True Positive
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-rose-400" /> FP: False Positive
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-400" /> FN: False Negative
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
