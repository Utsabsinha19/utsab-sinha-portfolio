"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  GraduationCap,
  Award,
  Briefcase,
  Cpu,
  Send,
  Terminal,
  AlertTriangle,
  MapPin,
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
  type LabExperiment,
} from "@/lib/data";
import { sendContactMessage } from "@/app/actions/contact";
import { copyToClipboard } from "@/lib/utils";
import { useDeckStore } from "@/store/useDeckStore";

const ImageStylizer = dynamic(() => import("@/components/lab/ImageStylizer"), { ssr: false });
const SentimentLab = dynamic(() => import("@/components/lab/SentimentLab"), { ssr: false });
const FaceRecognitionLab = dynamic(() => import("@/components/lab/FaceRecognitionLab"), { ssr: false });
const EmbeddingLab = dynamic(() => import("@/components/lab/EmbeddingLab"), { ssr: false });
const BookingPredictor = dynamic(() => import("@/components/lab/BookingPredictor"), { ssr: false });

const PROJECT_FILTERS = [
  { id: "ALL", label: "All Systems" },
  { id: "cv", label: "Computer Vision" },
  { id: "nlp", label: "NLP & Mining" },
  { id: "ml", label: "Predictive ML" },
  { id: "data", label: "Data & APIs" },
];

export default function ClassicPortfolio() {
  const setActiveProjectId = useDeckStore((s) => s.setActiveProjectId);
  const setViewMode = useDeckStore((s) => s.setViewMode);

  const [projFilter, setProjFilter] = useState("ALL");
  const [activeSkillId, setActiveSkillId] = useState(aiStack[0].id);
  const [activeLab, setActiveLab] = useState<LabExperiment["cliName"]>("embeddings");
  const [copied, setCopied] = useState<string | null>(null);

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const filteredProjects =
    projFilter === "ALL" ? projects : projects.filter((p) => p.domains.includes(projFilter));
  const selectedSkill = aiStack.find((s) => s.id === activeSkillId) ?? aiStack[0];

  const handleCopy = async (val: string, key: string) => {
    const ok = await copyToClipboard(val);
    if (ok) {
      setCopied(key);
      window.setTimeout(() => setCopied(null), 1600);
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormStatus(null);
    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("email", form.email);
    fd.append("message", form.message);
    fd.append("honeypot", "");

    const res = await sendContactMessage(null, fd);
    setSubmitting(false);
    if (res.success) {
      setForm({ name: "", email: "", message: "" });
      setFormStatus({ ok: true, text: res.message || `Sent to ${profile.email}.` });
    } else {
      const msg = res.errors
        ? Object.values(res.errors).flat().join(" ")
        : res.message || `Failed to send. Please email ${profile.email}.`;
      setFormStatus({ ok: false, text: msg });
    }
  };

  return (
    <div className="min-h-screen pt-[72px] pb-16 deck-grid" style={{ background: "var(--bg)" }}>
      <main className="mx-auto max-w-[1240px] px-4 md:px-8 space-y-20 md:space-y-28">
        {/* HERO BENTO */}
        <section id="gui-hero" className="grid lg:grid-cols-12 gap-5 pt-4 md:pt-8">
          <div className="lg:col-span-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--secondary)]">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>{profile.currentRole} @ {profile.currentOrg}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--ink)]">
                {profile.name}
                <span className="block text-xl sm:text-2xl font-normal text-[var(--ink-2)] mt-2">
                  {profile.positioning}
                </span>
              </h1>
              <p className="text-sm sm:text-base text-[var(--ink-2)] max-w-2xl leading-relaxed">
                {profile.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setViewMode("cli")}
                className="accent-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-semibold cursor-pointer"
              >
                <Terminal size={14} /> Enter Full 3D CLI
              </button>
              <a
                href={profile.resumeUrl}
                download="Utsab_Sinha_Resume.pdf"
                className="ghost-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs"
              >
                <Download size={14} /> Download Resume
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="ghost-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-mono text-xs"
              >
                GitHub <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 flex flex-col gap-4">
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[var(--border-accent)]">
              <Image
                src={profile.avatarUrl}
                alt="Utsab Sinha portrait"
                fill
                sizes="(max-width: 1024px) 100vw, 380px"
                className="object-cover object-top"
                priority
              />
            </div>
            <div className="space-y-2 font-mono text-xs">
              <div className="flex justify-between border-b border-[var(--border-subtle)] pb-2">
                <span className="text-[var(--ink-3)]">CGPA</span>
                <span className="text-[var(--secondary)] font-semibold">{profile.cgpa}</span>
              </div>
              <div className="flex justify-between border-b border-[var(--border-subtle)] pb-2">
                <span className="text-[var(--ink-3)]">SGPA</span>
                <span className="text-[var(--ink)]">{profile.sgpa}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-[var(--ink-3)] pt-0.5">
                <MapPin size={12} className="text-[var(--secondary)]" />
                <span>{profile.location}</span>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="gui-projects" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="eyebrow text-[var(--secondary)] mb-1">01 · Selected Engineering Systems</div>
              <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-[var(--ink)]">
                Technical Case Studies
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PROJECT_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setProjFilter(f.id)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-[11px] cursor-pointer ${
                    projFilter === f.id ? "accent-btn font-semibold" : "ghost-btn"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {filteredProjects.map((p, idx) => (
              <article
                key={p.id}
                className={`rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6 flex flex-col justify-between gap-5 ${
                  idx === 0 && projFilter === "ALL" ? "md:col-span-2" : ""
                }`}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                    <span className="text-[var(--secondary)]">{p.number} · {p.category}</span>
                    <span className="text-[var(--ink-3)]">{p.year}</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold text-[var(--ink)]">{p.title}</h3>
                  <p className="text-sm text-[var(--ink-2)] leading-relaxed">{p.subtitle}</p>

                  {p.screenshot && (
                    <div className="relative aspect-[16/8] w-full rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg)]">
                      <Image
                        src={p.screenshot}
                        alt={`${p.title} interface`}
                        fill
                        sizes="(max-width: 768px) 100vw, 1080px"
                        className="object-cover object-top"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono">
                    {p.metrics.map((m) => (
                      <div key={m.label} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg)] p-2.5">
                        <div className="text-sm font-bold text-[var(--secondary)]">{m.value}</div>
                        <div className="text-[10px] text-[var(--ink-3)]">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border-subtle)]">
                  <div className="flex flex-wrap gap-1.5">
                    {p.technologies.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[10px] px-2 py-0.5 rounded border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-2)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveProjectId(p.id)}
                      className="accent-btn px-3 py-1.5 rounded-lg font-mono text-[11px] font-semibold cursor-pointer"
                    >
                      Open Dossier
                    </button>
                    {p.demo && p.demo !== "#" && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ghost-btn px-3 py-1.5 rounded-lg font-mono text-[11px] inline-flex items-center gap-1"
                      >
                        Demo <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* AI/ML TECHNICAL EXPERTISE */}
        <section id="gui-skills" className="space-y-6">
          <div>
            <div className="eyebrow text-[var(--secondary)] mb-1">02 · Capabilities</div>
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-[var(--ink)]">
              AI / ML & Full-Stack Matrix
            </h2>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 md:p-7 space-y-5">
            <div className="flex flex-wrap gap-2">
              {aiStack.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveSkillId(cat.id)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-[11px] cursor-pointer ${
                    activeSkillId === cat.id ? "accent-btn font-semibold" : "ghost-btn"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="grid md:grid-cols-[1fr_2fr] gap-5 pt-2">
              <div className="space-y-2">
                <div className="font-mono text-xs text-[var(--secondary)]">{selectedSkill.short}</div>
                <p className="text-sm text-[var(--ink-2)] leading-relaxed">{selectedSkill.description}</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {selectedSkill.technologies.map((tech) => (
                  <div
                    key={tech}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)] px-3 py-2.5 font-mono text-xs text-[var(--ink)]"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE RESEARCH LAB */}
        <section id="gui-lab" className="space-y-6">
          <div>
            <div className="eyebrow text-[var(--secondary)] mb-1">03 · Interactive Research Lab</div>
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-[var(--ink)]">
              Algorithms, Retrieval & Simulators
            </h2>
            <p className="text-sm text-[var(--ink-2)] mt-1 max-w-2xl">
              Every module explicitly distinguishes live browser computation from illustrative simulations.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {labExperiments.map((lab) => (
              <button
                key={lab.id}
                type="button"
                onClick={() => setActiveLab(lab.cliName)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg font-mono text-[11px] cursor-pointer ${
                  activeLab === lab.cliName ? "accent-btn font-semibold" : "ghost-btn"
                }`}
              >
                <Cpu size={12} /> {lab.shortTitle}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 md:p-6">
            {activeLab === "stylize" && <ImageStylizer />}
            {activeLab === "sentiment" && <SentimentLab />}
            {activeLab === "face-scan" && <FaceRecognitionLab />}
            {activeLab === "embeddings" && <EmbeddingLab />}
            {activeLab === "booking" && <BookingPredictor />}
          </div>
        </section>

        {/* WORKFLOW */}
        <section id="gui-process" className="space-y-6">
          <div>
            <div className="eyebrow text-[var(--secondary)] mb-1">04 · Engineering Workflow</div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--ink)]">
              End-to-End ML Loop
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {processSteps.map((step) => (
              <div key={step.id} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5">
                <div className="font-mono text-[11px] text-[var(--secondary)] font-semibold">{step.id}</div>
                <div className="font-mono text-xs text-[var(--ink)] font-semibold mt-1">{step.title}</div>
                <p className="text-[11px] text-[var(--ink-3)] mt-1 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="gui-experience" className="space-y-6">
          <div>
            <div className="eyebrow text-[var(--secondary)] mb-1">05 · Experience & Leadership</div>
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-[var(--ink)]">
              Chronological Record
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {experience.map((item) => (
              <div key={item.id} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                  <span className="inline-flex items-center gap-1.5 text-[var(--secondary)]">
                    <Briefcase size={12} /> {item.period}
                  </span>
                  <span className="text-[var(--ink-3)]">{item.verifiedSource}</span>
                </div>
                <h3 className="text-lg font-semibold text-[var(--ink)]">{item.title}</h3>
                <div className="text-xs font-mono text-[var(--ink-3)]">{item.org}</div>
                <p className="text-sm text-[var(--ink-2)] leading-relaxed">{item.description}</p>
                {item.verificationNote && (
                  <div className="flex items-start gap-1.5 text-[10px] font-mono text-[var(--ink-3)] pt-1">
                    <AlertTriangle size={12} className="text-[var(--secondary)] shrink-0 mt-0.5" />
                    <span>{item.verificationNote}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION & CERTIFICATIONS */}
        <section id="gui-academics" className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div className="eyebrow text-[var(--secondary)]">06 · Education</div>
            <h2 className="text-2xl font-semibold text-[var(--ink)] flex items-center gap-2">
              <GraduationCap size={20} className="text-[var(--secondary)]" /> Academics
            </h2>
            <div className="space-y-3">
              {education.map((e) => (
                <div key={e.degree} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                  <div className="flex flex-wrap justify-between gap-2 font-mono text-[11px]">
                    <span className="text-[var(--ink-3)]">{e.period}</span>
                    <span className="text-[var(--secondary)] font-semibold">{e.score}</span>
                  </div>
                  <div className="text-sm font-semibold text-[var(--ink)] mt-1">{e.degree}</div>
                  <div className="text-xs text-[var(--ink-2)] mt-0.5">{e.institution} · {e.location}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="eyebrow text-[var(--secondary)]">07 · Verified Coursework</div>
            <h2 className="text-2xl font-semibold text-[var(--ink)] flex items-center gap-2">
              <Award size={20} className="text-[var(--secondary)]" /> Certifications ({certifications.length})
            </h2>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {certifications.map((c) => (
                <div key={`${c.issuer}-${c.name}`} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3">
                  <div className="text-xs font-medium text-[var(--ink)] leading-snug">{c.name}</div>
                  <div className="font-mono text-[10px] text-[var(--ink-3)] mt-1">
                    {c.issuer} · {c.year}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="gui-contact" className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="eyebrow text-[var(--secondary)]">08 · Direct Contact</div>
            <h2 className="text-2xl md:text-4xl font-semibold text-[var(--ink)]">Let&apos;s Connect</h2>
            <p className="text-sm text-[var(--ink-2)] leading-relaxed">
              Open to AI/ML engineering roles, internships, and collaborative technical builds.
            </p>
            <div className="space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                <a href={`mailto:${profile.email}`} className="text-[var(--secondary)] hover:underline truncate">
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.email, "email")}
                  className="text-[var(--ink-3)] hover:text-[var(--ink)] cursor-pointer"
                  aria-label="Copy email"
                >
                  {copied === "email" ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                </button>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                <a href={`tel:${profile.phone}`} className="text-[var(--ink)] hover:underline">
                  {profile.phone}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.phone, "phone")}
                  className="text-[var(--ink-3)] hover:text-[var(--ink)] cursor-pointer"
                  aria-label="Copy phone"
                >
                  {copied === "phone" ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                </button>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleContactSubmit}
            className="lg:col-span-7 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 md:p-7 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-3">
              <label className="block font-mono text-[11px]">
                <span className="text-[var(--ink-3)] uppercase">Name</span>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--ink)]"
                  placeholder="Your name"
                />
              </label>
              <label className="block font-mono text-[11px]">
                <span className="text-[var(--ink-3)] uppercase">Email</span>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--ink)]"
                  placeholder="you@domain.com"
                />
              </label>
            </div>
            <label className="block font-mono text-[11px]">
              <span className="text-[var(--ink-3)] uppercase">Message</span>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--ink)] resize-none"
                placeholder="Tell me about the role, project, or collaboration..."
              />
            </label>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[10px] text-[var(--ink-3)]">
                Recipient: {profile.email}
              </span>
              <button
                type="submit"
                disabled={submitting}
                className="accent-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-mono text-xs font-semibold cursor-pointer disabled:opacity-50"
              >
                <Send size={13} /> {submitting ? "Sending..." : "Send Message"}
              </button>
            </div>
            {formStatus && (
              <div
                className={`rounded-lg border p-3 font-mono text-xs ${
                  formStatus.ok
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                    : "border-amber-500/40 bg-amber-500/10 text-[var(--secondary)]"
                }`}
              >
                {formStatus.text}
              </div>
            )}
          </form>
        </section>

        <footer className="border-t border-[var(--border)] pt-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-[var(--ink-3)]">
          <span>© 2026 {profile.name} · UTSAB.OS</span>
          <div className="flex gap-4">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)]">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)]">LinkedIn</a>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)]">Resume</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
