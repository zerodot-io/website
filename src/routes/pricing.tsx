import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { Accordion, type AccordionEntry } from "#/components/Accordion";
import { SiteFooter, SubHero } from "#/components/Site";
import { BILLING, type Billing, planOf, TIERS } from "#/lib/pricing";
import {
	breadcrumbJsonLd,
	faqJsonLd,
	jsonLd,
	seoHead,
	SITE_URL,
} from "#/lib/seo";
import { LICENSE_URL, REPO } from "#/lib/site";

export const Route = createFileRoute("/pricing")({
	head: () => ({
		...seoHead({
			title: "Pricing and commercial license | zerodot",
			description:
				"zerodot is free under AGPL-3.0. Commercial licenses start at $49 one time, so you can keep your changes private. Compare Hobby, Team, Business, and Enterprise.",
			path: "/pricing",
		}),
		scripts: [
			jsonLd(
				breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: "Pricing", path: "/pricing" },
				]),
			),
			jsonLd({
				"@context": "https://schema.org",
				"@type": "Product",
				name: "zerodot commercial license",
				image: `${SITE_URL}/og.png`,
				description:
					"A commercial license for zerodot, self-hosted workflow automation, for teams that want to keep their changes private.",
				brand: { "@type": "Brand", name: "zerodot" },
				offers: TIERS.flatMap((tier) =>
					[tier, ...(tier.monthly ? [tier.monthly] : [])].map((plan) => {
						const numeric = plan.price.replace(/[^0-9.]/g, "");
						const isStarting = plan.price.toLowerCase().startsWith("from");
						return {
							"@type": "Offer",
							name: `${tier.name} (${plan.period})`,
							price: numeric,
							priceCurrency: "USD",
							...(isStarting
								? {
										priceSpecification: {
											"@type": "UnitPriceSpecification",
											minPrice: numeric,
											priceCurrency: "USD",
										},
									}
								: {}),
							url: plan.href.startsWith("http")
								? plan.href
								: `${SITE_URL}/pricing`,
							availability: "https://schema.org/InStock",
						};
					}),
				),
			}),
			jsonLd(faqJsonLd(PRICING_FAQ)),
		],
	}),
	component: PricingPage,
});

const PRICING_FAQ: { q: string; a: string }[] = [
	{
		q: "How does the license work?",
		a: "zerodot is free and open source under AGPL-3.0-only. If you modify zerodot and offer it over a network, you must share your source code under the AGPL. A commercial license removes that requirement so you can keep changes private.",
	},
	{
		q: "Who needs a commercial license?",
		a: "Nobody needs a commercial license if you run zerodot as-is or share changes under AGPL-3.0. Buy Hobby, Team, or Business to keep changes private; Team or Business to use zerodot in a product for sale; or Enterprise to distribute zerodot inside an installable or white-label product.",
	},
	{
		q: "What is the difference between the tiers?",
		a: "Hobby ($49 one-time) covers 1 developer and 1 instance for individual internal use. Team ($199/year or $19/month) covers up to 10 developers and 5 instances for companies under $1M yearly revenue. Business ($999/year or $99/month) covers up to 100 developers and unlimited instances. Enterprise (from $9,999/year) covers unlimited developers, unlimited instances, and distributed products.",
	},
	{
		q: "Who counts as a developer?",
		a: "A developer is a person (employee, consultant, or contractor) who modifies zerodot code in your applications. People who only build or run workflows do not count.",
	},
	{
		q: "What counts as an instance?",
		a: "An instance is one running deployment of zerodot. Staging and development copies count as one instance together with production.",
	},
	{
		q: "Do I get updates?",
		a: "Hobby gets all updates within the purchased major version (0.x or 1.x). Team, Business, and Enterprise get all updates while the subscription is active.",
	},
	{
		q: "Does the license expire?",
		a: "Hobby is a one-time license and does not expire. Team, Business, and Enterprise are subscriptions. On a yearly plan, if you cancel, you keep every version released during your paid term. On a monthly plan, you keep those versions only after 12 paid months in a row; if you cancel before that, the license ends.",
	},
	{
		q: "Do I need a license key?",
		a: "No. zerodot does not check a license key or phone home. Your payment receipt and license document serve as proof.",
	},
	{
		q: "What can I not do?",
		a: "You cannot resell, sublicense, or share the license, redistribute zerodot as a standalone product, make zerodot the core value of a product you sell or give away, or use the zerodot name and logo beyond stating that you use zerodot.",
	},
	{
		q: "What if my team grows?",
		a: "If you exceed the developer or revenue limit of your tier, you can upgrade to the next tier and credit what you paid for the lower tier.",
	},
	{
		q: "Is support included?",
		a: "A commercial license does not include dedicated support, setup, or custom work. Bug and security reports stay free on GitHub, and Community Access is included.",
	},
	{
		q: "Do I get Discord access?",
		a: "Yes. Every commercial license includes Community Access on Discord with role-based channels and roadmap voting.",
	},
	{
		q: "Can I get a refund?",
		a: "Yes, within 14 days of payment. On a monthly plan, only the first payment can be refunded.",
	},
];

