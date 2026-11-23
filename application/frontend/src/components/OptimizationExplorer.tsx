import React, { useEffect, useState } from "react";
import { api, OptimizationSolution, BudgetSensitivityRecord } from "../services/api";
import { DisclaimerBanner } from "./common/DisclaimerBanner";
import { Award, DollarSign, Target, CheckCircle2, ChevronRight, Sliders, TrendingUp } from "lucide-react";

interface OptimizationExplorerProps {
  onSelectPackage: (name: string) => void;
  onNavigateTab: (tab: string) => void;
}

export const OptimizationExplorer: React.FC<OptimizationExplorerProps> = ({
  onSelectPackage,
  onNavigateTab,
}) => {
  const [solutions, setSolutions] = useState<OptimizationSolution[]>([]);
  const [sensitivity, setSensitivity] = useState<BudgetSensitivityRecord[]>([]);
  const [selectedSolutionId, setSelectedSolutionId] = useState<string>("SOL-01");
  const [costModelFilter, setCostModelFilter] = useState<string>("ALL");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getOptimizations(), api.getBudgetSensitivity()])
      .then(([optRes, sensRes]) => {
        setSolutions(optRes.solutions);
        setSensitivity(sensRes.sensitivity_records);
        if (optRes.solutions.length > 0) {
          setSelectedSolutionId(optRes.solutions[0].solution_id);
        }
        setLoading(false);
      })
      .catch((err) => console.error("Optimization load error:", err));
  }, []);

  const selectedSolution = solutions.find((s) => s.solution_id === selectedSolutionId);

  const filteredSolutions = solutions.filter((s) => {
    if (costModelFilter === "ALL") return true;
    return s.cost_model === costModelFilter;
  });

  const handleCostModelFilterChange = (val: string) => {
    setCostModelFilter(val);
    const remaining = solutions.filter((s) => val === "ALL" || s.cost_model === val);
    if (remaining.length > 0 && !remaining.some((s) => s.solution_id === selectedSolutionId)) {
      setSelectedSolutionId(remaining[0].solution_id);
    }
  };

  const formatMethod = (method: string) => {
    switch (method) {
      case "EXACT_OPTIMAL":
        return "Exact ILP";
      case "GREEDY_EFFICIENCY":
        return "Greedy Heuristic";
      case "RANK_M7":
        return "Rank Baseline (M7)";
      case "RANK_M1":
        return "Rank Baseline (M1)";
      default:
        return method;
    }
  };

  const formatSolutionTitle = (sol: OptimizationSolution) => {
    const parts = sol.solution_id.split("_");
    const budgetPart = parts.find((p) => p.startsWith("B")) || `B${sol.budget}`;
    return `${formatMethod(sol.method)} • ${budgetPart}`;
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#172033] flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-600" />
            Remediation Optimization &amp; Pareto Tradeoffs
          </h2>
          <p className="text-xs text-[#667085] mt-1">
            Combinatorial ILP &amp; greedy heuristic solvers optimizing structural mitigation under budget constraints
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-indigo-700 font-semibold px-3 py-1 rounded-md bg-indigo-50 border border-indigo-200">
            16 Precomputed Solutions Available
          </span>
        </div>
      </div>

      {/* Mandatory Optimization Disclaimer */}
      <DisclaimerBanner
        message="Hypothetical Optimization Heuristics: Modeled effort units (1.0 uniform cost, degree-weighted complexity) represent mathematical heuristics over static dependency graphs. They do NOT represent verified pull requests, developer refactoring hours, or semantic compatibility checks."
        variant="warning"
      />

      {/* Solutions Selector & Filters */}
      <div className="glass-panel p-4 space-y-3 bg-white border border-[#E2E8F0] shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs font-semibold text-[#475569] uppercase tracking-wide">
            Select Optimization Solution Run
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#64748B]">Cost Model:</span>
            <select
              value={costModelFilter}
              onChange={(e) => handleCostModelFilterChange(e.target.value)}
              className="bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1 text-xs text-[#172033] font-medium shadow-2xs focus:outline-none focus:border-indigo-600"
            >
              <option value="ALL">All Cost Models (16)</option>
              <option value="UNIFORM">Uniform Cost Model (11)</option>
              <option value="BY_TYPE">By Type Cost Model (3)</option>
              <option value="BY_DEGREE">By Degree Cost Model (2)</option>
            </select>
          </div>
        </div>

        {/* Horizontal Solutions Selector */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-1.5 pt-0.5">
          {filteredSolutions.map((sol) => {
            const isSelected = sol.solution_id === selectedSolutionId;
            return (
              <button
                key={sol.solution_id}
                onClick={() => setSelectedSolutionId(sol.solution_id)}
                className={`p-3 rounded-xl text-xs font-mono text-left whitespace-nowrap transition-all border shrink-0 ${
                  isSelected
                    ? "bg-indigo-50 border-indigo-300 text-indigo-950 shadow-xs ring-1 ring-indigo-200"
                    : "bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white text-[#475569]"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-bold text-[#172033] text-xs">{formatSolutionTitle(sol)}</span>
                  <span className="badge badge-primary text-[9px]">{sol.solver_status}</span>
                </div>
                <div className="text-[11px] text-[#64748B] mt-1.5 flex items-center gap-2">
                  <span>Budget: <strong className="text-[#172033]">{sol.budget}</strong></span>
                  <span>•</span>
                  <span>Cost: <strong className="text-[#172033]">{sol.total_cost.toFixed(1)}</strong></span>
                  <span>•</span>
                  <span>Mitigated: <strong className="text-emerald-700">+{sol.reach_mitigated_total}</strong></span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Solution KPI Cards & Actions Table */}
      {selectedSolution && (
        <div className="space-y-6">
          {/* Solution Overview Card */}
          <div className="glass-panel p-5 space-y-4 border-l-4 border-l-indigo-600 bg-white border border-[#E2E8F0] shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="badge badge-primary">{formatMethod(selectedSolution.method)}</span>
                  <span className="badge badge-neutral">{selectedSolution.cost_model} COST MODEL</span>
                </div>
                <h3 className="text-base font-bold text-[#172033] font-mono">{selectedSolution.solution_id}</h3>
                <p className="text-xs text-[#475569] mt-1 font-medium">Objective: {selectedSolution.objective_type}</p>
              </div>
              <div className="text-right">
                <div className="text-[11px] font-mono text-[#64748B]">Solver Status:</div>
                <div className="text-sm font-mono font-bold text-emerald-700 flex items-center justify-end gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> {selectedSolution.solver_status} ({selectedSolution.computation_time_ms.toFixed(1)} ms)
                </div>
              </div>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="text-[#64748B] text-[11px] font-medium">Budget Consumption</div>
                <div className="text-lg font-bold text-[#172033] mt-1">
                  {selectedSolution.total_cost.toFixed(1)} / {selectedSolution.budget.toFixed(1)}
                </div>
                <div className="text-[11px] text-indigo-700 font-semibold mt-1">
                  {((selectedSolution.budget_utilized <= 1.0 ? selectedSolution.budget_utilized * 100 : selectedSolution.budget_utilized)).toFixed(1)}% utilized
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="text-[#64748B] text-[11px] font-medium">Actions Selected</div>
                <div className="text-lg font-bold text-[#172033] mt-1">
                  {selectedSolution.actions_selected_count} actions
                </div>
                <div className="text-[11px] text-[#94A3B8] mt-1">From candidate pool</div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="text-[#64748B] text-[11px] font-medium">Total Reach Mitigated</div>
                <div className="text-lg font-bold text-emerald-700 mt-1">
                  {selectedSolution.reach_mitigated_total}
                </div>
                <div className="text-[11px] text-[#64748B] mt-1">
                  {selectedSolution.packages_reach_reduced} packages benefited
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="text-[#64748B] text-[11px] font-medium">Advisories Addressed</div>
                <div className="text-lg font-bold text-red-600 mt-1">
                  {selectedSolution.positive_advisories_addressed} of 6
                </div>
                <div className="text-[11px] text-[#94A3B8] mt-1">Known positive matches</div>
              </div>
            </div>
          </div>

          {/* Selected Actions Table */}
          <div className="glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#172033] flex items-center gap-2">
                <Target className="w-4 h-4 text-indigo-600" />
                Funded Remediation Actions ({selectedSolution.actions.length})
              </h4>
              <span className="text-[11px] font-mono text-[#64748B]">Order of execution priority</span>
            </div>

            <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
              <table className="cyber-table">
                <thead>
                  <tr>
                    <th>Action ID</th>
                    <th>Action Type</th>
                    <th>Target Package / Edge</th>
                    <th>Cost Allocated</th>
                    <th>Vulnerability Status</th>
                    <th>Reach Mitigated</th>
                    <th>Inspect</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedSolution.actions.map((act) => (
                    <tr key={act.action_id}>
                      <td className="font-mono font-bold text-indigo-700">{act.action_id}</td>
                      <td>
                        <span className="badge badge-neutral text-[10px]">{act.action_type}</span>
                      </td>
                      <td className="font-mono text-[#172033] font-medium">{act.target_entity}</td>
                      <td className="font-mono text-[#64748B]">{act.cost_allocated.toFixed(1)} units</td>
                      <td>
                        <span
                          className={`badge ${
                            act.vulnerability_status === "MATCHED_VULNERABILITY" ? "badge-threat" : "badge-neutral"
                          }`}
                        >
                          {act.vulnerability_status}
                        </span>
                      </td>
                      <td className="font-mono text-emerald-700 font-bold">{act.standalone_reach_mitigated}</td>
                      <td>
                        <button
                          onClick={() => {
                            onSelectPackage(act.target_entity.split(" ")[0]);
                            onNavigateTab("graph3d");
                          }}
                          className="text-xs font-mono text-indigo-600 hover:text-indigo-800 hover:underline font-semibold"
                        >
                          View Node →
                        </button>
                      </td>
                    </tr>
                  ))}
                  {selectedSolution.actions.length === 0 && (
                    <tr>
                      <td colSpan={7} className="text-center py-6 text-[#94A3B8] font-mono text-xs">
                        Zero actions funded under this budget tier.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Budget Sensitivity & Pareto Frontier Curve */}
          <div className="glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#172033] flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-600" />
                Budget Sensitivity &amp; Diminishing Marginal Returns
              </h4>
              <span className="text-[11px] font-mono text-[#64748B]">
                Empirical Pareto Frontier Table (Uniform Cost Model)
              </span>
            </div>

            <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
              <table className="cyber-table">
                <thead>
                  <tr>
                    <th>Budget Tier</th>
                    <th>Cost Model</th>
                    <th>Solver Method</th>
                    <th>Total Cost</th>
                    <th>Actions Funded</th>
                    <th>Reach Mitigated</th>
                    <th>Advisories Addressed</th>
                    <th>Marginal Gain</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {sensitivity.slice(0, 10).map((s, idx) => (
                    <tr key={idx}>
                      <td className="font-mono font-bold text-[#172033]">Tier {s.budget_tier.toFixed(1)}</td>
                      <td className="font-mono text-xs text-[#64748B]">{s.cost_model}</td>
                      <td>
                        <span className="badge badge-neutral text-[9px]">{formatMethod(s.solver_method)}</span>
                      </td>
                      <td className="font-mono text-[#172033]">{s.total_cost.toFixed(1)}</td>
                      <td className="font-mono text-[#172033]">{s.selected_actions_count}</td>
                      <td className="font-mono text-emerald-700 font-bold">{s.reach_mitigated}</td>
                      <td className="font-mono text-red-600 font-medium">{s.advisories_addressed}</td>
                      <td className="font-mono text-indigo-700 font-semibold">+{s.marginal_gain.toFixed(2)}</td>
                      <td>
                        <button
                          onClick={() => {
                            const match = solutions.find(
                              (sol) =>
                                Math.abs(sol.budget - s.budget_tier) < 0.001 &&
                                sol.cost_model === s.cost_model
                            );
                            if (match) {
                              setSelectedSolutionId(match.solution_id);
                              window.scrollTo({ top: 180, behavior: "smooth" });
                            }
                          }}
                          className="text-xs font-mono text-indigo-600 hover:text-indigo-800 hover:underline font-semibold"
                        >
                          Load Solution →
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
  );
};
