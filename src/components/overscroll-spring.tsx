"use client";

import {
	animate,
	motion,
	useMotionValue,
	useReducedMotion,
} from "framer-motion";
import { useEffect, type ReactNode } from "react";

/** Travel the surface approaches but never passes, in px, while dragged. */
const MAX_PULL = 96;
/**
 * Spring for the release. A damping ratio near 0.65 overshoots about 7% and
 * settles in roughly 560ms, which is the sampled `linear()` curve this replaced.
 */
const SETTLE = {
	type: "spring",
	mass: 0.9,
	stiffness: 130,
	damping: 14,
} as const;
/** Coarse pointer and no hover: the devices that can actually overscroll. */
const TOUCH_QUERY = "(hover: none) and (pointer: coarse)";

/**
 * Rubber band past either scroll edge: the surface tracks the finger with
 * resistance that saturates, then springs back on release.
 *
 * The offset is a Framer Motion value bound to `y`, so the whole gesture is one
 * composited transform with no React re-render per touch move, no layout work,
 * no scroll interception, and passive listeners throughout — the browser keeps
 * owning the scroll. The native overscroll styles are switched off from here,
 * with `data-overscroll` on <html>, which is what leaves the browser's own
 * pull-to-refresh and bounce intact for everyone this effect never runs for:
 * reduced-motion visitors, pointer devices, and browsers without JS.
 */
export function OverscrollSpring({ children }: { children: ReactNode }) {
	const reduce = useReducedMotion();
	const y = useMotionValue(0);

	useEffect(() => {
		// A rubber band is the exact motion a reduced-motion visitor asked for
		// less of, and a mouse never overscrolls.
		if (reduce || !window.matchMedia(TOUCH_QUERY).matches) return;

		const root = document.documentElement;
		root.dataset.overscroll = "spring";

		let startY = 0;
		let edge: "top" | "bottom" | null = null;
		// Only ever stopped, so it needs no wider type than that.
		let settle: { stop: () => void } | null = null;

		const release = () => {
			settle?.stop();
			// `animate` seeds the spring from the value's own velocity, so a flick
			// throws and a slow drag eases out.
			settle = animate(y, 0, SETTLE);
		};

		const onTouchStart = (event: TouchEvent) => {
			// A new gesture always wins over a settle still in flight, so the
			// surface starts tracking the finger immediately.
			settle?.stop();
			settle = null;
			startY = event.touches[0].clientY;
			const atTop = window.scrollY <= 0;
			const atBottom =
				window.scrollY + window.innerHeight >= root.scrollHeight - 1;
			edge = atTop ? "top" : atBottom ? "bottom" : null;
		};

		const onTouchMove = (event: TouchEvent) => {
			if (!edge) return;
			const delta = event.touches[0].clientY - startY;
			// Only movement that leaves the page stays in play; turning back hands
			// the gesture straight back to the scroller.
			if (
				(edge === "top" && delta <= 0) ||
				(edge === "bottom" && delta >= 0)
			) {
				edge = null;
				release();
				return;
			}
			// Resistance that tracks the finger one to one at first and then
			// saturates: the surface can be pulled, never dragged away. Written
			// straight onto the motion value, with no spring in the way, so the
			// surface sits exactly where the finger is.
			const pulled =
				MAX_PULL * (1 - Math.exp(-Math.abs(delta) / MAX_PULL));
			y.set(edge === "top" ? pulled : -pulled);
		};

		const onTouchEnd = () => {
			if (!edge) return;
			edge = null;
			release();
		};

		window.addEventListener("touchstart", onTouchStart, { passive: true });
		window.addEventListener("touchmove", onTouchMove, { passive: true });
		window.addEventListener("touchend", onTouchEnd, { passive: true });
		window.addEventListener("touchcancel", onTouchEnd, { passive: true });

		return () => {
			settle?.stop();
			window.removeEventListener("touchstart", onTouchStart);
			window.removeEventListener("touchmove", onTouchMove);
			window.removeEventListener("touchend", onTouchEnd);
			window.removeEventListener("touchcancel", onTouchEnd);
			y.set(0);
			delete root.dataset.overscroll;
		};
	}, [reduce, y]);

	return (
		<motion.div style={{ y }} className="overscroll-surface">
			{children}
		</motion.div>
	);
}
