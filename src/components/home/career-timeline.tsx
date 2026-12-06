import { SectionShell } from "@/components/home/section-shell";
import { Badge } from "@/components/ui/badge";
import { career } from "@/data/portfolio";

/**
 * Dates carry the sequence here, so there are no 01/02/03 markers — the mono
 * date column already tells you the order, and a number would just repeat it.
 */
export function CareerTimeline() {
	const currentRole = career[0];

	return (
		<SectionShell
			id="career"
			eyebrow={currentRole ? `now — ${currentRole.period}` : undefined}
			title="Career"
			lead="Two years of shipping interfaces, most recently across component systems and responsive layout."
		>
			<ol className="flex flex-col gap-12 sm:gap-14">
				{career.map((entry) => (
					<li
						key={entry.period}
						className="flex flex-col gap-2 lg:grid lg:grid-cols-[10rem_1fr] lg:gap-x-8"
					>
						<p className="text-muted-foreground font-mono text-xs lg:pt-2">
							{entry.period}
						</p>
						<div className="flex flex-col gap-3">
							<div className="flex flex-col gap-1">
								<h3>{entry.role}</h3>
								<p className="text-muted-foreground">
									{entry.company}
								</p>
							</div>
							<p className="max-w-[62ch] leading-relaxed text-pretty">
								{entry.summary}
							</p>
							<ul className="flex flex-wrap gap-2">
								{entry.stack.map((tech) => (
									<li key={tech}>
										<Badge variant="secondary">
											{tech}
										</Badge>
									</li>
								))}
							</ul>
						</div>
					</li>
				))}
			</ol>
		</SectionShell>
	);
}
