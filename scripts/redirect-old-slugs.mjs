// Node URLs once ended in `-api` or `-database`. GitHub Pages has no server redirects, so write
// a small redirect page at each old address.
import { mkdir, readFile, writeFile } from "node:fs/promises";

const catalog = JSON.parse(
	await readFile(new URL("../src/data/catalog.json", import.meta.url), "utf8"),
);

let count = 0;
for (const { type } of catalog.packages.flatMap((pkg) => pkg.nodes)) {
	if (!/\.(api(\.node)?|database)$/.test(type)) continue;
	const old = type.toLowerCase().replace(/[._]/g, "-");
	const slug = old.replace(/-(api(-node)?|database)$/, "");
	const url = `https://zerodot.io/nodes/${slug}`;
	const dir = new URL(`../dist/client/nodes/${old}/`, import.meta.url);
	await mkdir(dir, { recursive: true });
	await writeFile(
		new URL("index.html", dir),
		`<!doctype html>
<meta charset="utf-8">
<title>Moved</title>
<link rel="canonical" href="${url}">
<meta http-equiv="refresh" content="0; url=/nodes/${slug}">
<a href="/nodes/${slug}">This page moved.</a>
`,
	);
	count++;
}
console.log(`${count} old node URLs redirected`);
