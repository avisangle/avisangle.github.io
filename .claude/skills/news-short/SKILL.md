---
name: news-short
description: Make one "AI News, Explained" YouTube Short end to end with no questions asked. Picks a fresh AI story a general audience would care about, verifies it, writes a spoken script, voices it on Eleven v4, then hand-builds a new bespoke Remotion composition in one of three styles (illustration, paper collage, map) picked from the topic, with every visual change keyed to a spoken word. Reviews its own stills, renders, and uploads as Private only when VIDEO_AUTO_UPLOAD=1. Works headless via `claude -p "/news-short"`. Optional arguments: `--style illustration|collage|map` and a story hint or URL.
metadata:
  tags: video, news, shorts, pipeline, headless
---

# When to use

The user wants today's news Short with no back-and-forth, or a scheduled job runs `claude -p "/news-short"`.

```
/news-short [--style illustration|collage|map] [<hint or URL>]
/news-short --from <step> <slug>
```

Channel decisions (same channel, "AI News, Explained" playlist) are in `docs/decisions/D-NEWS-01-same-channel.md`; the visual direction is `docs/decisions/D-STYLE-02-bespoke-visual-style.md`. Read D-STYLE-02 once per run. Do not revisit either decision here.

Headless runs need Bash, Edit, Write, Read, WebSearch and WebFetch pre-approved. A denied tool call is a failure.

# Unattended contract

1. Never ask a question or wait for input. Every judgement call below has a rule; follow it.
2. On failure (a gate still failing after its rounds, a non-zero exit, no story worth making), stop and print:
   ```
   FAILED at <step>: <what failed, with the error text>
   Resume: claude -p "/news-short --from <step> <slug>"
   ```
   Then append the progress line (step 13) and end. Do not improvise around the failure.
3. Each video gets its own new composition. Write only to: `posts/<slug>/`, `src/compositions/<CompId>.tsx`, one new entry in `src/Root.tsx`, new or extended helpers in `src/bespoke/`, assets copied into `public/music/` and `public/sfx/`, and the outputs under `public/voiceover/<CompId>/`, `public/thumbnails/` and `out/`. Never edit `kit/` (a symlink to the shared `~/AI/video-kit`) or another video's composition. `video-kit` catalogue scenes (`kit/registry.ts`) may be used for a single insert only, never to assemble the Short.
4. `npm run vo` spends ElevenLabs credits: run it at most once per run, plus at most one re-voice in step 7.
5. Never commit or push. Leave every file uncommitted for the user to review.
6. Never render the final MP4, make a thumbnail or upload while `cues.json` has `"stub": true`.

`--from <step> <slug>` skips the steps before `<step>` (`script`, `vo`, `build`, `review`, `render`, `publish`) and reuses the files in `posts/<slug>/`. The style comes from the brief's `**Style:**` line.

# Standing rules

- Read `.claude/spoken-rules.md` and `.claude/writing-rules.md` first. They govern every spoken word and every on-screen line.
- Zero em dashes anywhere: VO, on-screen text, `youtube.json`.
- The VO never says a URL or the site name. It ends with "Sources are in the description." or close to it.
- Never print or commit `video/.env`. Read it only with `grep -c`.
- Privacy is always `private`.
- No logos, wordmarks or copies of a brand's UI on screen. Draw a generic phone, chat bubble or search box instead.

# Names

All paths are relative to `video/` unless they start with `.claude/` or `docs/`.

- `<slug>`: `news-<3-6 kebab-case words>`. Folder, output and thumbnail names.
- `<CompId>`: `News` + the slug's words after `news-` in PascalCase (`news-google-ai-mode-ads` becomes `NewsGoogleAiModeAds`). Used as the composition id, the file name `src/compositions/<CompId>.tsx`, the exported component, `vo.json` and `youtube.json` `compositionId`, and the voice folder `public/voiceover/<CompId>/`.

# Steps

## 1. Pick the story

