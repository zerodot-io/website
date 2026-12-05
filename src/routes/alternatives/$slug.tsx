import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CompareTable } from "#/components/CompareTable";
import { SiteFooter, SubHero } from "#/components/Site";
import {
	alternatives,
	CHECKED,
	factRows,
	findAlternative,
} from "#/lib/alternatives";
import {
	breadcrumbJsonLd,
	faqJsonLd,
	howToJsonLd,
	jsonLd,
	seoHead,
	techArticleJsonLd,
} from "#/lib/seo";
import { INSTALL_URL } from "#/lib/site";

export const Route = createFileRoute("/alternatives/$slug")({
	loader: ({ params }) => {
		const alt = findAlternative(params.slug);
		if (!alt) throw notFound();
		return alt;
	},
	head: ({ loaderData, params }) => {
		const alt = loaderData;
		const path = `/alternatives/${params.slug}`;
		return {
			...seoHead({
				title: alt?.title ?? "Alternative to zerodot",
				description: alt?.description ?? "Compare workflow automation tools.",
				path,
			}),
			scripts: [
				jsonLd(
					breadcrumbJsonLd([
						{ name: "Home", path: "/" },
						{ name: "Alternatives", path: "/alternatives" },
						{
							name: alt?.name ?? "Alternative",
							path,
						},
					]),
				),
				...(alt
					? [
							jsonLd(
								techArticleJsonLd({
									headline: alt.h1,
									description: alt.description,
									path,
								}),
							),
							jsonLd(
								howToJsonLd({
									name: `How to move from ${alt.name} to zerodot`,
									description: alt.lede,
									path,
									steps: alt.move.map((text, idx) => ({
										name: `Step ${idx + 1}`,
										text,
									})),
								}),
							),
						]
					: []),
				jsonLd(faqJsonLd(alt?.faq ?? [])),
			],
		};
	},
	notFoundComponent: NotFound,
	component: AlternativePage,
});

function NotFound() {
	return (
		<>
			<SubHero>
				<header className="sub-head">
					<p className="eyebrow">Alternatives</p>
					<h1>No such comparison.</h1>
					<p>Pick one of the tools we compare on the alternatives page.</p>
					<div className="actions">
						<Link className="btn btn-dark btn-pill" to="/alternatives">
							All comparisons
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

function AlternativePage() {
	const alt = Route.useLoaderData();
	const others = alternatives.filter((a) => a.slug !== alt.slug);

	return (
		<>
			<SubHero>
				<header className="sub-head">
					<Link className="crumb" to="/alternatives">
						<ChevronLeft aria-hidden strokeWidth={2} />
						All alternatives
					</Link>
					<p className="eyebrow">Compared with zerodot</p>
					<h1>{alt.h1}</h1>
					<p>{alt.lede}</p>
					<div className="actions">
						<a className="btn btn-dark btn-pill" href={INSTALL_URL}>
							Install zerodot
							<ChevronRight aria-hidden strokeWidth={2} />
						</a>
						<Link className="link-arrow" to="/pricing">
							See pricing
							<ChevronRight aria-hidden strokeWidth={2} />
						</Link>
					</div>
				</header>
			</SubHero>

			<main className="page compare-page">
				<section aria-labelledby="glance">
					<h2 id="glance">{alt.name} and zerodot, side by side</h2>
					<CompareTable
						firstColLabel="Fact"
						columns={[
							{ key: alt.slug, label: alt.name },
							{ key: "zerodot", label: "zerodot", isUs: true },
						]}
						rows={factRows(alt.facts).map((row) => ({
							key: row.label,
							label: row.label,
							cells: {
								[alt.slug]: row.them,
								zerodot: row.us,
							},
						}))}
					/>
					<p className="compare-note">
						Facts checked {CHECKED}. Prices and license terms can change; the
						vendor links at the bottom are the source of truth.
					</p>
				</section>

				<section className="node-group" aria-labelledby="different">
					<header>
						<h2 id="different">Where zerodot is different</h2>
					</header>
					<div className="compare-points">
						{alt.why.map((point) => (
							<article key={point.title}>
								<h3>{point.title}</h3>
								<p>{point.body}</p>
							</article>
						))}
					</div>
				</section>

				<section className="node-group" aria-labelledby="honest">
					<header>
						<h2 id="honest">Be honest about the trade-offs</h2>
						<span>
							The right tool depends on the work. Here is where {alt.name} wins,
							and what you give up with zerodot.
						</span>
					</header>
					<div className="compare-split">
						<div>
							<h3>{alt.name} is the better choice when you need</h3>
							<ul className="compare-list">
								{alt.better.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</div>
						<div>
							<h3>What zerodot does not have</h3>
							<ul className="compare-list">
								{alt.tradeoffs.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</div>
					</div>
				</section>

				<section className="node-group" aria-labelledby="move">
					<header>
						<h2 id="move">How to move</h2>
					</header>
					<ol className="howto">
						{alt.move.map((step) => (
							<li key={step}>{step}</li>
						))}
					</ol>
				</section>

				<section className="node-group" aria-labelledby="faq">
					<header>
						<h2 id="faq">Common questions</h2>
					</header>
					<div className="compare-faq">
						{alt.faq.map((item) => (
							<details key={item.q}>
								<summary>{item.q}</summary>
								<p>{item.a}</p>
							</details>
						))}
					</div>
				</section>

				<section className="node-group" aria-labelledby="compare-more">
					<header>
						<h2 id="compare-more">More comparisons</h2>
					</header>
					<div className="compare-cards">
						{others.map((other) => (
							<Link
								key={other.slug}
								to="/alternatives/$slug"
								params={{ slug: other.slug }}
								className="compare-card"
							>
								<span className="compare-card-head">
									<b>{other.name}</b>
									<ChevronRight aria-hidden strokeWidth={2} />
								</span>
								<p>{other.lede}</p>
							</Link>
						))}
					</div>
				</section>

				<section className="compare-cta" aria-labelledby="try">
					<h2 id="try">Run zerodot on your server.</h2>
					<p>
						One Docker Compose file. No account, no execution meter, no
						telemetry. Then install the nodes you need.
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
							See all nodes
							<ChevronRight aria-hidden strokeWidth={2} />
						</Link>
					</div>
				</section>

				<footer className="compare-sources">
					<h2>Sources</h2>
					<ul>
						{alt.sources.map((source) => (
							<li key={source.href}>
								<a href={source.href} rel="noreferrer">
									{source.label}
								</a>
							</li>
						))}
						<li>
							<Link to="/benchmark">Our benchmark and method</Link>
						</li>
						<li>
							<Link to="/pricing">Commercial license and AGPL-3.0 terms</Link>
						</li>
						<li>
							<Link to="/docs/$slug" params={{ slug: "install" }}>
								Linux server install guide
							</Link>
						</li>
						<li>
							<Link to="/ai">Build self-hosted AI agents</Link>
						</li>
						<li>
							<Link to="/nodes/topic/$topic" params={{ topic: "ai" }}>
								AI agent &amp; MCP nodes
							</Link>
						</li>
					</ul>
				</footer>
			</main>

			<div className="page">
				<SiteFooter />
			</div>
		</>
	);
}
