"use client";

import { ReactLenis } from "lenis/react";
import { ReactNode } from "react";

/*
 * `autoRaf` used to be driven manually through a GSAP ticker (a leftover from
 * a version of this component that also ran GSAP ScrollTrigger animations).
 * Nothing in this codebase uses GSAP for animation anymore, so that wiring
 * was one avoidable point of failure standing between Lenis and a working
 * scroll: `autoRaf` as a top-level prop is deprecated and options.autoRaf
 * defaults to false, so if the manual raf callback ever missed a beat (a
 * ref not yet attached, a double-invoked effect), Lenis kept intercepting
 * scroll input while never applying it -- scroll would look completely
 * stuck. Letting Lenis run its own rAF loop removes that failure mode.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true, autoRaf: true }}>
      {children}
    </ReactLenis>
  );
}
