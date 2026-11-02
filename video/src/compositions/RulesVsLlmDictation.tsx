import { AbsoluteFill, Easing, Sequence, staticFile, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import type { TransitionPresentation } from "@remotion/transitions";
import { Versus } from "@kit/scenes/Versus";
import { DiffReveal } from "@kit/scenes/DiffReveal";
import { FlowDiagram } from "@kit/scenes/FlowDiagram";
import { ComparisonSplit } from "@kit/scenes/ComparisonSplit";
import { MetricMorph } from "@kit/scenes/MetricMorph";
import { Outro } from "@kit/scenes/Outro";
import { CaptionStrip } from "@kit/scenes/CaptionStrip";
import { ThumbnailHold } from "@kit/scenes/ThumbnailHold";
import { Backdrop, SceneShell } from "@kit/scenes/SceneShell";
import { COLORS, FONTS, SAFE_AREA_BOTTOM } from "@kit/lib/theme";
import captionsData from "../../public/voiceover/RulesVsLlmDictation/captions.json";
import scenesData from "../../public/voiceover/RulesVsLlmDictation/scenes.json";

export type RulesVsLlmDictationProps = {
  sceneDurations: number[];
  audioOffsetFrames: number;
  hideCaptions?: boolean;
  thumbnailSrc?: string;
  thumbnailHoldFrames?: number;
  /** Thumbnail-only headline overlay (used when rendering the still). */
  posterText?: string[];
};

const VO_BASE = "voiceover/RulesVsLlmDictation";
const MASTER_AUDIO = `${VO_BASE}/master.mp3`;

// Transition length. Each cut is centred on the scene boundary, so scene
// content stays in sync with the VO (visuals lead by TRANSITION / 2).
const TRANSITION = 14;
const HALF = TRANSITION / 2;
// Scene 4 (18s) is split into two visual beats at this point.
const SCENE4_SPLIT_SECONDS = 11.5;

// Scene-relative times below come from captions.json word timings.
// Scene 1 carries the 0.5s audio offset, so its times are word time + 0.5.

const GREEN = COLORS.green;
const PURPLE = COLORS.purple;

const renderVersusHook = () => (
  <Versus
    left={{ label: "Rules", sub: "hand-written · offline", color: GREEN, at: 1.1 }}
    right={{ label: "2 cloud LLMs", sub: "AI cleanup", color: PURPLE, at: 2.6 }}
    vsAt={2.0}
    kicker={{ text: "tested on my own dictation", at: 4.0 }}
    winner={{ side: "left", at: 5.6, stamp: "WINNER" }}
  />
);

const renderDiff = () => (
  <DiffReveal
    tokens={[
      { text: "um", at: 2.1, drop: true },
      { text: "so", at: 2.9, drop: true },
      { text: "move", at: 3.2 },
      { text: "the", at: 3.4 },
      { text: "call", at: 3.6 },
      { text: "to", at: 3.8 },
      { text: "tuesday", at: 3.9, drop: true },
      { text: "scratch", at: 4.7, drop: true },
      { text: "that", at: 5.3, drop: true },
      { text: "wednesday", at: 5.7 },
      { text: "and", at: 6.7 },
      { text: "let", at: 6.9 },
      { text: "sam", at: 7.1 },
      { text: "know", at: 7.4 },
    ]}
    strikeAt={8.0}
    result={[
      { text: "M", fix: true },
      { text: "ove the call to " },
      { text: "Wednesday", fix: true },
      { text: " and let " },
      { text: "Sam", fix: true },
      { text: " know" },
      { text: ".", fix: true },
    ]}
    resultAt={9.3}
  />
);

const renderTwoPaths = () => (
  <FlowDiagram
    title={{ text: "Two ways to clean it up", at: 0.2 }}
    nodes={[
      { id: "raw", x: 540, y: 400, w: 600, h: 130, label: "raw transcript", mono: true, at: 0.3 },
      { id: "ai", x: 790, y: 820, w: 420, h: 200, label: "AI", sub: "cloud · rewrites freely", color: PURPLE, at: 2.0 },
      { id: "rules", x: 290, y: 820, w: 420, h: 200, label: "Rules", sub: "on your computer", color: GREEN, at: 4.3 },
      { id: "score", x: 540, y: 1230, w: 760, h: 150, label: "scored vs what I meant", color: COLORS.accent, at: 6.9, glowAt: 8.3 },
    ]}
    edges={[
      { from: "raw", to: "ai", at: 2.0, color: PURPLE },
      { from: "raw", to: "rules", at: 4.3, color: GREEN },
      { from: "rules", to: "score", at: 6.9, color: GREEN, dotAt: 7.4 },
      { from: "ai", to: "score", at: 7.1, color: PURPLE, dotAt: 7.6 },
    ]}
  />
);

const renderScoreboard = () => (
  <Versus
    left={{ label: "Rules", sub: "offline", color: GREEN, at: 0 }}
    right={{ label: "AI", sub: "2 cloud models", color: PURPLE, at: 0.15 }}
    vsAt={0.3}
    rows={[
      { label: "Everyday speech", winner: "left", at: 0.4, checkAt: 1.7 },
      { label: "Odd edge cases", winner: "right", at: 4.6, checkAt: 5.3 },
      { label: "Keeps your words", winner: "left", at: 8.4, checkAt: 9.0 },
    ]}
  />
);

const renderWorstCase = () => (
  <ComparisonSplit
    header="Worst case"
    layout="stacked"
    delays={{ left: 0.4, right: 3.0, verdict: 5.4 }}
    left={{
      label: "Rules",
      body: "a missed comma",
      color: COLORS.yellow,
      example: { before: "Thanks", mark: ",", after: " Sam, see you Wednesday.", markStyle: "missing", note: "still means what you said" },
    }}
    right={{
      label: "AI",
      body: "a word you never said",
      color: COLORS.red,
      example: { before: "Move the call to ", mark: "Thursday", after: " and let Sam know.", markStyle: "wrong", note: "you said Wednesday" },
    }}
    verdict={{ text: "rules fail small", color: GREEN }}
  />
);

const renderMetric = () => (
  <MetricMorph
    header={{ text: "146 AI cleanup calls", at: 0.9 }}
    total={146}
    highlight={50}
    gridAt={0.9}
    countFrom={2.2}
    countTo={4.0}
    totalLabelAt={3.5}
    caption={{ text: "same answer the rules already had", at: 5.0 }}
    payoff={{ text: "1 in 3", at: 6.2 }}
  />
);

const renderGate = () => (
  <FlowDiagram
    title={{ text: "Short phrase? Skip the AI.", at: 3.6 }}
    nodes={[
      { id: "say", x: 540, y: 330, w: 640, h: 140, label: "“move it to Friday”", sub: "4 words", mono: true, at: 0.1 },
      { id: "gate", x: 540, y: 740, w: 460, h: 400, label: "under 6 words?", shape: "diamond", color: COLORS.accent, at: 2.4 },
      { id: "rules", x: 270, y: 1200, w: 420, h: 180, label: "Rules output", sub: "instant · free", color: GREEN, at: 3.4, glowAt: 4.6 },
      { id: "ai", x: 810, y: 1200, w: 420, h: 180, label: "AI", sub: "skipped", color: PURPLE, at: 3.4, dimAt: 4.2 },
    ]}
    edges={[
      { from: "say", to: "gate", at: 0.8, dotAt: 2.5, dotSeconds: 0.6 },
      { from: "gate", to: "rules", at: 3.4, color: GREEN, label: "yes", dotAt: 3.9 },
      { from: "gate", to: "ai", at: 3.4, color: PURPLE, label: "no", dimAt: 4.2 },
    ]}
  />
);

const renderOutro = () => (
  <Outro
    bigNumber="1 in 3"
    bigNumberSize={230}
    bigNumberColor={COLORS.accent}
    subhead="AI calls added nothing"
    caption="test the boring version first"
    url="avinashsangle.com"
    ctaLabel="link in description"
  />
);

type Segment = {
  id: string;
  /** Index into sceneDurations this segment belongs to. */
  scene: number;
  render: () => React.ReactNode;
};

const SEGMENTS: Segment[] = [
  { id: "1-versus", scene: 0, render: renderVersusHook },
  { id: "2-diff", scene: 1, render: renderDiff },
  { id: "3-two-paths", scene: 2, render: renderTwoPaths },
  { id: "4a-scoreboard", scene: 3, render: renderScoreboard },
  { id: "4b-worst-case", scene: 3, render: renderWorstCase },
  { id: "5-metric", scene: 4, render: renderMetric },
  { id: "6-gate", scene: 5, render: renderGate },
  { id: "7-outro", scene: 6, render: renderOutro },
];

// Presentation for the cut INTO segment i (i >= 1). Direction carries
// meaning: from-right = next step, from-bottom = drilling into detail.
// The presentation types differ per transition, so widen to a shared type.
type AnyPresentation = TransitionPresentation<Record<string, unknown>>;
const TRANSITIONS_IN: AnyPresentation[] = [
  slide({ direction: "from-right" }) as unknown as AnyPresentation,
  slide({ direction: "from-right" }) as unknown as AnyPresentation,
  slide({ direction: "from-bottom" }) as unknown as AnyPresentation,
  slide({ direction: "from-right" }) as unknown as AnyPresentation,
  slide({ direction: "from-bottom" }) as unknown as AnyPresentation,
  slide({ direction: "from-right" }) as unknown as AnyPresentation,
  slide({ direction: "from-right" }) as unknown as AnyPresentation,
  fade() as unknown as AnyPresentation,
];

const timing = linearTiming({
  durationInFrames: TRANSITION,
  easing: Easing.bezier(0.65, 0, 0.35, 1),
});

// SFX cues, scene-relative to a segment: [segment index, seconds, file, volume].
const SFX_CUES: Array<[number, number, string, number]> = [
  [0, 1.1, "whoosh", 0.35],
  [0, 2.6, "whoosh", 0.35],
  [0, 5.6, "switch", 0.5],
  [1, 8.0, "mouse-click", 0.35],
  [1, 9.3, "switch", 0.35],
  [3, 1.7, "switch", 0.4],
  [3, 5.3, "switch", 0.4],
  [3, 9.0, "switch", 0.4],
  [5, 6.2, "ding", 0.25],
  [6, 3.9, "mouse-click", 0.35],
];

export const RulesVsLlmDictation: React.FC<RulesVsLlmDictationProps> = ({
  sceneDurations,
  audioOffsetFrames,
  hideCaptions = false,
  thumbnailSrc,
  thumbnailHoldFrames = 0,
  posterText,
}) => {
  const { fps } = useVideoConfig();
  const showThumbnailHold = Boolean(thumbnailSrc) && thumbnailHoldFrames > 0;

  // Base (no-transition) segment lengths: scene 4 splits into two.
  const split = Math.round(SCENE4_SPLIT_SECONDS * fps);
  const base = SEGMENTS.map((seg) => {
    const d = sceneDurations[seg.scene] ?? 60;
    if (seg.id === "4a-scoreboard") return split;
    if (seg.id === "4b-worst-case") return d - split;
    return d;
  });

  // Extend each sequence so every cut is centred on the original boundary
  // and the total length is unchanged.
  const last = base.length - 1;
  const durations = base.map((d, i) => d + (i === 0 || i === last ? HALF : TRANSITION));
  const starts: number[] = [];
  base.reduce((acc, d, i) => {
    starts.push(i === 0 ? 0 : acc - HALF);
    return acc + d;
  }, 0);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Backdrop accent={COLORS.accent} secondary={COLORS.purple} />
      <Sequence from={showThumbnailHold ? thumbnailHoldFrames : 0} name="scenes">
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: SAFE_AREA_BOTTOM,
          }}
        >
          <TransitionSeries>
            {SEGMENTS.flatMap((seg, i) => {
              const items = [];
              if (i > 0) {
                items.push(
                  <TransitionSeries.Transition
                    key={`t-${seg.id}`}
                    presentation={TRANSITIONS_IN[i]}
                    timing={timing}
                  />,
                );
              }
              items.push(
                <TransitionSeries.Sequence
                  key={seg.id}
                  durationInFrames={durations[i]}
                  name={seg.id}
                >
                  <SceneShell>{seg.render()}</SceneShell>
                </TransitionSeries.Sequence>,
              );
              return items;
            })}
          </TransitionSeries>
        </div>
        {starts.slice(1).map((s, i) => (
          <Sequence key={`whoosh-${i}`} from={s} durationInFrames={20} name="sfx-transition">
            <Audio src={staticFile("sfx/whoosh.wav")} volume={0.3} />
          </Sequence>
        ))}
        {SFX_CUES.map(([segIdx, sec, file, vol], i) => (
          <Sequence
            key={`sfx-${i}`}
            from={starts[segIdx] + Math.round(sec * fps)}
            durationInFrames={45}
            name={`sfx-${file}`}
          >
            <Audio src={staticFile(`sfx/${file}.wav`)} volume={vol} />
          </Sequence>
        ))}
      </Sequence>
      <Sequence from={audioOffsetFrames}>
        <Audio src={staticFile(MASTER_AUDIO)} />
        {!hideCaptions && (
          <CaptionStrip
            captions={captionsData as Caption[]}
            audioDurationSeconds={scenesData.audioDurationSeconds}
          />
        )}
      </Sequence>
      {posterText && (
        <AbsoluteFill
          style={{
            justifyContent: "flex-end",
            alignItems: "center",
            paddingBottom: 300,
          }}
        >
          {posterText.map((line, i) => (
            <div
              key={line}
              style={{
                fontFamily: FONTS.sans,
                fontWeight: 800,
                fontSize: 118,
                lineHeight: 1.02,
                letterSpacing: -3,
                textAlign: "center",
                color: i === posterText.length - 1 ? COLORS.accent : COLORS.textPrimary,
              }}
            >
              {line}
            </div>
          ))}
        </AbsoluteFill>
      )}
      {showThumbnailHold && thumbnailSrc && (
        <Sequence durationInFrames={thumbnailHoldFrames} name="thumbnail-hold">
          <ThumbnailHold src={thumbnailSrc} />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
