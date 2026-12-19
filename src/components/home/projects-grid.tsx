import { ArrowUpRight } from "lucide-react";

import { SectionShell } from "@/components/home/section-shell";
import { Badge } from "@/components/ui/badge";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/**
 * A 7/5 split from lg up, repeating. Three equal columns is the default shape
 * for a project grid and flattens the work into a template; letting the widest
 * card alternate gives the strongest piece the most room.
 *
 * The rhythm repeats in pairs, but an odd count leaves the tail card with
 * nothing to sit beside — a five-column hole — so it stretches across the full
 * row instead, filling every breakpoint via `col-span-full` (1/-1).
 */
const pairSpans = [
	"lg:col-span-7",
	"lg:col-span-5",
	"lg:col-span-5",
	"lg:col-span-7",
];

function spanFor(index: number, total: number) {
	const isUnpairedTail = total % 2 === 1 && index === total - 1;
	return isUnpairedTail
		? "col-span-full"
		: pairSpans[index % pairSpans.length];
}

export function ProjectsGrid() {
	return (
		<SectionShell
			id="projects"
			eyebrow={`${projects.length} projects`}
			title="Projects"
			lead="A selection of things I have designed and built, from the component level up."
		>
			<ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-12">
				{projects.map((project, index) => (
					<li
						key={project.title}
						className={cn(spanFor(index, projects.length))}
					>
						<Card className="hover:border-foreground/40 relative h-full transition-colors">
							<CardHeader>
								{/* CardTitle renders a div, so the heading role
                                    is restored with ARIA rather than by
                                    swapping the element. */}
								<CardTitle role="heading" aria-level={3}>
									{project.href ? (
										<a
											href={project.href}
											target="_blank"
											rel="noreferrer"
											className="focus-visible:after:ring-ring rounded-sm after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2"
										>
											{project.title}
										</a>
									) : (
										project.title
									)}
								</CardTitle>
								<CardDescription className="font-mono text-xs">
									{project.year}
								</CardDescription>
							</CardHeader>
							<CardContent className="flex-1">
								<p className="max-w-[62ch] leading-relaxed text-pretty">
									{project.summary}
								</p>
							</CardContent>
							<CardFooter className="mt-auto flex-wrap gap-2">
								{project.stack.map((tech) => (
									<Badge key={tech} variant="secondary">
										{tech}
									</Badge>
								))}
								{project.href ? (
									<span
										aria-hidden
										className="text-muted-foreground ml-auto flex items-center gap-1 font-mono text-xs"
									>
										visit
										<ArrowUpRight className="size-3.5" />
									</span>
								) : null}
							</CardFooter>
						</Card>
					</li>
				))}
			</ul>
		</SectionShell>
	);
}
