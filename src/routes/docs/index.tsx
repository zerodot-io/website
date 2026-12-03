import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { SiteFooter, SubHero } from "#/components/Site";
import { DOC_GROUPS, docs, getGroupSubgroups } from "#/lib/docs";
import { breadcrumbJsonLd, jsonLd, seoHead } from "#/lib/seo";

export const Route = createFileRoute("/docs/")({
	head: () => ({
		...seoHead({
			title: "Docs | zerodot",
			description:
				"Install zerodot on Docker or a server, run your first workflow, and learn how webhooks, nodes, credentials, and scaling work.",
			path: "/docs",
		}),
		scripts: [
			jsonLd(
				breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "Docs", path: "/docs" },
				]),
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
			</main>

			<div className="page">
				<SiteFooter />
			</div>
		</>
	);
}
