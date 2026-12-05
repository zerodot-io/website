import { withAICrawlerTracking } from "@datafast/ai-crawl";

interface Env {
	ASSETS: { fetch(request: Request): Promise<Response> };
}

interface Context {
	waitUntil(promise: Promise<unknown>): void;
}

export default {
	fetch: withAICrawlerTracking<[Env, Context]>(
		(request, env) => env.ASSETS.fetch(request),
		{ websiteId: "dfid_UheylDB3xyYKvzUpNXstO" },
	),
};
