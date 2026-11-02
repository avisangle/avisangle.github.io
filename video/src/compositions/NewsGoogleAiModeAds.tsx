import type { Caption } from "@remotion/captions";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { VideoShell, type Segment } from "@kit/kit/VideoShell";
import { surface, useTheme, type ThemeName } from "@kit/kit/theme";
import { KineticText } from "@kit/kit/text";
import { Icon, type IconName } from "@kit/kit/fx";
import { useSpringAt } from "@kit/lib/motion";
import { KineticHook } from "@kit/scenes/KineticHook";
import { EndCard } from "@kit/scenes/EndCard";
import captionsData from "../../public/voiceover/NewsGoogleAiModeAds/captions.json";
import scenesData from "../../public/voiceover/NewsGoogleAiModeAds/scenes.json";

export type NewsGoogleAiModeAdsProps = {
  sceneDurations: number[];
  audioOffsetFrames: number;
  hideCaptions?: boolean;
  thumbnailSrc?: string;
  thumbnailHoldFrames?: number;
  theme?: ThemeName;
};

type Txt = { text: string; at: number; emphasis?: string[] };

const SponsoredTag: React.FC<{ at: number; scale?: number }> = ({ at, scale = 1 }) => {
  const t = useTheme();
  const s = useSpringAt(at, "bouncy");
  return (
    <span
      style={{
        padding: `${6 * scale}px ${18 * scale}px`,
        borderRadius: 999,
        fontFamily: t.fonts.body,
        fontWeight: 800,
        fontSize: 28 * scale,
        color: t.colors.yellow,
        border: `${3 * scale}px solid ${t.colors.yellow}`,
        background: `${t.colors.yellow}22`,
        opacity: s,
        transform: `scale(${interpolate(s, [0, 1], [0.5, 1])})`,
        display: "inline-block",
      }}
    >
      Sponsored
    </span>
  );
};

type Product = { name: string; price: string; icon: IconName; at: number; sponsored?: number };

/** One-off: mock of an AI Mode answer with product rows; one row turns into an ad. */
const AiAnswerMock: React.FC<{
  title: Txt;
  query: { text: string; at: number };
  answerAt: number;
  products: Product[];
  /** Zoom on the sponsored row from this time. */
  focusAt?: number;
  caption?: Txt;
}> = ({ title, query, answerAt, products, focusAt, caption }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const q = useSpringAt(query.at, "snappy");
  const a = useSpringAt(answerAt, "snappy");
  const focus = useSpringAt(focusAt ?? 9999, "gentle");
  const pulse = 1 + 0.03 * Math.sin((frame / fps) * 6) * focus;
  return (
    <AbsoluteFill style={{ padding: "0 64px", justifyContent: "center", gap: 36 }}>
      <KineticText text={title.text} at={title.at} emphasis={title.emphasis} fontSize={80} lineHeight={1.05} />
      <div
        style={{
          alignSelf: "flex-end",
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
          <Icon name="Sparkles" size={36} color={t.colors.secondary} />
          AI Mode
        </div>
        <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 12 }}>
          {[0.92, 0.78].map((w, i) => (
            <div key={i} style={{ height: 22, width: `${w * 100}%`, borderRadius: 11, background: `${t.colors.textMuted}40` }} />
          ))}
        </div>
        <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 16 }}>
          {products.map((p, i) => (
            <ProductRow key={i} p={p} focus={p.sponsored !== undefined ? focus : 0} pulse={p.sponsored !== undefined ? pulse : 1} />
          ))}
        </div>
      </div>
      {caption && <KineticText text={caption.text} at={caption.at} emphasis={caption.emphasis} fontSize={56} font="body" weight={700} lineHeight={1.15} />}
    </AbsoluteFill>
  );
};

const ProductRow: React.FC<{ p: Product; focus: number; pulse: number }> = ({ p, focus, pulse }) => {
  const t = useTheme();
  const enter = useSpringAt(p.at, "snappy");
  const ad = useSpringAt(p.sponsored ?? 9999, "snappy");
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: "16px 20px",
        borderRadius: 24,
        border: `3px solid ${ad > 0.5 ? t.colors.yellow : "transparent"}`,
        background: `${t.colors.yellow}${Math.round(ad * 24).toString(16).padStart(2, "0")}`,
        opacity: enter,
        transform: `translateX(${(1 - enter) * -50}px) scale(${(1 + 0.08 * focus) * pulse})`,
        transformOrigin: "50% 50%",
      }}
    >
      <div style={{ width: 72, height: 72, borderRadius: 18, background: `${t.colors.accent}26`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon name={p.icon} size={40} color={t.colors.accent} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <span style={{ fontFamily: t.fonts.body, fontWeight: 700, fontSize: 36, color: t.colors.textPrimary }}>{p.name}</span>
        <span style={{ fontFamily: t.fonts.mono, fontSize: 28, color: t.colors.textMuted }}>{p.price}</span>
      </div>
      {p.sponsored !== undefined && (
        <span style={{ marginLeft: "auto" }}>
          <SponsoredTag at={p.sponsored} />
        </span>
      )}
    </div>
  );
};

