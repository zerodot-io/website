// Write the endpoint pages (content/docs/api-*.md) from the OpenAPI document of the zerodot repo.
// Usage: node scripts/sync-api-docs.mjs [path-to-zerodot-repo]   (default: ../zerodot)
// The zerodot repo must have its packages installed. Run `sync-docs.mjs` after this script.
import { execFileSync } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = resolve(process.argv[2] ?? join(import.meta.dirname, "../../zerodot"));
const DOCS = join(import.meta.dirname, "../content/docs");
const SERVER = join(ROOT, "packages/server");

/** One page for each tag. API keys has no page: see api.md and api-keys.md. */
const PAGES = {
	Workflows: { file: "api-workflows.md", intro: "Routes to make, change, publish, and share workflows." },
	Runs: { file: "api-runs.md", intro: "Routes to start and read runs. See [Run workflows with the API](./api-run-workflows.md)." },
	Credentials: { file: "api-credentials.md", intro: "Routes to manage credentials. No answer holds a secret value." },
	"Node types": { file: "api-node-types.md", intro: "Routes to read node types and to search node packages." },
	Variables: { file: "api-variables.md", intro: "Routes to manage project variables." },
	"Data tables": { file: "api-data-tables.md", intro: "Routes to manage data tables and rows. See [Filter rows](#filter-rows)." },
	Insights: { file: "api-insights.md", intro: "Routes to read run statistics." },
};

/** Routes for the editor and for agents. They are not part of the public docs. */
const HIDDEN = new Set(["POST /workflows/{id}/arrange", "GET /workflows/{id}/wait-for-setup"]);

/** Text in Simplified Technical English, where the text in the zerodot code is not. */
const TEXT = {
	"DELETE /shares/{token}": { text: "After this request, you cannot use the link." },
	"GET /workflows/{id}/export": { title: "Export the draft", text: "The answer is a .zerodot.json file. It has no variable values and no credential data. It lists the variable keys that the workflow reads." },
	"POST /workflows/{id}/versions/{version}/restore": { text: "The graph of the version replaces the draft. The published version does not change. To use the new draft in production, publish it." },
	"GET /credentials": { text: "No answer holds a secret value." },
	"POST /workflows": { text: "Zerodot checks the node types, the config, and the edge ports of the graph." },
	"POST /workflows/import": { text: "The new workflow is a draft. Zerodot removes a credential id that the project does not have. The answer lists the variable keys that the project does not have. Send `file` or `url`." },
	"POST /workflows/import/preview": { text: "This request changes nothing. The answer lists the node types that are not installed, and the node packages that have them. This request uses a single-use link. To prevent this, send the file of the link." },
	"POST /workflows/{id}/shares": { title: "Create a share link", text: "The link holds a copy of the draft. Each link has its own URL, label, password, and single-use setting. A different Zerodot instance can import the URL with `POST /workflows/import`. The copy has no variable values and no credential data." },
	"PATCH /shares/{token}": { text: "Change the label, the password, or the single-use setting. With `refresh`, the link gets a copy of the current draft. A used single-use link stays used." },
	"PATCH /workflows/{id}": { title: "Rename a workflow or replace its draft" },
	"POST /workflows/{id}/publish": { title: "Publish a new version", text: "This request publishes the draft. If the body has a graph, it publishes that graph." },
	"POST /workflows/{id}/activate": { text: "A workflow must have a published version before you can make it active." },
	"POST /workflows/{id}/run": { text: "The answer is `202` and has the run id. With `wait=true`, the request stays open until the run ends. Then the answer is `200` and has the output of the last node. If the run does not end before the timeout, the answer is `202` and has the current status. If you send the header `Idempotency-Key` again, the answer gives the first run." },
	"POST /workflows/{id}/test": { title: "Test the draft", text: "**Caution:** A test run uses real credentials and writes real data. Zerodot deletes test runs after the retention time for test runs." },
	"POST /runs/{id}/retry": { title: "Retry a failed run", text: "This request makes a new run with the same version and trigger input. The new run uses the saved results of the successful nodes. Only the failed node and the nodes after it run. You can retry only a failed run. `wait=true` operates as in the run route." },
	"GET /runs/{id}/events": { title: "Read the events of a run", text: "The answer is a stream of server-sent events. The stream ends after `run.finished`. To continue after a break, send the header `Last-Event-ID`. The browser `EventSource` cannot send the `Authorization` header. Use a different client." },
	"DELETE /credentials/{id}": { title: "Delete a credential", text: "You can delete only a credential that no workflow uses." },
	"GET /node-catalog": { title: "Search node packages", text: "This request searches the main catalog and all community registries of the instance. It installs nothing. Only an instance admin can install a package, with the `installUrl`. A package name shows only one time. The main catalog has priority." },
	"PATCH /tables/{id}": { title: "Change a table", text: "Rename the table. Add, rename, retype, or delete columns." },
	"POST /tables/{id}/rows": { text: "Zerodot checks each row against the column schema." },
	"PATCH /tables/{id}/rows": { text: "To update all rows without a filter, send `all: true`." },
	"GET /insights/summary": { title: "Get the totals", text: "The answer has the values for the time range, and for the time range before it." },
	"GET /insights/timeseries": { title: "Get values for each time period" },
	"GET /insights/workflows": { title: "Get values for each workflow" },
	"GET /insights/nodes": { title: "Get values for each node", text: "The values are runs, failures, and duration." },
	"GET /insights/errors": { title: "Get the most frequent errors", text: "Zerodot puts similar error messages in one group." },
};

