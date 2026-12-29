"use client";

import { useCallback, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { useDeckStore } from "@/store/useDeckStore";
import TopBar from "@/components/hud/TopBar";
import ProjectHologram from "@/components/hud/ProjectHologram";
import LabWindow from "@/components/hud/LabWindow";
import TerminalShell from "@/components/terminal/TerminalShell";
import CommandPalette from "@/components/terminal/CommandPalette";
import BootSequence from "@/components/terminal/BootSequence";
import NodeTooltip from "@/components/scene/NodeTooltip";
import ClassicPortfolio from "@/components/gui/ClassicPortfolio";

const LatentSpaceCanvas = dynamic(
  () => import("@/components/scene/LatentSpaceCanvas"),
  {
    ssr: false,
    loading: () => <div className="fixed inset-0 z-0 deck-grid" style={{ background: "var(--bg)" }} />,
  }
);

export default function DeckApp() {
  const initializedRef = useRef(false);

  const viewMode = useDeckStore((s) => s.viewMode);
  const theme = useDeckStore((s) => s.theme);
  const crtEnabled = useDeckStore((s) => s.crtEnabled);
  const bootDone = useDeckStore((s) => s.bootDone);
  const setBootDone = useDeckStore((s) => s.setBootDone);
  const activeProjectId = useDeckStore((s) => s.activeProjectId);
  const setActiveProjectId = useDeckStore((s) => s.setActiveProjectId);
  const activeLabName = useDeckStore((s) => s.activeLabName);
  const setActiveLabName = useDeckStore((s) => s.setActiveLabName);

  // Sync theme token attribute to <html>.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    if (theme === "light") {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  }, [theme]);

  // Hydrate client preferences & auto-run fastfetch once.
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    const store = useDeckStore.getState();
    store.hydratePreferences();
    if (store.entries.length === 0) {
      store.pushEntry({
        command: "fastfetch",
        cwd: "~",
        kind: "fastfetch",
      });
    }
  }, []);

  const handleBootComplete = useCallback(() => {
    setBootDone(true);
  }, [setBootDone]);

  return (
    <div className="relative min-h-screen text-[var(--ink)]">
      {!bootDone && <BootSequence onComplete={handleBootComplete} />}

      <TopBar />

      {viewMode === "cli" ? (
        <>
          <LatentSpaceCanvas />
          <TerminalShell />
          <NodeTooltip />
        </>
      ) : (
        <ClassicPortfolio />
      )}

      {crtEnabled && <div className="crt-overlay" aria-hidden="true" />}

      <CommandPalette />
      <ProjectHologram projectId={activeProjectId} onClose={() => setActiveProjectId(null)} />
      <LabWindow labName={activeLabName} onClose={() => setActiveLabName(null)} />
    </div>
  );
}
