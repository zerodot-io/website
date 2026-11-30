import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, Search } from "lucide-react";
import { useState } from "react";
import { NodeIconOnly, NodeTile } from "#/components/NodeTile";
import { SiteFooter, SubHero } from "#/components/Site";
import {
	allNodes,
	GROUPS,
	groupOf,
	type NodeEntry,
	nodes,
	packageCategories,
	packages,
	slugOf,
} from "#/lib/nodes";
import { breadcrumbJsonLd, jsonLd, seoHead } from "#/lib/seo";
import { NODES_REPO } from "#/lib/site";

export const Route = createFileRoute("/nodes/")({
	head: () => ({
		...seoHead({
			title: "Nodes | zerodot",
			description: `${nodes.length} built-in zerodot nodes, and ${packages.length} add-on packages to install when you need them.`,
			path: "/nodes",
		}),
		scripts: [
			jsonLd(
				breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "Nodes", path: "/nodes" },
				]),
			),
		],
	}),
	component: NodesPage,
});

type Filter = string;

const packageFilter = (name: string) => `pkg:${name}`;

const GROUP_NOTES: Record<string, string> = {
	trigger: "Start a workflow.",
	logic: "Branch on a condition.",
	flow: "Control what runs next.",
	data: "Change and move item data.",
	file: "Read and write files.",
	table: "Work with rows.",
	other: "Everything else built in.",
};

type SideItem = { id: Filter; title: string; count: number };

const categoryFilter = (id: string) => `cat:${id}`;

const BUILT_IN: SideItem[] = [
	...GROUPS.map((g) => ({
		id: g.id as Filter,
		title: g.title as string,
		count: allNodes.filter((n) => !n.pkg && groupOf(n) === g.id).length,
	})),
];

const ADD_ONS: SideItem[] = [
	{
		id: "addons",
		title: "All add-ons",
		count: allNodes.filter((n) => n.pkg).length,
	},
	...packageCategories
		.map((c) => ({
			id: categoryFilter(c.id),
			title: c.label,
			count: allNodes.filter((n) => n.pkg?.categories.includes(c.id)).length,
		}))
		.filter((c) => c.count > 0),
];

const SIDEBAR: { title?: string; items: SideItem[] }[] = [
	{ items: [{ id: "all", title: "All nodes", count: allNodes.length }] },
	{ title: "Built-in", items: BUILT_IN },
	{ title: "Add-ons", items: ADD_ONS },
];

const categoryLabels = (n: NodeEntry) =>
	(n.pkg?.categories ?? [])
		.map((id) => packageCategories.find((c) => c.id === id)?.label ?? "")
		.join(" ");

function NodeCard({ node }: { node: NodeEntry }) {
	return (
		<Link
			to="/nodes/$slug"
			params={{ slug: slugOf(node) }}
			className="node-card"
		>
			<NodeTile node={node} />
			<span>
				<b>
					{node.label}
					{node.pkg && <em>Add-on</em>}
				</b>
				<small>{node.description}</small>
			</span>
		</Link>
	);
}

function AddonRow({ node }: { node: NodeEntry }) {
	return (
		<Link
			to="/nodes/$slug"
			params={{ slug: slugOf(node) }}
			className="node-row"
		>
			<span className="row-icon">
				<NodeIconOnly node={node} />
			</span>
			<span className="row-main">
				<b>{node.label}</b>
				<small>{node.description}</small>
			</span>
			<code>{node.type}</code>
			<ChevronRight aria-hidden strokeWidth={1.5} />
		</Link>
	);
}

