import React from "react";
import { AlertTriangle, ShieldCheck } from "lucide-react";

interface DisclaimerBannerProps {
  message?: string;
  variant?: "warning" | "info";
}

export const DisclaimerBanner: React.FC<DisclaimerBannerProps> = ({
  message = "Absence of Evidence != Evidence of Absence: Exactly 6 package versions in the canonical 1,000-package sample matched published OSV advisories. The remaining 994 packages (NO_KNOWN_MATCH) are not verified safe. Two packages failed registry collection (QUERY_FAILED).",
  variant = "warning",
}) => {
  const isWarn = variant === "warning";

  return (
    <div
      className={`p-3.5 rounded-xl border flex items-start gap-3 my-4 text-xs leading-relaxed ${
        isWarn
          ? "bg-amber-500/10 border-amber-500/30 text-amber-200"
          : "bg-cyan-500/10 border-cyan-500/30 text-cyan-200"
      }`}
    >
      {isWarn ? (
        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
      ) : (
        <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
      )}
      <div>
        <span className="font-semibold uppercase tracking-wider font-mono mr-1.5">
          {isWarn ? "Scientific Integrity Mandate:" : "Research Specification:"}
        </span>
        <span className="text-slate-300">{message}</span>
      </div>
    </div>
  );
};
