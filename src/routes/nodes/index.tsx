import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Grid } from "#/components/NodeCard";
import { SiteFooter, SubHero } from "#/components/Site";
import {
	coreItems,
	type Item,
	items,
	TOPICS,
	type Topic,
	titleOf,
} from "#/lib/catalog";
import { allNodes, GROUPS, nodes, packages } from "#/lib/nodes";
import {
	breadcrumbJsonLd,
	collectionJsonLd,
	jsonLd,
	seoHead,
} from "#/lib/seo";
import { NODES_REPO } from "#/lib/site";

type CatalogSearch = { q?: string; topic?: string };

const catalogTitle = `Nodes and integrations (${allNodes.length} nodes) | zerodot`;
const catalogDescription = `${allNodes.length} zerodot nodes. ${nodes.length} are built in, and ${allNodes.length - nodes.length} come in ${packages.length} packages you install from the editor in one click.`;

export const Route = createFileRoute("/nodes/")({
	validateSearch: (s: Record<string, unknown>): CatalogSearch => ({
		q: typeof s.q === "string" && s.q ? s.q : undefined,
		topic: typeof s.topic === "string" && s.topic ? s.topic : undefined,
	}),
	head: () => ({
		...seoHead({
			title: catalogTitle,
			description: catalogDescription,
			path: "/nodes",
		}),
		scripts: [
			jsonLd(
				breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "Nodes", path: "/nodes" },
				]),
			),
			jsonLd(
				collectionJsonLd({
					name: "zerodot node topics",
					description: catalogDescription,
					path: "/nodes",
					items: TOPICS.map((t) => ({
						name: `${t.title} nodes`,
						path: `/nodes/topic/${t.id}`,
					})),
				}),
			),
		],
	}),
	component: NodesPage,
});

const coreIds: string[] = GROUPS.map((g) => g.id);

/** The sidebar: the steps every workflow uses, then the services nodes connect to. */
const SIDEBAR: { title: string; topics: Topic[] }[] = [
	{
		title: "Steps",
		topics: TOPICS.filter((t) => t.id !== "other" && coreIds.includes(t.id)),
	},
	{
		title: "Services",
		topics: TOPICS.filter((t) => t.id === "other" || !coreIds.includes(t.id)),
	},
];

/** Higher is a better match. 0 is no match. */
function score(item: Item, needle: string) {
	if (!needle) return 1;
	const label = item.label.toLowerCase();
	if (label === needle) return 4;
	if (label.startsWith(needle)) return 3;
	if (label.includes(needle)) return 2;
	return needle.split(/\s+/).every((w) => item.text.includes(w)) ? 1 : 0;
}

function search(needle: string, topic: string | undefined) {
	return items
		.filter((i) => !topic || i.topics.includes(topic))
		.map((i) => ({ i, s: score(i, needle) }))
		.filter((r) => r.s > 0)
		.sort((a, b) => b.s - a.s || a.i.label.localeCompare(b.i.label))
		.map((r) => r.i);
}

/** Nodes most workflows start with. */
const START_HERE = [
	"trigger.webhook",
	"trigger.cron",
	"http.request",
	"logic.if",
	"code.js",
	"@zerodot/ai-agent",
	"@zerodot/slack",
	"@zerodot/postgres",
	"@zerodot/google-sheets",
]
	.map((key) => items.find((i) => i.key === key))
	.filter((i): i is Item => i !== undefined);

function SideItem({
	title,
	count,
	active,
	onClick,
}: {
	title: string;
	count: number;
	active: boolean;
	onClick: () => void;
}) {
	return (
		<button
			type="button"
			className="side-item"
			aria-pressed={active}
			onClick={onClick}
		>
			{active && (
				<motion.span
					layoutId="side-active"
					className="side-pill"
					transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
				/>
			)}
			<span>{title}</span>
			<span>{count}</span>
		</button>
	);
}

