import React, { useEffect, useState } from "react";
import { api, SimulationDetail, SimulationScenarioItem } from "../services/api";
import { DisclaimerBanner } from "./common/DisclaimerBanner";
import {
  Cpu,
  ArrowRight,
  Activity,
  Layers,
  ShieldCheck,
  CheckCircle2,
  TrendingDown,
  ChevronRight,
} from "lucide-react";

interface SimulationLabProps {
  onSelectPackage: (name: string) => void;
  onNavigateTab: (tab: string) => void;
}

export const SimulationLab: React.FC<SimulationLabProps> = ({ onSelectPackage, onNavigateTab }) => {
  const [scenarios, setScenarios] = useState<SimulationScenarioItem[]>([]);
  const [selectedId, setSelectedId] = useState<string>("SCEN_NODE_HOEK");
  const [detail, setDetail] = useState<SimulationDetail | null>(null);
  const [loading, setLoading] = useState(true);

  // Load scenarios
  useEffect(() => {
    api.getSimulations()
      .then((res) => {
        setScenarios(res.scenarios);
        if (res.scenarios.length > 0) {
          setSelectedId(res.scenarios[0].scenario_id);
        }
      })
      .catch((err) => console.error("Simulations error:", err));
  }, []);

  // Load scenario details
  useEffect(() => {
    if (selectedId) {
      setLoading(true);
      api.getSimulationDetail(selectedId)
        .then((res) => {
          setDetail(res);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [selectedId]);

  return (
    <div className="space-y-6 animate-fadeIn pb-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2">
            <Cpu className="w-5 h-5 text-cyan-400" />
            WHAT-IF CASCADE SIMULATION LAB
          </h2>
          <p className="text-xs text-slate-400">
            Empirical before/after graph topological disruptions across 15 production scenarios
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan-400 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 font-semibold">
            15 Scenarios Verified
          </span>
        </div>
      </div>

      {/* Mandatory Simulation Disclaimer */}
      <DisclaimerBanner
        message="Hypothetical Structural Cascade Modeling: These simulation outputs represent structural topological cascades evaluated over the frozen 1,000-package runtime dependency graph under closed-world static graph assumptions. No production files were deleted or regenerated."
        variant="warning"
      />

      {/* Scenario Selector Ribbon */}
      <div className="glass-panel p-4 space-y-3">
        <div className="text-xs font-mono font-semibold text-slate-300 uppercase tracking-wide">
          Select Validated Cascade Scenario
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5">
          {scenarios.map((sc) => {
            const isSelected = selectedId === sc.scenario_id;
            const isNode = sc.scenario_type === "NODE_REMOVAL";
            return (
              <button
                key={sc.scenario_id}
                onClick={() => setSelectedId(sc.scenario_id)}
                className={`p-3 rounded-xl text-xs font-mono text-left whitespace-nowrap transition-all border ${
                  isSelected
                    ? "bg-cyan-500/20 border-cyan-500 text-white shadow-lg shadow-cyan-500/10"
                    : "bg-white/[0.02] border-white/10 hover:border-white/20 text-slate-400"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-bold text-white">{sc.scenario_id}</span>
                  <span className={`badge text-[9px] ${isNode ? "badge-cyan" : "badge-violet"}`}>
                    {sc.scenario_type.replace("_REMOVAL", "")}
                  </span>
                </div>
                <div className="text-[10px] text-slate-400 truncate max-w-[220px]">{sc.description}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Scenario Impact Cards & Details */}
      {detail && (
        <div className="space-y-6">
          {/* Active Scenario Overview Card */}
          <div className="glass-panel p-5 space-y-4 border-l-4 border-l-cyan-500">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
              <div>
                <span className="badge badge-cyan mb-1.5">{detail.scenario_type}</span>
                <h3 className="text-base font-bold text-white font-mono">{detail.scenario_id}</h3>
                <p className="text-xs text-slate-300 mt-1">{detail.description}</p>
              </div>
              {detail.target_node && (
                <div className="text-right">
                  <div className="text-[11px] font-mono text-slate-400">Target Entity:</div>
                  <div className="text-sm font-mono font-bold text-cyan-300 flex items-center justify-end gap-1">
                    <span>{detail.target_node}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Before vs After Metric Comparison Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
              {/* Nodes Delta */}
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-slate-400 text-[11px]">Graph Nodes</div>
                <div className="text-base font-extrabold text-white mt-1 flex items-center gap-1.5">
                  {detail.metrics.baseline_nodes} <ArrowRight className="w-3.5 h-3.5 text-slate-500" /> {detail.metrics.post_nodes}
                </div>
                <div className={`text-[11px] font-semibold mt-1.5 ${detail.metrics.delta_nodes < 0 ? "text-rose-400" : "text-slate-400"}`}>
                  Δ Nodes: {detail.metrics.delta_nodes}
                </div>
              </div>

              {/* Edges Delta */}
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-slate-400 text-[11px]">Runtime Edges</div>
                <div className="text-base font-extrabold text-white mt-1 flex items-center gap-1.5">
                  {detail.metrics.baseline_edges} <ArrowRight className="w-3.5 h-3.5 text-slate-500" /> {detail.metrics.post_edges}
                </div>
                <div className="text-[11px] font-semibold text-rose-400 mt-1.5">
                  Δ Edges: {detail.metrics.delta_edges} severed
                </div>
              </div>

              {/* Giant Component Delta */}
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-slate-400 text-[11px]">Giant Component (WCC)</div>
                <div className="text-base font-extrabold text-white mt-1 flex items-center gap-1.5">
                  {detail.metrics.baseline_largest_wcc_size} <ArrowRight className="w-3.5 h-3.5 text-slate-500" /> {detail.metrics.post_largest_wcc_size}
                </div>
                <div className={`text-[11px] font-semibold mt-1.5 ${detail.metrics.delta_wcc_size < 0 ? "text-amber-400" : "text-slate-400"}`}>
                  Δ WCC: {detail.metrics.delta_wcc_size} packages
                </div>
              </div>

              {/* Affected Nodes Count */}
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-slate-400 text-[11px]">Affected Reach Nodes</div>
                <div className="text-base font-extrabold text-violet-400 mt-1">
                  {detail.metrics.affected_nodes_count} packages
                </div>
                <div className="text-[11px] text-slate-400 mt-1.5">
                  Downstream blast shift
                </div>
              </div>
            </div>
          </div>

          {/* Affected Packages Table */}
          <div className="glass-panel p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                Downstream Reach Shifts in Affected Packages (Top {detail.affected_nodes.length})
              </h4>
              <span className="text-[11px] font-mono text-slate-400">
                Sorted by Delta Downstream Reach
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="cyber-table">
                <thead>
                  <tr>
                    <th>Package Name</th>
                    <th>Pre In-Degree</th>
                    <th>Post In-Degree</th>
                    <th>Pre Reach</th>
                    <th>Post Reach</th>
                    <th>Δ Downstream Reach</th>
                    <th>Inspect</th>
                  </tr>
                </thead>
                <tbody>
                  {detail.affected_nodes.map((row) => (
                    <tr key={row.package_name}>
                      <td className="font-mono font-medium text-white">{row.package_name}</td>
                      <td className="font-mono text-slate-300">{row.pre_in_degree}</td>
                      <td className="font-mono text-slate-300">{row.post_in_degree}</td>
                      <td className="font-mono text-slate-300">{row.pre_downstream_reach}</td>
                      <td className="font-mono text-slate-300">{row.post_downstream_reach}</td>
                      <td className={`font-mono font-bold ${row.delta_downstream_reach < 0 ? "text-emerald-400" : "text-slate-400"}`}>
                        {row.delta_downstream_reach}
                      </td>
                      <td>
                        <button
                          onClick={() => {
                            onSelectPackage(row.package_name);
                            onNavigateTab("graph3d");
                          }}
                          className="text-xs font-mono text-cyan-400 hover:underline font-semibold"
                        >
                          View in 3D →
                        </button>
                      </td>
                    </tr>
                  ))}
                  {detail.affected_nodes.length === 0 && (
                    <tr>
                      <td colSpan={7} className="text-center py-6 text-slate-500 font-mono text-xs">
                        Zero downstream nodes experienced reachability deltas in this scenario.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
