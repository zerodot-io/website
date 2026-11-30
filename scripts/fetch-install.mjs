// Copy the install script from the zerodot repo into the build output,
// so that https://zerodot.io/install.sh serves it.
// GitHub Pages cannot send redirects, so the site serves the file itself.
import { writeFile } from "node:fs/promises";
import { join } from "node:path";

const SOURCE =
	"https://raw.githubusercontent.com/zerodot-io/zerodot/main/scripts/install.sh";
const OUT = join(import.meta.dirname, "../dist/client/install.sh");

const res = await fetch(SOURCE);
if (!res.ok) {
	throw new Error(`install.sh: ${res.status} ${res.statusText} from ${SOURCE}`);
}
const body = await res.text();
if (!body.startsWith("#!")) {
	throw new Error("install.sh: the downloaded file is not a shell script");
}
await writeFile(OUT, body);
console.log(`install.sh: wrote ${body.length} bytes to ${OUT}`);
