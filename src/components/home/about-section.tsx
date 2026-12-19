import { ArrowUpRight } from "lucide-react";

import { SectionShell } from "@/components/home/section-shell";
import { about } from "@/data/portfolio";

/**
 * The facts are not a sequence, so they carry no 01/02/03 markers — a
 * definition list already says "label, value" and reads in any order.
 *
 * From lg the copy and the facts sit side by side: prose at reading width on
 * the left, the short facts stacked in a narrow column on the right. Below that
 * the facts unstack into the same two-up / single grid the rest of the page
 * uses on phones.
 */
export function AboutSection() {
	return (
		<SectionShell id="about" title="About me" lead={about.intro}>
			<div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-12">
				<div className="flex flex-col gap-4">
					{about.paragraphs.map((paragraph) => (
						<p
							key={paragraph}
							className="max-w-[62ch] leading-relaxed text-pretty"
						>
							{paragraph}
						</p>
					))}
				</div>
				<dl className="flex flex-col gap-6 sm:grid sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-1">
					{about.facts.map(({ label, value, href }) => (
						<div key={label} className="flex flex-col gap-1">
							<dt className="text-muted-foreground font-mono text-xs">
								{label}
							</dt>
							<dd className="text-pretty">
								{href ? (
									<a
										href={href}
										target="_blank"
										rel="noreferrer"
										className="focus-visible:ring-ring text-primary rounded-sm font-medium underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:outline-none"
									>
										{value}
										<ArrowUpRight
											aria-hidden
											className="ml-1 inline size-3.5"
										/>
									</a>
								) : (
									value
								)}
							</dd>
						</div>
					))}
				</dl>
			</div>
		</SectionShell>
	);
}
