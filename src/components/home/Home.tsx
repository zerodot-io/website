import { Link } from "@tanstack/react-router";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import {
	Activity,
	Archive,
	ArrowUpRight,
	Blocks,
	BookOpen,
	Bot,
	Boxes,
	Braces,
	Building2,
	CalendarClock,
	ChartColumn,
	Check,
	ChevronDown,
	CircleDollarSign,
	Clock,
	CodeXml,
	Container,
	Cpu,
	Database,
	FlaskConical,
	Gauge,
	Gift,
	GitBranch,
	History,
	Key,
	KeyRound,
	ListOrdered,
	LockKeyhole,
	type LucideIcon,
	MemoryStick,
	Monitor,
	MousePointerClick,
	Network,
	Pin,
	Play,
	PlugZap,
	RefreshCw,
	RotateCcw,
	Rss,
	Server,
	Share2,
	ShieldCheck,
	SquareTerminal,
	Table,
	Tag,
	Terminal,
	Timer,
	Trash2,
	User,
	Users,
	Webhook,
	Workflow,
	X,
	Zap,
} from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { Flow } from "#/components/Flow";
import { Logo, Mark } from "#/components/Logo";
import { NodeTile } from "#/components/NodeTile";
import { SiteFooter } from "#/components/SiteFooter";
import { type NodeEntry, slugOf } from "#/lib/nodes";
import { BILLING, type Billing, planOf, TIERS } from "#/lib/pricing";
import { LICENSE_URL, REPO } from "#/lib/site";
import {
	BENCH,
	COMMANDS,
	COUNTS,
	CopyButton,
	HEADLINE,
	LEDE,
	LEFT_OUT,
	METRICS,
	NavLinks,
	pick,
	STEPS,
} from "./content";

const SPINE = [
	{ id: "trigger", name: "Start", icon: Zap },
	{ id: "nodes", name: "Pick nodes", icon: Blocks },
	{ id: "test", name: "Test", icon: FlaskConical },
	{ id: "runs", name: "Operate", icon: ChartColumn },
	{ id: "control", name: "Security", icon: LockKeyhole },
	{ id: "speed", name: "Measure", icon: Gauge },
	{ id: "fit", name: "Is it for you?", icon: GitBranch },
	{ id: "pricing", name: "Pricing", icon: CircleDollarSign },
	{ id: "install", name: "Install", icon: Terminal },
	{ id: "cli", name: "Manage", icon: SquareTerminal },
] as const;

type SpineId = (typeof SPINE)[number]["id"];

const TRIGGERS = pick([
	"trigger.webhook",
	"trigger.cron",
	"trigger.manual",
	"trigger.http_poll",
]);

const SAMPLES: Record<string, string> = {
	"trigger.webhook": '{\n  "order": 1042,\n  "paid": true\n}',
	"trigger.cron": '{\n  "time": "09:00",\n  "day": "Monday"\n}',
	"trigger.manual": '{\n  "startedBy": "you"\n}',
	"trigger.http_poll": '{\n  "id": 88,\n  "title": "New item"\n}',
};

const GROUPS: { id: string; label: string; types: string[] }[] = [
	{
		id: "logic",
		label: "Logic",
		types: ["logic.if", "logic.switch", "flow.loop", "flow.delay"],
	},
	{
		id: "data",
		label: "Data",
		types: ["data.set", "data.filter", "data.merge", "data.sort"],
	},
	{
		id: "code",
		label: "Code and web",
		types: ["code.js", "http.request"],
	},
	{
		id: "addons",
		label: "Add-ons",
		types: [
			"postgres.database",
			"mysql.database",
			"redis.database",
			"mongodb.documents",
			"github.api",
			"telegram.bot",
		],
	},
];

const TRIGGER_ICONS: Record<string, LucideIcon> = {
	"trigger.webhook": Webhook,
	"trigger.cron": CalendarClock,
	"trigger.manual": MousePointerClick,
	"trigger.http_poll": Rss,
};

const GROUP_ICONS: Record<string, LucideIcon> = {
	logic: GitBranch,
	data: Database,
	code: CodeXml,
	addons: PlugZap,
};

const METRIC_ICONS = { rps: Activity, coldStart: Timer, idleRam: MemoryStick };

const LIMIT_ICONS = [Workflow, ListOrdered, Key, History];

type Feature = readonly [LucideIcon, string, string];

