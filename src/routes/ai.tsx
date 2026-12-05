import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ChevronRight, Copy, Plug, ShieldCheck } from "lucide-react";
import { MotionConfig } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { AgentPlayground } from "#/components/AgentPlayground";
import aiCss from "#/components/ai.css?url";
import { CompareTable } from "#/components/CompareTable";
import { Grid } from "#/components/NodeCard";
import { SiteFooter, SiteNav } from "#/components/Site";
import {
	AI_DESCRIPTION,
	AI_FAQ,
	AI_TITLE,
	COMPARISON_ROWS,
	getFeaturedNodes,
	HIGHLIGHTS,
	MCP_COUNTS,
	MCP_SNIPPETS,
	type McpTab,
	MODEL_PROVIDER_GROUPS,
} from "#/lib/ai-data";
import {
	absoluteUrl,
	breadcrumbJsonLd,
	faqJsonLd,
	jsonLd,
	ORG_ID,
	SOFTWARE_ID,
	schemaGraph,
	seoHead,
	softwareJsonLd,
	techArticleJsonLd,
	WEBSITE_ID,
} from "#/lib/seo";

const AI_PATH = "/ai";
const AI_URL = absoluteUrl(AI_PATH);
const AI_SOFTWARE_ID = `${AI_URL}#software`;
const AI_WEBPAGE_ID = `${AI_URL}#webpage`;
const AI_BREADCRUMB_ID = `${AI_URL}#breadcrumb`;

const AI_GRAPH = schemaGraph([
	{
		"@type": "WebPage",
		"@id": AI_WEBPAGE_ID,
		url: AI_URL,
		name: AI_TITLE,
		description: AI_DESCRIPTION,
		isPartOf: { "@id": WEBSITE_ID },
		about: { "@id": AI_SOFTWARE_ID },
		breadcrumb: { "@id": AI_BREADCRUMB_ID },
		inLanguage: "en-US",
	},
	{
		...breadcrumbJsonLd([
			{ name: "Home", path: "/" },
			{ name: "AI", path: AI_PATH },
		]),
		"@id": AI_BREADCRUMB_ID,
	},
	{
		...softwareJsonLd,
		"@id": AI_SOFTWARE_ID,
		name: "zerodot AI & MCP",
		url: AI_URL,
		description: AI_DESCRIPTION,
		applicationCategory: "DeveloperApplication",
		applicationSubCategory: "Self-hosted AI agent and workflow automation",
		softwareRequirements:
			"Docker or Linux (Ubuntu, Debian, Fedora, RHEL, Arch)",
		isPartOf: { "@id": SOFTWARE_ID },
		featureList: [
			"Tool-calling AI Agent node with up to 3 concurrent tool executions per step",
			"13 LLM providers including OpenAI, Anthropic, Gemini, and local Ollama",
			"5 memory backends: Simple Memory, Data Table Memory, Postgres, Mem0, Supermemory",
			"pgvector RAG pipeline with loaders, splitters, 8 embeddings, and Cohere reranker",
			"Two-way Model Context Protocol (MCP): 32 built-in /mcp tools and MCP Client Tool",
			"AES-256-GCM encrypted API keys and sandboxed JavaScript Code Tool",
		],
	},
	techArticleJsonLd({
		headline: "Build self-hosted, tool-calling AI agents with zerodot",
		description: AI_DESCRIPTION,
		path: AI_PATH,
		datePublished: "2026-12-05",
		dateModified: "2026-12-05",
		keywords: [
			"build AI agents",
			"self-hosted AI agent",
			"Flowise alternative",
			"Ollama pgvector RAG",
			"Mem0 Supermemory agent",
			"MCP workflow automation",
		],
		about: [
			{ "@type": "Thing", name: "AI Agent" },
			{ "@type": "Thing", name: "Model Context Protocol" },
			{ "@type": "Thing", name: "Retrieval-Augmented Generation" },
		],
		mentions: [
			{ "@type": "SoftwareApplication", name: "Ollama" },
			{ "@type": "SoftwareApplication", name: "PostgreSQL pgvector" },
			{ "@type": "SoftwareApplication", name: "Mem0" },
			{ "@type": "SoftwareApplication", name: "Supermemory" },
			{ "@type": "SoftwareApplication", name: "Claude Code" },
			{ "@type": "SoftwareApplication", name: "Cursor" },
		],
		author: { "@id": ORG_ID },
	} as Parameters<typeof techArticleJsonLd>[0]),
	faqJsonLd(AI_FAQ),
]);

export const Route = createFileRoute("/ai")({
	head: () => ({
		...seoHead({
			title: AI_TITLE,
			description: AI_DESCRIPTION,
			path: AI_PATH,
		}),
		links: [{ rel: "stylesheet", href: aiCss }],
		scripts: [jsonLd(AI_GRAPH)],
	}),
	component: AiPage,
});

