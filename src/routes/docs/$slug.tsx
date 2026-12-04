import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SiteFooter, SubHero } from "#/components/Site";
import { DOC_GROUPS, docs, findDoc, getGroupSubgroups } from "#/lib/docs";
import {
	breadcrumbJsonLd,
	clampDescription,
	jsonLd,
	seoHead,
	techArticleJsonLd,
} from "#/lib/seo";
import { docSiloLinks } from "#/lib/silo";

export const Route = createFileRoute("/docs/$slug")({
	loader: ({ params }) => {
		const doc = findDoc(params.slug);
		if (!doc) throw notFound();
		return doc;
	},
	head: ({ loaderData, params }) => {
		const title = loaderData
			? `${loaderData.title} | zerodot docs`
			: "Docs | zerodot";
		const description = loaderData
			? clampDescription(
					`${loaderData.summary} Learn how to configure and run it in zerodot, self-hosted workflow automation.`,
				)
			: "Install, run, and operate zerodot, self-hosted workflow automation.";
		const path = `/docs/${params.slug}`;
		return {
			...seoHead({ title, description, path }),
			scripts: [
				jsonLd(
					breadcrumbJsonLd([
						{ name: "Home", path: "/" },
						{ name: "Docs", path: "/docs" },
						{
							name: loaderData?.title ?? "Doc",
							path,
						},
					]),
				),
				jsonLd(
					techArticleJsonLd({
						headline: loaderData?.title ?? "zerodot documentation",
						description,
						path,
					}),
				),
			],
		};
	},
	notFoundComponent: NotFound,
	component: DocPage,
});

function NotFound() {
	return (
		<>
			<SubHero>
				<header className="sub-head">
					<p className="eyebrow">Docs</p>
					<h1>No such page.</h1>
					<p>The link may be old, or the page may have a new name.</p>
					<div className="actions">
						<Link className="btn btn-dark btn-pill" to="/docs">
							All docs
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

function DocPage() {
	const doc = Route.useLoaderData();
	const sideRef = useRef<HTMLElement>(null);
	const [openGroups, setOpenGroups] = useState<string[]>(() => [doc.group]);
	const [prevGroup, setPrevGroup] = useState(doc.group);
	const index = docs.findIndex((d) => d.slug === doc.slug);
	const prev = docs[index - 1];
	const next = docs[index + 1];
	const siloLinks = docSiloLinks(doc.slug, doc.group);

	if (prevGroup !== doc.group) {
		setPrevGroup(doc.group);
		if (!openGroups.includes(doc.group)) {
			setOpenGroups((current) =>
				current.includes(doc.group) ? current : [...current, doc.group],
			);
		}
	}

	useEffect(() => {
		const nav = sideRef.current;
		if (!nav) return;
		const scrollToActive = () => {
			const active = nav.querySelector<HTMLElement>(
				`[data-slug="${CSS.escape(doc.slug)}"]`,
			);
			if (!active) return;
			const navRect = nav.getBoundingClientRect();
			const activeRect = active.getBoundingClientRect();
			if (activeRect.height === 0) return;
			if (activeRect.top < navRect.top || activeRect.bottom > navRect.bottom) {
				nav.scrollTop +=
					activeRect.top -
					navRect.top -
					(nav.clientHeight - active.offsetHeight) / 2;
			}
		};

		const frame = requestAnimationFrame(scrollToActive);
		const timer = window.setTimeout(scrollToActive, 220);
		return () => {
			cancelAnimationFrame(frame);
			window.clearTimeout(timer);
		};
	}, [doc.slug]);

	return (
		<>
			<SubHero>
				<header className="sub-head doc-head">
					<nav className="crumb" aria-label="Breadcrumb">
						<Link to="/docs">Docs</Link>
						<ChevronRight aria-hidden strokeWidth={2} />
						<Link
							to="/docs"
							hash={doc.group.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
						>
							{doc.group}
						</Link>
					</nav>
					<h1>{doc.title}</h1>
					<p>{doc.summary}</p>
				</header>
			</SubHero>

			<div className="page docs-layout">
				<div className="docs-side-rail">
					<div className="docs-side-track">
						<nav ref={sideRef} className="docs-side" aria-label="Docs">
							<AccordionPrimitive.Root
								multiple
								className="docs-side-groups"
								value={openGroups}
								onValueChange={setOpenGroups}
							>
								{DOC_GROUPS.map((group) => (
									<AccordionPrimitive.Item
										key={group}
										value={group}
										className="docs-side-group"
									>
										<AccordionPrimitive.Header className="docs-side-header">
											<AccordionPrimitive.Trigger className="docs-side-trigger">
												<span>{group}</span>
												<ChevronDown aria-hidden strokeWidth={2} />
											</AccordionPrimitive.Trigger>
										</AccordionPrimitive.Header>
										<AccordionPrimitive.Panel
											className="docs-side-panel"
											keepMounted
										>
											<div className="docs-side-panel-inner">
												{getGroupSubgroups(group).map((sub) => (
													<div
														key={sub.name ?? "_default"}
														className="docs-side-subgroup"
													>
														{sub.name && (
															<p className="docs-side-subhead">{sub.name}</p>
														)}
														<ul>
															{sub.pages.map((d) => {
																const active = d.slug === doc.slug;
																return (
																	<li key={d.slug}>
																		<Link
																			to="/docs/$slug"
																			params={{ slug: d.slug }}
																			data-slug={d.slug}
																			aria-current={active ? "page" : undefined}
																		>
																			{active && (
																				<span
																					className="docs-side-active"
																					aria-hidden="true"
																				/>
																			)}
																			{d.title}
																		</Link>
																	</li>
																);
															})}
														</ul>
													</div>
												))}
											</div>
										</AccordionPrimitive.Panel>
									</AccordionPrimitive.Item>
								))}
							</AccordionPrimitive.Root>
						</nav>
					</div>
				</div>

				<main className="docs-main">
					<article
						className="prose"
						// The HTML comes from our own docs, rendered at sync time.
						// biome-ignore lint/security/noDangerouslySetInnerHtml: trusted, generated from the zerodot repo.
						dangerouslySetInnerHTML={{ __html: doc.html }}
					/>

					<p className="doc-edit">
						<a href={doc.editUrl}>
							Change this page on GitHub
							<ChevronRight aria-hidden strokeWidth={2} />
						</a>
					</p>

					<section className="node-group" aria-labelledby="doc-related">
						<header>
							<h2 id="doc-related">Related on zerodot</h2>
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

					<nav className="doc-pager" aria-label="Next and previous">
						{prev ? (
							<Link to="/docs/$slug" params={{ slug: prev.slug }}>
								<small>Previous</small>
								<b>
									<ChevronLeft aria-hidden strokeWidth={2} />
									{prev.title}
								</b>
							</Link>
						) : (
							<span />
						)}
						{next && (
							<Link
								className="next"
								to="/docs/$slug"
								params={{ slug: next.slug }}
							>
								<small>Next</small>
								<b>
									{next.title}
									<ChevronRight aria-hidden strokeWidth={2} />
								</b>
							</Link>
						)}
					</nav>
				</main>

				{doc.toc.length > 1 && (
					<nav className="docs-toc" aria-label="On this page">
						<p>On this page</p>
						<ul>
							{doc.toc.map((t) => (
								<li key={t.id} data-depth={t.depth}>
									<a href={`#${t.id}`}>{t.text}</a>
								</li>
							))}
						</ul>
					</nav>
				)}
			</div>

			<div className="page">
				<SiteFooter />
			</div>
		</>
	);
}
