"use client";

import { ReactLenis } from "lenis/react";
import { type ReactNode, useEffect, useState } from "react";

/**
 * Smooth scrolling wrapper that disables itself when the user prefers
 * reduced motion.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
	const [reduceMotion, setReduceMotion] = useState(false);

	useEffect(() => {
		const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
		setReduceMotion(mql.matches);

		const onChange = (event: MediaQueryListEvent) =>
			setReduceMotion(event.matches);

		mql.addEventListener("change", onChange);
		return () => mql.removeEventListener("change", onChange);
	}, []);

	return (
		<ReactLenis
			root
			options={{ smoothWheel: !reduceMotion, syncTouch: false }}
		>
			{children}
		</ReactLenis>
	);
}
