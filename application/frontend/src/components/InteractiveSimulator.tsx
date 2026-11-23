import React, { useEffect, useState } from "react";
import { api, SimulationScenarioItem, InteractiveSimulationResult } from "../services/api";
import { DisclaimerBanner } from "./common/DisclaimerBanner";
import {
  Play,
  RotateCcw,
  Layers,
  ArrowRight,
  TrendingDown,
  GitBranch,
  ShieldAlert,
  Search,
  CheckCircle2,
  AlertTriangle,
  Bookmark,
  Sparkles,
} from "lucide-react";

interface InteractiveSimulatorProps {
  onSelectPackage: (name: string) => void;
  onNavigateTab: (tab: string) => void;
}

export const InteractiveSimulator: React.FC<InteractiveSimulatorProps> = ({
  onSelectPackage,
  onNavigateTab,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<"interactive" | "baseline">("interactive");

  // Interactive state
  const [graphView, setGraphView] = useState<string>("runtime_induced");
  const [actionType, setActionType] = useState<"REMOVE_NODE" | "REMOVE_EDGE">("REMOVE_NODE");
  const [targetNode, setTargetNode] = useState<string>("request");
  const [sourcePackage, setSourcePackage] = useState<string>("ammo");
  const [targetPackage, setTargetPackage] = useState<string>("hoek");
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [simulationResult, setSimulationResult] = useState<InteractiveSimulationResult | null>(null);
  const [simError, setSimError] = useState<string | null>(null);

  // Baseline scenarios state
  const [scenarios, setScenarios] = useState<SimulationScenarioItem[]>([]);
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>("SCEN_NODE_HOEK");
  const [scenarioDetail, setScenarioDetail] = useState<any>(null);
  const [loadingBaseline, setLoadingBaseline] = useState<boolean>(false);

  // Quick preset targets
  const quickNodePresets = ["request", "urllib", "debug", "hoek", "hapi", "lodash", "chalk"];
  const quickEdgePresets = [
    { src: "ammo", tgt: "hoek" },
    { src: "hapi", tgt: "ammo" },
    { src: "coveralls", tgt: "request" },
  ];

  // Load baseline scenarios
  useEffect(() => {
    api.getSimulations()
      .then((res) => {
        setScenarios(res.scenarios);
      })
      .catch((err) => console.error("Baseline scenarios load error:", err));
  }, []);

  // Load selected baseline scenario detail
  useEffect(() => {
    if (activeSubTab === "baseline" && selectedScenarioId) {
      setLoadingBaseline(true);
      api.getSimulationDetail(selectedScenarioId)
        .then((res) => {
          setScenarioDetail(res);
          setLoadingBaseline(false);
        })
        .catch((err) => {
          console.error("Baseline detail error:", err);
          setLoadingBaseline(false);
        });
    }
  }, [selectedScenarioId, activeSubTab]);

  const handleRunSimulation = async () => {
    setIsRunning(true);
    setSimError(null);
    try {
      const payload: any = {
        graph_view: graphView,
        action_type: actionType,
      };
      if (actionType === "REMOVE_NODE") {
        if (!targetNode.trim()) throw new Error("Please specify a target package to remove.");
        payload.target_node = targetNode.trim();
      } else {
        if (!sourcePackage.trim() || !targetPackage.trim()) {
          throw new Error("Please specify both source and target packages for the edge.");
        }
        payload.source_package = sourcePackage.trim();
        payload.target_package = targetPackage.trim();
      }

      const res = await api.runInteractiveSimulation(payload);
      setSimulationResult(res);
    } catch (err: any) {
      setSimError(err.message || "Simulation execution failed.");
    } finally {
      setIsRunning(false);
    }
  };

  const handleResetSimulation = () => {
    setSimulationResult(null);
    setSimError(null);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Module Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#172033] flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-indigo-600" />
            What-If Graph Simulation &amp; Cascade Modeling
          </h2>
          <p className="text-xs text-[#667085] mt-1">
            Evaluate topological resilience, cascading reach reduction, and dependency blast radius on dynamic in-memory graph models
          </p>
        </div>

        {/* Workspace Mode Toggle */}
        <div className="flex items-center p-1 rounded-xl bg-white border border-[#E2E8F0] text-xs shadow-2xs">
          <button
            onClick={() => setActiveSubTab("interactive")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeSubTab === "interactive"
                ? "bg-indigo-600 text-white shadow-xs"
                : "text-[#64748B] hover:text-[#172033]"
            }`}
          >
            Live Simulation Runner
          </button>
          <button
            onClick={() => setActiveSubTab("baseline")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeSubTab === "baseline"
                ? "bg-indigo-600 text-white shadow-xs"
                : "text-[#64748B] hover:text-[#172033]"
            }`}
          >
            Precomputed Scenarios (15)
          </button>
        </div>
      </div>

      {/* Scientific Integrity Disclaimer */}
      <DisclaimerBanner
        message="Hypothetical Graph State Modeling: Simulated package node and edge removals represent in-memory structural state transitions over the canonical dependency topology. They do not alter production packages or generate verified pull requests."
        variant="warning"
      />

      {/* MODE 1: LIVE INTERACTIVE SIMULATOR */}
      {activeSubTab === "interactive" && (
        <div className="space-y-6">
          {/* Simulation Control Deck */}
          <div className="glass-panel p-5 space-y-5 border-l-4 border-l-indigo-600 bg-white border border-[#E2E8F0] shadow-sm">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-bold text-[#172033]">Configure Simulation Parameters</h3>
              </div>
              <span className="text-xs text-[#64748B] font-mono bg-[#F8FAFC] px-2 py-0.5 rounded border border-[#E2E8F0]">
                Engine: NetworkX In-Memory Clone
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Graph Scope View */}
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1.5">Graph Scope</label>
                <select
                  value={graphView}
                  onChange={(e) => setGraphView(e.target.value)}
                  className="w-full bg-white border border-[#E2E8F0] rounded-lg px-3 py-2 text-xs text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600 font-medium"
                >
                  <option value="runtime_induced">Runtime Induced Graph (1,000 pkgs, 2,223 edges)</option>
                  <option value="all">All Declarations Graph (4,488 nodes, 14,328 edges)</option>
                </select>
                <p className="text-[11px] text-[#94A3B8] mt-1">Select graph boundary to model.</p>
              </div>

              {/* Action Type */}
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1.5">Intervention Type</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setActionType("REMOVE_NODE")}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold border text-center transition-all ${
                      actionType === "REMOVE_NODE"
                        ? "bg-indigo-50 border-indigo-300 text-indigo-700 shadow-2xs ring-1 ring-indigo-200"
                        : "bg-white border-[#E2E8F0] text-[#64748B] hover:text-[#172033] hover:bg-[#F8FAFC]"
                    }`}
                  >
                    Remove Package Node
                  </button>
                  <button
                    type="button"
                    onClick={() => setActionType("REMOVE_EDGE")}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold border text-center transition-all ${
                      actionType === "REMOVE_EDGE"
                        ? "bg-indigo-50 border-indigo-300 text-indigo-700 shadow-2xs ring-1 ring-indigo-200"
                        : "bg-white border-[#E2E8F0] text-[#64748B] hover:text-[#172033] hover:bg-[#F8FAFC]"
                    }`}
                  >
                    Sever Dependency Edge
                  </button>
                </div>
                <p className="text-[11px] text-[#94A3B8] mt-1">Simulate component removal vs dependency refactor.</p>
              </div>

              {/* Target Entity Input */}
              <div>
                {actionType === "REMOVE_NODE" ? (
                  <>
                    <label className="block text-xs font-semibold text-[#475569] mb-1.5">Target Package</label>
                    <input
                      type="text"
                      value={targetNode}
                      onChange={(e) => setTargetNode(e.target.value)}
                      placeholder="e.g. request, urllib, debug"
                      className="w-full bg-white border border-[#E2E8F0] rounded-lg px-3 py-2 text-xs font-mono text-[#172033] placeholder-[#94A3B8] shadow-2xs focus:outline-none focus:border-indigo-600"
                    />
                    <div className="flex items-center gap-1.5 mt-1.5 overflow-x-auto pb-0.5">
                      <span className="text-[10px] text-[#94A3B8] font-medium">Presets:</span>
                      {quickNodePresets.map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setTargetNode(p)}
                          className="px-1.5 py-0.5 rounded bg-[#F1F5F9] text-[10px] font-mono text-[#475569] hover:text-indigo-700 hover:bg-indigo-50 border border-[#E2E8F0]"
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <label className="block text-xs font-semibold text-[#475569] mb-1.5">Directed Edge (Caller ──► Dependency)</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={sourcePackage}
                        onChange={(e) => setSourcePackage(e.target.value)}
                        placeholder="Caller"
                        className="w-1/2 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-2 text-xs font-mono text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600"
                      />
                      <span className="text-[#94A3B8] text-xs">──►</span>
                      <input
                        type="text"
                        value={targetPackage}
                        onChange={(e) => setTargetPackage(e.target.value)}
                        placeholder="Target"
                        className="w-1/2 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-2 text-xs font-mono text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600"
                      />
                    </div>
                    <div className="flex items-center gap-1.5 mt-1.5 overflow-x-auto pb-0.5">
                      <span className="text-[10px] text-[#94A3B8] font-medium">Presets:</span>
                      {quickEdgePresets.map((e, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setSourcePackage(e.src);
                            setTargetPackage(e.tgt);
                          }}
                          className="px-1.5 py-0.5 rounded bg-[#F1F5F9] text-[10px] font-mono text-[#475569] hover:text-indigo-700 hover:bg-indigo-50 border border-[#E2E8F0]"
                        >
                          {e.src}→{e.tgt}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0]">
              <span className="text-xs text-[#667085]">
                Click to compute exact NetworkX topological deltas and affected downstream packages.
              </span>
              <div className="flex items-center gap-2">
                {simulationResult && (
                  <button
                    onClick={handleResetSimulation}
                    className="btn-secondary text-xs"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                )}
                <button
                  onClick={handleRunSimulation}
                  disabled={isRunning}
                  className="btn-primary text-xs shadow-xs"
                >
                  {isRunning ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-1" />
                      Computing Graph Deltas...
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current mr-1" />
                      Run Simulation
                    </>
                  )}
                </button>
              </div>
            </div>

            {simError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{simError}</span>
              </div>
            )}
          </div>

          {/* Simulation Output Cards */}
          {simulationResult && (
            <div className="space-y-5 animate-fadeIn">
              {/* Headline Result Banner */}
              <div className="glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="badge badge-primary">{simulationResult.action_type}</span>
                      <span className="badge badge-neutral">{simulationResult.graph_view}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#172033] font-mono flex items-center gap-2">
                      Simulated Target: <span className="text-indigo-600">{simulationResult.target}</span>
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono text-emerald-700 font-bold flex items-center justify-end gap-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Simulation Converged
                    </span>
                    <span className="text-[11px] text-[#94A3B8] font-mono">In-Memory Execution</span>
                  </div>
                </div>

                {/* Metric Delta Cards Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {/* Delta Nodes */}
                  <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="text-[11px] text-[#64748B] font-medium">Total Nodes</div>
                    <div className="text-2xl font-bold text-[#172033] font-mono mt-1">
                      {simulationResult.metrics.post_nodes}
                    </div>
                    <div className={`text-xs font-mono mt-1 font-semibold ${simulationResult.metrics.delta_nodes < 0 ? "text-red-600" : "text-[#64748B]"}`}>
                      {simulationResult.metrics.delta_nodes} node delta
                    </div>
                  </div>

                  {/* Delta Edges */}
                  <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="text-[11px] text-[#64748B] font-medium">Total Edges</div>
                    <div className="text-2xl font-bold text-[#172033] font-mono mt-1">
                      {simulationResult.metrics.post_edges}
                    </div>
                    <div className={`text-xs font-mono mt-1 font-semibold ${simulationResult.metrics.delta_edges < 0 ? "text-red-600" : "text-[#64748B]"}`}>
                      {simulationResult.metrics.delta_edges} edge delta
                    </div>
                  </div>

                  {/* Largest WCC Size */}
                  <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="text-[11px] text-[#64748B] font-medium">Giant Component (WCC)</div>
                    <div className="text-2xl font-bold text-[#172033] font-mono mt-1">
                      {simulationResult.metrics.post_largest_wcc_size}
                    </div>
                    <div className={`text-xs font-mono mt-1 font-semibold ${simulationResult.metrics.delta_largest_wcc_size < 0 ? "text-amber-600" : "text-[#64748B]"}`}>
                      {simulationResult.metrics.delta_largest_wcc_size} pkgs shift
                    </div>
                  </div>

                  {/* Affected Dependents Count */}
                  <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="text-[11px] text-[#64748B] font-medium">Affected Packages</div>
                    <div className="text-2xl font-bold text-indigo-600 font-mono mt-1">
                      {simulationResult.metrics.affected_nodes_count}
                    </div>
                    <div className="text-xs text-[#64748B] mt-1 font-medium">
                      Direct &amp; transitive callers
                    </div>
                  </div>
                </div>
              </div>

              {/* Affected Packages Table */}
              <div className="glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                  <h4 className="text-sm font-bold text-[#172033] flex items-center gap-2">
                    <Layers className="w-4 h-4 text-indigo-600" />
                    Top Affected Downstream Packages ({simulationResult.affected_nodes.length})
                  </h4>
                  <span className="text-xs text-[#64748B]">
                    Packages whose dependency chains were directly or transitively severed
                  </span>
                </div>

                <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
                  <table className="cyber-table">
                    <thead>
                      <tr>
                        <th>Package Name</th>
                        <th>Relationship</th>
                        <th>Pre In-Deg</th>
                        <th>Post In-Deg</th>
                        <th>Pre Out-Deg</th>
                        <th>Post Out-Deg</th>
                        <th>Inspect</th>
                      </tr>
                    </thead>
                    <tbody>
                      {simulationResult.affected_nodes.map((node) => (
                        <tr key={node.package_name}>
                          <td className="font-mono font-medium text-[#172033]">{node.package_name}</td>
                          <td>
                            <span className={`badge ${node.relationship.includes("DIRECT") ? "badge-threat" : "badge-neutral"}`}>
                              {node.relationship}
                            </span>
                          </td>
                          <td className="font-mono text-[#172033]">{node.pre_in_degree}</td>
                          <td className="font-mono text-[#172033]">{node.post_in_degree}</td>
                          <td className="font-mono text-[#172033]">{node.pre_out_degree}</td>
                          <td className="font-mono text-indigo-600 font-bold">{node.post_out_degree}</td>
                          <td>
                            <button
                              onClick={() => {
                                onSelectPackage(node.package_name);
                                onNavigateTab("graph3d");
                              }}
                              className="text-xs text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 font-mono font-semibold"
                            >
                              View in 3D →
                            </button>
                          </td>
                        </tr>
                      ))}
                      {simulationResult.affected_nodes.length === 0 && (
                        <tr>
                          <td colSpan={7} className="text-center py-6 text-[#94A3B8] font-mono text-xs">
                            No downstream dependents were severed by this simulation.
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
      )}

      {/* MODE 2: PRECOMPUTED BENCHMARK SCENARIOS */}
      {activeSubTab === "baseline" && (
        <div className="space-y-6">
          {/* Scenario Selector Ribbon */}
          <div className="glass-panel p-4 space-y-3 bg-white border border-[#E2E8F0] shadow-sm">
            <div className="text-xs font-bold text-[#475569] uppercase tracking-wide">
              Select Precomputed Research Scenario
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-1.5">
              {scenarios.map((sc) => {
                const isSelected = sc.scenario_id === selectedScenarioId;
                return (
                  <button
                    key={sc.scenario_id}
                    onClick={() => setSelectedScenarioId(sc.scenario_id)}
                    className={`p-3 rounded-xl text-xs font-mono text-left whitespace-nowrap transition-all border shrink-0 ${
                      isSelected
                        ? "bg-indigo-50 border-indigo-300 text-indigo-900 shadow-xs ring-1 ring-indigo-200"
                        : "bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white text-[#475569]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-bold text-[#172033]">{sc.scenario_id}</span>
                      <span className="badge badge-neutral text-[9px]">{sc.scenario_type}</span>
                    </div>
                    <div className="text-[11px] text-[#64748B] mt-1">
                      Target: {sc.target_node || `${sc.source_package}→${sc.target_package}`} • ΔEdges: {sc.delta_edges}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scenario Detail Overview */}
          {scenarioDetail && (
            <div className="space-y-5 animate-fadeIn">
              <div className="glass-panel p-5 space-y-4 border-l-4 border-l-indigo-600 bg-white border border-[#E2E8F0] shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="badge badge-primary">{scenarioDetail.scenario_type}</span>
                      <span className="badge badge-safe">{scenarioDetail.execution_status}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#172033] font-mono">{scenarioDetail.scenario_id}</h3>
                    <p className="text-xs text-[#475569] mt-1 font-medium">{scenarioDetail.description}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-[#64748B] font-mono">Affected Packages:</span>
                    <div className="text-2xl font-bold text-indigo-600 font-mono">
                      {scenarioDetail.metrics.affected_nodes_count}
                    </div>
                  </div>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                  <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="text-[#64748B] text-[11px] font-medium">Nodes (Pre / Post)</div>
                    <div className="text-base font-bold text-[#172033] mt-1">
                      {scenarioDetail.metrics.baseline_nodes} → {scenarioDetail.metrics.post_nodes}
                    </div>
                    <div className="text-red-600 text-[11px] mt-1 font-semibold">Δ {scenarioDetail.metrics.delta_nodes}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="text-[#64748B] text-[11px] font-medium">Edges (Pre / Post)</div>
                    <div className="text-base font-bold text-[#172033] mt-1">
                      {scenarioDetail.metrics.baseline_edges} → {scenarioDetail.metrics.post_edges}
                    </div>
                    <div className="text-red-600 text-[11px] mt-1 font-semibold">Δ {scenarioDetail.metrics.delta_edges}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="text-[#64748B] text-[11px] font-medium">Giant Component Size</div>
                    <div className="text-base font-bold text-[#172033] mt-1">
                      {scenarioDetail.metrics.baseline_largest_wcc_size} → {scenarioDetail.metrics.post_largest_wcc_size}
                    </div>
                    <div className="text-amber-600 text-[11px] mt-1 font-semibold">Δ {scenarioDetail.metrics.delta_wcc_size}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="text-[#64748B] text-[11px] font-medium">Isolate Nodes Created</div>
                    <div className="text-base font-bold text-[#172033] mt-1">
                      +{scenarioDetail.metrics.delta_isolates} isolates
                    </div>
                    <div className="text-[#94A3B8] text-[11px] mt-1">Orphaned packages</div>
                  </div>
                </div>
              </div>

              {/* Affected Nodes Table */}
              <div className="glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                  <h4 className="text-sm font-bold text-[#172033] flex items-center gap-2">
                    <Layers className="w-4 h-4 text-indigo-600" />
                    Affected Nodes in Scenario ({scenarioDetail.affected_nodes.length})
                  </h4>
                  <span className="text-xs text-[#64748B]">Precomputed reachability shifts</span>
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
                        <th>Inspect</th>
                      </tr>
                    </thead>
                    <tbody>
                      {scenarioDetail.affected_nodes.map((node: any) => (
                        <tr key={node.package_name}>
                          <td className="font-mono font-medium text-[#172033]">{node.package_name}</td>
                          <td>
                            <span className="badge badge-neutral text-[10px]">{node.change_type}</span>
                          </td>
                          <td className="font-mono text-[#172033]">{node.pre_in_degree}</td>
                          <td className="font-mono text-[#172033]">{node.post_in_degree}</td>
                          <td className="font-mono text-red-600 font-bold">{node.delta_in_degree}</td>
                          <td className="font-mono text-[#172033]">{node.pre_downstream_reach}</td>
                          <td className="font-mono text-indigo-600 font-bold">{node.post_downstream_reach}</td>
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
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