const DETAILS: AccordionEntry[] = [
	{
		id: "model",
		title: "How does the license work?",
		body: (
			<>
				<p>
					zerodot is free and open source under AGPL-3.0-only. You can use it,
					change it, and share it at no cost. The AGPL has one main duty: if you
					change zerodot and let other people use it over a network, you must
					offer them your source code under the AGPL.
				</p>
				<p>
					A commercial license removes this duty. You can keep your changes
					private. The code and the features are the same.
				</p>
			</>
		),
	},
	{
		id: "who",
		title: "Who needs a commercial license?",
		body: (
			<ul>
				<li>
					<b>Nobody, if you follow the AGPL.</b> Run zerodot as it is, or share
					your changes under the AGPL. This is free.
				</li>
				<li>
					<b>You want to keep your changes private.</b> Buy Hobby, Team, or
					Business.
				</li>
				<li>
					<b>You sell a product that uses zerodot.</b> Buy Team or Business.
				</li>
				<li>
					<b>You put zerodot inside a product that you distribute.</b> This
					includes SDKs, templates, white-label products, and installable
					products. Contact us for Enterprise.
				</li>
			</ul>
		),
	},
	{
		id: "tiers",
		title: "What is the difference between the tiers?",
		body: (
			<ul>
				<li>
					<b>Hobby, $49 one time.</b> One developer and one instance. For an
					individual, not a company. Not for a product for sale.
				</li>
				<li>
					<b>Team, $199 per year or $19 per month.</b> Up to 10 developers and 5
					instances. For companies under $1M yearly revenue. You can use it in a
					product for sale.
				</li>
				<li>
					<b>Business, $999 per year or $99 per month.</b> Up to 100 developers
					and unlimited instances. For companies of any revenue. You can use it
					in a product for sale.
				</li>
				<li>
					<b>Enterprise, from $9,999 per year.</b> Unlimited developers and
					instances. Required when zerodot is part of a product that you
					distribute. Custom contract.
				</li>
			</ul>
		),
	},
	{
		id: "developers",
		title: "Who counts as a developer?",
		body: (
			<>
				<p>
					A developer is a person who changes zerodot code in your applications.
					This includes employees, consultants, and contractors.
				</p>
				<p>
					People who only use zerodot, for example to build workflows, do not
					count. Pricing is per person who changes the code.
				</p>
			</>
		),
	},
	{
		id: "instances",
		title: "What counts as an instance?",
		body: (
			<p>
				An instance is one running deployment of zerodot. Your staging and
				development copies count as one instance together with production.
			</p>
		),
	},
	{
		id: "updates",
		title: "Do I get updates?",
		body: (
			<>
				<p>
					Hobby gets all updates inside the major version that you buy, for
					example 0.x or 1.x. Team, Business, and Enterprise get all updates
					while the subscription is active.
				</p>
				<p>
					For Hobby, a new major version needs a new license. If you bought a
					license in the 6 months before a new major version, send us an email
					and we exchange it.
				</p>
			</>
		),
	},
	{
		id: "expiry",
		title: "Does the license expire?",
		body: (
			<>
				<p>
					Hobby does not expire. You pay one time. Team, Business, and
					Enterprise are subscriptions. You can cancel at any time.
				</p>
				<p>
					<b>Yearly plan:</b> if you do not renew, you keep every version that
					we released during your paid term. You get no new versions.
				</p>
				<p>
					<b>Monthly plan:</b> you keep those versions only after 12 paid months
					in a row. If you cancel before that, the license ends and the AGPL
					applies again.
				</p>
			</>
		),
	},
	{
		id: "key",
		title: "Do I need a license key?",
		body: (
			<p>
				No. The license is legal only. zerodot does not check a key and does not
				contact a server. After payment you get a receipt and a license
				document. Keep them as proof.
			</p>
		),
	},
	{
		id: "restrictions",
		title: "What can I not do?",
		body: (
			<ul>
				<li>You cannot resell, sublicense, or share the license.</li>
				<li>
					You cannot share zerodot on its own as a separate product, even for
					free.
				</li>
				<li>
					zerodot cannot be the core value of a product that you sell or give
					away.
				</li>
				<li>
					You cannot use the zerodot name or logo, except to say that you use
					zerodot.
				</li>
			</ul>
		),
	},
	{
		id: "growth",
		title: "What if my team grows?",
		body: (
			<p>
				If you go over the developer limit or the revenue limit of your tier,
				buy the next tier. We credit what you paid for the lower tier.
			</p>
		),
	},
	{
		id: "support",
		title: "Is support included?",
		body: (
			<p>
				A commercial license does not include support, setup, or custom work.
				Bug reports and security reports stay free on{" "}
				<a href={`${REPO}/issues`}>GitHub</a>. Community Access is included.
			</p>
		),
	},
	{
		id: "discord",
		title: "Do I get Discord access?",
		body: (
			<p>
				Yes. Every license includes Community Access. After payment you link
				your Discord account and get two roles at once: Community, and a role
				for your license type. You can use the private channels and vote on the
				roadmap. If we refund the license, Discord access ends.
			</p>
		),
	},
	{
		id: "refund",
		title: "Can I get a refund?",
		body: (
			<p>
				Yes, in 14 days of payment. On a monthly plan, only the first payment
				can be refunded. Read the <a href={LICENSE_URL}>full license terms</a>{" "}
				for all details.
			</p>
		),
	},
];

