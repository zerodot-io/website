export type SiloLink = {
	label: string;
	to: string;
	params?: Record<string, string>;
	note?: string;
};

/** Editorial overview copy for each indexable `/nodes/topic/$topic` hub. */
export const TOPIC_INTROS: Record<string, string> = {
	trigger:
		"Built-in trigger nodes start workflows from incoming webhooks, cron schedules, HTTP polling, or manual runs on your own server.",
	logic:
		"Branching, condition checks, switch routing, and schema validation nodes built directly into zerodot.",
	flow: "Loops, delays, sub-workflows, and error handling steps to control how workflows execute.",
	data: "Transform, filter, merge, map, and parse JSON, dates, and text without external packages.",
	file: "Read, write, parse, and convert files, CSVs, PDFs, images, and cloud storage objects inside self-hosted workflows.",
	table:
		"Create, query, and update persistent built-in data tables without configuring an external database.",
	other:
		"Core utility steps including HTTP requests, sandboxed JavaScript execution, email sending, and workflow helpers.",
	ai: "Self-hosted AI agent, LLM chat model, embedding, vector store, MCP tool, and media generation nodes you install on demand.",
	analytics:
		"Connect PostHog, Mixpanel, DataForSEO, Google Analytics, and product telemetry sources to automated pipelines.",
	cms: "Automate content publishing and updates across Ghost, WordPress, Contentful, Strapi, and headless CMS platforms.",
	commerce:
		"Process orders, products, invoices, and webhooks for Stripe, Shopify, Lemon Squeezy, and e-commerce backends.",
	communication:
		"Send alerts, bot commands, and team updates across Slack, Discord, Telegram, Microsoft Teams, and Twilio.",
	crm: "Sync leads, deals, contacts, and lifecycle events with HubSpot, Pipedrive, Salesforce, and CRM systems.",
	database:
		"Query, insert, and manage records in Postgres, MySQL, MongoDB, Redis, Supabase, and vector databases.",
	developer:
		"Automate GitHub, GitLab, Linear, Jira, SSH servers, MCP servers, and developer tooling workflows.",
	email:
		"Send transactional emails, manage newsletters, and automate campaigns via SMTP, Resend, Mailgun, Mailchimp, and Beehiiv.",
	marketing:
		"Connect SEO, campaign, lead capture, and attribution workflows across marketing and analytics platforms.",
	media:
		"Generate, resize, edit, and process images, audio, and video files directly inside automated pipelines.",
	productivity:
		"Sync tasks, spreadsheets, documents, and calendars across Notion, Google Sheets, Airtable, Linear, and Google Drive.",
	social:
		"Schedule posts, fetch feeds, and automate publishing across Buffer, Hootsuite, Meta, X, and social channels.",
};

const DOC_GROUP_LINKS: Record<string, SiloLink[]> = {
	"Start here": [
		{
			label: "Browse all 177 nodes",
			to: "/nodes",
			note: "See the 42 built-in nodes and 54 installable packages.",
		},
		{
			label: "Compare alternatives",
			to: "/alternatives",
			note: "See how zerodot compares to n8n, Zapier, Windmill, and Activepieces.",
		},
		{
			label: "1 vCPU server benchmark",
			to: "/benchmark",
			note: "Throughput, cold start, and memory numbers on small hardware.",
		},
	],
	Guides: [
		{
			label: "Explore all nodes",
			to: "/nodes",
			note: "Inspect inputs, outputs, options, and credentials for every node.",
		},
		{
			label: "AI & MCP nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "ai" },
			note: "Run AI agents, models, embeddings, and MCP tools.",
		},
		{
			label: "Triggers",
			to: "/nodes/topic/$topic",
			params: { topic: "trigger" },
			note: "Start workflows from webhooks, cron schedules, and polling.",
		},
	],
	"Self-hosting": [
		{
			label: "1 vCPU server benchmark",
			to: "/benchmark",
			note: "Measured RAM, CPU, cold start, and webhook throughput on a small VPS.",
		},
		{
			label: "Pricing and AGPL license",
			to: "/pricing",
			note: "Free under AGPL-3.0; commercial licenses when keeping changes private.",
		},
		{
			label: "Self-hosted alternatives",
			to: "/alternatives",
			note: "Compare self-hosting requirements against n8n, Windmill, and Activepieces.",
		},
	],
	API: [
		{
			label: "Developer nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "developer" },
			note: "GitHub, SSH, MCP, and developer integrations.",
		},
		{
			label: "Trigger nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "trigger" },
			note: "Webhook and HTTP trigger specifications.",
		},
		{
			label: "Pricing and commercial use",
			to: "/pricing",
			note: "Licensing rules when embedding zerodot in products or APIs.",
		},
	],
	"Build nodes": [
		{
			label: "Node catalog",
			to: "/nodes",
			note: "Explore the 54 official packages built with the zerodot Node SDK.",
		},
		{
			label: "Database nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "database" },
			note: "Examples of credential-backed database packages.",
		},
		{
			label: "Commercial & OEM licensing",
			to: "/pricing",
			note: "Licensing details for redistributing or selling custom integrations.",
		},
	],
	Reference: [
		{
			label: "Browse all nodes",
			to: "/nodes",
			note: "Full catalog of built-in and add-on nodes.",
		},
		{
			label: "1 vCPU server benchmark",
			to: "/benchmark",
			note: "Performance characteristics under single-box load.",
		},
		{
			label: "Commercial license",
			to: "/pricing",
			note: "AGPL-3.0 and commercial license details.",
		},
	],
};

