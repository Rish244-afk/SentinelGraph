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
      className={`p-4 rounded-xl border flex items-start gap-3 my-4 text-xs leading-relaxed shadow-sm ${
        isWarn
          ? "bg-amber-50/80 border-amber-200 text-amber-950"
          : "bg-indigo-50/80 border-indigo-200 text-indigo-950"
      }`}
    >
      {isWarn ? (
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
      ) : (
        <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
      )}
      <div>
        <span className="font-bold tracking-wide mr-1.5 uppercase text-[11px] font-mono">
          {isWarn ? "Scientific Integrity Mandate:" : "Research Specification:"}
        </span>
        <span className={isWarn ? "text-amber-900 font-medium" : "text-indigo-900 font-medium"}>
          {message}
        </span>
      </div>
    </div>
  );
};
