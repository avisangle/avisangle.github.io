// Paper-collage primitives, ported from ~/AI/ai-news-hindi/video/src/samples/s3-bihar-policy/paper.tsx (D-STYLE-02).
import { Easing, useCurrentFrame } from "remotion";
import { loadFont as loadKalam } from "@remotion/google-fonts/Kalam";
import { loadFont as loadDMSerif } from "@remotion/google-fonts/DMSerifDisplay";
import { loadFont as loadNotoSerif } from "@remotion/google-fonts/NotoSerif";
import { loadFont as loadElite } from "@remotion/google-fonts/SpecialElite";
import { FPS } from "./cues";

export const HAND = loadKalam("normal", { weights: ["400", "700"], subsets: ["latin"] }).fontFamily;
export const HEAD = loadDMSerif("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
export const SERIF = loadNotoSerif("normal", { weights: ["700", "800"], subsets: ["latin"] }).fontFamily;
export const PRINT = loadElite("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;

export const INK = "#1f1b16";
export const RED = "#cf2a2a";
export const BLUE_INK = "#1f3f8c";
export const PAPER = "#fbf7ee";
export const NEWSPRINT = "#efe8d8";
export const HILITE = "#ffd93b";

export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IO = Easing.bezier(0.65, 0, 0.35, 1);
export const EASE_IN = Easing.bezier(0.7, 0, 0.84, 0);

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const prog = (t: number, start: number, dur: number, ease: (x: number) => number = EASE_OUT) =>
  ease(clamp01((t - start) / dur));

/** Seconds, smooth. */
export const useT = () => useCurrentFrame() / FPS;
/** Seconds, stepped on twos (12 fps): the stop-motion clock for paper pieces. */
export const useT2 = () => (Math.floor(useCurrentFrame() / 2) * 2) / FPS;

export const rng = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/** Clip polygon with torn (jagged) edges on the sides named in `edges` (t, r, b, l). */
export const tornClip = (w: number, h: number, seed: number, edges = "tlbr", rough = 7, step = 16) => {
  const r = rng(seed);
  const pts: string[] = [];
  const j = (on: boolean) => (on ? (r() - 0.5) * 2 * rough + rough : 0);
  const push = (x: number, y: number) => pts.push(`${x.toFixed(1)}px ${y.toFixed(1)}px`);
  for (let x = 0; x < w; x += step) push(x, j(edges.includes("t")));
  for (let y = 0; y < h; y += step) push(w - j(edges.includes("r")), y);
  for (let x = w; x > 0; x -= step) push(x, h - j(edges.includes("b")));
  for (let y = h; y > 0; y -= step) push(j(edges.includes("l")), y);
  return `polygon(${pts.join(",")})`;
};

type PieceProps = {
  /** Centre in world px. */
  x: number;
  y: number;
  w: number;
  h: number;
  rot?: number;
  /** Seconds the hand starts placing it. */
  at: number;
  dur?: number;
  /** Direction it comes from, in degrees (0 = from the right, 90 = from below). */
  from?: number;
  dist?: number;
  seed?: number;
  torn?: string | false;
  bg?: string;
  /** Leaves along `exitDir` from this time. */
  exitAt?: number;
  exitDir?: number;
  shadow?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

/**
 * A paper piece placed by hand: it travels in lifted (bigger, long shadow), lands on the
 * desk, and moves on twos with a little boil while in the air.
 */
export const Piece: React.FC<PieceProps> = ({
  x,
  y,
  w,
  h,
  rot = 0,
  at,
  dur = 0.5,
  from = -120,
  dist = 1300,
  seed = 1,
  torn = "tlbr",
  bg = PAPER,
  exitAt,
  exitDir = -90,
  shadow = 1,
  style,
  children,
}) => {
  const t2 = useT2();
  if (t2 < at - 0.01) return null;
  const p = prog(t2, at, dur, EASE_OUT);
  const e = exitAt !== undefined ? prog(t2, exitAt, 0.45, EASE_IN) : 0;
  if (e >= 1) return null;
  const air = 1 - p + e;
  const r = rng(seed * 977 + Math.floor(t2 * 12));
  const boil = air > 0.02 ? 1 : 0;
  const a = (from * Math.PI) / 180;
  const ea = (exitDir * Math.PI) / 180;
  const dx = Math.cos(a) * dist * (1 - p) + Math.cos(ea) * 1500 * e + boil * (r() - 0.5) * 6;
  const dy = Math.sin(a) * dist * (1 - p) + Math.sin(ea) * 1500 * e + boil * (r() - 0.5) * 6;
  const rr = rot + (1 - p) * (seed % 2 ? 14 : -14) + e * 10 + boil * (r() - 0.5) * 1.2;
  const lift = 1 + air * 0.08;
  const sh = (4 + air * 34) * shadow;
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        height: h,
        transform: `translate(${dx}px, ${dy}px) rotate(${rr}deg) scale(${lift})`,
        filter: `drop-shadow(${sh * 0.35}px ${sh * 0.6}px ${sh * 0.7}px rgba(40,25,10,${0.18 + air * 0.12}))`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: bg,
          clipPath: torn ? tornClip(w, h, seed, torn) : undefined,
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** Semi-transparent tape strip; pops on at `at` (relative to its parent). */
export const Tape: React.FC<{ x: number; y: number; w?: number; rot?: number; at: number; seed?: number }> = ({
  x,
  y,
  w = 170,
  rot = -8,
  at,
  seed = 3,
}) => {
  const t2 = useT2();
  if (t2 < at) return null;
  const h = 54;
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        height: h,
        transform: `rotate(${rot}deg)`,
        background: "rgba(236, 226, 196, 0.78)",
        clipPath: tornClip(w, h, seed, "lr", 6, 9),
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.3)",
      }}
    />
  );
};

