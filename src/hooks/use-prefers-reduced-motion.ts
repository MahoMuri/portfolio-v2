import { useEffect, useState } from "react";

/**
 * Reads the user's motion preference *after* hydration, so the server render
 * and the first client render agree, then keeps it in sync with later changes.
 *
 * This deliberately avoids reading matchMedia during render, which would make
 * the server and client output differ and cancel the matching HTML from the
 * server (a hydration mismatch).
 */
export function usePrefersReducedMotion() {
	const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

	useEffect(() => {
		const query = window.matchMedia("(prefers-reduced-motion: reduce)");
		setPrefersReducedMotion(query.matches);

		const onChange = (event: MediaQueryListEvent) => {
			setPrefersReducedMotion(event.matches);
		};

		query.addEventListener("change", onChange);

		return () => {
			query.removeEventListener("change", onChange);
		};
	}, []);

	return prefersReducedMotion;
}
