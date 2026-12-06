"use client";

import Particles from "@/components/backgrounds/Particles/Particles";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Decorative particle field, pinned to the viewport for the whole home page, so
 * the page scrolls over it as one open plane.
 *
 * It sits in the layout rather than inside the hero because the overscroll
 * spring translates the content wrapper, and a transform makes that wrapper the
 * containing block for every `fixed` descendant. Nested in there this layer
 * would be dragged along by the bounce and sized to the page instead of the
 * viewport; as a sibling it is untouched by either.
 */
export function ParticlesBackdrop() {
	const prefersReducedMotion = usePrefersReducedMotion();

	if (prefersReducedMotion) return null;

	return (
		<div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
			<Particles
				particleColors={["#2b7fff", "#00b8db", "#00c951"]}
				particleCount={350}
				particleSpread={10}
				speed={0.1}
				connections={true}
				particleBaseSize={150}
				moveParticlesOnHover={false}
				// disableRotation
			/>
		</div>
	);
}
