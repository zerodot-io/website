import { allNodes, type NodeEntry, nodes, packages } from "#/lib/nodes";

export type SiloLink = {
	label: string;
	to: string;
	params?: Record<string, string>;
	note?: string;
};

const totalNodeCount = allNodes.length;
const coreNodeCount = nodes.length;
const packageCount = packages.length;
const addonNodeCount = totalNodeCount - coreNodeCount;
const aiNodeCount = packages
	.filter((pkg) => pkg.categories.includes("ai"))
	.reduce((sum, pkg) => sum + pkg.nodes.length, 0);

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
		"Core utility steps including HTTP requests, sandboxed JavaScript execution, RSS feeds, and workflow helpers.",
	ai: "Self-hosted AI agent, LLM chat model, embedding, vector store, MCP tool, and media generation nodes you install on demand.",
	analytics:
		"Connect PostHog, Mixpanel, DataForSEO, Google Analytics, and product telemetry sources to automated pipelines.",
	cms: "Automate content publishing and updates across Ghost, WordPress, Contentful, Strapi, and headless CMS platforms.",
	commerce:
		"Process orders, products, invoices, and webhooks for Stripe, Shopify, WooCommerce, and e-commerce backends.",
	communication:
		"Send alerts, bot commands, and team updates across Slack, Discord, Telegram, WhatsApp, and Twilio.",
	crm: "Sync leads, deals, contacts, and lifecycle events with HubSpot and CRM pipelines.",
	database:
		"Query, insert, and manage records in Postgres, MySQL, MongoDB, Redis, and vector databases.",
	developer:
		"Automate GitHub, Linear, SSH servers, MCP servers, and developer tooling workflows.",
	email:
		"Send transactional emails, manage newsletters, and automate campaigns via SMTP, Resend, Mailgun, Mailchimp, Gmail, and Beehiiv.",
	marketing:
		"Connect SEO, campaign, lead capture, and attribution workflows across marketing and analytics platforms.",
	media:
		"Generate, resize, edit, and process images and media files directly inside automated pipelines.",
	productivity:
		"Sync tasks, spreadsheets, documents, and calendars across Notion, Google Sheets, Google Calendar, Google Drive, Linear, and Nextcloud.",
	social:
		"Schedule posts, fetch feeds, and automate publishing across Buffer, Hootsuite, Meta, and social channels.",
};