function CopyButton({ text }: { text: string }) {
	const [copied, setCopied] = useState(false);
	const timer = useRef<number | undefined>(undefined);

	useEffect(() => () => window.clearTimeout(timer.current), []);

	async function copy() {
		try {
			await navigator.clipboard.writeText(text);
		} catch {
			return;
		}
		setCopied(true);
		window.clearTimeout(timer.current);
		timer.current = window.setTimeout(() => setCopied(false), 1600);
	}

	return (
		<button
			type="button"
			className="ai-term-copy"
			data-copied={copied ? "true" : undefined}
			onClick={copy}
		>
			<span className="ai-copy-icons" aria-hidden="true">
				<Copy size={14} strokeWidth={2} />
				<Check size={14} strokeWidth={2.5} />
			</span>
			<span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
		</button>
	);
}

function AiPage() {
	const [mcpTab, setMcpTab] = useState<McpTab>("claude");
	const activeSnippet = MCP_SNIPPETS[mcpTab];
	const featuredNodes = getFeaturedNodes();

	return (
		<MotionConfig reducedMotion="user">
			<div className="ai-shell">
				<div className="page wide">
					<SiteNav />

					<header className="ai-hero">
						<h1>Build AI agents on your own server.</h1>
						<p>
							13 LLM providers, 5 memory backends, pgvector RAG, and two-way{" "}
							<code>/mcp</code>—with $0 per-run markup.
						</p>
						<div className="actions">
							<Link
								className="btn btn-primary btn-pill"
								to="/docs/$slug"
								params={{ slug: "build-with-ai" }}
							>
								Build with AI docs
								<ChevronRight aria-hidden strokeWidth={2} />
							</Link>
							<Link
								className="link-arrow"
								to="/nodes/topic/$topic"
								params={{ topic: "ai" }}
							>
								Explore 41 AI nodes
								<ChevronRight aria-hidden strokeWidth={2} />
							</Link>
						</div>
					</header>

					<AgentPlayground />

					<dl className="ai-stats">
						{HIGHLIGHTS.map(([value, label]) => (
							<div key={label}>
								<dt>{value}</dt>
								<dd>{label}</dd>
							</div>
						))}
					</dl>
				</div>

				<main className="page wide ai-main">
					<section className="ai-band" aria-labelledby="models-heading">
						<div className="ai-band-head">
							<h2 id="models-heading">13 models &amp; local Ollama</h2>
							<span>
								Bring your own encrypted keys (AES-256-GCM) or run locally at $0
								per token.
							</span>
						</div>

						<div className="ai-providers">
							{MODEL_PROVIDER_GROUPS.map((section) => (
								<div key={section.group} className="ai-provider-group">
									<h3>{section.group}</h3>
									<div className="ai-provider-list">
										{section.providers.map((provider) => (
											<Link
												key={provider.name}
												to="/nodes/$slug"
												params={{ slug: provider.slug }}
												className="ai-provider-pill"
											>
												<span className="ai-provider-badge" aria-hidden="true">
													{provider.logo ? (
														<img
															src={provider.logo}
															alt=""
															width={16}
															height={16}
														/>
													) : (
														<Plug size={15} strokeWidth={1.75} />
													)}
												</span>
												<span>{provider.name}</span>
											</Link>
										))}
									</div>
								</div>
							))}
						</div>
					</section>

					<section className="ai-band" aria-labelledby="mcp-heading">
						<div className="ai-band-head">
							<h2 id="mcp-heading">Drive it from Claude Code or Cursor</h2>
							<span>
								Connect to <code>/mcp</code> to create drafts, run{" "}
								<code>test_workflow</code>, and inspect <code>get_run</code>.
							</span>
						</div>

						<div className="ai-mcp-split">
							<div className="ai-term">
								<div className="ai-term-top">
									<span className="app-dots" aria-hidden="true">
										<i />
										<i />
										<i />
									</span>
									<b>{activeSnippet.title}</b>
									<CopyButton text={activeSnippet.code} />
								</div>
								<div className="ai-term-tabs">
									<fieldset className="billing" aria-label="MCP client setup">
										<legend className="sr-only">MCP client setup</legend>
										{(Object.keys(MCP_SNIPPETS) as McpTab[]).map((key) => (
											<button
												key={key}
												type="button"
												aria-pressed={mcpTab === key}
												onClick={() => setMcpTab(key)}
											>
												{MCP_SNIPPETS[key].label}
											</button>
										))}
									</fieldset>
								</div>
								<pre className="ai-code" key={mcpTab}>
									<code>{activeSnippet.code}</code>
								</pre>
							</div>

							<dl className="ai-mcp-trace">
								{MCP_COUNTS.map((item) => (
									<div key={item.label}>
										<dt>{item.count}</dt>
										<dd>
											<b>{item.label}</b>
											<span>{item.note}</span>
										</dd>
									</div>
								))}
							</dl>
						</div>
					</section>

					<section className="ai-band" aria-labelledby="nodes-heading">
						<div className="ai-band-head">
							<h2 id="nodes-heading">Core AI, memory &amp; MCP nodes</h2>
							<Link
								className="link-arrow"
								to="/nodes/topic/$topic"
								params={{ topic: "ai" }}
							>
								All 41 AI nodes
								<ChevronRight aria-hidden strokeWidth={2} />
							</Link>
						</div>
						<Grid list={featuredNodes} />
					</section>

					<section className="ai-band" aria-labelledby="compare-heading">
						<div className="ai-band-head">
							<h2 id="compare-heading">Compare AI agent stacks</h2>
						</div>
						<CompareTable
							firstColLabel="Criterion"
							columns={[
								{ key: "zerodot", label: "zerodot", isUs: true },
								{ key: "flowise", label: "Flowise" },
								{ key: "n8n", label: "n8n" },
								{ key: "dify", label: "Dify" },
								{ key: "cloud", label: "Cloud Agents" },
							]}
							rows={COMPARISON_ROWS.map((row) => ({
								key: row.criterion,
								label: row.criterion,
								cells: row,
							}))}
						/>
					</section>

					<section className="ai-band" aria-labelledby="faq-heading">
						<div className="ai-band-head">
							<h2 id="faq-heading">Questions</h2>
						</div>
						<div className="compare-faq">
							{AI_FAQ.map((item) => (
								<details key={item.q}>
									<summary>{item.q}</summary>
									<p>{item.a}</p>
								</details>
							))}
						</div>
					</section>

					<section className="ai-band" aria-labelledby="guides-heading">
						<div className="ai-band-head">
							<h2 id="guides-heading">Guides &amp; comparisons</h2>
						</div>
						<div className="compare-cards">
							<Link
								to="/docs/$slug"
								params={{ slug: "build-with-ai" }}
								className="compare-card"
							>
								<span className="compare-card-head">
									<b>Build with AI &amp; MCP guide</b>
									<ChevronRight aria-hidden strokeWidth={2} />
								</span>
								<p>
									Configure AI provider keys, use the in-app chat builder, and
									connect Claude Code or Cursor over /mcp.
								</p>
							</Link>
							<Link
								to="/alternatives/$slug"
								params={{ slug: "flowise" }}
								className="compare-card"
							>
								<span className="compare-card-head">
									<b>zerodot vs Flowise</b>
									<ChevronRight aria-hidden strokeWidth={2} />
								</span>
								<p>
									Moving off archived Flowise? Compare visual agent nodes, RAG,
									triggers, and active AGPL-3.0 maintenance.
								</p>
							</Link>
							<Link
								to="/alternatives/$slug"
								params={{ slug: "dify" }}
								className="compare-card"
							>
								<span className="compare-card-head">
									<b>zerodot vs Dify</b>
									<ChevronRight aria-hidden strokeWidth={2} />
								</span>
								<p>
									LLM app studio vs lightweight workflow and agent automation,
									AGPL-3.0 vs Modified Apache 2.0.
								</p>
							</Link>
							<Link
								to="/alternatives/$slug"
								params={{ slug: "n8n" }}
								className="compare-card"
							>
								<span className="compare-card-head">
									<b>zerodot vs n8n</b>
									<ChevronRight aria-hidden strokeWidth={2} />
								</span>
								<p>
									Compare AGPL-3.0 vs Sustainable Use License, telemetry, 1 vCPU
									benchmark numbers, and n8n workflow import.
								</p>
							</Link>
						</div>
					</section>

					<section className="ai-cta-band" aria-labelledby="ai-cta">
						<div>
							<h2 id="ai-cta">Run AI agents on your own server.</h2>
							<p>
								Deploy zerodot in one command, install{" "}
								<code>@zerodot/ai-agent</code>, and keep your models, memory,
								and keys under your control.
							</p>
						</div>
						<div className="actions">
							<Link
								className="btn btn-primary btn-pill"
								to="/docs/$slug"
								params={{ slug: "quick-start" }}
							>
								<ShieldCheck aria-hidden size={17} strokeWidth={2} />
								Quick start
							</Link>
							<Link
								className="link-arrow"
								to="/nodes/topic/$topic"
								params={{ topic: "ai" }}
							>
								Browse all 41 AI nodes
								<ChevronRight aria-hidden strokeWidth={2} />
							</Link>
						</div>
					</section>
				</main>

				<div className="page wide">
					<SiteFooter />
				</div>
			</div>
		</MotionConfig>
	);
}
