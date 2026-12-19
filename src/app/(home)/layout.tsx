import { OverscrollSpring } from "@/components/overscroll-spring";
import { ParticlesBackdrop } from "@/components/particles-backdrop";

export default function HomeLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		// `overflow-x-clip` rather than `overflow-x-hidden`: it stops any
		// horizontal scroll without creating a scroll container, which is what
		// lets a full-bleed layer reach the viewport edges and still be clipped
		// exactly there. `isolate` keeps the backdrop's negative layer inside this
		// subtree, so it paints above the page background and under the content.
		<div className="isolate overflow-x-clip">
			<ParticlesBackdrop />
			<OverscrollSpring>
				<div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-12">
					{children}
				</div>
			</OverscrollSpring>
		</div>
	);
}
