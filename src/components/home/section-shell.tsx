import type { ReactNode } from "react";

type SectionShellProps = {
	id?: string;
	/** Mono metadata that earns its place: a date range, a count, a status. */
	eyebrow?: string;
	title: string;
	lead?: string;
	children: ReactNode;
};

/**
 * Shared frame for every section below the hero: the anchor target, the heading
 * level, and the mono eyebrow.
 *
 * `scroll-mt-24` keeps the fixed navbar from covering the heading when someone
 * jumps to an anchor — the fixed header would otherwise sit on top of the focus
 * target (WCAG 2.2 Focus Not Obscured).
 */
export function SectionShell({
	id,
	eyebrow,
	title,
	lead,
	children,
}: SectionShellProps) {
	return (
		<section id={id} className="scroll-mt-24">
			<header className="mb-8 flex flex-col gap-2 sm:mb-10">
				{eyebrow ? (
					<p className="text-muted-foreground font-mono text-xs">
						{eyebrow}
					</p>
				) : null}
				<h2>{title}</h2>
				{lead ? (
					<p className="text-muted-foreground max-w-[62ch] text-pretty">
						{lead}
					</p>
				) : null}
			</header>
			{children}
		</section>
	);
}
