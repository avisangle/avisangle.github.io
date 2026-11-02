import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";
import { useTheme, type BackdropVariant } from "./theme";

/**
 * Persistent background layer, rendered once per composition behind every
 * scene. Scenes stay transparent and slide over it, which reads as one
 * continuous space. Every variant moves slowly so no frame is ever static.
 */
export type BackdropProps = {
  variant?: BackdropVariant;
  /** Override theme colours (legacy compositions pass these). */
  accent?: string;
  secondary?: string;
  /** Film grain strength, 0 disables. Grain inflates file size. */
  grain?: number;
};

const Grain: React.FC<{ opacity: number; blend?: React.CSSProperties["mixBlendMode"] }> = ({
  opacity,
  blend,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  if (opacity <= 0) return null;
  // Reseed every 2 frames: shimmers without strobing.
  const seed = Math.floor(frame / 2) % 50;
  return (
    <svg
      width={width}
      height={height}
      style={{ position: "absolute", inset: 0, opacity, mixBlendMode: blend }}
    >
      <filter id={`grain-${seed}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={seed} stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#grain-${seed})`} />
    </svg>
  );
};

const Vignette: React.FC<{ strength?: number; color?: string }> = ({
  strength = 0.55,
  color = "0,0,0",
}) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(${color},${strength}) 100%)`,
    }}
  />
);

export const Backdrop: React.FC<BackdropProps> = ({ variant, accent, secondary, grain }) => {
  const theme = useTheme();
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const c = theme.colors;
  const a = accent ?? c.accent;
  const s = secondary ?? c.secondary;
  const v = variant ?? theme.backdrop;
  const t = frame / 30;

  let layers: React.ReactNode = null;
  let grainAmount = grain ?? 0.07;

  switch (v) {
    case "glow-dots": {
      const cell = 54;
      const off = (frame * (cell / 180)) % cell;
      layers = (
        <>
          <AbsoluteFill
            style={{
              background: `radial-gradient(circle at ${30 + Math.sin(t * 0.21) * 12}% ${22 + Math.cos(t * 0.17) * 8}%, ${a}2e 0%, transparent 42%), radial-gradient(circle at ${72 + Math.cos(t * 0.19) * 12}% ${70 + Math.sin(t * 0.23) * 8}%, ${s}22 0%, transparent 45%)`,
            }}
          />
          <AbsoluteFill
            style={{
              backgroundImage: `radial-gradient(${c.textPrimary}14 1.6px, transparent 1.6px)`,
              backgroundSize: `${cell}px ${cell}px`,
              backgroundPosition: `0px ${-off}px`,
              maskImage: "radial-gradient(ellipse at 50% 40%, black 30%, transparent 80%)",
            }}
          />
          <Vignette />
        </>
      );
      break;
    }
    case "aurora": {
      // Three tall light bands swaying out of phase, screen-blended.
      const band = (i: number, color: string, x: number, w: number) => (
        <AbsoluteFill
          key={i}
          style={{
            mixBlendMode: "screen",
            background: `radial-gradient(ellipse ${w}% 60% at ${x + Math.sin(t * (0.18 + i * 0.05) + i) * 14}% ${30 + Math.cos(t * 0.13 + i * 2) * 10}%, ${color}55 0%, ${color}14 45%, transparent 70%)`,
            transform: `skewX(${Math.sin(t * 0.2 + i) * 8}deg)`,
          }}
        />
      );
      layers = (
        <>
          {band(0, a, 25, 38)}
          {band(1, s, 70, 42)}
          {band(2, c.cyan, 50, 30)}
          <AbsoluteFill
            style={{
              background: `linear-gradient(180deg, transparent 0%, ${c.bg}00 40%, ${c.bg} 95%)`,
            }}
          />
          <Vignette strength={0.6} />
        </>
      );
      break;
    }
    case "blueprint": {
      const minor = 36;
      const major = minor * 5;
      const dx = (frame * 0.25) % major;
      const dy = (frame * 0.4) % major;
      layers = (
        <>
          <AbsoluteFill
            style={{
              backgroundImage: [
                `linear-gradient(${a}30 1.5px, transparent 1.5px)`,
                `linear-gradient(90deg, ${a}30 1.5px, transparent 1.5px)`,
                `linear-gradient(${a}12 1px, transparent 1px)`,
                `linear-gradient(90deg, ${a}12 1px, transparent 1px)`,
              ].join(","),
              backgroundSize: `${major}px ${major}px, ${major}px ${major}px, ${minor}px ${minor}px, ${minor}px ${minor}px`,
              backgroundPosition: `${dx}px ${dy}px`,
              maskImage: "radial-gradient(ellipse at 50% 45%, black 35%, transparent 85%)",
            }}
          />
          <AbsoluteFill
            style={{
              background: `radial-gradient(circle at ${50 + Math.sin(t * 0.2) * 20}% ${35 + Math.cos(t * 0.15) * 10}%, ${a}22 0%, transparent 50%)`,
            }}
          />
          {/* Corner registration marks */}
          <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
            {[
              [60, 60],
              [width - 60, 60],
              [60, height - 60],
              [width - 60, height - 60],
            ].map(([x, y], i) => (
              <g key={i} stroke={s} strokeWidth={2} opacity={0.55}>
                <line x1={x - 22} y1={y} x2={x + 22} y2={y} />
                <line x1={x} y1={y - 22} x2={x} y2={y + 22} />
                <circle cx={x} cy={y} r={9} fill="none" />
              </g>
            ))}
          </svg>
          <Vignette strength={0.5} />
        </>
      );
      grainAmount = grain ?? 0.04;
      break;
    }
    case "scanlines": {
      const band = ((frame * 6) % (height + 400)) - 200;
      const flicker = 0.92 + random(`flick-${Math.floor(frame / 3)}`) * 0.08;
      layers = (
        <>
          <AbsoluteFill
            style={{
              background: `radial-gradient(ellipse at 50% 42%, ${a}1f 0%, transparent 60%)`,
              opacity: flicker,
            }}
          />
          <AbsoluteFill
            style={{
              backgroundImage: `repeating-linear-gradient(0deg, rgba(0,0,0,0.38) 0px, rgba(0,0,0,0.38) 2px, transparent 2px, transparent 5px)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: band,
              height: 160,
              background: `linear-gradient(180deg, transparent, ${a}10, transparent)`,
            }}
          />
          <Vignette strength={0.8} />
        </>
      );
      grainAmount = grain ?? 0.06;
      break;
    }
    case "paper": {
      const cell = 48;
      layers = (
        <>
          <AbsoluteFill
            style={{
              backgroundImage: `radial-gradient(${c.textPrimary}22 1.4px, transparent 1.4px)`,
              backgroundSize: `${cell}px ${cell}px`,
              backgroundPosition: `0px ${-((frame * 0.2) % cell)}px`,
              maskImage: "radial-gradient(ellipse at 50% 40%, black 35%, transparent 85%)",
            }}
          />
          <AbsoluteFill
            style={{
              background: `radial-gradient(circle at ${80 + Math.sin(t * 0.2) * 8}% ${15 + Math.cos(t * 0.17) * 6}%, ${a}1a 0%, transparent 35%), radial-gradient(circle at ${15 + Math.cos(t * 0.2) * 8}% ${85 + Math.sin(t * 0.15) * 5}%, ${s}14 0%, transparent 35%)`,
            }}
          />
          <Vignette strength={0.18} color="60,45,20" />
        </>
      );
      grainAmount = grain ?? 0.12;
      break;
    }
    case "synth": {
      const horizon = height * 0.58;
      const cell = 90;
      const scroll = (frame * 3) % cell;
      layers = (
        <>
          <AbsoluteFill
            style={{
              background: `linear-gradient(180deg, ${c.bg} 0%, ${s}10 40%, ${a}40 ${(horizon / height) * 100}%, ${c.bg} ${(horizon / height) * 100 + 0.2}%)`,
            }}
          />
          {/* Stars */}
          {Array.from({ length: 60 }, (_, i) => {
            const x = random(`sx-${i}`) * width;
            const y = random(`sy-${i}`) * horizon * 0.9;
            const tw = 0.3 + 0.7 * Math.abs(Math.sin(t * (0.6 + random(`st-${i}`)) + i));
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: x,
                  top: y,
                  width: 3,
                  height: 3,
                  borderRadius: 2,
                  background: c.textPrimary,
                  opacity: tw * 0.6,
                }}
              />
            );
          })}
          {/* Floor grid in perspective */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: horizon,
              bottom: 0,
              perspective: 500,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "-60%",
                right: "-60%",
                top: 0,
                height: "300%",
                transformOrigin: "50% 0%",
                transform: "rotateX(72deg)",
                backgroundImage: `linear-gradient(${a}aa 2px, transparent 2px), linear-gradient(90deg, ${a}88 2px, transparent 2px)`,
                backgroundSize: `${cell}px ${cell}px`,
                backgroundPosition: `0px ${scroll}px`,
                maskImage: "linear-gradient(180deg, transparent 0%, black 25%)",
              }}
            />
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: horizon - 3,
              height: 6,
              background: a,
              boxShadow: `0 0 40px 12px ${a}88`,
              opacity: 0.8,
            }}
          />
          <Vignette strength={0.5} />
        </>
      );
      grainAmount = grain ?? 0.05;
      break;
    }
    case "mesh": {
      const blob = (i: number, color: string, bx: number, by: number, r: number) => (
        <AbsoluteFill
          key={i}
          style={{
            background: `radial-gradient(circle at ${bx + Math.sin(t * (0.15 + i * 0.04) + i * 1.7) * 18}% ${by + Math.cos(t * (0.12 + i * 0.03) + i) * 14}%, ${color}66 0%, ${color}00 ${r}%)`,
          }}
        />
      );
      layers = (
        <>
          {blob(0, a, 20, 20, 45)}
          {blob(1, s, 80, 35, 42)}
          {blob(2, c.cyan, 35, 75, 40)}
          {blob(3, c.purple, 75, 85, 38)}
          <AbsoluteFill style={{ background: `${c.bg}66` }} />
          <Vignette strength={0.5} />
        </>
      );
      grainAmount = grain ?? 0.1;
      break;
    }
    case "particles": {
      layers = (
        <>
          <AbsoluteFill
            style={{
              background: `radial-gradient(circle at 50% 30%, ${a}22 0%, transparent 55%)`,
            }}
          />
          {Array.from({ length: 40 }, (_, i) => {
            const size = 6 + random(`ps-${i}`) * 26;
            const speed = 0.4 + random(`pv-${i}`) * 1.2;
            const x = random(`px-${i}`) * width + Math.sin(t * 0.5 + i) * 30;
            const y = height + 100 - ((random(`py-${i}`) * height + frame * speed) % (height + 200));
            const color = i % 3 === 0 ? s : a;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: x,
                  top: y,
                  width: size,
                  height: size,
                  borderRadius: size,
                  background: color,
                  opacity: 0.12 + random(`po-${i}`) * 0.25,
                  filter: `blur(${size > 22 ? 4 : 1}px)`,
                }}
              />
            );
          })}
          <Vignette />
        </>
      );
      break;
    }
  }

  return (
    <AbsoluteFill style={{ backgroundColor: c.bg, overflow: "hidden" }}>
      {layers}
      <Grain opacity={grainAmount} blend={theme.mode === "light" ? "multiply" : undefined} />
    </AbsoluteFill>
  );
};
