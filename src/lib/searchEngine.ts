import {
  aiStack,
  certifications,
  education,
  experience,
  labExperiments,
  projects,
} from "./data";

export type IndexedDoc = {
  id: string;
  nodeId: string;
  kind: "project" | "skill" | "experience" | "lab" | "certification" | "education";
  title: string;
  subtitle: string;
  command: string;
  text: string;
  titleText: string;
  tags: string[];
};

export type SearchResult = {
  doc: IndexedDoc;
  score: number; // 0..1 normalized
  rawScore: number;
  matchedTerms: string[];
  expandedTerms: string[];
  explanation: string;
  backend: "tier1-bm25" | "tier2-neural";
};

const SYNONYMS: Record<string, string[]> = {
  cv: ["computer", "vision", "opencv", "cnn", "image", "face", "biometric", "camera", "webcam", "sobel"],
  vision: ["cv", "computer", "opencv", "cnn", "face", "biometric", "image", "sobel", "pupil", "gaze"],
  face: ["biometric", "genauth", "cnn", "recognition", "webcam", "vision", "opencv"],
  sentiment: ["nlp", "vader", "textblob", "polarity", "opinion", "complaint", "brand", "reviews", "social"],
  customer: ["consumer", "brand", "booking", "airline", "complaint", "user", "analytics"],
  nlp: ["text", "sentiment", "vader", "textblob", "lda", "topic", "twitter", "reddit", "language", "mining"],
  embedding: ["embeddings", "vector", "semantic", "clustering", "intent", "rag", "flyrank", "search"],
  embeddings: ["embedding", "vector", "semantic", "clustering", "intent", "rag", "flyrank", "search"],
  llm: ["genai", "generative", "rag", "embedding", "intent", "nlp", "transformer"],
  genai: ["generative", "llm", "embedding", "intent", "rag"],
  ml: ["machine", "learning", "scikit", "sklearn", "pytorch", "smote", "gridsearchcv", "predictive", "classifier"],
  prediction: ["predictive", "booking", "airline", "roc", "auc", "smote", "classifier", "forecast"],
  api: ["fastapi", "rest", "backend", "node", "endpoint", "server", "postgresql", "sql"],
  backend: ["fastapi", "node", "rest", "api", "postgresql", "mysql", "mongodb", "sql"],
  frontend: ["react", "typescript", "nextjs", "dashboard", "streamlit", "ui", "canvas"],
  data: ["pandas", "numpy", "sql", "postgresql", "tableau", "eda", "analytics", "pipeline", "bi", "bluestock"],
  automation: ["workflow", "pipeline", "twidix", "automated", "bot", "monitoring", "worker"],
  realtime: ["sub-100ms", "latency", "live", "webcam", "streaming", "worker", "1ms"],
  address: ["india", "indian", "village", "location", "district", "state", "fastapi", "postgresql", "512k"],
  health: ["ppg", "heart", "hrv", "fatigue", "blink", "focus", "attention", "antar"],
  resume: ["education", "cgpa", "uem", "internship", "experience", "certification"],
};

