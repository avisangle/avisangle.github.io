---
name: blog-short
description: Turn an existing blog post into a YouTube Short uploaded as Private, in one unattended run. Chains /video-topic, /video-script, /video-scenes, /video-vo, /video-thumbnail, /video-render, /video-publish and /video-blog-embed, replacing their approval stops with automatic checks. Takes a blog slug; works headless via `claude -p "/blog-short <slug>"`.
metadata:
  tags: video, pipeline, orchestrator, shorts, headless
---

# When to use

> **Visual direction:** `docs/decisions/D-STYLE-02-bespoke-visual-style.md` replaces assembling Shorts from kit scenes. This pipeline still renders the old look, so do not use it for a new English Short until it is rebuilt for that direction.

The user wants a Short for a blog post that already exists, with no back-and-forth. For a custom topic, a long-form video or a hand-picked hook, run the individual `/video-*` skills instead.

```
/blog-short <slug>                          # full run
/blog-short <slug> --from <step>            # resume: topic|script|scenes|vo|thumbnail|render|publish
/blog-short <slug> --from embed <video-id>  # resume at the blog embed
claude -p "/blog-short <slug>"              # headless
```

Headless runs need Bash, Edit and Write pre-approved (`--allowedTools` or `--permission-mode`). A denied tool call is a failure.

This skill orchestrates. Each step's how-to lives in that skill's own SKILL.md; invoke it with the Skill tool and follow it, except where the contract below overrides it.

# Unattended contract

These override anything a chained skill says about asking, showing, confirming or waiting.

1. Never ask the user a question and never wait for input. Where a chained skill says confirm, ask, show the user, iterate if requested, or wait for approval, apply the replacement from the table and carry on.
2. On any failure (a gate still failing after its rounds, a non-zero exit, a missing file, a denied tool), stop at once and print:
   ```
   FAILED at <step>: <what failed, with the error text>
   Resume: claude -p "/blog-short <slug> --from <step>"
   ```
   For a failure at `embed`, the resume line also carries the video ID: `--from embed <video-id>`. Then switch back to the starting branch if you left it, append the progress line (step 8) and end. Do not improvise a way around the failure.
3. Never extend the scene library: no edits to `video/kit/scenes/*.tsx` or `video/kit/scenes/CATALOG.md`. If a beat has no good fit, use the closest existing scene and variant and list it under "Needs you".
4. Short only (`--short`). Skip `/video-hook-options` (its value is a human pick) and `/video-promote` (run it after the video is Public).

| Skill | Its stop | Replaced by |
|---|---|---|
| video-topic | go/refine/no-go | never reached: blog mode does not ask |
| video-script | approve the script | style gate (step 2) |
| video-scenes | confirm before extending; review stills | rule 3 + visual gate (step 3) |
| video-vo | listen around bridges | `scenes.json` has every scene, each duration > 0, `precedingSeparator` matches the bridges |
| video-thumbnail | review the frame | view the PNG yourself with the step 3 checks; keep the default title-scene frame unless it is broken |
| video-render | `open` the MP4 | `video/out/<slug>/<slug>.mp4` exists and is over 1 MB |
| video-publish | upload / edit JSON / stop | upload guard (step 6) |
| video-blog-embed | suggest commit and wait; `npm run dev` check; /schedule offer | embed branch flow (step 7); `npm run lint` only; no offer |

# Standing rules

- VO never speaks the brand URL. The outro says "link in the description"; `avinashsangle.com` appears only as the visual pill.
- Zero em dashes in anything published: VO text, on-screen text in composition props, `youtube.json` title and description. `.claude/spoken-rules.md` wins over video-script's em-dash advice: mark a cut the voice carries across with `bridge: true` and end the prior scene with a comma or no punctuation.
- Never touch `src/components/ui/`.
- Never commit `video/.env` and never print its contents.
- Uploads are always `privacy: "private"`.
- Commit only with explicit `git add <paths>`, never `git commit -a` or `git add .`. Never push, never open a PR.

# Steps

First record the starting branch: `git branch --show-current`. With `--from`, skip every step before the named one.

## 0. Preflight

- `src/app/blog/<slug>/page.tsx` must exist, else `FAILED at preflight: no blog post at src/app/blog/<slug>/page.tsx` (no resume line).
- Fresh run only: `video/posts/<slug>/` must not exist, else `FAILED at preflight: video/posts/<slug>/ already exists`; tell the user to resume with `--from <step>` or remove the folder.
- Read `.claude/writing-rules.md` and `.claude/spoken-rules.md`. They govern every line of VO and on-screen text in this run.

## 1. topic

`/video-topic <slug>` (it runs `/video-news-peg` itself). Check `video/posts/<slug>/brief.md` exists with a `## News peg` section. If the brief suggests long, treat it as short and note it.

## 2. script (style gate)

`/video-script <slug> --short`. The script is accepted when all of these hold:

