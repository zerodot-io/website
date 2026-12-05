import {
	CircleCheck,
	CircleDollarSign,
	Cloud,
	Database,
	Gauge,
	type LucideIcon,
	PlugZap,
	Scale,
	Server,
	Workflow,
	Zap,
} from "lucide-react";
import { Mark } from "#/components/Logo";

const STACK_LOGOS: Record<string, string> = {
	n8n: "/logos/ai/n8n.svg",
	zapier: "/logos/ai/zapier.svg",
	windmill: "/logos/ai/windmill.svg",
	activepieces: "/logos/ai/activepieces.svg",
	flowise: "/logos/ai/flowise.svg",
	dify: "/logos/ai/dify.svg",
};

const ROW_ICONS: Record<string, LucideIcon> = {
	license: Scale,
	"Status & license": Scale,
	hosting: Server,
	free: CircleCheck,
	meter: Gauge,
	paid: CircleDollarSign,
	"Run & loop cost": CircleDollarSign,
	style: Workflow,
	"Triggers & plumbing": Zap,
	"Agent memory": Database,
	"Two-way MCP": PlugZap,
};

export type CompareColumn = {
	key: string;
	label: string;
	isUs?: boolean;
};

export type CompareRow = {
	key: string;
	label: string;
	cells: Record<string, string>;
};

export function StackIcon({ stackKey }: { stackKey: string }) {
	if (stackKey === "zerodot") {
		return (
			<span className="cmp-icon is-mark" aria-hidden="true">
				<Mark height={5.5} />
			</span>
		);
	}
	if (stackKey === "cloud") {
		return (
			<span className="cmp-icon is-cloud" aria-hidden="true">
				<Cloud size={14} strokeWidth={1.75} />
			</span>
		);
	}
	const logo = STACK_LOGOS[stackKey];
	if (!logo) return null;
	return (
		<span className="cmp-icon" aria-hidden="true">
			<img src={logo} alt="" width={16} height={16} />
		</span>
	);
}

/** Shared comparison matrix used on /ai, /alternatives, and /alternatives/$slug. */
export function CompareTable({
	firstColLabel,
	columns,
	rows,
	wide = false,
}: {
	firstColLabel: string;
	columns: readonly CompareColumn[];
	rows: readonly CompareRow[];
	wide?: boolean;
}) {
	return (
		<div className="compare-table-wrap">
			<table className={wide ? "compare-table is-wide" : "compare-table"}>
				<thead>
					<tr>
						<th scope="col">{firstColLabel}</th>
						{columns.map((col) => (
							<th
								key={col.key}
								scope="col"
								className={col.isUs ? "is-us" : undefined}
							>
								<span className="cmp-th">
									<StackIcon stackKey={col.key} />
									<span>{col.label}</span>
								</span>
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((row) => {
						const RowIcon = ROW_ICONS[row.key] ?? ROW_ICONS[row.label];
						return (
							<tr key={row.key}>
								<th scope="row">
									<span className="cmp-row-th">
										{RowIcon && (
											<RowIcon
												size={14}
												strokeWidth={1.75}
												aria-hidden="true"
											/>
										)}
										<span>{row.label}</span>
									</span>
								</th>
								{columns.map((col) => (
									<td key={col.key} className={col.isUs ? "is-us" : undefined}>
										{row.cells[col.key]}
									</td>
								))}
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}
