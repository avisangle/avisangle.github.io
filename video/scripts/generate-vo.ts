/**
 * Generate a single master VO MP3 via ElevenLabs (v4 + with-timestamps),
 * then derive per-scene boundaries from the character-level alignment data.
 *
 * Why single-pass:
 *  - Continuous prosody across scenes (no "disconnected" feel between cuts)
 *  - Inter-scene pauses are real audio silence, not awkward stitching
 *  - Boundaries are exact (no per-clip clipping, no leading-word truncation)
 *
 * Run: npm run vo                 (uses the inline SCENES below)
 *      npm run vo -- <slug>       (reads posts/<slug>/vo.json:
 *                                  { compositionId, model?, stability?, scenes: Scene[] })
 *
 * Env (loaded from video/.env):
 *   ELEVENLABS_API_KEY    — required
 *   ELEVENLABS_API_KEY_2  — optional fallback, tried when the first key is out of credits
 *   ELEVENLABS_VOICE_ID   — defaults to Brian
 *   ELEVENLABS_MODEL_ID   — defaults to eleven_v4
 * vo.json `model` / `stability` override the env model and the 0.75 stability.
 */

import { config as loadEnv } from "dotenv";
import { execFile } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { promisify } from "node:util";
import type { Caption } from "@remotion/captions";
import { applyPronunciation } from "../src/lib/pronunciation";
import { buildSrt } from "./lib/srt";

const execFileAsync = promisify(execFile);

// `npm run vo` invokes tsx from the package root, so cwd === video/.
loadEnv();

const INLINE_COMPOSITION_ID = "RulesVsLlmDictation";

// Inter-scene separators. Default is an ellipsis pause; the bridge
// variant is a single space so the voice flows continuously across the
// cut. Scenes opt into the bridge by setting `bridge: true` (the flag
// applies to the separator BEFORE that scene).
const SCENE_SEP_DEFAULT = " ... ";
const SCENE_SEP_BRIDGE = " ";

// Number of frames to delay audio start so the visuals breathe a moment
// before the first word lands. 15 frames at 30fps = 500ms.
const AUDIO_OFFSET_FRAMES = 15;

const FPS = 30;

type Scene = {
  id: string;
  text: string;
  bridge?: boolean;
};

const INLINE_SCENES: ReadonlyArray<Scene> = [
  {
    id: "scene-1-versus",
    text:
      "I tested hand-written rules against two cloud LLMs on my own dictation. The rules won.",
  },
  {
    id: "scene-2-diff",
    text:
      "Raw speech-to-text gives you this: um, so move the call to Tuesday, scratch that, Wednesday, and let Sam know. You meant one clean sentence, and somebody has to fix the rest.",
  },
  {
    id: "scene-3-two-paths",
    text:
      "The usual fix is handing it to an AI to tidy up, so I built both paths into my dictation app and scored them against what I meant to write.",
  },
  {
    id: "scene-4-comparison",
    text:
      "On everyday speech the rules did better, and the AI only pulled ahead on odd edge cases, because a model gets creative, and that's a bug when you just want your words written down. A rule's worst case is a missed comma. A model's worst case is changing a word you meant.",
  },
  {
    id: "scene-5-metric",
    text:
      "Then I counted the AI calls: fifty out of a hundred and forty-six came back with exactly what the rules already had —",
  },
  {
    id: "scene-6-gate",
    text:
      "mostly on short phrases, so now anything under six words skips the AI completely.",
    bridge: true,
  },
  {
    id: "scene-7-outro",
    text:
      "If your app sends every request to a model, test it against the boring version first. In mine, the boring version won. Full numbers, link in the description.",
  },
];

// Per-post scene file wins over the inline list, so several videos can be
// voiced without editing this script.
const slugArg = process.argv[2];
const voFile = slugArg ? join(process.cwd(), "posts", slugArg, "vo.json") : null;
if (voFile && !existsSync(voFile)) {
  console.error(`No vo.json at ${voFile}`);
  process.exit(1);
}
const voSpec = voFile
  ? (JSON.parse(readFileSync(voFile, "utf8")) as {
      compositionId: string;
      model?: string;
      stability?: number;
      scenes: Scene[];
    })
  : null;
