"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";

const subscribe = () => () => {};
const hasObserver = () => typeof IntersectionObserver !== "undefined";
// On the server, assume support: that renders the hidden initial state, which is what
// a browser with JS is about to animate away. The noscript rule in the root layout is
// what rescues the case where that animation never arrives.
const assumeSupported = () => true;

/*
 * Scroll reveal, shared by every animated block on the site.
 *
 * The reveal starts at opacity 0, which makes the animation load-bearing: if it never
 * plays, the content it wraps is invisible. On a recipe method or a team roster that is
 * not an acceptable failure, so this closes the two ways it can happen:
 *
 *   - JavaScript off. Motion inlines its initial styles during SSR, so the element
 *     ships hidden. A noscript rule in the root layout restores the resting state.
 *   - No IntersectionObserver. whileInView has nothing to observe with, so the element
 *     would sit at its initial state forever. Here it renders resting instead and
 *     simply skips the animation.
 *
 * Reduced motion returns no motion props at all, so the element renders as plain markup.
 */
export function useReveal({
  y = 20,
  delay = 0,
  amount = 0.3,
}: { y?: number; delay?: number; amount?: number } = {}) {
  const reduce = useReducedMotion();
  const canObserve = useSyncExternalStore(subscribe, hasObserver, assumeSupported);

  if (reduce || !canObserve) return {};

  return {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount },
    transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] },
  } as const;
}
