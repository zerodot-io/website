import { withAICrawlerTracking } from "@datafast/ai-crawl";

interface Env {
	ASSETS: { fetch(request: Request): Promise<Response> };
}

interface Context {
	waitUntil(promise: Promise<unknown>): void;
}

export default {
	fetch: withAICrawlerTracking<[Env, Context]>(
		(request, env) => {
			const url = new URL(request.url);
			if (url.hostname === "www.zerodot.io") {
				url.hostname = "zerodot.io";
				return Response.redirect(url.toString(), 301);
			}
			return env.ASSETS.fetch(request);
		},
		{ websiteId: "dfid_UheylDB3xyYKvzUpNXstO" },
	),
};
