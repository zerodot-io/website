import { createFileRoute } from "@tanstack/react-router";
import { HOME_PRODUCT_FAQ } from "#/components/home/content";
import { Home } from "#/components/home/Home";
import homeCss from "#/components/home/home.css?url";
import {
	DEFAULT_DESCRIPTION,
	DEFAULT_TITLE,
	faqJsonLd,
	jsonLd,
	seoHead,
	softwareJsonLd,
} from "#/lib/seo";

export const Route = createFileRoute("/")({
	head: () => ({
		...seoHead({
			title: DEFAULT_TITLE,
			description: DEFAULT_DESCRIPTION,
			path: "/",
		}),
		links: [{ rel: "stylesheet", href: homeCss }],
		scripts: [
			jsonLd(softwareJsonLd),
			jsonLd(faqJsonLd(HOME_PRODUCT_FAQ)),
		],
	}),
	component: Home,
});