- `/video-style-lint <slug>` reports 0 issues, counting its Writing-rules findings.
- `grep -c '^>.*—' video/posts/<slug>/script.md` is 0 (spoken lines only; scene headings may keep theirs).
- `jq -r '.title, .description' video/posts/<slug>/youtube.json | grep -c '—'` is 0, and `blogUrl` is `https://avinashsangle.com/blog/<slug>`.

Otherwise fix `script.md` (both sections) and `youtube.json`, then re-lint. Max 2 fix rounds, then `FAILED at script` with the remaining findings.

## 3. scenes (visual gate)

`<CompId>` is the PascalCase composition id `/video-scenes` registers in `video/src/Root.tsx`; it names the composition file, the voiceover folder and `youtube.json`'s `compositionId`. The composition imports `video/public/voiceover/<CompId>/scenes.json` and `captions.json`, which `/video-vo` has not written yet. If they are missing when `/video-scenes` reaches its stills step, write a stub before rendering: `scenes.json` with `"stub": true`, `compositionId`, `audioOffsetFrames: 15`, `audioDurationSeconds` and one `{ id, durationSeconds }` per scene (shape: `video/public/voiceover/RegressionProofLongForm/scenes.json`), and `captions.json` as `[]`. `/video-vo` overwrites both.

`/video-scenes <slug>`, then `cd video && npm run lint` must pass. Read every still in `video/out/<slug>/` yourself and check for text overflow or clipping, overlapping elements, missing elements, unreadable contrast and em dashes in on-screen text. Fix props in `video/src/compositions/<CompId>.tsx` and re-render the affected stills. Max 2 fix rounds, then `FAILED at scenes`.

## 4. vo

`/video-vo <slug>`. `npm run vo` spends ElevenLabs credits: run it once. If its output fails the table check, stop rather than regenerate.

## 5. thumbnail and render

`/video-thumbnail <slug>`, then `/video-render <slug>`. Checks per the table.

## 6. publish (upload guard)

Run `grep -c '^VIDEO_AUTO_UPLOAD=1$' video/.env` (prints a count only; a missing file means not set).

Not set: the chain ends here with outcome "rendered, not uploaded". In the report give the MP4 path `video/out/<slug>/<slug>.mp4` and both ways on: `cd video && npm run yt:upload -- <slug>` then `/blog-short <slug> --from embed <video-id>`, or set the flag and run `/blog-short <slug> --from publish`.

Set: first make `video/posts/<slug>/youtube.json` safe to upload unattended. `privacy` is `"private"` (overwrite anything else), `compositionId` is the composition id (so `captions.srt` uploads), no `playlistTitle` (it can create a playlist; keep `playlistIds` only), title at most 70 characters, tags at most 500 characters in total. Then `/video-publish <slug>`; this guard is its confirmation. Take the ID from the `Video ID:` line. If the upload fails, stop and do not retry: a retry can create a duplicate video. Playlist or caption warnings are not failures; list them under "Needs you".

## 7. embed (branch flow)

1. `git status --porcelain -- src/app/blog/<slug>/page.tsx src/app/sitemap.ts` must be empty, and branch `embed-<short-slug>` must not exist. `<short-slug>` is the slug with a trailing `-guide` removed.
2. `git switch -c embed-<short-slug> main`. Uncommitted video files carry over untouched.
3. `/video-blog-embed <video-id>` for this slug. The duration it needs is `audioDurationSeconds` in `video/public/voiceover/<CompId>/scenes.json`. Then `npm run lint` at the repo root.
4. Commit only the two files:
   ```
   git add src/app/blog/<slug>/page.tsx src/app/sitemap.ts
   git commit -m "feat: embed YouTube video + VideoObject schema for <slug>

   <attribution lines>"
   ```
   `<attribution lines>` are the commit attribution lines this run's session is given (Co-Authored-By, and Claude-Session when present). Never copy another session's URL.
5. `git switch <starting branch>`. Do not push and do not open a PR: the user pushes on the day the video goes public.

## 8. Report

```
blog-short <slug>: <uploaded | rendered, not uploaded | FAILED at <step>>
Video: <id>  https://studio.youtube.com/video/<id>/edit   (or MP4: video/out/<slug>/<slug>.mp4)
Embed: branch embed-<short-slug> @ <short hash>, not pushed
Needs you:
- Set the thumbnail in YouTube mobile Studio (frame at 0:00), then flip Private to Public
- Push embed-<short-slug> and merge it the day the video goes public
- <closest-fit scenes, brief format override, playlist or caption warnings, anything else>
```

Then, on the starting branch, append ONE line to `progress.md` at the repo root:

```
- YYYY-MM-DD blog-short <slug>: <outcome> (<embed commit short hash or video id>)
```

The video pipeline files (composition, `Root.tsx`, `generate-vo.ts`, `pronunciation.ts`, `video/posts/<slug>/`, voiceover) stay uncommitted on the starting branch. This skill commits only the embed.
