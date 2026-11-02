import { AbsoluteFill, random } from "remotion";
import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { iris } from "@remotion/transitions/iris";
import type { TransitionName } from "./theme";

type P = Record<string, unknown>;
export type AnyPresentation = TransitionPresentation<P>;

const make = (component: React.FC<TransitionPresentationComponentProps<P>>): AnyPresentation => ({
  component,
  props: {},
});

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** Outgoing scene rushes toward the camera; incoming grows in from behind. */
const Zoom: React.FC<TransitionPresentationComponentProps<P>> = ({
  children,
  presentationDirection,
  presentationProgress: p,
}) => {
  const e = ease(p);
  const exiting = presentationDirection === "exiting";
  const scale = exiting ? 1 + e * 0.6 : 0.7 + e * 0.3;
  const opacity = exiting ? 1 - e : Math.min(1, e * 1.6);
  const blur = exiting ? e * 16 : (1 - e) * 10;
  return (
    <AbsoluteFill style={{ transform: `scale(${scale})`, opacity, filter: `blur(${blur}px)` }}>
      {children}
    </AbsoluteFill>
  );
};

/** Fast horizontal whip pan with motion blur. */
const Whip: React.FC<TransitionPresentationComponentProps<P>> = ({
  children,
  presentationDirection,
  presentationProgress: p,
}) => {
  const e = ease(p);
  const exiting = presentationDirection === "exiting";
  const x = exiting ? -e * 110 : (1 - e) * 110;
  const speed = Math.sin(p * Math.PI);
  return (
    <AbsoluteFill
      style={{
        transform: `translateX(${x}%) skewX(${(exiting ? 1 : -1) * speed * -6}deg)`,
        filter: `blur(${speed * 18}px)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Cross-dissolve through a blur. Calm; good for aurora / mesh themes. */
const Blur: React.FC<TransitionPresentationComponentProps<P>> = ({
  children,
  presentationDirection,
  presentationProgress: p,
}) => {
  const exiting = presentationDirection === "exiting";
  const e = ease(p);
  const k = exiting ? e : 1 - e;
  return (
    <AbsoluteFill
      style={{
        opacity: exiting ? 1 - e : e,
        filter: `blur(${k * 24}px)`,
        transform: `scale(${1 + (exiting ? e * 0.06 : -(1 - e) * 0.06)})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** RGB-split jitter with sliced offsets. Terminal / security themes. */
const Glitch: React.FC<TransitionPresentationComponentProps<P>> = ({
  children,
  presentationDirection,
  presentationProgress: p,
}) => {
  const exiting = presentationDirection === "exiting";
  const intensity = Math.sin(p * Math.PI);
  const step = Math.floor(p * 12);
  const jx = (random(`gx-${step}-${presentationDirection}`) - 0.5) * 80 * intensity;
  const visible = exiting ? p < 0.5 : p >= 0.5;
  if (!visible) return null;
  const split = 14 * intensity;
  return (
    <AbsoluteFill style={{ transform: `translateX(${jx}px)` }}>
      <AbsoluteFill style={{ transform: `translateX(${-split}px)`, opacity: 0.6 * intensity, mixBlendMode: "screen", filter: "sepia(1) hue-rotate(-50deg) saturate(6)" }}>
        {children}
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          clipPath: `inset(${random(`gc-${step}`) * 60}% 0 ${random(`gd-${step}`) * 30}% 0)`,
          transform: `translateX(${split * 2}px)`,
        }}
      >
        {children}
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: 1 - intensity * 0.5 }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

const zoom = make(Zoom);
const whip = make(Whip);
const blur = make(Blur);
const glitch = make(Glitch);

const cast = (x: unknown) => x as AnyPresentation;

export const presentationFor = (
  name: TransitionName,
  size: { width: number; height: number },
): AnyPresentation => {
  switch (name) {
    case "slide-left":
      return cast(slide({ direction: "from-right" }));
    case "slide-right":
      return cast(slide({ direction: "from-left" }));
    case "slide-up":
      return cast(slide({ direction: "from-bottom" }));
    case "slide-down":
      return cast(slide({ direction: "from-top" }));
    case "wipe":
      return cast(wipe({ direction: "from-left" }));
    case "flip":
      return cast(flip({ direction: "from-right" }));
    case "clock":
      return cast(clockWipe(size));
    case "iris":
      return cast(iris(size));
    case "fade":
      return cast(fade());
    case "zoom":
      return zoom;
    case "whip":
      return whip;
    case "blur":
      return blur;
    case "glitch":
      return glitch;
  }
};

/** Which cuts get a whoosh, and how loud. */
export const transitionSfx = (name: TransitionName): { file: string; volume: number } | null => {
  if (name === "fade" || name === "blur") return { file: "whoosh", volume: 0.12 };
  if (name === "glitch") return { file: "mouse-click", volume: 0.35 };
  return { file: "whoosh", volume: 0.3 };
};