/** Hand-drawn loop around a box, slightly over one turn. */
export const loopPath = (w: number, h: number, seed: number) => {
  const r = rng(seed);
  const cx = w / 2;
  const cy = h / 2;
  const a0 = -2.4 + r() * 0.4;
  const turns = 1.13;
  const n = 64;
  let d = "";
  for (let i = 0; i <= n; i++) {
    const a = a0 + (i / n) * Math.PI * 2 * turns;
    const k = 1 + (r() - 0.5) * 0.03 + (i / n) * 0.07;
    const px = cx + Math.cos(a) * (w / 2) * k;
    const py = cy + Math.sin(a) * (h / 2) * k;
    d += `${i ? "L" : "M"}${px.toFixed(1)} ${py.toFixed(1)} `;
  }
  return d;
};

/** A marker stroke that draws on along its path. Coordinates are local to the box. */
export const Marker: React.FC<{
  d: string;
  x: number;
  y: number;
  w: number;
  h: number;
  at: number;
  dur?: number;
  color?: string;
  width?: number;
  rot?: number;
}> = ({ d, x, y, w, h, at, dur = 0.45, color = RED, width = 11, rot = 0 }) => {
  const t2 = useT2();
  if (t2 < at) return null;
  const p = prog(t2, at, dur, Easing.bezier(0.4, 0, 0.6, 1));
  if (p < 0.02) return null;
  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{ position: "absolute", left: x, top: y, overflow: "visible", transform: `rotate(${rot}deg)`, pointerEvents: "none" }}
    >
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - p}
        opacity={0.92}
      />
    </svg>
  );
};

