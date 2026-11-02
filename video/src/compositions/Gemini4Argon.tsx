import type { Caption } from "@remotion/captions";
import { AbsoluteFill } from "remotion";
import { VideoShell, type Segment } from "@kit/kit/VideoShell";
import { THEMES } from "@kit/kit/theme";
import { CountUp, KineticText } from "@kit/kit/text";
import { KineticHook } from "@kit/scenes/KineticHook";
import { BarRace } from "@kit/scenes/BarRace";
import { StatCards } from "@kit/scenes/StatCards";
import { Timeline } from "@kit/scenes/Timeline";
import { ChatThread } from "@kit/scenes/ChatThread";
import { TerminalDemo } from "@kit/scenes/TerminalDemo";
import { EndCard } from "@kit/scenes/EndCard";
import captionsData from "../../public/voiceover/Gemini4Argon/captions.json";
import scenesData from "../../public/voiceover/Gemini4Argon/scenes.json";

export type Gemini4ArgonProps = {
  sceneDurations: number[];
  audioOffsetFrames: number;
  hideCaptions?: boolean;
  thumbnailSrc?: string;
  thumbnailHoldFrames?: number;
};

const C = THEMES.synth.colors;
const F = THEMES.synth.fonts;
const ARGON = C.accent;
const OPUS = C.secondary;

