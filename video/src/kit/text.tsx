import { interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { SPRINGS } from "../lib/motion";
import { spring } from "remotion";
import { useTheme } from "./theme";

/**
 * KineticText — word-staggered headline animation. Every headline in the kit
 * goes through this so the type motion stays consistent per video.
 *
 *  rise      words lift and fade in (default)
 *  mask      words slide up from behind a clip line (editorial)
 *  blur      words sharpen from a blur (premium, calm)
 *  pop       words scale up with overshoot (punchy)
 *  scramble  characters decode from random glyphs (tech / terminal)
 *  type      characters type on with a caret
 */
export type KineticMode = "rise" | "mask" | "blur" | "pop" | "scramble" | "type";

export type KineticTextProps = {
  text: string;
  /** Scene-relative seconds the first word starts. */
  at: number;
  mode?: KineticMode;
  /** Seconds between words (chars for `type`). */
  stagger?: number;
  /** Words (case-insensitive, punctuation ignored) drawn in the accent colour. */
  emphasis?: string[];
  emphasisColor?: string;
  /** Marker sweep behind emphasis words, starting at this time. */
  markerAt?: number;
  fontSize?: number;
  font?: "display" | "body" | "mono";
  weight?: number;
  color?: string;
  align?: React.CSSProperties["textAlign"];
  lineHeight?: number;
  maxWidth?: number | string;
  style?: React.CSSProperties;
};

const clean = (w: string) => w.toLowerCase().replace(/[^\p{L}\p{N}%$.]/gu, "").replace(/\.$/, "");
const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#$%&*+=?<>/";

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  at,
  mode = "rise",
  stagger,
  emphasis = [],
  emphasisColor,
  markerAt,
  fontSize = 96,
  font = "display",
  weight,
  color,
  align = "center",
  lineHeight = 1.05,
  maxWidth = "100%",
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const words = text.split(" ");
  const emph = new Set(emphasis.map(clean));
  const accent = emphasisColor ?? t.colors.accent;
  const family = font === "display" ? t.fonts.display : font === "mono" ? t.fonts.mono : t.fonts.body;
  const fw = weight ?? (font === "display" ? t.fonts.displayWeight : 700);
  const step = stagger ?? (mode === "type" ? 0.035 : mode === "scramble" ? 0.09 : 0.075);
  const tracking = font === "display" ? (t.fonts.displayTracking * fontSize) / 100 : 0;

  let charIndex = 0;

  return (
    <div
      style={{
        fontFamily: family,
        fontWeight: fw,
        fontSize,
        lineHeight,
        letterSpacing: tracking,
        textAlign: align,
        color: color ?? t.colors.textPrimary,
        maxWidth,
        ...style,
      }}
    >
      {words.map((w, i) => {
        const isEm = emph.has(clean(w));
        const wordColor = isEm ? accent : undefined;
        const start = at + i * step;
        const local = Math.max(0, frame - start * fps);
        const sp = (preset: keyof typeof SPRINGS) => spring({ frame: local, fps, config: SPRINGS[preset] });
        const gap = <span key={`g${i}`}> </span>;

        let content: React.ReactNode = w;
        let wrapper: React.CSSProperties = { display: "inline-block", color: wordColor, position: "relative" };

        if (mode === "type") {
          const startChar = charIndex;
          charIndex += w.length + 1;
          const typed = Math.floor(Math.max(0, frame - at * fps) / (step * fps)) - startChar;
          if (typed <= 0) return <span key={i} />;
          content = w.slice(0, Math.min(w.length, typed));
          const totalChars = text.length;
          const caretIdx = Math.floor(Math.max(0, frame - at * fps) / (step * fps));
          const showCaret = caretIdx >= startChar && caretIdx < startChar + w.length + 1 && caretIdx < totalChars;
          return (
            <span key={i}>
              <span style={{ color: wordColor }}>{content}</span>
              {showCaret && (
                <span
                  style={{
                    display: "inline-block",
                    width: fontSize * 0.08,
                    height: fontSize * 0.9,
                    marginLeft: 4,
                    verticalAlign: "-0.1em",
                    background: accent,
                  }}
                />
              )}
              {i < words.length - 1 ? " " : ""}
            </span>
          );
        }

        if (mode === "scramble") {
          const p = interpolate(local, [0, 0.45 * fps], [0, 1], { extrapolateRight: "clamp" });
          if (frame < start * fps) return [<span key={i} style={{ opacity: 0 }}>{w}</span>, gap];
          const resolved = Math.floor(p * w.length);
          content = w
            .split("")
            .map((ch, k) =>
              k < resolved || ch === " "
                ? ch
                : GLYPHS[Math.floor(random(`${i}-${k}-${Math.floor(frame / 2)}`) * GLYPHS.length)],
            )
            .join("");
          wrapper = { ...wrapper, opacity: Math.min(1, p * 3) };
        } else if (mode === "rise") {
          const e = sp("snappy");
          wrapper = { ...wrapper, opacity: interpolate(e, [0, 0.5], [0, 1], { extrapolateRight: "clamp" }), transform: `translateY(${(1 - e) * fontSize * 0.45}px)` };
        } else if (mode === "mask") {
          const e = sp("gentle");
          return [
            <span key={i} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: fontSize * 0.08 }}>
              <span style={{ ...wrapper, transform: `translateY(${(1 - e) * 110}%)` }}>{w}</span>
            </span>,
            gap,
          ];
        } else if (mode === "blur") {
          const e = sp("gentle");
          wrapper = { ...wrapper, opacity: e, filter: `blur(${(1 - e) * 14}px)`, transform: `scale(${interpolate(e, [0, 1], [1.12, 1])})` };
        } else if (mode === "pop") {
          const e = sp("bouncy");
          wrapper = { ...wrapper, opacity: Math.min(1, e * 2), transform: `scale(${interpolate(e, [0, 1], [0.3, 1])})` };
        }

        const marker =
          isEm && markerAt !== undefined
            ? interpolate(frame, [(markerAt + i * 0.05) * fps, (markerAt + i * 0.05 + 0.35) * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            : 0;

        return [
          <span key={i} style={wrapper}>
            {marker > 0 && (
              <span
                style={{
                  position: "absolute",
                  left: -fontSize * 0.06,
                  bottom: fontSize * 0.08,
                  height: fontSize * 0.42,
                  width: `calc(${marker * 100}% + ${marker * fontSize * 0.12}px)`,
                  background: `${accent}55`,
                  borderRadius: 6,
                  zIndex: -1,
                }}
              />
            )}
            {content}
          </span>,
          i < words.length - 1 ? gap : null,
        ];
      })}
    </div>
  );
};

/** Number that counts from `from` to `to` between two scene-relative times. */
export const CountUp: React.FC<{
  to: number;
  from?: number;
  at: number;
  seconds?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  /** Thousands separator. */
  separator?: string;
  style?: React.CSSProperties;
}> = ({ to, from = 0, at, seconds = 1.2, decimals = 0, prefix = "", suffix = "", separator = ",", style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = interpolate(frame, [at * fps, (at + seconds) * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - p, 3);
  const v = from + (to - from) * eased;
  const [int, dec] = v.toFixed(decimals).split(".");
  const withSep = int.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
  return (
    <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>
      {prefix}
      {withSep}
      {dec ? `.${dec}` : ""}
      {suffix}
    </span>
  );
};
