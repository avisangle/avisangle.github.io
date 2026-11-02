import { AbsoluteFill, interpolate } from "remotion";
import { useSpringAt } from "../lib/motion";
import { useTheme } from "../kit/theme";
import { KineticText, type KineticMode } from "../kit/text";
import { Icon, Pill, Punch, type IconName } from "../kit/fx";

export type KineticLine = {
  text: string;
  at: number;
  mode?: KineticMode;
  size?: number;
  emphasis?: string[];
  color?: string;
  font?: "display" | "body" | "mono";
};

export type KineticHookProps = {
  lines: KineticLine[];
  kicker?: { text: string; at: number; icon?: IconName; color?: string };
  /** Big icon badge above the headline. */
  icon?: { name: IconName; at: number; color?: string };
  /** Marker sweep behind every emphasis word, from this time. */
  markerAt?: number;
  /** Scale hit on the whole block (the payoff word landing). */
  punchAt?: number;
  align?: "center" | "left";
  /** Default line mode when a line doesn't set one. */
  mode?: KineticMode;
};

/** Hook / statement scene: big kinetic type, optional kicker pill and icon. */
export const KineticHook: React.FC<KineticHookProps> = ({
  lines,
  kicker,
  icon,
  markerAt,
  punchAt,
  align = "center",
  mode = "rise",
}) => {
  const t = useTheme();
  const ic = useSpringAt(icon?.at ?? 9999, "bouncy");
  const icColor = icon?.color ?? t.colors.accent;
  const left = align === "left";
  return (
    <AbsoluteFill
      style={{
        padding: "0 80px",
        justifyContent: "center",
        alignItems: left ? "flex-start" : "center",
        gap: 44,
      }}
    >
      {icon && (
        <div
          style={{
            width: 190,
            height: 190,
            borderRadius: t.radius + 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: `${icColor}1f`,
            border: `3px solid ${icColor}`,
            color: icColor,
            transform: `scale(${ic}) rotate(${interpolate(ic, [0, 1], [-25, 0])}deg)`,
            boxShadow: `0 0 ${80 * ic}px ${icColor}55`,
          }}
        >
          <Icon name={icon.name} size={104} />
        </div>
      )}
      {kicker && <Pill text={kicker.text} at={kicker.at} icon={kicker.icon} color={kicker.color} />}
      <Punch at={punchAt ?? 9999} style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: left ? "flex-start" : "center" }}>
        {lines.map((l, i) => (
          <KineticText
            key={i}
            text={l.text}
            at={l.at}
            mode={l.mode ?? mode}
            fontSize={l.size ?? 112}
            emphasis={l.emphasis}
            markerAt={markerAt}
            color={l.color}
            font={l.font}
            align={align}
          />
        ))}
      </Punch>
    </AbsoluteFill>
  );
};
