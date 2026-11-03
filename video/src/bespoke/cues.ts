// Word and scene timings for bespoke compositions (D-STYLE-02). Built by scripts/bespoke-cues.ts.
import { useCurrentFrame } from "remotion";

export type Word = { w: string; s: number; e: number };
export type Cues = {
  /** True when timings are estimated from the script because no voice exists yet. */
  stub?: boolean;
  /** Seconds the voice starts after frame 0; word times already include it. */
  lead: number;
  duration: number;
  words: Word[];
  scenes: Record<string, number>;
};

export const FPS = 30;
/** Seconds held after the voice ends. */
export const TAIL = 1.4;
/** Bottom band covered by the Shorts UI; keep captions and key text above it. */
export const SAFE_BOTTOM = 380;
/** Right band covered by the Shorts like/share buttons. */
export const SAFE_RIGHT = 140;

export const framesFor = (c: Cues) => Math.ceil((c.duration + TAIL) * FPS);

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9$']/g, "");

/** Start time (s) of the nth word at or after `from` whose text starts with `text`. */
export const wordAt = (c: Cues, text: string, from = 0, nth = 0): number => {
  const hits = c.words.filter((x) => x.s >= from - 0.001 && norm(x.w).startsWith(norm(text)));
  if (!hits[nth]) throw new Error(`cue word not found: ${text} (from ${from}, nth ${nth})`);
  return hits[nth].s;
};

/** Words of the current caption page (up to `perPage` words, broken after . ? , !). */
export const useCaptionPage = (c: Cues, perPage = 4) => {
  const t = useCurrentFrame() / FPS;
  const pages: Word[][] = [];
  let cur: Word[] = [];
  for (const w of c.words) {
    cur.push(w);
    if (cur.length >= perPage || /[.?,!]$/.test(w.w)) {
      pages.push(cur);
      cur = [];
    }
  }
  if (cur.length) pages.push(cur);
  const page = pages.find(
    (p, i) => t >= p[0].s - 0.05 && t < (pages[i + 1]?.[0].s ?? Infinity) - 0.05 && t <= p[p.length - 1].e + 0.6,
  );
  return { t, page: page ?? null };
};
