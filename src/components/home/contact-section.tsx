import { FileText } from "lucide-react";

import { CopyEmailButton } from "@/components/home/copy-email-button";
import { SectionShell } from "@/components/home/section-shell";
import { Button } from "@/components/ui/button";
import { profile, socials } from "@/data/portfolio";

/**
 * Turns into two-step: add `profile.email` in src/data/portfolio.ts and the
 * "Copy email" button appears as the primary action here.
 */
export function ContactSection() {
	return (
		<SectionShell
			id="contact"
			title="Contact"
			lead="Want to work together, or just say hi? Pick whichever channel suits you."
		>
			<div className="flex flex-wrap gap-3">
				{profile.email ? <CopyEmailButton /> : null}
				<Button asChild variant="outline" className="h-11 sm:h-9">
					<a href={profile.resumeHref} download>
						<FileText aria-hidden />
						Résumé (PDF)
					</a>
				</Button>
				{socials.map((social) => (
					<Button
						key={social.label}
						asChild
						variant="outline"
						className="h-11 sm:h-9"
					>
						<a href={social.href} target="_blank" rel="noreferrer">
							{social.label}
						</a>
					</Button>
				))}
			</div>
		</SectionShell>
	);
}
