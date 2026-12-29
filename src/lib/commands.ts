import { parseCommandInput } from "./commandParser";
import { labExperiments, projects } from "./data";
import { suggestCommands } from "./fuzzy";
import { CORPUS, rankByEmbeddings, tier1Search } from "./searchEngine";
import { analyzeLexicalSentiment } from "./sentiment";
import { sound } from "./sound";
import { isThemeId, THEME_IDS } from "./themes";
import { listDir, normalizeDir } from "./vfs";
import { useDeckStore, type SceneMode } from "@/store/useDeckStore";

let neuralWorker: Worker | null = null;

function runTier2Neural(query: string, entryId: string) {
  const store = useDeckStore.getState();

  const fallback = (reason: string) => {
    const tier1 = tier1Search(query, 6);
    store.setNeuralStatus({ state: "fallback", reason });
    store.setHighlightedNodeIds(tier1.map((r) => r.doc.nodeId));
    if (tier1[0]) store.setFocusedNodeId(tier1[0].doc.nodeId);
    store.setLastSearch(tier1);
    store.updateEntryPayload(entryId, {
      query,
      results: tier1,
      backendLabel: "FALLBACK: TIER 1 BM25/TF-IDF",
      statusNote: `Neural worker unavailable (${reason}). Showing Tier 1 lexical fallback.`,
      pending: false,
    });
  };

  if (typeof Worker === "undefined") {
    fallback("Web Workers unsupported in this browser");
    return;
  }

  try {
    if (!neuralWorker) {
      neuralWorker = new Worker(new URL("../workers/embedding.worker.ts", import.meta.url), {
        type: "module",
      });
    }

    const activeWorker = neuralWorker;
    store.setNeuralStatus({
      state: "loading",
      message: "Starting optional ONNX embedding worker...",
      progress: 5,
    });

    activeWorker.onmessage = (event: MessageEvent) => {
      const msg = event.data as
        | { type: "status"; message: string; progress?: number }
        | { type: "result"; model: string; device: "webgpu" | "wasm"; queryVec: number[]; docVecs: Record<string, number[]> }
        | { type: "error"; message: string };

      if (msg.type === "status") {
        store.setNeuralStatus({ state: "loading", message: msg.message, progress: msg.progress });
        store.updateEntryPayload(entryId, {
          statusNote: `${msg.message}${typeof msg.progress === "number" ? ` (${msg.progress}%)` : ""}`,
        });
      } else if (msg.type === "result") {
        const ranked = rankByEmbeddings(msg.queryVec, msg.docVecs, 6);
        store.setNeuralStatus({ state: "ready", model: msg.model, device: msg.device });
        store.setHighlightedNodeIds(ranked.slice(0, 4).map((r) => r.doc.nodeId));
        if (ranked[0]) store.setFocusedNodeId(ranked[0].doc.nodeId);
        store.setLastSearch(ranked);
        store.updateEntryPayload(entryId, {
          query,
          results: ranked,
          backendLabel: `TIER 2 NEURAL (${msg.model} · ${msg.device.toUpperCase()})`,
          statusNote: `Real neural cosine similarity computed locally in Web Worker.`,
          pending: false,
        });
        sound.success();
      } else if (msg.type === "error") {
        fallback(msg.message);
      }
    };

    activeWorker.onerror = (err) => {
      fallback(err.message || "Worker failed to initialize");
    };

    activeWorker.postMessage({
      type: "embed",
      query,
      docs: CORPUS.map((d) => ({ id: d.id, text: `${d.title}. ${d.subtitle}. ${d.text}` })),
    });
  } catch (err) {
    fallback(err instanceof Error ? err.message : "Failed to spawn embedding worker");
  }
}