const COMPOSITION_ID = voSpec?.compositionId ?? INLINE_COMPOSITION_ID;
const SCENES: ReadonlyArray<Scene> = voSpec?.scenes ?? INLINE_SCENES;

// Keys tried in order; the next one is used only when the current one is out of credits.
const apiKeys = [process.env.ELEVENLABS_API_KEY, process.env.ELEVENLABS_API_KEY_2].filter(
  (k): k is string => !!k,
);
const voiceId = process.env.ELEVENLABS_VOICE_ID ?? "nPczCjzI2devNBz1zQrb";
const modelId = voSpec?.model ?? process.env.ELEVENLABS_MODEL_ID ?? "eleven_v4";

if (apiKeys.length === 0) {
  console.error("ELEVENLABS_API_KEY is not set in video/.env");
  process.exit(1);
}

const VOICE_SETTINGS = {
  stability: voSpec?.stability ?? 0.75,
  similarity_boost: 0.75,
  style: 0.0,
  use_speaker_boost: true,
};

const outDir = join(process.cwd(), "public", "voiceover", COMPOSITION_ID);
mkdirSync(outDir, { recursive: true });

// Apply pronunciation substitutions BEFORE joining so the boundary
// char indices we compute match what ElevenLabs actually receives.
const processedScenes = SCENES.map((s) => ({
  id: s.id,
  text: applyPronunciation(s.text),
  originalText: s.text,
  bridge: s.bridge ?? false,
}));

// Build fullScript scene-by-scene with per-transition separators so
// bridged scenes flow continuously and non-bridged scenes get the
// ellipsis pause. precedingSeparator[i] is what comes BEFORE scene i;
// it's empty for scene 0.
const sceneStartChars: number[] = [];
const precedingSeparator: string[] = [];
let fullScript = "";
processedScenes.forEach((s, i) => {
  const sep = i === 0 ? "" : s.bridge ? SCENE_SEP_BRIDGE : SCENE_SEP_DEFAULT;
  precedingSeparator.push(sep);
  fullScript += sep;
  sceneStartChars.push(fullScript.length);
  fullScript += s.text;
});

console.log(
  `Generating master VO for "${COMPOSITION_ID}"\n` +
    `  voice=${voiceId} model=${modelId}\n` +
    `  total chars=${fullScript.length}\n`,
);

