import { Bar } from "#/components/charts/bar";
import { BarChart } from "#/components/charts/bar-chart";
import { BarXAxis } from "#/components/charts/bar-x-axis";
import { BarYAxis } from "#/components/charts/bar-y-axis";
import { Grid } from "#/components/charts/grid";
import { ChartTooltip } from "#/components/charts/tooltip";
import {
	type Cell,
	groupedRows,
	perToolRows,
	type Resources,
	type Scenario,
	TOOLS,
} from "#/lib/benchmark";

interface FrameProps {
	title: string;
	note: string;
	children: React.ReactNode;
}

function Frame({ title, note, children }: FrameProps) {
	return (
		<figure className="bench-chart">
			<figcaption>
				<b>{title}</b>
				<span>{note}</span>
			</figcaption>
			{children}
		</figure>
	);
}

export function BenchLegend() {
	return (
		<ul className="bench-legend">
			{TOOLS.map((t) => (
				<li key={t.key}>
					<i style={{ background: t.color }} />
					{t.name} {t.version}
				</li>
			))}
		</ul>
	);
}

interface GroupedProps {
	title: string;
	note: string;
	scenario: Scenario;
	metric: keyof Cell;
	unit: string;
}

/** One group for each concurrency level, one bar for each tool. */
export function GroupedBenchChart({
	title,
	note,
	scenario,
	metric,
	unit,
}: GroupedProps) {
	return (
		<Frame title={title} note={note}>
			<BarChart
				data={groupedRows(scenario, metric)}
				xDataKey="test"
				aspectRatio="16 / 9"
				barGap={0.3}
				margin={{ top: 16, right: 8, bottom: 40, left: 8 }}
			>
				<Grid horizontal />
				{TOOLS.map((t) => (
					<Bar
						key={t.key}
						dataKey={t.key}
						fill={t.color}
						lineCap={4}
						groupGap={4}
					/>
				))}
				<BarXAxis showAllLabels />
				<ChartTooltip
					showCrosshair={false}
					showDatePill={false}
					rows={(point) =>
						TOOLS.map((t) => ({
							color: t.color,
							label: t.name,
							value: `${point[t.key]} ${unit}`,
						}))
					}
				/>
			</BarChart>
		</Frame>
	);
}

interface PerToolProps {
	title: string;
	note: string;
	metric: keyof Resources;
	unit: string;
}

/** One horizontal bar for each tool, with the value on the bar. */
export function PerToolBenchChart({ title, note, metric, unit }: PerToolProps) {
	return (
		<Frame title={title} note={note}>
			<BarChart
				data={perToolRows(metric)}
				xDataKey="tool"
				orientation="horizontal"
				stacked
				aspectRatio="16 / 5"
				barGap={0.35}
				margin={{ top: 4, right: 8, bottom: 4, left: 76 }}
			>
				{TOOLS.map((t) => (
					<Bar
						key={t.key}
						dataKey={t.key}
						fill={t.color}
						lineCap={4}
						showValue
						valueLabelColor={t.labelColor}
						valueLabelFormatter={(v) => `${v} ${unit}`}
						valueLabelOrientation="horizontal"
					/>
				))}
				<BarYAxis showAllLabels />
			</BarChart>
		</Frame>
	);
}
