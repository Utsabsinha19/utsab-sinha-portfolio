import { BASE_AUTOCOMPLETE_COMMANDS } from "./autocomplete";
import { projects } from "./data";
import { levenshtein } from "./utils";

const ALL_TARGETS = Array.from(
  new Set([
    ...BASE_AUTOCOMPLETE_COMMANDS.map((c) => c.split(" ")[0]),
    ...projects.map((p) => p.id),
    "neofetch",
    "dir",
    "cls",
    "classic",
    "man",
    "open",
  ])
);

export function suggestCommands(input: string, max = 3): string[] {
  const token = input.trim().toLowerCase().split(/\s+/)[0] ?? "";
  if (!token) return ["help", "projects", "whoami"];

  const ranked = ALL_TARGETS.map((cand) => {
    const dist = levenshtein(token, cand);
    const prefixBonus = cand.startsWith(token.slice(0, 2)) ? -0.4 : 0;
    const containsBonus = cand.includes(token) || token.includes(cand) ? -0.6 : 0;
    return { cand, score: dist + prefixBonus + containsBonus, dist };
  })
    .filter((item) => item.dist <= Math.max(2, Math.floor(token.length * 0.6)))
    .sort((a, b) => a.score - b.score)
    .slice(0, max)
    .map((item) => {
      if (projects.some((p) => p.id === item.cand)) {
        return `cat ${item.cand}`;
      }
      return item.cand;
    });

  return Array.from(new Set(ranked));
}