/** Facts from docs/ in the zerodot repo, release 0.2.41. */
const OPERATE: readonly Feature[] = [
	[
		History,
		"Runs",
		"See the status of each node on the graph, with its input, output, and logs.",
	],
	[RotateCcw, "Retry", "A run failed? Run it again from the node that failed."],
	[
		ChartColumn,
		"Insights",
		"See how workflows do in the last 24 hours, 7, 30, or 90 days.",
	],
	[
		Table,
		"Data tables",
		"Keep seen IDs, counters, and queues in small tables.",
	],
	[
		Share2,
		"Share links",
		"Give a copy of a workflow by URL. It holds no credential data.",
	],
	[Users, "Projects", "Invite members to a project and give each one a role."],
];

const SECURITY: readonly Feature[] = [
	[
		KeyRound,
		"Encrypted credentials",
		"AES-256-GCM with your own key. zerodot tests a credential before it saves it.",
	],
	[
		ShieldCheck,
		"Two-factor sign-in",
		"Use an authenticator app with backup codes, or use a passkey.",
	],
	[
		Container,
		"Code in a sandbox",
		"The Code node has no network, no file access, and a 128 MB memory limit.",
	],
	[
		LockKeyhole,
		"Slow down attackers",
		"Sign-in calls have a rate limit. Wrong 2FA codes lock the account.",
	],
	[
		Server,
		"Your server",
		"Your workflows and credentials stay on your own server.",
	],
	[
		PlugZap,
		"API and MCP",
		"Other apps and AI assistants run your workflows. A key controls each one.",
	],
];

function Features({ items }: { items: readonly Feature[] }) {
	return (
		<dl className="wf-grid">
			{items.map(([Icon, name, text]) => (
				<div key={name}>
					<dt>
						<Icon aria-hidden size={20} strokeWidth={1.5} />
						{name}
					</dt>
					<dd>{text}</dd>
				</div>
			))}
		</dl>
	);
}

const LIMITS = [
	["20", "workflows run at the same time on each worker"],
	["1000", "steps maximum in one run"],
	["600", "API requests each minute for each key"],
	["30 days", "of real runs are kept"],
] as const;

const FAQ_GROUPS = [
	{
		id: "product",
		label: "Product",
		icon: Blocks,
		items: [
			[
				Blocks,
				"What is a node?",
				"A node is one step of a workflow. You connect nodes on a canvas.",
			],
			[
				PlugZap,
				"How do I add an integration?",
				"Open System, then Nodes, and click Install. You do not restart anything.",
			],
			[
				Bot,
				"Can I use AI agent steps?",
				"Yes. Install the add-on package @zerodot/ai-agent.",
			],
			[
				Network,
				"Can other apps run my workflows?",
				"Yes. zerodot has a built-in API and MCP connection. A key controls what each app can do.",
			],
			[
				Users,
				"Can two people edit at the same time?",
				"No. One person edits at a time.",
			],
			[
				Clock,
				"How long are runs kept?",
				"Test runs are kept for 7 days. Real runs are kept for 30 days. You can change this in the settings file.",
			],
			[
				ShieldCheck,
				"Does zerodot send my data to you?",
				"Your workflows and credentials stay on your server. If you send feedback in the app, it includes your name and email. You can turn off the feedback widget and the update check.",
			],
		],
	},
	{
		id: "install",
		label: "Install",
		icon: Terminal,
		items: [
			[
				Cpu,
				"What server do I need?",
				"Linux: Ubuntu, Debian, Fedora, RHEL, or Arch. Our test server had 1 vCPU and 1.9 GB of memory.",
			],
			[
				Monitor,
				"Can I use macOS or Windows?",
				"Yes. macOS and Windows use Docker. Read the install guide for the steps.",
			],
			[
				Server,
				"Do I need a domain?",
				"No. The script can use your server IP address through sslip.io, with HTTPS.",
			],
			[
				Container,
				"Do I need Docker?",
				"No. On Linux you can also install without Docker. Select Advanced in the script.",
			],
			[
				RefreshCw,
				"How do I update it?",
				"Run zerodot update on your server. It keeps your settings and secret keys.",
			],
			[
				Archive,
				"Can it make backups?",
				"Yes. Run zerodot backup, or select Advanced in the script to set a schedule.",
			],
			[Trash2, "How do I remove it?", "Run zerodot uninstall on your server."],
			[
				BookOpen,
				"Can I try it on my computer first?",
				"Yes. The quick start in the docs shows you how.",
			],
		],
	},
	{
		id: "license",
		label: "License",
		icon: Tag,
		items: [
			[
				Gift,
				"Is it free?",
				"Yes, under AGPL-3.0. If you change zerodot and offer it over a network, you must share your source code.",
			],
			[
				LockKeyhole,
				"Who needs a commercial license?",
				"Only people who want to keep their changes private, or put zerodot inside a product that they distribute.",
			],
			[
				User,
				"Who counts as a developer?",
				"A person who changes zerodot code. People who only build or run workflows do not count.",
			],
			[
				Boxes,
				"What counts as an instance?",
				"One running copy of zerodot. Its staging and development copies are included.",
			],
			[
				Key,
				"Do I need a license key?",
				"No. zerodot does not check a key. Keep your receipt and license document.",
			],
			[
				History,
				"Does the license expire?",
				"Hobby does not expire. Team and Business are yearly or monthly subscriptions. On a monthly plan, you keep released versions only after 12 paid months in a row.",
			],
			[
				CircleDollarSign,
				"Can I get a refund?",
				"Yes, in 14 days of payment. On a monthly plan, only the first payment.",
			],
		],
	},
] as const;

