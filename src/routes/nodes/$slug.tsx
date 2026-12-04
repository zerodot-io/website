import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, ChevronRight, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { Grid } from "#/components/NodeCard";
import { NodeIconOnly, NodeTile } from "#/components/NodeTile";
import { SiteFooter, SubHero } from "#/components/Site";
import nodeDocs from "#/data/node-docs.json";
import { type Item, items, titleOf, topicOf, topicsOf } from "#/lib/catalog";
import {
	allNodes,
	findNode,
	groupOf,
	isTrigger,
	type NodeEntry,
} from "#/lib/nodes";
import {
	breadcrumbJsonLd,
	clampDescription,
	jsonLd,
	seoHead,
	techArticleJsonLd,
} from "#/lib/seo";
import { NODES_REPO, REPO } from "#/lib/site";
import { nodeSiloLinks } from "#/lib/silo";

export const Route = createFileRoute("/nodes/$slug")({
	loader: ({ params }) => {
		const node = findNode(params.slug);
		if (!node) throw notFound();
		return node;
	},
	head: ({ loaderData, params }) => {
		const node = loaderData;
		const topic = node ? topicOf(node) : "other";
		const topicTitle = titleOf(topic);
		const title = node ? `${node.label} node | zerodot` : "Node | zerodot";
		const description = node
			? clampDescription(
					node.pkg
						? `${node.label} is a ${node.pkg.label} node for zerodot, self-hosted workflow automation. ${node.description}.`
						: `${node.label} is a built-in ${topicTitle.toLowerCase()} node for zerodot, self-hosted workflow automation. ${node.description}.`,
				)
			: "A node for zerodot, self-hosted workflow automation.";
		const path = `/nodes/${params.slug}`;
		return {
			...seoHead({ title, description, path }),
			scripts: [
				jsonLd(
					breadcrumbJsonLd([
						{ name: "Home", path: "/" },
						{ name: "Nodes", path: "/nodes" },
						...(node
							? [{ name: topicTitle, path: `/nodes/topic/${topic}` }]
							: []),
						{ name: node?.label ?? "Node", path },
					]),
				),
				jsonLd(
					techArticleJsonLd({
						headline: node ? `${node.label} node` : "zerodot node",
						description,
						path,
					}),
				),
			],
		};
	},
	notFoundComponent: NotFound,
	component: NodePage,
});

function NotFound() {
	return (
		<>
			<SubHero>
				<header className="sub-head">
					<p className="eyebrow">Nodes</p>
					<h1>No such node.</h1>
					<p>The link may be old, or the node may have a new name.</p>
					<div className="actions">
						<Link className="btn btn-dark btn-pill" to="/nodes">
							See all nodes
							<ChevronRight aria-hidden strokeWidth={2} />
						</Link>
					</div>
				</header>
			</SubHero>
			<div className="page">
				<SiteFooter />
			</div>
		</>
	);
}

/** One node as the editor draws it: icon square, ports, and name. */
function NodeCanvas({ node }: { node: NodeEntry }) {
	const ins = node.ports?.in ?? [];
	const outs = node.ports?.out ?? [];
	const height = Math.max(64, Math.max(ins.length, outs.length) * 24);
	const trigger = isTrigger(node);
	return (
		<div className="app-window" aria-hidden="true">
			<div className="app-bar">
				<span className="app-dots">
					<i />
					<i />
					<i />
				</span>
				<b>{node.label}</b>
			</div>
			<div className="canvas solo">
				<div className="rf-node">
					<div
						className="rf-box"
						data-trigger={trigger ? "true" : undefined}
						style={{ height }}
					>
						{trigger && <ZapMark />}
						<NodeIconOnly node={node} />
					</div>
					{ins.map((p, i) => (
						<span
							key={p}
							className="rf-handle"
							data-side="in"
							style={{ top: ((i + 1) / (ins.length + 1)) * height }}
						/>
					))}
					{outs.map((p, i) => {
						const top = ((i + 1) / (outs.length + 1)) * height;
						return (
							<span key={p}>
								<span className="rf-handle" data-side="out" style={{ top }} />
								{outs.length > 1 && (
									<span className="rf-port" style={{ top }}>
										{p}
									</span>
								)}
							</span>
						);
					})}
					<div className="rf-name" style={{ top: height + 6 }}>
						<b>{node.label}</b>
					</div>
				</div>
			</div>
		</div>
	);
}

function ZapMark() {
	return (
		<svg
			className="rf-zap"
			viewBox="0 0 24 24"
			aria-hidden="true"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
		</svg>
	);
}

/** HTML is generated at build time from our own synced package READMEs. */
function SyncedHtml({ html }: { html: string }) {
	// biome-ignore lint/security/noDangerouslySetInnerHtml: trusted synced content
	return <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />;
}

const portList = (ports: string[] | undefined, none: string) =>
	ports && ports.length > 0 ? (
		<span className="port-chips">
			{ports.map((p) => (
				<code key={p}>{p}</code>
			))}
		</span>
	) : (
		none
	);

