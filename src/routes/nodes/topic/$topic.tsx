import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Grid } from "#/components/NodeCard";
import { SiteFooter, SubHero } from "#/components/Site";
import { nodesInTopic, TOPICS, titleOf } from "#/lib/catalog";
import { GROUPS, slugOf } from "#/lib/nodes";
import {
	breadcrumbJsonLd,
	clampDescription,
	collectionJsonLd,
	jsonLd,
	seoHead,
} from "#/lib/seo";
import { TOPIC_INTROS, topicSiloLinks } from "#/lib/silo";

const coreGroupIds: string[] = GROUPS.map((g) => g.id);

export const Route = createFileRoute("/nodes/topic/$topic")({
	loader: ({ params }) => {
		const topic = TOPICS.find((t) => t.id === params.topic);
		if (!topic) throw notFound();
		const list = nodesInTopic(topic.id);
		return { topic, list };
	},
	head: ({ loaderData, params }) => {
		const topic = loaderData?.topic;
		const list = loaderData?.list ?? [];
		const title = topic
			? `${topic.title} nodes and integrations | zerodot`
			: "Node topic | zerodot";
		const intro =
			(topic && TOPIC_INTROS[topic.id]) ??
			`Self-hosted ${topic?.title.toLowerCase() ?? "workflow"} nodes for zerodot.`;
		const description = clampDescription(
			`${intro} Explore ${list.length} ${topic?.title.toLowerCase() ?? ""} nodes in zerodot, self-hosted workflow automation.`,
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
						items: list.map((item) => ({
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
	const { topic, list } = Route.useLoaderData();
	const isCoreTopic = topic.id !== "other" && coreGroupIds.includes(topic.id);
	const intro =
		TOPIC_INTROS[topic.id] ??
		`Self-hosted ${topic.title.toLowerCase()} nodes you can run in zerodot workflows.`;
	const siloLinks = topicSiloLinks(topic.id, isCoreTopic);
	const otherTopics = TOPICS.filter((t) => t.id !== topic.id).slice(0, 6);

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
						{intro} Browse all {list.length}{" "}
						{list.length === 1 ? "node" : "nodes"} in this category.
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
						All {topic.title.toLowerCase()} nodes <span>{list.length}</span>
					</h2>
					<Grid list={list} />
				</section>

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
