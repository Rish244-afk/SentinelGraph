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
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#172033] flex items-center gap-2">
            <Cpu className="w-5 h-5 text-indigo-600" />
            What-If Cascade Simulation Lab
          </h2>
          <p className="text-xs text-[#667085] mt-1">
            Empirical before/after graph topological disruptions across 15 production scenarios
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-indigo-700 px-3 py-1 rounded-md bg-indigo-50 border border-indigo-200 font-semibold">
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
      <div className="glass-panel p-4 space-y-3 bg-white border border-[#E2E8F0] shadow-sm">
        <div className="text-xs font-semibold text-[#475569] uppercase tracking-wide">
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
                    ? "bg-indigo-50 border-indigo-300 text-indigo-950 shadow-xs ring-1 ring-indigo-200"
                    : "bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white text-[#475569]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-bold text-[#172033]">{sc.scenario_id}</span>
                  <span className={`badge text-[9px] ${isNode ? "badge-primary" : "badge-neutral"}`}>
                    {sc.scenario_type.replace("_REMOVAL", "")}
                  </span>
                </div>
                <div className="text-[10px] text-[#64748B] truncate max-w-[220px]">{sc.description}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Scenario Impact Cards & Details */}
      {detail && (
        <div className="space-y-6">
          {/* Active Scenario Overview Card */}
          <div className="glass-panel p-5 space-y-4 border-l-4 border-l-indigo-600 bg-white border border-[#E2E8F0] shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
              <div>
                <span className="badge badge-primary mb-1.5">{detail.scenario_type}</span>
                <h3 className="text-base font-bold text-[#172033] font-mono">{detail.scenario_id}</h3>
                <p className="text-xs text-[#475569] mt-1 font-medium">{detail.description}</p>
              </div>
              {detail.target_node && (
                <div className="text-right">
                  <div className="text-[11px] font-mono text-[#64748B]">Target Entity:</div>
                  <div className="text-sm font-mono font-bold text-indigo-700 flex items-center justify-end gap-1">
                    <span>{detail.target_node}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Before vs After Metric Comparison Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
              {/* Nodes Delta */}
              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="text-[#64748B] text-[11px] font-medium">Graph Nodes</div>
                <div className="text-base font-extrabold text-[#172033] mt-1 flex items-center gap-1.5">
                  {detail.metrics.baseline_nodes} <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8]" /> {detail.metrics.post_nodes}
                </div>
                <div className={`text-[11px] font-semibold mt-1.5 ${detail.metrics.delta_nodes < 0 ? "text-red-600" : "text-[#64748B]"}`}>
                  Δ Nodes: {detail.metrics.delta_nodes}
                </div>
              </div>

              {/* Edges Delta */}
              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="text-[#64748B] text-[11px] font-medium">Runtime Edges</div>
                <div className="text-base font-extrabold text-[#172033] mt-1 flex items-center gap-1.5">
                  {detail.metrics.baseline_edges} <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8]" /> {detail.metrics.post_edges}
                </div>
                <div className="text-[11px] font-semibold text-red-600 mt-1.5">
                  Δ Edges: {detail.metrics.delta_edges} severed
                </div>
              </div>

              {/* Giant Component Delta */}
              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="text-[#64748B] text-[11px] font-medium">Giant Component (WCC)</div>
                <div className="text-base font-extrabold text-[#172033] mt-1 flex items-center gap-1.5">
                  {detail.metrics.baseline_largest_wcc_size} <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8]" /> {detail.metrics.post_largest_wcc_size}
                </div>
                <div className="text-[11px] font-semibold text-amber-700 mt-1.5">
                  Δ WCC: {detail.metrics.delta_wcc_size} pkgs
                </div>
              </div>

              {/* Isolates Delta */}
              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="text-[#64748B] text-[11px] font-medium">Isolate Nodes Created</div>
                <div className="text-base font-extrabold text-indigo-700 mt-1">
                  +{detail.metrics.delta_isolates} isolates
                </div>
                <div className="text-[11px] text-[#94A3B8] mt-1.5 font-normal">
                  Orphaned from main graph
                </div>
              </div>
            </div>
          </div>

          {/* Affected Nodes Table */}
          <div className="glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#172033] flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-600" />
                Affected Nodes in Scenario ({detail.affected_nodes.length})
              </h4>
              <span className="text-[11px] font-mono text-[#64748B]">Precomputed reachability shifts</span>
            </div>

            <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
              <table className="cyber-table">
                <thead>
                  <tr>
                    <th>Package Name</th>
                    <th>Change Type</th>
                    <th>Pre In-Deg</th>
                    <th>Post In-Deg</th>
                    <th>Δ In-Deg</th>
                    <th>Pre Reach</th>
                    <th>Post Reach</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {detail.affected_nodes.map((node) => (
                    <tr key={node.package_name}>
                      <td className="font-mono font-medium text-[#172033]">{node.package_name}</td>
                      <td>
                        <span className="badge badge-neutral text-[10px]">{node.change_type}</span>
                      </td>
                      <td className="font-mono text-[#172033]">{node.pre_in_degree}</td>
                      <td className="font-mono text-[#172033]">{node.post_in_degree}</td>
                      <td className="font-mono text-red-600 font-bold">{node.delta_in_degree}</td>
                      <td className="font-mono text-[#172033]">{node.pre_downstream_reach}</td>
                      <td className="font-mono text-indigo-700 font-bold">{node.post_downstream_reach}</td>
                      <td>
                        <button
                          onClick={() => {
                            onSelectPackage(node.package_name);
                            onNavigateTab("graph3d");
                          }}
                          className="text-xs text-indigo-600 hover:text-indigo-800 hover:underline font-mono font-semibold"
                        >
                          Inspect →
                        </button>
                      </td>
                    </tr>
                  ))}
                  {detail.affected_nodes.length === 0 && (
                    <tr>
                      <td colSpan={8} className="text-center py-6 text-[#94A3B8] font-mono text-xs">
                        Zero nodes affected by this scenario.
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
