// Normalize the sitemap that the TanStack Start prerender writes.
// Link crawling can add a fragment URL or the trailing-slash twin of a route.
import { readFile, writeFile } from "node:fs/promises";

const FILE = new URL("../dist/client/sitemap.xml", import.meta.url);
const HOST = "https://zerodot.io";

const xml = await readFile(FILE, "utf8");
const entries = new Map();

for (const match of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
	const block = match[1];
	const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
	if (!loc) continue;
	if (loc.includes("#")) continue;

	const url = new URL(loc);
	let path = url.pathname.replace(/\/+$/, "");
	if (path === "") path = "/";
	const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];

	entries.set(`${HOST}${path}`, lastmod);
}

const urls = [...entries.entries()]
	.sort(([a], [b]) => a.localeCompare(b))
	.map(
		([loc, lastmod]) =>
			`  <url>\n    <loc>${loc}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ""}  </url>`,
	);

const out = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;

await writeFile(FILE, out);
console.log(`sitemap: ${entries.size} canonical URLs`);