export function executeCommand(rawInput: string) {
  const store = useDeckStore.getState();
  const parsed = parseCommandInput(rawInput);
  if (!parsed.cmd) return;

  store.addHistory(parsed.raw);
  const fullLower = parsed.raw.toLowerCase();
  const { cmd, positional, flags } = parsed;
  const cwd = store.cwd;

  // Multi-word commands / easter eggs
  if (fullLower === "git log" || fullLower.startsWith("git log ")) {
    store.setFocusedNodeId("exp:flyrank");
    store.setHighlightedNodeIds(["exp:flyrank", "exp:twidix", "exp:bluestock", "exp:acehack", "exp:pradyog", "exp:techfest-iitb"]);
    store.pushEntry({ command: parsed.raw, cwd, kind: "git-log" });
    sound.lockOn();
    return;
  }

  if (fullLower === "sudo hire utsab") {
    store.setFocusedNodeId("core:utsab");
    store.setHighlightedNodeIds(projects.map((p) => `project:${p.id}`));
    store.pushEntry({
      command: parsed.raw,
      cwd,
      kind: "easter",
      payload: {
        variant: "sudo-hire",
        title: "PRIVILEGED ACCESS GRANTED — TALENT ACQUISITION CHANNEL",
        lines: [
          "[OK] Verified Utsab Sinha — AI/ML Engineer | Full-Stack Developer",
          "[OK] Availability: Open to AI/ML roles, internships & engineering collaborations",
          "[OK] Direct dispatch unlocked below via 'contact' or utsabsinha468@gmail.com",
        ],
      },
    });
    sound.success();
    return;
  }

  if (fullLower.startsWith("rm -rf")) {
    store.pushEntry({
      command: parsed.raw,
      cwd,
      kind: "easter",
      payload: {
        variant: "rm-rf",
        title: "PERMISSION DENIED",
        lines: [
          "Nice try. Portfolio integrity is read-only inside guest@utsab-ai.",
          "Try 'projects', 'embed \"computer vision\"', or 'run stylize' instead.",
        ],
      },
    });
    sound.error();
    return;
  }

  if (fullLower.startsWith("ping ")) {
    const city = positional[0]?.toLowerCase() ?? "";
    if (city === "kolkata" || city === "jaipur") {
      const label = city === "kolkata" ? "Kolkata, West Bengal (Home Base)" : "Jaipur, Rajasthan (UEM Campus)";
      const simulatedMs = city === "kolkata" ? [18, 19, 17] : [26, 28, 25];
      store.pushEntry({
        command: parsed.raw,
        cwd,
        kind: "easter",
        payload: {
          variant: "ping",
          title: `PING ${label} [SIMULATED — NOT LIVE ICMP]`,
          lines: simulatedMs.map((ms, i) => `64 bytes from utsab-node (${city}): icmp_seq=${i + 1} ttl=54 time=${ms} ms`),
        },
      });
      sound.lockOn();
      return;
    }
  }

  switch (cmd) {
    case "help":
    case "?":
    case "man":
      store.pushEntry({ command: parsed.raw, cwd, kind: "help" });
      return;

    case "fastfetch":
    case "neofetch":
    case "banner":
    case "status":
      store.setFocusedNodeId("core:utsab");
      store.pushEntry({ command: parsed.raw, cwd, kind: "fastfetch" });
      return;

    case "whoami":
    case "about":
    case "bio":
      store.setFocusedNodeId("core:utsab");
      store.setHighlightedNodeIds(["edu:uem", "exp:flyrank", "project:antar-ai"]);
      store.pushEntry({ command: parsed.raw, cwd, kind: "whoami" });
      sound.lockOn();
      return;

    case "pwd":
      store.pushEntry({ command: parsed.raw, cwd, kind: "pwd", payload: { path: cwd } });
      return;

    case "clear":
    case "cls":
      store.clearEntries();
      return;

    case "reset":
    case "home":
      store.resetScene();
      store.pushEntry({
        command: parsed.raw,
        cwd: "~",
        kind: "system",
        payload: { message: "Latent Space reset to overview. Camera centered at origin." },
      });
      sound.modeSwitch();
      return;

    case "ls":
    case "dir": {
      const targetArg = positional[0];
      const resolvedPath = targetArg ? normalizeDir(targetArg, cwd) : cwd;
      if (targetArg === "projects" || resolvedPath === "~/projects") {
        store.setFocusedNodeId("project:antar-ai");
        store.setHighlightedNodeIds(projects.map((p) => `project:${p.id}`));
        store.pushEntry({ command: parsed.raw, cwd, kind: "projects" });
        return;
      }
      if (!resolvedPath) {
        store.pushEntry({
          command: parsed.raw,
          cwd,
          kind: "error",
          payload: {
            message: `ls: cannot access '${targetArg}': No such directory in virtual filesystem.`,
            suggestions: ["ls", "ls projects", "cd lab", "cd skills"],
          },
        });
        sound.error();
        return;
      }
      const entries = listDir(resolvedPath) ?? [];
      store.pushEntry({ command: parsed.raw, cwd, kind: "ls", payload: { path: resolvedPath, entries } });
      return;
    }

    case "cd": {
      const target = positional[0] ?? "~";
      const resolved = normalizeDir(target, cwd);
      if (!resolved) {
        store.pushEntry({
          command: parsed.raw,
          cwd,
          kind: "error",
          payload: {
            message: `cd: '${target}': No such directory. Available: projects, skills, experience, lab, ~`,
            suggestions: ["cd projects", "cd skills", "cd experience", "cd lab"],
          },
        });
        sound.error();
        return;
      }
      store.setCwd(resolved);
      if (resolved === "~/projects") {
        store.setHighlightedNodeIds(projects.map((p) => `project:${p.id}`));
        store.setFocusedNodeId("project:antar-ai");
      } else if (resolved === "~/skills") {
        store.setHighlightedNodeIds(["skill:nlp", "skill:cv", "skill:ml", "skill:genai", "skill:data", "skill:devops"]);
        store.setFocusedNodeId("skill:genai");
      } else if (resolved === "~/experience") {
        store.setHighlightedNodeIds(["exp:flyrank", "exp:twidix", "exp:bluestock", "exp:techfest-iitb", "exp:acehack", "exp:pradyog"]);
        store.setFocusedNodeId("exp:flyrank");
      } else if (resolved === "~/lab") {
        store.setHighlightedNodeIds(labExperiments.map((l) => `lab:${l.cliName}`));
        store.setFocusedNodeId("lab:embeddings");
      } else {
        store.setHighlightedNodeIds([]);
        store.setFocusedNodeId("core:utsab");
      }
      store.pushEntry({ command: parsed.raw, cwd: resolved, kind: "cd", payload: { path: resolved, entries: listDir(resolved) ?? [] } });
      sound.lockOn();
      return;
    }

    case "projects":
    case "work":
      store.setFocusedNodeId("project:antar-ai");
      store.setHighlightedNodeIds(projects.map((p) => `project:${p.id}`));
      store.pushEntry({ command: parsed.raw, cwd, kind: "projects" });
      sound.lockOn();
      return;

    case "cat":
    case "open":
    case "show": {
      const rawTarget = (positional[0] ?? "").toLowerCase().replace(/\.json$/, "");
      if (!rawTarget) {
        store.pushEntry({
          command: parsed.raw,
          cwd,
          kind: "error",
          payload: {
            message: "Usage: cat <project-id | about.md | resume.pdf>",
            suggestions: projects.map((p) => `cat ${p.id}`),
          },
        });
        return;
      }
      if (rawTarget === "about.md" || rawTarget === "about") {
        store.setFocusedNodeId("core:utsab");
        store.pushEntry({ command: parsed.raw, cwd, kind: "whoami" });
        return;
      }
      if (rawTarget === "resume.pdf" || rawTarget === "resume" || rawTarget === "cv") {
        store.pushEntry({ command: parsed.raw, cwd, kind: "resume" });
        return;
      }
      if (rawTarget === "education.txt") {
        store.setFocusedNodeId("edu:uem");
        store.pushEntry({ command: parsed.raw, cwd, kind: "edu" });
        return;
      }
      if (rawTarget === "certifications.txt") {
        store.setFocusedNodeId("edu:certs");
        store.pushEntry({ command: parsed.raw, cwd, kind: "certs" });
        return;
      }
      if (rawTarget === "process.md") {
        store.pushEntry({ command: parsed.raw, cwd, kind: "process" });
        return;
      }
      if (rawTarget === "contact.sh") {
        store.setContactWizardActive(true);
        store.pushEntry({ command: parsed.raw, cwd, kind: "contact" });
        return;
      }

      const project = projects.find((p) => p.id === rawTarget || p.shortTitle.toLowerCase() === rawTarget);
      if (!project) {
        store.pushEntry({
          command: parsed.raw,
          cwd,
          kind: "error",
          payload: {
            message: `cat: '${positional[0]}': not found.`,
            suggestions: suggestCommands(rawTarget, 4),
          },
        });
        sound.error();
        return;
      }

      store.setFocusedNodeId(`project:${project.id}`);
      store.setHighlightedNodeIds([`project:${project.id}`, ...project.domains.map((d) => `skill:${d}`)]);
      store.setActiveProjectId(project.id);
      store.pushEntry({ command: parsed.raw, cwd, kind: "project-detail", payload: { projectId: project.id } });
      sound.lockOn();
      return;
    }

    case "skills":
    case "stack":
    case "tech": {
      const graphMode = Boolean(flags.graph);
      if (graphMode) {
        store.setSceneMode("latent");
        store.setHighlightedNodeIds(["skill:nlp", "skill:cv", "skill:ml", "skill:genai", "skill:data", "skill:devops"]);
        store.setFocusedNodeId("skill:genai");
      } else {
        store.setFocusedNodeId("skill:nlp");
        store.setHighlightedNodeIds(["skill:nlp", "skill:cv", "skill:ml", "skill:genai", "skill:data", "skill:devops"]);
      }
      store.pushEntry({ command: parsed.raw, cwd, kind: "skills", payload: { graph: graphMode } });
      sound.lockOn();
      return;
    }

    case "exp":
    case "experience":
    case "history":
      store.setFocusedNodeId("exp:flyrank");
      store.setHighlightedNodeIds(["exp:flyrank", "exp:twidix", "exp:bluestock", "exp:techfest-iitb", "exp:acehack", "exp:pradyog"]);
      store.pushEntry({ command: parsed.raw, cwd, kind: "exp" });
      sound.lockOn();
      return;

    case "edu":
    case "education":
      store.setFocusedNodeId("edu:uem");
      store.setHighlightedNodeIds(["edu:uem", "edu:certs"]);
      store.pushEntry({ command: parsed.raw, cwd, kind: "edu" });
      sound.lockOn();
      return;

    case "certs":
    case "certifications":
      store.setFocusedNodeId("edu:certs");
      store.setHighlightedNodeIds(["edu:certs", "edu:uem"]);
      store.pushEntry({ command: parsed.raw, cwd, kind: "certs" });
      sound.lockOn();
      return;

    case "process":
    case "pipeline":
    case "workflow":
      store.pushEntry({ command: parsed.raw, cwd, kind: "process" });
      return;

    case "lab":
    case "demos":
      store.setHighlightedNodeIds(labExperiments.map((l) => `lab:${l.cliName}`));
      store.setFocusedNodeId("lab:embeddings");
      store.pushEntry({ command: parsed.raw, cwd, kind: "lab" });
      sound.lockOn();
      return;

    case "run": {
      const target = (positional[0] ?? "").toLowerCase();
      const valid = labExperiments.find((l) => l.cliName === target || l.id === target);
      if (!valid) {
        store.pushEntry({
          command: parsed.raw,
          cwd,
          kind: "error",
          payload: {
            message: `Usage: run <${labExperiments.map((l) => l.cliName).join(" | ")}>`,
            suggestions: labExperiments.map((l) => `run ${l.cliName}`),
          },
        });
        sound.error();
        return;
      }

      if (valid.cliName === "sentiment" && positional.length > 1) {
        const text = positional.slice(1).join(" ");
        const res = analyzeLexicalSentiment(text);
        store.setFocusedNodeId("lab:sentiment");
        store.pushEntry({ command: parsed.raw, cwd, kind: "sentiment", payload: { text, result: res } });
        sound.lockOn();
        return;
      }

      if (valid.cliName === "booking" && (flags.lead || flags.price || flags.duration)) {
        const lead = Math.min(120, Math.max(1, Number(flags.lead ?? 45) || 45));
        const price = Math.min(10, Math.max(1, Number(flags.price ?? 3) || 3));
        const duration = Math.min(16, Math.max(1, Number(flags.duration ?? 6) || 6));
        const score = Math.min(0.96, Math.max(0.08, 0.45 + (120 - lead) * 0.0025 - (price - 1) * 0.04 + Math.min(0.12, duration * 0.015)));
        store.setFocusedNodeId("lab:booking");
        store.pushEntry({
          command: parsed.raw,
          cwd,
          kind: "booking",
          payload: { lead, price, duration, probability: Math.round(score * 100) },
        });
        sound.lockOn();
        return;
      }

      store.setFocusedNodeId(`lab:${valid.cliName}`);
      store.setActiveLabName(valid.cliName);
      store.pushEntry({
        command: parsed.raw,
        cwd,
        kind: "system",
        payload: { message: `Opened ${valid.title} [${valid.executionLabel}]` },
      });
      sound.lockOn();
      return;
    }

    case "resume":
    case "cv":
      store.pushEntry({ command: parsed.raw, cwd, kind: "resume" });
      sound.lockOn();
      return;

    case "contact":
    case "mail":
    case "hire":
      store.setContactWizardActive(true);
      store.pushEntry({ command: parsed.raw, cwd, kind: "contact" });
      sound.lockOn();
      return;

    case "embed":
    case "search":
    case "ask": {
      const useNeural = Boolean(flags.neural);
      const query = positional.join(" ").trim();
      if (!query) {
        store.pushEntry({
          command: parsed.raw,
          cwd,
          kind: "error",
          payload: {
            message: 'Usage: embed "computer vision"  |  embed --neural "machine learning automation"',
            suggestions: ['embed "computer vision"', 'embed "customer sentiment analysis"', 'embed "FastAPI"'],
          },
        });
        return;
      }

      if (useNeural) {
        const entryIdPlaceholder = `neural-${Date.now()}`;
        store.pushEntry({
          command: parsed.raw,
          cwd,
          kind: "embed",
          payload: {
            _clientKey: entryIdPlaceholder,
            query,
            results: [],
            backendLabel: "TIER 2 NEURAL — INITIALIZING",
            statusNote: "Dispatching Web Worker to lazily fetch Transformers.js & Xenova/all-MiniLM-L6-v2...",
            pending: true,
          },
        });
        // Grab the freshly pushed entry id.
        const latest = useDeckStore.getState().entries.at(-1);
        if (latest) {
          runTier2Neural(query, latest.id);
        }
        return;
      }

      const results = tier1Search(query, 6);
      store.setLastSearch(results);
      store.setHighlightedNodeIds(results.map((r) => r.doc.nodeId));
      if (results[0]) store.setFocusedNodeId(results[0].doc.nodeId);
      store.pushEntry({
        command: parsed.raw,
        cwd,
        kind: "embed",
        payload: {
          query,
          results,
          backendLabel: "TIER 1 BM25/TF-IDF (LEXICAL + SYNONYMS)",
          statusNote:
            "Offline lexical retrieval with domain synonym expansion. Not dense neural embeddings — run `embed --neural \"...\"` for optional ONNX inference.",
          pending: false,
        },
      });
      sound.lockOn();
      return;
    }

    case "theme": {
      const target = (positional[0] ?? "").toLowerCase();
      if (!isThemeId(target)) {
        store.pushEntry({
          command: parsed.raw,
          cwd,
          kind: "error",
          payload: {
            message: `Available themes: ${THEME_IDS.join(", ")}`,
            suggestions: THEME_IDS.map((t) => `theme ${t}`),
          },
        });
        return;
      }
      store.setTheme(target);
      store.pushEntry({
        command: parsed.raw,
        cwd,
        kind: "system",
        payload: { message: `Theme switched to '${target}'. Terminal, 3D lighting, nodes, and GUI updated.` },
      });
      sound.modeSwitch();
      return;
    }

    case "mode": {
      const target = (positional[0] ?? "").toLowerCase() as SceneMode;
      if (!["latent", "neural", "matrix", "ascii"].includes(target)) {
        store.pushEntry({
          command: parsed.raw,
          cwd,
          kind: "error",
          payload: {
            message: "Available modes: latent, neural, matrix, ascii",
            suggestions: ["mode latent", "mode neural", "mode matrix", "mode ascii"],
          },
        });
        return;
      }
      store.setSceneMode(target);
      if (target === "neural") store.setFocusedNodeId("core:utsab");
      else if (target === "latent") store.setFocusedNodeId(null);
      store.pushEntry({
        command: parsed.raw,
        cwd,
        kind: "system",
        payload: { message: `3D visual mode switched to '${target}'.` },
      });
      return;
    }

    case "matrix":
      store.setSceneMode(store.sceneMode === "matrix" ? "latent" : "matrix");
      store.pushEntry({
        command: parsed.raw,
        cwd,
        kind: "system",
        payload: {
          message:
            useDeckStore.getState().sceneMode === "matrix"
              ? "Matrix phosphor field enabled. Run 'mode latent' or 'matrix' to return."
              : "Returned to Semantic Latent Space mode.",
        },
      });
      return;

    case "fx": {
      const key = (positional[0] ?? "").toLowerCase();
      const val = (positional[1] ?? "").toLowerCase();
      if (!["crt", "bloom", "sound"].includes(key) || !["on", "off"].includes(val)) {
        store.pushEntry({
          command: parsed.raw,
          cwd,
          kind: "error",
          payload: {
            message: "Usage: fx <crt|bloom|sound> <on|off>",
            suggestions: ["fx crt on", "fx crt off", "fx bloom off", "fx sound on"],
          },
        });
        return;
      }
      const on = val === "on";
      if (key === "crt") store.setCrtEnabled(on);
      if (key === "bloom") store.setBloomEnabled(on);
      if (key === "sound") store.setSoundEnabled(on);
      store.pushEntry({
        command: parsed.raw,
        cwd,
        kind: "system",
        payload: { message: `FX '${key}' set to ${val.toUpperCase()}.` },
      });
      return;
    }

    case "gui":
    case "classic":
      store.setViewMode("gui");
      return;

    case "cli":
    case "terminal":
      store.setViewMode("cli");
      return;

    case "coffee":
      store.pushEntry({
        command: parsed.raw,
        cwd,
        kind: "easter",
        payload: {
          variant: "coffee",
          title: "BREWING DARK ROAST...",
          lines: [
            "    ( (      ",
            "     ) )     ",
            "  ........   ",
            "  |      |]  Fueling PyTorch loops & FastAPI routes.",
            "  \\      /   ",
            "   `----'    ",
          ],
        },
      });
      return;

    default: {
      const suggestions = suggestCommands(parsed.raw, 3);
      store.pushEntry({
        command: parsed.raw,
        cwd,
        kind: "error",
        payload: {
          message: `command not found: ${cmd}`,
          suggestions: suggestions.length > 0 ? suggestions : ["help", "projects", "whoami"],
        },
      });
      sound.error();
    }
  }
}
