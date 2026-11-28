/**
 * SentinelGraph API Client.
 * Communicates with FastAPI backend with typed payloads and resilient error handling.
 */

const API_BASE = "/api";

export interface SixModelRecord {
  model_name: string;
  view: string;
  decision_threshold: number;
  accuracy: number;
  precision: number;
  recall: number;
  f1_score: number;
  roc_auc: number;
  pr_auc: number;
  true_positives: number;
  false_positives: number;
  true_negatives: number;
  false_negatives: number;
  training_time_seconds: number;
}

export interface ExposureExperimentRecord extends SixModelRecord {
  experiment_id: string;
  feature_count: number;
}

export interface ExposureExperimentsResponse {
  task: string;
  experiments: string[];
  experiment_descriptions: Record<string, string>;
  selected_model: string;
  selected_experiment: string;
  metadata: any;
  metrics: ExposureExperimentRecord[];
}

export interface RiskRegressionRecord {
  experiment_id: string;
  feature_count: number;
  model_name: string;
  mae: number;
  rmse: number;
  r2_score: number;
  spearman_rho: number;
  training_time_seconds: number;
}

export interface RiskClassificationRecord extends SixModelRecord {
  experiment_id: string;
  cutoff_tier: string;
  cutoff_score: number;
  feature_count: number;
}

export interface RiskExperimentsResponse {
  task: string;
  formula: string;
  experiments: string[];
  experiment_descriptions: Record<string, string>;
  metadata: any;
  regression_metrics: RiskRegressionRecord[];
  classification_metrics: RiskClassificationRecord[];
  best_regressor: RiskRegressionRecord;
  best_classifier: RiskClassificationRecord;
}

export interface RiskPredictionResult {
  package_name: string;
  latest_version: string;
  experiment_id: string;
  predicted_risk_score: number;
  risk_tier: string;
  is_high_priority: boolean;
  priority_classification: string;
  calibrated_probability: number;
  decision_threshold: number;
  confidence_tier: string;
  regressor_name: string;
  classifier_name: string;
  extracted_features: Record<string, number>;
  feature_count: number;
  academic_limitation: string;
  ground_truth?: {
    ground_truth_available: boolean;
    canonical_m7_score?: number;
    canonical_m7_rank?: number;
    matched_advisories_count?: number;
    actual_priority_tier?: string;
    score_absolute_error?: number;
    priority_classification_matches?: boolean;
    surrogate_disclaimer?: string;
    note?: string;
  };
  warnings: string[];
}

export interface BestModelDetails {
  model_metadata: {
    version: string;
    created_at_utc: string;
    selected_model: string;
    algorithm_class: string;
    calibrated_decision_threshold: number;
    selection_rationale: string;
    performance_summary: {
      view_a_default: SixModelRecord;
      view_b_calibrated: SixModelRecord;
    };
    academic_limitation: string;
  };
  feature_schema: {
    feature_count: number;
    features: string[];
    feature_descriptions: Record<string, string>;
    target_definition: Record<string, any>;
  };
}

export interface ManifestPredictionPayload {
  package_name: string;
  latest_version: string;
  direct_dependencies_count?: number;
  dev_dependencies_count?: number;
  peer_dependencies_count?: number;
  optional_dependencies_count?: number;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  in_degree?: number;
  out_degree?: number;
  pagerank?: number;
  matched_advisories_count?: number;
}

export interface PredictionResult {
  package_name: string;
  latest_version: string;
  predicted_label: number;
  exposure_classification: string;
  calibrated_probability: number;
  decision_threshold: number;
  confidence_tier: string;
  extracted_features: Record<string, number>;
  academic_limitation: string;
  model_name: string;
  ground_truth?: {
    ground_truth_available: boolean;
    measured_downstream_reach?: number;
    measured_in_degree?: number;
    measured_pagerank?: number;
    ground_truth_label?: number;
    ground_truth_exposure?: string;
    prediction_matches_actual?: boolean;
    assessment?: string;
    note?: string;
  };
  warnings: string[];
}