function NodesPage() {
	const [query, setQuery] = useState("");
	const [filter, setFilter] = useState<Filter>("all");

	const needle = query.trim().toLowerCase();
	const matches = (n: NodeEntry) =>
		!needle ||
		`${n.label} ${n.description} ${n.type} ${n.pkg?.label ?? ""} ${categoryLabels(n)}`
			.toLowerCase()
			.includes(needle);

	const matchesFilter = (n: NodeEntry) => {
		if (filter === "all") return true;
		if (filter === "addons") return Boolean(n.pkg);
		if (filter.startsWith("cat:"))
			return Boolean(n.pkg?.categories.includes(filter.slice(4)));
		return !n.pkg && groupOf(n) === filter;
	};

	const sections = [
		...GROUPS.map((g) => ({
			id: g.id as Filter,
			kind: "core" as const,
			title: g.title as string,
			note: GROUP_NOTES[g.id],
			meta: undefined as string | undefined,
			items: allNodes.filter(
				(n) => !n.pkg && groupOf(n) === g.id && matches(n) && matchesFilter(n),
			),
		})),
		...packages.map((p) => ({
			id: packageFilter(p.name),
			kind: "package" as const,
			title: p.label,
			note: p.summary,
			meta: `v${p.version}`,
			items: allNodes.filter(
				(n) => n.pkg?.name === p.name && matches(n) && matchesFilter(n),
			),
		})),
	].filter((s) => s.items.length > 0);

	return (
		<>
			<SubHero>
				<header className="sub-head">
					<p className="eyebrow">Nodes</p>
					<h1>Every step you can use.</h1>
					<p>
						A workflow is a list of steps. Each step is called a node.{" "}
						{nodes.length} nodes are built in. {packages.length} add-ons give
						you more when you need them.
					</p>
					<div className="finder">
						<label className="search-pill">
							<Search aria-hidden strokeWidth={2} />
							<span className="sr-only">Search nodes</span>
							<input
								type="search"
								placeholder="Search nodes, for example Postgres"
								value={query}
								onChange={(e) => setQuery(e.target.value)}
								autoComplete="off"
								spellCheck={false}
							/>
						</label>
					</div>
				</header>
			</SubHero>

			<main className="page node-index">
				<div className="node-layout">
					<aside className="node-sidebar" aria-label="Browse nodes">
						{SIDEBAR.map((block) => (
							<div className="side-block" key={block.title ?? "all"}>
								{block.title && <h2>{block.title}</h2>}
								<div className="side-list">
									{block.items.map((item) => (
										<button
											key={item.id}
											type="button"
											className="side-item"
											aria-pressed={filter === item.id}
											onClick={() => setFilter(item.id)}
										>
											<span>{item.title}</span>
											<span>{item.count}</span>
										</button>
									))}
								</div>
							</div>
						))}
					</aside>

					<div className="node-results">
						{sections.length === 0 && (
							<div className="empty-box">
								<b>No nodes found.</b>
								<p>Try a shorter search, or clear the filter.</p>
							</div>
						)}

						{sections.map((s) => (
							<section
								className={`catalog-section catalog-${s.kind}`}
								key={`${s.id}-${s.title}`}
								aria-labelledby={`section-${s.id}`}
							>
								<header>
									<div>
										<h2 id={`section-${s.id}`}>
											{s.title}
											<span>{s.items.length}</span>
										</h2>
										<p>{s.note}</p>
									</div>
									{s.meta && (
										<div className="section-meta">
											<code>{s.meta}</code>
										</div>
									)}
								</header>
								{s.kind === "core" ? (
									<div className="node-cards">
										{s.items.map((n) => (
											<NodeCard key={n.type} node={n} />
										))}
									</div>
								) : (
									<div className="node-rows">
										{s.items.map((n) => (
											<AddonRow key={n.type} node={n} />
										))}
									</div>
								)}
							</section>
						))}
					</div>
				</div>

				<div className="callout">
					<div>
						<b>Want to read the code of a node?</b>
						<p>Each add-on lives in the zerodot-nodes repository.</p>
					</div>
					<a className="btn btn-dark btn-pill" href={NODES_REPO}>
						Open zerodot-nodes
					</a>
				</div>
			</main>

			<div className="page">
				<SiteFooter />
			</div>
		</>
	);
}
