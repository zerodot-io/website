import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { SiteFooter, SubHero } from "#/components/Site";
import { DOC_GROUPS, docs, getGroupSubgroups } from "#/lib/docs";
import {
	breadcrumbJsonLd,
	collectionJsonLd,
	jsonLd,
	seoHead,
} from "#/lib/seo";

const docsDescription =
	"Install zerodot on Docker or a Linux server, run your first workflow, and learn how webhooks, nodes, credentials, API keys, and scaling work.";

export const Route = createFileRoute("/docs/")({
	head: () => ({
		...seoHead({
			title: "Documentation and self-hosting guides | zerodot",
			description: docsDescription,
			path: "/docs",
		}),
		scripts: [
			jsonLd(
				breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "Docs", path: "/docs" },
				]),
			),
			jsonLd(
				collectionJsonLd({
					name: "zerodot documentation",
					description: docsDescription,
					path: "/docs",
					items: docs.map((d) => ({
						name: d.title,
						path: `/docs/${d.slug}`,
					})),
				}),
			),
		],
	}),
	component: DocsHome,
});

const START_GROUP = "Start here";

const groupId = (group: string) =>
	group.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function DocsHome() {
	return (
		<>
			<SubHero>
				<header className="sub-head">
					<p className="eyebrow">Docs</p>
					<h1>Learn zerodot.</h1>
					<p>
						Start with the quick start, or install zerodot on your own server.
						The reference tells how each part works.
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
						<Link
							className="link-arrow"
							to="/docs/$slug"
							params={{ slug: "install" }}
						>
							Install on a server
							<ChevronRight aria-hidden strokeWidth={2} />
						</Link>
					</div>
				</header>
			</SubHero>

			<main className="page wide docs-home">
				<div className="cat-layout">
					<aside className="cat-side" aria-label="Topics">
						<nav className="cat-side-list">
							{DOC_GROUPS.map((group) => (
								<a
									key={group}
									className="side-item"
									href={`#${groupId(group)}`}
								>
									<span>{group}</span>
									<span>{docs.filter((d) => d.group === group).length}</span>
								</a>
							))}
						</nav>
					</aside>

					<div className="cat-results">
						{DOC_GROUPS.map((group) => {
							const subgroups = getGroupSubgroups(group);
							const count = subgroups.reduce(
								(total, s) => total + s.pages.length,
								0,
							);
							const start = group === START_GROUP;
							return (
								<section
									key={group}
									id={groupId(group)}
									className="cat-section"
									aria-labelledby={`${groupId(group)}-h`}
								>
									<h2 id={`${groupId(group)}-h`}>
										{group} <span>{count}</span>
									</h2>
									{subgroups.map((sub) => (
										<div key={sub.name ?? "_default"} className="cat-subgroup">
											{sub.name && <h3 className="cat-subhead">{sub.name}</h3>}
											<div className={start ? "cat-grid start" : "cat-grid"}>
												{sub.pages.map((d, i) => (
													<Link
														key={d.slug}
														to="/docs/$slug"
														params={{ slug: d.slug }}
														className="cat-card"
													>
														{start && (
															<span className="doc-num" aria-hidden="true">
																{i + 1}
															</span>
														)}
														<span>
															<b>{d.title}</b>
															<small>{d.summary}</small>
														</span>
													</Link>
												))}
											</div>
										</div>
									))}
								</section>
							);
						})}
					</div>
				</div>

				<section className="node-group" aria-labelledby="docs-explore">
					<header>
						<h2 id="docs-explore">Explore more of zerodot</h2>
					</header>
					<div className="compare-cards">
						<Link to="/nodes" className="compare-card">
							<span className="compare-card-head">
								<b>Node catalog</b>
								<ChevronRight aria-hidden strokeWidth={2} />
							</span>
							<p>
								Browse built-in steps and installable service integrations by
								topic.
							</p>
						</Link>
						<Link to="/benchmark" className="compare-card">
							<span className="compare-card-head">
								<b>1 vCPU server benchmark</b>
								<ChevronRight aria-hidden strokeWidth={2} />
							</span>
							<p>
								Measured webhook throughput, latency, cold start, and memory vs
								n8n and Windmill.
							</p>
						</Link>
						<Link to="/alternatives" className="compare-card">
							<span className="compare-card-head">
								<b>Compare alternatives</b>
								<ChevronRight aria-hidden strokeWidth={2} />
							</span>
							<p>
								Compare license, telemetry, and pricing models with n8n, Zapier,
								Windmill, and Activepieces.
							</p>
						</Link>
						<Link to="/pricing" className="compare-card">
							<span className="compare-card-head">
								<b>Pricing and AGPL license</b>
								<ChevronRight aria-hidden strokeWidth={2} />
							</span>
							<p>
								Free under AGPL-3.0, or commercial licenses when keeping changes
								private.
							</p>
						</Link>
					</div>
				</section>
			</main>

			<div className="page">
				<SiteFooter />
			</div>
		</>
	);
}
