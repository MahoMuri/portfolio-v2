"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import Link from "next/link";

import { navbarReveal } from "@/lib/navbar-reveal";

/**
 * Fixed header, revealed by the hero's IntersectionObserver once the hero has
 * scrolled out of view.
 *
 * The reveal is a spring on `y` rather than a transition on `top`: `top` is a
 * layout property, so the old `transition-all` repainted the page every frame,
 * and on a fixed element `-top-full` means -100% of the *viewport* — a header
 * 49px tall was being slid a full screen's height to hide it. It now reads the
 * motion value the hero writes, which is also what retired the `classList`
 * mutation that used to reach across trees to this element.
 *
 * The link row is the mobile constraint: the six labels total roughly 340px at
 * text-sm with gap-3, which fits a 375px viewport. Adding "About" meant
 * shortening "Contact me" to "Contact" to stay under that budget — the previous
 * gap-8 with p-6 came to about 470px and pushed the page into horizontal scroll.
 */
export function Navbar() {
	const smooth = useSpring(navbarReveal, { stiffness: 260, damping: 30 });
	const y = useTransform(smooth, [0, 1], ["-100%", "0%"]);

	return (
		<motion.nav
			id="navbar"
			style={{ y }}
			className="border-foreground/10 bg-background/95 fixed top-0 z-10 w-full border-b backdrop-blur-sm"
		>
			<div className="mx-auto flex w-full max-w-6xl items-center justify-center gap-3 px-4 py-3 text-sm sm:gap-6 sm:px-8 sm:py-4 sm:text-base">
				<Link href="/" className="whitespace-nowrap">
					Home
				</Link>
				<Link href="/#about" className="whitespace-nowrap">
					About
				</Link>
				<Link href="/#career" className="whitespace-nowrap">
					Career
				</Link>
				<Link href="/#skills" className="whitespace-nowrap">
					Skills
				</Link>
				<Link href="/#projects" className="whitespace-nowrap">
					Projects
				</Link>
				<Link href="/#contact" className="whitespace-nowrap">
					Contact
				</Link>
			</div>
		</motion.nav>
	);
}
