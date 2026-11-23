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
  Database,
  ExternalLink,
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
    { id: "graph3d", num: "02", label: "Dependency Graph", subtitle: "3D Topology Universe", icon: GitFork },
    { id: "vulnerabilities", num: "03", label: "Vulnerability Analysis", subtitle: "OSV Matching & M1–M8", icon: ShieldAlert },
    { id: "simulation", num: "04", label: "What-If Simulator", subtitle: "Dynamic Cascade Modeling", icon: Cpu },
    { id: "project", num: "05", label: "Project Scanner", subtitle: "package.json Deep Triage", icon: FileCode },
    { id: "optimization", num: "06", label: "Remediation", subtitle: "Pareto Frontier Solver", icon: Award },
    { id: "ml", num: "07", label: "ML Experiment", subtitle: "Dual Research Suite", icon: Layers },
    { id: "about", num: "08", label: "Methodology", subtitle: "Topological Conventions & Integrity", icon: BookOpen },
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
    <div className="min-h-screen flex bg-[#F7F8FC] text-[#172033] font-sans selection:bg-indigo-600 selection:text-white">
      {/* 1. Desktop Fixed Sidebar — Premium Light Surface */}
      <aside className="hidden lg:flex flex-col w-64 fixed left-0 top-0 bottom-0 bg-white border-r border-[#E2E8F0] shadow-sm z-40">
        {/* Brand Header */}
        <div className="p-5 border-b border-[#E2E8F0] flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200/80 flex items-center justify-center shadow-xs">
            <GitFork className="w-5 h-5 text-indigo-600 transform -rotate-45" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-extrabold text-[#172033] tracking-tight font-sans">Sentinel</span>
              <span className="text-sm font-extrabold text-indigo-600 tracking-tight font-sans">Graph</span>
            </div>
            <p className="text-[10px] text-[#667085] font-mono tracking-wider uppercase font-medium">Supply Chain Intelligence</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          <div className="text-[10px] font-bold text-[#94A3B8] px-3 py-1.5 uppercase tracking-wider font-mono">
            Navigation Modules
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
                    ? "bg-indigo-50/80 text-indigo-700 font-semibold shadow-xs border border-indigo-200/60"
                    : "text-[#475569] hover:text-[#172033] hover:bg-[#F8FAFC]"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${
                      isActive ? "bg-indigo-600 text-white shadow-xs" : "bg-[#F1F5F9] text-[#64748B]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="truncate">
                    <div className="text-xs tracking-tight flex items-center gap-1.5">
                      <span>{item.label}</span>
                      {item.id === "vulnerabilities" && (
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 ring-2 ring-red-100" />
                      )}
                    </div>
                    <div className="text-[10px] text-[#94A3B8] truncate">{item.subtitle}</div>
                  </div>
                </div>
                {isActive && <ChevronRight className="w-3.5 h-3.5 text-indigo-600 shrink-0" />}
              </button>
            );
          })}
        </nav>

        {/* System Baseline Archival Card */}
        <div className="p-3.5 border-t border-[#E2E8F0] bg-[#F8FAFC]">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-mono font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 ring-2 ring-emerald-100" />
              Verified Baseline
            </span>
            <span className="text-[9px] font-mono text-[#94A3B8] font-semibold">SHA-256</span>
          </div>
          <div className="text-[10px] font-mono text-[#475569] space-y-0.5 bg-white p-2.5 rounded-lg border border-[#E2E8F0] shadow-2xs">
            <div className="flex justify-between"><span>Commit:</span> <span className="text-[#172033] font-semibold">2c045c9</span></div>
            <div className="flex justify-between"><span>Cohort:</span> <span className="text-[#172033]">1,000 pkgs</span></div>
            <div className="flex justify-between"><span>Artifacts:</span> <span className="text-indigo-600 font-semibold">36 verified</span></div>
          </div>
        </div>
      </aside>

      {/* 2. Main Content Container */}
      <div className="flex-1 flex flex-col min-w-0 lg:ml-64">
        {/* Sticky Top Header — Premium Light Surface */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] px-4 sm:px-6 lg:px-8 py-3.5 shadow-2xs">
          <div className="w-full flex items-center justify-between gap-4">
            {/* Left: Mobile Toggle & Breadcrumbs */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg bg-white border border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC] shadow-2xs"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#667085]">
                  <span className="font-semibold text-[#172033]">SentinelGraph</span>
                  <span className="text-[#CBD5E1]">/</span>
                  <span className="text-indigo-600 font-medium font-mono text-[11px]">{currentNav.num} {currentNav.label}</span>
                </div>
                <h1 className="text-sm font-bold text-[#172033] tracking-tight">{currentNav.subtitle}</h1>
              </div>
            </div>

            {/* Right: Operational Status Badges & Cohort Pill */}
            <div className="flex items-center gap-2.5">
              <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]">
                <Database className="w-3.5 h-3.5 text-indigo-500" />
                <span>N=1,000 pkgs</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Graph: Active
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-indigo-50 text-indigo-700 border border-indigo-200">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                Live OSV
              </span>
            </div>
          </div>

          {/* Mobile Dropdown Nav Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-3 pt-3 border-t border-[#E2E8F0] space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigateTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium ${
                      isActive
                        ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                        : "text-[#475569] hover:bg-[#F8FAFC]"
                    }`}
                  >
                    <Icon className="w-4 h-4 text-indigo-600" />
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

        {/* Enterprise Archival Footer */}
        <footer className="mt-auto bg-white border-t border-[#E2E8F0] px-4 sm:px-6 lg:px-8 py-4 text-xs text-[#667085]">
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-[#172033] font-bold tracking-tight">SentinelGraph</span>
              <span className="text-[#CBD5E1]">•</span>
              <span className="text-[#64748B] font-mono text-[11px]">Research Milestone 2c045c9</span>
            </div>
            <div className="flex items-center gap-3 text-[#64748B] text-[11px] font-mono">
              <span>N=1,000 Canonical npm Packages</span>
              <span className="text-[#CBD5E1]">•</span>
              <span className="text-red-600 font-semibold">6 Verified Positives</span>
              <span className="text-[#CBD5E1]">•</span>
              <span>NetworkX Memory Engine</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
