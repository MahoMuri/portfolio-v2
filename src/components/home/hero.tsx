"use client";

import { FileText, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import RotatingText from "@/components/text-animations/RotatingText/RotatingText";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";
import { useObserver } from "@/hooks/use-observer";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Entrance choreography, in CSS (the `hero-*` animations in globals.css):
 *
 *   mobile (default)  the copy slides in from the left and settles by 1.2s
 *   lg                the two-column reveal: the portrait sweeps in from the
 *                     right, the copy from the left, then the portrait corners
 *                     round off into the card radius
 *
 * Why CSS instead of framer-motion: the timeline needs no JS, so it can never
 * leave the hero invisible while the bundle loads (or if JS never arrives), it
 * cannot cause a hydration mismatch, and `motion-safe:` hands reduced-motion
 * visitors the finished hero straight away. Each moving element sits inside a
 * clipping container, which is what makes the reveal read as coming from behind
 * an edge rather than sliding across the neighbouring column.
 *
 * The section itself is an in-flow block with `min-h-svh`, not an absolutely
 * positioned box, so when the content is taller than one screen (which it is at
 * 375px) it grows and pushes the page down instead of overflowing onto it.
 */
export function Hero() {
	const [ref, heroIsVisible] = useObserver();
	const prefersReducedMotion = usePrefersReducedMotion();
	const [pointerPaused, setPointerPaused] = useState(false);

	// Decorative motion: stop it while the visitor is reading, focusing, or when
	// the hero has scrolled out of view, and never run it under reduced motion.
	const rotationPaused =
		pointerPaused || !heroIsVisible || prefersReducedMotion;

	return (
		<section
			ref={ref}
			aria-labelledby="hero-heading"
			className="border-foreground/10 relative isolate flex min-h-svh flex-col justify-center border-b py-28 sm:py-32"
		>
			<div
				className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-12"
				onMouseEnter={() => setPointerPaused(true)}
				onMouseLeave={() => setPointerPaused(false)}
				onFocus={() => setPointerPaused(true)}
				onBlur={() => setPointerPaused(false)}
			>
				{/* Clipping container: the portrait is masked at this edge, so
                    it is revealed rather than sliding over the hairline. */}
				<div className="hidden w-40 shrink-0 overflow-clip sm:w-52 lg:block lg:w-64">
					<div className="motion-safe:animate-hero-rise-portrait lg:motion-safe:animate-hero-portrait">
						<div className="motion-safe:animate-hero-radius lg:motion-safe:animate-hero-radius-wide overflow-clip">
							<Image
								src="/profile.jpg"
								// Decorative: the name is in the h1 beside it.
								alt=""
								width={800}
								height={800}
								preload
								sizes="(min-width: 1024px) 16rem, (min-width: 640px) 13rem, 10rem"
								className="h-auto w-full object-cover"
							/>
						</div>
					</div>
				</div>

				{/* The hairline that separated the two halves now runs between
                    them at every breakpoint: horizontal when stacked, vertical
                    side by side. It grows out of its top-left corner, so it
                    reads as a drop on lg and a wipe on smaller screens. */}
				<div
					aria-hidden
					className="hidden h-px w-full shrink-0 lg:block lg:h-72 lg:w-px"
				>
					<div className="bg-foreground/15 motion-safe:animate-hero-rule h-full w-full origin-top-left" />
				</div>

				{/* `-ml-3 pl-3` keeps the copy optically aligned with the rest
                    of the page while moving this clip edge 12px further left,
                    so the buttons' focus rings are never cut off by the mask.
                    The mask is horizontal only, because both copy entrances
                    travel on the x axis; clipping the vertical axis would cut
                    off the ring below a button. */}
				<div className="-ml-3 min-w-0 flex-1 overflow-x-clip pl-3">
					<div className="motion-safe:animate-hero-slide-copy lg:motion-safe:animate-hero-copy flex flex-col">
						<p className="text-muted-foreground mb-3 flex items-center gap-2 font-mono text-xs">
							<MapPin aria-hidden className="size-3.5" />
							{profile.location}
						</p>

						<h1 id="hero-heading" className="text-balance">
							I&apos;m {profile.name}
						</h1>

						{/* 24px keeps this above the 3:1 large-text threshold
                            in both themes, which the brand green does not
                            clear at body sizes on the light background. */}
						<div className="text-primary mt-4 flex items-center gap-2 font-mono text-2xl">
							<span aria-hidden>&gt;</span>
							<span className="block overflow-hidden">
								<RotatingText
									texts={profile.roles}
									initial={{ y: "-150%" }}
									animate={{ y: 0 }}
									exit={{ y: "150%" }}
									staggerDuration={0.015}
									transition={{
										type: "spring",
										damping: 30,
										stiffness: 600,
									}}
									rotationInterval={3200}
									auto={!rotationPaused}
									mainClassName="w-max items-center"
								/>
							</span>
						</div>

						<p className="mt-6 max-w-[62ch] leading-relaxed text-pretty">
							{profile.bio}
						</p>

						{/* h-11 is a 44px touch target on phones, tightened to
                            the component default from sm up. */}
						<div className="mt-8 flex flex-wrap gap-3">
							<Button asChild className="h-11 sm:h-9">
								<a href="#contact">
									<Mail aria-hidden />
									Contact me
								</a>
							</Button>
							<Button
								asChild
								variant="outline"
								className="h-11 sm:h-9"
							>
								<a href={profile.resumeHref} download>
									<FileText aria-hidden />
									Résumé (PDF)
								</a>
							</Button>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
