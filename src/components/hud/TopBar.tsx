"use client";

import {
  Terminal,
  LayoutGrid,
  Volume2,
  VolumeX,
  Command,
  Palette,
  Download,
  Monitor,
} from "lucide-react";
import { profile } from "@/lib/data";
import { THEME_IDS } from "@/lib/themes";
import { useDeckStore } from "@/store/useDeckStore";

export default function TopBar() {
  const viewMode = useDeckStore((s) => s.viewMode);
  const setViewMode = useDeckStore((s) => s.setViewMode);
  const theme = useDeckStore((s) => s.theme);
  const setTheme = useDeckStore((s) => s.setTheme);
  const soundEnabled = useDeckStore((s) => s.soundEnabled);
  const setSoundEnabled = useDeckStore((s) => s.setSoundEnabled);
  const crtEnabled = useDeckStore((s) => s.crtEnabled);
  const setCrtEnabled = useDeckStore((s) => s.setCrtEnabled);
  const setPaletteOpen = useDeckStore((s) => s.setPaletteOpen);

  const cycleTheme = () => {
    const idx = THEME_IDS.indexOf(theme);
    setTheme(THEME_IDS[(idx + 1) % THEME_IDS.length]);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-[56px] px-3 md:px-5 flex items-center justify-between border-b border-[var(--border)] bg-[var(--panel-bg)] backdrop-blur-lg">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={() => useDeckStore.getState().resetScene()}
          className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-[var(--ink)] cursor-pointer shrink-0"
        >
          <span className="w-2 h-2 rounded-full bg-[var(--secondary)]" />
          <span>UTSAB.OS</span>
        </button>
        <span className="hidden lg:inline font-mono text-[10px] text-[var(--ink-3)] truncate">
          Latent Space Command Deck · {profile.name}
        </span>
      </div>

      <div className="flex items-center gap-1.5 md:gap-2">
        {/* CLI / GUI Switcher */}
        <div
          role="group"
          aria-label="Portfolio view mode"
          className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5"
        >
          <button
            type="button"
            onClick={() => setViewMode("cli")}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors cursor-pointer ${
              viewMode === "cli"
                ? "accent-btn font-semibold"
                : "text-[var(--ink-3)] hover:text-[var(--ink)]"
            }`}
          >
            <Terminal size={12} /> CLI
          </button>
          <button
            type="button"
            onClick={() => setViewMode("gui")}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors cursor-pointer ${
              viewMode === "gui"
                ? "accent-btn font-semibold"
                : "text-[var(--ink-3)] hover:text-[var(--ink)]"
            }`}
          >
            <LayoutGrid size={12} /> GUI
          </button>
        </div>

        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          title="Command Palette (Ctrl+K)"
          aria-label="Open command palette"
          className="ghost-btn hidden sm:inline-flex items-center gap-1 px-2 py-1.5 rounded-lg font-mono text-[10px] cursor-pointer"
        >
          <Command size={12} /> K
        </button>

        <button
          type="button"
          onClick={cycleTheme}
          title={`Theme: ${theme} (click to cycle)`}
          aria-label={`Switch theme, current theme ${theme}`}
          className="ghost-btn inline-flex items-center gap-1 px-2 py-1.5 rounded-lg font-mono text-[10px] uppercase cursor-pointer"
        >
          <Palette size={12} className="text-[var(--secondary)]" />
          <span className="hidden md:inline">{theme}</span>
        </button>

        <button
          type="button"
          onClick={() => setCrtEnabled(!crtEnabled)}
          title={`CRT scanlines: ${crtEnabled ? "ON" : "OFF"}`}
          aria-label="Toggle CRT scanline effect"
          className={`ghost-btn hidden sm:inline-flex p-1.5 rounded-lg cursor-pointer ${
            crtEnabled ? "border-[var(--border-accent)] text-[var(--secondary)]" : "text-[var(--ink-3)]"
          }`}
        >
          <Monitor size={13} />
        </button>

        <button
          type="button"
          onClick={() => setSoundEnabled(!soundEnabled)}
          title={soundEnabled ? "Sound ON (click to mute)" : "Sound muted (click to enable)"}
          aria-label={soundEnabled ? "Mute audio effects" : "Enable audio effects"}
          className={`ghost-btn p-1.5 rounded-lg cursor-pointer ${
            soundEnabled ? "border-[var(--border-accent)] text-[var(--secondary)]" : "text-[var(--ink-3)]"
          }`}
        >
          {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
        </button>

        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg ghost-btn font-mono text-[11px]"
        >
          <Download size={12} /> CV
        </a>
      </div>
    </header>
  );
}
