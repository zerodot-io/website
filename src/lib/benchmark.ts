/**
 * Benchmark results: zerodot 0.2.6, n8n 2.45.6, Windmill 1.853.1 CE.
 * Run on 2026-10-30. Values are medians of 3 measured 30 s runs, after a
 * 30 s warm-up. Source: results/summary.json in the benchmark harness.
 */

export type ToolKey = "zerodot" | "n8n" | "windmill";

export interface Tool {
	key: ToolKey;
	name: string;
	version: string;
	containers: number;
	color: string;
	/** Text color for a value label that sits on the bar. */
	labelColor: string;
}

export const TOOLS: Tool[] = [
	{
		key: "zerodot",
		name: "zerodot",
		version: "0.2.6",
		containers: 7,
		color: "var(--color-accent)",
		labelColor: "var(--color-ink)",
	},
	{
		key: "n8n",
		name: "n8n",
		version: "2.45.6",
		containers: 3,
		color: "var(--color-gray-1)",
		labelColor: "var(--color-paper)",
	},
	{
		key: "windmill",
		name: "Windmill",
		version: "1.853.1 CE",
		containers: 8,
		color: "#c4c4c4",
		labelColor: "var(--color-ink)",
	},
];

export type Scenario = "s1" | "s2";
export type Concurrency = 1 | 10;

export interface Cell {
	rps: number;
	p50: number;
	p95: number;
	p99: number;
	/** Correct responses, including warm-up. Each matched a stored run. */
	ok: number;
}

export type CellKey = `${Scenario}_c${Concurrency}`;

export const CELLS: Record<ToolKey, Record<CellKey, Cell>> = {
	zerodot: {
		s1_c1: { rps: 56.1, p50: 14.3, p95: 31.5, p99: 51.2, ok: 6670 },
		s1_c10: { rps: 63.5, p50: 144.9, p95: 249.1, p99: 318.1, ok: 7549 },
		s2_c1: { rps: 32.7, p50: 23.9, p95: 53.3, p99: 86.9, ok: 3974 },
		s2_c10: { rps: 35.7, p50: 250.5, p95: 421.2, p99: 1135.1, ok: 4226 },
	},
	n8n: {
		s1_c1: { rps: 16.2, p50: 76.0, p95: 133.8, p99: 223.5, ok: 1948 },
		s1_c10: { rps: 14.6, p50: 704.1, p95: 901.1, p99: 1022.2, ok: 1792 },
		s2_c1: { rps: 15.4, p50: 81.6, p95: 127.6, p99: 200.5, ok: 1793 },
		s2_c10: { rps: 13.3, p50: 781.8, p95: 955.4, p99: 1135.4, ok: 1658 },
	},
	windmill: {
		s1_c1: { rps: 12.8, p50: 56.4, p95: 109.5, p99: 114.8, ok: 1519 },
		s1_c10: { rps: 37.9, p50: 250.4, p95: 380.2, p99: 451.0, ok: 4590 },
		s2_c1: { rps: 12.6, p50: 56.8, p95: 109.6, p99: 113.1, ok: 1510 },
		s2_c10: { rps: 35.7, p50: 276.9, p95: 394.7, p99: 459.8, ok: 4291 },
	},
};

export interface Resources {
	coldStart: number;
	idleCpu: number;
	idleRam: number;
	peakCpu: number;
	peakRam: number;
	peakSwap: number;
}

export const RESOURCES: Record<ToolKey, Resources> = {
	zerodot: {
		coldStart: 8.9,
		idleCpu: 7.0,
		idleRam: 308,
		peakCpu: 116.8,
		peakRam: 769,
		peakSwap: 29,
	},
	n8n: {
		coldStart: 18.0,
		idleCpu: 2.1,
		idleRam: 499,
		peakCpu: 107.3,
		peakRam: 701,
		peakSwap: 65,
	},
	windmill: {
		coldStart: 14.0,
		idleCpu: 9.7,
		idleRam: 627,
		peakCpu: 128.7,
		peakRam: 740,
		peakSwap: 232,
	},
};

export const BOX =
	"1 vCPU, 1.9 GB RAM and 4 GB swap (Hetzner, AMD EPYC-Genoa, Ubuntu 26.04.1, Docker 29.1.3)";

export const RUN_DATE = "2026-10-30";

/** Rows for a grouped chart: one row for each test, one key for each tool. */
export function groupedRows(
	scenario: Scenario,
	metric: keyof Cell,
): Record<string, string | number>[] {
	return ([1, 10] as const).map((c) => {
		const row: Record<string, string | number> = {
			test: c === 1 ? "1 at a time" : "10 at a time",
		};
		for (const t of TOOLS)
			row[t.key] = CELLS[t.key][`${scenario}_c${c}`][metric];
		return row;
	});
}

/**
 * Rows for a one-number-per-tool chart. Each row fills only its own tool's
 * key, so a stacked chart draws each tool in its own color.
 */
export function perToolRows(
	metric: keyof Resources,
): Record<string, string | number>[] {
	return TOOLS.map((t) => {
		const row: Record<string, string | number> = { tool: t.name };
		for (const o of TOOLS)
			row[o.key] = o.key === t.key ? RESOURCES[t.key][metric] : 0;
		return row;
	});
}
