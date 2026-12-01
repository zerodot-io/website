// Copy the install scripts from the zerodot repo into the build output,
// so that https://zerodot.io/install.sh and https://zerodot.io/install.ps1 serve them.
// GitHub Pages cannot send redirects, so the site serves the files itself.
import { writeFile } from "node:fs/promises";
import { join } from "node:path";

const BASE = "https://raw.githubusercontent.com/zerodot-io/zerodot/main/scripts";

/** Each file, and a check that the download is that kind of script. */
const FILES = [
	{ name: "install.sh", kind: "shell script", ok: (body) => body.startsWith("#!") },
	{ name: "install.ps1", kind: "PowerShell script", ok: (body) => /^\s*param\(/m.test(body) },
];

for (const { name, kind, ok } of FILES) {
	const source = `${BASE}/${name}`;
	const out = join(import.meta.dirname, "../dist/client", name);
	const res = await fetch(source);
	if (!res.ok) {
		throw new Error(`${name}: ${res.status} ${res.statusText} from ${source}`);
	}
	const body = await res.text();
	if (!ok(body)) {
		throw new Error(`${name}: the downloaded file is not a ${kind}`);
	}
	await writeFile(out, body);
	console.log(`${name}: wrote ${body.length} bytes to ${out}`);
}
