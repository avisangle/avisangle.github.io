import type { Caption } from "@remotion/captions";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { VideoShell, type Segment } from "@kit/kit/VideoShell";
import { surface, THEMES, useTheme } from "@kit/kit/theme";
import { KineticText } from "@kit/kit/text";
import { Icon, type IconName } from "@kit/kit/fx";
import { useSpringAt } from "@kit/lib/motion";
import { KineticHook } from "@kit/scenes/KineticHook";
import { AlertCard } from "@kit/scenes/AlertCard";
import { EndCard } from "@kit/scenes/EndCard";
import captionsData from "../../public/voiceover/NewsChatgptAllowance/captions.json";
import scenesData from "../../public/voiceover/NewsChatgptAllowance/scenes.json";

export type NewsChatgptAllowanceProps = {
  sceneDurations: number[];
  audioOffsetFrames: number;
  hideCaptions?: boolean;
  thumbnailSrc?: string;
  thumbnailHoldFrames?: number;
};

const C = THEMES.aurora.colors;

type MeterItem = { text: string; icon: IconName; at: number; tag?: { text: string; at: number; color: string } };

/** One-off: phone-style allowance meter that drains on cue. */
const AllowanceMeter: React.FC<{
  title: { text: string; at: number; emphasis?: string[] };
  /** [seconds, percent] keyframes; at least two. */
  level: [number, number][];
  items: MeterItem[];
  caption?: { text: string; at: number; emphasis?: string[] };
}> = ({ title, level, items, caption }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const card = useSpringAt(title.at + 0.2, "snappy");
  const pct = interpolate(frame / fps, level.map((k) => k[0]), level.map((k) => k[1]), {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const low = pct < 45;
  return (
    <AbsoluteFill style={{ padding: "0 70px", justifyContent: "center", gap: 46 }}>
      <KineticText text={title.text} at={title.at} emphasis={title.emphasis} fontSize={78} lineHeight={1.08} />
      <div
        style={{
          ...surface(t),
          borderRadius: 36,
          padding: "40px 44px",
          opacity: card,
          transform: `translateY(${(1 - card) * 40}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: t.fonts.body, fontWeight: 700, fontSize: 40, color: t.colors.textPrimary }}>
          <Icon name="Gauge" size={46} color={low ? t.colors.red : t.colors.accent} />
          Your allowance
          <span style={{ marginLeft: "auto", fontFamily: t.fonts.mono, fontVariantNumeric: "tabular-nums", color: low ? t.colors.red : t.colors.accent }}>
            {Math.round(pct)}%
          </span>
        </div>
        <div style={{ marginTop: 26, height: 52, borderRadius: 26, background: `${t.colors.textMuted}33`, overflow: "hidden" }}>
          <div
            style={{
              width: `${pct}%`,
              height: "100%",
              borderRadius: 26,
              background: low
                ? `linear-gradient(90deg, ${t.colors.red}, ${t.colors.yellow})`
                : `linear-gradient(90deg, ${t.colors.accent}, ${t.colors.secondary})`,
              boxShadow: `0 0 30px ${low ? t.colors.red : t.colors.accent}66`,
            }}
          />
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        {items.map((it, i) => (
          <MeterRow key={i} item={it} />
        ))}
      </div>
      {caption && (
        <KineticText text={caption.text} at={caption.at} emphasis={caption.emphasis} fontSize={56} font="body" weight={700} lineHeight={1.15} />
      )}
    </AbsoluteFill>
  );
};

const MeterRow: React.FC<{ item: MeterItem }> = ({ item }) => {
  const t = useTheme();
  const enter = useSpringAt(item.at, "snappy");
  const tag = useSpringAt(item.tag?.at ?? 9999, "bouncy");
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        opacity: enter,
        transform: `translateX(${(1 - enter) * -60}px)`,
        fontFamily: t.fonts.body,
        fontWeight: 700,
        fontSize: 44,
        color: t.colors.textPrimary,
      }}
    >
      <div style={{ ...surface(t), width: 76, height: 76, borderRadius: 22, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon name={item.icon} size={42} color={t.colors.accent} />
      </div>
      {item.text}
      {item.tag && (
        <span
          style={{
            marginLeft: "auto",
            padding: "8px 22px",
            borderRadius: 999,
            fontSize: 32,
            border: `3px solid ${item.tag.color}`,
            background: `${item.tag.color}22`,
            color: item.tag.color,
            opacity: tag,
            transform: `scale(${interpolate(tag, [0, 1], [0.6, 1])})`,
          }}
        >
          {item.tag.text}
        </span>
      )}
    </div>
  );
};

/** One-off: a sentence breaking into token-sized pieces. */
const TokenSplit: React.FC<{ title: { text: string; at: number; emphasis?: string[] }; pieces: string[]; at: number; label: { text: string; at: number } }> = ({
  title,
  pieces,
  at,
  label,
}) => {
  const t = useTheme();
  return (
    <AbsoluteFill style={{ padding: "0 70px", justifyContent: "center", gap: 60 }}>
      <KineticText text={title.text} at={title.at} emphasis={title.emphasis} fontSize={78} lineHeight={1.08} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 18, justifyContent: "center" }}>
        {pieces.map((p, i) => (
          <TokenPill key={i} text={p} at={at + i * 0.18} color={i % 2 ? t.colors.secondary : t.colors.accent} />
        ))}
      </div>
      <KineticText text={label.text} at={label.at} fontSize={50} font="body" weight={700} color={t.colors.textMuted} />
    </AbsoluteFill>
  );
};

const TokenPill: React.FC<{ text: string; at: number; color: string }> = ({ text, at, color }) => {
  const t = useTheme();
  const s = useSpringAt(at, "bouncy");
  return (
    <div
      style={{
        padding: "18px 28px",
        borderRadius: 22,
        border: `3px solid ${color}`,
        background: `${color}26`,
        fontFamily: t.fonts.mono,
        fontSize: 64,
        color: t.colors.textPrimary,
        whiteSpace: "pre",
        opacity: s,
        transform: `translateY(${(1 - s) * 50}px) scale(${interpolate(s, [0, 1], [0.7, 1])})`,
      }}
    >
      {text}
    </div>
  );
};

// Times are segment-relative seconds from captions.json word timings.
// Scene 1 times include the 0.5s audio offset.
const SEGMENTS: Segment[] = [
  {
    id: "1-hook",
    scene: 0,
    render: () => (
      <KineticHook
        mode="pop"
        icon={{ name: "Smartphone", at: 0.3 }}
        kicker={{ text: "ChatGPT, from December", at: 0.5, icon: "CalendarDays" }}
        lines={[
          { text: "Your ChatGPT plan", at: 1.1, size: 96 },
          { text: "is becoming a data plan.", at: 3.3, size: 96, emphasis: ["data", "plan."] },
        ]}
        markerAt={4.0}
        punchAt={4.1}
      />
    ),
    sfx: [[4.1, "switch", 0.4]],
  },
  {
    id: "2a-shared",
    scene: 1,
    render: () => (
      <AllowanceMeter
        title={{ text: "One shared allowance", at: 0.1, emphasis: ["shared"] }}
        level={[
          [0, 100],
          [1, 100],
        ]}
        items={[
          { text: "ChatGPT", icon: "MessageCircle", at: 3.1 },
          { text: "Codex, its coding tool", icon: "Code", at: 5.3 },
        ]}
        caption={{ text: "for Plus, Pro and Business plans", at: 1.3, emphasis: ["Plus,", "Pro", "Business"] }}
      />
    ),
    sfx: [
      [3.1, "mouse-click", 0.3],
      [5.3, "mouse-click", 0.3],
    ],
  },
  {
    id: "2b-tokens",
    scene: 1,
    from: 7.0,
    render: () => (
      <TokenSplit
        title={{ text: "Counted in tokens", at: 0.1, emphasis: ["tokens"] }}
        pieces={["Can", " you", " plan", " my", " week", "?"]}
        at={1.5}
        label={{ text: "small chunks of words", at: 1.9 }}
      />
    ),
  },
  {
    id: "3-counts",
    scene: 2,
    render: () => (
      <AllowanceMeter
        title={{ text: "What uses it up", at: 0.1, emphasis: ["uses"] }}
        level={[
          [0, 100],
          [3.4, 100],
          [4.0, 78],
          [4.5, 78],
          [6.4, 31],
        ]}
        items={[
          { text: "Quick chat (Instant)", icon: "Zap", at: 0.2, tag: { text: "free", at: 1.6, color: C.green } },
          { text: "Thinking mode", icon: "Brain", at: 3.2, tag: { text: "uses more", at: 3.8, color: C.red } },
          { text: "Long tasks", icon: "ListChecks", at: 4.3, tag: { text: "uses a lot", at: 5.0, color: C.red } },
        ]}
        caption={{ text: "like video eats your mobile data", at: 7.3, emphasis: ["video"] }}
      />
    ),
    sfx: [
      [1.6, "ding", 0.15],
      [3.8, "mouse-click", 0.3],
      [5.0, "mouse-click", 0.3],
    ],
  },
  {
    id: "4-unknown",
    scene: 3,
    render: () => (
      <AlertCard
        icon="CircleHelp"
        at={0.2}
        kicker="not announced yet"
        title="How big is the allowance?"
        details={[
          { text: "Wait for a reset", at: 4.4, icon: "Clock" },
          { text: "Upgrade your plan", at: 5.4, icon: "CircleArrowUp" },
          { text: "Buy more", at: 6.2, icon: "ShoppingCart" },
        ]}
      />
    ),
    sfx: [[0.4, "switch", 0.35]],
  },
  {
    id: "5a-who",
    scene: 4,
    render: () => (
      <KineticHook
        mode="pop"
        icon={{ name: "MessageCircle", at: 0.1 }}
        lines={[
          { text: "Mostly quick questions?", at: 0.1, size: 84 },
          { text: "You'll barely notice.", at: 1.4, size: 84, emphasis: ["barely"] },
        ]}
      />
    ),
  },
  {
    id: "5b-end",
    scene: 4,
    from: 3.0,
    render: () => (
      <EndCard
        mode="pop"
        big={{ text: "Settings → Usage", at: 2.9, size: 104 }}
        lines={[
          { text: "Use it for real work every day?", at: 0.2 },
          { text: "Check it in December.", at: 5.0, emphasis: ["December."] },
        ]}
        ctaAt={7.2}
        ctaLabel="sources in description"
        url=""
      />
    ),
    sfx: [[2.9, "switch", 0.4]],
  },
];

export const NewsChatgptAllowance: React.FC<NewsChatgptAllowanceProps> = (props) => (
  <VideoShell
    theme="aurora"
    segments={SEGMENTS}
    audioSrc="voiceover/NewsChatgptAllowance/master.mp3"
    captions={captionsData as Caption[]}
    audioDurationSeconds={scenesData.audioDurationSeconds}
    {...props}
  />
);
