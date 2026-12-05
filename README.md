# zerodot website

The website for [zerodot](https://github.com/zerodot-io/zerodot), at [zerodot.io](https://zerodot.io). It is a TanStack Start app, built with Rsbuild and Tailwind CSS.

## Pages

| Route      | What it shows                                               |
| ---------- | ----------------------------------------------------------- |
| `/`        | Home page.                                                  |
| `/nodes`   | Built-in nodes and add-on node packages.                    |
| `/docs`    | Docs, built from the markdown files in the zerodot repo and in `content/docs` (self-hosting guides). Run `node scripts/sync-docs.mjs <zerodot repo>`. |
| `/benchmark` | Benchmark results against n8n and Windmill, with charts. |
| `/pricing` | Commercial license tiers, buy buttons, and license details. |
| `/alternatives` | Comparison of zerodot with n8n, Zapier, Windmill, and Activepieces. |
| `/alternatives/$slug` | One comparison page per alternative. |

## Run

```bash
bun install
bun run dev
```

The dev server runs on <http://localhost:3000>.

## Build

```bash
bun run build
```

The build prerenders all pages to static HTML in `dist/client`. It crawls the links from `/`, so a new page must have a link from a page that is already in the build. The build also writes `sitemap.xml`.

## Deploy

Cloudflare Workers serves the site at <https://zerodot.io>. Each push to `main` runs `.github/workflows/deploy.yml`, which builds the site and runs `wrangler deploy`.

- `wrangler.jsonc` holds the Worker config. The Worker serves the files in `dist/client`.
- `worker/index.ts` sends AI crawler requests to [DataFast bot tracking](https://datafa.st/docs/bot-traffic-tracking).
- The paths in `run_worker_first` that start with `!` do not use the Worker.
- The repository needs the secrets `CLOUDFLARE_API_TOKEN` (permission: Workers Scripts Write) and `CLOUDFLARE_ACCOUNT_ID`.
- The site is static. Server functions and server routes do not work.

## Check

```bash
bun run check
```

This runs Biome for lint and format.

## Data

These scripts refresh the data files in `src/data`:

- `bun run sync:catalog` refreshes `catalog.json` from the [zerodot-nodes](https://github.com/zerodot-io/zerodot-nodes) repo.
- `bun run sync:node-docs` refreshes `node-docs.json` from the package READMEs in the same repo. Node pages use it for their "How it works" sections.
- `bun run sync:docs [path]` builds `docs.json` from the markdown docs of the zerodot repo. The default path is `../zerodot`.
- `bun run sync:api-docs [path]` writes the API endpoint pages (`content/docs/api-*.md`) from the route table of the zerodot repo. The zerodot repo must have its packages installed. Run `sync:docs` after it. `api.md` and `api-run-workflows.md` are written by hand.

## Pricing page

The page is `src/routes/pricing.tsx`.

- `TIERS` in `src/lib/pricing.ts` lists the paid license tiers. Each tier has a `href` link to a Polar checkout page. A tier with a monthly plan also has `monthly`.
- `DETAILS` lists the questions in the accordion. All items are open at first.
- The accordion is `src/components/Accordion.tsx`. It uses [Base UI](https://base-ui.com).

To change a price or a tier:

1. Change the product in Polar.
2. Change `TIERS` in `src/lib/pricing.ts`, `DETAILS` and `PRICING_FAQ` in `pricing.tsx`, and the prices in `src/lib/alternatives.ts`.
3. Change the tier table in `COMMERCIAL-LICENSE.md` and `README.md` in the zerodot repo.

Each Polar license product gives the shared Discord `Community` role and a Discord role for its tier.

## License

The zerodot code is under AGPL-3.0-only. A [Commercial License](https://github.com/zerodot-io/zerodot/blob/main/COMMERCIAL-LICENSE.md) is for people who want to keep their changes private.
