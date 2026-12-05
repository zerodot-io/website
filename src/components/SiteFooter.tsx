import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { LICENSE_URL, REPO } from "#/lib/site";

const MAKER = "https://7angle.com";

const GROUPS = [
	{
		title: "Product",
		links: [
			["Nodes", "/nodes"],
			["AI", "/ai"],
			["Benchmark", "/benchmark"],
			["Pricing", "/pricing"],
			["Alternatives", "/alternatives"],
		],
	},
	{
		title: "Learn",
		links: [
			["Docs", "/docs"],
			["Install", "/docs/install"],
			["CLI", "/docs/cli"],
			["API", "/docs/api"],
		],
	},
	{
		title: "Open source",
		links: [
			["GitHub", REPO],
			["Issues", `${REPO}/issues`],
			["AGPL-3.0", `${REPO}/blob/main/LICENSE`],
			["Commercial license", LICENSE_URL],
		],
	},
] as const;

function A({ to, children }: { to: string; children: string }) {
	return to.startsWith("/") ? (
		<Link to={to}>{children}</Link>
	) : (
		<a href={to}>{children}</a>
	);
}

function Columns() {
	return (
		<nav aria-label="Footer">
			{GROUPS.map((g) => (
				<div key={g.title}>
					<b>{g.title}</b>
					{g.links.map(([label, to]) => (
						<A key={label} to={to}>
							{label}
						</A>
					))}
				</div>
			))}
		</nav>
	);
}

/** A canvas: each link group is a node, and all lines end at the maker. */
export function SiteFooter() {
	return (
		<footer className="site-foot">
			<div className="site-foot-in">
				<Columns />
				<div className="site-wires" aria-hidden="true">
					<i />
				</div>
				<a className="site-maker" href={MAKER}>
					<b>Built by</b>
					<img src="/logos/7angle.svg" alt="" width={24} height={24} />
					<b>7 Angle</b>
					<ArrowUpRight aria-hidden size={18} />
				</a>
			</div>
		</footer>
	);
}
