import raw from "#/data/docs.json";

export type DocPage = {
	slug: string;
	group: string;
	subgroup?: string;
	title: string;
	summary: string;
	file: string;
	/** Rendered at sync time from the markdown in the zerodot repo. Refresh with `bun run sync:docs`. */
	html: string;
	toc: { id: string; text: string; depth: number }[];
	/** The markdown source on GitHub: the zerodot repo, or content/docs in this repo. */
	editUrl: string;
};

export type DocSubgroup = {
	name: string | null;
	pages: DocPage[];
};

export const docs: DocPage[] = raw as DocPage[];

export const DOC_GROUPS = [...new Set(docs.map((d) => d.group))];

export const findDoc = (slug: string) => docs.find((d) => d.slug === slug);

export function getGroupSubgroups(group: string): DocSubgroup[] {
	const result: DocSubgroup[] = [];
	const byName = new Map<string, DocSubgroup>();
	for (const doc of docs) {
		if (doc.group !== group) continue;
		const key = doc.subgroup ?? "";
		let bucket = byName.get(key);
		if (!bucket) {
			bucket = { name: doc.subgroup ?? null, pages: [] };
			byName.set(key, bucket);
			result.push(bucket);
		}
		bucket.pages.push(doc);
	}
	return result;
}
