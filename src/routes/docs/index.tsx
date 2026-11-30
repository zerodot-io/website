import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { SiteFooter, SubHero } from "#/components/Site";
import { DOC_GROUPS, docs } from "#/lib/docs";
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

const GROUP_NOTES: Record<string, string> = {
	Guides: "Do your daily work in zerodot.",
	"Self-hosting": "Run and keep zerodot on your own server.",
	"Build nodes": "Make, publish, and share node packages.",
	Reference: "How each part of zerodot works.",
};

const startDocs = docs.filter((d) => d.group === START_GROUP);
const otherGroups = DOC_GROUPS.filter((g) => g !== START_GROUP);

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

			<main className="page docs-home">
				<section className="docs-start" aria-labelledby="docs-start">
					<h2 id="docs-start" className="docs-label">
						Start here
					</h2>
					<ol className="docs-steps">
						{startDocs.map((d, i) => (
							<li key={d.slug}>
								<Link
									to="/docs/$slug"
									params={{ slug: d.slug }}
									className="docs-step"
								>
									<span className="docs-step-n" aria-hidden="true">
										{String(i + 1).padStart(2, "0")}
									</span>
									<b>{d.title}</b>
									<small>{d.summary}</small>
								</Link>
							</li>
						))}
					</ol>
				</section>

				{otherGroups.map((group) => {
					const pages = docs.filter((d) => d.group === group);
					const id = `docs-${group.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
					return (
						<section key={group} className="docs-group" aria-labelledby={id}>
							<header>
								<h2 id={id} className="docs-label">
									{group}
								</h2>
								{GROUP_NOTES[group] && <p>{GROUP_NOTES[group]}</p>}
							</header>
							<ul className="docs-list">
								{pages.map((d) => (
									<li key={d.slug}>
										<Link to="/docs/$slug" params={{ slug: d.slug }}>
											<b>{d.title}</b>
											<small>{d.summary}</small>
											<ChevronRight aria-hidden strokeWidth={2} />
										</Link>
									</li>
								))}
							</ul>
						</section>
					);
				})}
			</main>

			<div className="page">
				<SiteFooter />
			</div>
		</>
	);
}
