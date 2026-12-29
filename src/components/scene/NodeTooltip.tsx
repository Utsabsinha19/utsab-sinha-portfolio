"use client";

import { ArrowUpRight } from "lucide-react";
import { executeCommand } from "@/lib/commands";
import { LATENT_GRAPH } from "@/lib/projectGraph";
import { useDeckStore } from "@/store/useDeckStore";

export default function NodeTooltip() {
  const hoveredId = useDeckStore((s) => s.hoveredNodeId);
  const focusedId = useDeckStore((s) => s.focusedNodeId);
  const terminalLayout = useDeckStore((s) => s.terminalLayout);

  if (terminalLayout === "fullscreen") return null;

  const activeId = hoveredId || focusedId;
  if (!activeId) return null;
  const node = LATENT_GRAPH.nodeMap[activeId];
  if (!node) return null;

  return (
    <div className="hidden md:block fixed bottom-5 right-5 z-20 w-[280px] rounded-xl deck-panel p-3.5 shadow-xl pointer-events-auto">
      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
        <span className="uppercase tracking-widest text-[var(--secondary)]">{node.category}</span>
        <span className="text-[var(--ink-3)]">{node.metric}</span>
      </div>
      <div className="mt-1 text-sm font-semibold text-[var(--ink)] leading-snug">{node.label}</div>
      <div className="mt-1 text-xs text-[var(--ink-2)] line-clamp-2">{node.summary}</div>
      <button
        type="button"
        onClick={() => executeCommand(node.command)}
        className="mt-2.5 inline-flex items-center gap-1 font-mono text-[11px] text-[var(--secondary)] hover:underline cursor-pointer"
      >
        $ {node.command} <ArrowUpRight size={12} />
      </button>
    </div>
  );
}
