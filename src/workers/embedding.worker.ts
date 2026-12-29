/**
 * Optional Tier 2 neural embedding Web Worker.
 * Loaded lazily ONLY when the visitor explicitly executes `embed --neural "<query>"`.
 * Never imported or executed during initial page load.
 */

type WorkerInMessage =
  | {
      type: "embed";
      query: string;
      docs: { id: string; text: string }[];
    };

type ExtractorFn = (
  input: string,
  options: { pooling: "mean"; normalize: boolean }
) => Promise<{ data: Float32Array }>;

let extractor: ExtractorFn | null = null;
let cachedDocVectors: Record<string, number[]> | null = null;
let activeDevice: "webgpu" | "wasm" = "wasm";

const MODEL_ID = "Xenova/all-MiniLM-L6-v2";
const CDN_URL = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1";

async function loadModel() {
  if (extractor) return extractor;

  self.postMessage({
    type: "status",
    phase: "downloading",
    message: `Loading Transformers.js & ${MODEL_ID} (lazy ONNX runtime)...`,
    progress: 5,
  });

  // Dynamic external URL import keeps Next.js/Turbopack bundle free of native deps.
  const mod = (await import(/* webpackIgnore: true */ CDN_URL)) as {
    env: { allowLocalModels: boolean; useBrowserCache: boolean };
    pipeline: (
      task: string,
      model: string,
      opts: Record<string, unknown>
    ) => Promise<ExtractorFn>;
  };

  mod.env.allowLocalModels = false;
  mod.env.useBrowserCache = true;

  const hasWebGpu = typeof navigator !== "undefined" && "gpu" in navigator;
  activeDevice = hasWebGpu ? "webgpu" : "wasm";

  const progressCallback = (p: { status?: string; progress?: number; file?: string }) => {
    self.postMessage({
      type: "status",
      phase: p.status ?? "loading",
      message: p.file ? `${p.status ?? "fetching"}: ${p.file}` : "Initializing ONNX weights...",
      progress: typeof p.progress === "number" ? Math.round(p.progress) : undefined,
    });
  };

  try {
    extractor = await mod.pipeline("feature-extraction", MODEL_ID, {
      device: activeDevice,
      quantized: true,
      progress_callback: progressCallback,
    });
  } catch {
    // Graceful fallback to WASM if WebGPU init fails.
    activeDevice = "wasm";
    extractor = await mod.pipeline("feature-extraction", MODEL_ID, {
      device: "wasm",
      quantized: true,
      progress_callback: progressCallback,
    });
  }

  return extractor;
}

self.onmessage = async (event: MessageEvent<WorkerInMessage>) => {
  const data = event.data;
  if (!data || data.type !== "embed") return;

  try {
    const fn = await loadModel();

    if (!cachedDocVectors) {
      self.postMessage({
        type: "status",
        phase: "indexing",
        message: `Encoding ${data.docs.length} portfolio documents (${activeDevice.toUpperCase()})...`,
        progress: 92,
      });
      const vecs: Record<string, number[]> = {};
      for (const doc of data.docs) {
        const out = await fn(doc.text.slice(0, 512), { pooling: "mean", normalize: true });
        vecs[doc.id] = Array.from(out.data);
      }
      cachedDocVectors = vecs;
    }

    self.postMessage({
      type: "status",
      phase: "encoding",
      message: "Encoding query vector...",
      progress: 98,
    });

    const queryOut = await fn(data.query, { pooling: "mean", normalize: true });
    self.postMessage({
      type: "result",
      model: MODEL_ID,
      device: activeDevice,
      queryVec: Array.from(queryOut.data),
      docVecs: cachedDocVectors,
    });
  } catch (err) {
    self.postMessage({
      type: "error",
      message:
        err instanceof Error
          ? err.message
          : "Unable to load remote ONNX model (network, CSP, or WebAssembly unavailable).",
    });
  }
};
