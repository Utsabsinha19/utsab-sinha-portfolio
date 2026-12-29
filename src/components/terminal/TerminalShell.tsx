"use client";

import { useEffect, useRef } from "react";
import { Maximize2, Minimize2, Columns2, PanelBottom, Terminal, Trash2 } from "lucide-react";
import { useDeckStore } from "@/store/useDeckStore";
import { OutputRenderer } from "./OutputRenderers";
import TerminalInput from "./TerminalInput";
import QuickChipsBar from "./QuickChipsBar";

export default function TerminalShell() {
  const entries = useDeckStore((s) => s.entries);
  const layout = useDeckStore((s) => s.terminalLayout);
  const setLayout = useDeckStore((s) => s.setTerminalLayout);
  const clearEntries = useDeckStore((s) => s.clearEntries);
  const neuralStatus = useDeckStore((s) => s.neuralStatus);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [entries.length]);

  const containerClasses =
    layout === "fullscreen"
      ? "fixed inset-x-3 md:inset-x-6 top-[68px] bottom-3 z-30"
      : layout === "compact"
      ? "fixed inset-x-3 md:inset-x-6 bottom-3 h-[210px] z-30"
      : "fixed left-3 md:left-5 top-[68px] bottom-3 w-[min(640px,calc(100vw-24px))] z-30";

  return (
    <section
      aria-label="UTSAB.OS Interactive Command Terminal"
      className={`${containerClasses} flex flex-col rounded-2xl deck-panel shadow-2xl overflow-hidden transition-all duration-300`}
      onClick={(e) => {
        const target = e.target as HTMLElement;
        if (
          target.closest("button, a, input, textarea, select") ||
          window.getSelection()?.toString()
        ) {
          return;
        }
        inputRef.current?.focus();
      }}
    >
      {/* Terminal Window Chrome */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-[var(--border)] bg-[var(--surface)]/80 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal size={14} className="text-[var(--secondary)] shrink-0" />
          <span className="font-mono text-xs font-semibold text-[var(--ink)] truncate">
            UTSAB.OS
          </span>
          <span className="hidden sm:inline font-mono text-[10px] text-[var(--ink-3)] truncate">
            {"// "}{neuralStatus.state === "ready" ? `TIER 2 (${neuralStatus.device.toUpperCase()})` : "TIER 1 BM25"}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => clearEntries()}
            title="Clear terminal (Ctrl+L)"
            aria-label="Clear terminal"
            className="p-1.5 rounded-md text-[var(--ink-3)] hover:text-[var(--ink)] hover:bg-[var(--surface-elevated)] cursor-pointer"
          >
            <Trash2 size={13} />
          </button>
          <button
            type="button"
            onClick={() => setLayout("compact")}
            title="Compact dock"
            aria-label="Compact terminal dock"
            className={`p-1.5 rounded-md cursor-pointer ${
              layout === "compact" ? "text-[var(--secondary)] bg-[var(--chip-bg)]" : "text-[var(--ink-3)] hover:text-[var(--ink)]"
            }`}
          >
            <PanelBottom size={13} />
          </button>
          <button
            type="button"
            onClick={() => setLayout("split")}
            title="Split view"
            aria-label="Split terminal view"
            className={`p-1.5 rounded-md cursor-pointer ${
              layout === "split" ? "text-[var(--secondary)] bg-[var(--chip-bg)]" : "text-[var(--ink-3)] hover:text-[var(--ink)]"
            }`}
          >
            <Columns2 size={13} />
          </button>
          <button
            type="button"
            onClick={() => setLayout(layout === "fullscreen" ? "split" : "fullscreen")}
            title={layout === "fullscreen" ? "Restore split" : "Fullscreen terminal"}
            aria-label={layout === "fullscreen" ? "Restore terminal" : "Maximize terminal"}
            className={`p-1.5 rounded-md cursor-pointer ${
              layout === "fullscreen" ? "text-[var(--secondary)] bg-[var(--chip-bg)]" : "text-[var(--ink-3)] hover:text-[var(--ink)]"
            }`}
          >
            {layout === "fullscreen" ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
          </button>
        </div>
      </div>

      {/* Scrollable Output Stream */}
      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        aria-atomic="false"
        className="flex-1 overflow-y-auto px-3.5 py-3 space-y-4"
      >
        {entries.length === 0 ? (
          <div className="space-y-2.5 font-mono text-xs text-[var(--ink-3)]">
            <div>Terminal cleared. Select a quick command below or type <span className="text-[var(--secondary)]">fastfetch</span>.</div>
            <QuickChipsBar />
          </div>
        ) : (
          entries.map((entry) => (
            <div key={entry.id} className="space-y-2">
              <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                <div className="truncate">
                  <span className="text-[var(--secondary)] font-semibold">guest@utsab-ai</span>
                  <span className="text-[var(--ink-3)]">:{entry.cwd}$ </span>
                  <span className="text-[var(--ink)]">{entry.command}</span>
                </div>
                <span className="text-[10px] text-[var(--ink-3)] shrink-0">{entry.timestamp}</span>
              </div>
              <div className="pl-1">
                <OutputRenderer entry={entry} />
              </div>
            </div>
          ))
        )}
      </div>

      {/* Bottom Input + Compact Chips */}
      <div className="p-3 border-t border-[var(--border)] bg-[var(--surface)]/75 space-y-2 shrink-0">
        {layout === "compact" && <QuickChipsBar compact />}
        <TerminalInput inputRef={inputRef} />
      </div>
    </section>
  );
}
