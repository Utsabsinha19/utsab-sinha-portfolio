"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { LATENT_GRAPH } from "@/lib/projectGraph";
import { executeCommand } from "@/lib/commands";
import { THEMES } from "@/lib/themes";
import { useDeckStore } from "@/store/useDeckStore";
import CameraRig from "./CameraRig";
import GraphNodes from "./GraphNodes";
import PostFX from "./PostFX";
import MatrixRain from "./modes/MatrixRain";
import AsciiPortraitCloud from "./modes/AsciiPortraitCloud";

const emptySubscribe = () => () => {};

function detectWebGL(): boolean {
  if (typeof document === "undefined") return true;
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

function CSSFallback({ label }: { label: string }) {
  return (
    <div className="fixed inset-0 z-0 deck-grid flex items-center justify-center md:justify-end md:pr-[16vw] overflow-hidden pointer-events-none">
      <div className="relative w-[380px] h-[380px] pointer-events-auto">
        <div className="absolute inset-0 rounded-full border border-[var(--border)] animate-fallback-orbit" />
        <div className="absolute inset-10 rounded-full border border-[var(--border-subtle)]" />
        <div className="absolute inset-24 rounded-full border border-[var(--border-accent)] flex items-center justify-center bg-[var(--surface)]/70">
          <div className="text-center font-mono">
            <div className="text-xs font-bold text-[var(--secondary)] tracking-widest">UTSAB.OS</div>
            <div className="text-[10px] text-[var(--ink-3)] mt-1">{label}</div>
          </div>
        </div>
        {LATENT_GRAPH.nodes
          .filter((n) => n.category === "project")
          .map((node, i, arr) => {
            const angle = (i / arr.length) * Math.PI * 2 - Math.PI / 2;
            const left = 50 + Math.cos(angle) * 44;
            const top = 50 + Math.sin(angle) * 44;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => executeCommand(node.command)}
                style={{ left: `${left}%`, top: `${top}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 px-2 py-1 rounded border border-[var(--border-accent)] bg-[var(--surface)] font-mono text-[10px] text-[var(--secondary)] cursor-pointer hover:scale-105 transition-transform"
              >
                {node.shortLabel}
              </button>
            );
          })}
      </div>
    </div>
  );
}

export default function LatentSpaceCanvas() {
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const webglCapable = useSyncExternalStore(emptySubscribe, detectWebGL, () => true);
  const reducedMotion = useSyncExternalStore(
    emptySubscribe,
    () => (typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false),
    () => false
  );
  const [contextLost, setContextLost] = useState(false);

  const themeId = useDeckStore((s) => s.theme);
  const sceneMode = useDeckStore((s) => s.sceneMode);
  const bloomEnabled = useDeckStore((s) => s.bloomEnabled);
  const crtEnabled = useDeckStore((s) => s.crtEnabled);
  const setFocusedNodeId = useDeckStore((s) => s.setFocusedNodeId);
  const theme = THEMES[themeId];

  useEffect(() => {
    const onRestore = () => setContextLost(false);
    window.addEventListener("webglcontextrestored", onRestore);
    return () => window.removeEventListener("webglcontextrestored", onRestore);
  }, []);

  if (!isClient) {
    return <div className="fixed inset-0 z-0 deck-grid" style={{ background: "var(--bg)" }} />;
  }

  if (!webglCapable || contextLost) {
    return <CSSFallback label={contextLost ? "WebGL Context Lost" : "2D Graph Fallback"} />;
  }

  return (
    <div
      className="fixed inset-0 z-0 deck-grid"
      style={{ background: "var(--bg)" }}
      onDoubleClick={() => setFocusedNodeId(null)}
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [-2.9, 3.2, 12.6], fov: 42, near: 0.1, far: 80 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: theme.isDark ? 1.12 : 1.02,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener(
            "webglcontextlost",
            (e) => {
              e.preventDefault();
              setContextLost(true);
            },
            false
          );
        }}
      >
        <color attach="background" args={[theme.bg]} />
        <fog attach="fog" args={[theme.bg, 15, 36]} />

        {/* Studio IBL reflections (zero external HDRI fetch — renders once on GPU) */}
        <Environment resolution={256} frames={1}>
          {/* Overhead softbox ring */}
          <Lightformer
            form="ring"
            intensity={theme.isDark ? 2.1 : 1.4}
            color="#FFF7EA"
            position={[0, 10, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={18}
          />
          {/* Warm key strip light */}
          <Lightformer
            form="rect"
            intensity={theme.isDark ? 2.8 : 1.8}
            color={theme.secondary}
            position={[9, 5, 8]}
            rotation={[0, -Math.PI / 3, 0]}
            scale={[10, 4, 1]}
          />
          {/* Cool/accent opposing rim strip for crisp silhouette separation */}
          <Lightformer
            form="rect"
            intensity={theme.isDark ? 1.9 : 1.2}
            color={theme.isDark ? "#E0ECFF" : "#FFFFFF"}
            position={[-10, 2, -6]}
            rotation={[0, Math.PI / 2.2, 0]}
            scale={[12, 5, 1]}
          />
          {/* Subtle floor bounce */}
          <Lightformer
            form="rect"
            intensity={0.65}
            color={theme.accent}
            position={[0, -8, 2]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[18, 18, 1]}
          />
        </Environment>

        {/* Three-point physical studio lights */}
        <ambientLight intensity={theme.isDark ? 0.25 : 0.65} />
        <directionalLight position={[10, 10, 9]} intensity={theme.isDark ? 1.4 : 1.6} color="#FFF8EC" />
        <pointLight position={[7, 6, 7]} intensity={theme.isDark ? 1.1 : 0.8} color={theme.secondary} />
        <pointLight position={[-8, -4, -5]} intensity={theme.isDark ? 0.75 : 0.5} color={theme.accent} />

        <CameraRig reducedMotion={reducedMotion} />

        {sceneMode === "matrix" ? (
          <MatrixRain reducedMotion={reducedMotion} />
        ) : sceneMode === "ascii" ? (
          <AsciiPortraitCloud theme={theme} reducedMotion={reducedMotion} />
        ) : (
          <GraphNodes theme={theme} reducedMotion={reducedMotion} />
        )}

        <PostFX theme={theme} bloomEnabled={bloomEnabled} crtEnabled={crtEnabled} />
      </Canvas>
    </div>
  );
}
