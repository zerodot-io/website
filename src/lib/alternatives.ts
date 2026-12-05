export type ComparisonFacts = {
	license: string;
	hosting: string;
	free: string;
	paid: string;
	meter: string;
	style: string;
};

export type Alternative = {
	slug: string;
	name: string;
	title: string;
	description: string;
	h1: string;
	lede: string;
	facts: ComparisonFacts;
	why: { title: string; body: string }[];
	better: string[];
	tradeoffs: string[];
	move: string[];
	faq: { q: string; a: string }[];
	sources: { label: string; href: string }[];
};

export const CHECKED = "November 2026";

/** The zerodot column, shared by every comparison. */
export const US = {
	name: "zerodot",
	facts: {
		license: "AGPL-3.0-only.",
		hosting: "Yes. Docker Compose on your own server.",
		free: "Yes. Community is free, with no execution limit.",
		paid: "$49 one time (Hobby), $199 a year or $19 a month (Team), $999 a year or $99 a month (Business), from $9,999 a year (Enterprise).",
		meter: "No execution meter. A license is per developer and instance.",
		style:
			"Visual node editor. 42 built-in nodes, 54 packages, 135 add-on nodes.",
	} satisfies ComparisonFacts,
};

const FACT_LABELS: Record<keyof ComparisonFacts, string> = {
	license: "License",
	hosting: "Self-hosted",
	free: "Free self-hosted",
	paid: "Paid entry",
	meter: "Pricing meter",
	style: "Workflow style",
};

export const factRows = (facts: ComparisonFacts) =>
	(Object.keys(FACT_LABELS) as (keyof ComparisonFacts)[]).map((key) => ({
		label: FACT_LABELS[key],
		them: facts[key],
		us: US.facts[key],
	}));

