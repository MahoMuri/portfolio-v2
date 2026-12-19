import { MotionValue } from "framer-motion";

/**
 * How present the fixed navbar should be: 0 hidden, 1 shown.
 *
 * A motion value rather than React state because the two ends live in different
 * trees — the hero's IntersectionObserver writes it, the navbar in the root
 * layout reads it — and nothing in between needs to re-render when it moves.
 * That cross-tree trip is why this used to be a `classList` mutation looked up
 * by element id.
 *
 * Created at module scope, which is how Framer Motion documents sharing a value
 * outside a component tree, so there is exactly one per page.
 */
export const navbarReveal = new MotionValue(0);
