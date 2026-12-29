"use client";

import { useState } from "react";
import { Check, Copy, Send, AlertCircle } from "lucide-react";
import { sendContactMessage } from "@/app/actions/contact";
import { profile } from "@/lib/data";
import { copyToClipboard } from "@/lib/utils";
import { useDeckStore } from "@/store/useDeckStore";

type Step = "name" | "email" | "message" | "confirm" | "done";

export default function ContactWizard() {
  const [step, setStep] = useState<Step>("name");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const setContactWizardActive = useDeckStore((s) => s.setContactWizardActive);

  const handleCopy = async (val: string, key: string) => {
    const ok = await copyToClipboard(val);
    if (ok) {
      setCopied(key);
      window.setTimeout(() => setCopied(null), 1600);
    }
  };

  const handleDispatch = async () => {
    setSubmitting(true);
    setFeedback(null);
    const fd = new FormData();
    fd.append("name", name);
    fd.append("email", email);
    fd.append("message", message);
    fd.append("honeypot", "");

    const res = await sendContactMessage(null, fd);
    setSubmitting(false);
    if (res.success) {
      setFeedback({ ok: true, text: res.message || `Sent to ${profile.email}.` });
      setStep("done");
      setContactWizardActive(false);
    } else {
      const errDetail = res.errors
        ? Object.values(res.errors).flat().join(" ")
        : res.message || `Transmission failed. Please email ${profile.email} directly.`;
      setFeedback({ ok: false, text: errDetail });
    }
  };

  return (
    <div className="space-y-3 font-mono text-xs">
      <div className="grid sm:grid-cols-2 gap-2">
        <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--surface)]">
          <div className="truncate">
            <span className="text-[var(--ink-3)] mr-2">EMAIL</span>
            <a href={`mailto:${profile.email}`} className="text-[var(--secondary)] hover:underline">
              {profile.email}
            </a>
          </div>
          <button
            type="button"
            onClick={() => handleCopy(profile.email, "email")}
            className="text-[var(--ink-3)] hover:text-[var(--ink)] shrink-0 cursor-pointer"
            aria-label="Copy email address"
          >
            {copied === "email" ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
          </button>
        </div>
        <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--surface)]">
          <div className="truncate">
            <span className="text-[var(--ink-3)] mr-2">PHONE</span>
            <a href={`tel:${profile.phone}`} className="text-[var(--ink)] hover:underline">
              {profile.phone}
            </a>
          </div>
          <button
            type="button"
            onClick={() => handleCopy(profile.phone, "phone")}
            className="text-[var(--ink-3)] hover:text-[var(--ink)] shrink-0 cursor-pointer"
            aria-label="Copy phone number"
          >
            {copied === "phone" ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 space-y-2.5">
        <div className="text-[11px] text-[var(--ink-3)] uppercase tracking-wider">
          Interactive Dispatch Wizard → {profile.email}
        </div>

        {step !== "done" && (
          <div className="space-y-2">
            <label className="block">
              <span className="text-[var(--secondary)]">1. name &gt;</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && name.trim().length >= 2) setStep("email");
                }}
                placeholder="Your name"
                className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-[var(--ink)]"
              />
            </label>

            <label className="block">
              <span className="text-[var(--secondary)]">2. email &gt;</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && email.includes("@")) setStep("message");
                }}
                placeholder="you@company.com"
                className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-[var(--ink)]"
              />
            </label>

            <label className="block">
              <span className="text-[var(--secondary)]">3. message &gt;</span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                placeholder="Opportunity, collaboration, or question (min 10 chars)..."
                className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-[var(--ink)] resize-none"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="text-[10px] text-[var(--ink-3)]">
                Validated server-side via Zod · Resend · Honeypot protected
              </span>
              <button
                type="button"
                disabled={submitting}
                onClick={handleDispatch}
                className="accent-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-semibold cursor-pointer disabled:opacity-50"
              >
                <Send size={12} /> {submitting ? "TRANSMITTING..." : "SEND MESSAGE"}
              </button>
            </div>
          </div>
        )}

        {feedback && (
          <div
            className={`flex items-start gap-2 rounded-md border p-2.5 text-[11px] ${
              feedback.ok
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                : "border-amber-500/40 bg-amber-500/10 text-[var(--secondary)]"
            }`}
          >
            {feedback.ok ? <Check size={14} className="shrink-0 mt-0.5" /> : <AlertCircle size={14} className="shrink-0 mt-0.5" />}
            <span>{feedback.text}</span>
          </div>
        )}
      </div>
    </div>
  );
}
