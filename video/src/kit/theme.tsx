import { createContext, useContext } from "react";
import { loadFont as loadInstrument } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as loadJetBrains } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { COLORS, FONTS } from "../lib/theme";

const spaceGrotesk = loadSpaceGrotesk("normal", { weights: ["500", "700"], subsets: ["latin"] });
const instrument = loadInstrument("normal", { weights: ["400"], subsets: ["latin"] });
const jetbrains = loadJetBrains("normal", { weights: ["500", "700"], subsets: ["latin"] });

/**
 * Colour keys deliberately mirror lib/theme COLORS, so a scene migrates by
 * swapping `COLORS` for `useTheme().colors`. All values must be 6-digit hex:
 * scenes append 2-digit alpha suffixes (`${c.accent}33`).
 */
export type ThemeColors = { [K in keyof typeof COLORS]: string } & {
  secondary: string;
};

export type BackdropVariant =
  | "glow-dots"
  | "aurora"
  | "blueprint"
  | "scanlines"
  | "paper"
  | "synth"
  | "mesh"
  | "particles";

export type TransitionName =
  | "slide-left"
  | "slide-up"
  | "slide-right"
  | "slide-down"
  | "wipe"
  | "flip"
  | "clock"
  | "iris"
  | "fade"
  | "zoom"
  | "whip"
  | "blur"
  | "glitch";

export type Theme = {
  name: string;
  colors: ThemeColors;
  fonts: {
    /** Headlines and big numbers. */
    display: string;
    /** Weight to use with `display`. Serif display faces only ship 400. */
    displayWeight: number;
    /** Letter spacing (px at 100px) for display text. */
    displayTracking: number;
    body: string;
    mono: string;
  };
  backdrop: BackdropVariant;
  /** Default cut when a segment doesn't name one. */
  cut: TransitionName;
  /** Corner radius for cards and windows. */
  radius: number;
  /** "dark" themes get light captions; "light" themes keep them, outlined. */
  mode: "dark" | "light";
};

const base = COLORS;

