import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";

const description =
	"Self-hosted workflow automation that ships only the core nodes. Install packages for the rest. No telemetry. AGPL-3.0.";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: "zerodot: self-hosted workflow automation" },
			{ name: "description", content: description },
			{ name: "theme-color", content: "#ffffff" },
			{ property: "og:title", content: "zerodot" },
			{ property: "og:description", content: description },
			{ property: "og:type", content: "website" },
		],
		links: [
			{ rel: "stylesheet", href: appCss },
			{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
		],
		scripts: [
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
