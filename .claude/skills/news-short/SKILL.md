---
name: news-short
description: Make one "AI News, Explained" YouTube Short end to end with no questions asked. Picks a fresh AI story a general audience would care about, verifies it, writes a spoken script, voices it on Eleven v4, builds the visuals as a data spec rendered through the NewsShort composition, and uploads as Private only when VIDEO_AUTO_UPLOAD=1. Works headless via `claude -p "/news-short"`. Optional argument: a story hint or URL.
metadata:
  tags: video, news, shorts, pipeline, headless
---

# When to use

The user wants today's news Short with no back-and-forth, or a scheduled job runs `claude -p "/news-short"`. An optional argument narrows the story: `/news-short <hint or URL>`.

Channel decisions (same channel, "AI News, Explained" playlist, `paper` theme) live in `docs/decisions/D-NEWS-01-same-channel.md`. Do not revisit them here.

Headless runs need Bash, Edit, Write, Read, WebSearch and WebFetch pre-approved. A denied tool call is a failure.

# Unattended contract

1. Never ask a question or wait for input. Every judgement call below has a rule; follow it.
2. On failure (a gate still failing after its rounds, a non-zero exit, no story worth making), stop and print:
   ```
   FAILED at <step>: <what failed, with the error text>
   Resume: claude -p "/news-short --from <step> <slug>"
   ```
   Then append the progress line (step 11) and end. Do not improvise around the failure.
3. No new scene files and no edits to `video/src/scenes/*` or `CATALOG.md`. Visuals come from the NewsShort registry only. If no visual fits a beat, use KineticHook and list it under "Needs you".
4. `npm run vo` spends ElevenLabs credits: run it at most once per run (plus at most one re-voice in step 5).
5. Never commit or push. Leave every file uncommitted for the user to review.

`--from <step> <slug>` skips the steps before `<step>` (`script`, `vo`, `spec`, `render`, `publish`) and reuses the files already in `video/posts/<slug>/`.

# Standing rules

- Read `.claude/spoken-rules.md` and `.claude/writing-rules.md` first. They govern every spoken word and every on-screen line.
- Zero em dashes anywhere: VO, spec text, `youtube.json`.
- The VO never says a URL. It ends by pointing to "the description" for sources.
- Never print or commit `video/.env`. Read it only with `grep -c`.
- Privacy is always `private`.

# Steps

All paths are relative to `video/` unless they start with `.claude/` or `docs/`.

## 1. Pick the story

Search the news of the last 72 hours (WebSearch, extended mode) for AI stories that change something for ordinary people: a product they use, a price, a rule, a risk, a new ability. Prefer a story with a concrete number, place or date and an obvious "what this means for you".

Skip:
- Funding rounds, benchmark scores, model-release spec sheets, executive moves, and stories whose only audience is developers (those belong to the tech series).
- Anything already covered: compare against the `brief.md` of every `posts/news-*/` folder (same product and same change = duplicate).
- Rumours, leaks and single-source claims.

If nothing qualifies, `FAILED at story: nothing fresh worth a Short` (this is a normal outcome, not an error to work around).

Slug: `news-<3-6 kebab-case words>`. If `posts/<slug>/` exists, the story is a duplicate; pick another.

## 2. Verify and write the brief

