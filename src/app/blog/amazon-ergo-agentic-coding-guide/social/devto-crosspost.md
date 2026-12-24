# Dev.to + Hashnode Cross-post - Amazon Ergo in Claude Code: Bedrock Setup, Costs and Limits

**Post date:** Day 14-21 (2027-01-07 to 2027-01-14). Lag the cross-post 2-3 weeks behind the
origin so dev.to does not outrank the canonical page. Recheck prices and the LiteLLM pin first.
**Best time:** 3:00 PM IST
**Post via:**
- Dev.to: `python scripts/post_to_devto.py amazon-ergo-agentic-coding-guide --dry-run`
- Hashnode: `python scripts/post_to_hashnode.py amazon-ergo-agentic-coding-guide --dry-run`
  (Hashnode publishes LIVE even with PUBLISHED: false)

Everything below the `---BODY---` marker is the article body. Header fields above
are parsed by both posting scripts.

TITLE: Amazon Ergo in Claude Code: Bedrock Setup, Costs and Limits
DESCRIPTION: Use Amazon Ergo in Claude Code via Bedrock or OpenRouter: a pinned LiteLLM setup, real cost math against Claude, benchmark caveats and license limits.
TAGS: claudecode, aws, ai, llm
CANONICAL_URL: https://avinashsangle.com/blog/amazon-ergo-agentic-coding-guide
COVER_IMAGE: https://avinashsangle.com/og-amazon-ergo-agentic-coding-guide.png
PUBLISHED: false

