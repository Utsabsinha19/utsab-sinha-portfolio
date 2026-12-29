"use client";

import { useMemo, useState } from "react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import { AlertTriangle } from "lucide-react";
import { labExperiments } from "@/lib/data";
import LabMetaGrid from "./LabMetaGrid";

const EXP = labExperiments.find((l) => l.cliName === "booking")!;

function illustrativeProb(leadTime: number, priceSens: number, duration: number, extraBaggage: boolean) {
  let score = 0.45;
  score += (120 - leadTime) * 0.0025;
  score -= (priceSens - 1) * 0.04;
  if (extraBaggage) score += 0.18;
  score += Math.min(0.12, duration * 0.015);
  return Math.round(Math.min(0.96, Math.max(0.08, score)) * 100);
}

export default function BookingPredictor() {
  const [leadTime, setLeadTime] = useState(45);
  const [priceSens, setPriceSens] = useState(3);
  const [duration, setDuration] = useState(6);
  const [extraBaggage, setExtraBaggage] = useState(true);

  const probability = illustrativeProb(leadTime, priceSens, duration, extraBaggage);

  const sensitivityData = useMemo(() => {
    return [1, 15, 30, 45, 60, 75, 90, 105, 120].map((d) => ({
      lead: `${d}d`,
      score: illustrativeProb(d, priceSens, duration, extraBaggage),
    }));
  }, [priceSens, duration, extraBaggage]);

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 font-mono text-[11px] text-[var(--secondary)]">
        <AlertTriangle size={15} className="shrink-0 mt-0.5" />
        <span>
          ILLUSTRATIVE SIMULATOR: Hand-weighted scoring demo for intuition only — NOT exported scikit-learn Random Forest / Gradient Boosting coefficients. Verified project benchmark: 0.88 CV ROC-AUC (+12% vs baseline) on 50,000 records.
        </span>
      </div>

      <div className="grid sm:grid-cols-2 gap-3 font-mono text-xs">
        <label className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-3 block">
          <div className="flex justify-between mb-1">
            <span className="text-[var(--ink-3)]">LEAD TIME</span>
            <span className="text-[var(--secondary)]">{leadTime} days</span>
          </div>
          <input
            type="range"
            min={1}
            max={120}
            value={leadTime}
            onChange={(e) => setLeadTime(Number(e.target.value))}
            className="w-full accent-[var(--primary)]"
          />
        </label>

        <label className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-3 block">
          <div className="flex justify-between mb-1">
            <span className="text-[var(--ink-3)]">PRICE SENSITIVITY</span>
            <span className="text-[var(--secondary)]">{priceSens} / 10</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            value={priceSens}
            onChange={(e) => setPriceSens(Number(e.target.value))}
            className="w-full accent-[var(--primary)]"
          />
        </label>

        <label className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-3 block">
          <div className="flex justify-between mb-1">
            <span className="text-[var(--ink-3)]">FLIGHT DURATION</span>
            <span className="text-[var(--secondary)]">{duration} hrs</span>
          </div>
          <input
            type="range"
            min={1}
            max={16}
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="w-full accent-[var(--primary)]"
          />
        </label>

        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-3 flex items-center justify-between">
          <span className="text-[var(--ink-3)]">EXTRA BAGGAGE</span>
          <button
            type="button"
            onClick={() => setExtraBaggage((v) => !v)}
            className={`px-3 py-1 rounded font-mono text-[11px] cursor-pointer ${
              extraBaggage ? "accent-btn font-semibold" : "ghost-btn"
            }`}
          >
            {extraBaggage ? "YES (+18)" : "NO (0)"}
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-[200px_1fr] gap-4">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 flex flex-col justify-between font-mono">
          <div className="text-[10px] text-[var(--ink-3)]">SIMULATED INTENT</div>
          <div className="text-4xl font-bold text-[var(--secondary)] my-2">{probability}%</div>
          <div className="text-[10px] text-[var(--ink-3)]">
            Verified CV ROC-AUC: <strong className="text-[var(--ink)]">0.88</strong> (+12% vs baseline)
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 h-[180px]">
          <div className="font-mono text-[10px] text-[var(--ink-3)] mb-1">
            Sensitivity vs. Lead Time (other features fixed)
          </div>
          <ResponsiveContainer width="100%" height="88%">
            <LineChart data={sensitivityData}>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
              <XAxis dataKey="lead" tick={{ fill: "#8E8A80", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: "#8E8A80", fontSize: 10 }} axisLine={false} tickLine={false} width={28} />
              <Tooltip
                contentStyle={{ background: "#111318", border: "1px solid rgba(245,158,11,0.3)", fontSize: 11 }}
              />
              <Line type="monotone" dataKey="score" stroke="#F59E0B" strokeWidth={2} dot={{ r: 3, fill: "#FBBF24" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <LabMetaGrid exp={EXP} />
    </div>
  );
}
