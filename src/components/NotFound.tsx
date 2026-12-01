import { Link } from "@tanstack/react-router";
import {
	ChevronRight,
	GitBranch,
	Globe,
	OctagonX,
	Webhook,
} from "lucide-react";
import { CanvasNode, type NodeSpec } from "./Flow";
import { SiteFooter, SubHero } from "./Site";

/** A run that takes the false branch: the page does not exist. */
const NODES: NodeSpec[] = [
	{
		id: "request",
		x: 56,
		y: 40,
		icon: Webhook,
		color: "var(--color-amber-500)",
		name: "Your visit",
		subtitle: "You open a link",
		trigger: true,
		hasIn: false,
		outs: [{ y: 0.5 }],
		ranAt: 1,
	},
	{
		id: "if",
		x: 216,
		y: 40,
		icon: GitBranch,
		color: "var(--color-violet-500)",
		name: "Page found?",
		subtitle: "Found is yes",
		hasIn: true,
		outs: [
			{ name: "true", y: 1 / 3 },
			{ name: "false", y: 2 / 3 },
		],
		ranAt: 1,
	},
	{
		id: "show",
		x: 376,
		y: 40,
		icon: Globe,
		name: "Show page",
		subtitle: "Did not run",
		hasIn: true,
		outs: [],
		ranAt: 99,
	},
	{
		id: "stop",
		x: 376,
		y: 144,
		icon: OctagonX,
		color: "var(--color-red-500)",
		name: "Stop",
		subtitle: "Error 404",
		hasIn: true,
		outs: [],
		ranAt: 1,
	},
];

const EDGES = [
	{ id: "in", d: "M120 72 C168 72 168 72 216 72", ran: true },
	{ id: "true", d: "M280 61.3 C328 61.3 328 72 376 72", ran: false },
	{ id: "false", d: "M280 82.7 C328 82.7 328 176 376 176", ran: true },
];

export function NotFound() {
	return (
		<>
			<SubHero>
				<header className="sub-head">
					<p className="eyebrow">404</p>
					<h1>This run stopped here.</h1>
					<p>
						This page does not exist. The link is possibly old, or the address
						has an error.
					</p>
					<div className="actions">
						<Link className="btn btn-dark btn-pill" to="/">
							Go to the home page
							<ChevronRight aria-hidden strokeWidth={2} />
						</Link>
						<Link className="btn btn-pill" to="/docs">
							Read the docs
						</Link>
					</div>
				</header>
			</SubHero>
			<main className="page">
				<div
					className="canvas lost"
					role="img"
					aria-label="A workflow checks if the page exists. The page does not exist, so the workflow stops with error 404."
				>
					<div className="canvas-inner">
						<svg width="496" height="258" aria-hidden="true">
							{EDGES.map((e) => (
								<path key={e.id} className="edge" d={e.d} data-ran={e.ran} />
							))}
						</svg>
						{NODES.map((n) => (
							<CanvasNode key={n.id} node={n} stage={1} />
						))}
					</div>
				</div>
			</main>
			<div className="page">
				<SiteFooter />
			</div>
		</>
	);
}
