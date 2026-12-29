import { labExperiments, projects } from "./data";
import { THEME_IDS } from "./themes";
import { VFS_DIRS } from "./vfs";

export const BASE_AUTOCOMPLETE_COMMANDS = [
  "help",
  "whoami",
  "about",
  "fastfetch",
  "status",
  "ls",
  "cd",
  "pwd",
  "reset",
  "home",
  "clear",
  "projects",
  "work",
  "cat",
  "skills",
  "stack",
  "tech",
  "exp",
  "experience",
  "git log",
  "edu",
  "education",
  "certs",
  "certifications",
  "process",
  "pipeline",
  "workflow",
  "lab",
  "run",
  "resume",
  "cv",
  "contact",
  "mail",
  "hire",
  "embed",
  "search",
  "theme",
  "mode",
  "fx",
  "gui",
  "sudo hire utsab",
  "matrix",
  "coffee",
  "ping kolkata",
  "ping jaipur",
];

const PROJECT_IDS = projects.map((p) => p.id);
const LAB_NAMES = labExperiments.map((l) => l.cliName);
const DIR_NAMES = Object.keys(VFS_DIRS)
  .filter((d) => d !== "~")
  .map((d) => d.replace("~/",""));
const MODES = ["latent", "neural", "matrix", "ascii"];
const FX_KEYS = ["crt", "bloom", "sound"];

export function getAutocompleteSuggestions(input: string): {
  completed: string;
  candidates: string[];
} {
  const trimmed = input.trimStart();
  if (!trimmed) {
    return { completed: "", candidates: ["help", "projects", "skills", "exp", "lab", "resume", "contact"] };
  }

  const parts = trimmed.split(/\s+/);
  const first = parts[0].toLowerCase();

  if (parts.length === 1 && !trimmed.endsWith(" ")) {
    const matches = BASE_AUTOCOMPLETE_COMMANDS.filter((c) => c.startsWith(first));
    return {
      completed: matches.length === 1 ? matches[0] : matches[0] ?? trimmed,
      candidates: matches,
    };
  }

  const secondPrefix = (parts[1] ?? "").toLowerCase();

  if (first === "cat" || first === "open" || first === "show") {
    const matches = PROJECT_IDS.filter((id) => id.startsWith(secondPrefix));
    return {
      completed: matches[0] ? `${first} ${matches[0]}` : trimmed,
      candidates: matches.map((m) => `${first} ${m}`),
    };
  }

  if (first === "run") {
    const matches = LAB_NAMES.filter((name) => name.startsWith(secondPrefix));
    return {
      completed: matches[0] ? `run ${matches[0]}` : trimmed,
      candidates: matches.map((m) => `run ${m}`),
    };
  }

  if (first === "cd" || first === "ls") {
    const pool = [...DIR_NAMES, "~", ".."];
    const matches = pool.filter((d) => d.startsWith(secondPrefix));
    return {
      completed: matches[0] ? `${first} ${matches[0]}` : trimmed,
      candidates: matches.map((m) => `${first} ${m}`),
    };
  }

  if (first === "theme") {
    const matches = THEME_IDS.filter((t) => t.startsWith(secondPrefix));
    return {
      completed: matches[0] ? `theme ${matches[0]}` : trimmed,
      candidates: matches.map((m) => `theme ${m}`),
    };
  }

  if (first === "mode") {
    const matches = MODES.filter((m) => m.startsWith(secondPrefix));
    return {
      completed: matches[0] ? `mode ${matches[0]}` : trimmed,
      candidates: matches.map((m) => `mode ${m}`),
    };
  }

  if (first === "fx") {
    if (parts.length === 2 && !trimmed.endsWith(" ")) {
      const matches = FX_KEYS.filter((k) => k.startsWith(secondPrefix));
      return {
        completed: matches[0] ? `fx ${matches[0]} ` : trimmed,
        candidates: matches.map((m) => `fx ${m} on`),
      };
    }
    const thirdPrefix = (parts[2] ?? "").toLowerCase();
    const matches = ["on", "off"].filter((v) => v.startsWith(thirdPrefix));
    return {
      completed: matches[0] ? `fx ${secondPrefix} ${matches[0]}` : trimmed,
      candidates: matches.map((m) => `fx ${secondPrefix} ${m}`),
    };
  }

  if (first === "skills") {
    return {
      completed: "skills --graph",
      candidates: ["skills", "skills --graph"],
    };
  }

  return { completed: trimmed, candidates: [] };
}