/** Field and parameter descriptions in Simplified Technical English. */
const FIELDS = {
	url: "A share link, or the URL of a .zerodot.json file.",
	file: "A .zerodot.json file.",
	label: "A name for you, for example the name of the buyer.",
	password: "The password of a protected share link. Null removes it.",
	singleUse: "The link operates for one import only.",
	refresh: "Put a copy of the current draft in the link.",
	nodeId: "The trigger node where the run starts. Default: the first trigger node.",
	toNodeId: "Run only the path from the trigger to this node.",
	graph: "A workflow graph. See [the graph](./api-workflows.md#the-graph).",
	workflowId: "A workflow id.",
	query: "Words to search for. If empty, the answer has the first 20 packages.",
};
const FIELD_OVERRIDES = {
	"POST /workflows/{id}/test": { graph: "The graph to test. Default: the saved draft." },
	"GET /insights": { workflowId: "A workflow id. Repeat the parameter for more than one workflow." },
};

/** Hand-written text at the end of a page. */
const APPENDIX = {
	Workflows: `## The graph

A graph holds the nodes and the edges of a workflow. The OpenAPI document at \`/api/v1/openapi.json\` has the full schema. To see an example, export a workflow with \`GET /workflows/{id}/export\`. To read the config of a node type, use \`GET /node-types/{type}\`.`,
	"Data tables": `## Filter rows

A filter is one condition, or a group of filters.

\`\`\`json
{
  "filter": {
    "and": [
      { "field": "status", "op": "eq", "value": "open" },
      { "field": "total", "op": "gte", "value": 100 }
    ]
  },
  "sort": [{ "field": "total", "direction": "desc" }],
  "limit": 100
}
\`\`\`

- Operators: \`eq\`, \`neq\`, \`gt\`, \`gte\`, \`lt\`, \`lte\`, \`in\`, \`contains\`, \`isNull\`.
- Groups: \`and\`, \`or\`.
- A filter can have 4 levels and 20 conditions. An \`in\` list can have 100 values.
- A sort can have 3 fields.`,
};

async function loadSpec() {
	const dir = await mkdtemp(join(tmpdir(), "zerodot-openapi-"));
	const src = (file) => JSON.stringify(pathToFileURL(join(SERVER, "src/api", file)).href);
	const script = join(dir, "openapi.mts");
	await writeFile(
		script,
		`import { buildOpenApi } from ${src("openapi.ts")};
import { routes } from ${src("routes.server.ts")};
process.stdout.write(JSON.stringify(buildOpenApi(routes, "https://zerodot.example.com")), () => process.exit(0));
`,
	);
	try {
		const out = execFileSync(join(SERVER, "node_modules/.bin/tsx"), [script], {
			cwd: SERVER,
			encoding: "utf8",
			maxBuffer: 32 * 1024 * 1024,
		});
		return JSON.parse(out);
	} finally {
		await rm(dir, { recursive: true, force: true });
	}
}

const spec = await loadSpec();
const deref = (schema = {}) =>
	schema.$ref ? (spec.components.schemas[schema.$ref.split("/").pop()] ?? {}) : schema;

function typeOf(input) {
	const s = deref(input);
	if (s.enum) return s.enum.map((v) => `\`${v}\``).join(", ");
	if (s.const !== undefined) return `\`${s.const}\``;
	const union = s.anyOf ?? s.oneOf;
	if (union) return [...new Set(union.map(typeOf))].join(" or ");
	if (Array.isArray(s.type)) return s.type.join(" or ");
	if (s.type === "array") return "array";
	if (s.format === "uuid") return "UUID";
	return s.type ?? "any";
}

