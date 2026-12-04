import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { SiteFooter, SubHero } from "#/components/Site";
import {
	alternatives,
	CHECKED,
	type ComparisonFacts,
	US,
} from "#/lib/alternatives";
import {
	breadcrumbJsonLd,
	collectionJsonLd,
	jsonLd,
	seoHead,
} from "#/lib/seo";

const altDescription =
	"Compare zerodot with n8n, Zapier, Windmill, and Activepieces: license, self-hosting, pricing meter, and workflow style, checked in November 2026.";

export const Route = createFileRoute("/alternatives/")({
	head: () => ({
		...seoHead({
			title: "Self-hosted automation alternatives compared | zerodot",
			description: altDescription,
			path: "/alternatives",
		}),
		scripts: [
			jsonLd(
				breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "Alternatives", path: "/alternatives" },
				]),
			),
			jsonLd(
				collectionJsonLd({
					name: "zerodot alternatives compared",
					description: altDescription,
					path: "/alternatives",
					items: alternatives.map((alt) => ({
						name: `${alt.name} alternative`,
						path: `/alternatives/${alt.slug}`,
					})),
				}),
			),
		],
	}),
	component: AlternativesPage,
});

const ROWS: { key: keyof ComparisonFacts; label: string }[] = [
	{ key: "license", label: "License" },
	{ key: "hosting", label: "Self-hosted" },
	{ key: "free", label: "Free self-hosted" },
	{ key: "meter", label: "Pricing meter" },
	{ key: "paid", label: "Paid entry" },
];

function AlternativesPage() {
	return (
		<>
			<SubHero>
				<header className="sub-head">
					<p className="eyebrow">Alternatives</p>
					<h1>Compare the self-hosted options.</h1>
					<p>
						Automation tools look alike until you read the license, the pricing
						meter, and where the data runs. These are the four tools people
						compare with zerodot, with the facts we checked.
					</p>
				</header>
			</SubHero>

			<main className="page compare-page">
				<section aria-labelledby="matrix">
					<h2 id="matrix">At a glance</h2>
					<div className="compare-table-wrap">
						<table className="compare-table">
							<thead>
								<tr>
									<th scope="col">Fact</th>
									<th scope="col">zerodot</th>
									{alternatives.map((alt) => (
										<th key={alt.slug} scope="col">
											{alt.name}
										</th>
									))}
								</tr>
							</thead>
							<tbody>
								{ROWS.map((row) => (
									<tr key={row.key}>
										<th scope="row">{row.label}</th>
										<td className="is-us">{US.facts[row.key]}</td>
										{alternatives.map((alt) => (
											<td key={alt.slug}>{alt.facts[row.key]}</td>
										))}
									</tr>
								))}
							</tbody>
						</table>
					</div>
					<p className="compare-note">
						Vendor facts checked {CHECKED}. Prices change; the linked vendor
						page is the source of truth.
					</p>
				</section>

				<section className="node-group" aria-labelledby="pick">
					<header>
						<h2 id="pick">Pick the comparison</h2>
					</header>
					<div className="compare-cards">
						{alternatives.map((alt) => (
							<Link
								key={alt.slug}
								to="/alternatives/$slug"
								params={{ slug: alt.slug }}
								className="compare-card"
							>
								<span className="compare-card-head">
									<b>{alt.name}</b>
									<ChevronRight aria-hidden strokeWidth={2} />
								</span>
								<p>{alt.lede}</p>
							</Link>
						))}
					</div>
				</section>

				<section className="compare-cta" aria-labelledby="try">
					<h2 id="try">Try zerodot on your own server.</h2>
					<p>
						Docker Compose, one command, and no account. Install the packages
						you need after it starts.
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
						<Link className="link-arrow" to="/benchmark">
							See the benchmark
							<ChevronRight aria-hidden strokeWidth={2} />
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