export const THEMES = {
  /** The original look: near-black, orange + cyan, drifting dot grid. */
  ember: {
    name: "ember",
    colors: { ...base, secondary: base.cyan },
    fonts: { display: FONTS.sans, displayWeight: 800, displayTracking: -2, body: FONTS.sans, mono: FONTS.mono },
    backdrop: "glow-dots",
    cut: "slide-left",
    radius: 32,
    mode: "dark",
  },
  /** Deep navy with teal and violet light bands. Calm, premium. */
  aurora: {
    name: "aurora",
    colors: {
      ...base,
      bg: "#060a18",
      bgRaised: "#0f1630",
      textPrimary: "#eef2ff",
      textMuted: "#8b93b8",
      textDim: "#3a4266",
      accent: "#2dd4bf",
      accentSoft: "#5eead4",
      secondary: "#a78bfa",
      purple: "#a78bfa",
      codeBg: "#0a1024",
      codeBorder: "#232c52",
    },
    fonts: { display: FONTS.sans, displayWeight: 800, displayTracking: -2.5, body: FONTS.sans, mono: FONTS.mono },
    backdrop: "aurora",
    cut: "blur",
    radius: 36,
    mode: "dark",
  },
  /** Technical drawing: navy, cyan grid, amber marks. Good for architecture. */
  blueprint: {
    name: "blueprint",
    colors: {
      ...base,
      bg: "#05121f",
      bgRaised: "#0b2034",
      textPrimary: "#e6f4ff",
      textMuted: "#7fa3bf",
      textDim: "#2c4a63",
      accent: "#38bdf8",
      accentSoft: "#7dd3fc",
      secondary: "#fbbf24",
      yellow: "#fbbf24",
      codeBg: "#071827",
      codeBorder: "#1d3a54",
    },
    fonts: { display: spaceGrotesk.fontFamily, displayWeight: 700, displayTracking: -2, body: FONTS.sans, mono: FONTS.mono },
    backdrop: "blueprint",
    cut: "wipe",
    radius: 14,
    mode: "dark",
  },
  /** Green phosphor CRT. Security, shells, hacker energy. */
  terminal: {
    name: "terminal",
    colors: {
      ...base,
      bg: "#020502",
      bgRaised: "#0a120b",
      textPrimary: "#e8ffe9",
      textMuted: "#6f9a74",
      textDim: "#264a2b",
      accent: "#4ade80",
      accentSoft: "#86efac",
      secondary: "#f43f5e",
      green: "#4ade80",
      red: "#f43f5e",
      codeBg: "#050b06",
      codeBorder: "#1b3320",
    },
    fonts: { display: jetbrains.fontFamily, displayWeight: 700, displayTracking: -3, body: FONTS.sans, mono: jetbrains.fontFamily },
    backdrop: "scanlines",
    cut: "glitch",
    radius: 18,
    mode: "dark",
  },
  /** Light editorial: warm paper, ink, red pen. Stands out in a dark feed. */
  paper: {
    name: "paper",
    colors: {
      ...base,
      bg: "#f3efe6",
      bgRaised: "#fffdf8",
      textPrimary: "#16130f",
      textMuted: "#6d665a",
      textDim: "#c9c1b0",
      accent: "#e11d48",
      accentSoft: "#fb7185",
      secondary: "#2563eb",
      green: "#15803d",
      red: "#dc2626",
      yellow: "#ca8a04",
      purple: "#7c3aed",
      cyan: "#0891b2",
      codeBg: "#1c1917",
      codeBorder: "#d8d0bf",
    },
    fonts: { display: instrument.fontFamily, displayWeight: 400, displayTracking: -1, body: FONTS.sans, mono: FONTS.mono },
    backdrop: "paper",
    cut: "whip",
    radius: 22,
    mode: "light",
  },
  /** Synthwave floor grid, pink + cyan. Launches, hype, model releases. */
  synth: {
    name: "synth",
    colors: {
      ...base,
      bg: "#0b0516",
      bgRaised: "#170c2b",
      textPrimary: "#fdf4ff",
      textMuted: "#a58bbf",
      textDim: "#432a5e",
      accent: "#f472b6",
      accentSoft: "#f9a8d4",
      secondary: "#22d3ee",
      purple: "#c084fc",
      codeBg: "#10071f",
      codeBorder: "#36204f",
    },
    fonts: { display: spaceGrotesk.fontFamily, displayWeight: 700, displayTracking: -3, body: FONTS.sans, mono: FONTS.mono },
    backdrop: "synth",
    cut: "zoom",
    radius: 28,
    mode: "dark",
  },
  /** Soft colour mesh with grain. Modern SaaS / product feel. */
  mesh: {
    name: "mesh",
    colors: {
      ...base,
      bg: "#08080f",
      bgRaised: "#13131f",
      textPrimary: "#f6f6ff",
      textMuted: "#8e8eab",
      textDim: "#383850",
      accent: "#818cf8",
      accentSoft: "#a5b4fc",
      secondary: "#fb7185",
      codeBg: "#0c0c16",
      codeBorder: "#2a2a40",
    },
    fonts: { display: FONTS.sans, displayWeight: 800, displayTracking: -3, body: FONTS.sans, mono: FONTS.mono },
    backdrop: "mesh",
    cut: "blur",
    radius: 40,
    mode: "dark",
  },
} satisfies Record<string, Theme>;

export type ThemeName = keyof typeof THEMES;

const ThemeContext = createContext<Theme>(THEMES.ember);

export const ThemeProvider: React.FC<{
  theme: ThemeName | Theme;
  children: React.ReactNode;
}> = ({ theme, children }) => (
  <ThemeContext.Provider value={typeof theme === "string" ? THEMES[theme] : theme}>
    {children}
  </ThemeContext.Provider>
);

/** Current theme. Outside a provider this is `ember`, i.e. the legacy COLORS. */
export const useTheme = (): Theme => useContext(ThemeContext);

/** Raised card surface used by most scenes. */
export const surface = (t: Theme, tint?: string): React.CSSProperties => ({
  background: tint
    ? `linear-gradient(160deg, ${tint}26 0%, ${t.colors.bgRaised} 65%)`
    : `${t.colors.bgRaised}e6`,
  border: `2px solid ${tint ? `${tint}aa` : t.colors.codeBorder}`,
  borderRadius: t.radius,
  boxShadow:
    t.mode === "light"
      ? "0 18px 40px rgba(40,30,10,0.12), 0 2px 6px rgba(40,30,10,0.08)"
      : "0 24px 60px rgba(0,0,0,0.45)",
});

/** Legacy-shaped font map for migrated scenes: `sans` is the body face. */
export const useFonts = () => {
  const t = useTheme();
  return { sans: t.fonts.body, mono: t.fonts.mono, display: t.fonts.display };
};
