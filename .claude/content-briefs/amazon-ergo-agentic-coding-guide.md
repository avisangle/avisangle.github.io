# Content Brief: Amazon Ergo in Claude Code (setup, cost, limits)

**Status:** ready to write
**Researched:** 2026-12-24
**Source:** PR #116 topic suggestion (merged as 87c2ba3)
**Primary sources read in full:** AWS coding-tools page, Bedrock model card, license FAQ (updated
2026-12-02), Hugging Face README + LICENSE.md + config.json, Amazon launch post, Claude Code docs
(env-vars, model-config, llm-gateway), Anthropic pricing page, OSV and PyPI records for LiteLLM

---

## Phase 1 - Topic validation

### Verdict

Write it, with a narrower angle than the suggestion proposed. "Amazon Ergo setup guide" is already
crowded. The open space is the LiteLLM proxy AWS tells Claude Code users to run, and a cost
comparison that includes cache pricing and Haiku 5.5.

### Corrections to the topic suggestion

- It said no guide covers the inference-profile gotcha. Most do now (Hardi AI, Second Talent,
  logeshwaran.org). Cover it in two sentences.
- It described the license as restricting "refusal-disabling". The precise position: fine-tuning
  safety behaviour is allowed; modifying it "to intentionally circumvent safety alignment to enable
  functionality disabled by Amazon" is not (AWS license FAQ).
- It cited 6-7 tok/s local inference from HN. I did not find that comment again. Do not use it.
- An open duplicate suggestion exists: PR #108.

### Search demand

- Keyword Planner has no Ergo data: its window ends November 2026. Measured supporting terms are in
  `docs/seo/keywords.md`. "claude code bedrock", "claude code litellm" and "claude code openrouter"
  are each 100-1K/month, Low competition. These are what the page can keep ranking for after the
  launch interest fades.
- Google autocomplete (US) already completes: amazon ergo claude code, amazon ergo vs opus 5.5,
  amazon ergo vs claude, amazon ergo vs kimi, how to use amazon ergo for free / locally / for coding
  / in vscode, is amazon ergo free / good / multimodal / open source / on openrouter,
  can amazon ergo run on dgx spark.
- Hacker News launch thread: https://news.ycombinator.com/item?id=50718402 (license, price, speed).
- **First-party Bing demand: none for Ergo.** 25 queries in 120 days. Nearest: "how ot use deeseek
  4.1 flash in claude code studio" (1 impression, position 2), which shows the
  "<other model> in claude code" pattern reaches this site. No relevant page-2 query.

### Competition

