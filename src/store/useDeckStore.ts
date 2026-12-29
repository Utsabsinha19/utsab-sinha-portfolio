"use client";

import { create } from "zustand";
import type { LabExperiment } from "@/lib/data";
import type { SearchResult } from "@/lib/searchEngine";
import { sound } from "@/lib/sound";
import { isThemeId, type ThemeId } from "@/lib/themes";

export type ViewMode = "cli" | "gui";
export type SceneMode = "latent" | "neural" | "matrix" | "ascii";
export type TerminalLayout = "compact" | "split" | "fullscreen";

export type NeuralStatus =
  | { state: "idle"; message: string }
  | { state: "loading"; message: string; progress?: number }
  | { state: "ready"; model: string; device: "webgpu" | "wasm" }
  | { state: "fallback"; reason: string };

export type TerminalEntry = {
  id: string;
  command: string;
  cwd: string;
  timestamp: string;
  kind:
    | "fastfetch"
    | "whoami"
    | "help"
    | "ls"
    | "cd"
    | "pwd"
    | "projects"
    | "project-detail"
    | "skills"
    | "exp"
    | "git-log"
    | "edu"
    | "certs"
    | "process"
    | "lab"
    | "sentiment"
    | "booking"
    | "embed"
    | "resume"
    | "contact"
    | "system"
    | "easter"
    | "error";
  payload?: Record<string, unknown>;
};

export type DeckState = {
  viewMode: ViewMode;
  sceneMode: SceneMode;
  theme: ThemeId;
  crtEnabled: boolean;
  bloomEnabled: boolean;
  soundEnabled: boolean;
  bootDone: boolean;
  terminalLayout: TerminalLayout;
  paletteOpen: boolean;
  cwd: string;
  focusedNodeId: string | null;
  hoveredNodeId: string | null;
  highlightedNodeIds: string[];
  activeProjectId: string | null;
  activeLabName: LabExperiment["cliName"] | null;
  entries: TerminalEntry[];
  history: string[];
  lastSearch: SearchResult[] | null;
  neuralStatus: NeuralStatus;
  contactWizardActive: boolean;

  setViewMode: (mode: ViewMode) => void;
  setSceneMode: (mode: SceneMode) => void;
  setTheme: (theme: ThemeId) => void;
  setCrtEnabled: (on: boolean) => void;
  setBloomEnabled: (on: boolean) => void;
  setSoundEnabled: (on: boolean) => void;
  setBootDone: (done: boolean) => void;
  setTerminalLayout: (layout: TerminalLayout) => void;
  setPaletteOpen: (open: boolean) => void;
  setCwd: (cwd: string) => void;
  setFocusedNodeId: (id: string | null) => void;
  setHoveredNodeId: (id: string | null) => void;
  setHighlightedNodeIds: (ids: string[]) => void;
  setActiveProjectId: (id: string | null) => void;
  setActiveLabName: (name: LabExperiment["cliName"] | null) => void;
  setContactWizardActive: (active: boolean) => void;
  setNeuralStatus: (status: NeuralStatus) => void;
  setLastSearch: (results: SearchResult[] | null) => void;
  pushEntry: (entry: Omit<TerminalEntry, "id" | "timestamp">) => void;
  updateEntryPayload: (id: string, payload: Record<string, unknown>) => void;
  clearEntries: () => void;
  addHistory: (cmd: string) => void;
  resetScene: () => void;
  hydratePreferences: () => void;
};

let seq = 1;
const nextId = () => `term-${Date.now()}-${seq++}`;
const nowTime = () =>
  new Date().toLocaleTimeString([], { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });

