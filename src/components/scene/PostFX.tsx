"use client";

import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import type { ThemeConfig } from "@/lib/themes";

export default function PostFX({
  theme,
  bloomEnabled,
  crtEnabled,
}: {
  theme: ThemeConfig;
  bloomEnabled: boolean;
  crtEnabled: boolean;
}) {
  if (!theme.isDark && !crtEnabled) return null;
  if (!bloomEnabled && !crtEnabled) return null;

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        mipmapBlur
        luminanceThreshold={0.78}
        intensity={bloomEnabled ? theme.bloomIntensity : 0}
      />
      <Vignette eskil={false} offset={0.28} darkness={crtEnabled ? 0.58 : 0.36} />
    </EffectComposer>
  );
}