| Who | Date | Depth | Hands-on? | Gap |
|---|---|---|---|---|
| [AWS docs](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0-coding-tools.html) | Dec | Canonical config for all tools | n/a | LiteLLM unpinned, no risk note, no cost or fit advice |
| [Second Talent](https://www.secondtalent.com/resources/how-to-use-amazon-ergo-in-claude-code/) | Dec 2 | ~3,800 words incl. nav | **Yes**, OpenRouter on Windows, one small bug | Strongest rival. Says it did not run the Bedrock route. No LiteLLM pinning |
| [Puter](https://developer.puter.com/blog/amazon-ergo-1-0-review/) | Dec 3 | ~2,500 words | **Yes**, 24 runs vs Kimi K3.1 Pro | Single-turn prompts only, no agent sessions |
| [Hardi AI](https://www.hardiai.com/blog/amazon-ergo-open-weight-model-coding-agents-bedrock/) | Dec 2 | ~2,300 words | No, AI-written | Paraphrases AWS |
| [logeshwaran.org](https://www.logeshwaran.org/2026/12/amazon-ergo-bedrock-setup.html) | Dec 1 | ~3,100 words | Unclear | Beginner Bedrock/boto3, not coding agents |
| [DataCamp](https://www.datacamp.com/blog/amazon-ergo) | Dec | Not read (bot check) | Unknown | Strong domain, likely holds "amazon ergo" |

Searching the five readable pages for pinning, supply-chain, compromise or CVE language returned
nothing on LiteLLM. **Competition: high for the head term, medium for "amazon ergo claude code", low
for the LiteLLM-safety and cache-cost angles.**

### AI citation potential: medium-high

Setup facts will be cited to AWS. We can be the cited source for "is it safe to run the LiteLLM
proxy AWS recommends", "is Ergo cheaper than Claude" and "should I use Ergo in Claude Code".

### Verified facts the post can carry

1. **AWS's proxy command is unpinned:** `uv tool run --from 'litellm[proxy]' litellm --config ...
   --host 127.0.0.1 --port 4000`. It resolves whatever PyPI version is current on a fresh run.
   LiteLLM 1.82.7 and 1.82.8 shipped credential-harvesting malware (GHSA-5mg7-485q-xm76 /
   MAL-2026-2144, March 2026), and this process holds `AWS_BEARER_TOKEN_BEDROCK`. OSV on 2026-12-24
   lists 0 advisories for 1.114.2 and 1.115.0, against 30 for 1.83.6. PyPI latest: 1.115.0
   (2026-12-22). **Recheck OSV on publish day.** Say "no known advisories", never "safe".
   Fairness: AWS's command binds to 127.0.0.1, which is the right default.
2. **OpenRouter needs no proxy.** Base URL `https://openrouter.ai/api` (no `/v1`), slug
   `amazon/ergo-1.0`. Trade-off: it can route to any of 12 listed endpoints ($0.85-$1.10 input), so
   Bedrock's zero-data-retention statement covers only requests Bedrock serves. OpenRouter warns
   that Claude Code is only guaranteed with the Anthropic first-party provider.
3. **Anthropic's position:** it "doesn't support routing Claude Code to non-Claude models through
   any gateway." State this near the top.
4. **Codex CLI and OpenCode connect to Bedrock directly**, no proxy.
5. **Context window:** Claude Code does not recognise the ID and assumes a window. AWS sets
   `CLAUDE_CODE_MAX_CONTEXT_TOKENS=1048568`; for an unrecognised ID that does not start with
   `claude-`, that variable works on its own (model-config docs).
6. **Subagents:** since v2.1.251 `CLAUDE_CODE_SUBAGENT_MODEL` no longer overrides a subagent's own
   `model` field; `CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1` (v2.1.257+) does. AWS's launcher omits it.
   Inference, to verify in a real run: an agent pinned to a full Claude model ID will hit a proxy
   that only serves Ergo.
   The launcher also leaves `ANTHROPIC_DEFAULT_FABLE_MODEL` unset, so add it for the `fable` alias.
7. **Settings override:** an `env` block in `~/.claude/settings.json` beats the launcher. AWS's fix:
   `--setting-sources project,local`.
8. **Reasoning effort is fixed.** `low` to `max` are accepted and ignored; `none` returns 400. Keep
   the output limit at 8,192 or more or the answer can come back empty.
9. **Quota:** each request reserves its full output limit against the account quota, so an oversized
   limit causes 429s.
10. **Text only**, so no screenshots. Bedrock token counting is unsupported.
11. **Regions:** `us.` profile is US only and costs 10% more; `global.` can process anywhere. No EU
    or India geo profile, so no residency guarantee outside the US. Mumbai and Hyderabad are source
    Regions for `global.`.
12. **Self-hosting:** 626 GB (MXFP4), 1.17 TB, 2.22 TB. vLLM and SGLang supported.
13. **License:** commercial use allowed. A separate agreement is needed only for a
    Model-as-a-Service business with over US$20M group revenue in any 12 months.

### Benchmarks (Amazon's launch table; unmarked cells are Amazon's own runs)

| Benchmark | Ergo | Kimi K3.1 Pro | Opus 5.5 | GPT-6 Astra |
|---|---|---|---|---|
| DeepSWE | 74.2 | 77.9 | 71.3 | 71.2 |
| Terminal-Bench 4.0 | 46.2 | 63.3 | 65.2 (independent) | 58.3 |
| FrontierSWE v2 | 31.5 | 29.3 | 62.3 (independent) | 65.5 (independent) |
| ProgramBench | 23.5 | 24.1 | 68.8 | 54.8 |
| AI SWE (Amazon internal) | 65.4 | 58.6 | 85.3 | 80.8 |
| Ultra Long Horizon (Amazon internal) | 20.5 | 13.1 | 60.1 | 44.9 |

The useful reading: DeepSWE is the one coding row where Ergo beats Opus 5.5 and GPT-6 Astra. On the
other coding rows it trails both, scoring about half or less on FrontierSWE v2 and ProgramBench.
Amazon's table omits Opus 5.6 and GPT-6.3 Astra; say so.

Amazon reports $1.41 and 14.3 min per AI SWE task for Ergo, $1.58 and 21.7 min for Kimi. Dividing by
pass rate (our arithmetic): about $2.16 per solved task against $2.70. Amazon gives no per-task cost
for Claude or GPT, so do not invent one.

### Cost math (our arithmetic from list prices)

Example session: 100K tokens written to cache, 2M read from cache, 40K output. Claude rates use
5-minute cache writes; Ergo's write TTL is 30 minutes.

| Model | Cache write / read / output per MTok | Example session |
|---|---|---|
| Haiku 5.5 (prompts up to 100K) | $0.125 / $0.01 / $0.50 | $0.05 |
| Haiku 5.5 (prompts over 100K) | $0.625 / $0.05 / $2.50 | $0.26 |
| **Ergo, global profile** | $1.25 / $0.03 / $3.00 | **$0.31** |
| Ergo, US profile | $1.375 / $0.033 / $3.30 | $0.34 |
| Sonnet 5.6 | $2.50 / $0.10 / $10 | $0.85 |
| Opus 5.6 | $5 / $0.20 / $20 | $1.70 |

Caveats that must appear: it assumes equal token counts, which will not hold (Puter saw Ergo use
about twice Kimi's output tokens on its hardest prompt), and it assumes caching survives the
LiteLLM translation. Resolved while writing: LiteLLM strips `cache_control` on this
route, so only Bedrock's best-effort implicit cache applies (about $2.25 with no hits). Haiku 5.5 undercuts Ergo in both tiers; no competitor
page I read says this.

### Speed

Bedrock claims over 400 tok/s. HN users reported 258 tok/s on OpenRouter on launch day and later
35 tok/s (anecdotes; attribute them). Turbo (2,200 tok/s) is limited preview with no price.

### Honesty constraint for the writer

**Avinash has not run Ergo.** Do not write "I tested", timings or quality claims unless the run
below happens. Without it, frame the post as "I read AWS's docs, the license and the LiteLLM
advisories", and credit Second Talent and Puter for hands-on results.

Recommended before writing (needs a Bedrock key; small spend):
1. Start the pinned proxy, run one real task from this repo in Claude Code on Ergo.
2. Check LiteLLM/Bedrock usage for non-zero cache-read tokens. This settles the main cost caveat.
3. Run the same task on Sonnet 5.6 and record time, tokens and cost.
That would make this the only page found with a tested Bedrock + LiteLLM route.

---

## Phase 2 - Keyword strategy

- **Primary:** amazon ergo claude code
- **Secondary:** claude code bedrock, claude code litellm, claude code openrouter, amazon ergo
  pricing, amazon ergo vs claude
- **Long-tail:** how to use amazon ergo for coding; how to use amazon ergo in vscode; amazon ergo vs
  opus 5.5; amazon ergo vs kimi; can amazon ergo run locally; is amazon ergo on openrouter; is amazon
  ergo any good; how to use amazon ergo for free

### FAQ candidates (none from Bing; A = Google autocomplete, G = gap in competitor pages)

1. How do I use Amazon Ergo in Claude Code? (A)
2. Is Amazon Ergo free? (A) Weights yes; Bedrock is $1/$3 per MTok.
3. Can Amazon Ergo run locally? (A) 626 GB minimum official download.
4. Is Amazon Ergo better than Opus 5.5? (A)
5. Is Amazon Ergo cheaper than Claude? (G) Than Sonnet and Opus yes, than Haiku 5.5 no.
6. Is Amazon Ergo open source? (A) Open weights under Amazon's own license.
7. Is Amazon Ergo on OpenRouter? (A)
8. Is it safe to run the LiteLLM proxy for Claude Code? (G)
9. Is Amazon Ergo multimodal? (A) No.
10. Why does amazon.ergo-1.0 return a 400 error? (G)

---

## Phase 3 - Content brief

### Article metadata

- **metadata.title (39 chars, renders 56):** `Amazon Ergo Claude Code Setup and Costs`
- **OG / Twitter / H1 / headline (59 chars):** `Amazon Ergo in Claude Code: Bedrock Setup, Costs and Limits`
- **Slug:** `amazon-ergo-agentic-coding-guide`
- **Meta description (150 chars):** `Use Amazon Ergo in Claude Code via Bedrock or OpenRouter: a pinned LiteLLM setup, real cost math against Claude, benchmark caveats and license limits.`
- **Target word count:** 2,400-2,800
- **Read time:** ~11 min
- **Category:** AI Development
- **Lucide icon:** `CloudCog` (fallback `Cloud`)
- **Schemas:** TechArticle, BreadcrumbList, FAQPage, HowTo (Bedrock route)

### Opening (direct answer, 40-60 words)

Amazon Ergo works in Claude Code two ways: through OpenRouter with no proxy, or through Amazon
Bedrock with a local LiteLLM proxy. It lists at $1 per million input tokens and $3 output, well under
Sonnet 5.6. Pin the LiteLLM version before you start, because AWS's documented command doesn't.

TL;DR bullets: which route to pick; the pinning step; Ergo costs less than Sonnet and Opus but more
than Haiku 5.5; DeepSWE flatters it.

### Outline

**H2: What is Amazon Ergo?**
- Short paragraph: 1.1T MoE, 55B active, 1M context, text only, released December 1, 2026.
- Fixed reasoning effort. Link the model card and launch post.

**H2: Should you use Ergo through Bedrock or OpenRouter?**
- Table: proxy needed, who serves the request, data retention, price, billing, setup effort.
- Anthropic's unsupported-gateway statement goes here. Codex CLI/OpenCode need no proxy on Bedrock.

**H2: How to set up Amazon Ergo in Claude Code on Bedrock**
- Numbered HowTo: IAM policy, API key, `litellm.yaml`, pinned proxy, launcher, verify.
- Code: AWS's yaml and launcher with two changes, `--from 'litellm[proxy]==1.115.0'` and
  `CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1`. Label both as ours. Link AWS as the source.
- Use `global.` or `us.` profile, never the base ID.

**H2: Why you should pin LiteLLM**
- 1.82.7/1.82.8 incident, what the proxy process can read, the OSV check as a copy-paste command.
- Prefer a short-term Bedrock key and the narrow IAM policy. Link the LiteLLM post.

**H2: How to use Amazon Ergo in Claude Code with OpenRouter**
- Env block; `--setting-sources project,local`; restrict providers in OpenRouter settings if you need
  Bedrock's retention terms.

**H2: What does Ergo cost compared with Claude?**
- Cost table, the caveats, and the Haiku 5.5 result stated plainly.

**H2: Is Amazon Ergo good at coding?**
- Benchmark table and reading above. Puter and Second Talent results, credited.
- Fit: scoped fixes and high-volume work. Poor fit: long-horizon tasks, terminal-heavy work, images.

**H2: Can you run Ergo locally, and what does the license allow?**
- Sizes; the US$20M MaaS clause; the safety-modification rule. Two or three paragraphs.

**H2: Fixing common Ergo errors**
- Table: base-ID 400, `none` effort 400, empty answer, 429 from output limit, proxy auth mismatch,
  settings.json override.

**H2: FAQ** - 6-8 from the list, 40-60 words each.

### Unique angle

- Treats AWS's proxy step as a supply-chain decision and gives the pinned command and the check.
- Prices Ergo against the current Claude lineup with cache rates, including the model that beats it.
- Reads the whole benchmark table instead of the DeepSWE row.
- With the hands-on run: a tested Bedrock + LiteLLM route with cache behaviour measured.

### Internal linking

- `/blog/litellm-mcp-exploit-response-guide` (main link, pinning section)
- `/blog/kimi-k3-agentic-coding-guide`, `/blog/glm-5-2-local-coding-guide` (open-weight cluster)
- `/blog/deepseek-v4-1-flash-multimodal-coding-guide` (another model in Claude Code)
- `/blog/claude-code-cost-tracking` (cost section)
- `/blog/claude-code-fable-5-model-routing` (when to switch models)
- Future: "Claude Code with other models: every route compared" as the cluster hub.

### Recheck on publish day

OSV and PyPI for the pinned LiteLLM version; Bedrock and Anthropic prices; whether Turbo has a price.

---

## Ready to Write?
Run: /write-blogpost amazon-ergo-agentic-coding-guide
