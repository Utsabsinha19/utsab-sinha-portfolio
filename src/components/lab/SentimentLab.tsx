"use client";

import { useMemo, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from "recharts";
import { labExperiments } from "@/lib/data";
import { analyzeLexicalSentiment } from "@/lib/sentiment";
import LabMetaGrid from "./LabMetaGrid";

const EXP = labExperiments.find((l) => l.cliName === "sentiment")!;
const SAMPLES = [
  "The product launch exceeded all expectations with a clean, fast interface!",
  "Delivery was delayed and support is not helpful at all — very disappointing.",
  "The flight arrived on time with standard seating and neutral service.",
];

export default function SentimentLab() {
  const [text, setText] = useState(SAMPLES[0]);
  const res = useMemo(() => analyzeLexicalSentiment(text), [text]);

  const chartData = [
    { name: "Positive", value: res.positiveShare, fill: "#10B981" },
    { name: "Neutral", value: res.neutralShare, fill: "#8E8A80" },
    { name: "Negative", value: res.negativeShare, fill: "#F43F5E" },
  ];

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="eyebrow block" htmlFor="sentiment-lab-input">
          Input Text or Consumer Review
        </label>
        <textarea
          id="sentiment-lab-input"
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 font-mono text-xs text-[var(--ink)] resize-none"
        />
        <div className="flex flex-wrap gap-1.5">
          {SAMPLES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setText(s)}
              className="chip-cmd text-[10px]"
            >
              Sample: {s.slice(0, 26)}...
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between">
            <span className="text-[var(--ink-3)]">COMPOUND SCORE</span>
            <span
              className={`text-lg font-bold ${
                res.label === "POSITIVE"
                  ? "text-emerald-400"
                  : res.label === "NEGATIVE"
                  ? "text-rose-400"
                  : "text-[var(--secondary)]"
              }`}
            >
              {res.compound > 0 ? "+" : ""}{res.compound.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-[var(--ink-3)]">CLASS</span>
            <span className="text-[var(--ink)] font-semibold">{res.label}</span>
          </div>
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-[var(--ink-3)]">RISK TIER</span>
            <span className="text-[var(--secondary)]">{res.riskTier}</span>
          </div>
          <div className="text-[10px] text-[var(--ink-3)] pt-1 border-t border-[var(--border-subtle)]">
            {res.methodNote}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 h-[168px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ top: 4, right: 16, left: 10, bottom: 4 }}>
              <XAxis type="number" domain={[0, 100]} hide />
              <YAxis type="category" dataKey="name" width={62} tick={{ fill: "#8E8A80", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                cursor={{ fill: "rgba(255,255,255,0.04)" }}
                contentStyle={{ background: "#111318", border: "1px solid rgba(245,158,11,0.3)", fontSize: 11 }}
              />
              <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5 space-y-2">
        <div className="eyebrow">Token Contribution Breakdown</div>
        <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
          {res.tokens.map((t, idx) => (
            <span
              key={`${t.word}-${idx}`}
              className={`px-2 py-0.5 rounded border ${
                t.label === "POS"
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                  : t.label === "NEG" || t.label === "NEGATED"
                  ? "border-rose-500/40 bg-rose-500/10 text-rose-400"
                  : t.label === "INTENS"
                  ? "border-[var(--border-accent)] bg-[var(--chip-bg)] text-[var(--secondary)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg)] text-[var(--ink-3)]"
              }`}
            >
              {t.word}
              {t.weight !== 0 ? ` (${t.weight > 0 ? "+" : ""}${t.weight})` : ""}
              {t.label === "NEGATED" ? " [neg]" : ""}
              {t.label === "INTENS" ? " [int]" : ""}
            </span>
          ))}
        </div>
      </div>

      <LabMetaGrid exp={EXP} />
    </div>
  );
}
