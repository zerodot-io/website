import { createFileRoute, Link } from "@tanstack/react-router";
import {
	BenchLegend,
	GroupedBenchChart,
	PerToolBenchChart,
} from "#/components/BenchChart";
import { SiteFooter, SubHero } from "#/components/Site";
import {
	BOX,
	CELLS,
	RESOURCES,
	RUN_DATE,
	type Scenario,
	TOOLS,
} from "#/lib/benchmark";
import {
	breadcrumbJsonLd,
	jsonLd,
	seoHead,
	techArticleJsonLd,
} from "#/lib/seo";

export const Route = createFileRoute("/benchmark")({
	head: () => ({
		...seoHead({
			title: "Benchmark: zerodot vs n8n and Windmill | zerodot",
			description:
				"zerodot, n8n, and Windmill on a 1 vCPU server: webhook throughput, latency, cold start, and memory. See the numbers, the method, and the trade-offs.",
			path: "/benchmark",
		}),
		scripts: [
			jsonLd(
				breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "Benchmark", path: "/benchmark" },
				]),
			),
			jsonLd(
				techArticleJsonLd({
					headline: "Benchmark: zerodot vs n8n and Windmill",
					description:
						"zerodot, n8n, and Windmill on a 1 vCPU server: webhook throughput, latency, cold start, and memory. See the numbers, the method, and the trade-offs.",
					path: "/benchmark",
					datePublished: "2026-10-30",
				}),
			),
		],
	}),
	component: BenchmarkPage,
});

const highlights = [
	["3.5×", "the webhook throughput of n8n, one request at a time"],
	["14 ms", "median webhook reply, one request at a time"],
	["8.9 s", "cold start, the fastest of the three"],
	["308 MB", "idle memory, the lowest of the three"],
];

const tradeOffs = [
	[
		"S2 tail latency",
		"p99 of 1135 ms at 10 at a time, against 460 ms for Windmill.",
	],
	["Idle CPU", "7.0%, against 2.1% for n8n."],
	["Peak memory", "769 MB, the highest of the three."],
];

const method = [
	[
		"Setup",
		"Official docker-compose, default settings, one tool at a time. No tuning.",
	],
	[
		"Server",
		"k6, mock, database and tool share 1 vCPU. Small-server numbers, not limits.",
	],
	["Errors", "Any reply that is not HTTP 200 with the exact body. None seen."],
	["Runs stored", "Each tool's run history matched every correct reply."],
	["Cold start", "From docker compose start to the first correct S1 reply."],
	[
		"zerodot 0.2.6",
		"Shipped mid-test after our feedback. n8n and Windmill got none.",
	],
	["Activepieces", "Did not finish. Its default stack needs more than 2 GB."],
	["Windmill", "Called with a Bearer token. No public webhooks."],
];

function NoteList({ items }: { items: string[][] }) {
	return (
		<dl className="bench-notes">
			{items.map(([name, note]) => (
				<div key={name}>
					<dt>{name}</dt>
					<dd>{note}</dd>
				</div>
			))}
		</dl>
	);
}

function CellTable({ scenario }: { scenario: Scenario }) {
	return (
		<div className="bench-table">
			<table>
				<thead>
					<tr>
						<th>Tool</th>
						<th>At a time</th>
						<th>req/s</th>
						<th>p50 ms</th>
						<th>p95 ms</th>
						<th>p99 ms</th>
						<th>Errors</th>
						<th>Runs stored</th>
					</tr>
				</thead>
				<tbody>
					{([1, 10] as const).flatMap((c) =>
						TOOLS.map((t) => {
							const cell = CELLS[t.key][`${scenario}_c${c}`];
							return (
								<tr
									key={`${t.key}-${c}`}
									className={t.key === "zerodot" ? "is-us" : undefined}
								>
									<td>{t.name}</td>
									<td>{c}</td>
									<td>{cell.rps.toFixed(1)}</td>
									<td>{cell.p50.toFixed(1)}</td>
									<td>{cell.p95.toFixed(1)}</td>
									<td>{cell.p99.toFixed(1)}</td>
									<td>0%</td>
									<td>
										{cell.ok} / {cell.ok}
									</td>
								</tr>
							);
						}),
					)}
				</tbody>
			</table>
		</div>
	);
}