const TIER_ICONS: Record<string, LucideIcon> = {
	Hobby: User,
	Team: Users,
	Business: Building2,
	Enterprise: Boxes,
};

/** Eased wheel and anchor scrolling. Lenis honors reduced motion. */
function useSmoothScroll() {
	useEffect(() => {
		const lenis = new Lenis({
			autoRaf: true,
			anchors: true,
			allowNestedScroll: true,
			lerp: 0.12,
		});
		return () => lenis.destroy();
	}, []);
}

/** The last spine step that the visitor reached. */
function useRun() {
	const [reached, setReached] = useState(-1);
	useEffect(() => {
		const update = () => {
			const line = window.innerHeight * 0.65;
			let at = -1;
			SPINE.forEach(({ id }, i) => {
				const el = document.getElementById(id);
				if (el && el.getBoundingClientRect().top < line) at = i;
			});
			setReached((r) => Math.max(r, at));
		};
		update();
		window.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);
		return () => {
			window.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
		};
	}, []);
	return reached;
}

function Step({
	id,
	title,
	reached,
	children,
}: {
	id: SpineId;
	title: string;
	reached: number;
	children: ReactNode;
}) {
	const index = SPINE.findIndex((s) => s.id === id);
	const { icon: Icon, name } = SPINE[index];
	const ran = reached >= index;
	return (
		<section className="wf-step" data-ran={ran} id={id} aria-label={name}>
			<div className="wf-wire" aria-hidden="true">
				<i />
			</div>
			<div className="wf-card">
				<header>
					<span className="wf-icon">
						<Icon aria-hidden strokeWidth={1.5} />
					</span>
					<h2>{title}</h2>
					<span className="wf-state" aria-hidden="true">
						<Check strokeWidth={3} />
					</span>
				</header>
				<div className="wf-body">{children}</div>
			</div>
		</section>
	);
}

function Chips<T extends string>({
	label,
	items,
	value,
	onChange,
}: {
	label: string;
	items: readonly { id: T; label: string; icon: LucideIcon }[];
	value: T;
	onChange: (id: T) => void;
}) {
	return (
		<fieldset className="wf-chips">
			<legend className="sr-only">{label}</legend>
			{items.map((item) => (
				<button
					key={item.id}
					type="button"
					aria-pressed={item.id === value}
					onClick={() => onChange(item.id)}
				>
					<item.icon aria-hidden size={16} />
					{item.label}
				</button>
			))}
		</fieldset>
	);
}

function TriggerDemo() {
	const [type, setType] = useState("trigger.webhook");
	const node = TRIGGERS.find((n) => n.type === type);
	return (
		<>
			<Chips
				label="Trigger"
				items={TRIGGERS.map((n) => ({
					id: n.type,
					label: n.label,
					icon: TRIGGER_ICONS[n.type] ?? Zap,
				}))}
				value={type}
				onChange={setType}
			/>
			{type === "trigger.webhook" && (
				<ul className="wf-tags">
					<li>Test URL and production URL</li>
					<li>Basic, header, or JWT login</li>
					<li>Your own response</li>
					<li>IP allowlist</li>
				</ul>
			)}
			{node && (
				<div className="wf-split">
					<div className="wf-node">
						<NodeTile node={node} />
						<p>{node.description}.</p>
					</div>
					<figure>
						<figcaption>
							<Braces aria-hidden size={16} />
							Example output
						</figcaption>
						<pre>{SAMPLES[type]}</pre>
					</figure>
				</div>
			)}
		</>
	);
}

