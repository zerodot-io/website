import { Link } from "@tanstack/react-router";
import {
	ArrowLeft,
	ArrowUpRight,
	Bot,
	CalendarClock,
	ChevronDown,
	ChevronRight,
	CodeXml,
	Database,
	type LucideIcon,
	Maximize2,
	Minus,
	Play,
	Plug,
	Plus,
	Power,
	Reply,
	Rocket,
	SlidersHorizontal,
	Square,
	Table,
	Terminal,
	Trash2,
	WandSparkles,
	Webhook,
	Workflow,
	Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MODEL_PROVIDERS } from "#/lib/ai-data";

type NodeVisual =
	| { kind: "img"; src: string }
	| { kind: "lucide"; icon: LucideIcon; color?: string };

type SelectableOption = {
	id: string;
	label: string;
	shortLabel: string;
	slug: string;
	subtitle: string;
	visual: NodeVisual;
	meta?: string;
};

const TRIGGERS: SelectableOption[] = [
	{
		id: "webhook",
		label: "Webhook",
		shortLabel: "Webhook",
		slug: "trigger-webhook",
		subtitle: "POST /hooks/triage",
		visual: {
			kind: "lucide",
			icon: Webhook,
			color: "var(--color-amber-500)",
		},
		meta: "14 ms median reply",
	},
	{
		id: "telegram",
		label: "Telegram Trigger",
		shortLabel: "Telegram",
		slug: "trigger-telegram",
		subtitle: "On bot message",
		visual: { kind: "img", src: "/logos/telegram.svg" },
		meta: "Updates & commands",
	},
	{
		id: "cron",
		label: "Schedule",
		shortLabel: "Cron",
		slug: "trigger-cron",
		subtitle: "Every 15 min",
		visual: {
			kind: "lucide",
			icon: CalendarClock,
			color: "var(--color-amber-500)",
		},
		meta: "Cron expression",
	},
];

const OUTPUTS: SelectableOption[] = [
	{
		id: "slack",
		label: "Slack",
		shortLabel: "Slack",
		slug: "slack",
		subtitle: "Post to #ops",
		visual: { kind: "img", src: "/logos/ai/slack.svg" },
		meta: "Channel message",
	},
	{
		id: "respond",
		label: "Send Reply",
		shortLabel: "Send Reply",
		slug: "flow-respond",
		subtitle: "Return JSON",
		visual: {
			kind: "lucide",
			icon: Reply,
			color: "var(--color-emerald-500)",
		},
		meta: "HTTP 200 body",
	},
	{
		id: "telegram-out",
		label: "Telegram",
		shortLabel: "Telegram",
		slug: "telegram-bot",
		subtitle: "Send reply",
		visual: { kind: "img", src: "/logos/telegram.svg" },
		meta: "Bot reply",
	},
];

const MODELS: SelectableOption[] = MODEL_PROVIDERS.map((p) => ({
	id: p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
	label: p.name,
	shortLabel: p.name
		.replace("Google ", "")
		.replace("OpenAI-compatible (LiteLLM)", "Compatible"),
	slug: p.slug,
	subtitle: p.category,
	visual: p.logo
		? { kind: "img", src: p.logo }
		: { kind: "lucide", icon: Plug, color: "#0a0a0a" },
	meta: p.category === "Private & local" ? "$0 / token" : "BYO encrypted key",
}));

