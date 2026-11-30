// Build src/data/node-docs.json from the package READMEs in zerodot-nodes.
// Each node type gets the docs section that the package README has for it.
import { writeFile } from "node:fs/promises";
import { Marked } from "marked";

const RAW = "https://raw.githubusercontent.com/zerodot-io/zerodot-nodes/main";
const BLOB = "https://github.com/zerodot-io/zerodot-nodes/blob/main";

const catalog = await (await fetch(`${RAW}/catalog.json`)).json();

const idOf = (text) =>
	text
		.toLowerCase()
		.replace(/<[^>]+>/g, "")
		.replace(/[^\w\s-]/g, "")
		.trim()
		.replace(/\s+/g, "-");

function renderer(dir) {
	return {
		heading({ tokens, depth }) {
			const html = this.parser.parseInline(tokens);
			const id = idOf(html);
			return `<h${depth} id="${id}">${html}</h${depth}>\n`;
		},
		link({ href, title, tokens }) {
			const text = this.parser.parseInline(tokens);
			let url = href;
			if (!/^(https?:|mailto:|#)/.test(href)) {
				url = new URL(href, `${BLOB}/packages/${dir}/`).toString();
			}
			const external = url.startsWith("http");
			return `<a href="${url}"${title ? ` title="${title}"` : ""}${external ? ' rel="noreferrer"' : ""}>${text}</a>`;
		},
	};
}

const TYPE = /`([a-z][\w]*\.[\w.]+)`/g;

/** Split a README into `###` sections and the node types each one covers. */
function sectionsOf(markdown) {
	const lines = markdown.replace(/\r\n/g, "\n").split("\n");
	const sections = [];
	for (let i = 0; i < lines.length; i++) {
		const heading = lines[i].match(/^###\s+(.+)$/);
		if (!heading) continue;
		const body = [];
		for (let j = i + 1; j < lines.length; j++) {
			if (/^#{1,3}\s/.test(lines[j])) break;
			body.push(lines[j]);
		}
		const text = body.join("\n").trim();
		const types = new Set([...heading[1].matchAll(TYPE)].map((m) => m[1]));
		if (types.size === 0) {
			for (const match of text.matchAll(TYPE)) types.add(match[1]);
		}
		if (types.size > 0) sections.push({ types: [...types], body: text });
	}
	return sections;
}

/** The text between two `##` headings. */
function partOf(markdown, title) {
	const lines = markdown.replace(/\r\n/g, "\n").split("\n");
	const start = lines.findIndex((line) =>
		new RegExp(`^##\\s+${title}\\s*$`, "i").test(line),
	);
	if (start === -1) return "";
	const body = [];
	for (let i = start + 1; i < lines.length; i++) {
		if (/^#{1,2}\s/.test(lines[i])) break;
		body.push(lines[i]);
	}
	return body.join("\n").trim();
}

const nodeDocs = {};
const packageDocs = {};
let missing = 0;

for (const pkg of catalog.packages) {
	const dir = pkg.name.replace(/^@zerodot\//, "");
	try {
		const res = await fetch(`${RAW}/packages/${dir}/README.md`);
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		const markdown = await res.text();
		const marked = new Marked({ renderer: renderer(dir) });

		for (const section of sectionsOf(markdown)) {
			const html = await marked.parse(section.body);
			for (const type of section.types) nodeDocs[type] = html;
		}

		// Packages with one README for all nodes get the package overview.
		const overview = [
			partOf(markdown, "Nodes"),
			partOf(markdown, "Actions"),
			partOf(markdown, "Message"),
			partOf(markdown, "Media"),
		]
			.filter(Boolean)
			.join("\n\n");
		const trigger = partOf(markdown, "Trigger");
		for (const node of pkg.nodes) {
			if (nodeDocs[node.type]) continue;
			const body = node.type.startsWith("trigger.")
				? trigger || overview
				: overview || trigger;
			if (body) nodeDocs[node.type] = await marked.parse(body);
		}

		const credential =
			partOf(markdown, "Credentials") || partOf(markdown, "Credential");
		if (credential) {
			packageDocs[pkg.name] = {
				credential: await marked.parse(credential),
			};
		}
	} catch (error) {
		missing++;
		console.warn(`${pkg.name}: ${error.message}`);
	}
}

await writeFile(
	new URL("../src/data/node-docs.json", import.meta.url),
	`${JSON.stringify({ nodes: nodeDocs, packages: packageDocs }, null, 2)}\n`,
);
console.log(
	`${Object.keys(nodeDocs).length} node docs, ${Object.keys(packageDocs).length} package docs, ${missing} missing`,
);
