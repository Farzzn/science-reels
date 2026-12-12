import { loadFont as loadBarlowCondensed } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadSymbols } from "@remotion/google-fonts/NotoSansSymbols2";
import { interpolate } from "remotion";

const displayFont = loadBarlowCondensed("normal", {
  weights: ["700", "800", "900"],
  subsets: ["latin", "latin-ext"],
});
const interFont = loadInter("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin", "latin-ext"],
});
const monoFont = loadMono("normal", {
  weights: ["400", "700", "800"],
  subsets: ["latin", "latin-ext"],
});
const symbolsFont = loadSymbols("normal", {
  weights: ["400"],
  subsets: ["math", "symbols"],
});

export const DISPLAY = `${displayFont.fontFamily}, ${interFont.fontFamily}, sans-serif`;
export const INTER = `${interFont.fontFamily}, ${symbolsFont.fontFamily}, sans-serif`;
export const MONO = `${monoFont.fontFamily}, ${symbolsFont.fontFamily}, monospace`;

export const CHANNEL_CONFIG = {
  brandName: "Hostile Earth",
  handle: "@hostileearth",
  // Primary & backup Hostile Earth storyteller voices (never use 'Kore' — reserved for science-reels)
  defaultVoice: "en-us-storyteller-13",
  fallbackVoice: "en-us-storyteller-9",
  // Keep empty (or a tiny static <=4-word tag) per Gemini 3.8 TTS docs to eliminate pitch/speaker drift across chapters
  defaultStyle: "",
};

export const FPS = 30;
export const W = 1920;
export const H = 1080;

// Atmospheric Graphic-Novel Noir palette (distinct from physics neon cyan/gold)
export const SC = {
  bg0: "#050b12",
  bg1: "#0a1724",
  bone: "#f0ece2",
  amber: "#ffaa22",
  crimson: "#e63946",
  emerald: "#38d996",
  teal: "#2ec4b6",
  slate: "#8ba0b4",
  dim: "#5f758c",
  panel: "rgba(6, 17, 26, 0.88)",
  panelBorder: "rgba(240, 236, 226, 0.18)",
  grid: "rgba(139, 160, 180, 0.08)",
};

export type BiomeId =
  | "deep-ocean"
  | "polar-ice"
  | "cave-abyss"
  | "jungle-night"
  | "historic-sea";

export interface BiomeConfig {
  id: BiomeId;
  label: string;
  bgTop: string;
  bgMid: string;
  bgBot: string;
  rayColor: string;
  particleColor: string;
  particleMode: "snow" | "drift" | "spores" | "rain";
  accent: string;
  wash: string;
}

export const BIOMES: Record<BiomeId, BiomeConfig> = {
  "deep-ocean": {
    id: "deep-ocean",
    label: "ABYSSAL OCEAN",
    bgTop: "#082436",
    bgMid: "#051421",
    bgBot: "#02060b",
    rayColor: "#48cae4",
    particleColor: "#bde8f5",
    particleMode: "drift",
    accent: SC.teal,
    wash: "rgba(5, 22, 34, 0.24)",
  },
  "polar-ice": {
    id: "polar-ice",
    label: "POLAR FRONT",
    bgTop: "#13293d",
    bgMid: "#091826",
    bgBot: "#03080e",
    rayColor: "#a9d6e5",
    particleColor: "#eef6fb",
    particleMode: "snow",
    accent: "#72b7d4",
    wash: "rgba(10, 26, 40, 0.22)",
  },
  "cave-abyss": {
    id: "cave-abyss",
    label: "SUBTERRANEAN CAVE",
    bgTop: "#161210",
    bgMid: "#0c0a09",
    bgBot: "#030304",
    rayColor: "#ffaa22",
    particleColor: "#d9cfc1",
    particleMode: "drift",
    accent: SC.amber,
    wash: "rgba(14, 10, 8, 0.26)",
  },
  "jungle-night": {
    id: "jungle-night",
    label: "NOCTURNAL CANOPY",
    bgTop: "#0c1f19",
    bgMid: "#06120e",
    bgBot: "#020705",
    rayColor: "#52b788",
    particleColor: "#b7e4c7",
    particleMode: "spores",
    accent: SC.emerald,
    wash: "rgba(6, 20, 14, 0.25)",
  },
  "historic-sea": {
    id: "historic-sea",
    label: "OPEN WATER ARCHIVE",
    bgTop: "#14202b",
    bgMid: "#0a1118",
    bgBot: "#04070b",
    rayColor: "#c9b38c",
    particleColor: "#e6dcc8",
    particleMode: "rain",
    accent: "#d4a359",
    wash: "rgba(12, 18, 26, 0.26)",
  },
};

export const glow = (color: string, px = 16) =>
  `0 0 ${px}px ${color}, 0 0 ${px * 2.2}px ${color}55`;

export const svgGlow = (color: string, px = 6) =>
  `drop-shadow(0 0 ${px}px ${color}) drop-shadow(0 0 ${px * 2.4}px ${color}66)`;

// ES2015-safe helpers (never use String.prototype.padStart or Array/String.includes inside src/)
export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const easeOutCubic = (t: number): number => {
  const u = 1 - clamp01(t);
  return 1 - u * u * u;
};

export const easeInOutCubic = (t: number): number => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

export const pad2 = (n: number): string => {
  const v = Math.floor(Math.abs(n));
  return v < 10 ? `0${v}` : `${v}`;
};

export const hasSubstr = (text: string, sub: string): boolean =>
  text.indexOf(sub) !== -1;

export const ramp = (
  frame: number,
  start: number,
  end: number,
  fromVal = 0,
  toVal = 1,
): number => {
  const hi = Math.max(start + 1, end);
  return interpolate(frame, [start, hi], [fromVal, toVal], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};

export const fadeWindow = (
  frame: number,
  inStart: number,
  inEnd: number,
  outStart?: number,
  outEnd?: number,
): number => {
  const a = Math.max(inStart + 1, inEnd);
  const enter = interpolate(frame, [inStart, a], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (outStart == null || outEnd == null) return enter;
  const o0 = Math.max(a + 1, outStart);
  const o1 = Math.max(o0 + 1, outEnd);
  const leave = interpolate(frame, [o0, o1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return Math.min(enter, leave);
};
