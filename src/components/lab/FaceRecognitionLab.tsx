"use client";

import { useState } from "react";
import { CheckCircle2, AlertTriangle, Scan } from "lucide-react";
import { labExperiments } from "@/lib/data";
import LabMetaGrid from "./LabMetaGrid";

const EXP = labExperiments.find((l) => l.cliName === "face-scan")!;

const AUGS = [
  { id: "rotation", label: "Rotation (±15°)", msOverhead: 2.1, desc: "Simulates head tilt variance" },
  { id: "brightness", label: "Brightness Shift", msOverhead: 1.4, desc: "Low-light & overexposure resilience" },
  { id: "occlusion", label: "Occlusion Mask", msOverhead: 2.8, desc: "Partial mask/glasses robustness" },
  { id: "flip", label: "Horizontal Flip", msOverhead: 0.9, desc: "Symmetric left/right alignment" },
] as const;

export default function FaceRecognitionLab() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    rotation: true,
    brightness: true,
    occlusion: true,
    flip: true,
  });

  const enabledCount = Object.values(enabled).filter(Boolean).length;
  // Deterministic illustrative stage budget summing within GenAuth AI's reported <100ms frame budget.
  const captureMs = 14;
  const preprocessMs = 11 + Object.entries(enabled).reduce((acc, [k, on]) => acc + (on ? AUGS.find((a) => a.id === k)!.msOverhead : 0), 0);
  const cnnMs = 52;
  const matchMs = 6;
  const totalMs = Number((captureMs + preprocessMs + cnnMs + matchMs).toFixed(1));

  const stages = [
    { label: "Webcam Capture", ms: captureMs, note: "Frame grab (OpenCV)" },
    { label: "Preprocess & Crop", ms: Number(preprocessMs.toFixed(1)), note: `${enabledCount}/4 augs enabled (train-time context)` },
    { label: "PyTorch CNN Forward", ms: cnnMs, note: "Illustrative budget slot" },
    { label: "Distance Match", ms: matchMs, note: "Threshold decision" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 font-mono text-[11px] text-[var(--secondary)]">
        <AlertTriangle size={15} className="shrink-0 mt-0.5" />
        <span>
          SIMULATOR ONLY: This browser panel visualizes the GenAuth AI pipeline stages and latency budget. No live PyTorch CNN inference or webcam biometric matching is executed here.
        </span>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {AUGS.map((aug) => {
          const on = enabled[aug.id];
          return (
            <button
              key={aug.id}
              type="button"
              onClick={() => setEnabled((prev) => ({ ...prev, [aug.id]: !prev[aug.id] }))}
              className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                on
                  ? "border-[var(--border-accent)] bg-[var(--chip-bg)]"
                  : "border-[var(--border-subtle)] bg-[var(--surface)]"
              }`}
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-semibold text-[var(--ink)]">
                <span>{aug.label}</span>
                <CheckCircle2 size={13} className={on ? "text-[var(--secondary)]" : "text-[var(--ink-3)] opacity-40"} />
              </div>
              <div className="text-[11px] text-[var(--ink-3)] mt-1">{aug.desc}</div>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="inline-flex items-center gap-1.5 text-[var(--secondary)]">
            <Scan size={14} /> ILLUSTRATIVE STAGE LATENCY BUDGET
          </span>
          <span className="font-bold text-emerald-400">
            {totalMs} ms total (Target &lt; 100 ms)
          </span>
        </div>

        <div className="space-y-2.5 font-mono text-[11px]">
          {stages.map((s) => (
            <div key={s.label} className="space-y-1">
              <div className="flex justify-between">
                <span className="text-[var(--ink)]">{s.label} <span className="text-[var(--ink-3)]">— {s.note}</span></span>
                <span className="text-[var(--secondary)]">{s.ms} ms</span>
              </div>
              <div className="h-2 rounded-full bg-[var(--bg)] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (s.ms / 100) * 100)}%`, background: "var(--primary)" }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[var(--border-subtle)] font-mono text-center text-xs">
          <div className="rounded bg-[var(--bg)] p-2">
            <div className="text-[10px] text-[var(--ink-3)]">RESUME BENCHMARK</div>
            <div className="font-semibold text-[var(--secondary)]">&lt;100ms</div>
          </div>
          <div className="rounded bg-[var(--bg)] p-2">
            <div className="text-[10px] text-[var(--ink-3)]">TEST FRAMES</div>
            <div className="font-semibold text-[var(--ink)]">500+</div>
          </div>
          <div className="rounded bg-[var(--bg)] p-2">
            <div className="text-[10px] text-[var(--ink-3)]">OOD AUG GAIN</div>
            <div className="font-semibold text-emerald-400">+11%</div>
          </div>
        </div>
      </div>

      <LabMetaGrid exp={EXP} />
    </div>
  );
}
