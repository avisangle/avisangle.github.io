# Reddit Posts - Gemini Helium in Antigravity Orchestrator: Setup, Cost, Limits

**Post date:** Day 1
**Best time:** 2:00 PM IST
**Post via:** `python scripts/post_to_reddit.py gemini-helium-agentic-coding-guide --dry-run`

Each post is separated by a `---POST---` line. Each block must include
`SUBREDDIT:` and `TITLE:` lines followed by `---BODY---` and then the body.

Flair note: `list_reddit_flairs.py` returned a 401 on 2026-12-26 for every sub, so the flairs
below are names, not looked-up IDs. Fix the Reddit credentials before posting. r/ChatGPTCoding
also needs a user flair set on the account.

---POST---
SUBREDDIT: GeminiAI
TITLE: Gemini Helium thinking levels: 1,048 vs 18,035 output tokens for the same passing function, and why I'd still use high for real work
FLAIR: Discussion
---BODY---
I ran one small coding task through the Antigravity CLI at each Helium level: write a SemVer 2.0.0 `compare(a, b)` function, graded by 13 cases. Costs are my arithmetic from token counts at API list prices.

| Model and level | Runs | Passed | Output tokens | Seconds | Cost |
|---|---|---|---|---|---|
| Helium low | 1 | 13/13 | 1,048 | 7 | $0.030 |
| Helium medium | 2 | 13/13 | 2,482 / 2,745 | 13 / 14 | $0.041 / $0.043 |
| Helium high | 2 | 13/13 | 6,166 / 8,017 | 30 / 36 | $0.068 / $0.082 |
| Helium xhigh | 1 | 13/13 | 18,035 | 64 | $0.157 |
| Hydrogen high | 2 | 13/13 | 6,484 / 6,283 | 26 / 24 | $0.072 / $0.070 |

**The task is too easy to rank quality.** It only shows what extra thinking costs when you don't need it. These eight runs took my weekly quota from 100% to 78%, and the xhigh run alone took 6 points.

**For harder work, medium is a trap.** Google's 20-30% saving is a medium-level figure. Artificial Analysis results quoted by Folkbench have Helium at 39.4% on Terminal-Bench 4.1 at medium, 58.1% at high and 61.6% at xhigh.

**Orchestrator and quota:** the docs say Neon + Helium uses fewer tokens than the planner alone. Someone on Google's developer forum logged the opposite, with Neon medium alone getting about 31% more visible context per point of weekly quota. That's one uncontrolled log. My plan doesn't have Orchestrator, so I can't check it.

**Things that may save you time:**

- Helium is now the documented default executor. Guides from launch week say Hydrogen, so check `/model`.
- Google's headless docs list `gemini-pro-orchestrator` as the Carbon preset. Neon is `gemini-pro-orchestrator-neon`.
- Context is up to 512K in Antigravity, not the API's 1M.

If you have Orchestrator, could you run one task from the same commit with Neon alone and then with the pair, and post `agy usage` before and after? Happy to answer questions.

Full write-up with sources and setup: https://avinashsangle.com/blog/gemini-helium-agentic-coding-guide

---POST---
SUBREDDIT: ChatGPTCoding
TITLE: Cost per solved task on Terminal-Bench 4.1: GPT-6.2 Sol $1.95, Gemini Helium $2.70, Sonnet 5.6 $2.95
FLAIR: Discussion
---BODY---
Token prices hide failed attempts, so I took Vals AI's Terminal-Bench 4.1 table and divided cost per test by pass rate. The last column is my arithmetic, the rest is theirs.

| Model | Pass rate | Cost per test | Time per test | Cost per pass |
|---|---|---|---|---|
| GPT-6.2 Sol | 58.08% | $1.13 | 23m 21s | $1.95 |
| Gemini Helium | 46.97% | $1.27 | 8m 12s | $2.70 |
| Claude Sonnet 5.6 | 62.63% | $1.85 | 29m 39s | $2.95 |
| GPT-6.1 Terra | 51.01% | $2.16 | 33m 53s | $4.23 |
| Gemini 4 Hydrogen | 53.53% | $7.56 | 30m 40s | $14.12 |

**Helium's advantage is speed.** It's only about 8% cheaper per pass than Sonnet 5.6, and Sonnet solves more. But it finishes in under a third of the time, which matters if you're sitting there waiting.

**Don't trust one leaderboard on this.** For Helium vs Hydrogen on the same benchmark, Google reports 60.0 vs 59.7, Artificial Analysis 58.1 vs 56.1, and Vals 47.0 vs 53.5. Artificial Analysis caps agents at 500 steps and Vals describes an eight-hour limit for some runs. Neither fact fully explains the gap.

**What the math leaves out:** a failed attempt costs you review time as well as tokens, and dividing by pass rate assumes a retry has the same odds as the first try. Hard tasks usually don't work that way.

**How I'd use it:** a stronger model plans, Helium does scoped edits with tests. Antigravity has this built in as Orchestrator (Neon plans, Helium executes). I haven't run Orchestrator, since my plan doesn't include it. I did run Helium alone on a small function, and all the thinking levels passed, with xhigh using 17x the output tokens of low.

Does anyone track cost per merged change across models? I'd trust that over any of these. Happy to answer questions.

Full write-up with the sources and the setup: https://avinashsangle.com/blog/gemini-helium-agentic-coding-guide