export const alternatives: Alternative[] = [
	{
		slug: "n8n",
		name: "n8n",
		title: "n8n alternative: self-hosted, AGPL, no telemetry | zerodot",
		description:
			"Looking for an n8n alternative? Compare AGPL-3.0 licensing, self-hosted pricing, telemetry, and benchmark numbers against zerodot.",
		h1: "A self-hosted alternative to n8n.",
		lede: "n8n is the default choice for visual automation. zerodot is a smaller option: core nodes are built in, the rest install as packages, and a self-hosted instance has no execution meter. To move, paste an n8n workflow, or a link from n8n.io/workflows, into the zerodot editor.",
		facts: {
			license:
				"Source-available under the Sustainable Use License. Free for internal business and personal use. Not an OSI open-source license.",
			hosting: "Yes. The Community Edition is free.",
			free: "Yes, under the Sustainable Use License.",
			paid: "Cloud from €20/mo billed annually. Self-hosted Business is €667/mo billed annually. Enterprise is custom.",
			meter:
				"Executions. One run of a workflow counts once, whatever its number of steps.",
			style: "Visual node editor with a large integration library.",
		},
		why: [
			{
				title: "A different license",
				body: "n8n uses the Sustainable Use License, which allows internal business use and personal use. It is not OSI open source. zerodot is AGPL-3.0-only: you can run, change, and share it, and if you offer a modified version as a service, you share the changes. Each license fits a different plan.",
			},
			{
				title: "No execution meter when you host it",
				body: "A self-hosted n8n Community instance is free, but n8n's paid plans are sold by execution and its self-hosted Business plan is €667/mo billed annually. zerodot has no execution meter. You pay for a commercial license only when you want to keep your changes private, or you use it in a product for sale.",
			},
			{
				title: "Telemetry is off, not opt-out",
				body: "n8n collects telemetry by default on self-hosted installs, and you can turn it off. zerodot sends no telemetry. The optional update check reads the public GitHub release list and sends nothing about your instance.",
			},
			{
				title: "Small-server numbers",
				body: "In our benchmark on one vCPU, zerodot handled 3.5× the webhook throughput of n8n, with a 14 ms median reply, an 8.9 s cold start, and 308 MB idle memory. The trade-off is real: n8n used less idle CPU, and zerodot used more peak memory under load. Read the full benchmark before you decide.",
			},
		],
		better: [
			"A much larger integration and community-template library.",
			"AI features and an assistant that work without your own API keys on cloud.",
			"A hosted option, so you do not run the server.",
			"Queue mode, SSO, LDAP, Git version control, and other enterprise features on paid plans.",
		],
		tradeoffs: [
			"fewer nodes and integrations than n8n, so some workflows need an HTTP Request node instead.",
			"a smaller community, with fewer tutorials and templates.",
			"no hosted cloud. You run Docker, Postgres, and Valkey.",
			"an n8n import that is not complete: credentials do not come over, and some nodes and expressions need a check by hand.",
		],
		move: [
			"Paste an n8n workflow: copy its nodes in n8n, open a draft in zerodot, and paste on the canvas. Or paste the link of a workflow from https://n8n.io/workflows/.",
			"zerodot matches each node to a built-in node or a node package, and copies the settings with the same names. When a package is not installed, the editor shows an Install button. A node with no match becomes a No Operation node that passes its input on.",
			"Read the notes on the canvas. A note marks each node to check: a credential to pick, a schedule rule, or an expression with a name that zerodot does not know. Then test the workflow beside the n8n one.",
			"Move a trigger at a time: point the webhook or schedule at zerodot, keep n8n as the fallback, then remove the old workflow.",
		],
		faq: [
			{
				q: "Is zerodot a drop-in replacement for n8n?",
				a: "No. You can paste an n8n workflow, or its n8n.io/workflows link, into the editor, and zerodot converts it. But zerodot has fewer nodes, credentials do not come over, and some nodes need a check. Test each workflow beside the n8n one.",
			},
			{
				q: "Can I import my n8n workflows?",
				a: "Yes. Paste an n8n workflow on the zerodot canvas, or paste the link of a workflow from https://n8n.io/workflows/. zerodot keeps the connections, the node names, and the settings that it knows: disabled nodes, retries, continue on error, and run once. n8n expressions such as $json and $('Node name').item.json work as they are, in fields and in the Code node.",
			},
			{
				q: "Can I self-host n8n for free?",
				a: "Yes. The Community Edition is free under the Sustainable Use License, which covers internal business use and personal use.",
			},
			{
				q: "Does zerodot charge per execution?",
				a: "No. A self-hosted zerodot instance has no execution limit. The commercial license is for keeping changes private or using zerodot in a product for sale.",
			},
			{
				q: "Which one is faster?",
				a: "On our one-vCPU test, zerodot had higher webhook throughput and a faster cold start. n8n had lower idle CPU, and zerodot had higher peak memory. The benchmark page has every number and the method.",
			},
		],
		sources: [
			{ label: "n8n pricing", href: "https://n8n.io/pricing/" },
			{
				label: "n8n Sustainable Use License",
				href: "https://github.com/n8n-io/n8n/blob/master/LICENSE.md",
			},
			{ label: "n8n workflow templates", href: "https://n8n.io/workflows/" },
		],
	},
	{
		slug: "zapier",
		name: "Zapier",
		title: "Zapier alternative for self-hosting | zerodot",
		description:
			"A self-hosted alternative to Zapier: no task meter, no cloud dependency, and AGPL-3.0 licensing. See how zerodot compares on price and control.",
		h1: "A self-hosted alternative to Zapier.",
		lede: "Zapier is cloud-only and bills by task. zerodot runs on your server, keeps workflow data there, and has no task meter.",
		facts: {
			license: "Proprietary. No source code.",
			hosting: "No. Zapier is a hosted service only.",
			free: "No self-hosted option.",
			paid: "Pro from $19.99/mo billed annually for 750 tasks. Team from $69/mo for 2,000 tasks. Enterprise is custom.",
			meter:
				"Tasks. Each successful step and each programmatic call counts, and some steps cost more than one task.",
			style: "Visual Zap editor with 9,000+ app integrations.",
		},
		why: [
			{
				title: "Your data stays on your server",
				body: "With Zapier, workflow data and credentials pass through Zapier's cloud. With zerodot, they stay in your Postgres database. That matters when a workflow touches customer records, invoices, or internal systems.",
			},
			{
				title: "No task meter",
				body: "Zapier charges by task, and a multi-step Zap spends a task at every step. A busy workflow can cost more than the plan you started on. zerodot has no task or execution meter on your own server.",
			},
			{
				title: "A flat license, not a subscription ladder",
				body: "zerodot Community is free. A commercial license is $49 one time for one developer, or $199 a year for a small team. You move up when your company grows, not when a workflow gets busy.",
			},
			{
				title: "Open source you can inspect",
				body: "zerodot is AGPL-3.0-only. You can read the code, change it, and run it. Zapier is proprietary, so you cannot audit it or fix it yourself.",
			},
		],
		better: [
			"9,000+ app integrations, including long-tail SaaS tools.",
			"Nothing to install or operate. Zapier runs it for you.",
			"Support, uptime guarantees, and enterprise controls.",
			"AI features, forms, tables, and interfaces in one product.",
		],
		tradeoffs: [
			"far fewer integrations than Zapier. Anything with an API works through the HTTP Request node, but it is not a one-click connector.",
			"you run Docker, Postgres, and Valkey, and you handle backups and upgrades.",
			"no native mobile app or built-in forms and tables.",
			"no automated Zap import. Each workflow is rebuilt.",
		],
		move: [
			"List the Zaps that run every day. Start with the ones whose data should not leave your network.",
			"Rebuild the trigger and the first actions in zerodot. Use the HTTP Request node for any app without a package.",
			"Run both tools for a week, compare the results, then turn off the Zap.",
		],
		faq: [
			{
				q: "Is there a free self-hosted alternative to Zapier?",
				a: "Yes. zerodot Community is free, self-hosted, and has no execution limit. You pay for the server and for a commercial license only if you need one.",
			},
			{
				q: "Can I import my Zaps into zerodot?",
				a: "No. Zapier and zerodot use different workflow formats. You rebuild each workflow, starting with the busiest ones.",
			},
			{
				q: "Do I need Docker?",
				a: "The documented install uses Docker Compose. It starts zerodot, Postgres, Valkey, the worker, and the code sandbox.",
			},
			{
				q: "Does zerodot have Zapier's app coverage?",
				a: "No. zerodot has 42 built-in nodes and 135 add-on nodes across 54 packages. The HTTP Request node covers any service with an API.",
			},
		],
		sources: [
			{ label: "Zapier pricing", href: "https://zapier.com/pricing" },
			{ label: "Zapier task rates", href: "https://zapier.com/pricing/rates" },
		],
	},
	{
		slug: "windmill",
		name: "Windmill",
		title: "Windmill alternative for visual workflows | zerodot",
		description:
			"Compare zerodot and Windmill: AGPL licensing, script-first vs visual workflows, self-hosted pricing, and which tool fits a small server.",
		h1: "An alternative to Windmill, for visual workflows.",
		lede: "Windmill is a developer platform for scripts, flows, and internal apps. zerodot is a visual workflow editor for people who want to connect steps, not write a service.",
		facts: {
			license:
				"AGPLv3 core, with proprietary enterprise features. The Community Edition binary also includes non-public code.",
			hosting: "Yes. Docker, Kubernetes, or Fargate.",
			free: "Yes. Unlimited executions, up to 50 users.",
			paid: "Enterprise from $120/mo, plus seats and compute units. Workers are listed at $50/worker/mo.",
			meter: "Seats and compute units, not executions.",
			style:
				"Script-first: Python, TypeScript, Go, SQL, flows, and internal apps.",
		},
		why: [
			{
				title: "A visual editor, not a code platform",
				body: "Windmill starts with code. You write a script, then turn it into a flow, an API, or an app. zerodot starts with nodes on a canvas. If the people who build the automation are not developers, that difference decides the tool.",
			},
			{
				title: "A license without a proprietary community binary",
				body: "Windmill's core is AGPLv3, but its Community Edition binary includes proprietary code, and enterprise features are under a commercial license. zerodot is AGPL-3.0-only end to end. A commercial license is optional and only for keeping changes private.",
			},
			{
				title: "No seat or compute-unit math",
				body: "Windmill prices by builders, non-builders, and workers. A small team can spend more on compute units than on the workflow tool. zerodot has a flat license: $49 one time, $199 a year for a small team, or $999 a year for a larger company.",
			},
			{
				title: "Small install, small server",
				body: "zerodot runs as a Docker Compose stack on one vCPU in our benchmark: 3.5× n8n's webhook throughput, a 14 ms median reply, and a 308 MB idle footprint. Windmill is built for heavier data and app workloads, so compare on the job you actually run.",
			},
		],
		better: [
			"Python, TypeScript, Go, SQL, and shell scripts as first-class steps.",
			"Internal apps, dashboards, and UIs on top of the same scripts.",
			"Data pipelines, backfills, and compute-heavy jobs.",
			"Autoscaling workers, Kubernetes, and enterprise controls.",
		],
		tradeoffs: [
			"the Code node runs JavaScript only, not Python or Go.",
			"no app builder, dashboards, or internal UIs.",
			"fewer data-pipeline features, such as backfills and partitioned assets.",
			"a smaller integration library for SaaS apps.",
		],
		move: [
			"Keep Windmill for the script-heavy jobs. Move the webhook-and-notify workflows to zerodot first.",
			"Use the Code node for small JavaScript transforms, and a package node for databases and APIs.",
			"Run both on the same server for a week and compare CPU and memory before you remove one.",
		],
		faq: [
			{
				q: "Is Windmill open source?",
				a: "The core is AGPLv3. Enterprise features are proprietary, and the Community Edition binary includes non-public code. The license file explains which folders are under which terms.",
			},
			{
				q: "Can zerodot run Python?",
				a: "No. The Code node runs JavaScript in an isolated sandbox. Use an HTTP Request node to call a Python service, or keep that step in Windmill.",
			},
			{
				q: "Which is better for data pipelines?",
				a: "Windmill. It is built for scripts, dependencies, backfills, and scheduled data jobs. zerodot is built for event-driven workflows and API steps.",
			},
			{
				q: "Does zerodot charge by worker?",
				a: "No. There is no compute-unit meter. You run the workers you need, and the license is per developer and instance.",
			},
		],
		sources: [
			{ label: "Windmill pricing", href: "https://www.windmill.dev/pricing" },
			{
				label: "Windmill license",
				href: "https://github.com/windmill-labs/windmill/blob/main/LICENSE",
			},
		],
	},
	{
		slug: "activepieces",
		name: "Activepieces",
		title: "Activepieces alternative: AGPL, no credit meter | zerodot",
		description:
			"Compare Activepieces and zerodot: MIT vs AGPL licensing, credit-based pricing, self-hosting, and integration coverage for workflow automation.",
		h1: "An alternative to Activepieces.",
		lede: "Activepieces is the closest comparison: self-hosted, visual, and open at the core. The differences are the license, the pricing meter, and how much of the product is open.",
		facts: {
			license:
				"MIT for the core. The enterprise directories are under a separate proprietary license.",
			hosting: "Yes. Community Edition, or a paid enterprise install.",
			free: "Yes. The MIT core has no license fee.",
			paid: "Cloud Plus $16/mo billed annually. Team $166/mo. Self-hosted enterprise is custom, and Embed starts at $36k a year.",
			meter: "Credits. One credit runs a whole flow, plus AI usage.",
			style:
				"Visual flow builder with 770+ integrations and TypeScript pieces.",
		},
		why: [
			{
				title: "AGPL instead of MIT",
				body: "Activepieces uses the MIT license for its core, which lets you embed it in a closed product. zerodot is AGPL-3.0-only: if you offer a modified zerodot as a service, you share the changes. If you want to keep changes private, a commercial license covers that. The right choice depends on what you build.",
			},
			{
				title: "No credit meter on your server",
				body: "Activepieces cloud bills by credits, and its self-hosted enterprise features are a paid upgrade. zerodot Community has no credit or execution meter. A commercial license is a flat price for keeping changes private, not a usage bill.",
			},
			{
				title: "A smaller, core-first node set",
				body: "Activepieces ships a large integration library. zerodot ships 42 core nodes and puts the rest in packages: 54 packages and 135 add-on nodes. Install only the ones you use, and keep the editor small.",
			},
			{
				title: "The whole product is AGPL",
				body: "Activepieces keeps enterprise code in proprietary directories. zerodot has no closed directories. You can read and change every part of the product under the AGPL, or buy a commercial license to keep those changes private.",
			},
		],
		better: [
			"770+ integrations, more than zerodot's package catalog.",
			"A hosted cloud, with a free tier and credit-based upgrades.",
			"MIT licensing for embedding in a proprietary product.",
			"Enterprise features such as SSO, SCIM, audit logs, and secret managers on paid plans.",
		],
		tradeoffs: [
			"the package catalog is smaller than Activepieces' integration library.",
			"no hosted cloud or managed option.",
			"fewer enterprise features, such as SCIM and audit log streaming.",
			"no automated flow import. Workflows are rebuilt.",
		],
		move: [
			"Pick the flows that touch internal data or run at high volume. Those benefit most from a self-hosted instance with no credit meter.",
			"Rebuild the trigger and actions in zerodot. Install the matching package from System > Nodes.",
			"Run the flow in both tools for a week, then remove the Activepieces one.",
		],
		faq: [
			{
				q: "Is Activepieces open source?",
				a: "The core is MIT. The enterprise directories, such as packages/ee, are under a separate proprietary license.",
			},
			{
				q: "Is zerodot MIT licensed?",
				a: "No. zerodot is AGPL-3.0-only. You can use and change it freely, but a modified version offered as a service must share its changes. A commercial license is available if you need to keep changes private.",
			},
			{
				q: "Can I embed zerodot in my product?",
				a: "The AGPL does not fit every embedded product. If you distribute zerodot inside a product, read the commercial license or contact us for Enterprise.",
			},
			{
				q: "Which has more integrations?",
				a: "Activepieces, with 770+. zerodot has 135 add-on nodes across 54 packages, plus an HTTP Request node for any API.",
			},
		],
		sources: [
			{
				label: "Activepieces pricing",
				href: "https://www.activepieces.com/pricing",
			},
			{
				label: "Activepieces license",
				href: "https://github.com/activepieces/activepieces/blob/main/LICENSE",
			},
		],
	},
	{
		slug: "flowise",
		name: "Flowise",
		title:
			"Flowise alternative: active, self-hosted AI agent builder | zerodot",
		description:
			"Looking for a self-hosted Flowise alternative after Flowise EOL? Compare active AGPL-3.0 AI agent workflows, pgvector RAG, Mem0, Ollama, and MCP on zerodot.",
		h1: "An active, self-hosted alternative to Flowise.",
		lede: "FlowiseAI/Flowise reached end of life in August 2026 and its GitHub repository is archived. zerodot gives you an actively maintained visual canvas for AI agents, RAG pipelines, and backend automation—with real triggers, persistent memory, and AGPL-3.0 licensing.",
		facts: {
			license:
				"Apache 2.0 (repository archived August 2026; officially discontinued).",
			hosting: "Yes, via archived Docker images or community forks.",
			free: "Yes. Self-hosting was free; Flowise Cloud has wound down.",
			paid: "Flowise Cloud plans ($35/mo Starter, $65/mo Pro) discontinued with EOL.",
			meter:
				"Predictions per month on the former hosted cloud; unmetered self-hosted.",
			style:
				"Visual LangChain / LlamaIndex drag-and-drop canvas for chatflows and agents.",
		},
		why: [
			{
				title: "Actively maintained after Flowise EOL",
				body: "Flowise announced a code freeze in July 2026, archived its repository in August 2026, and ended official support on August 31, 2026. zerodot is under active development with regular releases, security updates, and modular node packages.",
			},
			{
				title: "Real automation triggers, not just chat endpoints",
				body: "Flowise centered on chatflows and API endpoints. zerodot connects your AI Agent node directly to incoming webhooks, cron schedules, Postgres row listeners, Gmail, Telegram, Slack, and 54 installable integration packages.",
			},
			{
				title: "Five built-in agent memory backends",
				body: "Attach Simple Memory, Data Table Memory, Postgres Chat Memory, Mem0 (cloud or self-hosted OSS), or Supermemory directly to the AI Agent node—plus Chat Memory Manager to read or prune messages mid-run.",
			},
			{
				title: "Two-way MCP and Claude Code / Cursor support",
				body: "Connect external MCP servers to an AI Agent via MCP Client Tool, or point Claude Code and Cursor at zerodot's built-in /mcp endpoint (32 tools) to create, test, and fix agent workflows automatically.",
			},
		],
		better: [
			"Visual LangChain / LlamaIndex chain components if you specifically maintain legacy Flowise JSON exports.",
			"Built-in embeddable chat widget UI out of the box.",
			"Permissive Apache 2.0 license on the archived codebase if you plan to maintain an internal fork.",
		],
		tradeoffs: [
			"no automated Flowise JSON importer—chatflows are rebuilt with zerodot's AI Agent, model, and RAG nodes.",
			"no drop-in embeddable website chat widget; zerodot exposes webhooks, API triggers, and messaging bot triggers instead.",
			"AGPL-3.0-only license rather than Apache 2.0 (commercial license required only to keep modified code private or distribute inside a product).",
		],
		move: [
			"Deploy zerodot with Docker Compose in one command and install @zerodot/ai-agent and @zerodot/postgres from System > Nodes.",
			"Recreate your chat model (13 providers including Ollama), vector store (Postgres pgvector), and memory (Postgres, Mem0, or Supermemory) on the AI Agent node.",
			"Wire incoming webhooks or bot triggers in front of the AI Agent, test step-by-step with Pin output and Test run, then retire the archived Flowise container.",
		],
		faq: [
			{
				q: "Is Flowise discontinued?",
				a: "Yes. FlowiseAI/Flowise froze development in July 2026, archived its GitHub repository in August 2026, and ended official support on August 31, 2026.",
			},
			{
				q: "Can zerodot replace Flowise for RAG and tool-calling agents?",
				a: "Yes. Install @zerodot/ai-agent and @zerodot/postgres to get document loaders, text splitters, 8 embedding providers, Postgres Vector Store (pgvector), Cohere Reranker, and tool-calling AI Agents.",
			},
			{
				q: "Does zerodot support local Ollama models like Flowise did?",
				a: "Yes. Both @zerodot/ai and @zerodot/ai-agent include Ollama Chat Model and Ollama Embeddings nodes, plus an OpenAI-compatible provider for vLLM or LiteLLM.",
			},
			{
				q: "Can I import Flowise JSON files into zerodot?",
				a: "No. Flowise and zerodot use different node schemas. You rebuild each flow using zerodot's AI Agent ports, or ask Claude Code / Cursor to build the workflow over zerodot's /mcp server.",
			},
		],
		sources: [
			{
				label: "FlowiseAI/Flowise GitHub repository",
				href: "https://github.com/FlowiseAI/Flowise",
			},
			{
				label: "Build with AI & MCP on zerodot",
				href: "https://zerodot.io/ai",
			},
		],
	},
	{
		slug: "dify",
		name: "Dify",
		title: "Dify alternative: self-hosted AI agent automation | zerodot",
		description:
			"Compare Dify and zerodot: Modified Apache 2.0 vs AGPL-3.0, LLM app studio vs lightweight workflow automation, pgvector RAG, Mem0, and MCP support.",
		h1: "An alternative to Dify, for backend AI agent workflows.",
		lede: "Dify is an all-in-one LLM app studio with a hosted chat UI and knowledge base dashboard. zerodot is a lightweight workflow and AI agent engine (308 MB idle RAM on 1 vCPU) built for backend automations, database triggers, and MCP control.",
		facts: {
			license:
				"Modified Apache 2.0 (restricts multi-tenant SaaS hosting and removing Dify branding in exposed UIs).",
			hosting: "Yes. Self-hosted via Docker Compose.",
			free: "Yes, for single-tenant or internal self-hosted deployments.",
			paid: "Cloud Professional $59/mo ($590/yr), Team $159/mo ($1,590/yr); Enterprise is custom.",
			meter:
				"Message credits and workspace/document storage limits on Dify Cloud.",
			style:
				"LLMOps & BaaS studio: prompt IDE, RAG knowledge bases, chat UI, and workflow canvas.",
		},
		why: [
			{
				title: "Lightweight footprint on small servers",
				body: "zerodot's core install boots in 8.9 s and idles at 308 MB RAM on 1 vCPU. You add @zerodot/ai-agent, @zerodot/postgres, or @zerodot/mcp from the UI only when a workflow needs them, instead of running a multi-service LLM studio stack.",
			},
			{
				title: "Deterministic triggers and database plumbing",
				body: "zerodot treats AI agents as one step inside backend automation—triggered by webhooks, cron schedules, Postgres row changes, Gmail, Stripe, or GitHub, with step-level pinning, retries, and sandboxed JavaScript.",
			},
			{
				title: "Standard AGPL-3.0 license without branding clauses",
				body: "Dify's Modified Apache 2.0 license includes custom restrictions on multi-tenant services and frontend logo removal. zerodot uses standard AGPL-3.0-only, with an optional flat commercial license starting at $49 one time when you need private changes.",
			},
			{
				title: "Built-in /mcp server for coding agents",
				body: "Connect Claude Code or Cursor directly to zerodot's /mcp endpoint (32 tools) so your coding agent can inspect schemas, create AI agent drafts, run test_workflow, and debug failures automatically.",
			},
		],
		better: [
			"A ready-to-share customer-facing Chat UI, prompt IDE, and built-in document/knowledge base management console.",
			"Managed Dify Cloud hosting with workspaces, annotation logs, and built-in LLM observability dashboards.",
			"Apache-derived base terms for internal company deployments where you do not modify or white-label the frontend.",
		],
		tradeoffs: [
			"no built-in prompt A/B evaluation playground or end-user web chat portal.",
			"fewer turnkey RAG UI features—you wire loaders, splitters, embeddings, and pgvector as explicit workflow nodes.",
			"AGPL-3.0 copyleft applies if you modify zerodot and serve it over a network without a commercial license.",
		],
		move: [
			"Keep Dify for customer-facing chat portals if you rely on its web UI. Move background agent pipelines (triage, enrichment, cron summaries, webhook routing) to zerodot.",
			"Install @zerodot/ai-agent and @zerodot/postgres, then connect your model keys (OpenAI, Anthropic, Gemini, or local Ollama).",
			"Run test runs side by side using zerodot's run trace and token usage output before switching webhooks over.",
		],
		faq: [
			{
				q: "Is Dify open source?",
				a: "Dify uses a modified Apache 2.0 license. It allows free self-hosting for internal use, but restricts multi-tenant SaaS offerings and removing Dify branding from user-facing consoles.",
			},
			{
				q: "When should I pick zerodot over Dify?",
				a: "Pick zerodot when your AI agents live inside backend automations—reacting to webhooks, schedules, Postgres events, or SaaS APIs—and you want a small self-hosted footprint with no credit meters.",
			},
			{
				q: "Can zerodot agents do RAG like Dify?",
				a: "Yes. zerodot includes Default Data Loader, text splitters, 8 embedding models, Postgres Vector Store (pgvector), Cohere Reranker, and Vector Store Tool, plus Mem0 and Supermemory for persistent agent memory.",
			},
			{
				q: "Does zerodot have a cloud tier like Dify Cloud?",
				a: "No. zerodot is self-hosted only, keeping your workflows, credentials, and model keys on your own server.",
			},
		],
		sources: [
			{ label: "Dify pricing", href: "https://dify.ai/pricing" },
			{
				label: "Dify license",
				href: "https://github.com/langgenius/dify/blob/main/LICENSE",
			},
		],
	},
];

export const findAlternative = (slug: string) =>
	alternatives.find((a) => a.slug === slug);