Search the news of the last 72 hours (WebSearch, extended mode) for AI stories that change something for ordinary people: a product they use, a price, a rule, a risk, a new ability. Prefer a story with a concrete number, place or date and an obvious "what this means for you".

Skip:
- Funding rounds, benchmark scores, model-release spec sheets, executive moves, and stories whose only audience is developers (those belong to the tech series).
- Anything already covered: compare against the `brief.md` of every `posts/news-*/` folder (same product and same change = duplicate).
- Rumours, leaks and single-source claims.

If nothing qualifies, `FAILED at story: nothing fresh worth a Short` (a normal outcome, not an error to work around). If `posts/<slug>/` exists, the story is a duplicate; pick another.

## 2. Verify

Confirm every fact you will say in at least two independent sources, one of them the primary source (the company's own post, the regulator, the filing) whenever it exists. WebFetch can 403 on some news sites; try another source rather than relying on a search snippet.

## 3. Pick the style

If `--style` was given, use it and write `(set by --style)` as the reason. Otherwise pick from the story:

| Style | Pick when the story is | Reference sample |
|---|---|---|
| `illustration` (default) | how something works, a product, people using it | Hindi `s5-light-explore` (light, preferred); `s4-layer-explore` (dark) |
| `collage` | a policy, rule, notice, court order, filing or a news report | `src/compositions/NewsNycChatbotHuman.tsx`; Hindi `s3-bihar-policy` |
| `map` | places (where it rolls out), money, scale | Hindi `s2-data-centres` |

When two fit equally, pick `illustration`.

Balance check (skip when `--style` was given): `ls -t posts/news-*/brief.md | head -2` and read each one's `**Style:**` line (briefs with only a `theme` line count as no style). If both are collage and the story fits another style about as well, use the other style and say so in the reason.

Map data (all in `kit/kit/geo/`): `world.ts` (`WORLD`, `projectWorld`), `india.ts` (`INDIA`, `projectIndia`) and `us-states.ts` (`US_STATES` keyed by USPS code with DC, Alaska and Hawaii as insets, `projectUS`). Place points and leader lines with the matching `project*` function. The map is shown whole and fixed, never cropped, zoomed into or tilted, so India's official boundary always shows complete; a US map shows all 50 states with both insets. There is no other sub-national data: if the story needs it, pick another style. Do not draw borders by hand.

## 4. Brief (`posts/<slug>/brief.md`)

```
# <title line>

**Format:** short
**Style:** <illustration | collage | map>. <one sentence: why this style fits this story; balance note if any>

## Facts used
## Left out
## Sources
## Visual plan
```

- `## Facts used`: dated bullets, one fact each, wording that does not overstate ("hasn't said" is not "can't"). Facts not here cannot go in the script or on screen.
- `## Left out`: true but cut.
- `## Sources`: title, date, URL.
- `## Visual plan`: one line per VO scene: the region of the world it lives in, what appears, and the spoken word each change lands on. Fill it in after step 5.

## 5. Script (`posts/<slug>/vo.json`)

```json
{
  "compositionId": "<CompId>",
  "model": "eleven_v4",
  "stability": 0.5,
  "scenes": [{ "id": "1-hook", "text": "..." }, { "id": "2-...", "text": "..." }]
}
```

- 4-6 scenes, 110-150 words total (about 45-60 seconds). Scene 1 is the hook: the change itself, in under 15 words, inside the first 3 seconds.
- One scene answers "who does this affect and what should they do". The last scene ends on a practical takeaway, then "Sources are in the description."
- Follow `spoken-rules.md` sentence by sentence: short sentences, contractions, everyday words, numbers the way people say them ("five hundred and twenty-five dollars"), at most one personal reaction ("here's the bit I like").
- Visual cues key off spoken words, so the words you want a visual to land on must actually be in the text.

Gate, max 2 fix rounds:
- No em dash: `grep -c '—' posts/<slug>/vo.json` is 0.
- No URL or domain in any scene text.
- Read every sentence against the bookish-signs list in `spoken-rules.md` and the banned patterns in `writing-rules.md`. Rewrite anything that fails.
- Every claim traces to a `## Facts used` bullet.

## 6. Voice, then cues

```bash
npm run vo -- <slug>
npx tsx scripts/bespoke-cues.ts <slug>
```

`npm run vo` tries `ELEVENLABS_API_KEY`, then `ELEVENLABS_API_KEY_2` when the first returns `quota_exceeded`. On success check `public/voiceover/<CompId>/scenes.json` has one entry per scene, each `durationSeconds` > 0, `audioDurationSeconds` between 35 and 70, and that `captions.srt` exists.

`bespoke-cues.ts` writes `public/voiceover/<CompId>/cues.json` (word and scene-start times, with the 0.35 s `lead` already added). It must print no `(stub ...)` note after a successful voice.

If `npm run vo` fails and its output contains `quota_exceeded` or `No ElevenLabs key succeeded`: run `bespoke-cues.ts` anyway (it writes stub timings estimated from `vo.json`), carry on through steps 7-8 so the composition exists and is reviewed, then stop with outcome `built on stub timings, not voiced` and `Resume: claude -p "/news-short --from vo <slug>"`. Any other `vo` failure is `FAILED at vo`.

List the words and times you will cue from:

```bash
node -e 'const c=require("./public/voiceover/<CompId>/cues.json");console.log(c.stub?"STUB":"voice",c.duration,c.scenes);for(const w of c.words)console.log(w.s.toFixed(2),w.w)'
```

## 7. Build the composition

### 7a. Helpers for the style

`ls src/bespoke/`. Today it has `cues.ts` (Cues type, `FPS`, `TAIL`, `SAFE_BOTTOM` 380, `SAFE_RIGHT` 140, `framesFor`, `wordAt`, `useCaptionPage`) and `paper.tsx` (collage: `Piece`, `Tape`, `Marker`, `loopPath`, `Hilite`, `Written`, `Stamp`, `Pin`, `BodyLines`, `tornClip`, `rng`, `prog`, `useT`, `useT2`, easings, fonts and paper palette). Collage needs nothing more.

The first time `illustration` or `map` is used, port the generic machinery from the Hindi repo into a new file, with a first-line comment naming the source (as `paper.tsx` does):

- `illustration` to `src/bespoke/illustration.tsx`, from `~/AI/ai-news-hindi/video/src/samples/s5-light-explore/`: from `index.tsx` the nested-layer engine (`Layer` type, zoom keyframes and `zoomAt`, `transforms`, `covers`, the clip radius that squares off as a layer fills the frame, `BlurredWorld` sub-frame motion blur, the hand-held float in `World`), taking the layer list and keys as arguments; from `art.tsx` `seg`, `lerp`, `window01`, `rnd`, the easings and the light palette. Leave the Hindi artwork (the girl, leaf, cells, town) behind: each video draws its own.
- `map` to `src/bespoke/map.tsx`, from `~/AI/ai-news-hindi/video/src/samples/s2-data-centres/`: from `style.ts` the palette, easings and `tw`; from `world.tsx` the camera (`Cam`, keyed `camAt`, `toScreen`, `camTransform`); from `overlay.tsx` `Label` (leader line), `Headline`, `Packet` (flow along a curve); from `map.tsx` the pattern of projecting lat/lon onto `INDIA`, `WORLD` or `US_STATES` and the line that draws on then carries flowing dashes. Leave the data-centre artwork behind.

When porting: import from `./cues` instead of the Hindi `../shared` (the English `Cues` has `lead` and `stub`), load Latin-only font subsets, and drop Devanagari text. Copy the style's bed from `~/AI/ai-news-hindi/video/public/music/` (`bed-light.mp3` or `bed-illustrated.mp3` for illustration, `bed-map.mp3` for map) and any `-soft`/`-air` effect you use from `~/AI/ai-news-hindi/video/public/sfx/` into this repo's `public/music/` and `public/sfx/` if missing. Changes to `src/bespoke/` must keep every existing bespoke composition compiling (lint checks this).

### 7b. The composition (`src/compositions/<CompId>.tsx`)

Model it on the reference for its style. For collage, follow `src/compositions/NewsNycChatbotHuman.tsx` closely. It must:

- `import cuesJson from "../../public/voiceover/<CompId>/cues.json"`, `export const CUES = cuesJson as Cues`, and export `<CompId>: React.FC<{ hideCaptions?: boolean }>`.
- Put every timing in one `T` object built from `wordAt(CUES, word, from, nth)` and `CUES.scenes[id]`, with small offsets (`T.zero - 0.2`). No hard-coded seconds. Pass the scene start as `from` for words that repeat.
- Be one world with one camera. Lay the regions out on one desk or world (collage), one chain of nested layers (illustration) or one fixed map with the world around it (map). Camera moves start 0.35-0.45 s before a scene's first word, last 0.7-0.95 s, ease with IO `bezier(0.65,0,0.35,1)`, may pull back slightly mid-move (`arc`), and drift hand-held while holding. Extra moves (a push-in, a short shake on a stamp) land on key words. OUT `bezier(0.16,1,0.3,1)` for arrivals, BACK `bezier(0.34,1.5,0.64,1)` for small pops only.
- Animate pieces on twos (`useT2`, 12 fps stepped) while the camera runs at 30 fps (`useT`). Collage grain and vignette re-seed on twos.
- Use motion blur on fast moves: average sub-frame renders of the world while camera speed is above a threshold (`BlurStack` in the reference, `BlurredWorld` in the illustration sample).
- Change something on screen every 4-8 seconds, each change on its word. The hook region's headline is placed within about a second of the first word and reads on its own (it becomes the thumbnail).
- Keep on-screen text shorter than the voice and matching the brief: names, numbers, dates and places exactly as in `## Facts used`.
- Keep key text above `1920 - SAFE_BOTTOM` and left of `1080 - SAFE_RIGHT` at every camera position.
- Draw captions word-timed with `useCaptionPage(CUES, 4)`, highlighting the current word, in a plate whose box ends above `SAFE_BOTTOM` (reference: `top: 1400`, `height: 130`, `left: 60`, `width: 1080 - SAFE_RIGHT - 120`) and whose text is visually centred in it. Hide them when `hideCaptions` is set and once the end beat starts.
- End on a "Sources in the description" visual keyed to `w("Sources")` (reference: the paper lifts off to a handwritten note). No URL on screen. `framesFor` adds a 1.4 s hold after the voice.
- Sound: the voice in a `<Sequence from={Math.round(CUES.lead * FPS)}>`, skipped when `CUES.stub`; a looping bed at 0.09 with a short fade in and out; effects only on visual events, at volume 0.3 or lower, from the `-soft`/`-air` files plus `tick`, `click`, `marker`. No drums or bass.

### 7c. Register in `src/Root.tsx`

Add an import beside the existing `NewsNycChatbotHuman` one and a `<Composition>` after its entry:

```tsx
import { <CompId>, CUES as <camelCompId>Cues } from "./compositions/<CompId>";
// ...
<Composition id="<CompId>" component={<CompId>} durationInFrames={framesFor(<camelCompId>Cues)} fps={FPS} width={WIDTH} height={HEIGHT} />
```

Then `npm run lint`. Fix every error before going on (max 3 rounds, then `FAILED at build`). Fill in the brief's `## Visual plan`.

## 8. Self-review on stills

```bash
npx remotion bundle --out-dir=out/.bundle-<slug>
mkdir -p out/<slug>/review
npx remotion still out/.bundle-<slug> <CompId> out/<slug>/review/<name>.png --frame=<N> --scale=0.5
```

Frame `N` is `Math.round(seconds * 30)`. Render one still per region at its key moment (after its last piece lands, before the camera leaves), one in the middle of the longest camera move, and the end beat. Add one full-size still (no `--scale`) with a caption showing, to check the caption sits centred in its plate. Read every PNG.

Check each still for: text clipped by the frame or by another piece; pieces overlapping text; captions colliding with content; key text inside the bottom 380 px or the right 140 px; anything off-world (bare background at a frame edge); em dashes; logos or brand UI; on-screen facts that differ from the brief; unreadable contrast. The mid-move still should read as blur, not as doubled sharp copies.

Fix the composition (move, shrink, shorten, re-time), re-run `npm run lint` and the bundle command (stills from a stale bundle show the old code), and re-render the stills that changed. Max 4 rounds, then `FAILED at review` with the remaining issues. A `cue word not found` error names a word that is not in the voice; fix the cue.

If a script line itself is the problem, you may edit `vo.json` and re-voice once (`npm run vo -- <slug>`, then `bespoke-cues.ts`), then redo this step.

When clean: if `cues.json` is a stub, stop here (step 6 outcome). Otherwise continue.

## 9. Thumbnail

From the same bundle, a full-resolution still of the hook region with its phrase fully placed:

```bash
npx remotion still out/.bundle-<slug> <CompId> public/thumbnails/<slug>.png --frame=<N> --props='{"hideCaptions":true}'
```

Read it: the phrase must be readable at phone-thumbnail size. These compositions have no thumbnail burn-in, so the PNG is only for manual upload in Studio. Then `rm -rf out/.bundle-<slug>`.

## 10. Render

```bash
npm run lint
df -g . | awk 'NR==2{print $4" GB free"}'
```

Under 5 GB free: `FAILED at render: disk nearly full`. Render one video at a time; do not start if another `remotion render` is running (`pgrep -f "remotion render"`).

```bash
mkdir -p out/<slug> && npx remotion render <CompId> out/<slug>/<slug>.mp4
```

Check `out/<slug>/<slug>.mp4` exists and is over 1 MB.

## 11. YouTube metadata (`posts/<slug>/youtube.json`)

Reference: `posts/news-google-ai-mode-ads/youtube.json`.

- `format: "short"`, `compositionId: "<CompId>"` (uploads `public/voiceover/<CompId>/captions.srt`), `categoryId: "25"` (News & Politics) or `"28"` (Science & Technology) if the story is about a product, `privacy: "private"`, `selfDeclaredMadeForKids: false`, `embeddable: true`, `playlistTitle: "AI News, Explained"`, no `blogUrl`.
- Title at most 70 characters: the change, plainly. No clickbait, no em dash.
- Description: 2-3 plain sentences on what changed and who it affects, then `Sources:` with each brief source as `- <name>, <date>: <URL>`, then 3-5 hashtags.
- 8-12 lowercase tags, total at most 500 characters.
- `grep -c '—' posts/<slug>/youtube.json` is 0.

## 12. Upload guard

`grep -c '^VIDEO_AUTO_UPLOAD=1$' .env` (count only; a missing file means not set).

- Not set: outcome is "rendered, not uploaded". The report gives the MP4 path and `cd video && npm run yt:upload -- <slug>`.
- Set: confirm `privacy` is `"private"`, then `npm run yt:upload -- <slug>` and take the ID from the `Video ID:` line. If the upload fails, stop and do not retry: a retry can create a duplicate video. Playlist or caption warnings are not failures; list them under "Needs you".

Report:

```
news-short <slug>: <uploaded | rendered, not uploaded | built on stub timings, not voiced | FAILED at <step>>
Story: <one line> (<primary source URL>)
Style: <style> (<reason>)
Video: https://studio.youtube.com/video/<id>/edit   (or MP4: video/out/<slug>/<slug>.mp4)
Needs you:
- Watch it, then flip Private to Public in Studio (thumbnail: video/public/thumbnails/<slug>.png, upload it by hand)
- <helpers ported this run, playlist or caption warnings, review issues accepted, anything else>
```

## 13. Progress line

Append ONE line to `progress.md` at the repo root:

```
- YYYY-MM-DD news-short <slug>: <outcome> (<video id or "local">)
```
