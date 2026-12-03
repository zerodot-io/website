import {
	allNodes,
	GROUPS,
	groupOf,
	isTrigger,
	type NodeEntry,
	type PackageInfo,
	packageCategories,
	packages,
} from "#/lib/nodes";

/**
 * One card in the catalog. A package shows as one card that links to
 * its first node that is not a trigger.
 */
export type Item = {
	key: string;
	label: string;
	description: string;
	node: NodeEntry;
	/** Topic ids. The first one is the home topic in the "All" view. */
	topics: string[];
	/** Lowercase text that search looks in. */
	text: string;
	pkg?: PackageInfo;
};

export const coreItems: Item[] = allNodes
	.filter((n) => !n.pkg)
	.map((n) => ({
		key: n.type,
		label: n.label,
		description: n.description,
		node: n,
		topics: [groupOf(n)],
		text: `${n.label} ${n.description} ${n.type}`.toLowerCase(),
	}));

/** Package category ids that are the same topic as a core group. */
export const SAME_TOPIC: Record<string, string> = { files: "file" };

const packageItems: Item[] = packages
	.map((pkg): Item | undefined => {
		const own = allNodes.filter((n) => n.pkg?.name === pkg.name);
		const node = own.find((n) => !isTrigger(n)) ?? own[0];
		if (!node) return undefined;
		return {
			key: pkg.name,
			label: pkg.label,
			description: pkg.summary,
			node,
			topics: pkg.categories.length
				? pkg.categories.map((id) => SAME_TOPIC[id] ?? id)
				: ["other"],
			text: `${pkg.label} ${pkg.summary} ${pkg.name} ${pkg.categories.join(" ")} ${own
				.map((n) => `${n.label} ${n.type}`)
				.join(" ")}`.toLowerCase(),
			pkg,
		};
	})
	.filter((i): i is Item => i !== undefined)
	.sort((a, b) => a.label.localeCompare(b.label));

export const items: Item[] = [...coreItems, ...packageItems];

/**
 * One list of topics for all nodes. A core group and a package category
 * with the same name (such as Files) become one topic.
 */
export type Topic = { id: string; title: string; count: number };

const topicIds = (() => {
	const core = GROUPS.map((g) => g.id).filter((id) => id !== "other");
	const fromPackages = packageCategories.map((c) => SAME_TOPIC[c.id] ?? c.id);
	const ids: string[] = [];
	for (const id of [...core, ...fromPackages, "other"]) {
		if (!ids.includes(id)) ids.push(id);
	}
	return ids;
})();

export const titleOf = (id: string) =>
	GROUPS.find((g) => g.id === id)?.title ??
	packageCategories.find((c) => c.id === id)?.label ??
	id;

export const TOPICS: Topic[] = topicIds
	.map((id) => ({
		id,
		title: titleOf(id),
		count: items.filter((i) => i.topics.includes(id)).length,
	}))
	.filter((t) => t.count > 0);

/** The topic a node lives in. A package uses its first category. */
export const topicOf = (node: NodeEntry) =>
	node.pkg
		? (SAME_TOPIC[node.pkg.categories[0] ?? ""] ??
			node.pkg.categories[0] ??
			"other")
		: groupOf(node);

/** All topic ids a node belongs to (including secondary package categories). */
export const topicsOf = (node: NodeEntry): string[] =>
	node.pkg
		? node.pkg.categories.length
			? node.pkg.categories.map((id) => SAME_TOPIC[id] ?? id)
			: ["other"]
		: [groupOf(node)];

/** Every individual node (core + all package nodes) belonging to a topic. */
export function nodesInTopic(topicId: string): Item[] {
	return allNodes
		.filter((n) => topicsOf(n).includes(topicId))
		.map((n) => ({
			key: n.type,
			label: n.label,
			description: n.description,
			node: n,
			topics: topicsOf(n),
			text: `${n.label} ${n.description} ${n.type}`.toLowerCase(),
			pkg: n.pkg,
		}));
}