---BODY---
> This article was originally published on [avinashsangle.com](https://avinashsangle.com/blog/amazon-ergo-agentic-coding-guide).

## TL;DR

You can use Amazon Ergo in Claude Code two ways: through OpenRouter with no proxy, or through Amazon Bedrock with a local LiteLLM proxy. It lists at $1 per million input tokens and $3 per million output, half of Sonnet 5.6's input price. Pin the LiteLLM version before you start, because AWS's documented command doesn't.

## TL;DR

- Use OpenRouter for a quick trial. Use Bedrock when billing, IAM and AWS's zero-data-retention terms matter.
- Two LiteLLM releases shipped credential-stealing malware in March 2026. Pin `litellm[proxy]==1.115.0` and check it against OSV.
- My example session costs $0.31 on Ergo with full cache hits and $2.25 with none. Opus 5.6 is $1.70, Sonnet 5.6 is $0.85, and Haiku 5.5 is $0.26 or less.
- Ergo beats Opus 5.5 on DeepSWE and trails it on every other coding benchmark Amazon published.

## What is Amazon Ergo?

Amazon Ergo is an open-weight reasoning model for software engineering and agent work, released on December 1, 2026. It's a mixture-of-experts model with 1.1 trillion parameters, 55 billion of them active per token, and a 1M-token context window, according to the [Bedrock model card](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html). Text goes in and text comes out. If your workflow involves pasting screenshots, stop here.

One behaviour catches people out. Ergo always reasons, at a fixed level. The API accepts effort values from `low` to `max` and ignores the difference, while `none` returns a 400 error. You can't turn thinking down to save money on easy tasks.

A note on what I did and didn't do. I haven't run Ergo. I read AWS's setup page, the model card, the license, the LiteLLM source and advisories, and Claude Code's gateway docs, and I resolved the pinned install below to confirm it exists. Hands-on results in this post belong to other people, and I link them.

## Should you use Ergo through Bedrock or OpenRouter?

Start with OpenRouter if you only want to try the model. Choose Bedrock if the code is your employer's, because then you know who processes the request and under which contract. Claude Code speaks Anthropic's Messages API, which OpenRouter accepts directly and Bedrock's Ergo endpoint does not.

|  | Amazon Bedrock | OpenRouter |
|---|---|---|
| Local proxy | LiteLLM on port 4000 | None |
| Who runs the model | AWS | Any of the listed hosts, unless you restrict it |
| Input / output per MTok | $1.00 / $3.00 (global), $1.10 / $3.30 (US) | $0.85-$1.10 / $2.65-$3.30 |
| Data terms | Zero data retention, stated by AWS | Depends on the host that serves you |
| Access control | IAM policy | One API key |

OpenRouter's API returned 12 Ergo endpoints when I checked on December 24, two of them Bedrock. That variety matters more than the price gap. [Second Talent](https://www.secondtalent.com/resources/how-to-use-amazon-ergo-in-claude-code/) tested Ergo through OpenRouter on launch week and finished a small bug fix in 59.2 seconds with Claude Code on Bedrock. Their Codex run landed on a different host, stalled for about eight minutes, and took 542.5 seconds.

Know the support position first. Anthropic's [gateway documentation](https://code.claude.com/docs/en/llm-gateway) says it "doesn't support routing Claude Code to non-Claude models through any gateway." An update can break this. If you'd rather skip the translation layer, AWS documents Codex CLI and OpenCode connecting to Ergo on Bedrock with no proxy at all.

## How to set up Amazon Ergo in Claude Code on Bedrock

You need an AWS account, `uv`, Claude Code 2.1.257 or later, and about fifteen lines of config. The steps follow [AWS's coding tools page](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0-coding-tools.html). I changed the proxy command and the launcher, and I say where.

### 1. Limit what the key can do

This policy allows calls to Ergo and to no other Bedrock model. Attach it to a dedicated IAM identity, not to one that already has wider access.

`ergo-invoke-policy.json`:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "bedrock:InvokeModel",
        "bedrock:InvokeModelWithResponseStream"
      ],
      "Resource": [
        "arn:aws:bedrock:*:*:inference-profile/us.amazon.ergo-1.0",
        "arn:aws:bedrock:*:*:inference-profile/global.amazon.ergo-1.0",
        "arn:aws:bedrock:*::foundation-model/amazon.ergo-1.0",
        "arn:aws:bedrock:::foundation-model/amazon.ergo-1.0"
      ]
    }
  ]
}
```

Then create a Bedrock API key and export it as `AWS_BEARER_TOKEN_BEDROCK`. A long-term key from the console has its own IAM user, so check that this policy, and nothing broader, is attached to that user. Short-term keys come from AWS's `aws-bedrock-token-generator` package and expire, which is what I'd want for a trial. The proxy reads the key once at startup, so restart it whenever the key changes.

### 2. Write the proxy config

`~/ergo-claude-code/litellm.yaml`:

```yaml
model_list:
  - model_name: global.amazon.ergo-1.0
    litellm_params:
      model: openai/global.amazon.ergo-1.0
      api_base: https://bedrock-runtime.us-west-2.amazonaws.com/openai/v1
      api_key: os.environ/AWS_BEARER_TOKEN_BEDROCK
      extra_body:
        reasoning:
          effort: medium   # accepted value; effort is fixed

litellm_settings:
  drop_params: true        # drop parameters the model doesn't accept

general_settings:
  master_key: sk-ergo-local   # local placeholder, must match the launcher
```

The `global.` prefix is required, because the bare model ID can't be called. It also means AWS may process the request in any commercial Region. Swap in `us.amazon.ergo-1.0` from a US Region to keep processing in the United States for 10% more. There's no equivalent profile for Europe or India, so you can't currently pin Ergo to either on Bedrock.

### 3. Start a pinned proxy

```bash
# AWS's version is --from 'litellm[proxy]', with no version
uv tool run --exclude-newer 2026-12-24 --from 'litellm[proxy]==1.115.0' litellm \
  --config ~/ergo-claude-code/litellm.yaml --host 127.0.0.1 --port 4000
```

Leave that running and send one request from a second terminal. If this fails, the problem is the key, the policy or the proxy, and Claude Code isn't involved yet.

```bash
curl -s http://127.0.0.1:4000/v1/messages \
  -H "Authorization: Bearer sk-ergo-local" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "global.amazon.ergo-1.0",
    "max_tokens": 8192,
    "messages": [{"role": "user", "content": "Reply with the word ready."}]
  }'
