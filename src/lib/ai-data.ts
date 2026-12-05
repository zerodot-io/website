import {
	Container,
	Cpu,
	Database,
	KeyRound,
	Search,
	Wrench,
} from "lucide-react";
import { type Item, nodesInTopic } from "#/lib/catalog";

export const AI_TITLE = "Build self-hosted AI agents | zerodot";
export const AI_DESCRIPTION =
	"Build tool-calling AI agents on your own server with 13 LLM providers, local Ollama, pgvector RAG, Mem0 or Supermemory, and two-way MCP for Claude Code and Cursor.";

export const HIGHLIGHTS = [
	["41", "AI, memory, and MCP nodes"],
	["5", "built-in agent memory backends"],
	["13", "LLM providers plus Ollama"],
	["$0", "per-run or per-token markup"],
] as const;

export type ProviderCategory =
	| "Cloud"
	| "Clouds & gateways"
	| "Private & local";

export type ProviderEntry = {
	name: string;
	logo: string | null;
	slug: string;
	category: ProviderCategory;
};

export const MODEL_PROVIDERS: ProviderEntry[] = [
	{
		name: "OpenAI",
		logo: "/logos/ai/openai.svg",
		slug: "agent-model-openai",
		category: "Cloud",
	},
	{
		name: "Anthropic",
		logo: "/logos/ai/anthropic.svg",
		slug: "agent-model-anthropic",
		category: "Cloud",
	},
	{
		name: "Google Gemini",
		logo: "/logos/ai/google-gemini.svg",
		slug: "agent-model-gemini",
		category: "Cloud",
	},
	{
		name: "Mistral",
		logo: "/logos/ai/mistral.svg",
		slug: "agent-model-mistral",
		category: "Cloud",
	},
	{
		name: "Groq",
		logo: "/logos/ai/groq.svg",
		slug: "agent-model-groq",
		category: "Cloud",
	},
	{
		name: "xAI Grok",
		logo: "/logos/ai/grok.svg",
		slug: "agent-model-xai",
		category: "Cloud",
	},
	{
		name: "DeepSeek",
		logo: "/logos/ai/deepseek.svg",
		slug: "agent-model-deepseek",
		category: "Cloud",
	},
	{
		name: "OpenRouter",
		logo: "/logos/ai/openrouter.svg",
		slug: "agent-model-openrouter",
		category: "Clouds & gateways",
	},
	{
		name: "AWS Bedrock",
		logo: "/logos/ai/bedrock.svg",
		slug: "agent-model-bedrock",
		category: "Clouds & gateways",
	},
	{
		name: "Google Vertex AI",
		logo: "/logos/ai/vertexai.svg",
		slug: "agent-model-vertex",
		category: "Clouds & gateways",
	},
	{
		name: "Azure OpenAI",
		logo: "/logos/ai/azure.svg",
		slug: "agent-model-azure",
		category: "Clouds & gateways",
	},
	{
		name: "Ollama",
		logo: "/logos/ai/ollama.svg",
		slug: "agent-model-ollama",
		category: "Private & local",
	},
	{
		name: "vLLM",
		logo: "/logos/ai/vllm.svg",
		slug: "agent-model-compatible",
		category: "Private & local",
	},
	{
		name: "OpenAI-compatible (LiteLLM)",
		logo: null,
		slug: "agent-model-compatible",
		category: "Private & local",
	},
];

export const MODEL_PROVIDER_GROUPS: {
	group: ProviderCategory;
	providers: ProviderEntry[];
}[] = (["Cloud", "Clouds & gateways", "Private & local"] as const).map(
	(group) => ({
		group,
		providers: MODEL_PROVIDERS.filter((p) => p.category === group),
	}),
);

export const CAPABILITIES = [
	{
		icon: Database,
		title: "5 memory backends",
		text: "Simple RAM, Data Tables, Postgres, Mem0, and Supermemory.",
	},
	{
		icon: Search,
		title: "pgvector RAG",
		text: "Loaders, 3 text splitters, 8 embeddings, and Cohere reranker.",
	},
	{
		icon: Wrench,
		title: "3 tools in parallel",
		text: "Workflow, MCP Client, Code, and Vector Store tools per step.",
	},
	{
		icon: Container,
		title: "Sandboxed Code Tool",
		text: "Isolated JavaScript with no network, no disk, and 128 MB cap.",
	},
	{
		icon: KeyRound,
		title: "AES-256-GCM keys",
		text: "Provider API keys encrypted per project or instance-wide.",
	},
	{
		icon: Cpu,
		title: "Local Ollama",
		text: "Run both chat and embeddings locally with zero cloud calls.",
	},
] as const;

export type McpTab = "claude" | "cursor" | "prompt";

export const MCP_SNIPPETS: Record<
	McpTab,
	{ label: string; title: string; code: string }