const DOC_GROUP_LINKS: Record<string, SiloLink[]> = {
	"Start here": [
		{
			label: `Browse all ${totalNodeCount} nodes`,
			to: "/nodes",
			note: `See the ${coreNodeCount} built-in nodes and ${packageCount} installable packages.`,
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
			label: "AI & MCP overview",
			to: "/ai",
			note: "Build tool-calling AI agents with Ollama, pgvector, Mem0, and /mcp.",
		},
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
			label: "Trigger nodes",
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
			note: `Explore the ${packageCount} official packages built with the zerodot Node SDK.`,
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

const PROXY_SILO: SiloLink[] = [
	{
		label: "Install on a server",
		to: "/docs/$slug",
		params: { slug: "install" },
		note: "Run the automated Linux installer with HTTPS setup.",
	},
	{
		label: "Server requirements",
		to: "/docs/$slug",
		params: { slug: "requirements" },
		note: "Ports, DNS, operating systems, and hardware sizing.",
	},
	{
		label: "Trigger & webhook nodes",
		to: "/nodes/topic/$topic",
		params: { topic: "trigger" },
		note: "Incoming webhooks that depend on your public HTTPS URL.",
	},
];

const DOC_SLUG_OVERRIDES: Record<string, SiloLink[]> = {
	"quick-start": [
		{
			label: "Install on a server",
			to: "/docs/$slug",
			params: { slug: "install" },
			note: "Deploy zerodot to Linux with HTTPS in one command.",
		},
		{
			label: `Explore all ${totalNodeCount} nodes`,
			to: "/nodes",
			note: `${coreNodeCount} built-in nodes and ${addonNodeCount} installable add-ons.`,
		},
		{
			label: "Compare with n8n & Zapier",
			to: "/alternatives",
			note: "See licensing, telemetry, and execution meter differences.",
		},
	],
	install: [
		{
			label: "1 vCPU server benchmark",
			to: "/benchmark",
			note: "308 MB idle RAM and 8.9 s cold start on a 1 vCPU VPS.",
		},
		{
			label: "Server requirements",
			to: "/docs/$slug",
			params: { slug: "requirements" },
			note: "Supported Linux distros, RAM, ports, and domain options.",
		},
		{
			label: "Compare self-hosted tools",
			to: "/alternatives",
			note: "Compare setup, footprint, and license against n8n and Windmill.",
		},
	],
	requirements: [
		{
			label: "1 vCPU server benchmark",
			to: "/benchmark",
			note: "Real CPU, RAM, and swap numbers on a 1 vCPU, 1.9 GB server.",
		},
		{
			label: "Install on a server",
			to: "/docs/$slug",
			params: { slug: "install" },
			note: "One-command Linux setup with Docker or native systemd.",
		},
		{
			label: "Pricing and AGPL license",
			to: "/pricing",
			note: "Free Community Edition vs commercial licenses.",
		},
	],
	"build-with-ai": [
		{
			label: "AI & MCP overview",
			to: "/ai",
			note: "Workflows, 5 memory backends, Ollama, pgvector RAG, and /mcp.",
		},
		{
			label: "AI & Agent nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "ai" },
			note: `${aiNodeCount} AI agent, model, embedding, and vector store nodes.`,
		},
		{
			label: "AI Agent node",
			to: "/nodes/$slug",
			params: { slug: "agent-run" },
			note: "An agent that calls tools, memory, and chat models.",
		},
		{
			label: "zerodot vs Flowise",
			to: "/alternatives/$slug",
			params: { slug: "flowise" },
			note: "Compare active AGPL-3.0 AI agents against archived Flowise.",
		},
	],
	triggers: [
		{
			label: "Trigger nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "trigger" },
			note: "Built-in triggers plus app webhooks and polling triggers.",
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
	webhooks: [
		{
			label: "Webhook node reference",
			to: "/nodes/$slug",
			params: { slug: "trigger-webhook" },
			note: "Inspect Webhook node fields, auth options, and ports.",
		},
		{
			label: "Trigger nodes hub",
			to: "/nodes/topic/$topic",
			params: { topic: "trigger" },
			note: "Browse built-in and app-specific webhook triggers.",
		},
		{
			label: "1 vCPU webhook benchmark",
			to: "/benchmark",
			note: "14.3 ms median webhook echo latency on small hardware.",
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
			label: "Data transformation nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "data" },
			note: "Filter, sort, merge, and map items without add-ons.",
		},
	],
	"core-nodes": [
		{
			label: "JavaScript Code node",
			to: "/nodes/$slug",
			params: { slug: "code-js" },
			note: "Sandboxed JS execution options, inputs, and outputs.",
		},
		{
			label: "Flow control nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "flow" },
			note: "Loops, delays, sub-workflows, and error handling.",
		},
		{
			label: "File nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "file" },
			note: "CSV, PDF, disk, archive, and cloud storage nodes.",
		},
	],
	"use-credentials": [
		{
			label: "Database nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "database" },
			note: "Postgres, MySQL, MongoDB, and Redis credentialed nodes.",
		},
		{
			label: "Productivity & OAuth2 nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "productivity" },
			note: "Google Sheets, Google Drive, Notion, and Linear nodes.",
		},
		{
			label: "Credentials API",
			to: "/docs/$slug",
			params: { slug: "api-credentials" },
			note: "Manage saved credentials programmatically via REST.",
		},
	],
	credentials: [
		{
			label: "Use credentials guide",
			to: "/docs/$slug",
			params: { slug: "use-credentials" },
			note: "Add, test, and connect OAuth2 accounts in the editor.",
		},
		{
			label: "Configuration reference",
			to: "/docs/$slug",
			params: { slug: "configuration" },
			note: "Secret encryption key and OAuth redirect environment variables.",
		},
		{
			label: "Email & SMTP nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "email" },
			note: "Connect SMTP, Resend, Mailgun, Gmail, and newsletter tools.",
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
			params: { slug: "postgres" },
			note: "Run queries, inserts, and pgvector lookups.",
		},
		{
			label: "Server benchmark",
			to: "/benchmark",
			note: "Memory and latency footprint with Postgres and Valkey.",
		},
	],
	"database-on-host": [
		{
			label: "Databases setup",
			to: "/docs/$slug",
			params: { slug: "databases" },
			note: "Choose between containers, host packages, or managed services.",
		},
		{
			label: "Back up and move",
			to: "/docs/$slug",
			params: { slug: "backup-and-move" },
			note: "Dump, restore, and migrate your zerodot database.",
		},
		{
			label: "Database nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "database" },
			note: "Connect workflows to external Postgres, MySQL, or Redis.",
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
			label: "Data tables API",
			to: "/docs/$slug",
			params: { slug: "api-data-tables" },
			note: "Read and write built-in table rows over HTTP.",
		},
	],
	"install-node-packages": [
		{
			label: "Browse all node packages",
			to: "/nodes",
			note: `${packageCount} official packages with ${addonNodeCount} add-on nodes.`,
		},
		{
			label: "AI & Agent nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "ai" },
			note: "Install @zerodot/ai-agent and LLM provider nodes.",
		},
		{
			label: "Create a node package",
			to: "/docs/$slug",
			params: { slug: "create-node-package" },
			note: "Build and test your own custom node package.",
		},
	],
	"node-packages": [
		{
			label: "Install node packages",
			to: "/docs/$slug",
			params: { slug: "install-node-packages" },
			note: "Add, update, and remove packages from System > Nodes.",
		},
		{
			label: "Browse all packages",
			to: "/nodes",
			note: `Search all ${packageCount} packages across 14 service categories.`,
		},
		{
			label: "Node SDK reference",
			to: "/docs/$slug",
			params: { slug: "node-sdk" },
			note: "How package execution, polling triggers, and webhooks work.",
		},
	],
	cli: [
		{
			label: "Back up and move",
			to: "/docs/$slug",
			params: { slug: "backup-and-move" },
			note: "Create and restore database and secret backups.",
		},
		{
			label: "Configuration reference",
			to: "/docs/$slug",
			params: { slug: "configuration" },
			note: "Inspect and update settings with zerodot config.",
		},
		{
			label: "Troubleshooting",
			to: "/docs/$slug",
			params: { slug: "troubleshooting" },
			note: "Logs, health checks, and recovering failed services.",
		},
	],
	scaling: [
		{
			label: "1 vCPU server benchmark",
			to: "/benchmark",
			note: "Baseline single-server throughput, latency, and RAM.",
		},
		{
			label: "File & S3 storage nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "file" },
			note: "Offload large binary payloads to S3-compatible storage.",
		},
		{
			label: "Databases setup",
			to: "/docs/$slug",
			params: { slug: "databases" },
			note: "Configure Postgres and Valkey for multi-worker setups.",
		},
	],
	api: [
		{
			label: "API keys",
			to: "/docs/$slug",
			params: { slug: "api-keys" },
			note: "Create scoped keys for REST API and MCP clients.",
		},
		{
			label: "Run workflows via API",
			to: "/docs/$slug",
			params: { slug: "api-run-workflows" },
			note: "Trigger runs and stream or poll execution results.",
		},
		{
			label: "Developer nodes",
			to: "/nodes/topic/$topic",
			params: { topic: "developer" },
			note: "GitHub, Linear, SSH, and MCP workflow nodes.",
		},
	],
	"api-keys": [
		{
			label: "Build with AI & MCP",
			to: "/docs/$slug",
			params: { slug: "build-with-ai" },
			note: "Connect Claude, Cursor, or MCP clients with your API key.",
		},
		{
			label: "HTTP Request node",
			to: "/nodes/$slug",
			params: { slug: "http-request" },
			note: "Call external REST APIs from inside workflows.",
		},
		{
			label: "Pricing and commercial use",
			to: "/pricing",
			note: "Licensing rules when integrating zerodot into products.",
		},
	],
	"create-node-package": [
		{
			label: "Node SDK reference",
			to: "/docs/$slug",
			params: { slug: "node-sdk" },
			note: "Action, poll, listen, webhook, and credential contracts.",
		},
		{
			label: "Publish a node package",
			to: "/docs/$slug",
			params: { slug: "publish-node-package" },
			note: "Ship to npm and host a community node registry.",
		},
		{
			label: `Explore ${packageCount} existing packages`,
			to: "/nodes",
			note: "See how official packages structure actions and triggers.",
		},
	],
	"proxy-caddy": PROXY_SILO,
	"proxy-nginx": PROXY_SILO,
	"proxy-cloudflare-tunnel": PROXY_SILO,
	"proxy-cloudflare": PROXY_SILO,
	"proxy-other": PROXY_SILO,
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
			label: "Webhooks reference",
			to: "/docs/$slug",
			params: { slug: "webhooks" },
			note: "Test vs production URLs, auth modes, and IP allowlists.",
		},
		{
			label: "Webhook benchmark",
			to: "/benchmark",
			note: "14.3 ms median webhook reply on a 1 vCPU server.",
		},
	],
	logic: [
		{
			label: "Use core nodes",
			to: "/docs/$slug",
			params: { slug: "use-core-nodes" },
			note: `Guide to all ${coreNodeCount} built-in core steps.`,
		},
		{
			label: "Workflow editor",
			to: "/docs/$slug",
			params: { slug: "workflow-editor" },
			note: "Branching, expressions, pinning outputs, and step testing.",
		},
	],
	flow: [
		{
			label: "Workflow editor",
			to: "/docs/$slug",
			params: { slug: "workflow-editor" },
			note: "Loops, sub-workflows, error paths, and execution settings.",
		},
		{
			label: "Runs and insights",
			to: "/docs/$slug",
			params: { slug: "runs-and-insights" },
			note: "Inspect step-by-step runs and retry from a failed node.",
		},
	],
	data: [
		{
			label: "Use core nodes",
			to: "/docs/$slug",
			params: { slug: "use-core-nodes" },
			note: "Filter, merge, sort, and transform items with built-in nodes.",
		},
		{
			label: "Core nodes reference",
			to: "/docs/$slug",
			params: { slug: "core-nodes" },
			note: "Data handling, expressions, and Code sandbox behavior.",
		},
	],
	file: [
		{
			label: "Core nodes reference",
			to: "/docs/$slug",
			params: { slug: "core-nodes" },
			note: "Binary files, disk access, and archive handling.",
		},
		{
			label: "Scale and S3 blob storage",
			to: "/docs/$slug",
			params: { slug: "scaling" },
			note: "Store large workflow files in S3-compatible object storage.",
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
			label: "Data tables API",
			to: "/docs/$slug",
			params: { slug: "api-data-tables" },
			note: "Manage table schemas and rows from external services.",
		},
	],
	other: [
		{
			label: "Core nodes reference",
			to: "/docs/$slug",
			params: { slug: "core-nodes" },
			note: "Sandboxed JavaScript execution, limits, and HTTP requests.",
		},
		{
			label: "1 vCPU transform benchmark",
			to: "/benchmark",
			note: "Measured Code node transform throughput vs n8n and Windmill.",
		},
	],
	ai: [
		{
			label: "AI & MCP overview",
			to: "/ai",
			note: "See how AI agents, local Ollama models, and /mcp work together.",
		},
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
	analytics: [
		{
			label: "Install node packages",
			to: "/docs/$slug",
			params: { slug: "install-node-packages" },
			note: "Install PostHog, Mixpanel, GA4, and DataForSEO packages.",
		},
		{
			label: "Insights & run metrics",
			to: "/docs/$slug",
			params: { slug: "runs-and-insights" },
			note: "Track workflow execution health over 24h to 90 days.",
		},
	],
	cms: [
		{
			label: "Use credentials",
			to: "/docs/$slug",
			params: { slug: "use-credentials" },
			note: "Store encrypted WordPress, Ghost, Contentful, and Strapi keys.",
		},
		{
			label: "Triggers guide",
			to: "/docs/$slug",
			params: { slug: "triggers" },
			note: "Trigger publishing pipelines on content webhooks or schedules.",
		},
	],
	commerce: [
		{
			label: "Webhooks reference",
			to: "/docs/$slug",
			params: { slug: "webhooks" },
			note: "Handle Stripe, Shopify, and WooCommerce order events safely.",
		},
		{
			label: "Runs and retry",
			to: "/docs/$slug",
			params: { slug: "runs-and-insights" },
			note: "Inspect failed order runs and replay from the failing step.",
		},
	],
	communication: [
		{
			label: "Use credentials",
			to: "/docs/$slug",
			params: { slug: "use-credentials" },
			note: "Save bot tokens and OAuth2 logins for Slack, Discord, and Telegram.",
		},
		{
			label: "Triggers guide",
			to: "/docs/$slug",
			params: { slug: "triggers" },
			note: "Start workflows from incoming bot commands and mentions.",
		},
	],
	crm: [
		{
			label: "Use credentials",
			to: "/docs/$slug",
			params: { slug: "use-credentials" },
			note: "Connect HubSpot OAuth2 and private app tokens securely.",
		},
		{
			label: "Compare with Zapier",
			to: "/alternatives/$slug",
			params: { slug: "zapier" },
			note: "Keep customer and CRM data on your own server without task meters.",
		},
	],
	database: [
		{
			label: "AI Agent RAG & memory",
			to: "/ai",
			note: "Use Postgres pgvector and Postgres Chat Memory with AI Agents.",
		},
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
	developer: [
		{
			label: "AI Agents & /mcp server",
			to: "/ai",
			note: "Build and test AI agent workflows with Claude Code or Cursor.",
		},
		{
			label: "REST API & MCP overview",
			to: "/docs/$slug",
			params: { slug: "api" },
			note: "Trigger workflows and inspect runs from CI/CD or external tools.",
		},
		{
			label: "Build a custom node package",
			to: "/docs/$slug",
			params: { slug: "create-node-package" },
			note: "Create your own integrations with the zerodot Node SDK.",
		},
	],
	email: [
		{
			label: "Use credentials",
			to: "/docs/$slug",
			params: { slug: "use-credentials" },
			note: "Store SMTP passwords, Gmail OAuth2, and API keys encrypted.",
		},
		{
			label: "Variables guide",
			to: "/docs/$slug",
			params: { slug: "variables" },
			note: "Share sender addresses and templates across workflows.",
		},
	],
	marketing: [
		{
			label: "Install node packages",
			to: "/docs/$slug",
			params: { slug: "install-node-packages" },
			note: "Install SEO, newsletter, CRM, and attribution packages on demand.",
		},
		{
			label: "Data tables guide",
			to: "/docs/$slug",
			params: { slug: "data-tables" },
			note: "Deduplicate leads and track campaign state inside zerodot.",
		},
	],
	media: [
		{
			label: "Install node packages",
			to: "/docs/$slug",
			params: { slug: "install-node-packages" },
			note: "Add image processing and AI media generation packages.",
		},
		{
			label: "Core nodes reference",
			to: "/docs/$slug",
			params: { slug: "core-nodes" },
			note: "Pass binary image and file payloads between workflow steps.",
		},
	],
	productivity: [
		{
			label: "Use credentials",
			to: "/docs/$slug",
			params: { slug: "use-credentials" },
			note: "Set up OAuth2 for Google Sheets, Drive, Calendar, and Notion.",
		},
		{
			label: "Compare with Zapier",
			to: "/alternatives/$slug",
			params: { slug: "zapier" },
			note: "Self-host spreadsheet and task automations with zero task fees.",
		},
	],
	social: [
		{
			label: "Triggers & schedules",
			to: "/docs/$slug",
			params: { slug: "triggers" },
			note: "Schedule posts and poll RSS or social feeds automatically.",
		},
		{
			label: "Install node packages",
			to: "/docs/$slug",
			params: { slug: "install-node-packages" },
			note: "Install Buffer, Hootsuite, Meta, and social channel packages.",
		},
	],
};

/** Cross-SILO links shown on `/nodes/topic/$topic` pages. */
export function topicSiloLinks(topicId: string): SiloLink[] {
	const specific = TOPIC_DOC_MAP[topicId] ?? TOPIC_DOC_MAP.other;
	const hasBenchmark = specific.some((l) => l.to === "/benchmark");
	const hasAlternatives = specific.some((l) =>
		l.to.startsWith("/alternatives"),
	);
	const links: SiloLink[] = [...specific];

	links.push({
		label: "Quick start",
		to: "/docs/$slug",
		params: { slug: "quick-start" },
		note: "Run zerodot locally or on a server with Docker Compose.",
	});

	if (!hasAlternatives) {
		links.push({
			label: "Compare alternatives",
			to: "/alternatives",
			note: "See how zerodot compares to n8n, Zapier, Windmill, and Activepieces.",
		});
	} else if (!hasBenchmark) {
		links.push({
			label: "1 vCPU server benchmark",
			to: "/benchmark",
			note: "Throughput, latency, cold start, and memory on small hardware.",
		});
	}

	return links;
}

/** Semantic topic adjacency map so every topic hub links to related topics and distributes equity across all 20 topics. */
const TOPIC_ADJACENCY: Record<string, string[]> = {
	trigger: ["flow", "logic", "developer", "commerce", "communication", "other"],
	logic: ["flow", "data", "trigger", "other", "table", "ai"],
	flow: ["logic", "trigger", "data", "other", "developer", "table"],
	data: ["table", "logic", "flow", "file", "other", "database"],
	file: ["media", "productivity", "data", "developer", "table", "database"],
	table: ["data", "database", "logic", "flow", "analytics", "crm"],
	other: ["trigger", "data", "logic", "developer", "ai", "flow"],
	ai: ["developer", "database", "media", "analytics", "communication", "other"],
	analytics: ["marketing", "database", "ai", "table", "commerce", "crm"],
	cms: ["marketing", "social", "email", "media", "productivity", "ai"],
	commerce: ["crm", "email", "communication", "analytics", "database", "trigger"],
	communication: ["email", "productivity", "developer", "commerce", "crm", "ai"],
	crm: ["marketing", "email", "commerce", "communication", "database", "productivity"],
	database: ["table", "ai", "analytics", "data", "developer", "commerce"],
	developer: ["ai", "database", "communication", "file", "productivity", "other"],
	email: ["marketing", "crm", "communication", "cms", "commerce", "productivity"],
	marketing: ["analytics", "email", "social", "crm", "cms", "commerce"],
	media: ["file", "ai", "cms", "social", "marketing", "data"],
	productivity: ["file", "communication", "developer", "email", "crm", "table"],
	social: ["marketing", "cms", "media", "email", "communication", "analytics"],
};

/** Select related topics for a topic page, falling back to balanced rotation across all topics. */
export function relatedTopicsFor<T extends { id: string }>(
	topicId: string,
	allTopics: T[],
	limit = 6,
): T[] {
	const byId = new Map(allTopics.map((t) => [t.id, t]));
	const picked: T[] = [];
	const seen = new Set<string>([topicId]);

	for (const adjId of TOPIC_ADJACENCY[topicId] ?? []) {
		const found = byId.get(adjId);
		if (found && !seen.has(found.id)) {
			seen.add(found.id);
			picked.push(found);
			if (picked.length >= limit) return picked;
		}
	}

	const startIdx = Math.max(
		0,
		allTopics.findIndex((t) => t.id === topicId),
	);
	for (let offset = 1; offset < allTopics.length && picked.length < limit; offset++) {
		const candidate = allTopics[(startIdx + offset) % allTopics.length];
		if (candidate && !seen.has(candidate.id)) {
			seen.add(candidate.id);
			picked.push(candidate);
		}
	}

	return picked;
}

/** Contextual SILO links shown on individual `/nodes/$slug` pages. */
export function nodeSiloLinks(
	node: NodeEntry,
	topicId: string,
	topicTitle: string,
): SiloLink[] {
	const links: SiloLink[] = [];
	const pkgName = node.pkg?.name;

	// 1. Primary guide based on node type, package, or topic
	if (node.type.startsWith("trigger.")) {
		links.push({
			label: "Triggers & webhooks guide",
			to: "/docs/$slug",
			params: { slug: "triggers" },
			note: "Configure webhook URLs, schedules, and polling triggers.",
		});
	} else if (node.type === "code.js" || node.type === "http.request") {
		links.push({
			label: "Core nodes reference",
			to: "/docs/$slug",
			params: { slug: "core-nodes" },
			note: "Sandbox limits, expressions, and HTTP request behavior.",
		});
	} else if (
		topicId === "ai" ||
		pkgName === "@zerodot/ai-agent" ||
		pkgName === "@zerodot/ai" ||
		pkgName === "@zerodot/mcp" ||
		pkgName === "@zerodot/mem0" ||
		pkgName === "@zerodot/supermemory" ||
		pkgName === "@zerodot/higgsfield" ||
		node.type === "postgres.memory" ||
		node.type === "postgres.vectorStore"
	) {
		links.push({
			label: "AI & MCP overview",
			to: "/ai",
			note: "Workflows, 13 LLM providers, 5 memory backends, pgvector RAG, and /mcp.",
		});
		links.push({
			label: "Build with AI & MCP",
			to: "/docs/$slug",
			params: { slug: "build-with-ai" },
			note: "Connect chat models, vector stores, and MCP tool servers.",
		});
	} else if (pkgName === "@zerodot/postgres" || topicId === "database") {
		links.push({
			label: "Databases setup",
			to: "/docs/$slug",
			params: { slug: "databases" },
			note: "Manage Postgres, Valkey, and external database credentials.",
		});
	} else if (topicId === "table") {
		links.push({
			label: "Data tables guide",
			to: "/docs/$slug",
			params: { slug: "data-tables" },
			note: "Create, query, and maintain persistent built-in tables.",
		});
	} else if (node.pkg) {
		links.push({
			label: "Install node packages",
			to: "/docs/$slug",
			params: { slug: "install-node-packages" },
			note: `Add ${node.pkg.label} from System > Nodes without restarting.`,
		});
	} else {
		links.push({
			label: "Use core nodes",
			to: "/docs/$slug",
			params: { slug: "use-core-nodes" },
			note: `Walkthrough of all ${coreNodeCount} built-in workflow steps.`,
		});
	}

	// 2. Topic hub link
	links.push({
		label: `All ${topicTitle} nodes`,
		to: "/nodes/topic/$topic",
		params: { topic: topicId },
		note: TOPIC_INTROS[topicId] ?? `Browse every ${topicTitle.toLowerCase()} node.`,
	});

	// 3. Credentials or Quick Start
	if (node.credentialTypes.length > 0 || node.pkg) {
		links.push({
			label: "Use credentials",
			to: "/docs/$slug",
			params: { slug: "use-credentials" },
			note: "AES-256-GCM encrypted API keys and OAuth2 connections.",
		});
	} else {
		links.push({
			label: "Quick start",
			to: "/docs/$slug",
			params: { slug: "quick-start" },
			note: "Run zerodot with Docker Compose on your own server.",
		});
	}

	// 4. Proof / comparison link
	if (node.type === "trigger.webhook" || node.type === "code.js") {
		links.push({
			label: "1 vCPU server benchmark",
			to: "/benchmark",
			note: "See webhook and JS transform throughput vs n8n and Windmill.",
		});
	} else {
		links.push({
			label: "Compare alternatives",
			to: "/alternatives",
			note: "Compare zerodot with n8n, Zapier, Windmill, and Activepieces.",
		});
	}

	return links;
}
