import { REPO } from "./site";

export const SITE_URL = "https://zerodot.io";
export const SITE_NAME = "zerodot";
export const SITE_TWITTER = "@zerodotio";

export const DEFAULT_TITLE = "zerodot: self-hosted workflow automation";
export const DEFAULT_DESCRIPTION =
	"Self-hosted workflow automation that ships only the core nodes. Install packages for the rest. No telemetry. AGPL-3.0.";

/** A site path as one absolute URL, without a trailing slash. */
export function absoluteUrl(path: string): string {
	if (/^https?:\/\//.test(path)) return path;
	if (path === "/" || path === "") return `${SITE_URL}/`;
	return `${SITE_URL}/${path.replace(/^\/+|\/+$/g, "")}`;
}

/** Cut a description at a word boundary, near a target length. */
export function clampDescription(text: string, max = 158): string {
	const clean = text.replace(/\s+/g, " ").trim();
	if (clean.length <= max) return clean;
	const cut = clean.slice(0, max - 1);
	const space = cut.lastIndexOf(" ");
	return `${cut.slice(0, space > max * 0.6 ? space : max - 1)}…`;
}

type SeoOptions = {
	title: string;
	description: string;
	path: string;
};

/** Canonical, Open Graph, and Twitter tags for one page. */
export function seoHead({ title, description, path }: SeoOptions) {
	const url = absoluteUrl(path);
	return {
		meta: [
			{ title },
			{ name: "description", content: description },
			{ property: "og:title", content: title },
			{ property: "og:description", content: description },
			{ property: "og:url", content: url },
			{ name: "twitter:title", content: title },
			{ name: "twitter:description", content: description },
		],
		links: [{ rel: "canonical", href: url }],
	};
}

/** A JSON-LD graph, ready for a script tag. */
export function jsonLd(data: Record<string, unknown>) {
	return {
		type: "application/ld+json",
		children: JSON.stringify(data),
	};
}

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SOFTWARE_ID = `${SITE_URL}/#software`;

export const organizationJsonLd = {
	"@context": "https://schema.org",
	"@type": "Organization",
	"@id": ORG_ID,
	name: SITE_NAME,
	url: SITE_URL,
	logo: {
		"@type": "ImageObject",
		url: `${SITE_URL}/apple-touch-icon.png`,
	},
	sameAs: [REPO],
};

export const websiteJsonLd = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	"@id": WEBSITE_ID,
	name: SITE_NAME,
	url: SITE_URL,
	description: DEFAULT_DESCRIPTION,
	publisher: { "@id": ORG_ID },
	potentialAction: {
		"@type": "SearchAction",
		target: {
			"@type": "EntryPoint",
			urlTemplate: `${SITE_URL}/nodes?q={search_term_string}`,
		},
		"query-input": "required name=search_term_string",
	},
};

export const softwareJsonLd = {
	"@context": "https://schema.org",
	"@type": "SoftwareApplication",
	"@id": SOFTWARE_ID,
	name: SITE_NAME,
	url: SITE_URL,
	description: DEFAULT_DESCRIPTION,
	applicationCategory: "BusinessApplication",
	operatingSystem: "Linux, macOS, Windows",
	license: "https://www.gnu.org/licenses/agpl-3.0.html",
	offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
	publisher: { "@id": ORG_ID },
	sameAs: [REPO],
};

/** Wrap multiple Schema.org nodes in a single `@graph`, stripping inner `@context`. */
export function schemaGraph(
	nodes: Record<string, unknown>[],
): Record<string, unknown> {
	return {
		"@context": "https://schema.org",
		"@graph": nodes.map(({ "@context": _ctx, ...rest }) => rest),
	};
}

/** FAQPage structured data from question and answer pairs. */
export function faqJsonLd(
	items: { q: string; a: string }[],
): Record<string, unknown> {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: items.map((item) => ({
			"@type": "Question",
			name: item.q,
			acceptedAnswer: { "@type": "Answer", text: item.a },
		})),
	};
}

/** Breadcrumb trail for structured data. */
export function breadcrumbJsonLd(
	items: { name: string; path: string }[],
): Record<string, unknown> {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((item, i) => ({
			"@type": "ListItem",
			position: i + 1,
			name: item.name,
			item: absoluteUrl(item.path),
		})),
	};
}

/** TechArticle structured data for docs, benchmarks, and technical reference pages. */
export function techArticleJsonLd(opts: {
	headline: string;
	description: string;
	path: string;
	datePublished?: string;
	dateModified?: string;
	keywords?: string[];
	about?: Record<string, unknown>[];
	mentions?: Record<string, unknown>[];
}): Record<string, unknown> {
	const url = absoluteUrl(opts.path);
	return {
		"@context": "https://schema.org",
		"@type": "TechArticle",
		headline: opts.headline,
		description: opts.description,
		url,
		image: `${SITE_URL}/og.png`,
		mainEntityOfPage: { "@type": "WebPage", "@id": url },
		...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
		...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
		...(opts.keywords?.length ? { keywords: opts.keywords.join(", ") } : {}),
		...(opts.about?.length ? { about: opts.about } : {}),
		...(opts.mentions?.length ? { mentions: opts.mentions } : {}),
		author: { "@id": ORG_ID },
		publisher: { "@id": ORG_ID },
	};
}

/** HowTo structured data matching visible step-by-step instructions on a page. */
export function howToJsonLd(opts: {
	name: string;
	description: string;
	path: string;
	steps: { name: string; text: string }[];
}): Record<string, unknown> {
	const url = absoluteUrl(opts.path);
	return {
		"@context": "https://schema.org",
		"@type": "HowTo",
		name: opts.name,
		description: opts.description,
		url,
		step: opts.steps.map((step, i) => ({
			"@type": "HowToStep",
			position: i + 1,
			name: step.name,
			text: step.text,
			url: `${url}#step-${i + 1}`,
		})),
	};
}

/** CollectionPage + ItemList structured data for category and hub pages. */
export function collectionJsonLd(opts: {
	name: string;
	description: string;
	path: string;
	items: { name: string; path: string }[];
}): Record<string, unknown> {
	const url = absoluteUrl(opts.path);
	return {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		name: opts.name,
		description: opts.description,
		url,
		mainEntity: {
			"@type": "ItemList",
			numberOfItems: opts.items.length,
			itemListElement: opts.items.map((item, i) => ({
				"@type": "ListItem",
				position: i + 1,
				name: item.name,
				url: absoluteUrl(item.path),
			})),
		},
	};
}
