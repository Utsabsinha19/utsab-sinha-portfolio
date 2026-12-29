import {
  aiStack,
  certifications,
  education,
  experience,
  labExperiments,
  profile,
  projects,
} from "./data";

export type NodeCategory = "core" | "project" | "skill" | "experience" | "education" | "lab";

export type GraphNode = {
  id: string;
  label: string;
  shortLabel: string;
  category: NodeCategory;
  position: [number, number, number];
  radius: number;
  command: string;
  metric: string;
  summary: string;
  entityId?: string;
};

export type GraphEdge = {
  id: string;
  source: string;
  target: string;
  weight: number;
};

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

function buildGraph(): { nodes: GraphNode[]; edges: GraphEdge[]; nodeMap: Record<string, GraphNode>; adjacency: Record<string, string[]> } {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];

  // CORE NODE
  nodes.push({
    id: "core:utsab",
    label: profile.name,
    shortLabel: "UTSAB.OS",
    category: "core",
    position: [0, 0, 0],
    radius: 0.62,
    command: "whoami",
    metric: `CGPA ${profile.cgpa}`,
    summary: profile.positioning,
  });

  // PROJECT CLUSTER — foreground equatorial ring for instant legibility
  projects.forEach((p, idx) => {
    const angle = (idx / projects.length) * Math.PI * 2 - Math.PI / 2;
    const r = 3.25;
    const y = Math.sin(idx * 1.4) * 0.65;
    nodes.push({
      id: `project:${p.id}`,
      label: p.title,
      shortLabel: p.shortTitle,
      category: "project",
      position: [Math.cos(angle) * r, y, Math.sin(angle) * r],
      radius: 0.34,
      command: `cat ${p.id}`,
      metric: p.metrics[0]?.value ?? p.year,
      summary: p.subtitle,
      entityId: p.id,
    });
    edges.push({
      id: `e:core-project-${p.id}`,
      source: "core:utsab",
      target: `project:${p.id}`,
      weight: 0.9,
    });
  });

  // SKILL NODES — mid-outer elevated ring
  aiStack.forEach((s, idx) => {
    const angle = (idx / aiStack.length) * Math.PI * 2 + Math.PI / 6;
    const r = 5.1;
    const y = (idx % 2 === 0 ? 1 : -1) * 1.15;
    nodes.push({
      id: `skill:${s.id}`,
      label: s.label,
      shortLabel: s.id.toUpperCase(),
      category: "skill",
      position: [Math.cos(angle) * r, y, Math.sin(angle) * r],
      radius: 0.24,
      command: `skills`,
      metric: `${s.technologies.length} tools`,
      summary: s.short,
      entityId: s.id,
    });
    s.relatedProjects.forEach((projId) => {
      edges.push({
        id: `e:skill-${s.id}-proj-${projId}`,
        source: `skill:${s.id}`,
        target: `project:${projId}`,
        weight: 0.65,
      });
    });
  });

  // EXPERIENCE NODES — upper & lower orbit
  experience.forEach((e, idx) => {
    const angle = idx * GOLDEN_ANGLE + 0.5;
    const r = 6.2;
    const y = idx % 2 === 0 ? 2.15 : -1.95;
    nodes.push({
      id: `exp:${e.id}`,
      label: `${e.title} — ${e.org}`,
      shortLabel: e.org.split(/[—(]/)[0].trim().slice(0, 14),
      category: "experience",
      position: [Math.cos(angle) * r, y, Math.sin(angle) * r],
      radius: 0.21,
      command: "exp",
      metric: e.year,
      summary: e.period,
      entityId: e.id,
    });
    edges.push({
      id: `e:core-exp-${e.id}`,
      source: "core:utsab",
      target: `exp:${e.id}`,
      weight: 0.35,
    });
  });

  // Connect FlyRank -> embeddings/genai, Twidix -> devops/data, Bluestock -> data/ml
  edges.push(
    { id: "e:exp-flyrank-genai", source: "exp:flyrank", target: "skill:genai", weight: 0.8 },
    { id: "e:exp-twidix-data", source: "exp:twidix", target: "skill:data", weight: 0.6 },
    { id: "e:exp-twidix-devops", source: "exp:twidix", target: "skill:devops", weight: 0.6 },
    { id: "e:exp-bluestock-ml", source: "exp:bluestock", target: "skill:ml", weight: 0.55 },
    { id: "e:exp-bluestock-data", source: "exp:bluestock", target: "skill:data", weight: 0.6 }
  );

  // EDUCATION & CERTIFICATIONS cluster (compact outer constellation)
  nodes.push({
    id: "edu:uem",
    label: education[0].degree,
    shortLabel: "UEM Jaipur",
    category: "education",
    position: [-5.8, -2.5, -3.2],
    radius: 0.23,
    command: "edu",
    metric: `CGPA ${profile.cgpa}`,
    summary: `${education[0].institution} (${education[0].period})`,
  });
  nodes.push({
    id: "edu:certs",
    label: `${certifications.length} Certifications & Coursework`,
    shortLabel: "Certifications",
    category: "education",
    position: [5.9, -2.4, -3.1],
    radius: 0.21,
    command: "certs",
    metric: `${certifications.length} records`,
    summary: "IBM, Google, DeepLearning.AI, Deloitte, J.P. Morgan, BA & more",
  });
  edges.push(
    { id: "e:core-edu", source: "core:utsab", target: "edu:uem", weight: 0.4 },
    { id: "e:core-certs", source: "core:utsab", target: "edu:certs", weight: 0.4 },
    { id: "e:edu-certs", source: "edu:uem", target: "edu:certs", weight: 0.35 }
  );

  // LAB NODES tucked near their parent projects/skills
  const labAnchors: Record<string, string> = {
    stylize: "project:antar-ai",
    sentiment: "project:brand-intelligence",
    "face-scan": "project:genauth-ai",
    embeddings: "skill:genai",
    booking: "project:booking-prediction",
  };
  labExperiments.forEach((lab, idx) => {
    const anchor = nodes.find((n) => n.id === labAnchors[lab.cliName]);
    const base = anchor ? anchor.position : [0, 2, 0];
    const angle = idx * 1.25;
    nodes.push({
      id: `lab:${lab.cliName}`,
      label: lab.title,
      shortLabel: `lab/${lab.cliName}`,
      category: "lab",
      position: [base[0] + Math.cos(angle) * 1.15, base[1] + 0.95, base[2] + Math.sin(angle) * 1.15],
      radius: 0.14,
      command: `run ${lab.cliName}`,
      metric: lab.executionMode === "simulator" ? "SIM" : "LIVE",
      summary: lab.description,
      entityId: lab.cliName,
    });
    if (anchor) {
      edges.push({
        id: `e:lab-${lab.cliName}`,
        source: anchor.id,
        target: `lab:${lab.cliName}`,
        weight: 0.55,
      });
    }
  });

  const nodeMap: Record<string, GraphNode> = {};
  const adjacency: Record<string, string[]> = {};
  nodes.forEach((n) => {
    nodeMap[n.id] = n;
    adjacency[n.id] = [];
  });
  edges.forEach((e) => {
    if (adjacency[e.source]) adjacency[e.source].push(e.target);
    if (adjacency[e.target]) adjacency[e.target].push(e.source);
  });

  return { nodes, edges, nodeMap, adjacency };
}

export const LATENT_GRAPH = buildGraph();