> = {
	claude: {
		label: "Claude Code",
		title: "terminal — claude mcp add",
		code: `claude mcp add --transport http zerodot https://zerodot.example.com/mcp \\\n  --header "Authorization: Bearer YOUR_MCP_KEY"`,
	},
	cursor: {
		label: "Cursor",
		title: ".cursor/mcp.json",
		code: `{\n  "mcpServers": {\n    "zerodot": {\n      "url": "https://zerodot.example.com/mcp",\n      "headers": {\n        "Authorization": "Bearer YOUR_MCP_KEY"\n      }\n    }\n  }\n}`,
	},
	prompt: {
		label: "Starter prompt",
		title: "Build with AI > MCP",
		code: `Use the zerodot MCP server. Build an AI agent workflow that [describe task].\nCall list_node_types and get_node_type to get valid config.\nCreate it with create_workflow. Run test_workflow, read get_run,\nand fix errors until the test passes. Call arrange_workflow when done.`,
	},
};

export const MCP_COUNTS = [
	{
		count: "15",
		label: "Workflow tools",
		note: "Create, edit, publish, share",
	},
	{ count: "6", label: "Run tools", note: "test_workflow, get_run, retry" },
	{ count: "5", label: "Node & setup", note: "Schemas + wait_for_setup" },
	{ count: "6", label: "Tables & vars", note: "Query, insert, update rows" },
] as const;

export const COMPARISON_ROWS = [
	{
		criterion: "Status & license",
		zerodot: "Active · AGPL-3.0-only",
		flowise: "Archived EOL · Apache 2.0",
		n8n: "Active · Sustainable Use",
		dify: "Active · Modified Apache 2.0",
		cloud: "Proprietary SaaS",
	},
	{
		criterion: "Run & loop cost",
		zerodot: "$0 · No meter",
		flowise: "$0 self-hosted",
		n8n: "$0 CE · €667/mo Business",
		dify: "$0 self-hosted · $59+/mo cloud",
		cloud: "Per task or credit",
	},
	{
		criterion: "Triggers & plumbing",
		zerodot: "Webhooks, cron, DB listen, 54 pkgs",
		flowise: "Chat / API endpoints",
		n8n: "600+ triggers & apps",
		dify: "Chatflows & webhooks",
		cloud: "Large SaaS libraries",
	},
	{
		criterion: "Agent memory",
		zerodot: "RAM, Tables, Postgres, Mem0, Supermemory",
		flowise: "Buffer, Redis, Postgres",
		n8n: "Buffer, Postgres, Redis, Zep",
		dify: "Vars & knowledge bases",
		cloud: "Managed platform memory",
	},
	{
		criterion: "Two-way MCP",
		zerodot: "/mcp (32 tools) + MCP Client",
		flowise: "Unmaintained community",
		n8n: "MCP Client & Server nodes",
		dify: "Plugin integrations",
		cloud: "Paid tiers only",
	},
] as const;

export const AI_FAQ: { q: string; a: string }[] = [
	{
		q: "What is the best open-source alternative to Flowise?",
		a: "Flowise was archived in August 2026. zerodot gives you an active, AGPL-3.0-only visual canvas for tool-calling AI agents, pgvector RAG, and memory—plus real webhook, cron, and database triggers.",
	},
	{
		q: "Can I run local AI agents with Ollama and pgvector?",
		a: "Yes. Install @zerodot/ai-agent and @zerodot/postgres from System > Nodes, index documents with Ollama Embeddings into Postgres Vector Store, and run the AI Agent on Ollama Chat Model so zero data leaves your server.",
	},
	{
		q: "Which memory backends does the AI Agent node support?",
		a: "Five options out of the box: Simple Memory (worker RAM), Data Table Memory, Postgres Chat Memory, Mem0 (cloud or self-hosted OSS), and Supermemory, plus Chat Memory Manager.",
	},
	{
		q: "Does zerodot charge per agent run, step, or token?",
		a: "No. zerodot is free under AGPL-3.0-only with no execution meter and no per-token markup. Bring your own API keys or point to local Ollama.",
	},
	{
		q: "How does two-way MCP work?",
		a: "Attach MCP Client Tool to an AI Agent so it can call external MCP servers, or connect Claude Code and Cursor to your zerodot /mcp endpoint (32 tools) to create, test, and fix workflows.",
	},
	{
		q: "How are provider keys and Code Tool scripts secured?",
		a: "Provider keys are encrypted at rest with AES-256-GCM. The Code Tool runs JavaScript inside an isolated sandbox with no network access, no filesystem access, and a 128 MB memory limit.",
	},
];

const FEATURED_TYPES = [
	"agent.run",
	"ai.api",
	"agent.model.ollama",
	"agent.tool.mcp",
	"agent.tool.workflow",
	"postgres.vectorStore",
	"postgres.memory",
	"mem0.memory",
	"supermemory.memory",
] as const;

export function getFeaturedNodes(): Item[] {
	const pool = [...nodesInTopic("ai"), ...nodesInTopic("database")];
	return FEATURED_TYPES.map((type) =>
		pool.find((item) => item.key === type),
	).filter((item): item is Item => item !== undefined);
}
