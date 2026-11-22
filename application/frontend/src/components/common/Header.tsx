import React from "react";
import { ShieldAlert, Activity, GitFork, Cpu, Award } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: "overview", label: "Command Center", icon: Activity },
    { id: "graph3d", label: "3D Universe", icon: GitFork },
    { id: "vulnerabilities", label: "Vulnerability Intel", icon: ShieldAlert },
    { id: "simulation", label: "Simulation Lab", icon: Cpu },
    { id: "optimization", label: "Optimization", icon: Award },
    { id: "about", label: "Methodology", icon: Award },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#070B14]/90 backdrop-blur-md border-b border-white/10 px-6 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand identity */}
        <div className="flex items-center gap-3.5 cursor-pointer" onClick={() => setActiveTab("overview")}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 via-violet-500/20 to-transparent border border-cyan-500/40 flex items-center justify-center shadow-lg shadow-cyan-500/10">
            <GitFork className="w-5 h-5 text-cyan-400 transform -rotate-45" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-white font-mono flex items-center gap-1.5">
                SENTINEL<span className="text-cyan-400">GRAPH</span>
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-mono font-semibold tracking-wider uppercase bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 rounded-full">
                v1.0 • BDA 2c045c9
              </span>
            </div>
            <p className="text-xs text-slate-400 tracking-wide">
              Software Supply Chain Intelligence & Risk Analytics
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-[#0D1322] p-1 rounded-xl border border-white/5 overflow-x-auto max-w-full">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500/20 to-violet-500/20 text-white border border-cyan-500/40 shadow-sm shadow-cyan-500/20"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-cyan-400" : "text-slate-400"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