function limitsOf(input) {
	const s = deref(input);
	const out = [];
	const max = s.maximum === Number.MAX_SAFE_INTEGER ? undefined : s.maximum;
	if (s.default !== undefined && s.default !== null && s.default !== "" && typeof s.default !== "object") out.push(`Default: \`${s.default}\`.`);
	if (s.minimum !== undefined && max !== undefined) out.push(`Range: ${s.minimum} to ${max}.`);
	if (s.minLength > 1) out.push(`Minimum length: ${s.minLength}.`);
	if (s.maxLength) out.push(`Maximum length: ${s.maxLength}.`);
	if (s.minItems !== undefined && s.maxItems) out.push(`Items: ${s.minItems} to ${s.maxItems}.`);
	return out;
}

const cell = (text) => text.replace(/\|/g, "\\|").replace(/\n/g, " ");

function table(rows, key) {
	const body = rows.map(({ name, required, schema }) => {
		const scoped = Object.entries(FIELD_OVERRIDES).find(([prefix]) => key.startsWith(prefix))?.[1][name];
		const text = scoped ?? FIELDS[name];
		const notes = [text, ...limitsOf(schema)].filter(Boolean).join(" ");
		return `| \`${name}\` | ${cell(typeOf(schema))} | ${required ? "Yes" : "No"} | ${cell(notes)} |`;
	});
	return ["| Name | Type | Required | Notes |", "| --- | --- | --- | --- |", ...body].join("\n");
}

function answerOf(op) {
	const [status, response] = Object.entries(op.responses).find(([code]) => code.startsWith("2"));
	const content = response.content ?? {};
	if (content["text/event-stream"]) return `Answer: \`${status}\`, \`text/event-stream\`.`;
	const schema = deref(content["application/json"]?.schema);
	const codes = Object.keys(op.responses).filter((code) => code.startsWith("2")).map((c) => `\`${c}\``).join(" or ");
	const fields = Object.keys(schema.properties ?? {}).map((f) => `\`${f}\``);
	return `Answer: ${codes}.${fields.length ? ` Fields: ${fields.join(", ")}.` : ""}`;
}

function section(key, method, path, op) {
	const own = TEXT[key] ?? {};
	const out = [`## ${own.title ?? op.summary}`, "```http\n" + `${method} /api/v1${path}` + "\n```"];
	const text = own.text ?? op.description;
	if (text) out.push(text);
	if (op.responses[403]) out.push("This route needs the `admin` role.");
	for (const [location, title] of [["path", "Path parameters"], ["query", "Query parameters"]]) {
		const list = op.parameters.filter((p) => p.in === location);
		if (list.length) out.push(`**${title}**`, table(list, key));
	}
	const body = deref(op.requestBody?.content["application/json"].schema);
	const props = Object.entries(body.properties ?? {});
	if (props.length) {
		const rows = props.map(([name, schema]) => ({ name, schema, required: body.required?.includes(name) }));
		out.push("**Body**", table(rows, key));
	}
	out.push(answerOf(op));
	return out.join("\n\n");
}

const sections = new Map(Object.keys(PAGES).map((tag) => [tag, []]));
const seen = new Set();
for (const [path, methods] of Object.entries(spec.paths)) {
	for (const [verb, op] of Object.entries(methods)) {
		const method = verb.toUpperCase();
		const key = `${method} ${path}`;
		seen.add(key);
		const tag = op.tags[0];
		if (tag === "API keys" || HIDDEN.has(key)) continue;
		if (!sections.has(tag)) throw new Error(`New tag "${tag}". Add it to PAGES here and in sync-docs.mjs.`);
		if (!TEXT[key]?.text && op.description) console.warn(`Check the text of ${key}: it comes from the code.`);
		sections.get(tag).push(section(key, method, path, op));
	}
}
for (const key of [...Object.keys(TEXT), ...HIDDEN]) {
	if (!seen.has(key)) console.warn(`No route for ${key}. Remove it from this script.`);
}

for (const [tag, page] of Object.entries(PAGES)) {
	const md = [
		"<!-- Made by scripts/sync-api-docs.mjs. Do not change this file by hand. -->",
		`# ${tag} API`,
		page.intro,
		...sections.get(tag),
		APPENDIX[tag],
	].filter(Boolean);
	await writeFile(join(DOCS, page.file), `${md.join("\n\n")}\n`);
	console.log(`${page.file}: ${sections.get(tag).length} routes`);
}
