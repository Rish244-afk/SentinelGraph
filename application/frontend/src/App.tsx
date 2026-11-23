import React, { useState } from "react";
import {
  Activity,
  GitFork,
  ShieldAlert,
  Cpu,
  Award,
  BookOpen,
  Menu,
  X,
  FileCode,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  Layers,
} from "lucide-react";

import { CommandCenter } from "./components/CommandCenter";
import { GraphUniverse3D } from "./components/GraphUniverse3D";
import { VulnerabilityIntelligence } from "./components/VulnerabilityIntelligence";
import { InteractiveSimulator } from "./components/InteractiveSimulator";
import { ProjectAnalyzer } from "./components/ProjectAnalyzer";
import { OptimizationExplorer } from "./components/OptimizationExplorer";
import { MethodologyAbout } from "./components/MethodologyAbout";
import { MLExperimentView } from "./components/MLExperimentView";

export const App: React.FC = () => {
  const getInitialTab = () => {
    const hash = window.location.hash.replace("#", "").trim();
    const valid = ["overview", "graph3d", "vulnerabilities", "simulation", "project", "optimization", "about", "ml"];
    return valid.includes(hash) ? hash : "overview";
  };

  const [activeTab, setActiveTab] = useState<string>(getInitialTab);
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  React.useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "").trim();
      const valid = ["overview", "graph3d", "vulnerabilities", "simulation", "project", "optimization", "about", "ml"];
      if (valid.includes(hash)) {
        setActiveTab(hash);
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navItems = [
    { id: "overview", num: "01", label: "Overview", subtitle: "Global Risk Architecture", icon: Activity },
    { id: "graph3d", num: "02", label: "3D Universe", subtitle: "Sculptural Topology Explorer", icon: GitFork },
    { id: "vulnerabilities", num: "03", label: "Vulnerability Intel", subtitle: "OSV Matching & M1–M8", icon: ShieldAlert },
    { id: "simulation", num: "04", label: "What-If Simulator", subtitle: "Dynamic Cascade Modeling", icon: Cpu },
    { id: "project", num: "05", label: "Project Scanner", subtitle: "package.json Deep Triage", icon: FileCode },
    { id: "optimization", num: "06", label: "Remediation", subtitle: "Pareto Frontier Solver", icon: Award },
    { id: "about", num: "07", label: "Methodology", subtitle: "Topological Conventions & Integrity", icon: BookOpen },
    { id: "ml", num: "08", label: "ML Experiment", subtitle: "Offline Model Benchmark", icon: Layers },
  ];

  const handleSelectPackage = (name: string) => {
    setSelectedPackage(name);
  };

  const handleNavigateTab = (tab: string) => {
    setActiveTab(tab);
    window.location.hash = tab;
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentNav = navItems.find((item) => item.id === activeTab) || navItems[0];

  return (
    <div className="min-h-screen flex bg-[#07080C] text-[#F5F4EE] font-sans selection:bg-[#D4FF32] selection:text-[#07080C]">
      {/* 1. Desktop Fixed Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 fixed left-0 top-0 bottom-0 bg-[#0B0D14] border-r border-white/10 z-40">
        {/* Brand Header */}
        <div className="p-5 border-b border-white/10 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#D4FF32]/10 border border-[#D4FF32]/30 flex items-center justify-center">
            <GitFork className="w-5 h-5 text-[#D4FF32] transform -rotate-45" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-extrabold text-white tracking-wider font-mono">SENTINEL</span>
              <span className="text-sm font-extrabold text-[#D4FF32] tracking-wider font-mono">GRAPH</span>
            </div>
            <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">Supply Chain Intel</p>
          </div>
        </div>

        {/* Navigation Links with Bold Editorial Numbering */}
        <nav className="flex-1 p-3 space-y-1.5 overflow-y-auto">
          <div className="text-[10px] font-bold text-slate-500 px-3 py-1 uppercase tracking-widest font-mono">
            // Command Modules
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigateTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-all ${
                  isActive
                    ? "bg-[#141722] border-l-2 border-[#D4FF32] text-white font-bold shadow-sm"
                    : "text-slate-400 hover:text-white hover:bg-white/[0.04] border-l-2 border-transparent"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className={`text-[10px] font-mono font-bold ${isActive ? "text-[#D4FF32]" : "text-slate-600"}`}>
                    {item.num}
                  </span>
                  <div className="truncate">
                    <div className="text-xs tracking-tight flex items-center gap-1.5">
                      {item.label}
                      {item.id === "vulnerabilities" && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF1A75]" />
                      )}
                    </div>
                    <div className="text-[10px] text-slate-500 truncate">{item.subtitle}</div>
                  </div>
                </div>
                {isActive && <ChevronRight className="w-3.5 h-3.5 text-[#D4FF32] shrink-0" />}
              </button>
            );
          })}
        </nav>

        {/* System Baseline Archival Card */}
        <div className="p-4 border-t border-white/10 bg-[#07080C]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono font-bold text-[#D4FF32] uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4FF32] animate-pulse" />
              Verified Baseline
            </span>
            <span className="text-[9px] font-mono text-slate-500">SHA-256</span>
          </div>
          <div className="text-[10px] font-mono text-slate-400 space-y-0.5 bg-[#0E1017] p-2.5 rounded-md border border-white/5">
            <div>Commit: <span className="text-slate-200 font-semibold">2c045c9</span></div>
            <div>Sample: <span className="text-slate-200">1,000 pkgs</span></div>
            <div>Artifacts: <span className="text-[#D4FF32] font-semibold">36 verified</span></div>
          </div>
        </div>
      </aside>

      {/* 2. Main Content Container */}
      <div className="flex-1 flex flex-col min-w-0 lg:ml-64">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-30 bg-[#07080C]/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="w-full flex items-center justify-between gap-4">
            {/* Left: Mobile Toggle & Breadcrumbs */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg bg-white/[0.05] border border-white/10 text-slate-300"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <span className="text-slate-500">SENTINELGRAPH</span>
                  <span className="text-slate-600">//</span>
                  <span className="text-[#D4FF32] font-bold">{currentNav.num} {currentNav.label.toUpperCase()}</span>
                </div>
                <h2 className="text-sm font-bold text-white tracking-tight">{currentNav.subtitle}</h2>
              </div>
            </div>

            {/* Right: Operational Status Badges */}
            <div className="flex items-center gap-2.5">
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-[#0E1017] text-slate-300 border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4FF32]" />
                Graph Engine: Active
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-[#0E1017] text-[#D4FF32] border border-[#D4FF32]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4FF32] animate-ping" />
                Live OSV: Available
              </span>
            </div>
          </div>

          {/* Mobile Dropdown Nav Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-3 pt-3 border-t border-white/10 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigateTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium ${
                      isActive ? "bg-[#D4FF32]/10 text-[#D4FF32] border border-[#D4FF32]/40" : "text-slate-400"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.num} // {item.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </header>

        {/* Main Workspace Body: Full available viewport width */}
        <main className="flex-1 w-full min-w-0 px-4 sm:px-6 lg:px-8 2xl:px-10 py-6 space-y-6">
          {activeTab === "overview" && (
            <CommandCenter
              onSelectPackage={handleSelectPackage}
              onNavigateTab={handleNavigateTab}
            />
          )}

          {activeTab === "graph3d" && (
            <GraphUniverse3D
              initialPackage={selectedPackage}
              onClearInitialPackage={() => setSelectedPackage(null)}
            />
          )}

          {activeTab === "vulnerabilities" && (
            <VulnerabilityIntelligence
              onSelectPackage={handleSelectPackage}
              onNavigateTab={handleNavigateTab}
            />
          )}

          {activeTab === "simulation" && (
            <InteractiveSimulator
              onSelectPackage={handleSelectPackage}
              onNavigateTab={handleNavigateTab}
            />
          )}

          {activeTab === "project" && (
            <ProjectAnalyzer
              onSelectPackage={handleSelectPackage}
              onNavigateTab={handleNavigateTab}
            />
          )}

          {activeTab === "optimization" && (
            <OptimizationExplorer
              onSelectPackage={handleSelectPackage}
              onNavigateTab={handleNavigateTab}
            />
          )}

          {activeTab === "about" && (
            <MethodologyAbout onNavigateTab={handleNavigateTab} />
          )}

          {activeTab === "ml" && <MLExperimentView />}
        </main>

        {/* Editorial Archival Footer */}
        <footer className="mt-auto bg-[#07080C] border-t border-white/10 px-4 sm:px-6 lg:px-8 py-4 text-xs font-mono text-slate-500">
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-white font-bold tracking-wider">SENTINELGRAPH</span>
              <span>//</span>
              <span className="text-slate-400">RESEARCH MILESTONE 2c045c9</span>
            </div>
            <div className="flex items-center gap-3 text-slate-500 text-[11px]">
              <span>N=1,000 Canonical npm Packages</span>
              <span>•</span>
              <span className="text-[#FF1A75] font-semibold">6 Verified Positives</span>
              <span>•</span>
              <span>NetworkX Memory Engine</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
