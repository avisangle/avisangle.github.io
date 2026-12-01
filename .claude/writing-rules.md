# Writing Rules — No AI Tells

Canonical style rules for every piece of prose produced in this repo: blog posts, video scripts,
social drafts, newsletter copy, README and docs text, PR descriptions, and chat replies.

Derived from Wikipedia's *Signs of AI writing* (WikiProject AI Cleanup). That page is descriptive,
not prescriptive: it catalogues what editors observed, and it warns that scrubbing the signs can
just make weak writing harder to spot. The signs point at real problems, which are the actual
target: unsupported claims, padding, false confidence, and structure imposed on content that
doesn't have any. Following the rules below helps. The substance still has to be there.

## Precedence

1. This file governs style for all output in this repo.
2. `blog-guidelines.md` governs blog structure, GEO/AEO requirements, schemas, and metadata. Where
   it is stricter on style, the stricter rule wins (see the em dash note below).
3. `skills/video-style-lint/SKILL.md` governs video-script-specific anti-patterns and runs as an
   automated check. It is additive to this file, not a replacement.

## Sentence-level constructions to avoid

**Negative parallelism.** "It's not just a database, it's a foundation." "This isn't about speed,
it's about trust." State the positive claim and stop.

**Rule of threes.** Adjective triplets ("fast, reliable, and scalable") and lists that always land
on exactly three items. Use the number of items the content actually has: two, four, seven.

**False ranges.** "From startups to enterprises." "From technical depth to creative vision." The
"from X to Y" frame implies a spectrum. If there isn't one, you're naming two things and dressing
it up.

**Significance inflation.** Anything of the form: plays a vital/crucial role, serves as a testament
to, stands as a symbol of, underscores the importance of, highlights the broader significance,
marks a turning point, leaves a lasting impact, represents a watershed moment. Describe what
happened and let the reader judge whether it mattered.

**Editorializing tacked onto facts.** "..., reflecting a broader shift toward..." "...,
demonstrating the company's commitment to..." These clauses assert an interpretation without
supporting it. Cut them, or argue for them properly.

**Vague attribution.** "Industry experts note...", "Studies have shown...", "It is widely regarded
as...". Name the source or drop the claim. This one matters double here: `blog-guidelines.md`
requires a statistic every 150-200 words in the format "[X]% of [audience] [action] according to
[Source], [Year]", which is the same rule stated positively.

**Reflexive hedging.** "It's worth noting that", "It's important to consider", "may potentially",
"some argue that". Hedge only where the uncertainty is real.

**Compulsive summary.** "In conclusion", "Overall", "In summary" on a passage short enough that
nobody forgot the start. Also closing paragraphs that restate the body in slightly different words.
End when the point is made. (Blog posts still get their TL;DR and FAQ sections. Those are extraction
scaffolding for AI crawlers, not a summary paragraph, and they belong where the guidelines put them.)

## Vocabulary to avoid by default

delve, intricate, tapestry, pivotal, crucial, underscore, landscape (figurative), realm, foster,
testament, enhance, robust, seamless, streamline, leverage (as a verb), navigate (figurative),
journey (figurative), harness, unlock, elevate, empower, ever-evolving, rapidly changing, in
today's fast-paced world, at its core, when it comes to, dive into, game-changer, cutting-edge,
holistic, myriad, plethora, nuanced.

Also banned by `blog-guidelines.md` and carried here: comprehensive, utilize, furthermore,
additionally, moreover, in conclusion, it is worth noting.

This is not a hard ban. Some of these are the right word in some sentences. It's a rule against
reaching for them as defaults. If one is genuinely the most precise choice, use it.

## Formatting

- No bolded **Term:** definition list unless the content is genuinely a glossary.
- No emoji in headers or as bullet markers. (The site-wide no-emoji rule already covers content;
  this extends it to structure.)
- No headers, bullets, or numbering on content that reads as a paragraph. Bullets are for parallel
  items, not for chopping up prose.
- No bolding of scattered key terms for emphasis throughout a paragraph.
- Don't title-case headings that don't need it, and don't add a heading to every two-sentence
  section.
- No horizontal rules between every section.

## Punctuation

- **No em dash in published content.** Blog posts, video scripts, and social drafts must contain
  zero em dashes: use a comma, colon, parentheses, a full stop, or a plain hyphen. This overrides
  the source ruleset's softer "allowed but uncommon" guidance, and matches the existing rule in
  `blog-guidelines.md`.
- Elsewhere (internal docs, PR bodies, chat replies) an em dash is allowed but should be rare,
  roughly what a careful human writer uses, not one per paragraph.
- Use en dashes for numeric and date ranges (1990–2000, 3–2), not hyphens. This applies everywhere.
- Use straight or curly quotes consistently. Don't mix.

## Rhythm and structure

- Vary sentence length deliberately. Uniform 15-25 word sentences are the single strongest tell.
- Vary paragraph length too. Not every paragraph should be three sentences.
- Don't open a response by restating the question.
- Don't structure every answer as intro, three parallel sections, conclusion.
- Allow a fragment. Allow a long sentence that earns its length.

## Conversational leftovers

- No "Great question!", "Absolutely!", "You're right to ask that", or similar openers.
- No "I hope this helps", "Let me know if you'd like me to elaborate", "Feel free to reach out"
  closers.
- No meta-commentary about the response being comprehensive, tailored, or carefully considered.

## Compact version

For pasting into Claude → Settings → Profile → personal preferences, or another project's system
prompt:

> Write like a person, not a model. Never use: negative parallelism ("it's not X, it's Y"),
> rule-of-three lists or adjective triplets by default, false ranges ("from X to Y" where there's
> no spectrum), significance inflation ("plays a vital role", "stands as a testament", "underscores
> the importance", "marks a turning point"), or closing summaries that restate what you just said.
> Drop the vocabulary tics: delve, tapestry, landscape, testament, pivotal, crucial, robust,
> foster, underscore, intricate, seamless, leverage (as a verb), navigate (figurative), realm,
> journey, ever-evolving, in today's fast-paced world. No bolded **Term:** definition lists, no
> emoji in headers, no headers or bullets on content that's really a paragraph. Vary sentence
> length: don't let every sentence land at the same rhythm. Prefer commas, colons, and parentheses
> over em dashes. Use en dashes for numeric ranges (1990–2000). State claims directly; don't hedge
> things that aren't uncertain. No sycophantic openers ("Great question!") and no "I hope this
> helps" closers.
