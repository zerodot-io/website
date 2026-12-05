// Build src/data/docs.json from the markdown docs of the zerodot repo and of this repo.
// Usage: node scripts/sync-docs.mjs [path-to-zerodot-repo]   (default: ../zerodot)
// Pages with `site: true` come from content/docs in this repo (the self-hosting guides).
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { Marked } from "marked";

const ROOT = process.argv[2] ?? join(import.meta.dirname, "../../zerodot");
const SITE_ROOT = join(import.meta.dirname, "..");
const BLOB = "https://github.com/zerodot-io/zerodot/blob/main";
const SITE_BLOB = "https://github.com/zerodot-io/website/blob/main";

/** Site pages, in sidebar order. `file` is relative to the repo root. */
const PAGES = [
	// Start here
	{ slug: "quick-start", group: "Start here", title: "Quick start", file: "README.md", summary: "Run zerodot with Docker on your computer, or from the source code." },
	{ slug: "requirements", group: "Start here", site: true, file: "content/docs/requirements.md", summary: "Server, operating systems, network, domain, and the two install modes." },
	{ slug: "install", group: "Start here", site: true, file: "content/docs/install.md", summary: "Install zerodot on a Linux server with HTTPS, with one script." },
	{ slug: "install-macos-windows", group: "Start here", site: true, file: "content/docs/install-macos-windows.md", summary: "Run zerodot on a Mac or a Windows PC with Docker. For local use or a small self-host." },
	{ slug: "getting-started", group: "Start here", site: true, file: "content/docs/getting-started.md", summary: "Make your first project and workflow. Test, publish, and activate it." },

	// Guides
	{ slug: "workflow-editor", group: "Guides", subgroup: "Workflows", site: true, file: "content/docs/workflow-editor.md", summary: "Add nodes, use expressions, test runs, versions, and workflow settings." },
	{ slug: "triggers", group: "Guides", subgroup: "Workflows", site: true, file: "content/docs/triggers.md", summary: "Start workflows with webhooks, schedules, and polling triggers." },
	{ slug: "use-core-nodes", group: "Guides", subgroup: "Workflows", site: true, file: "content/docs/use-core-nodes.md", summary: "How to use all 42 built-in trigger, logic, flow, data, file, code, and table nodes." },
	{ slug: "build-with-ai", group: "Guides", subgroup: "Workflows", site: true, file: "content/docs/build-with-ai.md", summary: "Build workflows with the AI chat or an MCP client." },
	{ slug: "runs-and-insights", group: "Guides", subgroup: "Workflows", site: true, file: "content/docs/runs-and-insights.md", summary: "Find runs, read node logs, retry runs, and see insights." },
	{ slug: "use-credentials", group: "Guides", subgroup: "Data & secrets", site: true, file: "content/docs/use-credentials.md", summary: "Add, test, and use credentials. Connect OAuth2 accounts." },
	{ slug: "variables", group: "Guides", subgroup: "Data & secrets", site: true, file: "content/docs/variables.md", summary: "Fixed values that all workflows in a project can read." },
	{ slug: "data-tables", group: "Guides", subgroup: "Data & secrets", site: true, file: "content/docs/data-tables.md", summary: "Small tables that workflows read and write." },
	{ slug: "projects-and-members", group: "Guides", subgroup: "Workspace", site: true, file: "content/docs/projects-and-members.md", summary: "Projects, roles, and invite links." },
	{ slug: "share-links", group: "Guides", subgroup: "Workspace", site: true, file: "content/docs/share-links.md", summary: "Share a copy of a workflow at a public link." },
	{ slug: "install-node-packages", group: "Guides", subgroup: "Workspace", site: true, file: "content/docs/install-node-packages.md", summary: "Install, update, and remove node packages." },
	{ slug: "settings", group: "Guides", subgroup: "Workspace", site: true, file: "content/docs/settings.md", summary: "Project settings, account settings, passkeys, and language." },

	// Self-hosting
	{ slug: "installer-options", group: "Self-hosting", subgroup: "Install", site: true, file: "content/docs/installer-options.md", summary: "All flags and environment variables of install.sh." },
	{ slug: "installer-safety", group: "Self-hosting", subgroup: "Install", site: true, file: "content/docs/installer-safety.md", summary: "What the install script does not change on your server." },
	{ slug: "manual-docker", group: "Self-hosting", subgroup: "Install", site: true, file: "content/docs/manual-docker.md", summary: "Docker mode, step by step, without the script." },
	{ slug: "manual-native", group: "Self-hosting", subgroup: "Install", site: true, file: "content/docs/manual-native.md", summary: "Native mode with systemd, step by step, without the script." },
	{ slug: "os-notes", group: "Self-hosting", subgroup: "Install", site: true, file: "content/docs/os-notes.md", summary: "Ubuntu, Debian, Fedora, RHEL, Rocky, Alma, Arch, macOS, and Windows." },
	{ slug: "configuration", group: "Self-hosting", subgroup: "Configure", site: true, file: "content/docs/configuration.md", summary: "Environment variables and the System page." },
	{ slug: "cli", group: "Self-hosting", subgroup: "Configure", site: true, file: "content/docs/cli.md", summary: "Manage installs on Linux and macOS with the zerodot command." },
	{ slug: "databases", group: "Self-hosting", subgroup: "Databases", site: true, file: "content/docs/databases.md", summary: "Postgres and Valkey: containers, the server, or a managed service." },
	{ slug: "database-on-host", group: "Self-hosting", subgroup: "Databases", site: true, file: "content/docs/database-on-host.md", summary: "Docker mode with Postgres and Valkey on the server. Each change and its undo." },
	{ slug: "backup-and-move", group: "Self-hosting", subgroup: "Databases", site: true, file: "content/docs/backup-and-move.md", summary: "Back up, restore, and move the database." },
	{ slug: "proxy-caddy", group: "Self-hosting", subgroup: "Proxies", site: true, file: "content/docs/proxy-caddy.md", summary: "HTTPS with Caddy, automatic or by hand." },
	{ slug: "proxy-nginx", group: "Self-hosting", subgroup: "Proxies", site: true, file: "content/docs/proxy-nginx.md", summary: "HTTPS with nginx and certbot, automatic or by hand." },
	{ slug: "proxy-cloudflare-tunnel", group: "Self-hosting", subgroup: "Proxies", site: true, file: "content/docs/proxy-cloudflare-tunnel.md", summary: "HTTPS with a Cloudflare Tunnel. No open ports." },
	{ slug: "proxy-cloudflare", group: "Self-hosting", subgroup: "Proxies", site: true, file: "content/docs/proxy-cloudflare.md", summary: "The Cloudflare proxy (orange cloud) in front of Caddy or nginx." },
	{ slug: "proxy-other", group: "Self-hosting", subgroup: "Proxies", site: true, file: "content/docs/proxy-other.md", summary: "Traefik, Nginx Proxy Manager, Caddy in Docker, Apache, and others." },
	{ slug: "scaling", group: "Self-hosting", subgroup: "Operations", file: "docs/reference/scaling.md", summary: "Queues, fair share, blobs, and Valkey modes." },
	{ slug: "operations", group: "Self-hosting", subgroup: "Operations", file: "docs/reference/operations.md", summary: "The System page and data retention." },
	{ slug: "troubleshooting", group: "Self-hosting", subgroup: "Operations", site: true, file: "content/docs/troubleshooting.md", summary: "Logs, 502 errors, live updates, database access, and build failures." },

	// API
	{ slug: "api", group: "API", subgroup: "Start", title: "API overview", site: true, file: "content/docs/api.md", summary: "Authentication, roles, pagination, errors, and rate limits of the REST API." },
	{ slug: "api-keys", group: "API", subgroup: "Start", site: true, file: "content/docs/api-keys.md", summary: "Make API keys and call the REST API and the MCP server." },
	{ slug: "api-run-workflows", group: "API", subgroup: "Start", title: "Run workflows", site: true, file: "content/docs/api-run-workflows.md", summary: "Start a run, wait for the result, retry it, and read its events." },
	{ slug: "api-workflows", group: "API", subgroup: "Endpoints", title: "Workflows API", site: true, file: "content/docs/api-workflows.md", summary: "Routes to make, publish, activate, import, and share workflows." },
	{ slug: "api-runs", group: "API", subgroup: "Endpoints", title: "Runs API", site: true, file: "content/docs/api-runs.md", summary: "Routes to start, read, and retry runs." },
	{ slug: "api-credentials", group: "API", subgroup: "Endpoints", title: "Credentials API", site: true, file: "content/docs/api-credentials.md", summary: "Routes to manage credentials and read credential types." },
	{ slug: "api-node-types", group: "API", subgroup: "Endpoints", title: "Node types API", site: true, file: "content/docs/api-node-types.md", summary: "Routes to read node types and search node packages." },
	{ slug: "api-variables", group: "API", subgroup: "Endpoints", title: "Variables API", site: true, file: "content/docs/api-variables.md", summary: "Routes to manage project variables." },
	{ slug: "api-data-tables", group: "API", subgroup: "Endpoints", title: "Data tables API", site: true, file: "content/docs/api-data-tables.md", summary: "Routes to manage data tables and rows." },
	{ slug: "api-insights", group: "API", subgroup: "Endpoints", title: "Insights API", site: true, file: "content/docs/api-insights.md", summary: "Routes to read run statistics." },

	// Build nodes
	{ slug: "create-node-package", group: "Build nodes", site: true, file: "content/docs/create-node-package.md", summary: "Start a node package from the template, then build and test it." },
	{ slug: "node-sdk", group: "Build nodes", site: true, file: "content/docs/node-sdk.md", summary: "The node contract: run, poll, listen, webhook, and credentials." },
	{ slug: "publish-node-package", group: "Build nodes", site: true, file: "content/docs/publish-node-package.md", summary: "Publish to npm and list the package in your own registry." },
	{ slug: "get-verified", group: "Build nodes", site: true, file: "content/docs/get-verified.md", summary: "Ask for a review to get the Verified badge." },
	{ slug: "community-registries", group: "Build nodes", site: true, file: "content/docs/community-registries.md", summary: "Let an instance install packages from community registries." },
	{ slug: "community-package-limits", group: "Build nodes", site: true, file: "content/docs/community-package-limits.md", summary: "How community packages run, and what they cannot do." },

	// Reference
	{ slug: "editor", group: "Reference", file: "docs/reference/editor.md", summary: "Loops, test runs, import, and export." },
	{ slug: "core-nodes", group: "Reference", file: "docs/reference/core-nodes.md", summary: "Data, file, and Code nodes. Sandbox scaling." },
	{ slug: "webhooks", group: "Reference", file: "docs/reference/webhooks.md", summary: "The Webhook node." },
	{ slug: "credentials", group: "Reference", file: "docs/reference/credentials.md", summary: "The secret key, credential tests, and OAuth2." },
	{ slug: "node-packages", group: "Reference", file: "docs/reference/node-packages.md", summary: "Polling triggers, install, and versions." },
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

const ASSETS = join(SITE_ROOT, "public/docs-assets");
await mkdir(ASSETS, { recursive: true });

/** Copy a repo image into public/, so the site can serve it. */
const images = new Map();
function image(href, fromFile, root) {
	if (/^(https?:|\/)/.test(href)) return href;
	const name = basename(href);
	images.set(name, join(root, fromFile, "..", href));
	return `/docs-assets/${name}`;
}

const out = [];
for (const page of PAGES) {
	const root = page.site ? SITE_ROOT : ROOT;
	let md = await readFile(join(root, page.file), "utf8");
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
			image({ href, text }) {
				return `<img src="${image(href, page.file, root)}" alt="${text}" loading="lazy">`;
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

for (const [name, from] of images) await copyFile(from, join(ASSETS, name));

await writeFile(
	join(import.meta.dirname, "../src/data/docs.json"),
	`${JSON.stringify(out, null, 2)}\n`,
);
console.log(`${out.length} docs pages`);
