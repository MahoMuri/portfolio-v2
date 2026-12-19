import { SectionShell } from "@/components/home/section-shell";
import { skills } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/**
 * Every mark is decorative (`aria-hidden`) and sits next to its own visible
 * label, so the brand colours never have to carry meaning on their own.
 */
export function SkillsStrip() {
	return (
		<SectionShell
			id="skills"
			title="Skills"
			lead="The tools I reach for by default — the ones I would be comfortable owning in a code review."
		>
			<ul className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
				{skills.map(({ name, note, colorClass, Icon }) => (
					<li key={name} className="flex flex-col gap-3">
						<Icon
							aria-hidden
							className={cn("size-12 sm:size-14", colorClass)}
						/>
						<div className="flex flex-col gap-0.5">
							<span className="font-medium">{name}</span>
							<span className="text-muted-foreground font-mono text-xs">
								{note}
							</span>
						</div>
					</li>
				))}
			</ul>
		</SectionShell>
	);
}
