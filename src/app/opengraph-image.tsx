import { ImageResponse } from "next/og";

export const alt = "UTSAB.OS — Utsab Sinha | AI/ML Engineer & Latent Space Command Deck";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "#07080A",
          color: "#FAF6EE",
          fontFamily: "monospace",
          border: "1px solid rgba(245, 158, 11, 0.35)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px", fontSize: 22, color: "#FBBF24" }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                background: "#F59E0B",
              }}
            />
            <span>UTSAB.OS // LATENT SPACE COMMAND DECK</span>
          </div>
          <div style={{ fontSize: 18, color: "#8E8A80" }}>STATUS: ONLINE</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 78, fontWeight: 700, letterSpacing: "-0.03em", color: "#FAF6EE" }}>
            Utsab Sinha
          </div>
          <div style={{ fontSize: 30, color: "#F59E0B" }}>
            AI/ML Engineer · Full-Stack Developer · Intelligent Systems
          </div>
          <div style={{ fontSize: 22, color: "#D4CFC4", maxWidth: 940, lineHeight: 1.4 }}>
            Interactive 3D semantic command environment exploring NLP pipelines, real-time computer vision, predictive ML, and client-side research demos.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(245,158,11,0.25)", paddingTop: "24px", fontSize: 18, color: "#8E8A80" }}>
          <span>guest@utsab-ai:~$ fastfetch</span>
          <span style={{ color: "#FBBF24" }}>CGPA 8.29/10 · UEM Jaipur · FlyRank AI</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
