import type { Caption } from "@remotion/captions";
import { useVideoConfig } from "remotion";
import { VideoShell, type Segment } from "../kit/VideoShell";
import { THEMES, type BackdropVariant, type ThemeName, type TransitionName } from "../kit/theme";
import { cueToVoSeconds, isCue, resolveProps, voToSegmentSeconds, type ScenesTiming } from "../kit/cues";
import { AlertCard } from "../scenes/AlertCard";
import { AnswerCard } from "../scenes/AnswerCard";
import { BarRace } from "../scenes/BarRace";
import { ChatThread } from "../scenes/ChatThread";
import { ChipCloud } from "../scenes/ChipCloud";
import { DiffReveal } from "../scenes/DiffReveal";
import { EndCard } from "../scenes/EndCard";
import { FlowDiagram } from "../scenes/FlowDiagram";
import { KineticHook } from "../scenes/KineticHook";
import { MetricMorph } from "../scenes/MetricMorph";
import { RadialHub } from "../scenes/RadialHub";
import { SettingsToggles } from "../scenes/SettingsToggles";
import { StatCards } from "../scenes/StatCards";
import { StepList } from "../scenes/StepList";
import { Timeline } from "../scenes/Timeline";
import { Versus } from "../scenes/Versus";
import type { VideoFormat } from "../Root";

/**
 * NewsShort: one composition for every news Short. The video is data
 * (`posts/<slug>/spec.json`), so a new episode needs no TSX.
 * Props carry the VO timing and captions, so `npm run news:render` can feed
 * any slug through this single registered composition.
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const VISUALS: Record<string, React.FC<any>> = {
  AlertCard,
  AnswerCard,
  BarRace,
  ChatThread,
  ChipCloud,
  DiffReveal,
  EndCard,
  FlowDiagram,
  KineticHook,
  MetricMorph,
  RadialHub,
  SettingsToggles,
  StatCards,
  StepList,
  Timeline,
  Versus,
};

export type SpecSegment = {
  id: string;
  /** VO scene index (0-based) this visual belongs to. */
  scene: number;
  /** Seconds or "@word" cue inside the VO scene. Default 0. */
  from?: number | string;
  visual: string;
  props: Record<string, unknown>;
  transition?: TransitionName;
  sfx?: Array<[number | string, string, number]>;
  push?: number;
};

export type NewsSpec = {
  theme?: ThemeName;
  backdrop?: BackdropVariant;
  segments: SpecSegment[];
};

export type NewsShortProps = {
  /** public/ folder holding master.mp3 (voiceover/<slug>). */
  voiceDir: string;
  spec: NewsSpec;
  scenesData: ScenesTiming & { audioDurationSeconds: number };
  captions: Caption[];
  theme?: ThemeName;
  sceneDurations: number[];
  audioOffsetFrames: number;
  hideCaptions?: boolean;
  thumbnailSrc?: string;
  thumbnailHoldFrames?: number;
  format?: VideoFormat;
};

export const NewsShort: React.FC<NewsShortProps> = ({ voiceDir, spec, scenesData, captions, theme, ...shell }) => {
  const { fps } = useVideoConfig();
  const th: ThemeName = theme ?? spec.theme ?? "paper";
  const lead = scenesData.audioOffsetFrames;
  const sceneStarts: number[] = [];
  shell.sceneDurations.reduce((acc, d) => (sceneStarts.push(acc), acc + d), 0);

  const segments: Segment[] = spec.segments.map((s) => {
    const Visual = VISUALS[s.visual];
    if (!Visual) throw new Error(`Segment ${s.id}: unknown visual "${s.visual}". Known: ${Object.keys(VISUALS).join(", ")}`);
    if (sceneStarts[s.scene] === undefined) throw new Error(`Segment ${s.id}: no VO scene ${s.scene}`);
    const voSec = (cue: string) => cueToVoSeconds(cue, s.scene, scenesData, captions);
    const from = isCue(s.from) ? voToSegmentSeconds(voSec(s.from), sceneStarts[s.scene], lead, fps) : (s.from ?? 0);
    const segStart = sceneStarts[s.scene] + Math.round(from * fps);
    const toSeconds = (cue: string) => +voToSegmentSeconds(voSec(cue), segStart, lead, fps).toFixed(2);
    const props = resolveProps(s.props, { toSeconds, colors: THEMES[th].colors }) as Record<string, unknown>;
    return {
      id: s.id,
      scene: s.scene,
      from,
      // eslint-disable-next-line @remotion/non-pure-animation -- segment cut name, not a CSS transition
      transition: s.transition,
      push: s.push,
      sfx: s.sfx?.map(([sec, file, vol]) => [isCue(sec) ? toSeconds(sec) : sec, file, vol] as [number, string, number]),
      render: () => <Visual {...props} />,
    };
  });

  return (
    <VideoShell
      theme={th}
      backdrop={spec.backdrop}
      segments={segments}
      audioSrc={`${voiceDir}/master.mp3`}
      captions={captions}
      audioDurationSeconds={scenesData.audioDurationSeconds}
      {...shell}
    />
  );
};
