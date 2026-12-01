import { createFileRoute } from "@tanstack/react-router";
import { NotFound } from "#/components/NotFound";

/** The build writes this route to /404.html. */
export const Route = createFileRoute("/404")({
	head: () => ({
		meta: [
			{ title: "Page not found | zerodot" },
			{ name: "robots", content: "noindex" },
		],
	}),
	component: NotFound,
});
