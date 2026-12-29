"use client";

import { useMemo, useState } from "react";
import { Search, Sparkles } from "lucide-react";
import { executeCommand } from "@/lib/commands";
import { labExperiments } from "@/lib/data";
import { classifyQueryIntent, tier1Search } from "@/lib/searchEngine";
import { useDeckStore } from "@/store/useDeckStore";
import LabMetaGrid from "./LabMetaGrid";

const EXP = labExperiments.find((l) => l.cliName === "embeddings")!;
const PRESETS = [
  "computer vision",
  "customer sentiment analysis",
  "FastAPI PostgreSQL backend",
  "SMOTE airline prediction",
];

export default function EmbeddingLab() {
  const [query, setQuery] = useState(PRESETS[0]);
  const neuralStatus = useDeckStore((s) => s.neuralStatus);
  const setFocusedNodeId = useDeckStore((s) => s.setFocusedNodeId);
  const setHighlightedNodeIds = useDeckStore((s) => s.setHighlightedNodeIds);

  const results = useMemo(() => tier1Search(query, 5), [query]);
  const intent = useMemo(() => classifyQueryIntent(query), [query]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
        <span className="px-2 py-0.5 rounded border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
          ACTIVE: TIER 1 BM25/TF-IDF + SYNONYMS (OFFLINE)
        </span>
        <button
          type="button"
          onClick={() => executeCommand(`embed --neural "${query}"`)}
          className="chip-cmd inline-flex items-center gap-1"
        >
          <Sparkles size={11} /> Try Tier 2 Neural Worker in CLI
        </button>
      </div>

      {neuralStatus.state !== "idle" && (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-2 font-mono text-[11px] text-[var(--ink-2)]">
          Tier 2 Worker status: <strong className="text-[var(--secondary)]">{neuralStatus.state.toUpperCase()}</strong>
          {neuralStatus.state === "ready" ? ` (${neuralStatus.model} · ${neuralStatus.device})` : ""}
          {neuralStatus.state === "fallback" ? ` — ${neuralStatus.reason}` : ""}
        </div>
      )}

      <div className="relative flex items-center">
        <Search size={14} className="absolute left-3 text-[var(--ink-3)]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects, skills, experience, labs..."
          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] font-mono text-xs text-[var(--ink)]"
        />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <button key={p} type="button" onClick={() => setQuery(p)} className="chip-cmd text-[10px]">
            {p}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <div>
          <span className="text-[var(--ink-3)] mr-2">PREDICTED INTENT</span>
          <span className="text-[var(--secondary)] font-semibold">{intent.intent}</span>
        </div>
        <span className="text-[11px] text-[var(--ink-2)]">
          Rel. confidence: {Math.round(intent.confidence * 100)}%
        </span>
      </div>

      <div className="space-y-2">
        {results.map((r) => (
          <button
            key={r.doc.id}
            type="button"
            onClick={() => {
              setFocusedNodeId(r.doc.nodeId);
              setHighlightedNodeIds(results.map((x) => x.doc.nodeId));
              executeCommand(r.doc.command);
            }}
            className="w-full text-left rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] hover:border-[var(--border-accent)] p-3 space-y-1.5 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2 font-mono text-xs">
              <span className="text-[var(--ink)] font-semibold">{r.doc.title}</span>
              <span className="text-[var(--secondary)]">{Math.round(r.score * 100)}% match</span>
            </div>
            <div className="h-1.5 rounded-full bg-[var(--bg)] overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{ width: `${Math.round(r.score * 100)}%`, background: "var(--primary)" }}
              />
            </div>
            <div className="font-mono text-[10px] text-[var(--ink-3)]">{r.explanation}</div>
          </button>
        ))}
      </div>

      <LabMetaGrid exp={EXP} />
    </div>
  );
}
