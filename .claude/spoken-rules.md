# Spoken Rules - VO Text That Sounds Like a Person Talking

Applies to every voiceover script (`video/posts/<slug>/vo.json`, `script.md`). Adds a spoken layer on
top of `writing-rules.md`, which still applies in full. Written text is read by the eye and can be
re-read; VO is heard once, at the speaker's pace. Write for the ear.

## The test

Read each sentence aloud. If you would not say it to a friend across a table, rewrite it. If you
run out of breath or have to re-read it to follow it, split it.

## Sentence shape

- One idea per sentence. Aim for under 15 words; over 20 is a rewrite.
- No clause inside a clause. Asides like "Codex, its coding tool, which..." go into their own
  sentence or a spoken aside: "Codex, that's OpenAI's coding app."
- Put the subject and verb first. "Starting in December, ChatGPT..." beats "From December, paid
  plans get...".
- Start sentences with spoken connectors when it helps the flow: so, and, but, now, plus.
- Fragments are fine. "Still handy." "Not yet."

## Words

- Contractions always: it's, you'll, won't, that's, there's, hasn't.
- Verbs over nouns: "how much you can use", not "usage"; "they said", not "the announcement".
- Swap formal words for the ones people say:

| Written | Spoken |
|---|---|
| allowance, quota | limit, how much you get, the pot |
| purchase | buy |
| approximately | about, roughly |
| additional | extra, more |
| currently | right now |
| announced | said |
| utilize | use |
| is expected to | looks like it'll |
| individuals | people |
| however | but |
| in order to | to |
| regarding | about |

- Numbers the way people say them: "about two and a half times", "ten countries", "later this year".
- Explain a term with a spoken aside the first time, then just use it.

## Slang

Light, widely understood phrases only: heads up, burn through, a big deal, pop up, no biggie, pay
up, kind of, pretty much. They should work for a non-native English speaker.

Skip trendy slang (lowkey, no cap, it's giving, rizz). It dates within months, confuses a global
audience, and sounds fake in a synthetic voice.

## Speaker presence

- Talk to "you". Say what changes for the viewer, not for "users".
- One or two small reactions per video, where they're honest: "that's the bit that got me",
  "great for Google, less great for you". Never more than two; it turns into a bit.
- Answer the question the viewer would ask next, in their words.

## Delivery hints for the voice model

- Commas and full stops are the pacing controls. Ellipses (...) for a beat. No em dashes: captions
  show the text and published content has zero em dashes.
- Audio tags such as `[curious]` or `[laughs]` (Eleven v3/v4): at most one per video, and only when
  the caption builder strips them.

## Bookish signs to fix

- Sentences that need a re-read.
- ", which" or ", its" asides mid-sentence.
- "it is", "do not", "you will" uncontracted.
- Any word from the left column above.
- Three or more sentences in a row with the same length and rhythm.
