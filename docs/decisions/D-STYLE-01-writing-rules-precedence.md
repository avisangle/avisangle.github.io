# D-STYLE-01: Writing rules live in one file, with a stricter em dash override for published content

**Status:** Accepted (2026-08-07)

## Context

Style guidance was scattered and partly duplicated. `.claude/blog-guidelines.md` carried a
"Voice & Tone" list (banned words, no over-listing, vary sentence length, no em dash) that the
blog commands read. `.claude/skills/video-style-lint/SKILL.md` carried a separate, video-specific
anti-pattern list with coded detectors. Neither covered the broader set of AI writing tells from
Wikipedia's *Signs of AI writing* (negative parallelism, rule-of-three lists, false ranges,
significance inflation, vague attribution, editorialising clauses), and neither applied to docs,
PR bodies, or chat replies.

Adding the new ruleset to each consumer would have produced a third copy of an overlapping list
that drifts.

## Decision

`.claude/writing-rules.md` is the single source for prose style across the repo. Root `CLAUDE.md`
carries the compact version inline (so it is always in context) plus a pointer to the full file.
`blog-guidelines.md` and the video skills keep only their format-specific additions and point at
the canonical file for the rest.

An explicit precedence order is stated in `writing-rules.md`: the canonical file governs style,
`blog-guidelines.md` governs blog structure and wins where it is stricter, and `video-style-lint`
is additive.

## Alternatives rejected

**Put the whole ruleset in the global `~/.claude/CLAUDE.md`.** Rejected, but the file was later
split rather than kept entirely local. The conversational, structural, rhythm and punctuation rules
did go global as a `# Writing Style` section, because they have no domain where they are wrong.

Two parts stayed scoped to this repo. The **vocabulary blocklist** misfires in code contexts:
`robust` (error handling, robust estimators), `harness` (test harness), `navigate` (routing, browser
automation) and `streamline`/`seamless` in genuine UX copy are often the precise word, and a
blocklist in an always-loaded instruction file gets over-applied into synonym-hunting. The
**formatting rules** misfire the same way: "no bolded `**Term:**` definition lists" is right for
blog prose and wrong for API parameter docs, config references, and CLI flag listings, which are
real glossaries.

The em dash also softened on the way out: "allowed but uncommon" globally, hard ban here.

**Replace `blog-guidelines.md`'s Voice & Tone section entirely.** Its blog-specific items
(first-person practitioner voice, contractions allowed, specific numbers, banned sentence starters)
are not in the general ruleset and are load-bearing for the blog commands that read it.

## Trade-off accepted: the em dash conflict

The source ruleset says em dashes are "allowed but should be uncommon". `blog-guidelines.md:26`
banned them outright, on the reasoning that the character is not on a modern keyboard and readers
in this niche read it as an AI signal.

The stricter rule was kept, scoped: **zero em dashes in published content** (blog posts, video
scripts, social drafts), em dash allowed but rare in internal docs, PR bodies, and chat. En dashes
for numeric ranges (1990–2000) apply everywhere, which is new; the old rule said nothing about
them and hyphens were being used.

The cost is a real one. A hard ban occasionally forces a clumsier sentence than an em dash would
give, and it means published prose and internal prose follow different punctuation rules. Accepted
because the audience-perception risk on published content outweighs the occasional awkward rewrite,
and because a per-surface rule is still simple enough to follow.

## Enforcement gap (invisible from the files)

`video-style-lint` has coded detectors only for its six original video-specific patterns. The
general rules from `writing-rules.md` are flagged by judgement, not by a detector, and the blog
pipeline has no linter at all. Both are documented in the respective files rather than silently
assumed to be enforced.
