import { Link } from "@tanstack/react-router";
import { NodeTile } from "#/components/NodeTile";
import type { Item } from "#/lib/catalog";
import { isTrigger, slugOf } from "#/lib/nodes";

/** One node in a catalog grid. */
export function NodeCard({ item }: { item: Item }) {
	return (
		<Link
			to="/nodes/$slug"
			params={{ slug: slugOf(item.node) }}
			className="cat-card"
			data-trigger={isTrigger(item.node) ? "true" : undefined}
		>
			<NodeTile node={item.node} />
			<span>
				<b>{item.label}</b>
				<small>{item.description}</small>
			</span>
		</Link>
	);
}

/** A grid of node cards. */
export function Grid({ list }: { list: Item[] }) {
	return (
		<div className="cat-grid">
			{list.map((i) => (
				<NodeCard key={i.key} item={i} />
			))}
		</div>
	);
}