// Times are segment-relative seconds from captions.json word timings.
// Scene 1 times include the 0.5s audio offset.
const SEGMENTS: Segment[] = [
  {
    id: "1-hook",
    scene: 0,
    render: () => (
      <KineticHook
        mode="pop"
        kicker={{ text: "Gemini 4 Argon", at: 0.5, icon: "Sparkles" }}
        lines={[
          { text: "Half the price of Opus", at: 2.4, size: 104, emphasis: ["Half"] },
          { text: "until Nov 30", at: 4.6, size: 60, color: C.textMuted, font: "body" },
          { text: "Still cost more.", at: 8.0, size: 128, emphasis: ["more."] },
        ]}
        markerAt={8.7}
        punchAt={8.9}
      />
    ),
    sfx: [[8.9, "switch", 0.45]],
  },
  {
    id: "2-bench",
    scene: 1,
    render: () => (
      <BarRace
        title={{ text: "Google's own numbers", at: 0.1, emphasis: ["own"] }}
        unit="%"
        decimals={1}
        min={40}
        max={85}
        groups={[
          {
            label: "DeepSWE v1.1",
            at: 2.2,
            winnerAt: 6.1,
            tag: { text: "Argon wins", color: ARGON },
            bars: [
              { label: "Gemini 4 Argon", value: 77.9, color: ARGON, highlight: true },
              { label: "Opus 5.5", value: 74.2, color: OPUS },
            ],
          },
          {
            label: "Terminal-Bench 4.0",
            at: 7.4,
            winnerAt: 10.7,
            tag: { text: "Opus wins", color: OPUS },
            bars: [
              { label: "Gemini 4 Argon", value: 57.4, color: ARGON },
              { label: "Opus 5.5", value: 66.4, color: OPUS, highlight: true },
            ],
          },
        ]}
        source={{ text: "vendor model card", at: 1.0 }}
      />
    ),
    sfx: [
      [6.1, "switch", 0.35],
      [10.7, "switch", 0.35],
    ],
  },
  {
    id: "3-test",
    scene: 2,
    render: () => (
      <StatCards
        title={{ text: "One real codebase, both models", at: 0.2, emphasis: ["real"] }}
        columns={1}
        cards={[
          { value: 16, suffix: " / 20", label: "runs passed", sub: "Opus: 13 / 20", at: 3.6, icon: "CircleCheck", color: ARGON },
          { value: 2.8, decimals: 1, suffix: "x", label: "output tokens", sub: "vs Opus on the same tasks", at: 7.2, icon: "Layers", color: OPUS },
          { value: 26, prefix: "+", suffix: "%", label: "total cost", sub: "even at the intro price", at: 9.6, icon: "DollarSign", color: C.red },
        ]}
      />
    ),
    sfx: [
      [3.6, "mouse-click", 0.3],
      [7.2, "mouse-click", 0.3],
      [9.6, "switch", 0.4],
    ],
  },
  {
    id: "4-price",
    scene: 3,
    render: () => (
      <Timeline
        title={{ text: "The intro price ends", at: 0.1, emphasis: ["ends"] }}
        events={[
          { label: "Oct 13", title: "Generally available", at: 0.2 },
          { label: "Nov 30", title: "Last day at $2 / $10", sub: "per 1M tokens in / out", at: 0.5 },
          { label: "Dec 1", title: "Doubles to Opus pricing", sub: "$4 / $20 per 1M", at: 1.3, color: C.red, icon: "TrendingUp" },
          { label: "Bill", title: "Same test: about 2.5x Opus", at: 4.9, color: C.red, icon: "Receipt" },
        ]}
      />
    ),
    sfx: [[4.9, "ding", 0.2]],
  },
  {
    id: "5-speed",
    scene: 4,
    render: () => (
      <>
        <ChatThread
          title={{ text: "About 2x slower per run", at: 0.4, emphasis: ["slower"] }}
          aiName="Gemini 4 Argon"
          aiColor={ARGON}
          messages={[{ from: "ai", text: "ok", at: 3.0, typing: 2.7 }]}
        />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 260, gap: 10 }}>
          <CountUp
            to={37}
            at={3.0}
            seconds={2.7}
            suffix="s"
            style={{ fontFamily: F.display, fontWeight: 800, fontSize: 300, color: C.red, lineHeight: 1 }}
          />
          <KineticText text="to say one word" at={3.4} fontSize={58} font="body" weight={700} color={C.textMuted} />
        </AbsoluteFill>
      </>
    ),
    sfx: [[5.7, "ding", 0.25]],
  },
  {
    id: "6-setup",
    scene: 5,
    render: () => (
      <TerminalDemo
        heading={{ text: "Run it from Claude Code", at: 0.1, emphasis: ["Claude", "Code"] }}
        fontSize={28}
        lines={[
          { kind: "comment", text: "local LiteLLM proxy", at: 2.8 },
          { kind: "cmd", text: "litellm --config litellm.yaml --port 4000", at: 3.0, typeSeconds: 0.8 },
          { kind: "cmd", text: "export ANTHROPIC_BASE_URL=http://localhost:4000", at: 4.0, typeSeconds: 0.6 },
          { kind: "cmd", text: "export DISABLE_PROMPT_CACHING=1", at: 5.0, typeSeconds: 0.6 },
          { kind: "comment", text: "skip it and every request fails:", at: 8.0, tone: "warn" },
          { kind: "out", text: "Explicit caching is not supported", at: 8.6, tone: "err" },
          { kind: "out", text: "for models/gemini-4-argon", at: 8.7, tone: "err" },
        ]}
        highlight={{ line: 3, at: 6.0 }}
      />
    ),
    sfx: [[6.0, "mouse-click", 0.3]],
  },
  {
    id: "7-end",
    scene: 6,
    render: () => (
      <EndCard
        mode="pop"
        big={{ text: "$58 vs $46", at: 3.9, size: 150 }}
        lines={[
          { text: "Test it while it's cheap.", at: 0.1 },
          { text: "Compare the final bill.", at: 2.6, emphasis: ["bill."] },
        ]}
        ctaAt={6.2}
      />
    ),
    sfx: [[3.9, "switch", 0.4]],
  },
];

export const Gemini4Argon: React.FC<Gemini4ArgonProps> = (props) => (
  <VideoShell
    theme="synth"
    segments={SEGMENTS}
    audioSrc="voiceover/Gemini4Argon/master.mp3"
    captions={captionsData as Caption[]}
    audioDurationSeconds={scenesData.audioDurationSeconds}
    {...props}
  />
);