function NodesPage() {
	const params = Route.useSearch();
	const navigate = useNavigate({ from: Route.fullPath });
	const [query, setQuery] = useState(params.q ?? "");
	const topic = TOPICS.some((t) => t.id === params.topic)
		? params.topic
		: undefined;
	const inputRef = useRef<HTMLInputElement>(null);
	const resultsRef = useRef<HTMLDivElement>(null);

	/* Keep the search text in the URL, so a link shows the same results. */
	useEffect(() => {
		const q = query.trim() || undefined;
		if (q === params.q) return;
		navigate({
			search: (prev) => ({ ...prev, q }),
			replace: true,
			resetScroll: false,
			viewTransition: false,
		});
	}, [query, params.q, navigate]);

	/* Press "/" to go to the search field. */
	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
			const t = e.target as HTMLElement | null;
			if (t?.closest("input, textarea, [contenteditable='true']")) return;
			e.preventDefault();
			inputRef.current?.focus();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);

	const setTopic = (id: string | undefined) => {
		navigate({
			search: (prev) => ({ ...prev, topic: id }),
			replace: true,
			resetScroll: false,
			viewTransition: false,
		});
		/* If the results start above the screen, go back to their top. */
		const el = resultsRef.current;
		if (el && el.getBoundingClientRect().top < 0) {
			const top = el.getBoundingClientRect().top + window.scrollY - 24;
			window.scrollTo({ top, behavior: "instant" });
		}
	};

	const needle = query.trim().toLowerCase();
	const results = search(needle, topic);
	const elsewhere = topic && needle ? search(needle, undefined).length : 0;

	/* "All" with no search shows each node once, in the section of its first topic. */
	const browse = !needle && !topic;
	const sections = browse
		? TOPICS.map((t) => ({
				...t,
				list: items.filter((i) => i.topics[0] === t.id),
			})).filter((s) => s.list.length > 0)
		: [];

	const activeTitle = topic ? titleOf(topic) : undefined;

	return (
		<>
			<SubHero wide>
				<header className="sub-head">
					<h1>Every step you can use.</h1>
					<p>
						A workflow is a list of steps. Each step is a node.{" "}
						{allNodes.length} nodes are ready: {coreItems.length} are built in,
						and {allNodes.length - coreItems.length} come in {packages.length}{" "}
						packages you install from the editor in one click.
					</p>
					<div className="finder">
						<label className="search-pill">
							<Search aria-hidden strokeWidth={2} />
							<span className="sr-only">Search nodes</span>
							<input
								ref={inputRef}
								type="search"
								placeholder="Search, for example Postgres or Slack"
								value={query}
								onChange={(e) => setQuery(e.target.value)}
								onKeyDown={(e) => {
									if (e.key === "Escape" && query) {
										e.preventDefault();
										setQuery("");
									}
								}}
								autoComplete="off"
								spellCheck={false}
							/>
							{query ? (
								<button
									type="button"
									className="search-clear"
									aria-label="Clear search"
									onClick={() => {
										setQuery("");
										inputRef.current?.focus();
									}}
								>
									<X aria-hidden strokeWidth={2} />
								</button>
							) : (
								<kbd aria-hidden>/</kbd>
							)}
						</label>
					</div>
				</header>
			</SubHero>

			<MotionConfig reducedMotion="user">
				<main className="page wide cat">
					<div className="cat-layout">
						<aside className="cat-side" aria-label="Topics">
							<div className="cat-side-list">
								<SideItem
									title="All nodes"
									count={items.length}
									active={!topic}
									onClick={() => setTopic(undefined)}
								/>
								{SIDEBAR.map((g) => (
									<div className="side-group" key={g.title}>
										<h2>{g.title}</h2>
										{g.topics.map((t) => (
											<SideItem
												key={t.id}
												title={t.title}
												count={t.count}
												active={topic === t.id}
												onClick={() =>
													setTopic(topic === t.id ? undefined : t.id)
												}
											/>
										))}
									</div>
								))}
							</div>
						</aside>

						<div className="cat-results" ref={resultsRef}>
							<p className="cat-status" aria-live="polite">
								{browse
									? ""
									: `${results.length} ${results.length === 1 ? "node" : "nodes"}${
											needle ? ` for “${query.trim()}”` : ""
										}${activeTitle ? ` in ${activeTitle}` : ""}`}
							</p>

							{browse && (
								<section className="cat-section" aria-labelledby="topic-start">
									<h2 id="topic-start">Start here</h2>
									<Grid list={START_HERE} />
								</section>
							)}

							{browse &&
								sections.map((s) => (
									<section
										className="cat-section"
										key={s.id}
										aria-labelledby={`topic-${s.id}`}
									>
										<h2 id={`topic-${s.id}`}>
											<Link to="/nodes/topic/$topic" params={{ topic: s.id }}>
												{s.title}
											</Link>{" "}
											<span>{s.list.length}</span>
										</h2>
										<Grid list={s.list} />
									</section>
								))}

							{!browse && results.length > 0 && <Grid list={results} />}

							{!browse && results.length === 0 && (
								<div className="cat-empty">
									<b>No nodes found.</b>
									<p>
										{elsewhere > 0
											? `${elsewhere} ${elsewhere === 1 ? "node matches" : "nodes match"} in other topics.`
											: "Try a shorter word, or the name of the app."}
									</p>
									<div>
										{elsewhere > 0 ? (
											<button
												type="button"
												className="btn btn-dark btn-pill"
												onClick={() => setTopic(undefined)}
											>
												Search all topics
											</button>
										) : (
											<button
												type="button"
												className="btn btn-dark btn-pill"
												onClick={() => {
													setQuery("");
													setTopic(undefined);
												}}
											>
												Show all nodes
											</button>
										)}
									</div>
								</div>
							)}
						</div>
					</div>

					<div className="callout">
						<div>
							<b>Build or inspect node packages</b>
							<p>
								Read the{" "}
								<Link to="/docs/$slug" params={{ slug: "create-node-package" }}>
									node SDK guide
								</Link>{" "}
								to build your own, learn how{" "}
								<Link
									to="/docs/$slug"
									params={{ slug: "install-node-packages" }}
								>
									one-click package installs
								</Link>{" "}
								work, or read the source in zerodot-nodes.
							</p>
						</div>
						<a className="btn btn-dark btn-pill" href={NODES_REPO} rel="noreferrer">
							Open zerodot-nodes
						</a>
					</div>
				</main>
			</MotionConfig>

			<div className="page wide">
				<SiteFooter />
			</div>
		</>
	);
}