export const useDeckStore = create<DeckState>((set) => ({
  viewMode: "cli",
  sceneMode: "latent",
  theme: "amber",
  crtEnabled: false,
  bloomEnabled: true,
  soundEnabled: false,
  bootDone: false,
  terminalLayout: "split",
  paletteOpen: false,
  cwd: "~",
  focusedNodeId: null,
  hoveredNodeId: null,
  highlightedNodeIds: [],
  activeProjectId: null,
  activeLabName: null,
  entries: [],
  history: [],
  lastSearch: null,
  neuralStatus: { state: "idle", message: "Tier 1 BM25/TF-IDF ready. Tier 2 ONNX loads only on demand." },
  contactWizardActive: false,

  setViewMode: (viewMode) => {
    sound.modeSwitch();
    set({ viewMode });
  },
  setSceneMode: (sceneMode) => {
    sound.modeSwitch();
    set({ sceneMode });
  },
  setTheme: (theme) => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("utsab_os_theme", theme);
      } catch {}
    }
    set({ theme });
  },
  setCrtEnabled: (crtEnabled) => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("utsab_os_crt", String(crtEnabled));
      } catch {}
    }
    set({ crtEnabled });
  },
  setBloomEnabled: (bloomEnabled) => set({ bloomEnabled }),
  setSoundEnabled: (soundEnabled) => {
    sound.setEnabled(soundEnabled);
    if (soundEnabled) sound.lockOn();
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("utsab_os_sound", String(soundEnabled));
      } catch {}
    }
    set({ soundEnabled });
  },
  setBootDone: (bootDone) => set({ bootDone }),
  setTerminalLayout: (terminalLayout) => set({ terminalLayout }),
  setPaletteOpen: (paletteOpen) => set({ paletteOpen }),
  setCwd: (cwd) => set({ cwd }),
  setFocusedNodeId: (focusedNodeId) => set({ focusedNodeId }),
  setHoveredNodeId: (hoveredNodeId) => set({ hoveredNodeId }),
  setHighlightedNodeIds: (highlightedNodeIds) => set({ highlightedNodeIds }),
  setActiveProjectId: (activeProjectId) => set({ activeProjectId }),
  setActiveLabName: (activeLabName) => set({ activeLabName }),
  setContactWizardActive: (contactWizardActive) => set({ contactWizardActive }),
  setNeuralStatus: (neuralStatus) => set({ neuralStatus }),
  setLastSearch: (lastSearch) => set({ lastSearch }),
  pushEntry: (entry) =>
    set((state) => ({
      entries: [...state.entries.slice(-45), { ...entry, id: nextId(), timestamp: nowTime() }],
    })),
  updateEntryPayload: (id, payload) =>
    set((state) => ({
      entries: state.entries.map((e) => (e.id === id ? { ...e, payload: { ...e.payload, ...payload } } : e)),
    })),
  clearEntries: () => set({ entries: [] }),
  addHistory: (cmd) =>
    set((state) => {
      const clean = cmd.trim();
      if (!clean) return state;
      const deduped = state.history[0] === clean ? state.history : [clean, ...state.history].slice(0, 60);
      if (typeof window !== "undefined") {
        try {
          sessionStorage.setItem("utsab_os_history", JSON.stringify(deduped));
        } catch {}
      }
      return { history: deduped };
    }),
  resetScene: () =>
    set({
      cwd: "~",
      focusedNodeId: null,
      highlightedNodeIds: [],
      activeProjectId: null,
      activeLabName: null,
      sceneMode: "latent",
      lastSearch: null,
    }),
  hydratePreferences: () => {
    if (typeof window === "undefined") return;
    try {
      const savedTheme = localStorage.getItem("utsab_os_theme");
      const savedCrt = localStorage.getItem("utsab_os_crt");
      const savedSound = localStorage.getItem("utsab_os_sound");
      const savedHistory = sessionStorage.getItem("utsab_os_history");
      const isMobile = window.innerWidth < 768;

      const patch: Partial<DeckState> = {};
      if (savedTheme && isThemeId(savedTheme)) patch.theme = savedTheme;
      if (savedCrt === "true") patch.crtEnabled = true;
      if (savedSound === "true") {
        patch.soundEnabled = true;
        sound.setEnabled(true);
      }
      if (savedHistory) {
        const parsed = JSON.parse(savedHistory);
        if (Array.isArray(parsed)) patch.history = parsed.filter((x): x is string => typeof x === "string");
      }
      if (isMobile) {
        patch.viewMode = "gui";
      }
      set(patch);
    } catch {
      // Ignore storage restrictions.
    }
  },
}));