function NodePicker() {
	const [group, setGroup] = useState("logic");
	const types = GROUPS.find((g) => g.id === group)?.types ?? [];
	const list: NodeEntry[] = pick(types);
	return (
		<>
			<Chips
				label="Node group"
				items={GROUPS.map((g) => ({ ...g, icon: GROUP_ICONS[g.id] ?? Blocks }))}
				value={group}
				onChange={setGroup}
			/>
			<ul className="wf-wall" key={group}>
				{list.map((n) => (
					<li key={n.type}>
						<Link to="/nodes/$slug" params={{ slug: slugOf(n) }}>
							<NodeTile node={n} />
							<span>
								<b>{n.label}</b>
								{n.pkg ? "Add-on" : "Built in"}
							</span>
						</Link>
					</li>
				))}
			</ul>
		</>
	);
}

function PinDemo() {
	const [pinned, setPinned] = useState(false);
	const [ran, setRan] = useState(false);
	return (
		<div className="wf-pin">
			<div data-on={pinned}>
				<b>New order</b>
				<pre>{SAMPLES["trigger.webhook"]}</pre>
				<button
					type="button"
					className="wf-btn"
					aria-pressed={pinned}
					onClick={() => {
						setPinned(!pinned);
						setRan(false);
					}}
				>
					<Pin aria-hidden size={16} />
					{pinned ? "Output pinned" : "1. Pin this output"}
				</button>
			</div>
			<div data-on={ran}>
				<b>Is it paid?</b>
				<pre aria-live="polite">
					{ran ? 'branch: "true"\norder: 1042' : "No output yet"}
				</pre>
				<button
					type="button"
					className="wf-btn"
					disabled={!pinned}
					onClick={() => setRan(true)}
				>
					<Play aria-hidden size={16} />
					2. Test this step
				</button>
			</div>
		</div>
	);
}

function Bench() {
	const [key, setKey] = useState<(typeof METRICS)[number]["key"]>("rps");
	const metric = METRICS.find((m) => m.key === key) ?? METRICS[0];
	const max = Math.max(...BENCH.map((b) => b[key]));
	return (
		<>
			<Chips
				label="Measurement"
				items={METRICS.map((m) => ({
					id: m.key,
					label: m.label,
					icon: METRIC_ICONS[m.key],
				}))}
				value={key}
				onChange={setKey}
			/>
			<ul className="wf-bars">
				{BENCH.map((b) => (
					<li key={b.key} data-us={b.key === "zerodot"}>
						<span>{b.name}</span>
						<i>
							<b style={{ transform: `scaleX(${b[key] / max})` }} />
						</i>
						<span>
							{b[key]} {metric.unit}
						</span>
					</li>
				))}
			</ul>
			<p>{metric.note}. Test server: 1 vCPU and 1.9 GB of memory.</p>
		</>
	);
}

function Pricing() {
	const [billing, setBilling] = useState<Billing>("yearly");
	return (
		<>
			<p>
				zerodot is free under AGPL-3.0. Pay only if you want to keep your
				changes private. The code and the features are the same.
			</p>
			<div className="wf-free">
				<Gift aria-hidden size={24} strokeWidth={1.5} />
				<div>
					<h3>Open source: $0</h3>
					<p>All features. Follow the AGPL-3.0 terms.</p>
				</div>
				<a className="wf-btn wf-dark" href="#install">
					Install free
				</a>
			</div>
			<Chips
				label="Billing period"
				items={BILLING.map((item) => ({ ...item, icon: Tag }))}
				value={billing}
				onChange={setBilling}
			/>
			<ul className="wf-tiers">
				{TIERS.map((tier) => {
					const Icon = TIER_ICONS[tier.name] ?? Tag;
					const plan = planOf(tier, billing);
					return (
						<li key={tier.name}>
							<h3>
								<Icon aria-hidden size={20} strokeWidth={1.5} />
								{tier.name}
							</h3>
							<p className="wf-price">
								<b>{plan.price}</b> {plan.period}
							</p>
							<p>
								{tier.use} {tier.limit}
							</p>
							<ul>
								<li>
									<Users aria-hidden size={16} />
									Developers: {tier.developers}
								</li>
								<li>
									<Server aria-hidden size={16} />
									Instances: {tier.instances}
								</li>
							</ul>
							<a className="wf-btn" href={plan.href}>
								{tier.cta}
								<ArrowUpRight aria-hidden size={16} />
							</a>
						</li>
					);
				})}
			</ul>
			<p className="wf-more">
				<Link to="/pricing">All license details</Link> ·{" "}
				<a href={LICENSE_URL}>License terms</a>
			</p>
		</>
	);
}

