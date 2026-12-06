import { AboutSection } from "@/components/home/about-section";
import { CareerTimeline } from "@/components/home/career-timeline";
import { ContactSection } from "@/components/home/contact-section";
import { Hero } from "@/components/home/hero";
import { ProjectsGrid } from "@/components/home/projects-grid";
import { SkillsStrip } from "@/components/home/skills-strip";

/**
 * Server component shell. The only client code below the hero is the rotating
 * role and the copy-email button; everything else ships as static HTML.
 *
 * The `border-l` on <main> is the page's spine: a single hairline from the hero
 * down to the contact section, shown from md up where there is width to spare.
 */
export default function Home() {
	return (
		<main className="md:border-foreground/10 pb-24 sm:pb-32 md:border-l md:pl-8">
			<Hero />
			<div className="flex flex-col gap-20 pt-20 sm:gap-28 sm:pt-28">
				<AboutSection />
				<CareerTimeline />
				<SkillsStrip />
				<ProjectsGrid />
				<ContactSection />
			</div>
		</main>
	);
}