function ResourceTable() {
	return (
		<div className="bench-table">
			<table>
				<thead>
					<tr>
						<th>Tool</th>
						<th>Containers</th>
						<th>Cold start s</th>
						<th>Idle CPU %</th>
						<th>Idle RAM MB</th>
						<th>Peak RAM MB</th>
						<th>Peak swap MB</th>
					</tr>
				</thead>
				<tbody>
					{TOOLS.map((t) => {
						const r = RESOURCES[t.key];
						return (
							<tr
								key={t.key}
								className={t.key === "zerodot" ? "is-us" : undefined}
							>
								<td>{t.name}</td>
								<td>{t.containers}</td>
								<td>{r.coldStart.toFixed(1)}</td>
								<td>{r.idleCpu.toFixed(1)}</td>
								<td>{r.idleRam}</td>
								<td>{r.peakRam}</td>
								<td>{r.peakSwap}</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}

function BenchmarkPage() {
	return (
		<>
			<SubHero>
				<header className="sub-head">
					<p className="eyebrow">Benchmark</p>
					<h1>Fast on a small server.</h1>
					<p>
						zerodot, n8n and Windmill on one small server: {BOX}. Run on{" "}
						{RUN_DATE}. Every value is the median of 3 runs of 30 seconds, after
						a 30 second warm-up.
					</p>
				</header>
			</SubHero>

			<main className="page docs-home bench-page">
				<dl className="stats bench-stats">
					{highlights.map(([value, label]) => (
						<div key={label}>
							<dt>{value}</dt>
							<dd>{label}</dd>
						</div>
					))}
				</dl>

				<section className="node-group" aria-labelledby="s1">
					<header>
						<h2 id="s1">S1: webhook echo</h2>
						<span>A webhook gets a request and sends the body back.</span>
					</header>
					<BenchLegend />
					<div className="bench-grid">
						<GroupedBenchChart
							title="Throughput"
							note="req/s, higher is better"
							scenario="s1"
							metric="rps"
							unit="req/s"
						/>
						<GroupedBenchChart
							title="Median latency"
							note="p50 ms, lower is better"
							scenario="s1"
							metric="p50"
							unit="ms"
						/>
					</div>
					<CellTable scenario="s1" />
				</section>

				<section className="node-group" aria-labelledby="s2">
					<header>
						<h2 id="s2">S2: light transform</h2>
						<span>
							A code step filters and maps 50 items, then sends them back.
						</span>
					</header>
					<BenchLegend />
					<div className="bench-grid">
						<GroupedBenchChart
							title="Throughput"
							note="req/s, higher is better"
							scenario="s2"
							metric="rps"
							unit="req/s"
						/>
						<GroupedBenchChart
							title="Tail latency"
							note="p99 ms, lower is better"
							scenario="s2"
							metric="p99"
							unit="ms"
						/>
					</div>
					<CellTable scenario="s2" />
				</section>

				<section className="node-group" aria-labelledby="res">
					<header>
						<h2 id="res">Cold start and memory</h2>
						<span>Totals for all containers of each tool.</span>
					</header>
					<div className="bench-grid">
						<PerToolBenchChart
							title="Cold start"
							note="seconds to the first correct reply, lower is better"
							metric="coldStart"
							unit="s"
						/>
						<PerToolBenchChart
							title="Idle memory"
							note="MB, lower is better"
							metric="idleRam"
							unit="MB"
						/>
					</div>
					<ResourceTable />
				</section>

				<section className="node-group" aria-labelledby="method">
					<header>
						<h2 id="method">How we tested</h2>
					</header>
					<NoteList items={method} />
				</section>
				<section className="node-group" aria-labelledby="trade-offs">
					<header>
						<h2 id="trade-offs">Trade-offs</h2>
					</header>
					<NoteList items={tradeOffs} />
				</section>

				<section className="node-group" aria-labelledby="decide">
					<header>
						<h2 id="decide">Choose the tool</h2>
					</header>
					<p>
						Numbers are only part of it. Compare license, hosting, and pricing
						model with <Link to="/alternatives">the alternatives pages</Link>,
						inspect <Link to="/pricing">commercial license tiers</Link>, browse
						all <Link to="/nodes">177 built-in and add-on nodes</Link>, or
						follow the{" "}
						<Link to="/docs/$slug" params={{ slug: "install" }}>
							server install guide
						</Link>
						.
					</p>
				</section>
			</main>

			<div className="page">
				<SiteFooter />
			</div>
		</>
	);
}