/** Commands from scripts/zerodot of the zerodot repo, with the note for each. */
const CLI = [
	["Show all installs on this server", "zerodot list"],
	["Address, version, and state of the services", "zerodot status"],
	["Check health. It changes nothing", "zerodot doctor"],
	["Installed version and newest release", "zerodot version"],
	["Update to the newest release", "zerodot update"],
	["Follow the logs of one service", "zerodot logs api"],
	["Restart, stop, and start the services", "zerodot restart"],
	[null, "zerodot stop"],
	[null, "zerodot start"],
	["Back up the database and settings", "zerodot backup"],
	[
		"Replace the database with a backup",
		"zerodot restore /var/backups/zerodot/zerodot-2026-01-01.sql.gz",
	],
	["Add more workers (Docker mode)", "zerodot workers set 4"],
	["See each setting, then change one", "zerodot config available"],
	[null, "zerodot config set ZERODOT_TABLE_MAX_ROWS=500000"],
	["Delete the logs", "zerodot clear-logs"],
	["Remove the install", "zerodot uninstall"],
] as const;

function Cli() {
	return (
		<>
			<p>
				The install script adds the zerodot command to your Linux or macOS
				server.
			</p>
			<div className="wf-term">
				<div className="wf-term-bar">
					<span aria-hidden="true">
						<i />
						<i />
						<i />
					</span>
					<b>root@your-server: ~</b>
				</div>
				<ul>
					{CLI.map(([note, command]) => (
						<li key={command} data-note={note !== null}>
							{note && <p># {note}</p>}
							<div>
								<code>
									<i aria-hidden="true">$ </i>
									{command}
								</code>
							</div>
						</li>
					))}
					<li data-note="true" aria-hidden="true">
						<i>$ </i>
						<span className="wf-cursor" />
					</li>
				</ul>
			</div>
			<p className="wf-more">
				<Link to="/docs/$slug" params={{ slug: "cli" }}>
					Read the CLI docs
				</Link>
			</p>
		</>
	);
}

function Faq() {
	const [group, setGroup] =
		useState<(typeof FAQ_GROUPS)[number]["id"]>("product");
	const active = FAQ_GROUPS.find((g) => g.id === group) ?? FAQ_GROUPS[0];
	return (
		<section className="wf-faq" aria-labelledby="faq">
			<h2 id="faq">Questions</h2>
			<Chips
				label="Question group"
				items={FAQ_GROUPS}
				value={group}
				onChange={setGroup}
			/>
			<div key={group}>
				{active.items.map(([Icon, q, a]) => (
					<details key={q}>
						<summary>
							<Icon aria-hidden size={20} strokeWidth={1.5} />
							{q}
							<ChevronDown aria-hidden size={18} className="wf-chevron" />
						</summary>
						<p>{a}</p>
					</details>
				))}
			</div>
		</section>
	);
}

/** Workflow: the page is one run. Each section is a node on the line. */
export function Home() {
	useSmoothScroll();
	const reached = useRun();
	const done = reached === SPINE.length - 1;

	return (
		<div className="wf">
			<header className="wf-nav">
				<Logo />
				<nav aria-label="Main">
					<NavLinks />
				</nav>
			</header>

			<main>
				<div className="wf-hero">
					<h1>{HEADLINE}</h1>
					<p>{LEDE}</p>
					<div className="wf-cmd">
						<code>{COMMANDS[0]}</code>
						<CopyButton />
					</div>
					<div className="hero-art">
						<Flow />
					</div>
				</div>

				<div className="wf-line">
					<Step
						id="trigger"
						title="Start a workflow your way"
						reached={reached}
					>
						<TriggerDemo />
					</Step>

					<Step id="nodes" title="Connect the nodes" reached={reached}>
						<p>
							{COUNTS.core} nodes are built in. {COUNTS.addons} add-ons are
							available when you need them.
						</p>
						<NodePicker />
						<p>
							A line can go back to an earlier node to make a loop. A Code node
							runs your JavaScript.
						</p>
						<p className="wf-more">
							<Link to="/nodes">See all nodes and add-ons</Link>
						</p>
					</Step>

					<Step id="test" title="Test before you go live" reached={reached}>
						<p>
							Use <b>Test run</b> for the whole draft, <b>Run to here</b> for
							one path, or <b>Execute step</b> for one node. <b>Pin output</b>{" "}
							keeps data for the next test. Try it.
						</p>
						<PinDemo />
						<p>
							Test runs use real credentials and write real data. Production
							runs ignore pins.
						</p>
					</Step>

					<Step id="runs" title="See each run" reached={reached}>
						<Features items={OPERATE} />
						<p className="wf-more">
							<Link to="/docs/$slug" params={{ slug: "runs-and-insights" }}>
								Read about runs and insights
							</Link>
						</p>
					</Step>

					<Step id="control" title="Safe by default" reached={reached}>
						<Features items={SECURITY} />
						<p>
							zerodot is open source. Read the code on <a href={REPO}>GitHub</a>
							. The app has an update check and a feedback widget. You can turn
							both off.
						</p>
					</Step>

					<Step id="speed" title="Run it on a small server" reached={reached}>
						<Bench />
						<dl className="wf-limits">
							{LIMITS.map(([v, l], i) => {
								const Icon = LIMIT_ICONS[i] ?? Gauge;
								return (
									<div key={l}>
										<dt>
											<Icon aria-hidden size={20} strokeWidth={1.5} />
											{v}
										</dt>
										<dd>{l}</dd>
									</div>
								);
							})}
						</dl>
						<p>Need more? Add workers. Large files can go to S3 storage.</p>
						<p className="wf-more">
							<Link to="/benchmark">See the full test</Link>
						</p>
					</Step>

					<Step id="fit" title="Is it for you?" reached={reached}>
						<div className="wf-branch">
							<div data-branch="true">
								<span>true</span>
								<h3>Yes, if you want</h3>
								<ul>
									<li>
										<Check aria-hidden size={18} />A small tool on your own
										server
									</li>
									<li>
										<Check aria-hidden size={18} />
										Only the integrations that you use
									</li>
									<li>
										<Check aria-hidden size={18} />
										Your workflows on your own server
									</li>
								</ul>
							</div>
							<div data-branch="false">
								<span>false</span>
								<h3>Not yet, if you need</h3>
								<dl>
									{LEFT_OUT.filter(([name]) => name !== "AI agent steps").map(
										([t, d]) => (
											<div key={t}>
												<dt>
													<X aria-hidden size={18} />
													{t}
												</dt>
												<dd>{d}</dd>
											</div>
										),
									)}
								</dl>
							</div>
						</div>
						<p className="wf-more">
							<Link to="/alternatives">
								Compare with n8n, Zapier, and Windmill
							</Link>
						</p>
					</Step>

					<Step
						id="pricing"
						title="Free to use. Pay to keep it private."
						reached={reached}
					>
						<Pricing />
					</Step>

					<Step id="install" title="Install with one command" reached={reached}>
						<div className="wf-cmd">
							<code>{COMMANDS[0]}</code>
							<CopyButton />
						</div>
						<p>
							The script asks for your web address. No domain? It can use your
							server IP address.
						</p>
						<ol className="wf-ol">
							{STEPS.map((s) => (
								<li key={s}>{s}</li>
							))}
						</ol>
						<p className="wf-more">
							<Link to="/docs/$slug" params={{ slug: "quick-start" }}>
								Read the quick start
							</Link>
						</p>
					</Step>

					<Step id="cli" title="Manage it from the terminal" reached={reached}>
						<Cli />
					</Step>

					<div className="wf-end" data-ran={done}>
						<div className="wf-wire" aria-hidden="true">
							<i />
						</div>
						<span className="wf-mark">
							<Mark height={16} />
						</span>
						<h2>Start with a dot.</h2>
						<p>Your server. Your data.</p>
						<div>
							<a className="wf-btn wf-dark" href="#install">
								<Terminal aria-hidden size={16} />
								Install zerodot
							</a>
							<a className="wf-btn" href="#pricing">
								<Tag aria-hidden size={16} />
								See pricing
							</a>
						</div>
					</div>
				</div>

				<Faq />
			</main>
			<SiteFooter />
		</div>
	);
}
