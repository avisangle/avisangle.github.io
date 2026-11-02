import { AbsoluteFill, Easing, Sequence, staticFile, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { CaptionStrip } from "../scenes/CaptionStrip";
import { ThumbnailHold } from "../scenes/ThumbnailHold";
import { SAFE_AREA_BOTTOM } from "../lib/theme";
import { Backdrop } from "./backgrounds";
import { SceneShell } from "./SceneShell";
import { THEMES, ThemeProvider, type BackdropVariant, type ThemeName, type TransitionName } from "./theme";
import { presentationFor, transitionSfx } from "./transitions";

/**
 * VideoShell — the whole Short skeleton, so a composition is just data:
 * theme + backdrop, scene track with centred transitions, SFX, voiceover,
 * captions, thumbnail hold and optional poster text.
 *
 * A segment belongs to a VO scene (`scene`) and may start part-way into it
 * (`from`, seconds). Segment lengths fall out of the next segment's start,
 * so splitting a long VO scene into two visuals is one extra entry.
 */
export type Segment = {
  id: string;
  scene: number;
  /** Seconds into the VO scene where this visual starts. Default 0. */
  from?: number;
  render: () => React.ReactNode;
  /** Cut INTO this segment. Defaults to the theme's transition. */
  transition?: TransitionName;
  /** In-scene sound cues: [seconds, sfx file (public/sfx), volume]. */
  sfx?: Array<[number, string, number]>;
  /** Camera push across the segment. 0 disables. */
  push?: number;
};

export type VideoShellProps = {
  theme: ThemeName;
  backdrop?: BackdropVariant;
  segments: Segment[];
  sceneDurations: number[];
  audioOffsetFrames: number;
  /** public/ path of the master VO. */
  audioSrc: string;
  captions: Caption[];
  audioDurationSeconds: number;
  hideCaptions?: boolean;
  thumbnailSrc?: string;
  thumbnailHoldFrames?: number;
  /** Thumbnail-only overlay, rendered on top of the scene. */
  poster?: React.ReactNode;
  transitionFrames?: number;
  grain?: number;
};

export const VideoShell: React.FC<VideoShellProps> = ({
  theme,
  backdrop,
  segments,
  sceneDurations,
  audioOffsetFrames,
  audioSrc,
  captions,
  audioDurationSeconds,
  hideCaptions = false,
  thumbnailSrc,
  thumbnailHoldFrames = 0,
  poster,
  transitionFrames = 14,
  grain,
}) => {
  const { fps, width, height } = useVideoConfig();
  const t = THEMES[theme];
  const T = transitionFrames;
  const HALF = Math.floor(T / 2);
  const showHold = Boolean(thumbnailSrc) && thumbnailHoldFrames > 0;

  // Absolute (no-transition) start frame of every segment.
  const sceneStarts: number[] = [];
  sceneDurations.reduce((acc, d) => {
    sceneStarts.push(acc);
    return acc + d;
  }, 0);
  const total = sceneDurations.reduce((a, b) => a + b, 0);
  const absStart = segments.map((s) => sceneStarts[s.scene] + Math.round((s.from ?? 0) * fps));
  const base = absStart.map((st, i) => (i < segments.length - 1 ? absStart[i + 1] : total) - st);

  // Centre every cut on its boundary: total length is unchanged and visuals
  // lead the VO by HALF frames.
  const last = base.length - 1;
  const durations = base.map((d, i) => d + (last === 0 ? 0 : i === 0 || i === last ? HALF : T));
  const starts = absStart.map((s, i) => (i === 0 ? 0 : s - HALF));
  const names = segments.map((s) => s.transition ?? t.cut);

  return (
    <ThemeProvider theme={theme}>
      <AbsoluteFill style={{ backgroundColor: t.colors.bg }}>
        <Backdrop variant={backdrop} grain={grain} />
        <Sequence from={showHold ? thumbnailHoldFrames : 0} name="scenes">
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: height > width ? SAFE_AREA_BOTTOM : 160 }}>
            <TransitionSeries>
              {segments.flatMap((seg, i) => {
                const items = [];
                if (i > 0) {
                  items.push(
                    <TransitionSeries.Transition
                      key={`t-${seg.id}`}
                      presentation={presentationFor(names[i], { width, height: height - SAFE_AREA_BOTTOM })}
                      timing={linearTiming({ durationInFrames: T, easing: Easing.bezier(0.65, 0, 0.35, 1) })}
                    />,
                  );
                }
                items.push(
                  <TransitionSeries.Sequence key={seg.id} durationInFrames={durations[i]} name={seg.id}>
                    <SceneShell push={seg.push}>{seg.render()}</SceneShell>
                  </TransitionSeries.Sequence>,
                );
                return items;
              })}
            </TransitionSeries>
          </div>
          {starts.slice(1).map((s, i) => {
            const sfx = transitionSfx(names[i + 1]);
            if (!sfx) return null;
            const { file, volume } = sfx;
            return (
              <Sequence key={`tsfx-${i}`} from={s} durationInFrames={20} name="sfx-transition">
                <Audio src={staticFile(`sfx/${file}.wav`)} volume={volume} />
              </Sequence>
            );
          })}
          {segments.flatMap((seg, i) =>
            (seg.sfx ?? []).map(([sec, file, vol], k) => (
              <Sequence
                key={`sfx-${i}-${k}`}
                from={starts[i] + Math.round(sec * fps)}
                durationInFrames={45}
                name={`sfx-${file}`}
              >
                <Audio src={staticFile(`sfx/${file}.wav`)} volume={vol} />
              </Sequence>
            )),
          )}
        </Sequence>
        <Sequence from={audioOffsetFrames}>
          <Audio src={staticFile(audioSrc)} />
          {!hideCaptions && (
            <CaptionStrip
              captions={captions}
              audioDurationSeconds={audioDurationSeconds}
              activeColor={t.colors.accent}
            />
          )}
        </Sequence>
        {poster}
        {showHold && thumbnailSrc && (
          <Sequence durationInFrames={thumbnailHoldFrames} name="thumbnail-hold">
            <ThumbnailHold src={thumbnailSrc} />
          </Sequence>
        )}
      </AbsoluteFill>
    </ThemeProvider>
  );
};
