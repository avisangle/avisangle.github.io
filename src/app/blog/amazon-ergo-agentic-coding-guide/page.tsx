import { Metadata } from "next"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { CodeBlock } from "@/components/ui/code-block"
import { Breadcrumb } from "@/components/breadcrumb"
import { CategoryIcon } from "@/components/icons/category-icon"
import Link from "next/link"
import { RelatedPosts } from "@/components/related-posts"
import { PostNavigation } from "@/components/post-navigation"

const SLUG = "amazon-ergo-agentic-coding-guide"
const POST_URL = `https://avinashsangle.com/blog/${SLUG}`
const OG_IMAGE = `https://avinashsangle.com/og-${SLUG}.png`
const HEADLINE = "Amazon Ergo in Claude Code: Bedrock Setup, Costs and Limits"
const DESCRIPTION =
  "Use Amazon Ergo in Claude Code via Bedrock or OpenRouter: a pinned LiteLLM setup, real cost math against Claude, benchmark caveats and license limits."
const PUBLISHED = "2026-12-24"

const AWS_TOOLS =
  "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0-coding-tools.html"
const AWS_CARD = "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html"
const AWS_LICENSE =
  "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0-license.html"
const AWS_CACHING = "https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html"
const LAUNCH = "https://www.aboutamazon.com/amazon-ergo"
const HF = "https://huggingface.co/Amazon-FMR/Ergo"
const CC_GATEWAY = "https://code.claude.com/docs/en/llm-gateway"
const CLAUDE_PRICING = "https://platform.claude.com/docs/en/about-claude/pricing"
const ADVISORY = "https://github.com/advisories/GHSA-5mg7-485q-xm76"
const LITELLM_TRANSFORM =
  "https://github.com/BerriAI/litellm/blob/main/litellm/llms/openai/responses/transformation.py"
const SECOND_TALENT = "https://www.secondtalent.com/resources/how-to-use-amazon-ergo-in-claude-code/"
const PUTER = "https://developer.puter.com/blog/amazon-ergo-1-0-review/"

