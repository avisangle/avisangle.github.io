import type { Caption } from "@remotion/captions";

/**
 * Spec-time sugar so a news spec never hand-computes seconds:
 *
 * - Time fields (`at`, `*At`, `until`, segment `from`, sfx seconds) accept
 *   "@word", "@word#2" (2nd hit in the scene), "@word+0.3", "@word-0.2".
 *   They resolve to seconds relative to the segment start, the same frame of
 *   reference VideoShell segments use.
 * - Any string "$<colorKey>" (e.g. "$accent", "$yellow") becomes that theme colour.
 *
 * Unknown words throw, so a spec typo fails the render instead of shipping a
 * visual that never appears.
 */

export type ScenesTiming = {
  audioOffsetFrames: number;
  scenes: Array<{ id: string; startSeconds: number; durationSeconds: number }>;
};

const CUE = /^@(.+?)(?:#(\d+))?(?:([+-])(\d*\.?\d+))?$/;
const norm = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9'%$]/g, "");
const isTimeKey = (k: string) => k === "at" || k === "from" || k === "until" || /At$/.test(k);

export const isCue = (v: unknown): v is string => typeof v === "string" && v.startsWith("@");

/** Seconds into the voiceover (captions clock) where the cued word starts within one VO scene. */
export const cueToVoSeconds = (cue: string, scene: number, timing: ScenesTiming, captions: Caption[]): number => {
  const m = CUE.exec(cue);
  const sc = timing.scenes[scene];
  if (!m || !sc) throw new Error(`Bad cue "${cue}" (scene ${scene})`);
  const [, word, nth, sign, off] = m;
  const lo = sc.startSeconds - 0.05;
  const hi = sc.startSeconds + sc.durationSeconds + 0.05;
  const inScene = captions.filter((c) => c.startMs / 1000 >= lo && c.startMs / 1000 < hi);
  const hits = inScene.filter((c) => norm(c.text) === norm(word));
  const hit = hits[(nth ? Number(nth) : 1) - 1];
  if (!hit) {
    throw new Error(
      `Cue "${cue}" not found in VO scene ${scene} (${sc.id}). Words: ${inScene.map((c) => norm(c.text)).join(" ")}`,
    );
  }
  const delta = off ? (sign === "-" ? -1 : 1) * Number(off) : 0;
  return hit.startMs / 1000 + delta;
};

/**
 * Converts a VO-clock time to seconds relative to a point on the scene track.
 * `sceneTrackFrame` is where the segment starts on the track (VO starts at
 * `audioOffsetFrames` on that track, because scene 0 carries the lead-in).
 */
export const voToSegmentSeconds = (voSec: number, segmentStartFrame: number, audioOffsetFrames: number, fps: number) =>
  (audioOffsetFrames + voSec * fps - segmentStartFrame) / fps;

/** Deep-resolves cues in time fields and "$color" strings everywhere else. */
export const resolveProps = (
  value: unknown,
  ctx: { toSeconds: (cue: string) => number; colors: Record<string, string> },
  key = "",
): unknown => {
  if (typeof value === "string") {
    if (isCue(value) && isTimeKey(key)) return ctx.toSeconds(value);
    if (value.startsWith("$")) {
      if (value.slice(1) in ctx.colors) return ctx.colors[value.slice(1)];
    }
    return value;
  }
  if (Array.isArray(value)) return value.map((v) => resolveProps(v, ctx, key));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolveProps(v, ctx, k)]));
  }
  return value;
};
