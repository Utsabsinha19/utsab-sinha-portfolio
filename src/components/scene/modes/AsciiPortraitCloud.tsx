"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { profile } from "@/lib/data";
import type { ThemeConfig } from "@/lib/themes";

function createSoftBokeh(): THREE.CanvasTexture {
  const size = 64;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.32, "rgba(255,255,255,0.82)");
    g.addColorStop(0.7, "rgba(255,255,255,0.18)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Samples the real profile photograph (/utsab_profile.jpg) into a soft-bokeh
 * 3D luminance-depth particle sculpture with subtle breathing inertia.
 */
export default function AsciiPortraitCloud({
  theme,
  reducedMotion,
}: {
  theme: ThemeConfig;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Points>(null);
  const [geometry, setGeometry] = useState<THREE.BufferGeometry | null>(null);
  const texture = useMemo(() => createSoftBokeh(), []);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = profile.avatarUrl;
    img.onload = () => {
      if (!active) return;
      const w = 88;
      const h = 104;
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, w, h);
      const data = ctx.getImageData(0, 0, w, h).data;

      const positions: number[] = [];
      const colors: number[] = [];
      const primaryColor = new THREE.Color(theme.secondary);
      const darkColor = new THREE.Color(theme.edge);

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = (y * w + x) * 4;
          const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
          if (lum < 0.08) continue;
          const px = (x / w - 0.5) * 4.5;
          const py = -(y / h - 0.5) * 5.3;
          const pz = (lum - 0.3) * 1.75;
          positions.push(px, py, pz);
          const c = darkColor.clone().lerp(primaryColor, lum);
          colors.push(c.r, c.g, c.b);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
      setGeometry((prev) => {
        prev?.dispose();
        return geo;
      });
    };

    return () => {
      active = false;
    };
  }, [theme.secondary, theme.edge]);

  useEffect(() => {
    return () => {
      geometry?.dispose();
      texture.dispose();
    };
  }, [geometry, texture]);

  useFrame((state, delta) => {
    if (reducedMotion || !ref.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    ref.current.rotation.y = THREE.MathUtils.damp(
      ref.current.rotation.y,
      Math.sin(t * 0.36) * 0.28 + state.pointer.x * 0.22,
      3.5,
      dt
    );
    ref.current.rotation.x = THREE.MathUtils.damp(
      ref.current.rotation.x,
      Math.cos(t * 0.24) * 0.05 - state.pointer.y * 0.12,
      3.5,
      dt
    );
    ref.current.position.y = Math.sin(t * 0.7) * 0.08;
  });

  if (!geometry) return null;

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        map={texture}
        size={0.125}
        vertexColors
        sizeAttenuation
        transparent
        opacity={0.94}
        depthWrite={false}
        blending={theme.isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  );
}
