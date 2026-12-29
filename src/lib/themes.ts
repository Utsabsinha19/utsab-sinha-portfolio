export type ThemeId = "amber" | "green" | "cyan" | "violet" | "light";

export type ThemeConfig = {
  id: ThemeId;
  label: string;
  description: string;
  isDark: boolean;
  bg: string;
  bgSecondary: string;
  surface: string;
  surfaceElevated: string;
  ink: string;
  ink2: string;
  ink3: string;
  primary: string;
  secondary: string;
  accent: string;
  border: string;
  borderAccent: string;
  glowRgba: string;
  // 3D palette
  nodeCore: string;
  nodeProject: string;
  nodeSkill: string;
  nodeExp: string;
  nodeEdu: string;
  edge: string;
  edgeActive: string;
  particle: string;
  bloomIntensity: number;
};

export const THEMES: Record<ThemeId, ThemeConfig> = {
  amber: {
    id: "amber",
    label: "Solar Amber",
    description: "Warm amber & solar gold CRT research deck",
    isDark: true,
    bg: "#07080A",
    bgSecondary: "#0C0E12",
    surface: "#111318",
    surfaceElevated: "#171A22",
    ink: "#FAF6EE",
    ink2: "#D4CFC4",
    ink3: "#8E8A80",
    primary: "#F59E0B",
    secondary: "#FBBF24",
    accent: "#F97316",
    border: "rgba(245, 158, 11, 0.20)",
    borderAccent: "rgba(249, 115, 22, 0.55)",
    glowRgba: "rgba(245, 158, 11, 0.16)",
    nodeCore: "#FBBF24",
    nodeProject: "#F59E0B",
    nodeSkill: "#F97316",
    nodeExp: "#D97706",
    nodeEdu: "#FDE68A",
    edge: "#78350F",
    edgeActive: "#FBBF24",
    particle: "#F59E0B",
    bloomIntensity: 0.42,
  },
  green: {
    id: "green",
    label: "Phosphor Green",
    description: "Classic VT100 terminal phosphor matrix",
    isDark: true,
    bg: "#040806",
    bgSecondary: "#070D0A",
    surface: "#0B130F",
    surfaceElevated: "#101B15",
    ink: "#ECFEF3",
    ink2: "#B8D9C5",
    ink3: "#6E927C",
    primary: "#10B981",
    secondary: "#34D399",
    accent: "#22C55E",
    border: "rgba(16, 185, 129, 0.22)",
    borderAccent: "rgba(52, 211, 153, 0.58)",
    glowRgba: "rgba(16, 185, 129, 0.16)",
    nodeCore: "#34D399",
    nodeProject: "#10B981",
    nodeSkill: "#22C55E",
    nodeExp: "#059669",
    nodeEdu: "#A7F3D0",
    edge: "#064E3B",
    edgeActive: "#34D399",
    particle: "#10B981",
    bloomIntensity: 0.48,
  },
  cyan: {
    id: "cyan",
    label: "Cyber Cyan",
    description: "High-precision latent lab telemetry",
    isDark: true,
    bg: "#05090F",
    bgSecondary: "#080F18",
    surface: "#0C1521",
    surfaceElevated: "#121E2F",
    ink: "#F0F9FF",
    ink2: "#BBD3E5",
    ink3: "#728EA6",
    primary: "#06B6D4",
    secondary: "#22D3EE",
    accent: "#3B82F6",
    border: "rgba(6, 182, 212, 0.22)",
    borderAccent: "rgba(34, 211, 238, 0.55)",
    glowRgba: "rgba(6, 182, 212, 0.16)",
    nodeCore: "#22D3EE",
    nodeProject: "#06B6D4",
    nodeSkill: "#3B82F6",
    nodeExp: "#0284C7",
    nodeEdu: "#BAE6FD",
    edge: "#164E63",
    edgeActive: "#22D3EE",
    particle: "#06B6D4",
    bloomIntensity: 0.42,
  },
  violet: {
    id: "violet",
    label: "Deep Neural",
    description: "Neural manifold ultraviolet palette",
    isDark: true,
    bg: "#08060F",
    bgSecondary: "#0D0A18",
    surface: "#130F21",
    surfaceElevated: "#1B152E",
    ink: "#F6F3FF",
    ink2: "#CFC5EB",
    ink3: "#897DA8",
    primary: "#8B5CF6",
    secondary: "#A78BFA",
    accent: "#EC4899",
    border: "rgba(139, 92, 246, 0.24)",
    borderAccent: "rgba(167, 139, 250, 0.58)",
    glowRgba: "rgba(139, 92, 246, 0.18)",
    nodeCore: "#C4B5FD",
    nodeProject: "#8B5CF6",
    nodeSkill: "#EC4899",
    nodeExp: "#7C3AED",
    nodeEdu: "#DDD6FE",
    edge: "#3B0764",
    edgeActive: "#C4B5FD",
    particle: "#8B5CF6",
    bloomIntensity: 0.46,
  },
  light: {
    id: "light",
    label: "Editorial Light",
    description: "Daylight high-contrast technical paper",
    isDark: false,
    bg: "#F8F6F1",
    bgSecondary: "#F1ECE2",
    surface: "#FFFFFF",
    surfaceElevated: "#FAF8F4",
    ink: "#161513",
    ink2: "#3F3D37",
    ink3: "#6E6A61",
    primary: "#B45309",
    secondary: "#D97706",
    accent: "#C2410C",
    border: "rgba(180, 83, 9, 0.22)",
    borderAccent: "rgba(194, 65, 12, 0.55)",
    glowRgba: "rgba(217, 119, 6, 0.10)",
    nodeCore: "#B45309",
    nodeProject: "#D97706",
    nodeSkill: "#C2410C",
    nodeExp: "#92400E",
    nodeEdu: "#451A03",
    edge: "#D6CBB8",
    edgeActive: "#B45309",
    particle: "#B45309",
    bloomIntensity: 0.08,
  },
};

export const THEME_IDS = Object.keys(THEMES) as ThemeId[];

export function isThemeId(value: string): value is ThemeId {
  return value in THEMES;
}
