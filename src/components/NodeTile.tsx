import {
	ArrowUpDown,
	BarChart3,
	Bot,
	Brain,
	CalendarClock,
	CalendarDays,
	Circle,
	Cloud,
	Code,
	Combine,
	CopyX,
	CreditCard,
	Database,
	FileArchive,
	FileCode,
	FileInput,
	FileOutput,
	FilePen,
	FileSearch,
	FileSpreadsheet,
	FileText,
	Filter,
	GitBranch,
	Globe,
	HardDrive,
	Image as ImageIcon,
	KeyRound,
	ListChecks,
	ListEnd,
	ListPlus,
	type LucideIcon,
	Mail,
	Merge,
	MessageCircle,
	MousePointerClick,
	OctagonX,
	PenLine,
	Plug,
	RefreshCw,
	Repeat,
	Replace,
	Reply,
	Rss,
	Search,
	Send,
	Share2,
	ShoppingBag,
	ShoppingCart,
	Sigma,
	Sparkles,
	Split,
	TableProperties,
	Terminal,
	TextCursorInput,
	Timer,
	Trash2,
	TrendingUp,
	TriangleAlert,
	Users,
	Video,
	Webhook,
	Workflow,
} from "lucide-react";
import type { CSSProperties, JSX, ReactNode } from "react";
import { CATEGORY_COLOR, isTrigger, type NodeEntry } from "#/lib/nodes";

type IconComponent = (props: {
	"aria-hidden"?: boolean;
	strokeWidth?: number;
	style?: CSSProperties;
}) => JSX.Element;

function hugeIcon(paths: ReactNode): IconComponent {
	return function HugeIcon({
		"aria-hidden": ariaHidden = true,
		strokeWidth = 1.5,
		style,
	}) {
		return (
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth={strokeWidth}
				strokeLinecap="round"
				strokeLinejoin="round"
				aria-hidden={ariaHidden}
				style={style}
			>
				{paths}
			</svg>
		);
	};
}

/** Hugeicons stroke SVGs for packages without a custom `iconUrl`. */
const HUGE_IMAGE_01 = hugeIcon(
	<>
		<path d="M2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12Z" />
		<path d="M6 16C6.732 15.1119 8.04306 13.9723 9.41421 13.9723C10.7853 13.9723 12.5645 15.8291 14 17M13 13C13.5523 12.4477 14.4477 12.4477 15 13C15.5523 13.5523 16.4477 13.5523 17 13L18 14" />
		<circle cx="8.5" cy="8.5" r="1.5" />
	</>,
);

const HUGE_MAIL_01 = hugeIcon(
	<>
		<path d="M2 6L8.91302 9.91697C11.4616 11.361 12.5384 11.361 15.087 9.91697L22 6" />
		<path d="M2 13.476c.065 3.065.098 4.598 1.229 5.733c1.131 1.136 2.705 1.175 5.854 1.254c1.94.05 3.862.05 5.802 0c3.149-.079 4.723-.118 5.854-1.254c1.131-1.135 1.164-2.668 1.23-5.733c.02-.986.02-1.966 0-2.952c-.066-3.065-.099-4.598-1.23-5.733c-1.131-1.136-2.705-1.175-5.854-1.254a115 115 0 0 0-5.802 0c-3.149.079-4.723.118-5.854 1.254c-1.131 1.135-1.164 2.668-1.23 5.733a69 69 0 0 0 0 2.952Z" />
	</>,
);

const HUGE_COMPUTER_TERMINAL_01 = hugeIcon(
	<>
		<path d="M15 4H9C5.7 4 4.05 4 3.025 5.025S2 7.7 2 11v2c0 3.3 0 4.95 1.025 5.975S5.7 20 9 20h6c3.3 0 4.95 0 5.975-1.025S22 16.3 22 13v-2c0-3.3 0-4.95-1.025-5.975S18.3 4 15 4M2.5 8h19M12 16h4" />
		<path d="m7 12l1.227 1.057c.515.445.773.667.773.943s-.258.498-.773.943L7 16" />
	</>,
);

const ICONS: Record<string, LucideIcon | IconComponent> = {
	Database,
	Image: ImageIcon,
	Mail,
	Plug,
	Send,
	ArrowUpDown,
	CalendarClock,
	CalendarDays,
	Circle,
	Code,
	Combine,
	CopyX,
	FileArchive,
	FileCode,
	FileInput,
	FileOutput,
	FilePen,
	FileSearch,
	Filter,
	GitBranch,
	Globe,
	HardDrive,
	KeyRound,
	ListEnd,
	ListPlus,
	Merge,
	MousePointerClick,
	OctagonX,
	PenLine,
	RefreshCw,
	Repeat,
	Replace,
	Reply,
	Rss,
	Search,
	Sigma,
	Split,
	TableProperties,
	Terminal,
	TextCursorInput,
	Timer,
	Trash2,
	TriangleAlert,
	Webhook,
	Workflow,
	// Hugeicons names used by packages in catalog.json
	Image01Icon: HUGE_IMAGE_01,
	Mail01Icon: HUGE_MAIL_01,
	ComputerTerminal01Icon: HUGE_COMPUTER_TERMINAL_01,
	Analytics01Icon: BarChart3,
	BotIcon: Bot,
	BrainIcon: Brain,
	BubbleChatIcon: MessageCircle,
	Calendar01Icon: CalendarDays,
	ChartHistogramIcon: BarChart3,
	ChartLineData01Icon: TrendingUp,
	CheckListIcon: ListChecks,
	CloudServerIcon: Cloud,
	CreditCardIcon: CreditCard,
	Database01Icon: Database,
	Edit02Icon: PenLine,
	File01Icon: FileText,
	GitBranchIcon: GitBranch,
	Globe02Icon: Globe,
	HardDriveIcon: HardDrive,
	Message01Icon: MessageCircle,
	PlugSocketIcon: Plug,
	Search01Icon: Search,
	SentIcon: Send,
	Share08Icon: Share2,
	Share2Icon: Share2,
	ShoppingBag01Icon: ShoppingBag,
	ShoppingCart01Icon: ShoppingCart,
	SparklesIcon: Sparkles,
	Table01Icon: TableProperties,
	UserGroupIcon: Users,
	Video01Icon: Video,
	WhatsappIcon: MessageCircle,
	Xls01Icon: FileSpreadsheet,
};

/** The node icon in a bordered square, like a node on the editor canvas. */
export function NodeTile({ node }: { node: NodeEntry }) {
	return (
		<span className="tile" data-trigger={isTrigger(node) ? "true" : undefined}>
			<NodeIconOnly node={node} />
		</span>
	);
}

/** A package icon is a logo image. Other icons use Hugeicons or Lucide icons, colored by category. */
export function NodeIconOnly({ node }: { node: NodeEntry }) {
	if (node.iconUrl) {
		return (
			<img src={node.iconUrl} alt="" aria-hidden="true" className="logo-img" />
		);
	}
	const Icon = ICONS[node.icon] ?? Circle;
	return (
		<Icon
			aria-hidden
			strokeWidth={1.5}
			style={{ color: CATEGORY_COLOR[node.category] }}
		/>
	);
}
