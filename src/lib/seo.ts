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

export const organizationJsonLd = {
	"@context": "https://schema.org",
	"@type": "Organization",
	name: SITE_NAME,
	url: SITE_URL,
	logo: `${SITE_URL}/apple-touch-icon.png`,
	sameAs: [REPO],
};

export const websiteJsonLd = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	name: SITE_NAME,
	url: SITE_URL,
	description: DEFAULT_DESCRIPTION,
	publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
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
	name: SITE_NAME,
	url: SITE_URL,
	description: DEFAULT_DESCRIPTION,
	applicationCategory: "BusinessApplication",
	operatingSystem: "Linux, macOS, Windows",
	license: "https://www.gnu.org/licenses/agpl-3.0.html",
	offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
	sameAs: [REPO],
};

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
}): Record<string, unknown> {
	const url = absoluteUrl(opts.path);
	return {
		"@context": "https://schema.org",
		"@type": "TechArticle",
		headline: opts.headline,
		description: opts.description,
		url,
		mainEntityOfPage: url,
		...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
		author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
		publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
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
