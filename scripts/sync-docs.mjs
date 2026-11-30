// Build src/data/docs.json from the markdown docs of the zerodot repo and of this repo.
// Usage: node scripts/sync-docs.mjs [path-to-zerodot-repo]   (default: ../zerodot)
// Pages with `site: true` come from content/docs in this repo (the self-hosting guides).
import { readFile, writeFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { Marked } from "marked";

const ROOT = process.argv[2] ?? join(import.meta.dirname, "../../zerodot");
const SITE_ROOT = join(import.meta.dirname, "..");
const BLOB = "https://github.com/zerodot-io/zerodot/blob/main";
const SITE_BLOB = "https://github.com/zerodot-io/website/blob/main";

/** Site pages, in sidebar order. `file` is relative to the repo root. */
const PAGES = [
	{ slug: "quick-start", group: "Start here", title: "Quick start", file: "README.md", summary: "Run zerodot with Docker on your computer, or from the source code." },
	{ slug: "requirements", group: "Start here", site: true, file: "content/docs/requirements.md", summary: "Server, operating systems, network, domain, and the two install modes." },
	{ slug: "install", group: "Start here", site: true, file: "content/docs/install.md", summary: "Install zerodot on a Linux server with HTTPS, with one script." },
	{ slug: "installer-options", group: "Self-hosting", site: true, file: "content/docs/installer-options.md", summary: "All flags and environment variables of install.sh." },
	{ slug: "installer-safety", group: "Self-hosting", site: true, file: "content/docs/installer-safety.md", summary: "What the install script does not change on your server." },
	{ slug: "proxy-caddy", group: "Self-hosting", site: true, file: "content/docs/proxy-caddy.md", summary: "HTTPS with Caddy, automatic or by hand." },
	{ slug: "proxy-nginx", group: "Self-hosting", site: true, file: "content/docs/proxy-nginx.md", summary: "HTTPS with nginx and certbot, automatic or by hand." },
	{ slug: "proxy-cloudflare-tunnel", group: "Self-hosting", site: true, file: "content/docs/proxy-cloudflare-tunnel.md", summary: "HTTPS with a Cloudflare Tunnel. No open ports." },
	{ slug: "proxy-cloudflare", group: "Self-hosting", site: true, file: "content/docs/proxy-cloudflare.md", summary: "The Cloudflare proxy (orange cloud) in front of Caddy or nginx." },
	{ slug: "proxy-other", group: "Self-hosting", site: true, file: "content/docs/proxy-other.md", summary: "Traefik, Nginx Proxy Manager, Caddy in Docker, Apache, and others." },
	{ slug: "databases", group: "Self-hosting", site: true, file: "content/docs/databases.md", summary: "Postgres and Valkey: containers, the server, or a managed service." },
	{ slug: "database-on-host", group: "Self-hosting", site: true, file: "content/docs/database-on-host.md", summary: "Docker mode with Postgres and Valkey on the server. Each change and its undo." },
	{ slug: "backup-and-move", group: "Self-hosting", site: true, file: "content/docs/backup-and-move.md", summary: "Back up, restore, and move the database." },
	{ slug: "manual-docker", group: "Self-hosting", site: true, file: "content/docs/manual-docker.md", summary: "Docker mode, step by step, without the script." },
	{ slug: "manual-native", group: "Self-hosting", site: true, file: "content/docs/manual-native.md", summary: "Native mode with systemd, step by step, without the script." },
	{ slug: "os-notes", group: "Self-hosting", site: true, file: "content/docs/os-notes.md", summary: "Ubuntu, Debian, Fedora, RHEL, Rocky, Alma, and Arch." },
	{ slug: "troubleshooting", group: "Self-hosting", site: true, file: "content/docs/troubleshooting.md", summary: "Logs, 502 errors, live updates, database access, and build failures." },
	{ slug: "credentials", group: "Reference", file: "docs/reference/credentials.md", summary: "The secret key, credential tests, and OAuth2." },
	{ slug: "core-nodes", group: "Reference", file: "docs/reference/core-nodes.md", summary: "Data, file, and Code nodes. Sandbox scaling." },
	{ slug: "node-packages", group: "Reference", file: "docs/reference/node-packages.md", summary: "Polling triggers, install, and versions." },
	{ slug: "webhooks", group: "Reference", file: "docs/reference/webhooks.md", summary: "The Webhook node." },
	{ slug: "api", group: "Reference", file: "docs/reference/api.md", summary: "The REST API, the MCP server, keys, and roles." },
	{ slug: "editor", group: "Reference", file: "docs/reference/editor.md", summary: "Loops, test runs, import, and export." },
	{ slug: "scaling", group: "Reference", file: "docs/reference/scaling.md", summary: "Queues, fair share, blobs, and Valkey modes." },
	{ slug: "operations", group: "Reference", file: "docs/reference/operations.md", summary: "The System page and data retention." },
];

const slugByFile = new Map(PAGES.map((p) => [basename(p.file), p.slug]));
slugByFile.set("README.md", "quick-start");
// The old server guide of the zerodot repo. The install page of this site replaces it.
slugByFile.set("deploy-vps.md", "install");

const idOf = (text) =>
	text
		.toLowerCase()
		.replace(/<[^>]+>/g, "")
		.replace(/&[a-z]+;/g, "")
		.replace(/[^\w\s-]/g, "")
		.trim()
		.replace(/\s+/g, "-");

/** Point links to other docs at their site page. Point other repo files at GitHub. */
function rewrite(href, fromFile) {
	if (/^(https?:|mailto:|#)/.test(href)) return href;
	const [path, hash] = href.split("#");
	const name = basename(path);
	if (name === "README.md" && path.includes("reference")) return "/docs";
	if (name.endsWith(".md") && slugByFile.has(name) && name !== "README.md") {
		return `/docs/${slugByFile.get(name)}${hash ? `#${hash}` : ""}`;
	}
	const dir = fromFile.includes("/") ? fromFile.slice(0, fromFile.lastIndexOf("/") + 1) : "";
	const resolved = new URL(path, `https://x/${dir}`).pathname.slice(1);
	return `${BLOB}/${resolved}${hash ? `#${hash}` : ""}`;
}

const out = [];
for (const page of PAGES) {
	let md = await readFile(join(page.site ? SITE_ROOT : ROOT, page.file), "utf8");
	// The README starts with a cover image and a logo title. The site has its own.
	md = md.replace(/^!\[[^\]]*\]\([^)]*\)\s*/m, "");

	let title = page.title;
	const toc = [];
	const marked = new Marked({
		renderer: {
			heading({ tokens, depth }) {
				const html = this.parser.parseInline(tokens);
				if (depth === 1) {
					title ??= html.replace(/<[^>]+>/g, "");
					return "";
				}
				const id = idOf(html);
				if (depth <= 3) toc.push({ id, text: html.replace(/<[^>]+>/g, ""), depth });
				return `<h${depth} id="${id}"><a class="anchor" href="#${id}" aria-hidden="true">#</a>${html}</h${depth}>\n`;
			},
			link({ href, title: t, tokens }) {
				const text = this.parser.parseInline(tokens);
				const url = rewrite(href, page.file);
				const external = url.startsWith("http");
				return `<a href="${url}"${t ? ` title="${t}"` : ""}${external ? ' rel="noreferrer"' : ""}>${text}</a>`;
			},
		},
	});
	const html = await marked.parse(md);
	const { site, ...rest } = page;
	const editUrl = `${site ? SITE_BLOB : BLOB}/${page.file}`;
	out.push({ ...rest, title, html, toc, editUrl });
}

await writeFile(
	join(import.meta.dirname, "../src/data/docs.json"),
	`${JSON.stringify(out, null, 2)}\n`,
);
console.log(`${out.length} docs pages`);
