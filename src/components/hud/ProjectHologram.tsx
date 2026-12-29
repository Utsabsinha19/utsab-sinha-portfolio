"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, ArrowUpRight, Code2, AlertTriangle, ExternalLink, Compass } from "lucide-react";
import { projects } from "@/lib/data";

export default function ProjectHologram({
  projectId,
  onClose,
}: {
  projectId: string | null;
  onClose: () => void;
}) {
  const project = projectId ? projects.find((p) => p.id === projectId) ?? null : null;

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  const dossierSections = [
    { title: "01 · Overview", body: project.overview },
    { title: "02 · Problem Statement", body: project.problem },
    { title: "03 · Engineering Objective", body: project.objective },
    { title: "04 · Dataset & Data Sources", body: project.dataset },
    { title: "05 · Data Preprocessing", body: project.preprocessing },
    { title: "06 · Algorithms & Model Selection", body: project.algorithms },
    { title: "07 · Implementation", body: project.implementation },
    { title: "08 · Evaluation Methodology", body: project.evaluation },
    { title: "09 · Results & Metrics", body: project.results },
    { title: "10 · Deployment", body: project.deployment },
    { title: "11 · Limitations", body: project.limitations },
    { title: "12 · Future Improvements", body: project.improvements },
  ];

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} technical dossier`}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />
      <article className="relative z-10 w-full max-w-4xl max-h-[100dvh] md:max-h-[90vh] overflow-y-auto md:rounded-2xl border border-[var(--border-accent)] bg-[var(--surface)] shadow-2xl">
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 py-4 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md">
          <div>
            <div className="eyebrow text-[var(--secondary)]">
              {project.number} · {project.category} · {project.year}
            </div>
            <h2 className="text-lg md:text-2xl font-semibold text-[var(--ink)]">{project.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close technical dossier"
            className="p-2 rounded-lg ghost-btn cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 md:p-8 space-y-7">
          <p className="text-base text-[var(--ink-2)] leading-relaxed">{project.subtitle}</p>

          {project.screenshot && (
            <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--bg)]">
              <Image
                src={project.screenshot}
                alt={`${project.title} dashboard screenshot`}
                fill
                sizes="(max-width: 768px) 100vw, 880px"
                className="object-cover object-top"
              />
            </div>
          )}

          {/* Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
            {project.metrics.map((m) => (
              <div key={m.label} className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
                <div className="text-lg font-bold text-[var(--secondary)]">{m.value}</div>
                <div className="text-[10px] text-[var(--ink-3)] uppercase mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Architecture Pipeline */}
          <div>
            <h3 className="eyebrow text-[var(--secondary)] mb-3">Architecture Pipeline</h3>
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 font-mono text-[11px]">
              {project.architecture.map((step, i) => (
                <div key={step.label} className="flex items-center gap-2">
                  <span
                    className={`px-3 py-1.5 rounded-md border ${
                      step.accent
                        ? "border-[var(--border-accent)] bg-[var(--chip-bg)] text-[var(--secondary)] font-semibold"
                        : "border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--ink-2)]"
                    }`}
                  >
                    {step.label}
                  </span>
                  {i < project.architecture.length - 1 && (
                    <span className="text-[var(--ink-3)]">→</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 12-part Technical Dossier Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            {dossierSections.map((sec) => (
              <div key={sec.title} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)]/60 p-4">
                <h3 className="font-mono text-[11px] font-semibold text-[var(--secondary)] mb-1.5">
                  {sec.title}
                </h3>
                <p className="text-xs md:text-[13px] text-[var(--ink-2)] leading-relaxed">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>

          {/* Why I Engineered It This Way — Architecture Decisions & Trade-offs */}
          {project.engineeringDecisions && project.engineeringDecisions.length > 0 && (
            <section aria-label="Why I engineered it this way" className="space-y-4 pt-2 border-t border-[var(--border)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="inline-flex items-center gap-2 font-mono text-xs md:text-sm font-semibold text-[var(--secondary)] uppercase tracking-wider">
                    <Compass size={15} /> Why I Engineered It This Way
                  </h3>
                  <p className="text-xs text-[var(--ink-3)] mt-1">
                    Key architectural choices, alternatives considered, and honest trade-offs discovered.
                  </p>
                </div>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--chip-bg)] text-[var(--secondary)]">
                  {project.engineeringDecisions.length} DECISIONS
                </span>
              </div>

              <div className="space-y-3">
                {project.engineeringDecisions.map((item, idx) => (
                  <div
                    key={item.question}
                    className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/75 p-4 md:p-5 space-y-3"
                  >
                    <h4 className="text-sm font-semibold text-[var(--ink)] flex items-start gap-2">
                      <span className="font-mono text-xs text-[var(--secondary)] mt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{item.question}</span>
                    </h4>

                    <div className="grid md:grid-cols-3 gap-3 text-xs leading-relaxed">
                      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-3">
                        <div className="font-mono text-[10px] font-semibold text-[var(--secondary)] mb-1 uppercase">
                          Rationale
                        </div>
                        <p className="text-[var(--ink-2)]">{item.decision}</p>
                      </div>
                      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-3">
                        <div className="font-mono text-[10px] font-semibold text-[var(--ink-3)] mb-1 uppercase">
                          Alternatives Considered
                        </div>
                        <p className="text-[var(--ink-2)]">{item.alternatives}</p>
                      </div>
                      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-3">
                        <div className="font-mono text-[10px] font-semibold text-[var(--accent)] mb-1 uppercase">
                          Trade-off / Limitation
                        </div>
                        <p className="text-[var(--ink-2)]">{item.limitation}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Tech Stack */}
          <div>
            <h3 className="eyebrow mb-2.5">Technologies</h3>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--ink-2)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.verificationNote && (
            <div className="flex items-start gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 font-mono text-[11px] text-[var(--secondary)]">
              <AlertTriangle size={14} className="shrink-0 mt-0.5" />
              <span>Verification Note: {project.verificationNote}</span>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[var(--border)]">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="accent-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-mono text-xs font-semibold"
            >
              <Code2 size={14} /> GitHub Profile <ArrowUpRight size={13} />
            </a>
            {project.demo && project.demo !== "#" ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="ghost-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-mono text-xs"
              >
                Live Demo <ExternalLink size={13} />
              </a>
            ) : (
              <span className="font-mono text-[11px] text-[var(--ink-3)]">
                No public live demo URL published yet.
              </span>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