(async () => {
  let response: Response | undefined;
  for (const [i, apiKey] of apiKeys.entries()) {
    response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/with-timestamps`,
      {
        method: "POST",
        headers: {
          "xi-api-key": apiKey,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          text: fullScript,
          model_id: modelId,
          voice_settings: VOICE_SETTINGS,
        }),
      },
    );
    if (response.ok) break;
    const errBody = await response.text();
    if (errBody.includes("quota_exceeded") && i < apiKeys.length - 1) {
      console.warn(`Key ${i + 1} is out of credits; trying key ${i + 2}.`);
      continue;
    }
    throw new Error(`ElevenLabs API ${response.status}: ${errBody}`);
  }
  if (!response?.ok) throw new Error("No ElevenLabs key succeeded");

  const data = (await response.json()) as {
    audio_base64: string;
    alignment: {
      characters: string[];
      character_start_times_seconds: number[];
      character_end_times_seconds: number[];
    };
  };

  // Save raw audio first; polish writes the final master.mp3 the
  // composition references.
  const audioBuffer = Buffer.from(data.audio_base64, "base64");
  const rawPath = join(outDir, "master.raw.mp3");
  const masterPath = join(outDir, "master.mp3");
  mkdirSync(dirname(rawPath), { recursive: true });
  writeFileSync(rawPath, audioBuffer);
  console.log(
    `✓ master.raw.mp3 — ${(audioBuffer.length / 1024).toFixed(1)} KB`,
  );

  // Audio polish (LUFS normalize + compression + limiter). Skippable via
  // AUDIO_POLISH=false in env. Falls back to a copy on any failure so the
  // composition's master.mp3 always exists.
  const polishEnabled = process.env.AUDIO_POLISH !== "false";
  if (polishEnabled) {
    try {
      console.log("\nPolishing audio (uv run audio-polish.py)...");
      const polishCwd = join(
        process.cwd(),
        "scripts",
        "python",
        "audio-polish",
      );
      const { stdout } = await execFileAsync(
        "uv",
        ["run", "audio-polish.py", rawPath, masterPath],
        { cwd: polishCwd },
      );
      // Indent the polish output for readability.
      stdout
        .trim()
        .split("\n")
        .forEach((line) => console.log("  " + line));
    } catch (err) {
      console.error("Audio polish failed; falling back to raw audio.");
      console.error(err);
      copyFileSync(rawPath, masterPath);
    }
  } else {
    console.log("AUDIO_POLISH=false → using raw audio");
    copyFileSync(rawPath, masterPath);
  }
  if (!existsSync(masterPath)) {
    throw new Error(`master.mp3 was not produced at ${masterPath}`);
  }

  const charStarts = data.alignment.character_start_times_seconds;
  const charEnds = data.alignment.character_end_times_seconds;
  const audioEndSeconds = Math.max(...charEnds);

  // Compute scene start times from alignment
  const sceneStartTimes = sceneStartChars.map(
    (charIdx) => charStarts[charIdx] ?? 0,
  );

  // Per-scene durations: scene N spans from its own start to the next
  // scene's start (or audio end for the last scene). Inter-scene silence
  // belongs to the previous scene's tail.
  const sceneDurationsSec = sceneStartTimes.map((start, i) => {
    const end =
      i < sceneStartTimes.length - 1
        ? sceneStartTimes[i + 1]
        : audioEndSeconds;
    return end - start;
  });

  const scenesMeta = processedScenes.map((s, i) => ({
    id: s.id,
    text: s.originalText,
    spokenText: s.text,
    startSeconds: sceneStartTimes[i],
    durationSeconds: sceneDurationsSec[i],
    bridge: s.bridge,
    precedingSeparator: precedingSeparator[i],
  }));

  scenesMeta.forEach((s) => {
    console.log(
      `  ${s.id} — start=${s.startSeconds.toFixed(2)}s dur=${s.durationSeconds.toFixed(2)}s`,
    );
  });

  // Convert ElevenLabs char-level alignment to word-level Caption[].
  // Per skill convention, each token's text is prefixed with a leading space.
  const captions: Caption[] = [];
  {
    const chars = data.alignment.characters;
    const starts = data.alignment.character_start_times_seconds;
    const ends = data.alignment.character_end_times_seconds;
    let wStart = -1;
    let wText = "";
    const flush = (endIdx: number) => {
      if (wText && wStart >= 0) {
        captions.push({
          text: " " + wText,
          startMs: Math.round(starts[wStart] * 1000),
          endMs: Math.round(ends[endIdx] * 1000),
          timestampMs: null,
          confidence: null,
        });
      }
      wStart = -1;
      wText = "";
    };
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (ch === " " || ch === "\n" || ch === "\t") {
        flush(i - 1);
      } else {
        if (wStart === -1) wStart = i;
        wText += ch;
      }
    }
    flush(chars.length - 1);
  }
  const captionsPath = join(outDir, "captions.json");
  writeFileSync(captionsPath, JSON.stringify(captions, null, 2));
  console.log(`✓ captions.json — ${captions.length} word tokens`);

  const { srt, cueCount } = buildSrt(captions);
  const srtPath = join(outDir, "captions.srt");
  writeFileSync(srtPath, srt);
  console.log(`✓ captions.srt — ${cueCount} cues`);

  const json = {
    compositionId: COMPOSITION_ID,
    voiceId,
    modelId,
    voiceSettings: VOICE_SETTINGS,
    masterFile: "master.mp3",
    fps: FPS,
    audioOffsetFrames: AUDIO_OFFSET_FRAMES,
    sceneSeparators: { default: SCENE_SEP_DEFAULT, bridge: SCENE_SEP_BRIDGE },
    audioDurationSeconds: audioEndSeconds,
    scenes: scenesMeta,
  };

  const jsonPath = join(outDir, "scenes.json");
  writeFileSync(jsonPath, JSON.stringify(json, null, 2));

  console.log(
    `\nWrote ${jsonPath}\n` +
      `Audio length: ${audioEndSeconds.toFixed(2)}s\n` +
      `Audio offset: ${AUDIO_OFFSET_FRAMES} frames (${(AUDIO_OFFSET_FRAMES / FPS).toFixed(3)}s)`,
  );
})().catch((err) => {
  console.error("Generation failed:", err);
  process.exit(1);
});
