/**
 * Builds public/voiceover/<CompId>/cues.json for a bespoke composition (D-STYLE-02).
 *
 *   npx tsx scripts/bespoke-cues.ts <slug>
 *
 * With a voice (captions.json + scenes.json from `npm run vo`): real word times.
 * Without one: times estimated from posts/<slug>/vo.json at a natural pace, marked "stub".
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LEAD = 0.35;
const slug = process.argv[2];
if (!slug) throw new Error("usage: tsx scripts/bespoke-cues.ts <slug>");
const vo = JSON.parse(readFileSync(join("posts", slug, "vo.json"), "utf8")) as {
  compositionId: string;
  scenes: { id: string; text: string }[];
};
const dir = join("public", "voiceover", vo.compositionId);
const capPath = join(dir, "captions.json");
const scenesPath = join(dir, "scenes.json");
type Word = { w: string; s: number; e: number };
const r3 = (n: number) => Math.round(n * 1000) / 1000;

let words: Word[] = [];
let scenes: Record<string, number> = {};
let duration: number;
let stub = false;

if (existsSync(capPath) && existsSync(scenesPath) && !JSON.parse(readFileSync(scenesPath, "utf8")).stub) {
  const caps = JSON.parse(readFileSync(capPath, "utf8")) as { text: string; startMs: number; endMs: number }[];
  const sj = JSON.parse(readFileSync(scenesPath, "utf8")) as {
    audioDurationSeconds: number;
    scenes: { id: string; startSeconds: number }[];
  };
  words = caps.map((c) => ({ w: c.text.trim(), s: r3(c.startMs / 1000 + LEAD), e: r3(c.endMs / 1000 + LEAD) }));
  for (const sc of sj.scenes) {
    const first = words.find((x) => x.s - LEAD >= sc.startSeconds - 0.05);
    scenes[sc.id] = first ? first.s : r3(sc.startSeconds + LEAD);
  }
  duration = r3(sj.audioDurationSeconds + LEAD);
} else {
  // ~2.7 words a second, longer words take longer, pauses at punctuation and between scenes.
  stub = true;
  let t = LEAD;
  for (const [i, sc] of vo.scenes.entries()) {
    if (i) t += 0.45;
    scenes[sc.id] = r3(t);
    for (const w of sc.text.split(/\s+/)) {
      const d = 0.13 + 0.048 * w.replace(/[^A-Za-z0-9]/g, "").length;
      words.push({ w, s: r3(t), e: r3(t + d) });
      t += d + 0.04 + (/[.?!]$/.test(w) ? 0.28 : /,$/.test(w) ? 0.14 : 0);
    }
  }
  duration = r3(t);
}

mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "cues.json"), JSON.stringify({ stub, lead: LEAD, duration, words, scenes }));
console.log(`${join(dir, "cues.json")}: ${words.length} words, ${duration}s${stub ? " (stub: estimated timings, no voice)" : ""}`);
console.log(scenes);
