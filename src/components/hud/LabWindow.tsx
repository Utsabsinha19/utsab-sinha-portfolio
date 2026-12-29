"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { X, Cpu } from "lucide-react";
import { labExperiments, type LabExperiment } from "@/lib/data";

const ImageStylizer = dynamic(() => import("@/components/lab/ImageStylizer"), { ssr: false });
const SentimentLab = dynamic(() => import("@/components/lab/SentimentLab"), { ssr: false });
const FaceRecognitionLab = dynamic(() => import("@/components/lab/FaceRecognitionLab"), { ssr: false });
const EmbeddingLab = dynamic(() => import("@/components/lab/EmbeddingLab"), { ssr: false });
const BookingPredictor = dynamic(() => import("@/components/lab/BookingPredictor"), { ssr: false });

export default function LabWindow({
  labName,
  onClose,
}: {
  labName: LabExperiment["cliName"] | null;
  onClose: () => void;
}) {
  const exp = labName ? labExperiments.find((l) => l.cliName === labName) ?? null : null;

  useEffect(() => {
    if (!exp) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [exp, onClose]);

  if (!exp) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={exp.title}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />
      <div className="relative z-10 w-full max-w-4xl max-h-[100dvh] md:max-h-[90vh] overflow-y-auto md:rounded-2xl border border-[var(--border-accent)] bg-[var(--surface)] shadow-2xl">
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-5 py-3.5 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md">
          <div className="flex items-center gap-2.5 min-w-0">
            <Cpu size={16} className="text-[var(--secondary)] shrink-0" />
            <div className="min-w-0">
              <div className="font-mono text-[10px] text-[var(--secondary)] uppercase truncate">
                AI RESEARCH LAB // run {exp.cliName}
              </div>
              <h2 className="text-sm md:text-lg font-semibold text-[var(--ink)] truncate">{exp.title}</h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI Lab panel"
            className="p-2 rounded-lg ghost-btn cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-5 md:p-6">
          {exp.cliName === "stylize" && <ImageStylizer />}
          {exp.cliName === "sentiment" && <SentimentLab />}
          {exp.cliName === "face-scan" && <FaceRecognitionLab />}
          {exp.cliName === "embeddings" && <EmbeddingLab />}
          {exp.cliName === "booking" && <BookingPredictor />}
        </div>
      </div>
    </div>
  );
}