export interface OverviewKpis {
  dataset_version: string;
  canonical_packages_count: number;
  runtime_induced_nodes: number;
  runtime_induced_edges: number;
  all_declarations_nodes: number;
  all_declarations_edges: number;
  status_counts: {
    MATCHED_VULNERABILITY: number;
    NO_KNOWN_MATCH: number;
    QUERY_FAILED: number;
    INCONCLUSIVE: number;
  };
  known_advisories_count: number;
  giant_component_size: number;
  giant_component_fraction: number;
  isolated_nodes_count: number;
  density_runtime: number;
  distributions: Record<string, { min: number; p25: number; median: number; p75: number; p90: number; max: number }>;
  top_packages_pagerank: Array<{ package_name: string; pagerank: number; in_degree: number; status: string }>;
  top_packages_indegree: Array<{ package_name: string; in_degree: number; pagerank: number; status: string }>;
  scientific_integrity_notice: string;
}

export interface Graph3DData {
  view: string;
  total_graph_nodes: number;
  total_graph_edges: number;
  rendered_nodes_count: number;
  rendered_edges_count: number;
  nodes: Array<{
    id: string;
    name: string;
    status: string;
    pagerank: number;
    in_degree: number;
    out_degree: number;
    downstream_reach: number;
    is_positive: boolean;
    is_focused: boolean;
  }>;
  links: Array<{
    source: string;
    target: string;
    id: string;
  }>;
  orientation_note: string;
}

export interface PackageDetail {
  package_name: string;
  version: string;
  is_scoped: boolean;
  status: string;
  matched_advisories_count: number;
  advisories: Array<{
    advisory_id: string;
    severity: string;
    summary: string;
    aliases: string;
    published_at: string;
  }>;
  metrics: {
    in_degree_runtime: number;
    out_degree_runtime: number;
    pagerank_runtime: number;
    betweenness_runtime: number;
    downstream_reach_count: number;
    downstream_max_depth: number;
  };
  scores: {
    m1_score: number;
    m1_rank: number;
    m5_score: number;
    m5_rank: number;
    m6_score: number;
    m6_rank: number;
    m7_score: number;
    m7_rank: number;
    m8_score: number;
    m8_rank: number;
  };
  dependencies_count: number;
  dependencies: string[];
  dependents_count: number;
  dependents: string[];
  ego_network: {
    nodes: Array<{ id: string; name: string; status: string; pagerank: number; in_degree: number; is_center: boolean }>;
    edges: Array<{ source: string; target: string }>;
  };
}

export interface PositiveCase {
  package_name: string;
  canonical_version: string;
  advisory_id: string;
  severity: string;
  advisory_summary: string;
  aliases: string;
  m1_score: number;
  m1_rank: number;
  m5_score: number;
  m5_rank: number;
  m6_score: number;
  m6_rank: number;
  m7_score: number;
  m7_rank: number;
  trajectory_narrative: string;
}

export interface VulnerabilityItem {
  package_name: string;
  version: string;
  status: string;
  matched_advisories_count: number;
  advisories: Array<{ advisory_id: string; severity: string; summary: string; aliases: string }>;
  in_degree_runtime: number;
  out_degree_runtime: number;
  pagerank_runtime: number;
  downstream_reach: number;
}

export interface SimulationScenarioItem {
  scenario_id: string;
  scenario_type: string;
  graph_view: string;
  target_node?: string;
  source_package?: string;
  target_package?: string;
  description: string;
  execution_status: string;
  delta_nodes: number;
  delta_edges: number;
  delta_isolates: number;
  delta_wcc_size: number;
  affected_nodes_count: number;
}