const DOC_SLUG_OVERRIDES: Record<string, SiloLink[]> = {
	"build-with-ai": [
		{
			label: "AI & Agent nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "ai" },
			note: "34 AI agent, model, embedding, and vector store nodes.",
		},
		{
			label: "AI Agent node",
			to: "/nodes/$slug",
			params: { slug: "agent-run" },
			note: "An agent that calls tools, memory, and chat models.",
		},
		{
			label: "Compare with n8n",
			to: "/alternatives/$slug",
			params: { slug: "n8n" },
			note: "How zerodot AI and MCP workflows compare to n8n.",
		},
	],
	triggers: [
		{
			label: "Trigger nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "trigger" },
			note: "Webhook, Cron, HTTP Poll, and Manual trigger nodes.",
		},
		{
			label: "Webhook node",
			to: "/nodes/$slug",
			params: { slug: "trigger-webhook" },
			note: "Configuration options and ports for incoming webhooks.",
		},
		{
			label: "Webhook benchmark",
			to: "/benchmark",
			note: "3.5x the webhook throughput of n8n on 1 vCPU.",
		},
	],
	"use-core-nodes": [
		{
			label: "HTTP Request node",
			to: "/nodes/$slug",
			params: { slug: "http-request" },
			note: "Call external REST and GraphQL APIs.",
		},
		{
			label: "JavaScript Code node",
			to: "/nodes/$slug",
			params: { slug: "code-js" },
			note: "Run custom JavaScript transforms inside workflows.",
		},
		{
			label: "All node topics",
			to: "/nodes",
			note: "Browse every built-in and installable node.",
		},
	],
	databases: [
		{
			label: "Database nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "database" },
			note: "Postgres, MySQL, MongoDB, Redis, and vector store integrations.",
		},
		{
			label: "Postgres node",
			to: "/nodes/$slug",
			params: { slug: "postgres-database" },
			note: "Run queries, inserts, and pgvector lookups.",
		},
		{
			label: "Server benchmark",
			to: "/benchmark",
			note: "Memory and latency footprint with Postgres and Valkey.",
		},
	],
	"data-tables": [
		{
			label: "Table nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "table" },
			note: "Read, insert, update, and delete built-in table rows.",
		},
		{
			label: "Data nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "data" },
			note: "Transform and filter structured records.",
		},
		{
			label: "Installable database packages",
			to: "/nodes/topic/$topic",
			params: { topic: "database" },
			note: "Connect external Postgres, MySQL, or Redis instances.",
		},
	],
};

/** Contextual cross-SILO links shown at the bottom of doc pages. */
export function docSiloLinks(slug: string, group: string): SiloLink[] {
	return (
		DOC_SLUG_OVERRIDES[slug] ??
		DOC_GROUP_LINKS[group] ??
		DOC_GROUP_LINKS["Start here"]
	);
}

const TOPIC_DOC_MAP: Record<string, SiloLink[]> = {
	trigger: [
		{
			label: "Triggers guide",
			to: "/docs/$slug",
			params: { slug: "triggers" },
			note: "Webhooks, cron schedules, and polling setup.",
		},
		{
			label: "Webhook benchmark",
			to: "/benchmark",
			note: "14 ms median webhook reply on a 1 vCPU server.",
		},
	],
	ai: [
		{
			label: "Build with AI & MCP",
			to: "/docs/$slug",
			params: { slug: "build-with-ai" },
			note: "Use AI chat and connect MCP clients to zerodot.",
		},
		{
			label: "Install node packages",
			to: "/docs/$slug",
			params: { slug: "install-node-packages" },
			note: "Add @zerodot/ai-agent without restarting.",
		},
	],
	database: [
		{
			label: "Use credentials",
			to: "/docs/$slug",
			params: { slug: "use-credentials" },
			note: "Store encrypted database connection strings safely.",
		},
		{
			label: "Databases setup",
			to: "/docs/$slug",
			params: { slug: "databases" },
			note: "How zerodot manages Postgres and Valkey.",
		},
	],
	table: [
		{
			label: "Data tables guide",
			to: "/docs/$slug",
			params: { slug: "data-tables" },
			note: "Store and query structured rows inside zerodot.",
		},
		{
			label: "Use core nodes",
			to: "/docs/$slug",
			params: { slug: "use-core-nodes" },
			note: "Walkthrough of all 42 built-in steps.",
		},
	],
};

/** Cross-SILO links shown on `/nodes/topic/$topic` pages. */
export function topicSiloLinks(
	topicId: string,
	isCoreTopic: boolean,
): SiloLink[] {
	const specific = TOPIC_DOC_MAP[topicId] ?? [
		{
			label: isCoreTopic ? "Use core nodes" : "Install node packages",
			to: "/docs/$slug",
			params: {
				slug: isCoreTopic ? "use-core-nodes" : "install-node-packages",
			},
			note: isCoreTopic
				? "Guide to all 42 built-in core steps."
				: "Install, update, and manage add-on node packages.",
		},
		{
			label: "Use credentials",
			to: "/docs/$slug",
			params: { slug: "use-credentials" },
			note: "Encrypted API keys and OAuth2 logins.",
		},
	];
	return [
		...specific,
		{
			label: "Quick start",
			to: "/docs/$slug",
			params: { slug: "quick-start" },
			note: "Run zerodot locally or on a server with Docker Compose.",
		},
		{
			label: "Compare alternatives",
			to: "/alternatives",
			note: "See how zerodot compares to n8n, Zapier, Windmill, and Activepieces.",
		},
	];
}
