"use client";

import type { LabExperiment } from "@/lib/data";

export default function LabMetaGrid({ exp }: { exp: LabExperiment }) {
  const badgeColor =
    exp.executionMode === "simulator"
      ? "border-amber-500/45 bg-amber-500/10 text-[var(--secondary)]"
      : exp.executionMode === "lexical-heuristic"
      ? "border-[var(--border-accent)] bg-[var(--chip-bg)] text-[var(--secondary)]"
      : "border-emerald-500/40 bg-emerald-500/10 text-emerald-400";

  return (
    <div className="space-y-3 pt-4 border-t border-[var(--border)]">
      <div className="flex flex-wrap items-center gap-2">
        <span className={`font-mono text-[10px] font-semibold px-2 py-0.5 rounded border ${badgeColor}`}>
          {exp.executionLabel}
        </span>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
        {[
          { label: "PROBLEM", value: exp.problem },
          { label: "INPUT", value: exp.inputDesc },
          { label: "METHOD", value: exp.method },
          { label: "OUTPUT", value: exp.outputDesc },
          { label: "EVALUATION", value: exp.evaluation },
          { label: "LIMITATIONS", value: exp.limitations },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg)]/60 p-2.5"
          >
            <div className="font-mono text-[10px] text-[var(--secondary)] mb-1">{item.label}</div>
            <div className="text-[var(--ink-2)] leading-relaxed text-[11px]">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