/** Yellow highlighter behind inline text, sweeping left to right. */
export const Hilite: React.FC<{ at: number; dur?: number; children: React.ReactNode }> = ({ at, dur = 0.4, children }) => {
  const t2 = useT2();
  const p = prog(t2, at, dur, Easing.bezier(0.3, 0, 0.5, 1));
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <span
        style={{
          position: "absolute",
          left: -10,
          right: -10,
          top: "-14%",
          bottom: "12%",
          background: HILITE,
          mixBlendMode: "multiply",
          opacity: 0.9,
          transform: "skewX(-8deg) rotate(-1deg)",
          clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`,
          borderRadius: 6,
        }}
      />
      <span style={{ position: "relative" }}>{children}</span>
    </span>
  );
};

/** Handwriting written on left to right, on twos. */
export const Written: React.FC<{ at: number; dur?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({
  at,
  dur = 0.6,
  style,
  children,
}) => {
  const t2 = useT2();
  if (t2 < at) return null;
  const p = prog(t2, at, dur, Easing.bezier(0.3, 0.1, 0.6, 1));
  return (
    <div style={{ fontFamily: HAND, fontWeight: 700, letterSpacing: 0, whiteSpace: "nowrap", clipPath: `inset(-60% ${p >= 1 ? -15 : (1 - p) * 100}% -60% -5%)`, ...style }}>
      {children}
    </div>
  );
};

/** Rubber stamp with rough ink edges; slams down from above on `at`. */
export const Stamp: React.FC<{ x: number; y: number; at: number; rot?: number; text: string; w?: number; fontSize?: number }> = ({
  x,
  y,
  at,
  rot = -14,
  text,
  w = 420,
  fontSize = 96,
}) => {
  const t = useT();
  if (t < at - 0.12) return null;
  const p = prog(t, at - 0.12, 0.12, EASE_IN);
  const s = 1.9 - 0.9 * p;
  const h = 170;
  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - h / 2,
        overflow: "visible",
        transform: `rotate(${rot}deg) scale(${s})`,
        opacity: p < 1 ? 0.35 + p * 0.5 : 0.88,
        mixBlendMode: "multiply",
      }}
    >
      <defs>
        <filter id="stamp-ink" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="4" result="d" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.6" result="holes" />
          <feComposite in="d" in2="holes" operator="in" />
        </filter>
      </defs>
      <g filter="url(#stamp-ink)">
        <rect x={8} y={8} width={w - 16} height={h - 16} rx={18} fill="none" stroke={RED} strokeWidth={10} />
        <rect x={24} y={24} width={w - 48} height={h - 48} rx={10} fill="none" stroke={RED} strokeWidth={4} />
        <text x={w / 2} y={h / 2 + 34} textAnchor="middle" fontFamily={HEAD} fontSize={fontSize} fill={RED}>
          {text}
        </text>
      </g>
    </svg>
  );
};

/** Red push pin. */
export const Pin: React.FC<{ x: number; y: number; color?: string }> = ({ x, y, color = "#d33a2c" }) => (
  <svg width={56} height={56} viewBox="0 0 56 56" style={{ position: "absolute", left: x - 28, top: y - 28, overflow: "visible" }}>
    <ellipse cx={34} cy={40} rx={16} ry={7} fill="rgba(40,20,10,0.25)" />
    <circle cx={28} cy={26} r={20} fill={color} />
    <circle cx={28} cy={26} r={20} fill="url(#pinShade)" />
    <circle cx={21} cy={19} r={6} fill="rgba(255,255,255,0.55)" />
    <defs>
      <radialGradient id="pinShade" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stopColor="rgba(255,255,255,0)" />
        <stop offset="100%" stopColor="rgba(0,0,0,0.35)" />
      </radialGradient>
    </defs>
  </svg>
);

/** Grey printed text lines, the body copy of a clipping. */
export const BodyLines: React.FC<{ lines: number; width: number; seed: number; gap?: number }> = ({ lines, width, seed, gap = 30 }) => {
  const r = rng(seed);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: gap - 12 }}>
      {Array.from({ length: lines }, (_, i) => (
        <div
          key={i}
          style={{
            height: 12,
            width: i === lines - 1 ? width * (0.35 + r() * 0.3) : width * (0.9 + r() * 0.1),
            background: "repeating-linear-gradient(90deg, rgba(40,32,22,0.42) 0 38px, transparent 38px 48px, rgba(40,32,22,0.42) 48px 70px, transparent 70px 80px)",
            borderRadius: 2,
          }}
        />
      ))}
    </div>
  );
};
