import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Grid } from "#/components/NodeCard";
import { SiteFooter, SubHero } from "#/components/Site";
import { type Item, nodesInTopic, TOPICS, titleOf } from "#/lib/catalog";
import { allNodes, GROUPS, isTrigger, slugOf } from "#/lib/nodes";
import {
	breadcrumbJsonLd,
	clampDescription,
	collectionJsonLd,
	jsonLd,
	seoHead,
} from "#/lib/seo";
import {
	relatedTopicsFor,
	TOPIC_INTROS,
	topicSiloLinks,
} from "#/lib/silo";

const coreGroupIds: string[] = GROUPS.map((g) => g.id);

const appTriggerItems: Item[] = allNodes
	.filter((n) => n.pkg && isTrigger(n))
	.map((n) => ({
		key: n.type,
		label: n.label,
		description: n.description,
		node: n,
		topics: ["trigger"],
		text: `${n.label} ${n.description} ${n.type}`.toLowerCase(),
		pkg: n.pkg,
	}));

function topicMetaTitle(topicId: string, topicTitle: string): string {
	if (topicId === "trigger") return "Trigger nodes and webhooks | zerodot";
	if (coreGroupIds.includes(topicId) && topicId !== "other") {
		return `${topicTitle} workflow nodes | zerodot`;
	}
	if (topicId === "other") {
		return "HTTP, Code, and core utility nodes | zerodot";
	}
	return `${topicTitle} integrations and nodes | zerodot`;
}

export const Route = createFileRoute("/nodes/topic/$topic")({
	loader: ({ params }) => {
		const topic = TOPICS.find((t) => t.id === params.topic);
		if (!topic) throw notFound();
		const list = nodesInTopic(topic.id);
		const appTriggers = topic.id === "trigger" ? appTriggerItems : [];
		return { topic, list, appTriggers };
	},
	head: ({ loaderData, params }) => {
		const topic = loaderData?.topic;
		const list = loaderData?.list ?? [];
		const appTriggers = loaderData?.appTriggers ?? [];
		const allItems = [...list, ...appTriggers];
		const title = topic
			? topicMetaTitle(topic.id, topic.title)
			: "Node topic | zerodot";
		const intro =
			(topic && TOPIC_INTROS[topic.id]) ??
			`Self-hosted ${topic?.title.toLowerCase() ?? "workflow"} nodes for zerodot.`;
		const description = clampDescription(
			`${intro} Explore ${allItems.length} ${topic?.title.toLowerCase() ?? ""} nodes in zerodot, self-hosted workflow automation.`,
		);
		const path = `/nodes/topic/${params.topic}`;
		return {
			...seoHead({ title, description, path }),
			scripts: [
				jsonLd(
					breadcrumbJsonLd([
						{ name: "Home", path: "/" },
						{ name: "Nodes", path: "/nodes" },
						{ name: topic?.title ?? titleOf(params.topic), path },
					]),
				),
				jsonLd(
					collectionJsonLd({
						name: `${topic?.title ?? params.topic} nodes`,
						description,
						path,
						items: allItems.map((item) => ({
							name: item.label,
							path: `/nodes/${slugOf(item.node)}`,
						})),
					}),
				),
			],
		};
	},
	notFoundComponent: NotFound,
	component: TopicPage,
});

function NotFound() {
	return (
		<>
			<SubHero>
				<header className="sub-head">
					<p className="eyebrow">Nodes</p>
					<h1>No such topic.</h1>
					<p>Pick a topic from the full node catalog.</p>
					<div className="actions">
						<Link className="btn btn-dark btn-pill" to="/nodes">
							All nodes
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

function TopicPage() {
	const { topic, list, appTriggers } = Route.useLoaderData();
	const isCoreTopic = topic.id !== "other" && coreGroupIds.includes(topic.id);
	const intro =
		TOPIC_INTROS[topic.id] ??
		`Self-hosted ${topic.title.toLowerCase()} nodes you can run in zerodot workflows.`;
	const siloLinks = topicSiloLinks(topic.id);
	const otherTopics = relatedTopicsFor(topic.id, TOPICS, 6);
	const totalDisplayed = list.length + appTriggers.length;

	return (
		<>
			<SubHero wide>
				<header className="sub-head">
					<Link className="crumb" to="/nodes">
						<ChevronLeft aria-hidden strokeWidth={2} />
						All nodes
					</Link>
					<p className="eyebrow">
						{isCoreTopic ? "Core steps" : "Integrations"}
					</p>
					<h1>{topic.title} nodes</h1>
					<p>
						{intro} Browse all {totalDisplayed}{" "}
						{totalDisplayed === 1 ? "node" : "nodes"} in this category.
					</p>
					<div className="actions">
						<Link
							className="btn btn-dark btn-pill"
							to="/docs/$slug"
							params={{ slug: "quick-start" }}
						>
							Quick start
							<ChevronRight aria-hidden strokeWidth={2} />
						</Link>
						<Link className="link-arrow" to="/nodes">
							Search all nodes
							<ChevronRight aria-hidden strokeWidth={2} />
						</Link>
					</div>
				</header>
			</SubHero>

			<main className="page wide docs-home">
				<section className="cat-section" aria-labelledby="topic-nodes">
					<h2 id="topic-nodes">
						{appTriggers.length > 0
							? "Built-in triggers"
							: `All ${topic.title.toLowerCase()} nodes`}{" "}
						<span>{list.length}</span>
					</h2>
					<Grid list={list} />
				</section>

				{appTriggers.length > 0 && (
					<section className="cat-section" aria-labelledby="app-triggers">
						<h2 id="app-triggers">
							App triggers in packages <span>{appTriggers.length}</span>
						</h2>
						<Grid list={appTriggers} />
					</section>
				)}

				<section className="node-group" aria-labelledby="topic-guides">
					<header>
						<h2 id="topic-guides">Guides and comparisons</h2>
					</header>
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

				<section className="node-group" aria-labelledby="more-topics">
					<header>
						<h2 id="more-topics">More node topics</h2>
					</header>
					<div className="compare-cards">
						{otherTopics.map((other) => (
							<Link
								key={other.id}
								to="/nodes/topic/$topic"
								params={{ topic: other.id }}
								className="compare-card"
							>
								<span className="compare-card-head">
									<b>{other.title}</b>
									<ChevronRight aria-hidden strokeWidth={2} />
								</span>
								<p>
									{TOPIC_INTROS[other.id] ??
										`Explore ${other.title.toLowerCase()} nodes in zerodot.`}
								</p>
							</Link>
						))}
					</div>
				</section>
			</main>

			<div className="page wide">
				<SiteFooter />
			</div>
		</>
	);
}
