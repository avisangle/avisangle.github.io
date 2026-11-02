import { icons, type LucideProps } from "lucide-react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { useSpringAt } from "../lib/motion";
import { surface, useTheme } from "./theme";

export type IconName = keyof typeof icons;

/** Lucide icon by name. */
export const Icon: React.FC<{ name: IconName } & LucideProps> = ({ name, ...rest }) => {
  const C = icons[name];
  return <C strokeWidth={2.2} {...rest} />;
};

/**
 * Camera — keyframed pan/zoom over its children. Each key centres the frame
 * on scene point (x, y) at `scale`. Use it to walk the eye through a diagram
 * or zoom into one line of a terminal.
 */
export type CameraKey = { at: number; x?: number; y?: number; scale?: number };

export const Camera: React.FC<{ keys: CameraKey[]; children: React.ReactNode }> = ({
  keys,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  // Scene canvas is the parent box; Shorts scenes sit in 1080 × 1520.
  const cx = width / 2;
  const cy = (height > width ? height - 400 : height) / 2;
  const full = keys.map((k) => ({ at: k.at, x: k.x ?? cx, y: k.y ?? cy, scale: k.scale ?? 1 }));
  if (full.length === 1) full.push({ ...full[0], at: full[0].at + 1 });
  const times = full.map((k) => k.at * fps);
  const opts = {
    easing: Easing.bezier(0.65, 0, 0.35, 1),
    extrapolateLeft: "clamp" as const,
    extrapolateRight: "clamp" as const,
  };
  // Piecewise: find the active segment so easing applies per move.
  let i = 0;
  while (i < times.length - 2 && frame > times[i + 1]) i++;
  const seg = [times[i], times[i + 1]];
  const x = interpolate(frame, seg, [full[i].x, full[i + 1].x], opts);
  const y = interpolate(frame, seg, [full[i].y, full[i + 1].y], opts);
  const s = interpolate(frame, seg, [full[i].scale, full[i + 1].scale], opts);
  return (
    <AbsoluteFill
      style={{
        transformOrigin: "0 0",
        transform: `translate(${cx - x * s}px, ${cy - y * s}px) scale(${s})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Dims everything except a rounded rect. Rect is in scene pixels. */
export const Spotlight: React.FC<{
  at: number;
  until?: number;
  x: number;
  y: number;
  w: number;
  h: number;
  radius?: number;
  dim?: number;
}> = ({ at, until, x, y, w, h, radius = 24, dim = 0.62 }) => {
  const t = useTheme();
  const on = useSpringAt(at, "gentle");
  const off = useSpringAt(until ?? 9999, "gentle");
  const p = on * (1 - off);
  if (p <= 0.001) return null;
  const shade = t.mode === "light" ? `rgba(30,25,15,${dim * 0.7 * p})` : `rgba(0,0,0,${dim * p})`;
  return (
    <div
      style={{
        position: "absolute",
        left: x - 12,
        top: y - 12,
        width: w + 24,
        height: h + 24,
        borderRadius: radius,
        boxShadow: `0 0 0 4000px ${shade}`,
        border: `3px solid ${t.colors.accent}`,
        opacity: Math.min(1, p * 1.4),
        pointerEvents: "none",
      }}
    />
  );
};

/**
 * Annotate — hand-drawn mark that draws itself on: a loose circle around a
 * box, an underline, a strike, or an arrow pointing at a spot.
 */
export const Annotate: React.FC<{
  kind: "circle" | "underline" | "strike" | "arrow";
  at: number;
  x: number;
  y: number;
  w: number;
  h: number;
  color?: string;
  seconds?: number;
  strokeWidth?: number;
}> = ({ kind, at, x, y, w, h, color, seconds = 0.5, strokeWidth = 7 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const p = interpolate(frame, [at * fps, (at + seconds) * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.2, 1),
  });
  if (p <= 0) return null;
  const pad = 30;
  let d = "";
  if (kind === "circle") {
    // Slightly overshooting ellipse so it reads as a pen stroke.
    const cx = x + w / 2;
    const cy = y + h / 2;
    const rx = w / 2 + pad;
    const ry = h / 2 + pad * 0.8;
    const pts: string[] = [];
    for (let k = 0; k <= 64; k++) {
      const a = -Math.PI / 2 + (k / 64) * Math.PI * 2.12;
      const wob = 1 + Math.sin(k * 0.7) * 0.025;
      pts.push(`${cx + Math.cos(a) * rx * wob},${cy + Math.sin(a) * ry * wob}`);
    }
    d = `M${pts.join(" L")}`;
  } else if (kind === "underline") {
    const yy = y + h + 10;
    d = `M${x - 6},${yy + 4} C${x + w * 0.3},${yy - 6} ${x + w * 0.7},${yy + 8} ${x + w + 8},${yy - 2}`;
  } else if (kind === "strike") {
    const yy = y + h / 2;
    d = `M${x - 10},${yy + 6} L${x + w + 10},${yy - 6}`;
  } else {
    // Arrow from top-right of the box, curving into its edge.
    const sx = x + w + 160;
    const sy = y - 120;
    const ex = x + w + 12;
    const ey = y + h * 0.3;
    d = `M${sx},${sy} Q${sx - 20},${ey} ${ex},${ey}`;
  }
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", pointerEvents: "none" }}>
      <path
        d={d}
        fill="none"
        stroke={color ?? t.colors.accent}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - p}
      />
      {kind === "arrow" && p > 0.95 && (
        <path
          d={`M${x + w + 40},${y + h * 0.3 - 22} L${x + w + 12},${y + h * 0.3} L${x + w + 40},${y + h * 0.3 + 22}`}
          fill="none"
          stroke={color ?? t.colors.accent}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
};

/** Mouse pointer that glides between points and ripples on click. */
export type CursorKey = { at: number; x: number; y: number; click?: boolean };

export const Cursor: React.FC<{ keys: CursorKey[]; appearAt?: number }> = ({ keys, appearAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const enter = useSpringAt(appearAt ?? keys[0].at - 0.3, "snappy");
  const times = keys.map((k) => k.at * fps);
  let i = 0;
  while (i < keys.length - 2 && frame > times[i + 1]) i++;
  const j = Math.min(i + 1, keys.length - 1);
  const opts = { easing: Easing.bezier(0.45, 0, 0.2, 1), extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
  const seg = times[i] === times[j] ? [times[i], times[i] + 1] : [times[i], times[j]];
  const x = interpolate(frame, seg, [keys[i].x, keys[j].x], opts);
  const y = interpolate(frame, seg, [keys[i].y, keys[j].y], opts);
  const clicks = keys.filter((k) => k.click);
  const press = clicks.reduce((m, k) => {
    const d = frame - k.at * fps;
    return d >= 0 && d < 8 ? Math.max(m, 1 - d / 8) : m;
  }, 0);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: enter, pointerEvents: "none" }}>
      {clicks.map((k, n) => {
        const d = (frame - k.at * fps) / fps;
        if (d < 0 || d > 0.5) return null;
        return (
          <div
            key={n}
            style={{
              position: "absolute",
              left: -50 * (0.3 + d * 1.4),
              top: -50 * (0.3 + d * 1.4),
              width: 100 * (0.3 + d * 1.4),
              height: 100 * (0.3 + d * 1.4),
              borderRadius: "50%",
              border: `4px solid ${t.colors.accent}`,
              opacity: 1 - d * 2,
            }}
          />
        );
      })}
      <svg width="56" height="56" viewBox="0 0 24 24" style={{ transform: `scale(${1 - press * 0.15})`, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.5))" }}>
        <path d="M4 2.5 L4 19 L8.6 14.8 L11.6 21.5 L14.3 20.3 L11.4 13.8 L17.6 13.6 Z" fill="#ffffff" stroke="#111" strokeWidth="1.3" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

/** Small rounded label. */
export const Pill: React.FC<{
  text: string;
  at: number;
  color?: string;
  icon?: IconName;
  solid?: boolean;
  size?: number;
  style?: React.CSSProperties;
}> = ({ text, at, color, icon, solid = false, size = 32, style }) => {
  const t = useTheme();
  const p = useSpringAt(at, "snappy");
  const c = color ?? t.colors.accent;
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: size * 0.4,
        padding: `${size * 0.36}px ${size * 0.9}px`,
        borderRadius: 999,
        border: `2px solid ${solid ? c : `${c}88`}`,
        background: solid ? c : `${c}18`,
        color: solid ? t.colors.bg : c,
        fontFamily: t.fonts.mono,
        fontWeight: 600,
        fontSize: size,
        letterSpacing: size * 0.08,
        textTransform: "uppercase",
        opacity: p,
        transform: `translateY(${(1 - p) * 20}px) scale(${interpolate(p, [0, 1], [0.85, 1])})`,
        ...style,
      }}
    >
      {icon && <Icon name={icon} size={size * 1.1} />}
      {text}
    </div>
  );
};

/** macOS-style window frame. Content goes in children. */
export const Window: React.FC<{
  title?: string;
  at: number;
  width?: number | string;
  children: React.ReactNode;
  tone?: "default" | "code";
  style?: React.CSSProperties;
}> = ({ title, at, width = "100%", children, tone = "default", style }) => {
  const t = useTheme();
  const p = useSpringAt(at, "gentle");
  const code = tone === "code";
  return (
    <div
      style={{
        ...surface(t),
        width,
        overflow: "hidden",
        background: code ? t.colors.codeBg : surface(t).background,
        border: `2px solid ${code && t.mode === "light" ? "#3a352e" : t.colors.codeBorder}`,
        opacity: p,
        transform: `translateY(${(1 - p) * 70}px) scale(${interpolate(p, [0, 1], [0.94, 1])})`,
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "22px 28px",
          borderBottom: `2px solid ${code && t.mode === "light" ? "#3a352e" : t.colors.codeBorder}`,
          background: code ? "#ffffff08" : `${t.colors.textPrimary}06`,
        }}
      >
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
          <div key={c} style={{ width: 22, height: 22, borderRadius: 11, background: c }} />
        ))}
        {title && (
          <div
            style={{
              flex: 1,
              textAlign: "center",
              marginRight: 100,
              fontFamily: t.fonts.mono,
              fontSize: 28,
              color: code ? "#a8a29e" : t.colors.textMuted,
            }}
          >
            {title}
          </div>
        )}
      </div>
      {children}
    </div>
  );
};

/** Short scale impulse at `at` (a "hit"). Wrap a block to make it land. */
export const Punch: React.FC<{ at: number; amount?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  at,
  amount = 0.08,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = (frame - at * fps) / fps;
  const k = d >= 0 && d < 0.6 ? Math.sin(d * Math.PI * 3) * Math.exp(-d * 7) : 0;
  return <div style={{ transform: `scale(${1 + k * amount * 3})`, ...style }}>{children}</div>;
};

/** Horizontal shake at `at` (alerts, wrong answers). */
export const useShake = (at: number, px = 18): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = (frame - at * fps) / fps;
  return d >= 0 && d < 0.5 ? Math.sin(d * 60) * px * (1 - d * 2) : 0;
};
