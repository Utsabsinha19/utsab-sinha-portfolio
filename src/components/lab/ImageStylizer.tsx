"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, Upload, Wand2, Paintbrush, Activity } from "lucide-react";
import { labExperiments, profile } from "@/lib/data";
import LabMetaGrid from "./LabMetaGrid";

type Mode = "pencil" | "gradient" | "cel";

const EXP = labExperiments.find((l) => l.cliName === "stylize")!;

export default function ImageStylizer() {
  const [sourceUrl, setSourceUrl] = useState<string>(profile.avatarUrl);
  const [mode, setMode] = useState<Mode>("pencil");
  const [intensity, setIntensity] = useState(100);
  const [threshold, setThreshold] = useState(32);
  const [splitPos, setSplitPos] = useState(55);
  const [stats, setStats] = useState({ ms: 0, w: 0, h: 0 });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const process = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const t0 = performance.now();
      const maxDim = 480;
      let w = img.width;
      let h = img.height;
      if (w > h && w > maxDim) {
        h = Math.round((h * maxDim) / w);
        w = maxDim;
      } else if (h > maxDim) {
        w = Math.round((w * maxDim) / h);
        h = maxDim;
      }
      canvas.width = w;
      canvas.height = h;
      ctx.drawImage(img, 0, 0, w, h);

      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;
      const factor = intensity / 100;

      if (mode === "cel") {
        const q = Math.max(8, Math.round(threshold));
        for (let i = 0; i < data.length; i += 4) {
          let r = Math.min(255, data[i] * (1 + 0.14 * factor) + 12 * factor);
          let g = Math.min(255, data[i + 1] * (1 + 0.1 * factor) + 8 * factor);
          let b = Math.min(255, data[i + 2] * (1 - 0.08 * factor));
          r = Math.round(r / q) * q;
          g = Math.round(g / q) * q;
          b = Math.round(b / q) * q;
          data[i] = r;
          data[i + 1] = g;
          data[i + 2] = b;
        }
        ctx.putImageData(imageData, 0, 0);
      } else {
        const gray = new Float32Array(w * h);
        for (let i = 0; i < data.length; i += 4) {
          gray[i / 4] = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        }
        const out = new Uint8ClampedArray(data.length);
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            const idx = y * w + x;
            const gx =
              -gray[idx - w - 1] + gray[idx - w + 1] -
              2 * gray[idx - 1] + 2 * gray[idx + 1] -
              gray[idx + w - 1] + gray[idx + w + 1];
            const gy =
              -gray[idx - w - 1] - 2 * gray[idx - w] - gray[idx - w + 1] +
              gray[idx + w - 1] + 2 * gray[idx + w] + gray[idx + w + 1];
            const rawMag = Math.sqrt(gx * gx + gy * gy) * factor;
            const mag = rawMag < threshold ? 0 : Math.min(255, rawMag);
            const px = idx * 4;
            if (mode === "gradient") {
              // Amber/orange gradient heatmap visualization
              out[px] = Math.min(255, Math.round(mag * 1.15));
              out[px + 1] = Math.min(255, Math.round(mag * 0.65));
              out[px + 2] = Math.min(255, Math.round(mag * 0.12));
            } else {
              const v = Math.max(0, 255 - mag);
              out[px] = v;
              out[px + 1] = v;
              out[px + 2] = v;
            }
            out[px + 3] = 255;
          }
        }
        ctx.putImageData(new ImageData(out, w, h), 0, 0);
      }

      setStats({ ms: Number((performance.now() - t0).toFixed(1)), w, h });
    };
    img.src = sourceUrl;
  }, [sourceUrl, mode, intensity, threshold]);

  useEffect(() => {
    process();
  }, [process]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === "string") setSourceUrl(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = `utsab_lab_${mode}.png`;
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "pencil" as Mode, label: "Sobel Sketch", icon: <Paintbrush size={12} /> },
            { id: "gradient" as Mode, label: "Gradient Map", icon: <Activity size={12} /> },
            { id: "cel" as Mode, label: "Cel Tone", icon: <Wand2 size={12} /> },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setMode(btn.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-[11px] cursor-pointer ${
                mode === btn.id ? "accent-btn font-semibold" : "ghost-btn"
              }`}
            >
              {btn.icon} {btn.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label className="ghost-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-[11px] cursor-pointer">
            <Upload size={12} /> Local Image
            <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
          </label>
          <button
            type="button"
            onClick={handleDownload}
            className="accent-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-[11px] font-semibold cursor-pointer"
          >
            <Download size={12} /> Export PNG
          </button>
        </div>
      </div>

      {/* Before / After Interactive Comparison */}
      <div className="relative rounded-xl border border-[var(--border)] bg-[var(--bg)] overflow-hidden flex items-center justify-center min-h-[280px] max-h-[380px]">
        <div className="relative max-w-full max-h-[360px] flex items-center justify-center">
          <canvas ref={canvasRef} className="block max-h-[360px] max-w-full object-contain" />
          {/* Original cropped to split position */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={sourceUrl}
            alt="Original input preview"
            className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none"
            style={{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }}
          />
          <div
            className="absolute top-0 bottom-0 w-px bg-[var(--secondary)] pointer-events-none"
            style={{ left: `${splitPos}%` }}
          />
        </div>
        <div className="absolute top-2.5 left-2.5 font-mono text-[10px] px-2 py-0.5 rounded bg-black/70 text-white">
          BEFORE
        </div>
        <div className="absolute top-2.5 right-2.5 font-mono text-[10px] px-2 py-0.5 rounded bg-black/70 text-[var(--secondary)]">
          AFTER ({mode.toUpperCase()})
        </div>
      </div>

      {/* Controls */}
      <div className="grid sm:grid-cols-3 gap-3 font-mono text-[11px]">
        <label className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-2.5 block">
          <div className="flex justify-between mb-1">
            <span className="text-[var(--ink-3)]">INTENSITY</span>
            <span className="text-[var(--secondary)]">{intensity}%</span>
          </div>
          <input
            type="range"
            min={30}
            max={180}
            value={intensity}
            onChange={(e) => setIntensity(Number(e.target.value))}
            className="w-full accent-[var(--primary)]"
          />
        </label>

        <label className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-2.5 block">
          <div className="flex justify-between mb-1">
            <span className="text-[var(--ink-3)]">{mode === "cel" ? "QUANT STEP" : "EDGE THRESH"}</span>
            <span className="text-[var(--secondary)]">{threshold}</span>
          </div>
          <input
            type="range"
            min={mode === "cel" ? 12 : 0}
            max={mode === "cel" ? 64 : 180}
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="w-full accent-[var(--primary)]"
          />
        </label>

        <label className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-2.5 block">
          <div className="flex justify-between mb-1">
            <span className="text-[var(--ink-3)]">SPLIT COMPARE</span>
            <span className="text-[var(--secondary)]">{splitPos}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={splitPos}
            onChange={(e) => setSplitPos(Number(e.target.value))}
            className="w-full accent-[var(--primary)]"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-4 font-mono text-[11px] text-[var(--ink-3)]">
        <span>Kernel: <strong className="text-[var(--ink)]">{mode === "cel" ? "RGB Quantization" : "3×3 Sobel Gx/Gy"}</strong></span>
        <span>Measured time: <strong className="text-emerald-400">{stats.ms} ms</strong></span>
        <span>Resolution: <strong className="text-[var(--ink)]">{stats.w}×{stats.h}px</strong></span>
        <span>Privacy: <strong className="text-[var(--ink)]">100% in-browser memory</strong></span>
      </div>

      <LabMetaGrid exp={EXP} />
    </div>
  );
}