Confirm every fact you will say in at least two independent sources, one of them the primary source (the company's own post, the regulator, the filing) whenever it exists. WebFetch can 403 on some news sites; try another source rather than relying on a search snippet.

Write `posts/<slug>/brief.md`: a title line, `**Format:** short, theme paper`, `## Facts used` (dated bullets, one fact each, wording that does not overstate: "hasn't said" is not "can't"), `## Left out` (true but cut), `## Sources` (title, date, URL). Facts not in the brief cannot go in the script.

## 3. Script (`posts/<slug>/vo.json`)

```json
{
  "compositionId": "<slug>",
  "model": "eleven_v4",
  "stability": 0.5,
  "scenes": [{ "id": "1-hook", "text": "..." }, { "id": "2-...", "text": "..." }]
}
```

- `compositionId` is the slug: the voice lands in `public/voiceover/<slug>/`.
- 4-6 scenes, 110-150 words total (about 45-60 seconds). Scene 1 is the hook: the change itself, in under 15 words, inside the first 3 seconds.
- One scene answers "who does this affect and what should they do". The last scene ends on a practical takeaway, then "Sources are in the description."
- Follow `spoken-rules.md` sentence by sentence: short sentences, contractions, everyday words, numbers the way people say them ("ten more countries"), at most one personal reaction ("here's the bit that got me").

Gate, max 2 fix rounds:
- No em dash: `grep -c '—' posts/<slug>/vo.json` is 0.
- No URL or domain in any scene text.
- Read every sentence against the bookish-signs list in `spoken-rules.md` and the banned patterns in `writing-rules.md`. Rewrite anything that fails.
- Every claim traces to a `## Facts used` bullet.

## 4. Voice

`npm run vo -- <slug>`. Check `public/voiceover/<slug>/scenes.json` has one entry per scene, each `durationSeconds` > 0, and `audioDurationSeconds` between 35 and 70.

## 5. Spec (`posts/<slug>/spec.json`)

Read `src/scenes/CATALOG.md` (NewsShort, ChipCloud, AnswerCard, and the props tables of the registry scenes) and the reference spec `posts/news-google-ai-mode-ads/spec.json`.

```json
{ "theme": "paper", "segments": [
  { "id": "1-hook", "scene": 0, "visual": "KineticHook", "props": { ... }, "sfx": [["@ads", "switch", 0.4]] },
  { "id": "2b-...", "scene": 1, "from": "@india-0.3", "visual": "ChipCloud", "props": { ... } }
] }
```

- Registry (`visual`): AlertCard, AnswerCard, BarRace, ChatThread, ChipCloud, DiffReveal, EndCard, FlowDiagram, KineticHook, MetricMorph, RadialHub, SettingsToggles, StatCards, StepList, Timeline, Versus.
- Time fields take word cues from that VO scene: `"@word"`, `"@word#2"`, `"@word+0.3"`. Use cues, not hand-computed seconds. To see the words per scene:
  ```bash
  python3 -c "import json;d=json.load(open('public/voiceover/<slug>/scenes.json'));c=json.load(open('public/voiceover/<slug>/captions.json'))
  [print(i,s['id'],' '.join(w['text'].strip() for w in c if s['startSeconds']-0.05<=w['startMs']/1000<s['startSeconds']+s['durationSeconds']+0.05)) for i,s in enumerate(d['scenes'])]"
  ```
- Colours: `"$accent"`, `"$secondary"`, `"$yellow"`, `"$red"`, `"$green"` and other theme keys.
- A new visual every 4-8 seconds: split a long VO scene into segments with `from` cues.
- Segment 1 is a KineticHook whose lines are the headline. Its last frame becomes the thumbnail, so it must read on its own.
- The final segment is an EndCard: `ctaLabel: "sources in description"`, `url: ""`.
- On-screen text says what the voice says, shorter. Names, numbers and places on screen must match the brief.
- SFX files: `ding`, `mouse-click`, `switch`, `whoosh`. One or two per segment at most.

## 6. Stills (visual gate)

`npm run news:render -- <slug> --stills`, then Read `out/<slug>/stills.png` (one frame per segment, just before its cut, left to right). Check: text clipped or overflowing, elements overlapping, anything missing, unreadable contrast, em dashes, a chip or label cut off by a badge. Fix `spec.json` (shorter text, smaller `size`, fewer items) and re-run. Max 2 fix rounds, then `FAILED at render`. A cue error names the scene's words; fix the cue.

If a script line itself is the problem, you may edit `vo.json` and re-voice once (`npm run vo -- <slug>`), then redo step 5's cues.

## 7. Final render

`npm run news:render -- <slug> --final`. It renders the thumbnail to `public/thumbnails/<slug>.png` and the MP4 to `out/<slug>/<slug>.mp4`. Read the thumbnail PNG once; check `out/<slug>/<slug>.mp4` exists and is over 1 MB.

## 8. YouTube metadata (`posts/<slug>/youtube.json`)

Reference: `posts/news-google-ai-mode-ads/youtube.json`.

- `format: "short"`, `compositionId: "<slug>"` (uploads the captions), `categoryId: "25"` (News & Politics) or `"28"` (Science & Technology) if the story is about a product, `privacy: "private"`, `selfDeclaredMadeForKids: false`, `embeddable: true`, `playlistTitle: "AI News, Explained"`, no `blogUrl`.
- Title at most 70 characters: the change, plainly. No clickbait, no em dash.
- Description: 2-3 plain sentences on what changed and who it affects, then `Sources:` with each brief source as `- <name>, <date>: <URL>`, then 3-5 hashtags.
- 8-12 lowercase tags, total at most 500 characters.

## 9. Upload guard

`grep -c '^VIDEO_AUTO_UPLOAD=1$' .env` (count only; a missing file means not set).

- Not set: outcome is "rendered, not uploaded". The report gives the MP4 path and `cd video && npm run yt:upload -- <slug>`.
- Set: confirm `privacy` is `"private"`, then `npm run yt:upload -- <slug>` and take the ID from the `Video ID:` line. If the upload fails, stop and do not retry: a retry can create a duplicate video. Playlist or caption warnings are not failures; list them under "Needs you".

## 10. Report

```
news-short <slug>: <uploaded | rendered, not uploaded | FAILED at <step>>
Story: <one line> (<primary source URL>)
Video: https://studio.youtube.com/video/<id>/edit   (or MP4: video/out/<slug>/<slug>.mp4)
Needs you:
- Watch it, then flip Private to Public in Studio (thumbnail: frame at 0:00)
- <closest-fit visuals, playlist or caption warnings, anything else>
```

## 11. Progress line

Append ONE line to `progress.md` at the repo root:

```
- YYYY-MM-DD news-short <slug>: <outcome> (<video id or "local">)
```