export interface SimulationDetail {
  scenario_id: string;
  scenario_type: string;
  target_node?: string;
  description: string;
  execution_status: string;
  metrics: {
    baseline_nodes: number;
    baseline_edges: number;
    baseline_largest_wcc_size: number;
    post_nodes: number;
    post_edges: number;
    post_largest_wcc_size: number;
    delta_nodes: number;
    delta_edges: number;
    delta_isolates: number;
    delta_wcc_size: number;
    affected_nodes_count: number;
  };
  affected_nodes: Array<{
    package_name: string;
    pre_in_degree: number;
    post_in_degree: number;
    delta_in_degree: number;
    pre_out_degree: number;
    post_out_degree: number;
    delta_out_degree: number;
    pre_downstream_reach: number;
    post_downstream_reach: number;
    delta_downstream_reach: number;
    change_type: string;
  }>;
}

export interface OptimizationSolution {
  solution_id: string;
  method: string;
  objective_type: string;
  cost_model: string;
  budget: number;
  total_cost: number;
  budget_utilized: number;
  actions_selected_count: number;
  objective_value: number;
  reach_mitigated_total: number;
  packages_reach_reduced: number;
  positive_advisories_addressed: number;
  solver_status: string;
  computation_time_ms: number;
  actions: Array<{
    action_id: string;
    action_type: string;
    target_entity: string;
    cost_allocated: number;
    vulnerability_status: string;
    severity: string;
    standalone_reach_mitigated: number;
    selection_order: number;
  }>;
}

export interface BudgetSensitivityRecord {
  budget_tier: number;
  cost_model: string;
  objective_type: string;
  solver_method: string;
  total_cost: number;
  selected_actions_count: number;
  reach_mitigated: number;
  advisories_addressed: number;
  objective_value: number;
  marginal_gain: number;
}

export interface InteractiveSimulationResult {
  status: string;
  action_type: string;
  graph_view: string;
  target: string;
  metrics: {
    baseline_nodes: number;
    post_nodes: number;
    delta_nodes: number;
    baseline_edges: number;
    post_edges: number;
    delta_edges: number;
    baseline_largest_wcc_size: number;
    post_largest_wcc_size: number;
    delta_largest_wcc_size: number;
    baseline_components_count: number;
    post_components_count: number;
    delta_components_count: number;
    affected_nodes_count: number;
  };
  affected_nodes: Array<{
    package_name: string;
    relationship: string;
    pre_in_degree: number;
    post_in_degree: number;
    pre_out_degree: number;
    post_out_degree: number;
    delta_out_degree?: number;
    delta_in_degree?: number;
  }>;
  scientific_disclaimer: string;
}

export interface LiveLookupResult {
  status: string;
  package_name: string;
  version: string;
  ecosystem: string;
  query_timestamp?: string;
  advisories_count?: number;
  advisories: Array<{
    advisory_id: string;
    summary: string;
    details: string;
    aliases: string[];
    cve_aliases: string[];
    published: string;
    modified: string;
    severity: string;
  }>;
  source?: string;
  message?: string;
  integrity_note?: string;
}

export interface ProjectAnalysisResult {
  status: string;
  project_name: string;
  project_version: string;
  summary: {
    total_dependencies: number;
    runtime_dependencies: number;
    dev_dependencies: number;
    canonical_overlap_count: number;
    canonical_overlap_pct: number;
    vulnerable_dependencies_count: number;
    external_unassessed_count: number;
    composite_exposure_score: number;
  };
  vulnerable_packages: Array<{
    package_name: string;
    declared_version_range: string;
    canonical_assessed_version?: string;
    dep_type: string;
    advisories_count: number;
    primary_cve: string;
    advisory_summary: string;
    severity: string;
    in_degree_runtime: number;
    downstream_reach: number;
  }>;
  dependencies: Array<{
    package_name: string;
    declared_version_range: string;
    dep_type: string;
    in_canonical_baseline: boolean;
    canonical_version?: string;
    status: string;
    is_vulnerable: boolean;
    in_degree_runtime: number;
    out_degree_runtime: number;
    pagerank_runtime: number;
    downstream_reach: number;
    m1_score: number;
    m5_score: number;
    m7_score: number;
    advisories: Array<{
      advisory_id: string;
      severity: string;
      summary: string;
      aliases: string;
    }>;
  }>;
  integrity_disclaimer: string;
}