function PricingPage() {
	const [billing, setBilling] = useState<Billing>("yearly");

	return (
		<>
			<SubHero>
				<header className="sub-head">
					<p className="eyebrow">Pricing</p>
					<h1>Free to use. Pay to keep it private.</h1>
					<p>
						zerodot is free under AGPL-3.0. If you cannot follow the AGPL, buy a
						commercial license. Hobby is one-time. Team and Business are yearly
						or monthly. Enterprise is yearly.
					</p>
					<div className="actions">
						<a className="link-arrow" href={LICENSE_URL}>
							Read the license terms
							<ChevronRight aria-hidden strokeWidth={2} />
						</a>
					</div>
				</header>
			</SubHero>

			<main className="page docs-home">
				<section className="node-group" aria-label="License tiers">
					<header>
						<h2>License tiers</h2>
						<fieldset className="billing">
							<legend className="sr-only">Billing period</legend>
							{BILLING.map((item) => (
								<button
									key={item.id}
									type="button"
									aria-pressed={item.id === billing}
									onClick={() => setBilling(item.id)}
								>
									{item.label}
								</button>
							))}
						</fieldset>
					</header>
					<div className="doc-cards tiers">
						{TIERS.map((tier) => {
							const plan = planOf(tier, billing);
							return (
								<div
									key={tier.name}
									className={
										tier.name === "Enterprise"
											? "doc-card tier-wide"
											: "doc-card"
									}
								>
									<h3 className="tier-name">{tier.name}</h3>
									<p className="tier-price">
										{plan.price}
										<small>{plan.period}</small>
									</p>
									<p className="tier-use">{tier.use}</p>
									<p className="tier-use">{tier.limit}</p>
									<dl className="tier-specs">
										<div>
											<dt>Developers</dt>
											<dd>{tier.developers}</dd>
										</div>
										<div>
											<dt>Instances</dt>
											<dd>{tier.instances}</dd>
										</div>
									</dl>
									<a className="btn btn-dark btn-pill buy" href={plan.href}>
										{tier.cta}
									</a>
								</div>
							);
						})}
					</div>
				</section>

				<section className="node-group" aria-label="License details">
					<header>
						<h2>License details</h2>
					</header>
					<Accordion items={DETAILS} defaultOpen={DETAILS.map((d) => d.id)} />
				</section>

				<section className="node-group" aria-labelledby="compare-more">
					<header>
						<h2 id="compare-more">Evaluate zerodot before you buy</h2>
					</header>
					<div className="compare-cards">
						<Link to="/alternatives" className="compare-card">
							<span className="compare-card-head">
								<b>Compare alternatives</b>
								<ChevronRight aria-hidden strokeWidth={2} />
							</span>
							<p>
								See how zerodot compares to n8n, Zapier, Windmill, and
								Activepieces on licensing and execution pricing.
							</p>
						</Link>
						<Link to="/benchmark" className="compare-card">
							<span className="compare-card-head">
								<b>1 vCPU benchmark</b>
								<ChevronRight aria-hidden strokeWidth={2} />
							</span>
							<p>
								Webhook throughput, latency, cold start, and memory usage on a
								small server.
							</p>
						</Link>
						<Link
							to="/docs/$slug"
							params={{ slug: "install" }}
							className="compare-card"
						>
							<span className="compare-card-head">
								<b>Self-hosting install guide</b>
								<ChevronRight aria-hidden strokeWidth={2} />
							</span>
							<p>
								Deploy zerodot on your own Ubuntu or Debian server with HTTPS in
								one script.
							</p>
						</Link>
						<Link to="/nodes" className="compare-card">
							<span className="compare-card-head">
								<b>Explore 177 nodes</b>
								<ChevronRight aria-hidden strokeWidth={2} />
							</span>
							<p>
								Browse all 42 built-in core steps and 54 installable node
								packages.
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
