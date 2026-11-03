# D-STYLE-02: Each video is a bespoke world in one of three styles, not a sequence of kit scenes
**Status:** Accepted
**Date:** 2026-11-03
**Issue:** none
**Confluence:** none

**Decision:** English videos follow the visual direction set for the Hindi channel
(`~/AI/ai-news-hindi/docs/decisions/D-STYLE-visual-style-by-topic.md`). Each video picks
one of three styles and is built fresh: drawn flat illustration (the default), paper collage
(for a policy, notice, court order or news report) or map and infographic (for places, money
and scale). The user chose this on 2026-11-03 after the Hindi session's comparison, which
reverses the kit-scene look approved in the scene review a day earlier.

**Why:** The user owns both channels. Next to the four Hindi samples, the `video-kit` look
(glowing cards on navy, spring-in elements, one catalogue scene per beat) reads as
AI-generated. The samples feel hand-made because each is one continuous world with one camera,
every visual change lands on its spoken word, and the sound is designed per event. A different
world for every story also keeps the channel clear of YouTube's rules on templated content.

**Rejected:**
- Assembling videos from catalogue scenes (`/news-short` specs, `/video-scenes` reuse-first):
  this is the look that was rejected, however polished each scene is.
- Kinetic typography with phone-UI screens: set aside after the Hindi sample.
- One house style for every story: a policy story drawn as cartoons, or a place story as a
  collage, fits worse than a style matched to the story.

**Impact:**
- A video's brief names its style and why. References to build from (Hindi repo,
  `video/src/samples/`): `s5-light-explore` (illustration, light palette, preferred),
  `s4-layer-explore` (illustration, dark), `s3-bihar-policy` (collage), `s2-data-centres` (map).
- Illustration: one long camera zoom through nested layers (layer n fills the frame at zoom n),
  a clip radius that squares off as a layer fills the frame, motion blur on fast zooms, a slight
  hand-held float, and a human scene that anchors the explainer.
- Collage: one desk the camera travels across. Paper pieces are placed by hand and animate on
  twos (12 fps stepped), while the camera moves at 30 fps. Use tape, pins, marker strokes,
  a highlighter sweep that fully covers the glyphs, and a stamp. Grain and the vignette re-seed
  on twos.
- Map: one fixed whole map (India's official boundary: never cropped, zoomed or tilted).
  Leader-line labels, curved lines that draw on and then carry flow, and scale shown as stacked
  blocks.
- All styles:
  - Cue times come from the voice alignment; there are no fixed-duration beats.
  - One continuous camera per video.
  - Easing: IO `bezier(0.65,0,0.35,1)`, OUT `bezier(0.16,1,0.3,1)`, BACK
    `bezier(0.34,1.5,0.64,1)` for small pops only.
  - Captions are word-timed above the Shorts UI (bottom safe area 380 px, right 140 px) and
    visually centred in their plate, checked on a full-size still.
  - Sound stays subtle (beds with no drums or bass, effects at volume 0.3 or lower).
  - No logos or brand UIs.
- `video-kit` scenes stay available for inserts and long-form explainers. They are no longer
  how a Short is built, and the `/news-short` and `/blog-short` spec paths need a rebuild
  before they can make videos in this direction unattended.
- Render one video at a time on this Mac.