/** One-off: country chips, a "now" group and a muted "later" group. */
const CountryChips: React.FC<{
  title: Txt;
  now: Array<{ name: string; at: number }>;
  later: { label: Txt; items: Array<{ name: string; at: number }> };
}> = ({ title, now, later }) => {
  const t = useTheme();
  return (
    <AbsoluteFill style={{ padding: "0 64px", justifyContent: "center", gap: 44 }}>
      <KineticText text={title.text} at={title.at} emphasis={title.emphasis} fontSize={84} lineHeight={1.05} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
        {now.map((c, i) => (
          <Chip key={c.name} text={c.name} at={c.at} color={i < 4 ? t.colors.accent : t.colors.secondary} big={i < 4} />
        ))}
      </div>
      <KineticText text={later.label.text} at={later.label.at} emphasis={later.label.emphasis} fontSize={52} font="body" weight={700} color={t.colors.textMuted} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
        {later.items.map((c) => (
          <Chip key={c.name} text={c.name} at={c.at} color={t.colors.textMuted} dashed big />
        ))}
      </div>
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

/** One-off: sponsored vs regular result, "about the same" clicks. */
const ClickTie: React.FC<{ title: Txt; cardsAt: number; tieAt: number; lines: Txt[] }> = ({ title, cardsAt, tieAt, lines }) => {
  const t = useTheme();
  const l = useSpringAt(cardsAt, "snappy");
  const r = useSpringAt(cardsAt + 0.3, "snappy");
  const tie = useSpringAt(tieAt, "bouncy");
  const card = (label: React.ReactNode, s: number, color: string) => (
    <div
      style={{
        ...surface(t),
        flex: 1,
        borderRadius: 32,
        padding: "36px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 22,
        border: `3px solid ${color}`,
        opacity: s,
        transform: `translateY(${(1 - s) * 40}px)`,
      }}
    >
      <Icon name="ShoppingBag" size={72} color={color} />
      {label}
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: t.fonts.body, fontWeight: 700, fontSize: 32, color: t.colors.textMuted }}>
        <Icon name="MousePointerClick" size={34} color={t.colors.textMuted} />
        clicks
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={{ padding: "0 64px", justifyContent: "center", gap: 50 }}>
      <KineticText text={title.text} at={title.at} emphasis={title.emphasis} fontSize={78} lineHeight={1.08} />
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        {card(<SponsoredTag at={cardsAt} scale={1.3} />, l, t.colors.yellow)}
        <div
          style={{
            fontFamily: t.fonts.display,
            fontSize: 110,
            fontWeight: 800,
            color: t.colors.accent,
            opacity: tie,
            transform: `scale(${interpolate(tie, [0, 1], [0.3, 1])})`,
          }}
        >
          ≈
        </div>
        {card(
          <span style={{ fontFamily: t.fonts.body, fontWeight: 800, fontSize: 36, color: t.colors.textPrimary, padding: "8px 0" }}>Regular</span>,
          r,
          t.colors.accent,
        )}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {lines.map((ln, i) => (
          <KineticText key={i} text={ln.text} at={ln.at} emphasis={ln.emphasis} fontSize={58} font="body" weight={700} lineHeight={1.15} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

const PRODUCTS = (sponsoredAt: number, rowsAt: number): Product[] => [
  { name: "TrailFlex Runner", price: "$89", icon: "Footprints", at: rowsAt },
  { name: "Swift Road 3", price: "$95", icon: "Footprints", at: rowsAt + 0.25, sponsored: sponsoredAt },
  { name: "Daily Pace", price: "$72", icon: "Footprints", at: rowsAt + 0.5 },
];

// Times are segment-relative seconds from captions.json word timings.
// Scene 1 times include the 0.5s audio offset.
const SEGMENTS: Segment[] = [
  {
    id: "1-hook",
    scene: 0,
    render: () => (
      <KineticHook
        mode="pop"
        icon={{ name: "Search", at: 0.3 }}
        kicker={{ text: "Google Search", at: 0.5, icon: "Megaphone" }}
        lines={[
          { text: "Google's AI chat", at: 1.1, size: 96 },
          { text: "now shows ads.", at: 3.1, size: 96, emphasis: ["ads."] },
          { text: "In 10 more countries.", at: 5.5, size: 64 },
        ]}
        markerAt={3.5}
        punchAt={3.5}
      />
    ),
    sfx: [[3.5, "switch", 0.4]],
  },
  {
    id: "2a-what",
    scene: 1,
    render: () => (
      <AiAnswerMock
        title={{ text: "It's called AI Mode", at: 0.3, emphasis: ["AI", "Mode"] }}
        query={{ text: "best running shoes under $100?", at: 2.4 }}
        answerAt={3.8}
        products={PRODUCTS(6.3, 4.2)}
      />
    ),
    sfx: [[6.3, "ding", 0.2]],
  },
  {
    id: "2b-countries",
    scene: 1,
    from: 8.4,
    render: () => (
      <CountryChips
        title={{ text: "Now in 10 more countries", at: 0.1, emphasis: ["10"] }}
        now={[
          { name: "India", at: 0.5 },
          { name: "Canada", at: 1.2 },
          { name: "Australia", at: 2.2 },
          { name: "Nigeria", at: 2.8 },
          ...["Kenya", "Malaysia", "New Zealand", "Pakistan", "Philippines", "Singapore"].map((name, i) => ({ name, at: 3.7 + i * 0.1 })),
        ]}
        later={{
          label: { text: "Later this year", at: 4.9 },
          items: [
            { name: "UK", at: 5.1 },
            { name: "Brazil", at: 6.0 },
            { name: "Mexico", at: 6.5 },
          ],
        }}
      />
    ),
    sfx: [[3.7, "mouse-click", 0.25]],
  },
  {
    id: "3-label",
    scene: 2,
    render: () => (
      <AiAnswerMock
        title={{ text: "Look for the label", at: 0.1, emphasis: ["label"] }}
        query={{ text: "best running shoes under $100?", at: -1 }}
        answerAt={-1}
        products={PRODUCTS(-1, -1)}
        focusAt={1.1}
        caption={{ text: "Off switch? Google hasn't mentioned one.", at: 2.6, emphasis: ["hasn't"] }}
      />
    ),
    sfx: [[1.1, "mouse-click", 0.3]],
  },
  {
    id: "4-clicks",
    scene: 3,
    render: () => (
      <ClickTie
        title={{ text: "Google says people click both about the same", at: 1.9, emphasis: ["about", "the", "same"] }}
        cardsAt={3.6}
        tieAt={4.8}
        lines={[
          { text: "Great for Google.", at: 7.0, emphasis: ["Google."] },
          { text: "Less great if you missed the label.", at: 8.4, emphasis: ["missed"] },
        ]}
      />
    ),
    sfx: [[4.8, "switch", 0.35]],
  },
  {
    id: "5a-you",
    scene: 4,
    render: () => (
      <KineticHook
        mode="pop"
        icon={{ name: "Store", at: 0.1 }}
        lines={[
          { text: "Shopping with AI Mode?", at: 0.2, size: 80 },
          { text: "Think: a shop assistant", at: 1.9, size: 80 },
          { text: "paid by some brands.", at: 3.6, size: 80, emphasis: ["paid"] },
        ]}
      />
    ),
  },
  {
    id: "5b-end",
    scene: 4,
    from: 5.2,
    render: () => (
      <EndCardThemed
        mode="pop"
        big={{ text: "Sponsored?", at: 2.0, size: 120 }}
        lines={[
          { text: "Still handy.", at: 0.2 },
          { text: "Check before you buy.", at: 1.3, emphasis: ["before"] },
        ]}
        ctaAt={4.4}
        ctaLabel="sources in description"
        url=""
      />
    ),
    sfx: [[2.0, "switch", 0.4]],
  },
];

/** EndCard with the big line in the active theme's yellow (matches the Sponsored tag). */
const EndCardThemed: React.FC<React.ComponentProps<typeof EndCard>> = (p) => {
  const t = useTheme();
  return <EndCard {...p} big={p.big && { ...p.big, color: t.colors.yellow }} />;
};

export const NewsGoogleAiModeAds: React.FC<NewsGoogleAiModeAdsProps> = ({ theme = "aurora", ...props }) => (
  <VideoShell
    theme={theme}
    segments={SEGMENTS}
    audioSrc="voiceover/NewsGoogleAiModeAds/master.mp3"
    captions={captionsData as Caption[]}
    audioDurationSeconds={scenesData.audioDurationSeconds}
    {...props}
  />
);
