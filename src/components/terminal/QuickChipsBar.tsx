"use client";

import { executeCommand } from "@/lib/commands";

const PRIMARY_CHIPS = [
  { label: "whoami", cmd: "whoami" },
  { label: "projects", cmd: "projects" },
  { label: "skills", cmd: "skills --graph" },
  { label: "exp", cmd: "exp" },
  { label: "lab", cmd: "lab" },
  { label: "resume", cmd: "resume" },
  { label: "contact", cmd: "contact" },
  { label: "help", cmd: "help" },
];

export default function QuickChipsBar({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex items-center gap-1.5 overflow-x-auto pb-1 ${compact ? "" : "flex-wrap"}`}>
      {PRIMARY_CHIPS.map((chip) => (
        <button
          key={chip.label}
          type="button"
          onClick={() => executeCommand(chip.cmd)}
          className="chip-cmd shrink-0"
        >
          {chip.label}
        </button>
      ))}
    </div>
  );
}
