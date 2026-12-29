import { aiStack, labExperiments, projects } from "./data";

export type VFSEntry = {
  name: string;
  type: "dir" | "file" | "exec";
  command: string;
  description: string;
};

export const VFS_DIRS: Record<string, VFSEntry[]> = {
  "~": [
    { name: "about.md", type: "file", command: "whoami", description: "Identity & engineering profile" },
    { name: "projects/", type: "dir", command: "cd projects", description: "5 flagship AI/ML & full-stack systems" },
    { name: "skills/", type: "dir", command: "cd skills", description: "6 core competency domains" },
    { name: "experience/", type: "dir", command: "cd experience", description: "Internships, leadership & campus roles" },
    { name: "lab/", type: "dir", command: "cd lab", description: "Interactive browser experiments & simulators" },
    { name: "education.txt", type: "file", command: "edu", description: "Academic history & verified scores" },
    { name: "certifications.txt", type: "file", command: "certs", description: "Coursework & virtual internships" },
    { name: "process.md", type: "file", command: "process", description: "7-stage ML engineering workflow" },
    { name: "resume.pdf", type: "file", command: "resume", description: "Canonical 2-page PDF resume" },
    { name: "contact.sh", type: "exec", command: "contact", description: "Interactive inquiry dispatcher" },
  ],
  "~/projects": projects.map((p) => ({
    name: `${p.id}.json`,
    type: "file",
    command: `cat ${p.id}`,
    description: `${p.title} (${p.metrics[0]?.value ?? p.year})`,
  })),
  "~/skills": aiStack.map((s) => ({
    name: `${s.id}/`,
    type: "dir",
    command: "skills --graph",
    description: `${s.label} — ${s.technologies.length} tools`,
  })),
  "~/experience": [
    { name: "timeline.log", type: "file", command: "exp", description: "Chronological internships & leadership" },
    { name: "git-log.graph", type: "file", command: "git log", description: "Commit-graph style career history" },
  ],
  "~/lab": labExperiments.map((l) => ({
    name: l.cliName,
    type: "exec",
    command: `run ${l.cliName}`,
    description: `${l.shortTitle} [${l.executionMode}]`,
  })),
};

export function normalizeDir(target: string, cwd: string): string | null {
  const clean = target.trim().replace(/\/+$/, "");
  if (!clean || clean === "~" || clean === "/" || clean === "home") return "~";
  if (clean === "..") {
    if (cwd === "~") return "~";
    return "~";
  }
  if (clean === ".") return cwd;

  const candidate = clean.startsWith("~/") ? clean : `${cwd === "~" ? "~" : cwd}/${clean}`;
  if (candidate in VFS_DIRS) return candidate;

  const rootCandidate = `~/${clean}`;
  if (rootCandidate in VFS_DIRS) return rootCandidate;

  return null;
}

export function listDir(path: string): VFSEntry[] | null {
  return VFS_DIRS[path] ?? null;
}