const MEMORIES: SelectableOption[] = [
	{
		id: "postgres",
		label: "Postgres Chat Memory",
		shortLabel: "Postgres",
		slug: "postgres-memory",
		subtitle: "SQL table",
		visual: { kind: "img", src: "/logos/postgresql.svg" },
		meta: "Persistent SQL rows",
	},
	{
		id: "mem0",
		label: "Mem0 Memory",
		shortLabel: "Mem0",
		slug: "mem0-memory",
		subtitle: "OSS or Cloud",
		visual: { kind: "img", src: "/logos/ai/mem0.svg" },
		meta: "Extracted user facts",
	},
	{
		id: "supermemory",
		label: "Supermemory",
		shortLabel: "Supermemory",
		slug: "supermemory-memory",
		subtitle: "Long-term",
		visual: {
			kind: "lucide",
			icon: Database,
			color: "var(--color-sky-500)",
		},
		meta: "User profiles & chunks",
	},
	{
		id: "table",
		label: "Data Table Memory",
		shortLabel: "Data Table",
		slug: "agent-memory-table",
		subtitle: "Built-in",
		visual: {
			kind: "lucide",
			icon: Table,
			color: "var(--color-emerald-500)",
		},
		meta: "Zero external DB",
	},
	{
		id: "buffer",
		label: "Simple Memory",
		shortLabel: "Worker RAM",
		slug: "agent-memory-buffer",
		subtitle: "In-memory",
		visual: {
			kind: "lucide",
			icon: Zap,
			color: "var(--color-amber-500)",
		},
		meta: "Fast window buffer",
	},
];

const TOOLS: SelectableOption[] = [
	{
		id: "workflow",
		label: "Workflow Tool",
		shortLabel: "Workflow",
		slug: "agent-tool-workflow",
		subtitle: "Sub-flow",
		visual: {
			kind: "lucide",
			icon: Workflow,
			color: "var(--color-violet-500)",
		},
		meta: "Call any workflow",
	},
	{
		id: "mcp",
		label: "MCP Client Tool",
		shortLabel: "MCP Client",
		slug: "agent-tool-mcp",
		subtitle: "HTTP /mcp",
		visual: { kind: "img", src: "/logos/mcp.png" },
		meta: "External MCP server",
	},
	{
		id: "rag",
		label: "Postgres Vector Store",
		shortLabel: "pgvector RAG",
		slug: "postgres-vectorstore",
		subtitle: "pgvector",
		visual: { kind: "img", src: "/logos/postgresql.svg" },
		meta: "Semantic + Cohere rerank",
	},
	{
		id: "code",
		label: "Code Tool",
		shortLabel: "Code JS",
		slug: "agent-tool-code",
		subtitle: "128 MB sandbox",
		visual: {
			kind: "lucide",
			icon: CodeXml,
			color: "var(--color-rose-500)",
		},
		meta: "No network / no disk",
	},
];

type SlotKey = "trigger" | "agent" | "output" | "model" | "memory" | "tool";

type Preset = {
	id: string;
	label: string;
	workflowName: string;
	trigger: string;
	output: string;
	model: string;
	memory: string;
	tool: string;
};

const PRESETS: Preset[] = [
	{
		id: "triage",
		label: "Support triage",
		workflowName: "Support triage agent",
		trigger: "webhook",
		output: "slack",
		model: "anthropic",
		memory: "postgres",
		tool: "workflow",
	},
	{
		id: "rag",
		label: "Local RAG (Ollama)",
		workflowName: "Local Ollama RAG",
		trigger: "webhook",
		output: "respond",
		model: "ollama",
		memory: "table",
		tool: "rag",
	},
	{
		id: "memory-mcp",
		label: "Memory + MCP",
		workflowName: "MCP customer concierge",
		trigger: "telegram",
		output: "telegram-out",
		model: "openai",
		memory: "mem0",
		tool: "mcp",
	},
];

const CANVAS_W = 760;
const CANVAS_H = 490;

/** Coordinates aligned with real ZerodotNode (64px tiles/circles, 216x64 wide AI Agent) and supplyPortX(i, 3). */
const POS = {
	trigger: { x: 56, y: 88 },
	agent: { x: 248, y: 88 },
	output: { x: 592, y: 88 },
	model: { x: 184, y: 286 },
	memory: { x: 324, y: 286 },
	tool: { x: 464, y: 286 },
} as const;

const EDGE_IN = "M 120 120 C 184 120 184 120 248 120";
const EDGE_OUT = "M 464 120 C 528 120 528 120 592 120";
const SUB_PATHS = {
	model: "M 216 286 C 216 219 287 219 287 152",
	memory: "M 356 286 C 356 219 378 219 378 152",
	tool: "M 496 286 C 496 219 429 219 429 152",
} as const;

const SUPPLY_PORTS = [
	{ name: "model", label: "Chat Model", required: true, leftPct: "18%" },
	{ name: "memory", label: "Memory", required: false, leftPct: "60%" },
	{ name: "tool", label: "Tool", required: false, leftPct: "84%" },
] as const;