export const metadata: Metadata = {
  // 39 chars: the layout template adds 17, so the rendered title is 56
  title: "Amazon Ergo Claude Code Setup and Costs",
  description: DESCRIPTION,
  keywords: [
    "amazon ergo claude code",
    "amazon ergo",
    "claude code bedrock",
    "claude code litellm",
    "claude code openrouter",
    "amazon ergo pricing",
    "amazon ergo vs claude",
    "amazon ergo vs opus 5.5",
    "amazon ergo vs kimi",
    "how to use amazon ergo for coding",
    "can amazon ergo run locally",
    "amazon ergo license",
  ],
  authors: [{ name: "Avinash Sangle", url: "https://avinashsangle.com" }],
  creator: "Avinash Sangle",
  publisher: "Avinash Sangle",
  openGraph: {
    title: HEADLINE,
    description: DESCRIPTION,
    url: POST_URL,
    siteName: "Avinash Sangle",
    type: "article",
    publishedTime: "2026-12-24T00:00:00.000Z",
    modifiedTime: "2026-12-24T00:00:00.000Z",
    authors: ["Avinash Sangle"],
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: HEADLINE }],
  },
  twitter: {
    card: "summary_large_image",
    title: HEADLINE,
    description: DESCRIPTION,
    creator: "@avi_sangle",
    images: [OG_IMAGE],
  },
  alternates: { canonical: POST_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

const faqs = [
  {
    q: "How do I use Amazon Ergo in Claude Code?",
    a: "Pick one of two routes. With OpenRouter, set ANTHROPIC_BASE_URL to https://openrouter.ai/api and the model to amazon/ergo-1.0. With Amazon Bedrock, run a local LiteLLM proxy that translates Claude Code's requests, then point Claude Code at port 4000 and use global.amazon.ergo-1.0. Anthropic doesn't support either setup officially.",
  },
  {
    q: "Is Amazon Ergo free?",
    a: "The weights are free to download from Hugging Face, including for commercial use. Running them needs a server with more than 626 GB of memory, so most people pay per token. On Amazon Bedrock's global profile that's $1 per million input tokens, $3 per million output tokens and $0.03 per million cached input tokens.",
  },
  {
    q: "Is Amazon Ergo cheaper than Claude?",
    a: "Its list prices are lower than Sonnet 5.6 and Opus 5.6, and higher than Haiku 5.5. The real bill depends on prompt caching. In my worked example, Ergo costs about $0.31 with full cache hits and about $2.25 with none, while Opus 5.6 costs $1.70 with its cache working normally.",
  },
  {
    q: "Is Amazon Ergo better than Opus 5.5?",
    a: "On DeepSWE, yes: Amazon reports 74.2 against 71.3. On the other public coding benchmarks in Amazon's launch table it's behind. Opus 5.5 leads Terminal-Bench 4.0 by 65.2 to 46.2 and FrontierSWE v2 by 62.3 to 31.5. It also leads Amazon's own internal software engineering test, 85.3 to 65.4.",
  },
  {
    q: "Can Amazon Ergo run locally?",
    a: "Not on a normal workstation. The smallest official version, MXFP4, is a 626 GB download, and all 1.1 trillion parameters have to be in memory even though only 55 billion are active per token. Amazon lists SGLang and vLLM as supported servers. For a laptop or a single GPU, choose a smaller open-weight model.",
  },
  {
    q: "Is it safe to run the LiteLLM proxy for Claude Code?",
    a: "It can be, if you pin the version. LiteLLM 1.82.7 and 1.82.8 shipped credential-stealing malware in March 2026, and AWS's documented command installs whatever version is newest. Pin a release, check it against the OSV database, bind the proxy to 127.0.0.1 and give its Bedrock key only the permissions Ergo needs.",
  },
  {
    q: "Is Amazon Ergo open source?",
    a: "It's open weight, under Amazon's own license. You can use, fine-tune and redistribute it commercially. Companies selling hosted access to the model need a separate agreement once group revenue passes $20 million in any 12 months. You also can't modify it to get around safety behaviour in order to enable functionality Amazon disabled.",
  },
  {
    q: "Why does amazon.ergo-1.0 return a 400 error on Bedrock?",
    a: "That's the base model ID, and Bedrock doesn't allow calling it directly. Ergo only runs through cross-Region inference profiles. Use global.amazon.ergo-1.0 from any supported Region, or us.amazon.ergo-1.0 to keep processing inside the United States at a 10% higher price. Your IAM policy has to allow the profile as well.",
  },
]

const techArticleSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: HEADLINE,
  description: DESCRIPTION,
  image: OG_IMAGE,
  author: {
    "@type": "Person",
    name: "Avinash Sangle",
    url: "https://avinashsangle.com",
    jobTitle: "Claude Code & AI Automation Expert",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    sameAs: [
      "https://www.linkedin.com/in/avinashsangle",
      "https://x.com/avi_sangle",
      "https://github.com/avisangle",
    ],
    knowsAbout: ["Claude Code", "AI Automation", "Model Context Protocol", "DevOps", "Generative AI"],
  },
  publisher: { "@type": "Person", name: "Avinash Sangle", url: "https://avinashsangle.com" },
  datePublished: PUBLISHED,
  dateModified: PUBLISHED,
  mainEntityOfPage: { "@type": "WebPage", "@id": POST_URL },
  keywords:
    "Amazon Ergo, Claude Code, Amazon Bedrock, LiteLLM, OpenRouter, open-weight models, prompt caching",
  articleSection: "AI Development",
  wordCount: 2600,
})

const breadcrumbSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://avinashsangle.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://avinashsangle.com/blog" },
    { "@type": "ListItem", position: 3, name: "Amazon Ergo in Claude Code", item: POST_URL },
  ],
})

const faqSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
})

const howToSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to set up Amazon Ergo in Claude Code on Bedrock",
  description:
    "Create a limited Bedrock key, run a pinned LiteLLM proxy on localhost, and launch Claude Code against Amazon Ergo.",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Allow the inference profiles in IAM",
      text: "Attach a policy that allows bedrock:InvokeModel and bedrock:InvokeModelWithResponseStream on the Ergo inference profiles and foundation model only.",
      url: `${POST_URL}#bedrock-setup`,
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Create a Bedrock API key",
      text: "Generate a Bedrock API key and export it as AWS_BEARER_TOKEN_BEDROCK in the shell that will run the proxy.",
      url: `${POST_URL}#bedrock-setup`,
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Write the LiteLLM config",
      text: "Save litellm.yaml with one model entry that sends global.amazon.ergo-1.0 to the bedrock-runtime OpenAI-compatible endpoint.",
      url: `${POST_URL}#bedrock-setup`,
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Start a pinned proxy",
      text: "Run litellm[proxy]==1.115.0 through uv with --exclude-newer, bound to 127.0.0.1 on port 4000.",
      url: `${POST_URL}#bedrock-setup`,
    },
    {
      "@type": "HowToStep",
      position: 5,
      name: "Test the proxy, then launch Claude Code",
      text: "Send one request to /v1/messages with curl, then start Claude Code with a launcher script that maps every model alias to Ergo.",
      url: `${POST_URL}#bedrock-setup`,
    },
  ],
})

