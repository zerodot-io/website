import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import { NotFound } from "../components/NotFound";
import {
	DEFAULT_DESCRIPTION,
	DEFAULT_TITLE,
	jsonLd,
	organizationJsonLd,
	SITE_NAME,
	SITE_TWITTER,
	SITE_URL,
	websiteJsonLd,
} from "../lib/seo";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: DEFAULT_TITLE },
			{ name: "description", content: DEFAULT_DESCRIPTION },
			{ name: "theme-color", content: "#ffffff" },
			{ property: "og:site_name", content: SITE_NAME },
			{ property: "og:type", content: "website" },
			{ property: "og:locale", content: "en_US" },
			{
				property: "og:image",
				content: `${SITE_URL}/og.png`,
			},
			{ property: "og:image:width", content: "1200" },
			{ property: "og:image:height", content: "630" },
			{
				property: "og:image:alt",
				content: "zerodot, self-hosted workflow automation",
			},
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:site", content: SITE_TWITTER },
			{ name: "twitter:image", content: `${SITE_URL}/og.png` },
		],
		links: [
			{ rel: "stylesheet", href: appCss },
			{ rel: "icon", href: "/favicon.ico", sizes: "48x48" },
			{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
			{
				rel: "icon",
				type: "image/png",
				href: "/favicon-96x96.png",
				sizes: "96x96",
			},
			{
				rel: "apple-touch-icon",
				href: "/apple-touch-icon.png",
				sizes: "180x180",
			},
		],
		scripts: [
			jsonLd(organizationJsonLd),
			jsonLd(websiteJsonLd),
			{
				defer: true,
				"data-website-id": "dfid_UheylDB3xyYKvzUpNXstO",
				"data-domain": "zerodot.io",
				"data-api-url": "https://goat.zerodot.io/api/events",
				src: "https://goat.zerodot.io/js/script.js",
			},
			{
				defer: true,
				src: "https://assets.onedollarstats.com/stonks.js",
			},
			{
				async: true,
				src: "https://www.googletagmanager.com/gtm.js?id=GTM-KZ2JPG3F",
			},
			{
				children: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
			},
			{
				type: "text/javascript",
				children: `(function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "zljtc7qz6m");`,
			},
		],
	}),
	shellComponent: RootDocument,
	notFoundComponent: NotFound,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<head>
				<HeadContent />
			</head>
			<body>
				{children}
				<Scripts />
			</body>
		</html>
	);
}
