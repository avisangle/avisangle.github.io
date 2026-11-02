/**
 * Render a data-driven news Short through the NewsShort composition.
 *
 *   npm run news:render -- <slug> --stills [--theme=paper]
 *   npm run news:render -- <slug> --final  [--theme=paper]
 *
 * Inputs: posts/<slug>/spec.json, posts/<slug>/vo.json (compositionId names
 * the voiceover folder), public/voiceover/<compositionId>/{scenes,captions}.json.
 *
 * --stills  one frame just before each cut, plus out/<slug>/stills.png (contact sheet)
 * --final   thumbnail (end of the hook) to public/thumbnails/<slug>.png, then the MP4
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { cueToVoSeconds, isCue, voToSegmentSeconds } from "../src/kit/cues";
import type { NewsSpec } from "../src/compositions/NewsShort";

const FPS = 30;
const TAIL = 18;
const ROOT = path.resolve(__dirname, "..");

const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith("--"));
const mode = args.includes("--final") ? "final" : args.includes("--stills") ? "stills" : null;
const theme = args.find((a) => a.startsWith("--theme="))?.split("=")[1];
if (!slug || !mode) {
  console.error("Usage: npm run news:render -- <slug> --stills|--final [--theme=<name>]");
  process.exit(1);
}

const read = (p: string) => JSON.parse(readFileSync(path.join(ROOT, p), "utf8"));
const vo = read(`posts/${slug}/vo.json`);
const voiceDir = `voiceover/${vo.compositionId}`;
if (!existsSync(path.join(ROOT, "public", voiceDir, "master.mp3"))) {
  console.error(`No voiceover at public/${voiceDir}. Run: npm run vo -- ${slug}`);
  process.exit(1);
}
const spec: NewsSpec = read(`posts/${slug}/spec.json`);
const scenesData = read(`public/${voiceDir}/scenes.json`);
const captions = read(`public/${voiceDir}/captions.json`);

const outDir = path.join(ROOT, "out", slug);
mkdirSync(outDir, { recursive: true });
const thumb = `thumbnails/${slug}.png`;
const props = { voiceDir, spec, scenesData, captions, sceneDurations: [], audioOffsetFrames: 0, thumbnailSrc: thumb, ...(theme ? { theme } : {}) };
const propsFile = path.join(outDir, "props.json");
writeFileSync(propsFile, JSON.stringify(props));

// Same scene maths as Root's buildCalcMetadata, without the thumbnail hold.
const lead: number = scenesData.audioOffsetFrames;
const last = scenesData.scenes.length - 1;
const durations: number[] = scenesData.scenes.map(
  (s: { durationSeconds: number }, i: number) => Math.ceil(s.durationSeconds * FPS) + (i === 0 ? lead : 0) + (i === last ? TAIL : 0),
);
const sceneStarts = durations.map((_, i) => durations.slice(0, i).reduce((a, b) => a + b, 0));
const total = durations.reduce((a, b) => a + b, 0);
const segStarts = spec.segments.map((s) => {
  const from = isCue(s.from)
    ? voToSegmentSeconds(cueToVoSeconds(s.from, s.scene, scenesData, captions), sceneStarts[s.scene], lead, FPS)
    : (s.from ?? 0);
  return sceneStarts[s.scene] + Math.round(from * FPS);
});
// Last fully revealed frame of each segment: just before the next cut starts.
const stillFrames = segStarts.map((_, i) => (i < segStarts.length - 1 ? segStarts[i + 1] : total) - 10);

const run = (cmd: string, a: string[]) => execFileSync(cmd, a, { cwd: ROOT, stdio: ["ignore", "ignore", "inherit"] });
const bundleDir = path.join(ROOT, "out", ".bundle");
const bundle = () => {
  console.log("Bundling...");
  run("npx", ["remotion", "bundle", `--out-dir=${bundleDir}`]);
};
const still = (frame: number, out: string, extra: Record<string, unknown>, scale?: number) => {
  const p = path.join(outDir, "still-props.json");
  writeFileSync(p, JSON.stringify({ ...props, ...extra }));
  run("npx", ["remotion", "still", bundleDir, "NewsShort", out, `--frame=${frame}`, `--props=${p}`, ...(scale ? [`--scale=${scale}`] : [])]);
};

bundle();
if (mode === "stills") {
  const files = stillFrames.map((f, i) => {
    const file = path.join(outDir, `still-${i + 1}-${spec.segments[i].id}.png`);
    console.log(`Still ${i + 1}/${stillFrames.length}: ${spec.segments[i].id} @ frame ${f}`);
    still(f, file, { thumbnailHoldFrames: 0 }, 0.25);
    return file;
  });
  const sheet = path.join(outDir, "stills.png");
  run("ffmpeg", ["-y", "-loglevel", "error", ...files.flatMap((f) => ["-i", f]), "-filter_complex", files.length > 1 ? `hstack=inputs=${files.length}` : "null", sheet]);
  console.log(`Contact sheet: ${path.relative(ROOT, sheet)} (segments left to right: ${spec.segments.map((s) => s.id).join(", ")})`);
} else {
  const thumbPath = path.join(ROOT, "public", thumb);
  console.log(`Thumbnail @ frame ${stillFrames[0]}`);
  still(stillFrames[0], thumbPath, { thumbnailHoldFrames: 0, hideCaptions: true });
  bundle(); // public/ changed: the MP4 burns the new thumbnail in
  const mp4 = path.join(outDir, `${slug}.mp4`);
  console.log("Rendering MP4...");
  run("npx", ["remotion", "render", bundleDir, "NewsShort", mp4, `--props=${propsFile}`]);
  console.log(`MP4: ${path.relative(ROOT, mp4)}\nThumbnail: public/${thumb}`);
}
