"use client";

import { useEffect, useState } from "react";
import { Terminal, SkipForward } from "lucide-react";
import { sound } from "@/lib/sound";

const BOOT_LINES = [
  "[ 0.004 ] UTSAB.OS kernel v2.4 — Latent Space Command Deck",
  "[ 0.142 ] Mounting semantic graph: 5 projects · 6 skill domains · 6 roles",
  "[ 0.318 ] Loading Tier 1 BM25/TF-IDF retrieval index (offline-ready)",
  "[ 0.594 ] Deferring optional Tier 2 ONNX worker (lazy on demand)",
  "[ 0.880 ] Calibration complete — executing fastfetch...",
];

export default function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [visibleLines, setVisibleLines] = useState(1);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const id = window.setTimeout(onComplete, 0);
      return () => window.clearTimeout(id);
    }

    sound.boot();
    const timers: number[] = [];
    BOOT_LINES.forEach((_, idx) => {
      if (idx === 0) return;
      timers.push(window.setTimeout(() => setVisibleLines(idx + 1), idx * 210));
    });
    timers.push(window.setTimeout(onComplete, 1280));

    const handleSkipKey = (e: KeyboardEvent) => {
      if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        onComplete();
      }
    };
    window.addEventListener("keydown", handleSkipKey);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("keydown", handleSkipKey);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-label="Loading UTSAB.OS"
      onClick={onComplete}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 cursor-pointer"
      style={{ background: "var(--bg)" }}
    >
      <div className="absolute inset-0 deck-grid opacity-50 pointer-events-none" />
      <div className="relative w-full max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8 shadow-2xl">
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--border)]">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-[var(--secondary)]">
            <Terminal size={14} />
            <span>UTSAB.OS // BOOT</span>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onComplete();
            }}
            className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--ink-3)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            <SkipForward size={12} /> SKIP
          </button>
        </div>

        <div className="space-y-1.5 font-mono text-xs md:text-[13px] min-h-[126px]">
          {BOOT_LINES.slice(0, visibleLines).map((line, idx) => (
            <div
              key={line}
              className={idx === visibleLines - 1 ? "text-[var(--secondary)]" : "text-[var(--ink-2)]"}
            >
              {line}
            </div>
          ))}
        </div>

        <div className="mt-5 h-1 w-full rounded-full bg-[var(--surface-elevated)] overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-200 ease-out"
            style={{
              width: `${Math.round((visibleLines / BOOT_LINES.length) * 100)}%`,
              background: "linear-gradient(90deg, var(--primary), var(--secondary))",
            }}
          />
        </div>
        <div className="mt-3 text-[11px] font-mono text-[var(--ink-3)]">
          Click anywhere or press any key to skip immediately.
        </div>
      </div>
    </div>
  );
}
