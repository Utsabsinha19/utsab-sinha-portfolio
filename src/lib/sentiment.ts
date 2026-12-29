export type TokenContribution = {
  word: string;
  weight: number;
  label: "POS" | "NEG" | "NEU" | "NEGATED" | "INTENS";
};

export type SentimentResult = {
  compound: number; // -1..+1
  positiveShare: number;
  neutralShare: number;
  negativeShare: number;
  label: "POSITIVE" | "NEUTRAL" | "NEGATIVE";
  riskTier: "LOW SIGNAL RISK" | "MONITOR" | "HIGH COMPLAINT RISK";
  tokens: TokenContribution[];
  methodNote: string;
};

const LEXICON: Record<string, number> = {
  // Positive
  good: 0.55,
  great: 0.78,
  excellent: 0.9,
  amazing: 0.88,
  awesome: 0.85,
  incredible: 0.9,
  fantastic: 0.88,
  love: 0.82,
  loved: 0.82,
  best: 0.85,
  fast: 0.55,
  clean: 0.55,
  smooth: 0.62,
  reliable: 0.7,
  helpful: 0.68,
  intuitive: 0.65,
  exceeded: 0.82,
  impressive: 0.78,
  happy: 0.72,
  satisfied: 0.68,
  recommend: 0.72,
  solid: 0.52,
  strong: 0.55,
  innovative: 0.7,
  seamless: 0.74,
  solved: 0.6,
  accurate: 0.65,
  responsive: 0.6,
  efficient: 0.65,
  wonderful: 0.86,
  perfect: 0.92,
  boost: 0.6,
  success: 0.72,
  launched: 0.42,
  easy: 0.5,
  clear: 0.45,
  // Negative
  bad: -0.62,
  poor: -0.68,
  terrible: -0.92,
  awful: -0.9,
  horrible: -0.92,
  worst: -0.94,
  hate: -0.88,
  slow: -0.6,
  broken: -0.82,
  bug: -0.65,
  bugs: -0.68,
  crash: -0.82,
  crashed: -0.84,
  delay: -0.58,
  delayed: -0.6,
  cancelled: -0.72,
  canceled: -0.72,
  refund: -0.55,
  complaint: -0.72,
  issue: -0.45,
  issues: -0.48,
  failed: -0.8,
  fail: -0.76,
  error: -0.58,
  confusing: -0.55,
  risk: -0.5,
  expensive: -0.45,
  frustrating: -0.78,
  annoying: -0.65,
  unusable: -0.88,
  disappointed: -0.74,
  disappointing: -0.74,
  outage: -0.82,
  problem: -0.52,
  rude: -0.78,
  missing: -0.48,
  lag: -0.58,
  laggy: -0.6,
  ugly: -0.62,
};

const NEGATIONS = new Set(["not", "no", "never", "hardly", "barely", "isnt", "wasnt", "dont", "didnt", "cant", "wont"]);
const INTENSIFIERS: Record<string, number> = {
  very: 1.35,
  extremely: 1.5,
  really: 1.25,
  super: 1.35,
  incredibly: 1.45,
  absolutely: 1.4,
  slightly: 0.65,
  somewhat: 0.72,
  barely: 0.45,
};

export function analyzeLexicalSentiment(input: string): SentimentResult {
  const rawTokens = input
    .toLowerCase()
    .replace(/['’]/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

  let sum = 0;
  let posAbs = 0;
  let negAbs = 0;
  let neuCount = 0;
  const tokens: TokenContribution[] = [];

  for (let i = 0; i < rawTokens.length; i++) {
    const word = rawTokens[i];
    const prev1 = rawTokens[i - 1] ?? "";
    const prev2 = rawTokens[i - 2] ?? "";

    if (word in INTENSIFIERS) {
      tokens.push({ word, weight: 0, label: "INTENS" });
      continue;
    }

    const base = LEXICON[word];
    if (base === undefined) {
      neuCount++;
      tokens.push({ word, weight: 0, label: "NEU" });
      continue;
    }

    let mult = 1;
    let negated = false;
    if (NEGATIONS.has(prev1) || NEGATIONS.has(prev2)) {
      mult *= -0.8;
      negated = true;
    }
    if (prev1 in INTENSIFIERS) mult *= INTENSIFIERS[prev1];
    else if (prev2 in INTENSIFIERS) mult *= INTENSIFIERS[prev2];

    const score = Math.max(-1, Math.min(1, base * mult));
    sum += score;
    if (score > 0) posAbs += score;
    else if (score < 0) negAbs += Math.abs(score);

    tokens.push({
      word,
      weight: Number(score.toFixed(2)),
      label: negated ? "NEGATED" : score > 0 ? "POS" : "NEG",
    });
  }

  // VADER-style normalization: x / sqrt(x^2 + alpha)
  const alpha = 1.6;
  const compound = rawTokens.length === 0 ? 0 : sum / Math.sqrt(sum * sum + alpha);
  const totalMag = posAbs + negAbs + neuCount * 0.22;
  const positiveShare = totalMag > 0 ? Math.round((posAbs / totalMag) * 100) : 0;
  const negativeShare = totalMag > 0 ? Math.round((negAbs / totalMag) * 100) : 0;
  const neutralShare = Math.max(0, 100 - positiveShare - negativeShare);

  const label = compound > 0.14 ? "POSITIVE" : compound < -0.14 ? "NEGATIVE" : "NEUTRAL";
  const riskTier =
    label === "NEGATIVE"
      ? "HIGH COMPLAINT RISK"
      : label === "POSITIVE"
      ? "LOW SIGNAL RISK"
      : "MONITOR";

  return {
    compound: Number(compound.toFixed(2)),
    positiveShare,
    neutralShare,
    negativeShare,
    label,
    riskTier,
    tokens,
    methodNote: "Browser lexical heuristic (~75 terms, negation & intensifier rules). Not full Python VADER/TextBlob or an LLM.",
  };
}