```

### 4. Launch Claude Code

Save this script, run `chmod +x` on it, and start it inside a project. It only affects that one session, so your normal `claude` command keeps using Claude.

`~/ergo-claude-code/claude-ergo`:

```bash
#!/usr/bin/env bash
export ANTHROPIC_BASE_URL="http://127.0.0.1:4000"
export ANTHROPIC_AUTH_TOKEN="sk-ergo-local"
export ANTHROPIC_MODEL="global.amazon.ergo-1.0"
export ANTHROPIC_DEFAULT_OPUS_MODEL="global.amazon.ergo-1.0"
export ANTHROPIC_DEFAULT_SONNET_MODEL="global.amazon.ergo-1.0"
export ANTHROPIC_DEFAULT_HAIKU_MODEL="global.amazon.ergo-1.0"
export ANTHROPIC_DEFAULT_FABLE_MODEL="global.amazon.ergo-1.0"   # my addition
export CLAUDE_CODE_SUBAGENT_MODEL="global.amazon.ergo-1.0"
export CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1                       # my addition
export CLAUDE_CODE_MAX_CONTEXT_TOKENS="1048568"
unset CLAUDE_CODE_USE_BEDROCK   # the proxy talks to Bedrock, not Claude Code

exec claude --setting-sources project,local "$@"
```

I made three changes. AWS's script doesn't map the `fable` alias, so I added it. The force flag is there because, since version 2.1.251, `CLAUDE_CODE_SUBAGENT_MODEL` no longer overrides a `model` set in a subagent's own file, and a subagent asking for a Claude model would hit a proxy that only knows Ergo. And `--setting-sources project,local`, which AWS mentions as a workaround, is on by default here: an `env` block in `~/.claude/settings.json` would otherwise win over the script. It skips all your user settings, permission rules included, so check what you rely on.

The context variable matters too. Claude Code doesn't recognise the Ergo ID and compacts the conversation at whatever window it assumes. Setting `CLAUDE_CODE_MAX_CONTEXT_TOKENS` gives it the real number.

## Why you should pin the LiteLLM proxy

Pin it because an unpinned install runs whatever was uploaded to PyPI last, inside a process that holds your AWS key and reads every file Claude Code sends. This has already gone wrong once. LiteLLM 1.82.7 and 1.82.8, uploaded in March 2026, contained malware that activated automatically and harvested credentials, according to the [GitHub advisory](https://github.com/advisories/GHSA-5mg7-485q-xm76). Anyone who ran them was told to rotate everything.

AWS's command, `uv tool run --from 'litellm[proxy]'`, has no version in it. The page does get the bind address right: `127.0.0.1` keeps the proxy off your network. Before you pin a release, ask the OSV database about it:

```bash
curl -s https://api.osv.dev/v1/query \
  -d '{"package":{"name":"litellm","ecosystem":"PyPI"},"version":"1.115.0"}'
# {}   <- no known advisories on 2026-12-24
```

Run the same query for 1.83.6 and OSV returns 30 advisories, so an old pin isn't safer than no pin. An empty result means nobody has reported a problem yet. Repeat the check whenever you bump the version.

The version pin covers one package. When I resolved `litellm[proxy]==1.115.0` with `uv`, it pulled in 145 packages in total. That's why my command has `--exclude-newer 2026-12-24`: uv then ignores anything uploaded after that date, for every dependency. My [LiteLLM exploit response guide](https://avinashsangle.com/blog/litellm-mcp-exploit-response-guide) covers the other half of the story, the remote code execution chain that hit exposed LiteLLM gateways, and the order to rotate keys in.

## How to use Amazon Ergo in Claude Code with OpenRouter

Point Claude Code at OpenRouter's Anthropic-compatible URL and set every model slot to `amazon/ergo-1.0`. No proxy, no AWS account. Leave `/v1` off the base URL, because Claude Code adds the path itself.

```bash
export ANTHROPIC_BASE_URL="https://openrouter.ai/api"   # no /v1
export ANTHROPIC_AUTH_TOKEN="$OPENROUTER_API_KEY"
export ANTHROPIC_API_KEY=""
export ANTHROPIC_MODEL="amazon/ergo-1.0"
export ANTHROPIC_DEFAULT_OPUS_MODEL="amazon/ergo-1.0"
export ANTHROPIC_DEFAULT_SONNET_MODEL="amazon/ergo-1.0"
export ANTHROPIC_DEFAULT_HAIKU_MODEL="amazon/ergo-1.0"
export ANTHROPIC_DEFAULT_FABLE_MODEL="amazon/ergo-1.0"
export CLAUDE_CODE_SUBAGENT_MODEL="amazon/ergo-1.0"
export CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1
export CLAUDE_CODE_MAX_CONTEXT_TOKENS="1048568"