/** The node type, with a button that copies it. */
function CopyType({ value }: { value: string }) {
	const [copied, setCopied] = useState(false);
	useEffect(() => {
		if (!copied) return;
		const t = window.setTimeout(() => setCopied(false), 1600);
		return () => window.clearTimeout(t);
	}, [copied]);
	return (
		<button
			type="button"
			className="meta-chip copy-chip"
			data-copied={copied ? "true" : undefined}
			aria-label={`Copy ${value}`}
			onClick={() => {
				navigator.clipboard?.writeText(value).then(() => setCopied(true));
			}}
		>
			<code>{value}</code>
			<span className="copy-icons" aria-hidden>
				<Copy strokeWidth={2} />
				<Check strokeWidth={2} />
			</span>
		</button>
	);
}

/** True when synced HTML only says that there is nothing, such as "None." */
const isEmptyDoc = (html: string | undefined) =>
	!html || /^none\.?$/i.test(html.replace(/<[^>]+>/g, "").trim());

const asItem = (n: NodeEntry): Item => ({
	key: n.type,
	label: n.label,
	description: n.description,
	node: n,
	topics: [],
	text: "",
});

function NodePage() {
	const node = Route.useLoaderData();
	const pkg = node.pkg;
	const topic = topicOf(node);
	const topicTitle = titleOf(topic);
	const allTopicIds = [
		...new Set([
			...topicsOf(node),
			...(pkg && isTrigger(node) ? ["trigger"] : []),
		]),
	];
	const doc = nodeDocs.nodes[node.type as keyof typeof nodeDocs.nodes];
	const credentialDoc = pkg
		? nodeDocs.packages[pkg.name as keyof typeof nodeDocs.packages]?.credential
		: undefined;
	const showLogins =
		node.credentialTypes.length > 0 || !isEmptyDoc(credentialDoc);

	/* Nodes from the same package or group first, then more from the same topic. */
	const siblings = allNodes
		.filter((n) =>
			pkg ? n.pkg?.name === pkg.name : !n.pkg && groupOf(n) === groupOf(node),
		)
		.filter((n) => n.type !== node.type)
		.map(asItem);
	const sameTopic = items.filter(
		(i) =>
			i.topics.includes(topic) &&
			i.node.type !== node.type &&
			i.pkg?.name !== pkg?.name &&
			!siblings.some((s) => s.key === i.key),
	);
	const related =
		pkg && siblings.length >= 6
			? siblings
			: [...siblings, ...sameTopic].slice(0, 6);
	const relatedTitle =
		siblings.length > 0 && pkg
			? `More in ${pkg.label}`
			: `More in ${topicTitle}`;
	const siloLinks = nodeSiloLinks(node, topic, topicTitle);
	const sourceUrl = pkg
		? `${NODES_REPO}/tree/main/packages/${pkg.name.replace(/^@zerodot\//, "")}`
		: REPO;

	return (
		<>
			<SubHero wide>
				<header className="node-hero">
					<div>
						<nav className="crumb" aria-label="Breadcrumb">
							<Link to="/nodes">Nodes</Link>
							<ChevronRight aria-hidden strokeWidth={2} />
							<Link to="/nodes/topic/$topic" params={{ topic }}>
								{topicTitle}
							</Link>
						</nav>
						<h1>{node.label}</h1>
						<p className="node-lede">{node.description}.</p>
						<div className="meta-row">
							<CopyType value={node.type} />
							<span className="meta-chip">
								{pkg ? `v${pkg.version}` : "Built in"}
							</span>
							<a className="link-arrow" href={sourceUrl} rel="noreferrer">
								Source
								<ChevronRight aria-hidden strokeWidth={2} />
							</a>
						</div>
					</div>
					<NodeCanvas node={node} />
				</header>
			</SubHero>

			<main className="page wide node-detail">
				<div className="node-main">
					{pkg && (
						<section className="doc-block" aria-labelledby="add">
							<h2 id="add">Install</h2>
							<p>{pkg.description}</p>
							<div className="mock-list install-row">
								<div>
									<NodeTile node={node} />
									<b>{pkg.label}</b>
									<span className="mock-pkg">{pkg.name}</span>
									<span className="mock-btn">Install</span>
								</div>
							</div>
							<ol className="howto">
								<li>
									Open <b>System</b>, then <b>Nodes</b>.
								</li>
								<li>
									Find <b>{pkg.label}</b> and click Install.
								</li>
								<li>Use the new nodes at once. You do not restart.</li>
							</ol>
						</section>
					)}

					{doc && (
						<section className="doc-block" aria-labelledby="how">
							<h2 id="how">How it works</h2>
							{pkg && (
								<p>
									<b>{node.label}</b> (<code>{node.type}</code>) is{" "}
									{isTrigger(node)
										? "a trigger node"
										: "an action node"}{" "}
									in the <b>{pkg.label}</b> package ({pkg.name}):{" "}
									{node.description}.
								</p>
							)}
							<SyncedHtml html={doc} />
						</section>
					)}

					{!doc && !pkg && (
						<section className="doc-block" aria-labelledby="role">
							<h2 id="role">How it fits in a workflow</h2>
							<p>
								<b>{node.label}</b> (<code>{node.type}</code>) is a built-in{" "}
								<Link to="/nodes/topic/$topic" params={{ topic }}>
									{topicTitle.toLowerCase()}
								</Link>{" "}
								step included with every zerodot server—no package install
								required.{" "}
								{isTrigger(node)
									? "Place it at the start of a workflow to begin a run."
									: "Connect it after a trigger or any earlier step on the canvas."}
							</p>
						</section>
					)}

					{node.actions && node.actions.length > 0 && (
						<section className="doc-block" aria-labelledby="actions">
							<h2 id="actions">Supported operations</h2>
							<ul className="compare-list">
								{node.actions.map((action) => (
									<li key={action}>{action}</li>
								))}
							</ul>
						</section>
					)}

					{node.fields.length > 0 && (
						<section className="doc-block" aria-labelledby="settings">
							<h2 id="settings">Options</h2>
							<ul className="fields">
								{node.fields.map((f) => (
									<li key={f.name}>
										<div className="field-head">
											<code className="field-name">{f.name}</code>
											<span className="field-type">
												{f.type}
												{f.required ? " · required" : ""}
											</span>
										</div>
										{f.description && <p>{f.description}</p>}
										{f.options && (
											<p className="field-opts">
												{f.options.map((o) => (
													<code key={o}>{o}</code>
												))}
											</p>
										)}
										{f.default !== undefined && f.default !== "" && (
											<p className="field-default">
												Starts as <code>{JSON.stringify(f.default)}</code>
											</p>
										)}
									</li>
								))}
							</ul>
						</section>
					)}

					{showLogins && (
						<section className="doc-block" aria-labelledby="creds">
							<h2 id="creds">Logins it can use</h2>
							{node.credentialTypes.length > 0 && (
								<>
									<p>
										This node can use these saved logins. zerodot keeps each one
										encrypted. See{" "}
										<Link to="/docs/$slug" params={{ slug: "use-credentials" }}>
											the credentials guide
										</Link>
										.
									</p>
									<span className="port-chips">
										{node.credentialTypes.map((c) => (
											<code key={c}>{c}</code>
										))}
									</span>
								</>
							)}
							{!isEmptyDoc(credentialDoc) && credentialDoc && (
								<SyncedHtml html={credentialDoc} />
							)}
						</section>
					)}

					<section className="doc-block" aria-labelledby="node-guides">
						<h2 id="node-guides">Guides and related hubs</h2>
						<div className="compare-cards">
							{siloLinks.map((link) => (
								<Link
									key={`${link.to}-${link.label}`}
									to={link.to as "/nodes"}
									params={link.params as never}
									className="compare-card"
								>
									<span className="compare-card-head">
										<b>{link.label}</b>
										<ChevronRight aria-hidden strokeWidth={2} />
									</span>
									{link.note && <p>{link.note}</p>}
								</Link>
							))}
						</div>
					</section>
				</div>

				<aside className="glance" aria-label="At a glance">
					<dl>
						<div>
							<dt>Kind</dt>
							<dd>{pkg ? "Install from the editor" : "Built in"}</dd>
						</div>
						<div>
							<dt>{allTopicIds.length > 1 ? "Topics" : "Topic"}</dt>
							<dd>
								{allTopicIds.map((tId, i) => (
									<span key={tId}>
										{i > 0 && ", "}
										<Link to="/nodes/topic/$topic" params={{ topic: tId }}>
											{titleOf(tId)}
										</Link>
									</span>
								))}
							</dd>
						</div>
						{node.ports && (
							<>
								<div>
									<dt>Starts from</dt>
									<dd>
										{portList(node.ports.in, "Nothing. It starts a workflow.")}
									</dd>
								</div>
								<div>
									<dt>Goes to</dt>
									<dd>
										{portList(node.ports.out, "Nothing. The workflow ends.")}
									</dd>
								</div>
							</>
						)}
						<div>
							<dt>Options</dt>
							<dd>
								{node.fields.length ||
									(pkg ? "Shown in the editor after install" : "None")}
							</dd>
						</div>
						{pkg && (
							<div>
								<dt>Package</dt>
								<dd>
									<code>{pkg.name}</code>
								</dd>
							</div>
						)}
					</dl>
				</aside>
			</main>

			{related.length > 0 && (
				<section className="page wide related" aria-labelledby="more">
					<h2 id="more">{relatedTitle}</h2>
					<Grid list={related} />
				</section>
			)}

			<div className="page wide">
				<SiteFooter />
			</div>
		</>
	);
}
