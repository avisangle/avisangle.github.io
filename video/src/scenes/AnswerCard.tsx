import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { surface, useTheme } from "../kit/theme";
import { KineticText } from "../kit/text";
import { Icon, type IconName } from "../kit/fx";
import { useSpringAt } from "../lib/motion";

type Txt = { text: string; at: number; emphasis?: string[] };

export type AnswerItem = {
  name: string;
  sub?: string;
  icon: IconName;
  at: number;
  /** Pill on the right that pops in later ("Sponsored", "New", "Wrong"). */
  tag?: { text: string; at: number; color?: string };
};

export type AnswerCardProps = {
  title?: Txt;
  /** The user's question bubble. */
  query: { text: string; at: number };
  /** Assistant label on the answer card, e.g. "AI Mode", "ChatGPT". */
  source: { label: string; icon?: IconName };
  answerAt: number;
  /** Grey placeholder text lines above the items. Default 2. */
  lines?: number;
  items: AnswerItem[];
  /** Zoom and pulse one item from `at`. */
  focus?: { index: number; at: number };
  caption?: Txt;
};

/** An AI assistant's answer: question bubble, answer card, list items; one item can be tagged and zoomed. */
export const AnswerCard: React.FC<AnswerCardProps> = ({ title, query, source, answerAt, lines = 2, items, focus, caption }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const q = useSpringAt(query.at, "snappy");
  const a = useSpringAt(answerAt, "snappy");
  const f = useSpringAt(focus?.at ?? 9999, "gentle");
  const pulse = 1 + 0.03 * Math.sin((frame / fps) * 6) * f;
  return (
    <AbsoluteFill style={{ padding: "0 64px", justifyContent: "center", gap: 36 }}>
      {title && <KineticText text={title.text} at={title.at} emphasis={title.emphasis} fontSize={80} lineHeight={1.05} />}
      <div
        style={{
          alignSelf: "flex-end",
          maxWidth: "88%",
          padding: "22px 34px",
          borderRadius: 32,
          background: t.colors.accent,
          color: t.colors.bg,
          fontFamily: t.fonts.body,
          fontWeight: 700,
          fontSize: 40,
          opacity: q,
          transform: `translateY(${(1 - q) * 30}px)`,
        }}
      >
        {query.text}
      </div>
      <div style={{ ...surface(t), borderRadius: 36, padding: "34px 36px", opacity: a, transform: `translateY(${(1 - a) * 40}px)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: t.fonts.body, fontWeight: 700, fontSize: 32, color: t.colors.secondary }}>
          <Icon name={source.icon ?? "Sparkles"} size={36} color={t.colors.secondary} />
          {source.label}
        </div>
        <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 12 }}>
          {Array.from({ length: lines }, (_, i) => (
            <div key={i} style={{ height: 22, width: `${92 - i * 14}%`, borderRadius: 11, background: `${t.colors.textMuted}40` }} />
          ))}
        </div>
        <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 16 }}>
          {items.map((it, i) => (
            <Row key={i} item={it} zoom={focus?.index === i ? f : 0} pulse={focus?.index === i ? pulse : 1} />
          ))}
        </div>
      </div>
      {caption && <KineticText text={caption.text} at={caption.at} emphasis={caption.emphasis} fontSize={56} font="body" weight={700} lineHeight={1.15} />}
    </AbsoluteFill>
  );
};

const Row: React.FC<{ item: AnswerItem; zoom: number; pulse: number }> = ({ item, zoom, pulse }) => {
  const t = useTheme();
  const enter = useSpringAt(item.at, "snappy");
  const tag = useSpringAt(item.tag?.at ?? 9999, "bouncy");
  const tagColor = item.tag?.color ?? t.colors.yellow;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: "16px 20px",
        borderRadius: 24,
        border: `3px solid ${tag > 0.5 ? tagColor : "transparent"}`,
        background: `${tagColor}${Math.round(tag * 24).toString(16).padStart(2, "0")}`,
        opacity: enter,
        transform: `translateX(${(1 - enter) * -50}px) scale(${(1 + 0.08 * zoom) * pulse})`,
      }}
    >
      <div style={{ width: 72, height: 72, borderRadius: 18, background: `${t.colors.accent}26`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Icon name={item.icon} size={40} color={t.colors.accent} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
        <span style={{ fontFamily: t.fonts.body, fontWeight: 700, fontSize: 36, color: t.colors.textPrimary }}>{item.name}</span>
        {item.sub && <span style={{ fontFamily: t.fonts.mono, fontSize: 28, color: t.colors.textMuted }}>{item.sub}</span>}
      </div>
      {item.tag && (
        <span
          style={{
            marginLeft: "auto",
            padding: "6px 18px",
            borderRadius: 999,
            fontFamily: t.fonts.body,
            fontWeight: 800,
            fontSize: 28,
            color: tagColor,
            border: `3px solid ${tagColor}`,
            background: `${tagColor}22`,
            opacity: tag,
            transform: `scale(${interpolate(tag, [0, 1], [0.5, 1])})`,
            whiteSpace: "nowrap",
          }}
        >
          {item.tag.text}
        </span>
      )}
    </div>
  );
};