const toc = [
  ["what-is-it", "What is Amazon Ergo?"],
  ["which-route", "Should you use Ergo through Bedrock or OpenRouter?"],
  ["bedrock-setup", "How to set up Amazon Ergo in Claude Code on Bedrock"],
  ["pin-litellm", "Why you should pin the LiteLLM proxy"],
  ["openrouter-setup", "How to use Amazon Ergo in Claude Code with OpenRouter"],
  ["cost", "What does Amazon Ergo cost compared with Claude?"],
  ["coding-quality", "Is Amazon Ergo good at coding?"],
  ["local-license", "Can you run Ergo locally, and what does the license allow?"],
  ["errors", "Fixing common Amazon Ergo errors"],
  ["faq", "FAQ"],
]

type Row = string[]

function DataTable({ head, rows }: { head: string[]; rows: Row[] }) {
  return (
    <div className="overflow-x-auto mb-6">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-border">
            {head.map((h) => (
              <th key={h} className="py-3 pr-4">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-muted-foreground">
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-border">
              {r.map((cell, i) => (
                <td
                  key={i}
                  className={i === 0 ? "py-3 pr-4 font-semibold text-foreground" : "py-3 pr-4"}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const iamCode = `{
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
}`

const litellmCode = `model_list:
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
  master_key: sk-ergo-local   # local placeholder, must match the launcher`

const proxyCode = `# AWS's version is --from 'litellm[proxy]', with no version
uv tool run --exclude-newer 2026-12-24 --from 'litellm[proxy]==1.115.0' litellm \\
  --config ~/ergo-claude-code/litellm.yaml --host 127.0.0.1 --port 4000`

const testCode = `curl -s http://127.0.0.1:4000/v1/messages \\
  -H "Authorization: Bearer sk-ergo-local" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "global.amazon.ergo-1.0",
    "max_tokens": 8192,
    "messages": [{"role": "user", "content": "Reply with the word ready."}]
  }'`

const launcherCode = `#!/usr/bin/env bash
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

exec claude --setting-sources project,local "$@"`

const osvCode = `curl -s https://api.osv.dev/v1/query \\
  -d '{"package":{"name":"litellm","ecosystem":"PyPI"},"version":"1.115.0"}'
# {}   <- no known advisories on 2026-12-24`

const openrouterCode = `export ANTHROPIC_BASE_URL="https://openrouter.ai/api"   # no /v1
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

claude --setting-sources project,local`

export default function AmazonErgoAgenticCodingGuidePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: techArticleSchema }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbSchema }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: howToSchema }} />

      <div className="container-project py-12">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: "Amazon Ergo in Claude Code" },
          ]}
        />

        {/* Article Header */}
        <header className="mb-12">
          <Badge className="mb-4">AI Development</Badge>
          <h1 className="text-4xl font-bold mb-4 leading-tight">{HEADLINE}</h1>
          <p className="text-xl text-muted-foreground mb-6 leading-relaxed">
            Amazon&apos;s first open-weight coding model looks cheap next to Claude. Whether it
            stays cheap depends on a cache you don&apos;t control, and the documented setup installs
            an unpinned proxy next to your AWS key.
          </p>
          <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm">
            <span className="flex items-center gap-1">
              <CategoryIcon icon="Calendar" size="sm" /> December 24, 2026
            </span>
            <span>-</span>
            <span className="flex items-center gap-1">
              <CategoryIcon icon="Clock" size="sm" /> 11 min read
            </span>
            <span>-</span>
            <span>Last updated: {PUBLISHED}</span>
          </div>
          <div className="flex gap-2 mt-4 flex-wrap">
            {["Amazon Ergo", "Claude Code", "Amazon Bedrock", "LiteLLM", "OpenRouter"].map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </header>

        {/* Direct answer + TL;DR */}
        <section className="mb-12">
          <p className="text-lg leading-relaxed mb-6">
            You can use Amazon Ergo in Claude Code two ways: through OpenRouter with no proxy, or
            through Amazon Bedrock with a local LiteLLM proxy. It lists at $1 per million input
            tokens and $3 per million output, half of Sonnet 5.6&apos;s input price. Pin the LiteLLM
            version before you start, because AWS&apos;s documented command doesn&apos;t.
          </p>

          <Card className="card-accent-left">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CategoryIcon icon="ListChecks" size="sm" />
                TL;DR
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="skill-list text-lg leading-relaxed">
                <li>
                  Use OpenRouter for a quick trial. Use Bedrock when billing, IAM and AWS&apos;s
                  zero-data-retention terms matter.
                </li>
                <li>
                  Two LiteLLM releases shipped credential-stealing malware in March 2026. Pin{" "}
                  <code>litellm[proxy]==1.115.0</code> and check it against OSV.
                </li>
                <li>
                  My example session costs $0.31 on Ergo with full cache hits and $2.25 with none.
                  Opus 5.6 is $1.70, Sonnet 5.6 is $0.85, and Haiku 5.5 is $0.26 or less.
                </li>
                <li>
                  Ergo beats Opus 5.5 on DeepSWE and trails it on every other coding benchmark Amazon
                  published.
                </li>
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Table of Contents */}
        <nav aria-label="Table of contents" className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CategoryIcon icon="List" size="sm" />
                Contents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="list-decimal ml-6 space-y-2">
                {toc.map(([id, label]) => (
                  <li key={id}>
                    <Link href={`#${id}`} className="text-accent hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </nav>

        {/* Section 1 */}
        <section id="what-is-it" className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <CategoryIcon icon="Boxes" size="md" />
            What is Amazon Ergo?
          </h2>

          <p className="text-lg leading-relaxed mb-6">
            Amazon Ergo is an open-weight reasoning model for software engineering and agent work,
            released on December 1, 2026. It&apos;s a mixture-of-experts model with 1.1 trillion
            parameters, 55 billion of them active per token, and a 1M-token context window, according
            to the{" "}
            <a href={AWS_CARD} className="project-link">
              Bedrock model card
            </a>
            . Text goes in and text comes out. If your workflow involves pasting screenshots, stop
            here.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            One behaviour catches people out. Ergo always reasons, at a fixed level. The API accepts
            effort values from <code>low</code> to <code>max</code> and ignores the difference, while{" "}
            <code>none</code> returns a 400 error. You can&apos;t turn thinking down to save money on
            easy tasks.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            A note on what I did and didn&apos;t do. I haven&apos;t run Ergo. I read AWS&apos;s setup
            page, the model card, the license, the LiteLLM source and advisories, and Claude
            Code&apos;s gateway docs, and I resolved the pinned install below to confirm it exists.
            Hands-on results in this post belong to other people, and I link them.
          </p>
        </section>

        {/* Section 2 */}
        <section id="which-route" className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <CategoryIcon icon="GitFork" size="md" />
            Should you use Ergo through Bedrock or OpenRouter?
          </h2>

          <p className="text-lg leading-relaxed mb-6">
            Start with OpenRouter if you only want to try the model. Choose Bedrock if the code is
            your employer&apos;s, because then you know who processes the request and under which
            contract. Claude Code speaks Anthropic&apos;s Messages API, which OpenRouter accepts
            directly and Bedrock&apos;s Ergo endpoint does not.
          </p>

          <DataTable
            head={["", "Amazon Bedrock", "OpenRouter"]}
            rows={[
              ["Local proxy", "LiteLLM on port 4000", "None"],
              ["Who runs the model", "AWS", "Any of the listed hosts, unless you restrict it"],
              ["Input / output per MTok", "$1.00 / $3.00 (global), $1.10 / $3.30 (US)", "$0.85-$1.10 / $2.65-$3.30"],
              ["Data terms", "Zero data retention, stated by AWS", "Depends on the host that serves you"],
              ["Access control", "IAM policy", "One API key"],
            ]}
          />

          <p className="text-lg leading-relaxed mb-6">
            OpenRouter&apos;s API returned 12 Ergo endpoints when I checked on December 24, two of
            them Bedrock. That variety matters more than the price gap.{" "}
            <a href={SECOND_TALENT} className="project-link">
              Second Talent
            </a>{" "}
            tested Ergo through OpenRouter on launch week and finished a small bug fix in 59.2
            seconds with Claude Code on Bedrock. Their Codex run landed on a different host, stalled
            for about eight minutes, and took 542.5 seconds.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            Know the support position first. Anthropic&apos;s{" "}
            <a href={CC_GATEWAY} className="project-link">
              gateway documentation
            </a>{" "}
            says it &quot;doesn&apos;t support routing Claude Code to non-Claude models through any
            gateway.&quot; An update can break this. If you&apos;d rather skip the translation layer,
            AWS documents Codex CLI and OpenCode connecting to Ergo on Bedrock with no proxy at all.
          </p>
        </section>

        {/* Section 3 */}
        <section id="bedrock-setup" className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <CategoryIcon icon="Cloud" size="md" />
            How to set up Amazon Ergo in Claude Code on Bedrock
          </h2>

          <p className="text-lg leading-relaxed mb-6">
            You need an AWS account, <code>uv</code>, Claude Code 2.1.257 or later, and about fifteen
            lines of config. The steps follow{" "}
            <a href={AWS_TOOLS} className="project-link">
              AWS&apos;s coding tools page
            </a>
            . I changed the proxy command and the launcher, and I say where.
          </p>

          <h3 className="text-2xl font-semibold mb-4">1. Limit what the key can do</h3>

          <p className="text-lg leading-relaxed mb-6">
            This policy allows calls to Ergo and to no other Bedrock model. Attach it to a dedicated
            IAM identity, not to one that already has wider access.
          </p>

          <CodeBlock language="json" filename="ergo-invoke-policy.json" code={iamCode} />

          <p className="text-lg leading-relaxed mt-6 mb-6">
            Then create a Bedrock API key and export it as <code>AWS_BEARER_TOKEN_BEDROCK</code>. A
            long-term key from the console has its own IAM user, so check that this policy, and
            nothing broader, is attached to that user. Short-term keys come from AWS&apos;s{" "}
            <code>aws-bedrock-token-generator</code> package and expire, which is what I&apos;d want
            for a trial. The proxy reads the key once at startup, so restart it
            whenever the key changes.
          </p>

          <h3 className="text-2xl font-semibold mb-4">2. Write the proxy config</h3>

          <CodeBlock language="yaml" filename="~/ergo-claude-code/litellm.yaml" code={litellmCode} />

          <p className="text-lg leading-relaxed mt-6 mb-6">
            The <code>global.</code> prefix is required, because the bare model ID can&apos;t be
            called. It also means AWS may process the request in any commercial Region. Swap in{" "}
            <code>us.amazon.ergo-1.0</code> from a US Region to keep processing in the United States
            for 10% more. There&apos;s no equivalent profile for Europe or India, so you
            can&apos;t currently pin Ergo to either on Bedrock.
          </p>

          <h3 className="text-2xl font-semibold mb-4">3. Start a pinned proxy</h3>

          <CodeBlock language="bash" filename="terminal" code={proxyCode} />

          <p className="text-lg leading-relaxed mt-6 mb-6">
            Leave that running and send one request from a second terminal. If this fails, the
            problem is the key, the policy or the proxy, and Claude Code isn&apos;t involved yet.
          </p>

          <CodeBlock language="bash" filename="terminal" code={testCode} />

          <h3 className="text-2xl font-semibold mt-8 mb-4">4. Launch Claude Code</h3>

          <p className="text-lg leading-relaxed mb-6">
            Save this script, run <code>chmod +x</code> on it, and start it inside a project. It only
            affects that one session, so your normal <code>claude</code> command keeps using Claude.
          </p>

          <CodeBlock language="bash" filename="~/ergo-claude-code/claude-ergo" code={launcherCode} />

          <p className="text-lg leading-relaxed mt-6 mb-6">
            I made three changes. AWS&apos;s script doesn&apos;t map the <code>fable</code> alias, so
            I added it. The force flag is there because, since version 2.1.251,{" "}
            <code>CLAUDE_CODE_SUBAGENT_MODEL</code> no longer overrides a <code>model</code> set in a
            subagent&apos;s own file, and a subagent asking for a Claude model would hit a proxy that
            only knows Ergo. And <code>--setting-sources project,local</code>, which AWS mentions as
            a workaround, is on by default here: an <code>env</code> block in{" "}
            <code>~/.claude/settings.json</code> would otherwise win over the script. It skips all
            your user settings, permission rules included, so check what you rely on.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            The context variable matters too. Claude Code doesn&apos;t recognise the Ergo ID and
            compacts the conversation at whatever window it assumes. Setting{" "}
            <code>CLAUDE_CODE_MAX_CONTEXT_TOKENS</code> gives it the real number.
          </p>
        </section>

        {/* Section 4 */}
        <section id="pin-litellm" className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <CategoryIcon icon="ShieldAlert" size="md" />
            Why you should pin the LiteLLM proxy
          </h2>

          <p className="text-lg leading-relaxed mb-6">
            Pin it because an unpinned install runs whatever was uploaded to PyPI last, inside a
            process that holds your AWS key and reads every file Claude Code sends. This has already
            gone wrong once. LiteLLM 1.82.7 and 1.82.8, uploaded in March 2026, contained malware that
            activated automatically and harvested credentials, according to the{" "}
            <a href={ADVISORY} className="project-link">
              GitHub advisory
            </a>
            . Anyone who ran them was told to rotate everything.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            AWS&apos;s command, <code>uv tool run --from &apos;litellm[proxy]&apos;</code>, has no
            version in it. The page does get the bind address right: <code>127.0.0.1</code> keeps the
            proxy off your network. Before you pin a release, ask the OSV database about it:
          </p>

          <CodeBlock language="bash" filename="terminal" code={osvCode} />

          <p className="text-lg leading-relaxed mt-6 mb-6">
            Run the same query for 1.83.6 and OSV returns 30 advisories, so an old pin isn&apos;t
            safer than no pin. An empty result means nobody has reported a problem yet. Repeat the
            check whenever you bump the version.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            The version pin covers one package. When I resolved{" "}
            <code>litellm[proxy]==1.115.0</code> with <code>uv</code>, it pulled in 145 packages in
            total. That&apos;s why my command has <code>--exclude-newer 2026-12-24</code>: uv then
            ignores anything uploaded after that date, for every dependency. My{" "}
            <Link href="/blog/litellm-mcp-exploit-response-guide" className="project-link">
              LiteLLM exploit response guide
            </Link>{" "}
            covers the other half of the story, the remote code execution chain that hit exposed
            LiteLLM gateways, and the order to rotate keys in.
          </p>
        </section>

        {/* Section 5 */}
        <section id="openrouter-setup" className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <CategoryIcon icon="Route" size="md" />
            How to use Amazon Ergo in Claude Code with OpenRouter
          </h2>

          <p className="text-lg leading-relaxed mb-6">
            Point Claude Code at OpenRouter&apos;s Anthropic-compatible URL and set every model slot
            to <code>amazon/ergo-1.0</code>. No proxy, no AWS account. Leave <code>/v1</code> off the
            base URL, because Claude Code adds the path itself.
          </p>

          <CodeBlock language="bash" filename="terminal" code={openrouterCode} />

          <p className="text-lg leading-relaxed mt-6 mb-6">
            Claude Code can&apos;t send OpenRouter&apos;s per-request provider preferences. If you
            only want Bedrock to serve you, either create an OpenRouter preset with that provider
            order and use it as the model name, or restrict providers in your privacy settings, which
            affects the whole account. OpenRouter also warns that Claude
            Code is only guaranteed to work with Anthropic as the provider.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            Speed varies by day as well as by host. Amazon advertises over 400 output tokens per
            second on Bedrock. A Hacker News commenter{" "}
            <a href="https://news.ycombinator.com/item?id=50719825" className="project-link">
              saw 258 on OpenRouter
            </a>{" "}
            on launch day, and another{" "}
            <a href="https://news.ycombinator.com/item?id=50730717" className="project-link">
              reported 35
            </a>{" "}
            the next afternoon. Those are two people on two days, so measure your own.
          </p>
        </section>

        {/* Section 6 */}
        <section id="cost" className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <CategoryIcon icon="Calculator" size="md" />
            What does Amazon Ergo cost compared with Claude?
          </h2>

          <p className="text-lg leading-relaxed mb-6">
            With a warm cache, Ergo costs roughly a third of Sonnet 5.6 and a fifth of Opus 5.6 for
            the same tokens. Without one, it costs more than either. Agent sessions resend the whole
            conversation on every turn, so cached input decides the bill far more than the headline
            $1 and $3.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            Here&apos;s a mid-sized session: 100K tokens written to cache, 2M read back from cache,
            40K of output. Prices are the December 24 list rates from the Bedrock model card and{" "}
            <a href={CLAUDE_PRICING} className="project-link">
              Anthropic&apos;s pricing page
            </a>
            , with Claude&apos;s 5-minute cache writes. The totals are my arithmetic.
          </p>

          <DataTable
            head={["Model", "Cache write", "Cache read", "Output", "Session"]}
            rows={[
              ["Haiku 5.5, prompts up to 100K", "$0.125", "$0.01", "$0.50", "$0.05"],
              ["Haiku 5.5, prompts over 100K", "$0.625", "$0.05", "$2.50", "$0.26"],
              ["Ergo (global), every read cached", "$1.25", "$0.03", "$3.00", "$0.31"],
              ["Sonnet 5.6", "$2.50", "$0.10", "$10.00", "$0.85"],
              ["Opus 5.6", "$5.00", "$0.20", "$20.00", "$1.70"],
              ["Ergo (global), no reads cached", "$1.25", "$1.00 (full input)", "$3.00", "$2.25"],
            ]}
          />

          <p className="text-lg leading-relaxed mb-6">
            The last row is a real possibility on the Bedrock route. Claude Code marks what to cache
            with Anthropic <code>cache_control</code> tags. AWS&apos;s config uses LiteLLM&apos;s{" "}
            <code>openai/</code> provider, and{" "}
            <a href={LITELLM_TRANSFORM} className="project-link">
              LiteLLM&apos;s source
            </a>{" "}
            says it strips those tags on the Responses API except for hosts it knows can read them, since
            unknown fields would trigger a 400. That leaves Bedrock&apos;s implicit caching, which
            Ergo supports and{" "}
            <a href={AWS_CACHING} className="project-link">
              AWS describes
            </a>{" "}
            as &quot;best effort.&quot; Repeating an identical prompt doesn&apos;t guarantee a hit.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            So work out your break-even. In this example Ergo needs about 72% of those repeat reads
            to hit the cache before it beats Sonnet 5.6, and about 28% to beat Opus 5.6. After your
            first session, compare cached and uncached input tokens in the usage data before you
            move real work over. I hit a related problem when I ran{" "}
            <Link href="/blog/gemini-4-argon-agentic-coding-guide" className="project-link">
              Gemini 4 Argon through LiteLLM
            </Link>
            : there the cache tags were translated instead of dropped, and every request failed until
            I disabled them.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            Two more things the table can&apos;t show. Models don&apos;t use equal token counts:{" "}
            <a href={PUTER} className="project-link">
              Puter&apos;s test
            </a>{" "}
            found Ergo used about twice the output tokens of Kimi K3.1 Pro on its hardest prompt, and
            still cost 47% less overall. And Haiku 5.5 is cheaper than Ergo in both of its price
            tiers. If you want a low-cost model for simple subagent work, it&apos;s the obvious one to
            try first, with no proxy. My{" "}
            <Link href="/blog/claude-code-cost-tracking" className="project-link">
              cost tracking guide
            </Link>{" "}
            shows how to see what your sessions spend today.
          </p>
        </section>

        {/* Section 7 */}
        <section id="coding-quality" className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <CategoryIcon icon="Gauge" size="md" />
            Is Amazon Ergo good at coding?
          </h2>

          <p className="text-lg leading-relaxed mb-6">
            It&apos;s strong for an open-weight model and well behind current Claude and GPT models on
            long or terminal-heavy work. Most coverage quotes DeepSWE, where Ergo scores 74.2 and
            edges out Opus 5.5. That&apos;s the only coding row in{" "}
            <a href={LAUNCH} className="project-link">
              Amazon&apos;s launch table
            </a>{" "}
            where it does.
          </p>

          <DataTable
            head={["Benchmark", "Ergo", "Kimi K3.1 Pro", "Opus 5.5", "GPT-6 Astra"]}
            rows={[
              ["DeepSWE", "74.2", "77.9", "71.3", "71.2"],
              ["Terminal-Bench 4.0", "46.2", "63.3", "65.2*", "58.3"],
              ["FrontierSWE v2", "31.5", "29.3", "62.3*", "65.5*"],
              ["ProgramBench", "23.5", "24.1", "68.8", "54.8"],
              ["AI SWE (Amazon internal)", "65.4", "58.6", "85.3", "80.8"],
              ["Ultra Long Horizon (Amazon internal)", "20.5", "13.1", "60.1", "44.9"],
            ]}
          />

          <p className="text-muted-foreground mb-6">
            Source: Amazon, December 1, 2026. Scores marked * come from independently run
            leaderboards; the rest are Amazon&apos;s own runs. The table doesn&apos;t include Opus
            5.6.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            Against Kimi K3.1 Pro the picture is mixed. Kimi wins three of the four public coding
            tests above. Ergo wins Amazon&apos;s internal ones, and Amazon reports 14.3 minutes and
            $1.41 per AI SWE task, compared with 21.7 minutes and $1.58 for Kimi. Divide by the pass rates
            and that&apos;s about $2.16 per solved task against $2.70. Amazon doesn&apos;t publish the
            same figure for Claude. If you&apos;re choosing between the two open models, my{" "}
            <Link href="/blog/kimi-k3-agentic-coding-guide" className="project-link">
              Kimi K3 guide
            </Link>{" "}
            covers that family&apos;s setup.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            Independent testing is thin so far. Puter ran 24 single-turn JavaScript prompts and both
            models passed every check, with Ergo three to eight times faster. The authors say plainly
            that it doesn&apos;t cover long agent sessions.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            My read: try Ergo on scoped fixes with a test to prove them, on bulk edits, and on
            anything where waiting is the main cost. Keep multi-hour tasks and shell-heavy debugging
            on a stronger model. The routing approach in my{" "}
            <Link href="/blog/claude-code-fable-5-model-routing" className="project-link">
              Claude Code model routing post
            </Link>{" "}
            still applies.
          </p>
        </section>

        {/* Section 8 */}
        <section id="local-license" className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <CategoryIcon icon="Server" size="md" />
            Can you run Ergo locally, and what does the license allow?
          </h2>

          <p className="text-lg leading-relaxed mb-6">
            You can run it on your own servers, but not on your own desk. The{" "}
            <a href={HF} className="project-link">
              Hugging Face repository
            </a>{" "}
            lists three sizes: 626 GB for MXFP4, 1.17 TB for MXFP8 and 2.22 TB for BF16. Only 55
            billion parameters work on each token, yet any expert can be called at any moment, so the
            whole model stays loaded. If you want something that fits on hardware you own, my{" "}
            <Link href="/blog/gemma-4-models-guide" className="project-link">
              Gemma 4 guide
            </Link>{" "}
            is a better place to start.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            The license is permissive with two catches, both spelled out in{" "}
            <a href={AWS_LICENSE} className="project-link">
              AWS&apos;s license FAQ
            </a>
            . Commercial use, fine-tuning, quantizing and redistribution are all allowed. If you sell
            access to the model itself through an API or hosted endpoint, and your group&apos;s
            revenue passes $20 million in any 12 months, you need a separate agreement with Amazon.
            Using Ergo inside your own product doesn&apos;t count.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            The second catch is safety behaviour. You may tune it, for example for content
            moderation, but not to &quot;intentionally circumvent safety alignment to enable
            functionality disabled by Amazon.&quot; Uncensored re-uploads exist on Hugging Face. I
            wouldn&apos;t build a business on one. On Bedrock none of this applies; the normal AWS
            terms do.
          </p>
        </section>

        {/* Section 9 */}
        <section id="errors" className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <CategoryIcon icon="Wrench" size="md" />
            Fixing common Amazon Ergo errors
          </h2>

          <p className="text-lg leading-relaxed mb-6">
            Most failures come from the model ID, the output limit or a settings file that overrides
            your script. The causes below are from AWS&apos;s troubleshooting table and setup notes.
          </p>

          <DataTable
            head={["Symptom", "Cause", "Fix"]}
            rows={[
              ["400, in-region isn't supported", "You called amazon.ergo-1.0 directly", "Use the global. or us. profile ID"],
              ["400 on a reasoning request", "Effort set to none", "Use low to max; they all behave the same"],
              ["Empty answer", "Reasoning used up the output limit", "Allow at least 8,192 output tokens"],
              ["429 ThrottlingException", "Each request reserves its full output limit against your quota", "Lower the output limit or request more quota"],
              ["403 AccessDeniedException", "The IAM policy misses the inference profile", "Add the profile and model ARNs above"],
              ["Proxy authentication error", "Launcher token and master_key differ", "Make ANTHROPIC_AUTH_TOKEN match litellm.yaml"],
              ["Claude Code still uses Claude", "An env block in ~/.claude/settings.json", "Launch with --setting-sources project,local"],
            ]}
          />

          <p className="text-lg leading-relaxed mb-6">
            The empty answer and the 429 pull against each other. Set the output limit too low and
            reasoning eats it; too high and a few parallel subagents exhaust your quota. AWS&apos;s
            own OpenCode config uses 32,000, which is also Claude Code&apos;s default for a model it
            doesn&apos;t recognise. If you get throttled, lower{" "}
            <code>CLAUDE_CODE_MAX_OUTPUT_TOKENS</code> in steps and stay above 8,192.
          </p>
        </section>

        {/* FAQ */}
        <section id="faq" className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <CategoryIcon icon="MessageCircleQuestion" size="md" />
            FAQ
          </h2>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i + 1}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Closing CTA */}
        <section id="more-reading" className="mb-8">
          <Card className="card-accent-left">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CategoryIcon icon="BookOpen" size="sm" />
                Keep going
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg leading-relaxed mb-4">
                For other models inside Claude Code, see{" "}
                <Link
                  href="/blog/deepseek-v4-1-flash-multimodal-coding-guide"
                  className="project-link"
                >
                  DeepSeek V4.1 Flash in Claude Code
                </Link>{" "}
                and{" "}
                <Link href="/blog/glm-5-2-local-coding-guide" className="project-link">
                  running GLM-5.2 for coding
                </Link>
                . If you already run a LiteLLM gateway for a team, read{" "}
                <Link href="/blog/litellm-mcp-exploit-response-guide" className="project-link">
                  the exploit response guide
                </Link>{" "}
                before adding another model to it.
              </p>
              <p className="text-muted-foreground">
                Sources:{" "}
                <a href={AWS_TOOLS} className="project-link">
                  AWS coding tools setup
                </a>
                ,{" "}
                <a href={AWS_CARD} className="project-link">
                  Bedrock model card
                </a>
                ,{" "}
                <a href={AWS_LICENSE} className="project-link">
                  Ergo license FAQ
                </a>
                ,{" "}
                <a href={LAUNCH} className="project-link">
                  Amazon launch post
                </a>
                ,{" "}
                <a href={CC_GATEWAY} className="project-link">
                  Claude Code gateway docs
                </a>
                ,{" "}
                <a href={ADVISORY} className="project-link">
                  LiteLLM malware advisory
                </a>
                .
              </p>
            </CardContent>
          </Card>
        </section>
      </div>

      <RelatedPosts slug={SLUG} />
      <PostNavigation slug={SLUG} />
    </>
  )
}
