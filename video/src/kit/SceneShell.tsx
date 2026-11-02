import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * SceneShell — per-scene wrapper. Adds a slow camera push so no frame is
 * ever fully static. Keep scene backgrounds transparent so the Backdrop
 * shows through.
 */
export const SceneShell: React.FC<{
  children: React.ReactNode;
  push?: number;
}> = ({ children, push = 0.035 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const scale = interpolate(frame, [0, durationInFrames], [1, 1 + push], {
    extrapolateRight: "clamp",
  });
  return <AbsoluteFill style={{ transform: `scale(${scale})` }}>{children}</AbsoluteFill>;
};
