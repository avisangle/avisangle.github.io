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

const SLUG = "gemini-helium-agentic-coding-guide"
const POST_URL = `https://avinashsangle.com/blog/${SLUG}`
const OG_IMAGE = `https://avinashsangle.com/og-${SLUG}.png`
const HEADLINE = "Gemini Helium in Antigravity Orchestrator: Setup, Cost, Limits"
const DESCRIPTION =
  "Set up Gemini Helium as the Antigravity Orchestrator executor, pick a thinking level, and see independent benchmarks, API costs and the quota catch."
const PUBLISHED = "2026-12-26"

const AG_MODELS = "https://antigravity.google/docs/models"
const AG_PLANS = "https://antigravity.google/docs/plans"
const AG_SUBAGENTS = "https://antigravity.google/docs/subagents"
const AG_SWARM = "https://antigravity.google/docs/swarm"
const AG_HEADLESS = "https://antigravity.google/docs/cli/headless"
const LAUNCH =
  "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
const MODEL_CARD = "https://deepmind.google/models/model-cards/gemini-helium/"
const API_MODEL = "https://aistudio.google.com/docs/models/gemini-helium"
const API_NEW = "https://aistudio.google.com/docs/whats-new-gemini-helium"
const API_CHOOSE = "https://aistudio.google.com/docs/choosing-a-model"
const AA = "https://artificialanalysis.ai/models/gemini-helium"
const FOLKBENCH = "https://dev.to/folkbench/gemini-helium-vs-hydrogen-on-terminal-bench-41-h58"
const VALS = "https://www.vals.ai/benchmarks/terminal-bench-4-1"
const CLAUDE_PRICING = "https://platform.claude.com/docs/en/about-claude/pricing"
const OPENAI_PRICING = "https://developers.openai.com/api/docs/pricing"
const QUOTA_THREAD =
  "https://discuss.ai.google.dev/t/potential-quota-consumption-bug-orchestrator-neon-medium-helium-medium-consumes-significantly-more-quota-than-standalone-neon-medium/217263"

export const metadata: Metadata = {
  // 43 chars: the layout template adds 17, so the rendered title is 60
  title: "Antigravity Orchestrator With Gemini Helium",
  description: DESCRIPTION,
  keywords: [
    "antigravity orchestrator",
    "gemini helium",
    "antigravity orchestrator vs swarm",
    "antigravity orchestrator settings",
    "antigravity subagents",
    "antigravity swarm",
    "antigravity quota",
    "gemini thinking level",
    "gemini helium vs hydrogen",
    "gemini helium vs neon",
    "gemini helium vs sonnet 5.6",
    "gemini helium pricing",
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
    publishedTime: `${PUBLISHED}T00:00:00.000Z`,
    modifiedTime: `${PUBLISHED}T00:00:00.000Z`,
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
    q: "What is Antigravity Orchestrator?",
    a: "Orchestrator is a model option in Google Antigravity that pairs two models in one conversation. A planner, Gemini Neon by default, explores the code and writes the plan. An executor, Gemini Helium by default, edits files and runs tests. Control returns to the planner if verification fails twice or a design decision is still open.",
  },
  {
    q: "What is the difference between Antigravity Orchestrator and Swarm?",
    a: "Orchestrator is one agent that switches between two models, so work happens in sequence. Swarm starts several agents that work in parallel on separate parts of a job. Swarm is in preview on all plans, and Google warns that it uses quota much faster. Orchestrator needs a paid Pro, Ultra or eligible business plan.",
  },
  {
    q: "Is Gemini Helium better than Neon?",
    a: "Not at hard terminal work. Vals AI's Terminal-Bench 4.1 table has Neon solving 63.64% of tasks and Helium 46.97%. Helium is much cheaper and faster in the same table: $1.27 and about 8 minutes per test, against $6.42 and 36 minutes for Neon. That gap is the reason to pair them.",
  },
  {
    q: "Is Gemini Helium or Hydrogen better for coding?",
    a: "The evaluators disagree. On Terminal-Bench 4.1, Google and Artificial Analysis put Helium slightly ahead of Hydrogen, while Vals AI puts Hydrogen ahead by 6.6 points. Both have the same API list price. Vals measured Helium as far cheaper per test, $1.27 against $7.56, so I'd start with Helium and keep Hydrogen as the fallback.",
  },
  {
    q: "Which thinking level should I use for Gemini Helium?",
    a: "Use high, which is also the default. Artificial Analysis figures quoted by Folkbench show Terminal-Bench 4.1 falling from 58.1% at high to 39.4% at medium. Pick medium for small edits that a test will check. Save xhigh for hard problems, because it costs about two thirds more than high for a 3.5 point gain.",
  },
  {
    q: "Is Gemini Helium free?",
    a: "Yes, within limits. Antigravity includes Helium on its Free plan with a weekly quota, and the Gemini API has a free tier for it. Google uses free-tier API data to improve its products, so keep private code off it. Paid API use costs $1.50 per million input tokens and $7.50 per million output tokens.",
  },
  {
    q: "Is Gemini Helium cheaper than Claude Sonnet 5.6?",
    a: "Per token, yes: $1.50 and $7.50 per million against $2.50 for cache writes and $10 for output. Per solved task the gap shrinks. Using Vals AI's Terminal-Bench 4.1 numbers, I get about $2.70 per pass for Helium and $2.95 for Sonnet 5.6, which also solves more tasks, 62.63% against 46.97%.",
  },
  {
    q: "Can I use Claude as the Antigravity Orchestrator planner?",
    a: "Yes. Google's documentation lists Claude Opus 5.5 as a supported planner and Claude Sonnet 5.5 as a supported executor, alongside the Gemini models. Claude models in Antigravity need a paid Pro, Ultra or enterprise plan, and standard Pro trials don't include them. The documented list doesn't include Sonnet 5.6 or Opus 5.6.",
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
    "Antigravity Orchestrator, Gemini Helium, Gemini Neon, Antigravity CLI, thinking level, Terminal-Bench 4.1",
  articleSection: "AI Development",
  wordCount: 2600,
})

const breadcrumbSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://avinashsangle.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://avinashsangle.com/blog" },
    { "@type": "ListItem", position: 3, name: "Gemini Helium in Antigravity Orchestrator", item: POST_URL },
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
  name: "How to set up Gemini Helium in Antigravity Orchestrator",
  description:
    "Check that your account has Orchestrator, choose a planner and Gemini Helium as executor in the Antigravity CLI, and run it.",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Check your account",
      text: "Run agy models and look for an Orchestrator entry. If there isn't one, your plan doesn't include it.",
      url: `${POST_URL}#setup`,
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Open the model picker",
      text: "Start agy, run /model and highlight the Orchestrator row.",
      url: `${POST_URL}#setup`,
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Set the roles",
      text: "Use Tab to move between planner, executor and effort, and the left and right arrows to change each one. Choose Gemini Helium at high as the executor.",
      url: `${POST_URL}#setup`,
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Confirm and run",
      text: "Press Enter to save the choice, then give the agent a task.",
      url: `${POST_URL}#setup`,
    },
  ],
})

const toc = [
  ["what-is-it", "What is Antigravity Orchestrator?"],
  ["setup", "How to set up Gemini Helium in Orchestrator"],
  ["vs-swarm", "Antigravity Orchestrator vs Swarm vs subagents"],
  ["thinking-level", "Which thinking level should Gemini Helium use?"],
  ["quota", "Does Orchestrator save Antigravity quota?"],
  ["coding-quality", "Is Gemini Helium good at coding?"],
  ["cost", "What does Gemini Helium cost compared with Claude and GPT?"],
  ["api", "How to pair a planner with Helium through the API"],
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

const modelsCode = `$ agy models
gemini-helium-high        Gemini Helium (High)
gemini-helium-xhigh       Gemini Helium (XHigh)
gemini-helium-medium      Gemini Helium (Medium)
gemini-helium-low         Gemini Helium (Low)
gemini-4-hydrogen-high    Gemini Hydrogen (High)
...

$ agy -p "Reply with the word ready." --model gemini-pro-orchestrator
error: invalid model selection (--model "gemini-pro-orchestrator" --effort ""):
model gemini-pro-orchestrator is not recognized as a known model or custom model in settings`

const headlessCode = `agy -p "Add input validation to the signup form and run the tests." \\
  --model gemini-pro-orchestrator-neon`

const measureCode = `agy usage
agy -p "$(cat task.txt)" --model gemini-helium-high --output-format json \\
  | jq '{status, duration_seconds, usage}'
agy usage`

const measureOutput = `{
  "status": "SUCCESS",
  "duration_seconds": 30.3,
  "usage": {
    "input_tokens": 14631,
    "output_tokens": 6166,
    "thinking_tokens": 5563,
    "cache_read_tokens": 0,
    "total_tokens": 20797
  }
}`

const apiCode = `from google import genai

client = genai.Client()

plan = client.interactions.create(
    model="gemini-4-neon",
    input="Find the race conditions in this lock module and outline a safe fix: ...",
)

result = client.interactions.create(
    model="gemini-helium",
    previous_interaction_id=plan.id,
    input="Implement the fix you proposed and write the pytest suite.",
)
print(result.output_text)`

export default function GeminiHeliumAgenticCodingGuidePage() {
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
            { label: "Gemini Helium in Antigravity Orchestrator" },
          ]}
        />

        {/* Article Header */}
        <header className="mb-12">
          <Badge className="mb-4">AI Development</Badge>
          <h1 className="text-4xl font-bold mb-4 leading-tight">{HEADLINE}</h1>
          <p className="text-xl text-muted-foreground mb-6 leading-relaxed">
            Google says a big planner with Helium as executor uses fewer tokens than the planner
            alone. The only public quota log I found points the other way, and the benchmarks
            don&apos;t agree with each other either.
          </p>
          <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm">
            <span className="flex items-center gap-1">
              <CategoryIcon icon="Calendar" size="sm" /> December 26, 2026
            </span>
            <span>-</span>
            <span className="flex items-center gap-1">
              <CategoryIcon icon="Clock" size="sm" /> 10 min read
            </span>
            <span>-</span>
            <span>Last updated: {PUBLISHED}</span>
          </div>
          <div className="flex gap-2 mt-4 flex-wrap">
            {["Gemini Helium", "Antigravity", "Orchestrator", "Gemini Neon", "Model Routing"].map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </header>

        {/* Direct answer + TL;DR */}
        <section className="mb-12">
          <p className="text-lg leading-relaxed mb-6">
            Antigravity Orchestrator pairs a planner model with a faster executor in one
            conversation. Gemini Neon plans, then Gemini Helium edits the files and runs the tests.
            Select it with <code>/model</code> on a paid Pro or Ultra plan and leave Helium on high.
            Don&apos;t count on it saving quota until you&apos;ve measured your own usage.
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
                  Helium is on every Antigravity plan. Orchestrator needs paid Pro, Ultra or an
                  eligible business plan.
                </li>
                <li>
                  Keep Helium on high. Google&apos;s 20-30% saving is a medium-level figure, and
                  medium scores about 19 points lower on terminal tasks.
                </li>
                <li>
                  Helium&apos;s clear advantage is speed. Per solved task on Vals AI&apos;s
                  Terminal-Bench 4.1 table, it&apos;s only about 8% cheaper than Sonnet 5.6.
                </li>
                <li>
                  In my eight small runs, one function at xhigh used 17 times the output tokens of
                  low and passed the same tests.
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
            <CategoryIcon icon="Workflow" size="md" />
            What is Antigravity Orchestrator?
          </h2>

          <p className="text-lg leading-relaxed mb-6">
            Orchestrator is an entry in Antigravity&apos;s model picker that runs two models as one
            agent. The planner reads the codebase without changing anything and writes a plan. The
            executor does the searching, editing, building and testing. If verification fails twice,
            an interface behaves unexpectedly or a design decision is unsettled, control goes back to
            the planner, according to{" "}
            <a href={AG_MODELS} className="project-link">
              Google&apos;s model docs
            </a>
            .
          </p>

          <DataTable
            head={["Role", "Default", "Alternatives"]}
            rows={[
              ["Planner", "Gemini Neon", "Gemini Carbon, Claude Opus 5.5, Gemini Argon (Enterprise only)"],
              ["Executor", "Gemini Helium", "Gemini Hydrogen (fallback), Gemini Neon, Claude Sonnet 5.5"],
            ]}
          />

          <p className="text-lg leading-relaxed mb-6">
            Helium launched on December 18, 2026. Several guides from launch week name Hydrogen as
            the default executor. The docs I read on December 26 say Helium, with Hydrogen used where
            Helium isn&apos;t available for your plan, region or client version. Trust your own{" "}
            <code>/model</code> screen over any article, this one included.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            If you set both roles to the same model at the same effort, there&apos;s no handoff at
            all. Also expect a smaller window than the API advertises: Helium has 1M tokens of
            context in the Gemini API and up to 512K inside Antigravity.
          </p>
        </section>

        {/* Section 2 */}
        <section id="setup" className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <CategoryIcon icon="Terminal" size="md" />
            How to set up Gemini Helium in Orchestrator
          </h2>

          <p className="text-lg leading-relaxed mb-6">
            Check your account first, because Orchestrator isn&apos;t on the Free or Plus plans and
            standard Pro trials don&apos;t get it either. My account doesn&apos;t have it. This is
            what that looks like in the CLI:
          </p>

          <CodeBlock language="bash" filename="terminal" className="mb-6" code={modelsCode} />

          <p className="text-lg leading-relaxed mb-6">
            The failed command used no tokens. If <code>agy models</code> does list an Orchestrator
            entry, set it up like this:
          </p>

          <ol className="list-decimal ml-6 space-y-3 text-lg leading-relaxed mb-6">
            <li>
              Start <code>agy</code>, run <code>/model</code> and highlight the Orchestrator row.
            </li>
            <li>
              Press Tab to move between planner, executor and their effort settings. Left and right
              arrows change the selected one.
            </li>
            <li>Set the executor to Gemini Helium at high, and the planner to Neon.</li>
            <li>Press Enter. The choice persists across sessions.</li>
          </ol>

          <p className="text-lg leading-relaxed mb-6">
            In the desktop app, the same defaults live under Settings &gt; Models &gt; Orchestrator
            Settings. For scripts, pass the model ID:
          </p>

          <CodeBlock language="bash" filename="terminal" className="mb-6" code={headlessCode} />

          <p className="text-lg leading-relaxed mb-6">
            Two details to know before you script it. <code>--effort</code> and <code>/effort</code>{" "}
            don&apos;t apply to Orchestrator, since each role has its own level. The IDs are also easy
            to mix up: Google&apos;s headless docs list <code>gemini-pro-orchestrator</code> as the
            Carbon preset and <code>gemini-pro-orchestrator-neon</code> as the Neon one. Copy the
            exact ID from <code>agy models</code>. If you&apos;re still on the older tool, my{" "}
            <Link href="/blog/gemini-cli-to-antigravity-cli-guide" className="project-link">
              Gemini CLI to Antigravity CLI guide
            </Link>{" "}
            covers the move.
          </p>
        </section>

        {/* Section 3 */}
        <section id="vs-swarm" className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <CategoryIcon icon="GitFork" size="md" />
            Antigravity Orchestrator vs Swarm vs subagents
          </h2>

          <p className="text-lg leading-relaxed mb-6">
            Use Orchestrator when one task needs careful thought and then a lot of typing. Use Swarm
            when the work splits into independent pieces. Subagents suit a side job, like a codebase
            search, whose details you don&apos;t want filling up the main conversation.
          </p>

          <DataTable
            head={["", "Orchestrator", "Swarm", "Subagents"]}
            rows={[
              ["Agents", "One, switching models", "Several, in parallel", "One helper per delegated job"],
              ["Models", "Planner and executor you choose", "Same as the conversation unless you say otherwise", "inherit, flash or pro"],
              ["Plans", "Paid Pro, Ultra, business", "All plans, in preview", "No plan limit listed in the docs"],
              ["Quota", "Claimed to use less than the planner alone", "Much faster than one conversation, says Google", "Adds each helper's own context"],
            ]}
          />

          <p className="text-lg leading-relaxed mb-6">
            You can&apos;t pin a custom subagent to Helium by name. The <code>model</code> field in{" "}
            <code>.agents/agents/&lt;name&gt;.md</code> takes a tier, and{" "}
            <a href={AG_SUBAGENTS} className="project-link">
              the subagent docs
            </a>{" "}
            don&apos;t say which model <code>flash</code> resolves to. They do list a known bug: a
            misspelled tool name in <code>tools</code> can make the subagent hang. If a custom agent
            never returns, check that list first.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            Swarm workers are separate agents with their own usage, which is why{" "}
            <a href={AG_SWARM} className="project-link">
              Google&apos;s Swarm page
            </a>{" "}
            carries a quota warning. Claude Code users will recognise the split. I covered its
            version in{" "}
            <Link href="/blog/claude-code-dynamic-workflows-guide" className="project-link">
              the dynamic workflows guide
            </Link>
            .
          </p>
        </section>

        {/* Section 4 */}
        <section id="thinking-level" className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <CategoryIcon icon="Gauge" size="md" />
            Which thinking level should Gemini Helium use?
          </h2>

          <p className="text-lg leading-relaxed mb-6">
            Use high for executor work. It&apos;s the default, and the level below it gives up a lot.
            The figures here are Artificial Analysis results; I read the index and time on{" "}
            <a href={AA} className="project-link">
              its model page
            </a>{" "}
            and took cost and Terminal-Bench from{" "}
            <a href={FOLKBENCH} className="project-link">
              Folkbench&apos;s write-up
            </a>
            .
          </p>

          <DataTable
            head={["Level", "AA Index", "Cost per index task", "Minutes per task", "Terminal-Bench 4.1"]}
            rows={[
              ["minimal (API only)", "21", "$0.15", "0.9", "7.1%"],
              ["low", "25", "$0.21", "1.2", "9.6%"],
              ["medium", "40", "$0.91", "3.3", "39.4%"],
              ["high", "50", "$2.28", "7.4", "58.1%"],
              ["xhigh", "55", "$3.80", "12.1", "61.6%"],
            ]}
          />

          <p className="text-lg leading-relaxed mb-6">
            Google&apos;s{" "}
            <a href={LAUNCH} className="project-link">
              launch post
            </a>{" "}
            advertises 20-30% lower cost, and that estimate is for medium. The same level drops 18.7
            points on terminal tasks. A cheaper attempt that fails still has to be redone.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            I ran a small test of my own through <code>agy -p</code>: write a SemVer 2.0.0{" "}
            <code>compare(a, b)</code> function, checked against 13 cases. Eight runs, no tools, and
            costs worked out from token counts at API list prices.
          </p>

          <DataTable
            head={["Model and level", "Runs", "Passed", "Output tokens", "Seconds", "API-price cost"]}
            rows={[
              ["Helium low", "1", "13/13", "1,048", "7", "$0.030"],
              ["Helium medium", "2", "13/13 both", "2,482 and 2,745", "13 and 14", "$0.041 and $0.043"],
              ["Helium high", "2", "13/13 both", "6,166 and 8,017", "30 and 36", "$0.068 and $0.082"],
              ["Helium xhigh", "1", "13/13", "18,035", "64", "$0.157"],
              ["Hydrogen high", "2", "13/13 both", "6,484 and 6,283", "26 and 24", "$0.072 and $0.070"],
            ]}
          />

          <p className="text-lg leading-relaxed mb-6">
            Every run passed, so this task is too easy to rank quality. It does show what
            overthinking costs: xhigh produced 17 times the output tokens of low for the same result.
            At high, Helium was no cheaper or faster than Hydrogen here. If a task is small and a
            test will catch mistakes, turn the level down. I saw the same pattern when I ran this
            task on{" "}
            <Link href="/blog/gemini-4-argon-agentic-coding-guide" className="project-link">
              Gemini 4 Argon
            </Link>{" "}
            in October, a model Google has since retired from the API.
          </p>
        </section>

        {/* Section 5 */}
        <section id="quota" className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <CategoryIcon icon="Scale" size="md" />
            Does Orchestrator save Antigravity quota?
          </h2>

          <p className="text-lg leading-relaxed mb-6">
            I haven&apos;t found independent evidence that it does. Google&apos;s docs say Orchestrator uses
            fewer tokens than running the planner alone. On December 23, a developer posted{" "}
            <a href={QUOTA_THREAD} className="project-link">
              a log on Google&apos;s AI developer forum
            </a>{" "}
            that points the other way.
          </p>

          <DataTable
            head={["Setup", "Conversations", "Visible context tokens", "Weekly quota used", "Tokens per 1% of quota"]}
            rows={[
              ["Neon medium + Helium medium", "8", "1,529,400", "30 points", "about 50,980"],
              ["Neon medium alone", "12", "2,064,800", "31 points", "about 66,606"],
            ]}
          />

          <p className="text-lg leading-relaxed mb-6">
            That&apos;s about 31% more visible context per point of quota without Orchestrator. Treat
            it as a reason to check, since it&apos;s one person, the tasks differed, and visible
            context isn&apos;t the same as tokens processed. The author says as much. The thread had
            no reply from Google when I read it on December 26.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            You can measure your own.{" "}
            <a href={AG_HEADLESS} className="project-link">
              Headless mode
            </a>{" "}
            returns token counts as JSON, and <code>agy usage</code> prints the remaining quota.
          </p>

          <CodeBlock language="bash" filename="terminal" className="mb-6" code={measureCode} />
          <CodeBlock language="json" filename="one of my Helium high runs" className="mb-6" code={measureOutput} />

          <p className="text-lg leading-relaxed mb-6">
            Run the same task from the same commit with Neon alone, then with Orchestrator. Do it
            several times, because the percentage is rounded. My eight little runs took the weekly
            meter from 100% to 78% on an account with only a weekly limit, and the single xhigh run
            took 6 of those points. Each Helium run also carried roughly 14,600 input tokens,
            nearly all of it Antigravity&apos;s own context, since my prompt was one paragraph. Many tiny sessions are a poor way to spend quota.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            Limits differ by plan. Free and Plus have a weekly limit, while paid Pro and Ultra
            refresh every five hours up to a weekly cap, per{" "}
            <a href={AG_PLANS} className="project-link">
              the plans page
            </a>
            .
          </p>
        </section>

        {/* Section 6 */}
        <section id="coding-quality" className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <CategoryIcon icon="Target" size="md" />
            Is Gemini Helium good at coding?
          </h2>

          <p className="text-lg leading-relaxed mb-6">
            It&apos;s good enough to execute a clear plan, and it trails the larger models on long
            terminal work. How it compares with Hydrogen depends on who ran the test. All three rows
            below are Terminal-Bench 4.1.
          </p>

          <DataTable
            head={["Source", "Helium", "Hydrogen"]}
            rows={[
              ["Google model card", "60.0%", "59.7%"],
              ["Artificial Analysis, both at high", "58.1%", "56.1%"],
              ["Vals AI", "46.97%", "53.53%"],
            ]}
          />

          <p className="text-lg leading-relaxed mb-6">
            Folkbench looked into the gap and found different rules: Artificial Analysis stops an
            agent at 500 steps, while Vals describes an eight-hour limit for some of its runs. Neither
            fact settles it. On{" "}
            <a href={VALS} className="project-link">
              Vals&apos; table
            </a>
            , Sonnet 5.6 reaches 62.63% and Neon 63.64%, both well clear of Helium.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            Helium also guesses more. Artificial Analysis puts its hallucination rate at 18% on
            xhigh, against 8% for Hydrogen. Read that number carefully: it covers the questions a
            model failed to answer correctly, and counts how often it gave a wrong answer instead of
            admitting it didn&apos;t know. For an executor, that means a confident wrong claim about
            an API is a real risk. Make it run the tests.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            So I&apos;d hand Helium scoped edits, test writing, lookups and reading long files.
            I&apos;d keep ambiguous design work and long debugging sessions on Neon, Carbon or a
            Claude model.
          </p>
        </section>

        {/* Section 7 */}
        <section id="cost" className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <CategoryIcon icon="Coins" size="md" />
            What does Gemini Helium cost compared with Claude and GPT?
          </h2>

          <p className="text-lg leading-relaxed mb-6">
            Helium costs $1.50 per million input tokens, $7.50 per million output and $0.075 per
            million cached input on{" "}
            <a href={API_MODEL} className="project-link">
              the Gemini API
            </a>
            . Price per token hides failed attempts, though. Dividing Vals&apos; cost per test by its
            pass rate gives a rough cost per solved task:
          </p>

          <DataTable
            head={["Model", "Pass rate", "Cost per test", "Time per test", "Cost per pass"]}
            rows={[
              ["GPT-6.2 Sol", "58.08%", "$1.13", "23m 21s", "$1.95"],
              ["Gemini Helium", "46.97%", "$1.27", "8m 12s", "$2.70"],
              ["Claude Sonnet 5.6", "62.63%", "$1.85", "29m 39s", "$2.95"],
              ["GPT-6.1 Terra", "51.01%", "$2.16", "33m 53s", "$4.23"],
              ["Gemini 4 Hydrogen", "53.53%", "$7.56", "30m 40s", "$14.12"],
            ]}
          />

          <p className="text-lg leading-relaxed mb-6">
            GPT-6.2 Sol wins on cost per pass. Helium wins on time by a wide margin, finishing in
            under a third of Sonnet 5.6&apos;s time. That matters when you&apos;re sitting there
            waiting, and much less in an overnight job.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            For a session priced on tokens alone, take 100K tokens of new input, 2M cached and 40K of
            output:
          </p>

          <DataTable
            head={["Model", "New input / cached / output per MTok", "Session"]}
            rows={[
              ["GPT-6.1 Terra", "$1.25 / $0.05 / $5.00", "$0.43"],
              ["Gemini Helium", "$1.50 / $0.075 / $7.50", "$0.60"],
              ["Claude Sonnet 5.6", "$2.50 / $0.10 / $10.00", "$0.85"],
            ]}
          />

          <p className="text-lg leading-relaxed mb-6">
            This is my arithmetic from the{" "}
            <a href={CLAUDE_PRICING} className="project-link">
              Anthropic
            </a>{" "}
            and{" "}
            <a href={OPENAI_PRICING} className="project-link">
              OpenAI
            </a>{" "}
            price lists on December 26. Terra uses short-context rates, and the Sonnet input price is
            its cache-write rate. The table assumes every model uses the same number of tokens, which
            won&apos;t hold. Helium&apos;s cache is implicit, so a hit isn&apos;t guaranteed: all
            eight of my runs reported zero cached tokens. To track what you spend on the Claude side,
            see{" "}
            <Link href="/blog/claude-code-cost-tracking" className="project-link">
              Claude Code cost tracking
            </Link>
            .
          </p>
        </section>

        {/* Section 8 */}
        <section id="api" className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <CategoryIcon icon="Code" size="md" />
            How to pair a planner with Helium through the API
          </h2>

          <p className="text-lg leading-relaxed mb-6">
            You can build the same two-step pattern without Antigravity. Plan with Neon or Carbon,
            then pass that interaction&apos;s ID to a Helium call so it inherits the conversation.
            This is adapted from Google&apos;s{" "}
            <a href={API_CHOOSE} className="project-link">
              model selection guide
            </a>
            ; I haven&apos;t run it.
          </p>

          <CodeBlock language="python" filename="plan_then_build.py" className="mb-6" code={apiCode} />

          <p className="text-lg leading-relaxed mb-6">
            You don&apos;t get Orchestrator&apos;s automatic return to the planner. Your code has to
            decide when a failed test goes back to Neon. If you&apos;re moving existing Gemini code
            over, these are the changes{" "}
            <a href={API_NEW} className="project-link">
              Google documents
            </a>
            :
          </p>

          <DataTable
            head={["If you use", "What happens on Helium", "Do this"]}
            rows={[
              ["Explicit caching", "Not supported", "Rely on implicit caching, which needs prompts of 4,096+ tokens"],
              ["top_k", "400 error in the Interactions API", "Remove it"],
              ["temperature or top_p", "Ignored when in range, 400 when out of range", "Remove them and steer with the prompt"],
              ["No thinking_level", "Runs at high", "Set the level per task"],
            ]}
          />

          <p className="text-lg leading-relaxed mb-6">
            For choosing a model per request in code, I wrote about{" "}
            <Link href="/blog/gemini-decisions-api-agent-routing-guide" className="project-link">
              routing with the Gemini Decisions API
            </Link>
            .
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
                If you split planning and execution in Claude Code instead, read{" "}
                <Link href="/blog/claude-code-fable-5-model-routing" className="project-link">
                  model routing with Fable 5
                </Link>
                . If you&apos;ve measured Orchestrator against Neon on the same commit, I&apos;d like
                to see the numbers: I&apos;m{" "}
                <a href="https://x.com/avi_sangle" className="project-link">
                  @avi_sangle
                </a>{" "}
                on X.
              </p>
              <p className="text-muted-foreground">
                Sources:{" "}
                <a href={AG_MODELS} className="project-link">
                  Antigravity model docs
                </a>
                ,{" "}
                <a href={LAUNCH} className="project-link">
                  Google launch post
                </a>
                ,{" "}
                <a href={MODEL_CARD} className="project-link">
                  Helium model card
                </a>
                ,{" "}
                <a href={AA} className="project-link">
                  Artificial Analysis
                </a>
                ,{" "}
                <a href={VALS} className="project-link">
                  Vals AI
                </a>
                ,{" "}
                <a href={FOLKBENCH} className="project-link">
                  Folkbench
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