function VisualGlyph({ visual }: { visual: NodeVisual }) {
	if (visual.kind === "img") {
		return <img src={visual.src} alt="" aria-hidden="true" />;
	}
	const Icon = visual.icon;
	return (
		<Icon
			aria-hidden
			strokeWidth={1.65}
			style={visual.color ? { color: visual.color } : undefined}
		/>
	);
}

export function AgentPlayground() {
	const [presetId, setPresetId] = useState("triage");
	const [triggerId, setTriggerId] = useState("webhook");
	const [outputId, setOutputId] = useState("slack");
	const [modelId, setModelId] = useState("anthropic");
	const [memoryId, setMemoryId] = useState("postgres");
	const [toolId, setToolId] = useState("workflow");

	const [selectedSlot, setSelectedSlot] = useState<SlotKey>("model");
	const [inspectorTab, setInspectorTab] = useState<"config" | "trace">(
		"config",
	);
	const [runStage, setRunStage] = useState<0 | 1 | 2 | 3>(3);
	const [running, setRunning] = useState(false);
	const [hasChanges, setHasChanges] = useState(false);
	const [isActive, setIsActive] = useState(true);
	const [userZoom, setUserZoom] = useState(1);

	const stageWrapRef = useRef<HTMLDivElement>(null);
	const dotRef = useRef<HTMLDivElement>(null);
	const timersRef = useRef<number[]>([]);
	const [fit, setFit] = useState(1);

	useEffect(() => {
		const el = stageWrapRef.current;
		if (!el) return;
		const measure = () => {
			const cs = getComputedStyle(el);
			const w =
				el.clientWidth -
				Number.parseFloat(cs.paddingLeft) -
				Number.parseFloat(cs.paddingRight);
			setFit(Math.min(1, w / CANVAS_W));
		};
		measure();
		const ro = new ResizeObserver(measure);
		ro.observe(el);
		return () => ro.disconnect();
	}, []);

	useEffect(() => {
		return () => {
			for (const t of timersRef.current) window.clearTimeout(t);
		};
	}, []);

	const trigger = TRIGGERS.find((x) => x.id === triggerId) ?? TRIGGERS[0];
	const output = OUTPUTS.find((x) => x.id === outputId) ?? OUTPUTS[0];
	const model = MODELS.find((x) => x.id === modelId) ?? MODELS[1];
	const memory = MEMORIES.find((x) => x.id === memoryId) ?? MEMORIES[0];
	const tool = TOOLS.find((x) => x.id === toolId) ?? TOOLS[0];
	const activePreset = PRESETS.find((p) => p.id === presetId);
	const workflowTitle =
		activePreset?.workflowName ?? `${model.shortLabel} support agent`;

	function clearTimers() {
		for (const t of timersRef.current) window.clearTimeout(t);
		timersRef.current = [];
	}

	function applyPreset(p: Preset) {
		clearTimers();
		setRunning(false);
		setPresetId(p.id);
		setTriggerId(p.trigger);
		setOutputId(p.output);
		setModelId(p.model);
		setMemoryId(p.memory);
		setToolId(p.tool);
		setHasChanges(false);
		setRunStage(3);
	}

	function clearResults() {
		clearTimers();
		setRunning(false);
		setRunStage(0);
	}

	function stopSimulation() {
		clearTimers();
		setRunning(false);
		setRunStage(3);
	}

	function runSimulation() {
		clearTimers();
		setInspectorTab("trace");
		setRunning(true);
		setRunStage(1);

		const dot = dotRef.current;
		const reduced = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;

		if (dot && !reduced) {
			dot.animate(
				[
					{ offsetDistance: "0%", opacity: 0, offset: 0 },
					{ opacity: 1, offset: 0.06 },
					{ offsetDistance: "100%", opacity: 1, offset: 0.94 },
					{ offsetDistance: "100%", opacity: 0, offset: 1 },
				],
				{ duration: 1350, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
			);
		}

		timersRef.current.push(
			window.setTimeout(() => setRunStage(2), 520),
			window.setTimeout(() => {
				setRunStage(3);
				setRunning(false);
			}, 1350),
		);
	}

	function cyclePreset() {
		const idx = PRESETS.findIndex((p) => p.id === presetId);
		const next = PRESETS[(idx + 1) % PRESETS.length] ?? PRESETS[0];
		applyPreset(next);
	}

	function selectNode(slot: SlotKey) {
		setSelectedSlot(slot);
		setInspectorTab("config");
	}

	const slotMeta: Record<
		SlotKey,
		{
			title: string;
			slug: string;
			hint: string;
			options?: SelectableOption[];
			currentId?: string;
			onPick?: (id: string) => void;
		}
	> = {
		trigger: {
			title: trigger.label,
			slug: trigger.slug,
			hint: "Choose how the agent workflow starts.",
			options: TRIGGERS,
			currentId: trigger.id,
			onPick: (id) => {
				setPresetId("custom");
				setTriggerId(id);
				setHasChanges(true);
			},
		},
		agent: {
			title: "AI Agent",
			slug: "agent-run",
			hint: "Loops up to 10 iterations, runs up to 3 tools in parallel, and recovers from tool errors.",
		},
		output: {
			title: output.label,
			slug: output.slug,
			hint: "Choose where the final agent answer goes.",
			options: OUTPUTS,
			currentId: output.id,
			onPick: (id) => {
				setPresetId("custom");
				setOutputId(id);
				setHasChanges(true);
			},
		},
		model: {
			title: `${model.label} Chat Model`,
			slug: model.slug,
			hint: "Swap between 13 cloud providers, gateways, or local Ollama.",
			options: MODELS,
			currentId: model.id,
			onPick: (id) => {
				setPresetId("custom");
				setModelId(id);
				setHasChanges(true);
			},
		},
		memory: {
			title: memory.label,
			slug: memory.slug,
			hint: "Attach persistent conversation or long-term memory.",
			options: MEMORIES,
			currentId: memory.id,
			onPick: (id) => {
				setPresetId("custom");
				setMemoryId(id);
				setHasChanges(true);
			},
		},
		tool: {
			title: tool.label,
			slug: tool.slug,
			hint: "Give the AI Agent tools to query data, run code, or call MCP servers.",
			options: TOOLS,
			currentId: tool.id,
			onPick: (id) => {
				setPresetId("custom");
				setToolId(id);
				setHasChanges(true);
			},
		},
	};

	const activeInspector = slotMeta[selectedSlot];

	const traceJson = JSON.stringify(
		{
			trigger: trigger.label,
			model: model.label,
			memory: memory.label,
			steps: [
				{
					tool: tool.slug.replace(/-/g, "_"),
					status: "ok",
					parallel: true,
				},
			],
			output: `Completed via ${model.shortLabel} -> ${output.shortLabel}`,
			finishReason: "stop",
			usage: {
				inputTokens: model.id === "ollama" ? 540 : 612,
				outputTokens: 94,
				costMarkup: "$0",
			},
		},
		null,
		2,
	);

	return (
		<section
			className="pg-shell"
			aria-label="Interactive AI Agent workflow playground"
		>
			{/* Real app top editor bar */}
			<div className="pg-editor-bar">
				<div className="pg-editor-crumb">
					<span className="pg-back-btn" aria-hidden="true">
						<ArrowLeft size={14} />
					</span>
					<span className="pg-crumb-group">
						<span>Agents</span>
						<ChevronRight size={13} className="pg-crumb-sep" />
					</span>
					<b className="pg-wf-name">{workflowTitle}</b>
					<span className="pg-saved-pill">
						<i aria-hidden="true" />
						{hasChanges ? "Edited" : "Saved"}
					</span>
				</div>

				<div className="pg-presets" role="tablist" aria-label="Agent presets">
					{PRESETS.map((p) => (
						<button
							key={p.id}
							type="button"
							role="tab"
							aria-selected={presetId === p.id}
							onClick={() => applyPreset(p)}
						>
							{p.label}
						</button>
					))}
				</div>

				<div className="pg-editor-actions">
					<div className="pg-publish-split">
						<button
							type="button"
							className="pg-publish-btn"
							data-dirty={hasChanges || undefined}
							onClick={() => setHasChanges(false)}
						>
							<Rocket size={13} aria-hidden="true" />
							{hasChanges ? "Publish" : "Published"}
						</button>
						<span className="pg-publish-caret" aria-hidden="true">
							<ChevronDown size={13} />
						</span>
					</div>
					<button
						type="button"
						role="switch"
						aria-checked={isActive}
						className="pg-active-toggle"
						onClick={() => setIsActive((v) => !v)}
					>
						<span className="pg-switch-track">
							<span className="pg-switch-thumb" />
						</span>
						<span>Active</span>
					</button>
				</div>
			</div>

			<div className="pg-workspace">
				<div ref={stageWrapRef} className="pg-canvas">
					{/* Top-right app add & AI magic overlays */}
					<div
						className="pg-canvas-tr"
						role="toolbar"
						aria-label="Canvas quick actions"
					>
						<button
							type="button"
							className="pg-fab"
							aria-label="Swap tool node"
							title="Swap tool node"
							onClick={() => selectNode("tool")}
						>
							<Plus size={16} />
						</button>
						<button
							type="button"
							className="pg-fab is-ai"
							aria-label="Switch preset workflow"
							title="Try another agent preset"
							onClick={cyclePreset}
						>
							<WandSparkles size={14} />
						</button>
					</div>

					{/* Bottom-left ReactFlow Controls stack */}
					<div
						className="pg-rf-controls"
						role="toolbar"
						aria-label="Canvas zoom controls"
					>
						<button
							type="button"
							aria-label="Zoom in"
							title="Zoom in"
							onClick={() =>
								setUserZoom((z) => Math.min(1.15, +(z + 0.08).toFixed(2)))
							}
						>
							<Plus size={13} />
						</button>
						<button
							type="button"
							aria-label="Zoom out"
							title="Zoom out"
							onClick={() =>
								setUserZoom((z) => Math.max(0.84, +(z - 0.08).toFixed(2)))
							}
						>
							<Minus size={13} />
						</button>
						<button
							type="button"
							aria-label="Fit view"
							title="Fit view"
							onClick={() => setUserZoom(1)}
						>
							<Maximize2 size={12} />
						</button>
						<button
							type="button"
							aria-label="Auto arrange"
							title="Auto arrange"
							onClick={() => setUserZoom(1)}
						>
							<Workflow size={13} />
						</button>
					</div>

					<div
						className="pg-stage"
						style={
							{ "--fit": +(fit * userZoom).toFixed(3) } as React.CSSProperties
						}
					>
						<svg
							width={CANVAS_W}
							height={CANVAS_H}
							viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
							aria-hidden="true"
						>
							<path
								d={SUB_PATHS.model}
								className="pg-sub-edge"
								data-ran={runStage >= 2 || undefined}
							/>
							<path
								d={SUB_PATHS.memory}
								className="pg-sub-edge"
								data-ran={runStage >= 2 || undefined}
							/>
							<path
								d={SUB_PATHS.tool}
								className="pg-sub-edge"
								data-ran={runStage >= 2 || undefined}
							/>
							<path
								d={EDGE_IN}
								className="pg-main-edge"
								data-ran={runStage >= 2 || undefined}
							/>
							<path
								d={EDGE_OUT}
								className="pg-main-edge"
								data-ran={runStage >= 3 || undefined}
							/>
						</svg>

						<div ref={dotRef} className="pg-signal" aria-hidden="true" />

						{runStage >= 2 && (
							<span className="pg-edge-count" style={{ left: 184, top: 112 }}>
								1 item
							</span>
						)}
						{runStage >= 3 && (
							<span className="pg-edge-count" style={{ left: 528, top: 112 }}>
								1 item
							</span>
						)}

						{/* Trigger */}
						<div
							className="pg-node-wrap"
							style={{ left: POS.trigger.x, top: POS.trigger.y }}
							data-selected={selectedSlot === "trigger" || undefined}
							data-ran={runStage >= 1 || undefined}
						>
							<div className="pg-node-actions">
								<button
									type="button"
									aria-label="Execute workflow"
									title="Execute step"
									onClick={runSimulation}
								>
									<Play size={11} />
								</button>
								<button
									type="button"
									aria-label="Configure trigger"
									title="Configure"
									onClick={() => selectNode("trigger")}
								>
									<Power size={11} />
								</button>
							</div>
							<button
								type="button"
								className="pg-node-btn"
								onClick={() => selectNode("trigger")}
							>
								<span className="pg-box" data-trigger="true">
									<Zap aria-hidden className="pg-zap" />
									<VisualGlyph visual={trigger.visual} />
									<span className="pg-handle" data-side="out" />
								</span>
								<span className="pg-label">
									<b>{trigger.shortLabel}</b>
									<small>{trigger.subtitle}</small>
								</span>
							</button>
						</div>

						{/* AI Agent wide supply-port node (real app 13.5rem x 4rem card) */}
						<div
							className="pg-node-wrap is-agent"
							style={{ left: POS.agent.x, top: POS.agent.y }}
							data-selected={selectedSlot === "agent" || undefined}
							data-ran={runStage >= 2 || undefined}
						>
							<div className="pg-node-actions">
								<button
									type="button"
									aria-label="Execute AI Agent"
									title="Execute step"
									onClick={runSimulation}
								>
									<Play size={11} />
								</button>
								<button
									type="button"
									aria-label="Configure AI Agent"
									title="Inspect AI Agent"
									onClick={() => selectNode("agent")}
								>
									<SlidersHorizontal size={11} />
								</button>
							</div>
							<button
								type="button"
								className="pg-node-btn is-agent"
								onClick={() => selectNode("agent")}
							>
								<span className="pg-box is-agent">
									<span className="pg-handle" data-side="in" />
									<span className="pg-agent-inner">
										<Bot aria-hidden className="pg-agent-bot" />
										<span className="pg-agent-text">
											<b>AI Agent</b>
											<small>
												{model.shortLabel} · {tool.shortLabel}
											</small>
										</span>
									</span>
									<span className="pg-handle" data-side="out" />
									{SUPPLY_PORTS.map((sp) => (
										<span
											key={sp.name}
											className="pg-diamond"
											data-bottom="true"
											style={{ left: sp.leftPct }}
										/>
									))}
								</span>
							</button>
							{SUPPLY_PORTS.map((sp) => (
								<span
									key={sp.name}
									className="pg-supply-port-lbl"
									style={{ left: sp.leftPct }}
								>
									{sp.label}
									{sp.required && <em>*</em>}
								</span>
							))}
						</div>

						{/* Output */}
						<div
							className="pg-node-wrap"
							style={{ left: POS.output.x, top: POS.output.y }}
							data-selected={selectedSlot === "output" || undefined}
							data-ran={runStage >= 3 || undefined}
						>
							<div className="pg-node-actions">
								<button
									type="button"
									aria-label="Execute output"
									title="Execute step"
									onClick={runSimulation}
								>
									<Play size={11} />
								</button>
								<button
									type="button"
									aria-label="Configure output"
									title="Configure"
									onClick={() => selectNode("output")}
								>
									<SlidersHorizontal size={11} />
								</button>
							</div>
							<button
								type="button"
								className="pg-node-btn"
								onClick={() => selectNode("output")}
							>
								<span className="pg-box">
									<VisualGlyph visual={output.visual} />
									<span className="pg-handle" data-side="in" />
									<span className="pg-out-stub" aria-hidden="true">
										<i />
										<Plus size={12} strokeWidth={2.4} />
									</span>
								</span>
								<span className="pg-label">
									<b>{output.shortLabel}</b>
									<small>{output.subtitle}</small>
								</span>
							</button>
						</div>

						{/* Circular supply nodes (real app rounded-full + top diamond) */}
						{(
							[
								{ slot: "model" as const, item: model, pos: POS.model },
								{ slot: "memory" as const, item: memory, pos: POS.memory },
								{ slot: "tool" as const, item: tool, pos: POS.tool },
							] as const
						).map((sub) => (
							<div
								key={sub.slot}
								className="pg-node-wrap is-sub"
								style={{ left: sub.pos.x, top: sub.pos.y }}
								data-selected={selectedSlot === sub.slot || undefined}
								data-ran={runStage >= 2 || undefined}
							>
								<button
									type="button"
									className="pg-node-btn is-sub"
									onClick={() => selectNode(sub.slot)}
								>
									<span className="pg-box is-sub">
										<span className="pg-diamond" data-top="true" />
										<VisualGlyph visual={sub.item.visual} />
									</span>
									<span className="pg-label is-sub">
										<b>{sub.item.shortLabel}</b>
										<small>{sub.item.subtitle}</small>
									</span>
								</button>
							</div>
						))}
					</div>

					{/* Bottom-center orange Execute workflow floating pill/circle */}
					<div className="pg-canvas-bc">
						{running ? (
							<button
								type="button"
								className="pg-exec-circle is-running"
								aria-label="Stop workflow"
								title="Stop workflow"
								onClick={stopSimulation}
							>
								<Square size={14} fill="currentColor" />
							</button>
						) : (
							<button
								type="button"
								className="pg-exec-pill"
								onClick={runSimulation}
							>
								<span className="pg-exec-dot" aria-hidden="true">
									<Play size={13} fill="currentColor" />
								</span>
								Execute workflow
							</button>
						)}
						{!running && runStage > 0 && (
							<button
								type="button"
								className="pg-fab"
								aria-label="Clear run results"
								title="Clear results"
								onClick={clearResults}
							>
								<Trash2 size={14} />
							</button>
						)}
					</div>
				</div>

				<aside className="pg-inspector" aria-label="Node inspector and trace">
					<div className="pg-insp-tabs" role="tablist">
						<button
							type="button"
							role="tab"
							aria-selected={inspectorTab === "config"}
							onClick={() => setInspectorTab("config")}
						>
							<SlidersHorizontal aria-hidden size={14} />
							Configure
						</button>
						<button
							type="button"
							role="tab"
							aria-selected={inspectorTab === "trace"}
							onClick={() => setInspectorTab("trace")}
						>
							<Terminal aria-hidden size={14} />
							Run trace
						</button>
					</div>

					{inspectorTab === "config" ? (
						<div className="pg-insp-body" key={selectedSlot}>
							<div className="pg-insp-head">
								<h3>{activeInspector.title}</h3>
								<Link
									to="/nodes/$slug"
									params={{ slug: activeInspector.slug }}
									className="pg-node-docs"
								>
									Node spec
									<ArrowUpRight aria-hidden size={14} />
								</Link>
							</div>
							<p>{activeInspector.hint}</p>

							{activeInspector.options ? (
								<div className="pg-picker-grid">
									{activeInspector.options.map((opt) => (
										<button
											key={opt.id}
											type="button"
											className="pg-pick-btn"
											aria-pressed={activeInspector.currentId === opt.id}
											onClick={() => activeInspector.onPick?.(opt.id)}
										>
											<span className="pg-pick-icon" aria-hidden="true">
												<VisualGlyph visual={opt.visual} />
											</span>
											<span>
												<b>{opt.shortLabel}</b>
												{opt.meta && <small>{opt.meta}</small>}
											</span>
										</button>
									))}
								</div>
							) : (
								<dl className="pg-agent-specs">
									<div>
										<dt>Concurrent tools</dt>
										<dd>Up to 3 per step</dd>
									</div>
									<div>
										<dt>Max iterations</dt>
										<dd>10 (configurable)</dd>
									</div>
									<div>
										<dt>Error handling</dt>
										<dd>Feeds tool errors back to model</dd>
									</div>
									<div>
										<dt>Output fields</dt>
										<dd>output, steps, history, usage</dd>
									</div>
								</dl>
							)}
						</div>
					) : (
						<div className="pg-insp-body" key={traceJson}>
							<div className="pg-insp-head">
								<h3>Latest run</h3>
								<span className="pg-status-badge">
									{running ? "Running" : "Succeeded"}
								</span>
							</div>
							<pre className="pg-trace-pre">
								<code>{traceJson}</code>
							</pre>
						</div>
					)}
				</aside>
			</div>
		</section>
	);
}
