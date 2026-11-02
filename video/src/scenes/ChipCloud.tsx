import { AbsoluteFill, interpolate } from "remotion";
import { useTheme } from "../kit/theme";
import { KineticText } from "../kit/text";
import { useSpringAt } from "../lib/motion";

type Txt = { text: string; at: number; emphasis?: string[] };

export type ChipGroup = {
  /** Line above the group, e.g. "Later this year". */
  label?: Txt;
  items: Array<{ text: string; at: number }>;
  /** Dashed, grey chips: "not yet", "planned". */
  muted?: boolean;
  /** How many leading chips render large. Default: all. */
  big?: number;
  color?: string;
};

export type ChipCloudProps = {
  title: Txt;
  groups: ChipGroup[];
};

/** Groups of pill chips popping in on cue: countries, plans, apps, models. */
export const ChipCloud: React.FC<ChipCloudProps> = ({ title, groups }) => {
  const t = useTheme();
  return (
    <AbsoluteFill style={{ padding: "0 64px", justifyContent: "center", gap: 44 }}>
      <KineticText text={title.text} at={title.at} emphasis={title.emphasis} fontSize={84} lineHeight={1.05} />
      {groups.map((g, gi) => (
        <div key={gi} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {g.label && (
            <KineticText text={g.label.text} at={g.label.at} emphasis={g.label.emphasis} fontSize={52} font="body" weight={700} color={t.colors.textMuted} />
          )}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            {g.items.map((c, i) => (
              <Chip
                key={`${c.text}-${i}`}
                text={c.text}
                at={c.at}
                color={g.muted ? t.colors.textMuted : (g.color ?? (i % 2 ? t.colors.secondary : t.colors.accent))}
                dashed={g.muted}
                big={i < (g.big ?? g.items.length)}
              />
            ))}
          </div>
        </div>
      ))}
    </AbsoluteFill>
  );
};

const Chip: React.FC<{ text: string; at: number; color: string; big?: boolean; dashed?: boolean }> = ({ text, at, color, big, dashed }) => {
  const t = useTheme();
  const s = useSpringAt(at, "bouncy");
  return (
    <div
      style={{
        padding: big ? "16px 30px" : "12px 24px",
        borderRadius: 999,
        border: `3px ${dashed ? "dashed" : "solid"} ${color}`,
        background: dashed ? "transparent" : `${color}22`,
        fontFamily: t.fonts.body,
        fontWeight: 700,
        fontSize: big ? 48 : 36,
        color: dashed ? t.colors.textMuted : t.colors.textPrimary,
        opacity: s,
        transform: `scale(${interpolate(s, [0, 1], [0.6, 1])})`,
      }}
    >
      {text}
    </div>
  );
};
