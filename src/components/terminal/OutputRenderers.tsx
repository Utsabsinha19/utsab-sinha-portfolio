"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  Folder,
  FileCode2,
  Play,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import {
  aiStack,
  certifications,
  education,
  experience,
  labExperiments,
  processSteps,
  profile,
  projects,
} from "@/lib/data";
import { executeCommand } from "@/lib/commands";
import type { SearchResult } from "@/lib/searchEngine";
import type { SentimentResult } from "@/lib/sentiment";
import type { VFSEntry } from "@/lib/vfs";
import { useDeckStore, type TerminalEntry } from "@/store/useDeckStore";
import QuickChipsBar from "./QuickChipsBar";
import ContactWizard from "./ContactWizard";

export function OutputRenderer({ entry }: { entry: TerminalEntry }) {
  const setActiveProjectId = useDeckStore((s) => s.setActiveProjectId);
  const setFocusedNodeId = useDeckStore((s) => s.setFocusedNodeId);
  const setHighlightedNodeIds = useDeckStore((s) => s.setHighlightedNodeIds);
  const payload = entry.payload ?? {};

  switch (entry.kind) {
    case "fastfetch":
      return (
        <div className="space-y-3">
          <div className="grid sm:grid-cols-[120px_1fr] gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex sm:flex-col items-center gap-3">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border border-[var(--border-accent)] shrink-0">
                <Image
                  src={profile.avatarUrl}
                  alt="Utsab Sinha portrait"
                  fill
                  sizes="96px"
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                {profile.systemStatus}
              </div>
            </div>

            <div className="font-mono text-xs space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1.5 border-b border-[var(--border-subtle)]">
                <span className="text-sm font-bold text-[var(--secondary)]">guest@utsab-ai</span>
                <span className="text-[10px] text-[var(--ink-3)]">UTSAB.OS v2.4</span>
              </div>
              <Row k="USER" v={profile.name} accent />
              <Row k="ROLE" v={profile.positioning} />
              <Row k="CURRENT" v={`${profile.currentRole} @ ${profile.currentOrg}`} />
              <Row k="EDU" v={`B.Tech CSE · ${profile.university} (CGPA ${profile.cgpa})`} />
              <Row k="LOC" v={profile.location} />
              <Row k="STACK" v="Python · PyTorch · OpenCV · scikit-learn · FastAPI · React/TS" />
              <Row k="RETRIEVAL" v="Tier 1 BM25/TF-IDF active · Tier 2 ONNX lazy on demand" />
              <div className="flex flex-wrap gap-3 pt-1.5">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--secondary)] hover:underline"
                >
                  GitHub <ArrowUpRight size={11} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--secondary)] hover:underline"
                >
                  LinkedIn <ArrowUpRight size={11} />
                </a>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--secondary)] hover:underline"
                >
                  Resume PDF <Download size={11} />
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[10px] font-mono text-[var(--ink-3)] uppercase tracking-widest">
              Quick Launch — click any command or click a 3D node
            </div>
            <QuickChipsBar />
          </div>
        </div>
      );

    case "whoami":
      return (
        <div className="space-y-2 text-[13px] leading-relaxed text-[var(--ink-2)]">
          <p className="text-[var(--ink)] font-medium">{profile.name} — {profile.positioning}</p>
          <p>{profile.description}</p>
          <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px]">
            <span className="px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--secondary)]">
              CGPA {profile.cgpa}
            </span>
            <span className="px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-2)]">
              SGPA {profile.sgpa}
            </span>
            <span className="px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-2)]">
              Graduating {profile.graduation}
            </span>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <button type="button" onClick={() => executeCommand("projects")} className="chip-cmd">projects</button>
            <button type="button" onClick={() => executeCommand("exp")} className="chip-cmd">exp</button>
            <button type="button" onClick={() => executeCommand("resume")} className="chip-cmd">resume</button>
            <button type="button" onClick={() => executeCommand("contact")} className="chip-cmd">contact</button>
          </div>
        </div>
      );

    case "help":
      return (
        <div className="grid sm:grid-cols-2 gap-3 font-mono text-xs">
          {[
            {
              title: "IDENTITY & NAV",
              items: ["whoami", "fastfetch", "status", "ls", "cd projects", "pwd", "reset", "clear"],
            },
            {
              title: "PROJECTS & DOSSIERS",
              items: ["projects", ...projects.map((p) => `cat ${p.id}`)],
            },
            {
              title: "SKILLS, EXP & ACADEMICS",
              items: ["skills", "skills --graph", "exp", "git log", "edu", "certs", "process"],
            },
            {
              title: "AI LAB & SEARCH",
              items: [
                "lab",
                'embed "computer vision"',
                'embed --neural "ML automation"',
                "run stylize",
                'run sentiment "fast and clean"',
                "run face-scan",
                "run embeddings",
                "run booking --lead 20 --price 2",
              ],
            },
            {
              title: "CONFIG & MODES",
              items: ["theme amber", "theme green", "theme cyan", "theme violet", "theme light", "mode latent", "mode neural", "mode matrix", "mode ascii", "fx crt on", "fx sound on", "gui"],
            },
            {
              title: "DOCS, CONTACT & EASTER EGGS",
              items: ["resume", "contact", "sudo hire utsab", "coffee", "ping kolkata", "ping jaipur"],
            },
          ].map((group) => (
            <div key={group.title} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-2.5">
              <div className="text-[10px] text-[var(--ink-3)] mb-2 tracking-wider">{group.title}</div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => executeCommand(cmd)}
                    className="text-[11px] px-1.5 py-0.5 rounded bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-[var(--secondary)] hover:border-[var(--border-accent)] cursor-pointer"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      );

    case "ls":
    case "cd": {
      const entries = (payload.entries as VFSEntry[]) ?? [];
      const path = String(payload.path ?? "~");
      return (
        <div className="space-y-1.5 font-mono text-xs">
          <div className="text-[var(--ink-3)]">{path}</div>
          <div className="grid sm:grid-cols-2 gap-1.5">
            {entries.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => executeCommand(item.command)}
                className="flex items-start gap-2 text-left px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--surface)] hover:border-[var(--border-accent)] transition-colors cursor-pointer"
              >
                {item.type === "dir" ? (
                  <Folder size={13} className="text-[var(--secondary)] mt-0.5 shrink-0" />
                ) : item.type === "exec" ? (
                  <Play size={12} className="text-emerald-400 mt-0.5 shrink-0" />
                ) : (
                  <FileCode2 size={13} className="text-[var(--ink-3)] mt-0.5 shrink-0" />
                )}
                <div className="min-w-0">
                  <div className="text-[var(--ink)] font-medium truncate">{item.name}</div>
                  <div className="text-[10px] text-[var(--ink-3)] truncate">{item.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      );
    }

    case "pwd":
      return <div className="font-mono text-xs text-[var(--secondary)]">/home/utsab-ai{String(payload.path ?? "~").replace("~", "")}</div>;

    case "projects":
      return (
        <div className="space-y-2 font-mono text-xs">
          {projects.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => executeCommand(`cat ${p.id}`)}
              className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] hover:border-[var(--border-accent)] transition-colors cursor-pointer"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[var(--ink-3)]">{p.number}</span>
                  <span className="text-[var(--ink)] font-semibold">{p.title}</span>
                  <span className="text-[10px] text-[var(--secondary)]">[{p.year}]</span>
                </div>
                <div className="text-[11px] text-[var(--ink-3)] mt-0.5 line-clamp-1 font-sans">
                  {p.subtitle}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="px-2 py-0.5 rounded bg-[var(--chip-bg)] border border-[var(--border)] text-[var(--secondary)] text-[10px]">
                  {p.metrics[0]?.value}
                </span>
                <span className="text-[10px] text-[var(--ink-3)]">cat {p.id} →</span>
              </div>
            </button>
          ))}
        </div>
      );

    case "project-detail": {
      const p = projects.find((x) => x.id === payload.projectId);
      if (!p) return null;
      return (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="font-mono text-[10px] text-[var(--secondary)]">{p.category} · {p.year}</div>
              <div className="text-sm font-semibold text-[var(--ink)]">{p.title}</div>
            </div>
            <button
              type="button"
              onClick={() => setActiveProjectId(p.id)}
              className="accent-btn px-2.5 py-1 rounded-md font-mono text-[11px] font-semibold cursor-pointer"
            >
              Open Full Dossier
            </button>
          </div>
          <p className="text-[var(--ink-2)] leading-relaxed">{p.overview}</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono">
            {p.metrics.map((m) => (
              <div key={m.label} className="rounded border border-[var(--border-subtle)] bg-[var(--bg)] p-2">
                <div className="text-[var(--secondary)] font-semibold">{m.value}</div>
                <div className="text-[10px] text-[var(--ink-3)]">{m.label}</div>
              </div>
            ))}
          </div>
          {p.engineeringDecisions.length > 0 && (
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg)]/60 p-2.5 space-y-1">
              <div className="font-mono text-[10px] text-[var(--secondary)] uppercase">
                Why I Engineered It This Way ({p.engineeringDecisions.length} decisions)
              </div>
              <ul className="space-y-1 text-[11px] text-[var(--ink-2)]">
                {p.engineeringDecisions.slice(0, 2).map((d) => (
                  <li key={d.question}>• {d.question}</li>
                ))}
              </ul>
            </div>
          )}
          {p.verificationNote && (
            <div className="flex items-start gap-1.5 text-[10px] font-mono text-[var(--ink-3)]">
              <AlertTriangle size={12} className="text-[var(--secondary)] shrink-0 mt-0.5" />
              <span>{p.verificationNote}</span>
            </div>
          )}
        </div>
      );
    }

    case "skills":
      return (
        <div className="space-y-2">
          {Boolean(payload.graph) && (
            <div className="font-mono text-[11px] text-[var(--secondary)]">
              3D Latent Space synchronized: 6 skill clusters highlighted with linked projects.
            </div>
          )}
          <div className="grid sm:grid-cols-2 gap-2 text-xs">
            {aiStack.map((cat) => (
              <div key={cat.id} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-2.5 space-y-1.5">
                <div className="font-mono text-[11px] font-semibold text-[var(--secondary)]">{cat.label}</div>
                <div className="flex flex-wrap gap-1">
                  {cat.technologies.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => executeCommand(`embed "${t}"`)}
                      className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-[var(--border-subtle)] bg-[var(--bg)] text-[var(--ink-2)] hover:border-[var(--border-accent)] cursor-pointer"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "exp":
      return (
        <div className="space-y-2 text-xs">
          {experience.map((item) => (
            <div key={item.id} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
                <span className="font-semibold text-[var(--ink)]">{item.title}</span>
                <span className="text-[10px] text-[var(--secondary)]">{item.period}</span>
              </div>
              <div className="text-[11px] text-[var(--ink-3)] mb-1">{item.org}</div>
              <p className="text-[var(--ink-2)] leading-relaxed">{item.description}</p>
              {item.verificationNote && (
                <div className="mt-1 text-[10px] font-mono text-[var(--ink-3)] flex items-start gap-1">
                  <AlertTriangle size={11} className="text-[var(--secondary)] shrink-0 mt-0.5" />
                  <span>{item.verificationNote}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      );

    case "git-log":
      return (
        <div className="font-mono text-xs space-y-1.5">
          {experience.map((item, idx) => (
            <div key={item.id} className="flex items-start gap-2">
              <span className="text-[var(--secondary)] shrink-0">
                {idx === 0 ? "* " : "| * "}
              </span>
              <div className="min-w-0">
                <span className="text-[var(--accent)]">commit {item.id.slice(0, 7)}</span>{" "}
                <span className="text-[var(--ink-3)]">({item.year})</span>{" "}
                <span className="text-[var(--ink)] font-semibold">{item.title}</span>{" "}
                <span className="text-[var(--ink-2)]">— {item.org}</span>
              </div>
            </div>
          ))}
        </div>
      );

    case "edu":
      return (
        <div className="space-y-2 font-mono text-xs">
          {education.map((e) => (
            <div key={e.degree} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-2.5">
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-[var(--ink)] font-semibold">{e.degree}</span>
                <span className="text-[var(--secondary)]">{e.score}</span>
              </div>
              <div className="text-[11px] text-[var(--ink-3)] mt-0.5">{e.institution} · {e.location} · {e.period}</div>
            </div>
          ))}
        </div>
      );

    case "certs":
      return (
        <div className="space-y-1.5 font-mono text-[11px]">
          {certifications.map((c) => (
            <div key={`${c.issuer}-${c.name}`} className="flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--surface)]">
              <div className="min-w-0">
                <span className="text-[var(--ink)]">{c.name}</span>{" "}
                <span className="text-[var(--ink-3)]">— {c.issuer}</span>
              </div>
              <span className="text-[10px] text-[var(--secondary)] shrink-0">{c.year}</span>
            </div>
          ))}
        </div>
      );

    case "process":
      return (
        <div className="flex flex-wrap gap-2 font-mono text-xs">
          {processSteps.map((s) => (
            <div key={s.id} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-2.5 py-2 min-w-[130px] flex-1">
              <div className="text-[10px] text-[var(--secondary)]">{s.id} · {s.title}</div>
              <div className="text-[11px] text-[var(--ink-2)] font-sans mt-0.5">{s.desc}</div>
            </div>
          ))}
        </div>
      );

    case "lab":
      return (
        <div className="space-y-2 text-xs">
          {labExperiments.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => executeCommand(`run ${l.cliName}`)}
              className="w-full text-left flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] hover:border-[var(--border-accent)] transition-colors cursor-pointer"
            >
              <div>
                <div className="font-mono text-[var(--ink)] font-semibold">run {l.cliName} — {l.shortTitle}</div>
                <div className="text-[11px] text-[var(--ink-3)] mt-0.5">{l.description}</div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--chip-bg)] text-[var(--secondary)] shrink-0">
                {l.executionMode === "simulator" ? "SIMULATOR" : l.executionMode === "lexical-heuristic" ? "HEURISTIC" : "REAL ALGO"}
              </span>
            </button>
          ))}
        </div>
      );

    case "sentiment": {
      const res = payload.result as SentimentResult;
      const text = String(payload.text ?? "");
      return (
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 space-y-2 font-mono text-xs">
          <div className="flex flex-wrap justify-between gap-2">
            <span className="text-[var(--ink-3)]">INPUT: &quot;{text}&quot;</span>
            <span className={res.label === "POSITIVE" ? "text-emerald-400" : res.label === "NEGATIVE" ? "text-rose-400" : "text-[var(--secondary)]"}>
              {res.label} ({res.compound > 0 ? "+" : ""}{res.compound})
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
            <div className="rounded bg-[var(--bg)] p-1.5 text-emerald-400">POS {res.positiveShare}%</div>
            <div className="rounded bg-[var(--bg)] p-1.5 text-[var(--ink-2)]">NEU {res.neutralShare}%</div>
            <div className="rounded bg-[var(--bg)] p-1.5 text-rose-400">NEG {res.negativeShare}%</div>
          </div>
          <div className="text-[10px] text-[var(--ink-3)]">{res.methodNote}</div>
        </div>
      );
    }

    case "booking": {
      const probability = Number(payload.probability ?? 50);
      return (
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 space-y-2 font-mono text-xs">
          <div className="flex justify-between">
            <span className="text-[var(--secondary)]">SIMULATED INTENT SCORE</span>
            <span className="font-bold text-[var(--ink)]">{probability}%</span>
          </div>
          <div className="h-2 rounded-full bg-[var(--bg)] overflow-hidden">
            <div className="h-full rounded-full" style={{ width: `${probability}%`, background: "var(--primary)" }} />
          </div>
          <div className="text-[10px] text-[var(--ink-3)]">
            Inputs: lead={String(payload.lead)}d · price={String(payload.price)}/10 · duration={String(payload.duration)}h · ILLUSTRATIVE SIMULATOR (not exported scikit-learn weights).
          </div>
        </div>
      );
    }

    case "embed": {
      const results = (payload.results as SearchResult[]) ?? [];
      const backendLabel = String(payload.backendLabel ?? "TIER 1 BM25/TF-IDF");
      const statusNote = String(payload.statusNote ?? "");
      const pending = Boolean(payload.pending);
      return (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
            <span className="inline-flex items-center gap-1.5 text-[10px] text-[var(--secondary)]">
              <Sparkles size={11} /> {backendLabel}
            </span>
            <span className="text-[10px] text-[var(--ink-3)]">query: &quot;{String(payload.query ?? "")}&quot;</span>
          </div>
          {statusNote && <div className="text-[11px] font-mono text-[var(--ink-3)]">{statusNote}</div>}
          {pending && (
            <div className="text-[11px] font-mono text-[var(--secondary)]">Working in background Web Worker...</div>
          )}
          {!pending && results.length === 0 && (
            <div className="text-[11px] text-[var(--ink-3)]">No matches found. Try &quot;computer vision&quot;, &quot;sentiment&quot;, or &quot;FastAPI&quot;.</div>
          )}
          <div className="space-y-1.5">
            {results.map((r) => (
              <button
                key={r.doc.id}
                type="button"
                onClick={() => {
                  setFocusedNodeId(r.doc.nodeId);
                  setHighlightedNodeIds(results.map((x) => x.doc.nodeId));
                  executeCommand(r.doc.command);
                }}
                className="w-full text-left p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg)] hover:border-[var(--border-accent)] transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 font-mono">
                  <span className="text-[var(--ink)] font-semibold truncate">{r.doc.title}</span>
                  <span className="text-[10px] text-[var(--secondary)] shrink-0">
                    {Math.round(r.score * 100)}%
                  </span>
                </div>
                <div className="text-[10px] font-mono text-[var(--ink-3)] mt-0.5">{r.explanation}</div>
              </button>
            ))}
          </div>
        </div>
      );
    }

    case "resume":
      return (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div>
            <div className="font-mono font-semibold text-[var(--ink)]">utsab_sinha_resume.pdf (Canonical 2-Page Edition)</div>
            <div className="text-[11px] text-[var(--ink-3)] mt-0.5">
              Includes verified education, internships, Antar AI, Brand Intelligence, GenAuth AI, Booking Prediction, leadership & coursework.
            </div>
          </div>
          <div className="flex gap-2">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ghost-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono text-[11px]"
            >
              <ExternalLink size={12} /> Preview
            </a>
            <a
              href={profile.resumeUrl}
              download="Utsab_Sinha_Resume.pdf"
              className="accent-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono text-[11px] font-semibold"
            >
              <Download size={12} /> Download
            </a>
          </div>
        </div>
      );

    case "contact":
      return <ContactWizard />;

    case "easter": {
      const lines = (payload.lines as string[]) ?? [];
      return (
        <div className="rounded-lg border border-[var(--border-accent)] bg-[var(--surface)] p-3 font-mono text-xs space-y-1">
          <div className="text-[var(--secondary)] font-semibold flex items-center gap-1.5">
            {payload.variant === "sudo-hire" && <CheckCircle2 size={13} />}
            {String(payload.title ?? "")}
          </div>
          <pre className="whitespace-pre-wrap text-[var(--ink-2)] leading-relaxed">{lines.join("\n")}</pre>
          {payload.variant === "sudo-hire" && (
            <button type="button" onClick={() => executeCommand("contact")} className="chip-cmd mt-1">
              Open contact wizard →
            </button>
          )}
        </div>
      );
    }

    case "system":
      return <div className="font-mono text-xs text-[var(--secondary)]">{String(payload.message ?? "")}</div>;

    case "error": {
      const suggestions = (payload.suggestions as string[]) ?? [];
      return (
        <div className="space-y-1.5 font-mono text-xs">
          <div className="text-rose-400">{String(payload.message ?? "Unknown command")}</div>
          {suggestions.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--ink-3)]">
              <span>Did you mean:</span>
              {suggestions.map((s) => (
                <button key={s} type="button" onClick={() => executeCommand(s)} className="chip-cmd">
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
      );
    }

    default:
      return null;
  }
}

function Row({ k, v, accent = false }: { k: string; v: string; accent?: boolean }) {
  return (
    <div className="grid grid-cols-[78px_1fr] gap-2">
      <span className="text-[var(--ink-3)]">{k}</span>
      <span className={accent ? "text-[var(--ink)] font-semibold" : "text-[var(--ink-2)]"}>{v}</span>
    </div>
  );
}
