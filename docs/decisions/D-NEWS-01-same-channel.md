# D-NEWS-01: English AI news runs on the existing channel
**Status:** Accepted; the `paper` theme and kit-scene visuals are superseded by D-STYLE-02
**Date:** 2026-11-02
**Issue:** none

**Decision:** English "AI news for everyone" Shorts publish on the existing YouTube channel, in their own playlist ("AI News, Explained"), with the `paper` theme and the spoken rules in `.claude/spoken-rules.md`. They are produced with the `video/` kit in this repo. Voice model default is Eleven v4.

**Why:** The channel is young; splitting a small subscriber base across two channels slows both, and YouTube Partner Program thresholds count per channel. Both series are about AI, so the audiences overlap more than they differ. Language is the real audience boundary, which is why Hindi stays separate (`~/AI/ai-news-hindi`, its own D-SETUP).

**Rejected:**
- A second English channel for news: divides the audience and doubles channel upkeep for a format that is still a test.
- A separate repo for English news: the kit that makes these videos lives in `video/`; copying it would fork it.

**Trade-off accepted:** subscribers who came for developer Shorts will see general news, and vice versa. Revisit after about 10 news Shorts: if news Shorts or tech Shorts show clearly lower retention or subscriber conversion from the other group's viewers in YouTube Studio, split the channel then.

**Impact:** News `youtube.json` files use `playlistTitle: "AI News, Explained"` (switch to `playlistIds` after the first upload creates it) and no `blogUrl`. News compositions render with `theme: "paper"`.