const STOP_WORDS = new Set([
  "a", "an", "the", "and", "or", "for", "of", "to", "in", "on", "with", "by", "is", "are", "was", "my", "me", "i", "how", "what", "show", "find", "about", "that", "this", "from", "at", "as",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#._-]/g, " ")
    .split(/\s+/)
    .map((t) => t.replace(/^[-_.]+|[-_.]+$/g, ""))
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

function buildCorpus(): IndexedDoc[] {
  const docs: IndexedDoc[] = [];

  projects.forEach((p) => {
    docs.push({
      id: `project:${p.id}`,
      nodeId: `project:${p.id}`,
      kind: "project",
      title: p.title,
      subtitle: p.subtitle,
      command: `cat ${p.id}`,
      titleText: `${p.title} ${p.shortTitle} ${p.category}`,
      text: [
        p.title,
        p.subtitle,
        p.overview,
        p.longDescription,
        p.problem,
        p.solution,
        p.algorithms,
        p.dataset,
        p.results,
        p.category,
        ...p.engineeringDecisions.map((d) => `${d.question} ${d.decision} ${d.alternatives} ${d.limitation}`),
        ...p.technologies,
        ...p.domains,
      ].join(" "),
      tags: p.technologies,
    });
  });

  aiStack.forEach((s) => {
    docs.push({
      id: `skill:${s.id}`,
      nodeId: `skill:${s.id}`,
      kind: "skill",
      title: s.label,
      subtitle: s.short,
      command: "skills --graph",
      titleText: `${s.label} ${s.short} ${s.id}`,
      text: `${s.label} ${s.short} ${s.description} ${s.technologies.join(" ")}`,
      tags: s.technologies,
    });
  });

  experience.forEach((e) => {
    docs.push({
      id: `exp:${e.id}`,
      nodeId: `exp:${e.id}`,
      kind: "experience",
      title: `${e.title} — ${e.org}`,
      subtitle: e.period,
      command: "exp",
      titleText: `${e.title} ${e.org}`,
      text: `${e.title} ${e.org} ${e.period} ${e.description} ${e.skills.join(" ")} ${e.badge ?? ""}`,
      tags: e.skills,
    });
  });

  labExperiments.forEach((l) => {
    docs.push({
      id: `lab:${l.cliName}`,
      nodeId: `lab:${l.cliName}`,
      kind: "lab",
      title: l.title,
      subtitle: l.executionLabel,
      command: `run ${l.cliName}`,
      titleText: `${l.title} ${l.shortTitle} ${l.cliName}`,
      text: `${l.title} ${l.description} ${l.problem} ${l.method} ${l.outputDesc} ${l.tech.join(" ")}`,
      tags: l.tech,
    });
  });

  docs.push({
    id: "edu:uem",
    nodeId: "edu:uem",
    kind: "education",
    title: "Academic History & Degrees",
    subtitle: "UEM Jaipur B.Tech CSE (CGPA 8.29/10)",
    command: "edu",
    titleText: "education degree btech cgpa sgpa uem jaipur school wbchse wbbse",
    text: education.map((e) => `${e.degree} ${e.institution} ${e.location} ${e.period} ${e.score}`).join(" "),
    tags: ["B.Tech CSE", "CGPA 8.29/10", "UEM Jaipur"],
  });

  docs.push({
    id: "edu:certs",
    nodeId: "edu:certs",
    kind: "certification",
    title: `Certifications & Coursework (${certifications.length})`,
    subtitle: "IBM, Google, DeepLearning.AI, Deloitte, J.P. Morgan, BA & more",
    command: "certs",
    titleText: "certifications courses certificates virtual internship",
    text: certifications.map((c) => `${c.name} ${c.issuer} ${c.category} ${c.year}`).join(" "),
    tags: ["IBM", "Google", "DeepLearning.AI", "Deloitte"],
  });

  return docs;
}

export const CORPUS: IndexedDoc[] = buildCorpus();

type TermIndex = {
  tf: Record<string, number>;
  titleTokens: Set<string>;
  length: number;
};

const K1 = 1.5;
const B = 0.75;

const INDEX = (() => {
  const docIndices: TermIndex[] = CORPUS.map((doc) => {
    const tokens = tokenize(doc.text);
    const titleTokens = new Set(tokenize(doc.titleText));
    const tf: Record<string, number> = {};
    for (const t of tokens) {
      tf[t] = (tf[t] ?? 0) + 1;
    }
    return { tf, titleTokens, length: tokens.length };
  });

  const df: Record<string, number> = {};
  docIndices.forEach((di) => {
    Object.keys(di.tf).forEach((t) => {
      df[t] = (df[t] ?? 0) + 1;
    });
  });

  const avgdl = docIndices.reduce((acc, d) => acc + d.length, 0) / Math.max(1, docIndices.length);
  return { docIndices, df, avgdl, N: CORPUS.length };
})();

export function tier1Search(query: string, limit = 6): SearchResult[] {
  const baseTokens = Array.from(new Set(tokenize(query)));
  if (baseTokens.length === 0) return [];

  const expandedSet = new Set<string>();
  const weightedQuery = new Map<string, number>();

  for (const t of baseTokens) {
    weightedQuery.set(t, Math.max(weightedQuery.get(t) ?? 0, 1.0));
    const syns = SYNONYMS[t];
    if (syns) {
      for (const s of syns) {
        if (!baseTokens.includes(s)) {
          expandedSet.add(s);
          weightedQuery.set(s, Math.max(weightedQuery.get(s) ?? 0, 0.42));
        }
      }
    }
    // Partial prefix check inside synonyms keys
    for (const [k, vals] of Object.entries(SYNONYMS)) {
      if (k !== t && (k.startsWith(t) || (t.length >= 4 && t.startsWith(k)))) {
        expandedSet.add(k);
        weightedQuery.set(k, Math.max(weightedQuery.get(k) ?? 0, 0.35));
        vals.slice(0, 3).forEach((s) => {
          if (!baseTokens.includes(s)) {
            expandedSet.add(s);
            weightedQuery.set(s, Math.max(weightedQuery.get(s) ?? 0, 0.28));
          }
        });
      }
    }
  }

  const results: SearchResult[] = [];

  CORPUS.forEach((doc, idx) => {
    const di = INDEX.docIndices[idx];
    let score = 0;
    const directMatches: string[] = [];
    const synonymMatches: string[] = [];

    weightedQuery.forEach((qWeight, term) => {
      const freq = di.tf[term] ?? 0;
      const isTitle = di.titleTokens.has(term);
      // Also allow substring match for compound tech tokens like "roc-auc" or "fastapi"
      let effectiveFreq = freq;
      if (effectiveFreq === 0 && term.length >= 4) {
        for (const key of Object.keys(di.tf)) {
          if (key.includes(term)) {
            effectiveFreq += 0.5;
            break;
          }
        }
      }
      if (effectiveFreq <= 0 && !isTitle) return;

      const df = INDEX.df[term] ?? 1;
      const idf = Math.log(1 + (INDEX.N - df + 0.5) / (df + 0.5));
      const tfNorm =
        (effectiveFreq * (K1 + 1)) /
        (effectiveFreq + K1 * (1 - B + B * (di.length / Math.max(1, INDEX.avgdl))));
      const titleBoost = isTitle ? 1.55 : 1.0;

      score += qWeight * idf * tfNorm * titleBoost;
      if (baseTokens.includes(term)) directMatches.push(term);
      else synonymMatches.push(term);
    });

    if (score > 0.05) {
      const allMatched = Array.from(new Set([...directMatches, ...synonymMatches.slice(0, 4)]));
      const explanationParts: string[] = [];
      if (directMatches.length > 0) {
        explanationParts.push(`Direct terms: ${directMatches.join(", ")}`);
      }
      if (synonymMatches.length > 0) {
        explanationParts.push(`Domain expansion: ${synonymMatches.slice(0, 4).join(", ")}`);
      }

      results.push({
        doc,
        score: 0,
        rawScore: score,
        matchedTerms: allMatched,
        expandedTerms: synonymMatches.slice(0, 4),
        explanation: explanationParts.join(" · "),
        backend: "tier1-bm25",
      });
    }
  });

  results.sort((a, b) => b.rawScore - a.rawScore);
  const maxRaw = results[0]?.rawScore ?? 1;
  return results.slice(0, limit).map((r) => ({
    ...r,
    score: Math.min(0.99, Math.max(0.12, r.rawScore / Math.max(maxRaw, 0.001))),
  }));
}

export function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0;
  let magA = 0;
  let magB = 0;
  const len = Math.min(a.length, b.length);
  for (let i = 0; i < len; i++) {
    dot += a[i] * b[i];
    magA += a[i] * a[i];
    magB += b[i] * b[i];
  }
  if (magA === 0 || magB === 0) return 0;
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

export function rankByEmbeddings(
  queryVec: number[],
  docVecs: Record<string, number[]>,
  limit = 6
): SearchResult[] {
  const scored: SearchResult[] = CORPUS.map((doc) => {
    const vec = docVecs[doc.id];
    const sim = vec ? Math.max(0, cosineSimilarity(queryVec, vec)) : 0;
    return {
      doc,
      score: sim,
      rawScore: sim,
      matchedTerms: doc.tags.slice(0, 3),
      expandedTerms: [],
      explanation: `Cosine similarity (${sim.toFixed(3)}) from Xenova/all-MiniLM-L6-v2`,
      backend: "tier2-neural",
    };
  });
  return scored.sort((a, b) => b.rawScore - a.rawScore).slice(0, limit);
}

/**
 * Returns query intent classification for the Embedding Lab explorer.
 */
export function classifyQueryIntent(query: string): {
  intent: string;
  confidence: number;
  method: string;
} {
  const results = tier1Search(query, 3);
  if (results.length === 0) {
    return { intent: "GENERAL INQUIRY", confidence: 0.25, method: "No direct lexical match — try domain keywords" };
  }
  const top = results[0];
  const intentMap: Record<IndexedDoc["kind"], string> = {
    project: "PROJECT DEEP-DIVE",
    skill: "TECHNICAL STACK LOOKUP",
    experience: "EXPERIENCE & IMPACT",
    lab: "INTERACTIVE ML EXPERIMENT",
    education: "ACADEMIC CREDENTIALS",
    certification: "CERTIFICATIONS & COURSEWORK",
  };
  const ratio = results.length > 1 ? top.rawScore / (top.rawScore + results[1].rawScore) : 0.85;
  return {
    intent: intentMap[top.doc.kind],
    confidence: Math.min(0.95, Math.max(0.35, ratio)),
    method: `Tier 1 BM25/TF-IDF lexical match against ${CORPUS.length} indexed portfolio entities`,
  };
}
