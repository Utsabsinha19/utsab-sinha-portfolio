"use client";

import { useState, type KeyboardEvent } from "react";
import { getAutocompleteSuggestions } from "@/lib/autocomplete";
import { executeCommand } from "@/lib/commands";
import { sound } from "@/lib/sound";
import { useDeckStore } from "@/store/useDeckStore";

export default function TerminalInput({ inputRef }: { inputRef: React.RefObject<HTMLInputElement | null> }) {
  const [value, setValue] = useState("");
  const [histIndex, setHistIndex] = useState(-1);
  const [candidates, setCandidates] = useState<string[]>([]);
  const cwd = useDeckStore((s) => s.cwd);
  const history = useDeckStore((s) => s.history);
  const clearEntries = useDeckStore((s) => s.clearEntries);
  const setPaletteOpen = useDeckStore((s) => s.setPaletteOpen);

  const handleSubmit = () => {
    const cmd = value.trim();
    if (!cmd) return;
    executeCommand(cmd);
    setValue("");
    setHistIndex(-1);
    setCandidates([]);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "l") {
      e.preventDefault();
      clearEntries();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      setPaletteOpen(true);
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      handleSubmit();
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const { completed, candidates: nextCandidates } = getAutocompleteSuggestions(value);
      if (completed) setValue(completed);
      setCandidates(nextCandidates.slice(0, 6));
      sound.keyClick();
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, histIndex + 1);
      setHistIndex(next);
      setValue(history[next] ?? "");
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIndex <= 0) {
        setHistIndex(-1);
        setValue("");
        return;
      }
      const next = histIndex - 1;
      setHistIndex(next);
      setValue(history[next] ?? "");
      return;
    }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
      sound.keyClick();
    }
  };

  return (
    <div className="space-y-1.5">
      {candidates.length > 1 && (
        <div className="flex flex-wrap gap-1.5 px-1">
          {candidates.map((cand) => (
            <button
              key={cand}
              type="button"
              onClick={() => {
                setValue(cand);
                setCandidates([]);
                inputRef.current?.focus();
              }}
              className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--secondary)] cursor-pointer"
            >
              {cand}
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 font-mono text-xs md:text-[13px] px-3 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)]">
        <label htmlFor="utsab-cli-input" className="shrink-0 select-none text-[var(--secondary)] font-semibold">
          guest@utsab-ai:<span className="text-[var(--ink-2)]">{cwd}</span>$
        </label>
        <input
          id="utsab-cli-input"
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (candidates.length > 0) setCandidates([]);
          }}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          spellCheck={false}
          aria-label="UTSAB.OS terminal command input"
          placeholder="Type a command (Tab to complete, Ctrl+K palette)..."
          className="flex-1 min-w-0 bg-transparent text-[var(--ink)] placeholder:text-[var(--ink-3)] focus:outline-none"
        />
        <span className="hidden sm:inline-block w-2 h-4 bg-[var(--secondary)] animate-cursor-blink" aria-hidden="true" />
      </div>
    </div>
  );
}