// Fetch helper with error trapping
async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, options);
  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    throw new Error(errorBody.detail || `API Error ${res.status}: ${res.statusText}`);
  }
  return res.json();
}

export const api = {
  getOverview: () => fetchJson<OverviewKpis>(`${API_BASE}/overview`),
  
  get3DGraphData: (view = "runtime_induced", limit = 400, focus?: string) => {
    let url = `${API_BASE}/graph/data?view=${view}&limit=${limit}`;
    if (focus) url += `&focus=${encodeURIComponent(focus)}`;
    return fetchJson<Graph3DData>(url);
  },

  getPackageDetail: (name: string) => 
    fetchJson<PackageDetail>(`${API_BASE}/graph/package/${encodeURIComponent(name)}`),

  searchPackages: (query: string) =>
    fetchJson<{ query: string; count: number; results: string[] }>(
      `${API_BASE}/graph/search?q=${encodeURIComponent(query)}`
    ),

  getVulnerabilities: (page = 1, pageSize = 50, status?: string, search?: string) => {
    let url = `${API_BASE}/vulnerabilities?page=${page}&page_size=${pageSize}`;
    if (status) url += `&status=${encodeURIComponent(status)}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    return fetchJson<{ total: number; page: number; page_size: number; total_pages: number; items: VulnerabilityItem[] }>(url);
  },

  getPositiveCases: () =>
    fetchJson<{ count: number; positive_packages: PositiveCase[]; integrity_notice: string }>(
      `${API_BASE}/vulnerabilities/positives`
    ),

  getPrioritizationScores: (model = "M7", alpha = 0.5, page = 1, pageSize = 50, search?: string) => {
    let url = `${API_BASE}/prioritization/scores?model=${model}&alpha=${alpha}&page=${page}&page_size=${pageSize}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    return fetchJson<{ model: string; alpha_applied: number; total: number; page: number; page_size: number; total_pages: number; items: any[] }>(url);
  },

  getCorrelations: () =>
    fetchJson<{ correlations: Array<{ method_a: string; method_a_name: string; method_b: string; method_b_name: string; spearman_rho: number; kendall_tau_b: number; notes: string }> }>(
      `${API_BASE}/prioritization/correlations`
    ),

  getAlphaSweep: () =>
    fetchJson<{ sweep_points: Array<{ alpha: number; spearman_rho_vs_baseline: number; mean_score: number; hoek_rank: number; ammo_rank: number; hapi_rank: number; node_forge_rank: number; urllib_rank: number; request_rank: number; characterization: string }> }>(
      `${API_BASE}/prioritization/alpha-sweep`
    ),

  getSimulations: () =>
    fetchJson<{ count: number; scenarios: SimulationScenarioItem[]; disclaimer: string }>(
      `${API_BASE}/simulation/scenarios`
    ),

  getSimulationDetail: (id: string) =>
    fetchJson<SimulationDetail>(`${API_BASE}/simulation/scenarios/${encodeURIComponent(id)}`),

  getOptimizations: () =>
    fetchJson<{ count: number; solutions: OptimizationSolution[]; academic_disclaimer: string }>(
      `${API_BASE}/optimization/solutions`
    ),

  getBudgetSensitivity: () =>
    fetchJson<{ sensitivity_records: BudgetSensitivityRecord[] }>(
      `${API_BASE}/optimization/budget-sensitivity`
    ),

  getAbout: () =>
    fetchJson<any>(`${API_BASE}/about`),

  runInteractiveSimulation: (req: {
    graph_view?: string;
    action_type: string;
    target_node?: string;
    source_package?: string;
    target_package?: string;
  }) =>
    fetchJson<InteractiveSimulationResult>(`${API_BASE}/simulation/run`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req),
    }),

  liveLookup: (req: { package_name: string; version: string; ecosystem?: string }) =>
    fetchJson<LiveLookupResult>(`${API_BASE}/vulnerabilities/live-lookup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req),
    }),

  analyzeProject: (req: { manifest_content: string; project_label?: string }) =>
    fetchJson<ProjectAnalysisResult>(`${API_BASE}/project/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req),
    }),

  getMLMetrics: () =>
    fetchJson<{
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
      metrics: Array<{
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
      }>;
    }>(`${API_BASE}/ml/metrics`),

  getSixModels: () =>
    fetchJson<{
      metadata: {
        target: string;
        task: string;
        dataset: string;
        split: string;
        preprocessor: string;
        evaluation_views: string[];
        academic_limitation: string;
      };
      selected_model: string;
      metrics: SixModelRecord[];
    }>(`${API_BASE}/ml/six-models`),

  getBestModel: () =>
    fetchJson<BestModelDetails>(`${API_BASE}/ml/best-model`),

  predictExposure: (payload: ManifestPredictionPayload, compareGroundTruth: boolean = true) =>
    fetchJson<PredictionResult>(`${API_BASE}/ml/predict?compare_ground_truth=${compareGroundTruth}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),

  comparePredictionVsActual: (packageName: string) =>
    fetchJson<PredictionResult>(`${API_BASE}/ml/predict-vs-actual/${encodeURIComponent(packageName)}`),

  // Dual ML Research Endpoints
  getExposureExperiments: () =>
    fetchJson<ExposureExperimentsResponse>(`${API_BASE}/ml/exposure/experiments`),

  getVerifiedAblations: () =>
    fetchJson<any>(`${API_BASE}/ml/exposure/ablation-verified`),

  getExposureBestModel: () =>
    fetchJson<any>(`${API_BASE}/ml/exposure/best-model`),

  predictExposureV2: (
    payload: ManifestPredictionPayload,
    experimentId?: string,
    compareGroundTruth: boolean = true
  ) => {
    const q = new URLSearchParams({ compare_ground_truth: String(compareGroundTruth) });
    if (experimentId) q.append("experiment_id", experimentId);
    return fetchJson<PredictionResult>(`${API_BASE}/ml/exposure/predict?${q.toString()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  },

  compareExposurePredictionVsActual: (packageName: string, experimentId?: string) => {
    const q = experimentId ? `?experiment_id=${encodeURIComponent(experimentId)}` : "";
    return fetchJson<PredictionResult>(`${API_BASE}/ml/exposure/predict-vs-actual/${encodeURIComponent(packageName)}${q}`);
  },

  getRiskExperiments: () =>
    fetchJson<RiskExperimentsResponse>(`${API_BASE}/ml/risk/experiments`),

  getRiskBestModel: () =>
    fetchJson<any>(`${API_BASE}/ml/risk/best-model`),

  predictRisk: (
    payload: ManifestPredictionPayload,
    experimentId?: string,
    compareGroundTruth: boolean = true
  ) => {
    const q = new URLSearchParams({ compare_ground_truth: String(compareGroundTruth) });
    if (experimentId) q.append("experiment_id", experimentId);
    return fetchJson<RiskPredictionResult>(`${API_BASE}/ml/risk/predict?${q.toString()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  },

  compareRiskPredictionVsActual: (packageName: string, experimentId?: string) => {
    const q = experimentId ? `?experiment_id=${encodeURIComponent(experimentId)}` : "";
    return fetchJson<RiskPredictionResult>(`${API_BASE}/ml/risk/predict-vs-actual/${encodeURIComponent(packageName)}${q}`);
  },
};
