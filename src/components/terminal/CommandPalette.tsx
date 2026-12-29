"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X, CornerDownLeft } from "lucide-react";
import { executeCommand } from "@/lib/commands";
import { labExperiments, projects } from "@/lib/data";
import { THEME_IDS } from "@/lib/themes";
import { useDeckStore } from "@/store/useDeckStore";

type PaletteItem = {
  label: string;
  cmd: string;
  group: string;
  hint: string;
};

const STATIC_ITEMS: PaletteItem[] = [
  { label: "Identity / Bio", cmd: "whoami", group: "Core", hint: "Profile & focus" },
  { label: "System Banner (fastfetch)", cmd: "fastfetch", group: "Core", hint: "Auto-welcome card" },
  { label: "All Projects", cmd: "projects", group: "Projects", hint: "5 systems" },
  ...projects.map((p) => ({
    label: p.title,
    cmd: `cat ${p.id}`,
    group: "Projects",
    hint: p.metrics[0]?.value ?? p.year,
  })),
  { label: "AI/ML Skills Graph", cmd: "skills --graph", group: "Career", hint: "6 domains in 3D" },
  { label: "Experience Timeline", cmd: "exp", group: "Career", hint: "Internships & campus" },
  { label: "Git Log Career Graph", cmd: "git log", group: "Career", hint: "Commit history" },
  { label: "Education & CGPA", cmd: "edu", group: "Career", hint: "UEM Jaipur 8.29/10" },
  { label: "Certifications", cmd: "certs", group: "Career", hint: "18 records" },
  { label: "Engineering Process", cmd: "process", group: "Career", hint: "7-stage pipeline" },
  ...labExperiments.map((l) => ({
    label: l.shortTitle,
    cmd: `run ${l.cliName}`,
    group: "AI Lab",
    hint: l.executionMode,
  })),
  { label: "Semantic Search: Computer Vision", cmd: 'embed "computer vision"', group: "Search", hint: "Tier 1 BM25" },
  { label: "Semantic Search: Sentiment", cmd: 'embed "customer sentiment analysis"', group: "Search", hint: "Tier 1 BM25" },
  { label: "Neural Search (Lazy ONNX)", cmd: 'embed --neural "machine learning automation"', group: "Search", hint: "Optional Tier 2" },
  { label: "Resume PDF", cmd: "resume", group: "Actions", hint: "Preview / Download" },
  { label: "Contact Wizard", cmd: "contact", group: "Actions", hint: "utsabsinha468@gmail.com" },
  { label: "Switch to Classic GUI", cmd: "gui", group: "View", hint: "Bento portfolio" },
  { label: "Mode: Latent Space", cmd: "mode latent", group: "3D Mode", hint: "Default graph" },
  { label: "Mode: Neural Core", cmd: "mode neural", group: "3D Mode", hint: "Central core" },
  { label: "Mode: Matrix Phosphor", cmd: "mode matrix", group: "3D Mode", hint: "Rain field" },
  { label: "Mode: ASCII Portrait Cloud", cmd: "mode ascii", group: "3D Mode", hint: "Profile particles" },
  ...THEME_IDS.map((t) => ({
    label: `Theme: ${t}`,
    cmd: `theme ${t}`,
    group: "Theme",
    hint: "Live palette swap",
  })),
];

export default function CommandPalette() {
  const open = useDeckStore((s) => s.paletteOpen);
  const setOpen = useDeckStore((s) => s.setPaletteOpen);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STATIC_ITEMS;
    return STATIC_ITEMS.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.cmd.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q) ||
        i.hint.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!useDeckStore.getState().paletteOpen);
      } else if (e.key === "Escape" && useDeckStore.getState().paletteOpen) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, [setOpen]);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  if (!open) return null;

  const runItem = (item: PaletteItem) => {
    executeCommand(item.cmd);
    setOpen(false);
    setQuery("");
    setSelected(0);
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center pt-[12vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
      <div className="relative w-full max-w-xl rounded-2xl border border-[var(--border-accent)] bg-[var(--surface)] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--border)]">
          <Search size={15} className="text-[var(--secondary)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelected((s) => Math.min(filtered.length - 1, s + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelected((s) => Math.max(0, s - 1));
              } else if (e.key === "Enter" && filtered[selected]) {
                e.preventDefault();
                runItem(filtered[selected]);
              }
            }}
            placeholder="Search commands, projects, labs, themes..."
            className="flex-1 bg-transparent font-mono text-sm text-[var(--ink)] placeholder:text-[var(--ink-3)] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close command palette"
            className="text-[var(--ink-3)] hover:text-[var(--ink)] cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="max-h-[340px] overflow-y-auto p-2 space-y-0.5">
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-[var(--ink-3)]">
              No matching commands.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={`${item.group}-${item.cmd}`}
                type="button"
                onMouseEnter={() => setSelected(idx)}
                onClick={() => runItem(item)}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                  idx === selected
                    ? "bg-[var(--chip-bg)] border border-[var(--border-accent)]"
                    : "border border-transparent hover:bg-[var(--surface-elevated)]"
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[var(--ink)] truncate">{item.label}</div>
                  <div className="font-mono text-[10px] text-[var(--secondary)] truncate">{item.cmd}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0 font-mono text-[10px] text-[var(--ink-3)]">
                  <span>{item.group}</span>
                  {idx === selected && <CornerDownLeft size={12} className="text-[var(--secondary)]" />}
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
