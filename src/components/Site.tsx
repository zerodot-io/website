import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { REPO } from "#/lib/site";
import { Logo } from "./Logo";

export { SiteFooter } from "./SiteFooter";

export function SiteNav({ onAccent = false }: { onAccent?: boolean }) {
	const [open, setOpen] = useState(false);
	const close = () => setOpen(false);

	// biome-ignore lint/correctness/useExhaustiveDependencies: close only sets state
	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") setOpen(false);
		};
		window.addEventListener("keydown", onKey);
		window.addEventListener("hashchange", close);
		return () => {
			window.removeEventListener("keydown", onKey);
			window.removeEventListener("hashchange", close);
		};
	}, [open]);

	return (
		<header className="nav" data-open={open || undefined}>
			<Logo onAccent={onAccent} />
			<nav className="nav-links" aria-label="Main">
				<Link to="/nodes">Nodes</Link>
				<Link to="/ai">AI</Link>
				<Link to="/docs">Docs</Link>
				<Link to="/benchmark">Benchmark</Link>
				<Link to="/pricing">Pricing</Link>
				<a href={REPO}>GitHub</a>
				<a className="nav-cta" href="/#install">
					Get started
				</a>
			</nav>
			<div className="nav-mobile">
				<a className="nav-cta" href="/#install">
					Get started
				</a>
				<button
					type="button"
					className="nav-toggle"
					aria-expanded={open}
					aria-controls="nav-menu"
					aria-label={open ? "Close menu" : "Open menu"}
					onClick={() => setOpen((v) => !v)}
				>
					{open ? (
						<X aria-hidden strokeWidth={2} />
					) : (
						<Menu aria-hidden strokeWidth={2} />
					)}
				</button>
			</div>
			<nav
				id="nav-menu"
				className="nav-menu"
				aria-label="Main mobile"
				hidden={!open}
			>
				<Link to="/nodes" onClick={close}>
					Nodes
				</Link>
				<Link to="/ai" onClick={close}>
					AI
				</Link>
				<Link to="/docs" onClick={close}>
					Docs
				</Link>
				<Link to="/benchmark" onClick={close}>
					Benchmark
				</Link>
				<Link to="/pricing" onClick={close}>
					Pricing
				</Link>
				<a href={REPO}>GitHub</a>
			</nav>
		</header>
	);
}

/**
 * Top band for inner pages: the nav and a page head over a small gradient wedge.
 * `wide` gives the page more width, for pages with a sidebar.
 */
export function SubHero({
	children,
	wide = false,
}: {
	children: ReactNode;
	wide?: boolean;
}) {
	return (
		<div className={wide ? "band sub-band wide" : "band sub-band"}>
			<div className="page">
				<SiteNav />
				{children}
			</div>
		</div>
	);
}
