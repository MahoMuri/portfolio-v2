import { useEffect, useRef, useState } from "react";

import { navbarReveal } from "@/lib/navbar-reveal";

/**
 * Reports whether the observed element is in view, and slides the fixed navbar
 * in once it is not.
 *
 * `threshold: 0` is deliberate. The hero is taller than the viewport on a
 * phone, and a threshold of 1 can never be reached by an element taller than
 * the viewport — the callback would fire once and never again, leaving the
 * navbar permanently hidden after the first scroll.
 *
 * The <nav> lives in a different component tree (the root layout), so the two
 * ends talk over a shared motion value rather than React state: it moves the
 * header without re-rendering either tree. That replaces the `classList`
 * mutation this hook used to perform on an element it found by id.
 */
export function useObserver() {
	const ref = useRef<HTMLElement>(null);
	const [isVisible, setIsVisible] = useState(true);

	useEffect(() => {
		const element = ref.current;
		if (!element) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				setIsVisible(entry.isIntersecting);
				navbarReveal.set(entry.isIntersecting ? 0 : 1);
			},
			{ threshold: 0 }
		);

		observer.observe(element);

		return () => {
			observer.disconnect();
			// Leave the header where the next page expects to find it.
			navbarReveal.set(0);
		};
	}, []);

	return [ref, isVisible] as const;
}
