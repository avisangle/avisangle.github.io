import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// Shared spring presets. Scenes import these instead of hand-tuning easing,
// so every video shares one motion language.
export const SPRINGS = {
  // UI elements landing: fast, tiny overshoot.
  snappy: { damping: 18, stiffness: 220, mass: 0.6 },
  // Large surfaces and text blocks: no overshoot.
  gentle: { damping: 200, stiffness: 100, mass: 1 },
  // Stamps, badges, payoffs: visible overshoot.
  bouncy: { damping: 11, stiffness: 170, mass: 0.7 },
} as const;

export type SpringPreset = keyof typeof SPRINGS;

/** 0 → 1 spring that starts at `atSeconds` (scene-relative). */
export const useSpringAt = (
  atSeconds: number,
  preset: SpringPreset = "snappy",
): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({
    frame: Math.max(0, frame - Math.round(atSeconds * fps)),
    fps,
    config: SPRINGS[preset],
  });
};

/** Linear 0 → 1 progress between two scene-relative times, clamped. */
export const useProgress = (fromSeconds: number, toSeconds: number): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return interpolate(frame, [fromSeconds * fps, toSeconds * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};
