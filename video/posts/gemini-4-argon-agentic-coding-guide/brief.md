# Topic Brief - Gemini 4 Argon for Agentic Coding

**Source:** https://avinashsangle.com/blog/gemini-4-argon-agentic-coding-guide
**Format suggested:** short
**Slug:** gemini-4-argon-agentic-coding-guide

## Hook
Argon is half the per-token price of Opus, and a real coding test still cost more.

## Key bullets
- Vendor benchmarks split: DeepSWE v1.1 77.9 vs 74.2 (Argon), Terminal-Bench 4.0 57.4 vs 66.4 (Opus).
- paddo.dev test: 16/20 vs 13/20 passes, 2.8x output tokens, $57.68 vs $45.81 (1.26x).
- Intro price $2/$10 per 1M ends Nov 30; Dec 1 it moves to $4/$20, about 2.5x Opus on the same test.
- 991s vs 455s per run; a one-word "ok" reply took 37s.
- Runs in Claude Code via a LiteLLM proxy with `DISABLE_PROMPT_CACHING=1`.

## Demoable code
```bash
litellm --config litellm.yaml --port 4000
export ANTHROPIC_BASE_URL="http://localhost:4000"
export DISABLE_PROMPT_CACHING=1
```

## Numbers to animate
- 77.9 vs 74.2, 57.4 vs 66.4
- 16 vs 13, 2.8x, +26%, 2.5x
- 37 seconds

## Canonical URL
https://avinashsangle.com/blog/gemini-4-argon-agentic-coding-guide

## SEO seed
- Working title: Gemini 4 Argon Is Half the Price of Opus. It Cost More.
- Tags: gemini 4 argon, gemini vs claude opus, claude code litellm

## News peg

**Release:** Gemini 4 Argon GA (2026-10-13), intro pricing ends 2026-11-30
**Source:** Google release covered in the blog post
**Why it pegs this topic:** the price change on Dec 1 gives the video a deadline viewers can act on this month.
**How to use it in the script:** lead with the price claim and the date, then flip it with the real-test cost.
