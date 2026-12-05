import { Link } from "@tanstack/react-router";
import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CELLS, RESOURCES, TOOLS } from "#/lib/benchmark";
import { allNodes, type NodeEntry, nodes, packages } from "#/lib/nodes";
import { REPO } from "#/lib/site";

const SITE = "https://zerodot.io";
export const COMMANDS = [`curl -fsSL ${SITE}/i | sudo bash`];

export const HEADLINE = "Automation without the bloat.";
export const LEDE = `zerodot runs on your server. It starts with ${nodes.length} built-in nodes. Add the others only when a workflow needs them.`;
export const COUNTS = { core: nodes.length, addons: packages.length };

export const STEPS = [
	"Get an Ubuntu or Debian server. A web address is optional.",
	"Copy the command into the terminal of the server.",
	"Give your web address when the script asks. It makes your keys and sets up HTTPS.",
	"Open the address that the script shows, and make an account.",
];

export const HOME_PRODUCT_FAQ: { q: string; a: string }[] = [
	{
		q: "What is a node?",
		a: "A node is one step of a workflow. You connect nodes on a canvas.",
	},
	{
		q: "How do I add an integration?",
		a: "Open System, then Nodes, and click Install. You do not restart anything.",
	},
	{
		q: "Can I use AI agent steps?",
		a: "Yes. Install the add-on package @zerodot/ai-agent.",
	},
	{
		q: "Can other apps run my workflows?",
		a: "Yes. zerodot has a built-in API and MCP connection. A key controls what each app can do.",
	},
	{
		q: "Can two people edit at the same time?",
		a: "No. One person edits at a time.",
	},
	{
		q: "How long are runs kept?",
		a: "Test runs are kept for 7 days. Real runs are kept for 30 days. You can change this in the settings file.",
	},
	{
		q: "Does zerodot send my data to you?",
		a: "Your workflows and credentials stay on your server. If you send feedback in the app, it includes your name and email. You can turn off the feedback widget and the update check.",
	},
];

export const LEFT_OUT = [
	["A big store of add-ons", "Add only the ones you need."],
	["Editing together", "One person edits at a time."],
	["AI agent steps", "These are in an add-on package."],
	["Branches at the same time", "Branches run one after the other."],
] as const;

/** Webhook throughput at 10 requests at a time, cold start, idle memory. */
export const BENCH = TOOLS.map((t) => ({
	key: t.key,
	name: t.name,
	rps: CELLS[t.key].s1_c10.rps,
	coldStart: RESOURCES[t.key].coldStart,
	idleRam: RESOURCES[t.key].idleRam,
}));

export const METRICS = [
	{
		key: "rps",
		label: "Webhooks each second",
		unit: "req/s",
		note: "Higher is better",
	},
	{
		key: "coldStart",
		label: "Time to start",
		unit: "s",
		note: "Lower is better",
	},
	{
		key: "idleRam",
		label: "Memory at rest",
		unit: "MB",
		note: "Lower is better",
	},
] as const;

export const pick = (types: string[]): NodeEntry[] =>
	types
		.map((t) => allNodes.find((n) => n.type === t))
		.filter((n): n is NodeEntry => n !== undefined);

export function NavLinks() {
	return (
		<>
			<Link to="/nodes">Nodes</Link>
			<Link to="/ai">AI</Link>
			<Link to="/docs">Docs</Link>
			<Link to="/benchmark">Benchmark</Link>
			<Link to="/pricing">Pricing</Link>
			<a href={REPO}>GitHub</a>
		</>
	);
}

export function CopyButton({ text = COMMANDS.join("\n") }: { text?: string }) {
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
			className="wf-btn wf-copy"
			onClick={copy}
			aria-label="Copy command"
			title="Copy command"
			data-copied={copied}
		>
			<Copy aria-hidden size={18} />
			<Check aria-hidden size={18} />
			<span className="sr-only" aria-live="polite">
				{copied ? "Copied" : ""}
			</span>
		</button>
	);
}