claude --setting-sources project,local
```

Claude Code can't send OpenRouter's per-request provider preferences. If you only want Bedrock to serve you, either create an OpenRouter preset with that provider order and use it as the model name, or restrict providers in your privacy settings, which affects the whole account. OpenRouter also warns that Claude Code is only guaranteed to work with Anthropic as the provider.

Speed varies by day as well as by host. Amazon advertises over 400 output tokens per second on Bedrock. A Hacker News commenter [saw 258 on OpenRouter](https://news.ycombinator.com/item?id=50719825) on launch day, and another [reported 35](https://news.ycombinator.com/item?id=50730717) the next afternoon. Those are two people on two days, so measure your own.

## What does Amazon Ergo cost compared with Claude?

With a warm cache, Ergo costs roughly a third of Sonnet 5.6 and a fifth of Opus 5.6 for the same tokens. Without one, it costs more than either. Agent sessions resend the whole conversation on every turn, so cached input decides the bill far more than the headline $1 and $3.

Here's a mid-sized session: 100K tokens written to cache, 2M read back from cache, 40K of output. Prices are the December 24 list rates from the Bedrock model card and [Anthropic's pricing page](https://platform.claude.com/docs/en/about-claude/pricing), with Claude's 5-minute cache writes. The totals are my arithmetic.

| Model | Cache write | Cache read | Output | Session |
|---|---|---|---|---|
| Haiku 5.5, prompts up to 100K | $0.125 | $0.01 | $0.50 | $0.05 |
| Haiku 5.5, prompts over 100K | $0.625 | $0.05 | $2.50 | $0.26 |
| Ergo (global), every read cached | $1.25 | $0.03 | $3.00 | $0.31 |
| Sonnet 5.6 | $2.50 | $0.10 | $10.00 | $0.85 |
| Opus 5.6 | $5.00 | $0.20 | $20.00 | $1.70 |
| Ergo (global), no reads cached | $1.25 | $1.00 (full input) | $3.00 | $2.25 |

The last row is a real possibility on the Bedrock route. Claude Code marks what to cache with Anthropic `cache_control` tags. AWS's config uses LiteLLM's `openai/` provider, and [LiteLLM's source](https://github.com/BerriAI/litellm/blob/main/litellm/llms/openai/responses/transformation.py) says it strips those tags on the Responses API except for hosts it knows can read them, since unknown fields would trigger a 400. That leaves Bedrock's implicit caching, which Ergo supports and [AWS describes](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html) as "best effort." Repeating an identical prompt doesn't guarantee a hit.

So work out your break-even. In this example Ergo needs about 72% of those repeat reads to hit the cache before it beats Sonnet 5.6, and about 28% to beat Opus 5.6. After your first session, compare cached and uncached input tokens in the usage data before you move real work over. I hit a related problem when I ran [Gemini 4 Argon through LiteLLM](https://avinashsangle.com/blog/gemini-4-argon-agentic-coding-guide): there the cache tags were translated instead of dropped, and every request failed until I disabled them.

Two more things the table can't show. Models don't use equal token counts: [Puter's test](https://developer.puter.com/blog/amazon-ergo-1-0-review/) found Ergo used about twice the output tokens of Kimi K3.1 Pro on its hardest prompt, and still cost 47% less overall. And Haiku 5.5 is cheaper than Ergo in both of its price tiers. If you want a low-cost model for simple subagent work, it's the obvious one to try first, with no proxy. My [cost tracking guide](https://avinashsangle.com/blog/claude-code-cost-tracking) shows how to see what your sessions spend today.

## Is Amazon Ergo good at coding?

It's strong for an open-weight model and well behind current Claude and GPT models on long or terminal-heavy work. Most coverage quotes DeepSWE, where Ergo scores 74.2 and edges out Opus 5.5. That's the only coding row in [Amazon's launch table](https://www.aboutamazon.com/amazon-ergo) where it does.

| Benchmark | Ergo | Kimi K3.1 Pro | Opus 5.5 | GPT-6 Astra |
|---|---|---|---|---|
| DeepSWE | 74.2 | 77.9 | 71.3 | 71.2 |
| Terminal-Bench 4.0 | 46.2 | 63.3 | 65.2\* | 58.3 |
| FrontierSWE v2 | 31.5 | 29.3 | 62.3\* | 65.5\* |
| ProgramBench | 23.5 | 24.1 | 68.8 | 54.8 |
| AI SWE (Amazon internal) | 65.4 | 58.6 | 85.3 | 80.8 |
| Ultra Long Horizon (Amazon internal) | 20.5 | 13.1 | 60.1 | 44.9 |

Source: Amazon, December 1, 2026. Scores marked \* come from independently run leaderboards; the rest are Amazon's own runs. The table doesn't include Opus 5.6.

Against Kimi K3.1 Pro the picture is mixed. Kimi wins three of the four public coding tests above. Ergo wins Amazon's internal ones, and Amazon reports 14.3 minutes and $1.41 per AI SWE task, compared with 21.7 minutes and $1.58 for Kimi. Divide by the pass rates and that's about $2.16 per solved task against $2.70. Amazon doesn't publish the same figure for Claude. If you're choosing between the two open models, my [Kimi K3 guide](https://avinashsangle.com/blog/kimi-k3-agentic-coding-guide) covers that family's setup.

Independent testing is thin so far. Puter ran 24 single-turn JavaScript prompts and both models passed every check, with Ergo three to eight times faster. The authors say plainly that it doesn't cover long agent sessions.

My read: try Ergo on scoped fixes with a test to prove them, on bulk edits, and on anything where waiting is the main cost. Keep multi-hour tasks and shell-heavy debugging on a stronger model. The routing approach in my [Claude Code model routing post](https://avinashsangle.com/blog/claude-code-fable-5-model-routing) still applies.

## Can you run Ergo locally, and what does the license allow?

You can run it on your own servers, but not on your own desk. The [Hugging Face repository](https://huggingface.co/Amazon-FMR/Ergo) lists three sizes: 626 GB for MXFP4, 1.17 TB for MXFP8 and 2.22 TB for BF16. Only 55 billion parameters work on each token, yet any expert can be called at any moment, so the whole model stays loaded. If you want something that fits on hardware you own, my [Gemma 4 guide](https://avinashsangle.com/blog/gemma-4-models-guide) is a better place to start.

The license is permissive with two catches, both spelled out in [AWS's license FAQ](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0-license.html). Commercial use, fine-tuning, quantizing and redistribution are all allowed. If you sell access to the model itself through an API or hosted endpoint, and your group's revenue passes $20 million in any 12 months, you need a separate agreement with Amazon. Using Ergo inside your own product doesn't count.

The second catch is safety behaviour. You may tune it, for example for content moderation, but not to "intentionally circumvent safety alignment to enable functionality disabled by Amazon." Uncensored re-uploads exist on Hugging Face. I wouldn't build a business on one. On Bedrock none of this applies; the normal AWS terms do.

## Fixing common Amazon Ergo errors

Most failures come from the model ID, the output limit or a settings file that overrides your script. The causes below are from AWS's troubleshooting table and setup notes.

| Symptom | Cause | Fix |
|---|---|---|
| 400, in-region isn't supported | You called amazon.ergo-1.0 directly | Use the global. or us. profile ID |
| 400 on a reasoning request | Effort set to none | Use low to max; they all behave the same |
| Empty answer | Reasoning used up the output limit | Allow at least 8,192 output tokens |
| 429 ThrottlingException | Each request reserves its full output limit against your quota | Lower the output limit or request more quota |
| 403 AccessDeniedException | The IAM policy misses the inference profile | Add the profile and model ARNs above |
| Proxy authentication error | Launcher token and master_key differ | Make ANTHROPIC_AUTH_TOKEN match litellm.yaml |
| Claude Code still uses Claude | An env block in ~/.claude/settings.json | Launch with --setting-sources project,local |

The empty answer and the 429 pull against each other. Set the output limit too low and reasoning eats it; too high and a few parallel subagents exhaust your quota. AWS's own OpenCode config uses 32,000, which is also Claude Code's default for a model it doesn't recognise. If you get throttled, lower `CLAUDE_CODE_MAX_OUTPUT_TOKENS` in steps and stay above 8,192.

## Frequently Asked Questions

### How do I use Amazon Ergo in Claude Code?

Pick one of two routes. With OpenRouter, set ANTHROPIC_BASE_URL to https://openrouter.ai/api and the model to amazon/ergo-1.0. With Amazon Bedrock, run a local LiteLLM proxy that translates Claude Code's requests, then point Claude Code at port 4000 and use global.amazon.ergo-1.0. Anthropic doesn't support either setup officially.

### Is Amazon Ergo free?

The weights are free to download from Hugging Face, including for commercial use. Running them needs a server with more than 626 GB of memory, so most people pay per token. On Amazon Bedrock's global profile that's $1 per million input tokens, $3 per million output tokens and $0.03 per million cached input tokens.

### Is Amazon Ergo cheaper than Claude?

Its list prices are lower than Sonnet 5.6 and Opus 5.6, and higher than Haiku 5.5. The real bill depends on prompt caching. In my worked example, Ergo costs about $0.31 with full cache hits and about $2.25 with none, while Opus 5.6 costs $1.70 with its cache working normally.

### Is Amazon Ergo better than Opus 5.5?

On DeepSWE, yes: Amazon reports 74.2 against 71.3. On the other public coding benchmarks in Amazon's launch table it's behind. Opus 5.5 leads Terminal-Bench 4.0 by 65.2 to 46.2 and FrontierSWE v2 by 62.3 to 31.5. It also leads Amazon's own internal software engineering test, 85.3 to 65.4.

### Can Amazon Ergo run locally?

Not on a normal workstation. The smallest official version, MXFP4, is a 626 GB download, and all 1.1 trillion parameters have to be in memory even though only 55 billion are active per token. Amazon lists SGLang and vLLM as supported servers. For a laptop or a single GPU, choose a smaller open-weight model.

### Is it safe to run the LiteLLM proxy for Claude Code?

It can be, if you pin the version. LiteLLM 1.82.7 and 1.82.8 shipped credential-stealing malware in March 2026, and AWS's documented command installs whatever version is newest. Pin a release, check it against the OSV database, bind the proxy to 127.0.0.1 and give its Bedrock key only the permissions Ergo needs.

### Is Amazon Ergo open source?

It's open weight, under Amazon's own license. You can use, fine-tune and redistribute it commercially. Companies selling hosted access to the model need a separate agreement once group revenue passes $20 million in any 12 months. You also can't modify it to get around safety behaviour in order to enable functionality Amazon disabled.

### Why does amazon.ergo-1.0 return a 400 error on Bedrock?

That's the base model ID, and Bedrock doesn't allow calling it directly. Ergo only runs through cross-Region inference profiles. Use global.amazon.ergo-1.0 from any supported Region, or us.amazon.ergo-1.0 to keep processing inside the United States at a 10% higher price. Your IAM policy has to allow the profile as well.
