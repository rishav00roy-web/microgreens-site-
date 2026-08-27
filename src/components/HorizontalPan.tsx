"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

export function HorizontalPan({ children }: { children: React.ReactNode }) {
  const targetRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  
  // The height dictates how long the user scrolls vertically to finish the horizontal pan.
  // 600vh is a good amount for 6 items.
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // We translate the inner track from 0 to negative (total width - viewport width).
  // Because CSS calc is not directly animatable in framer-motion like this, we map progress to a percentage.
  // We have 6 items, each 100vw. Total width = 600vw.
  // We need to move it left by 500vw so the last item is visible.
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-83.333333%"]); 

  if (reduce) {
    return (
      <section className="relative overflow-hidden bg-background py-24" id="harvest">
        <div className="pointer-events-none absolute left-0 top-0 z-10 w-full px-6 pt-12 sm:px-12">
          <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            <span className="h-px w-8 bg-accent" aria-hidden />
            The harvest
          </p>
        </div>
        <div className="flex w-max items-center overflow-x-auto snap-x snap-mandatory">
          {children}
        </div>
      </section>
    );
  }

  return (
    <section ref={targetRef} className="relative h-[600vh] bg-background" id="harvest">
      <div className="pointer-events-none absolute left-0 top-0 z-10 w-full px-6 pt-12 sm:px-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
          The harvest
        </p>
      </div>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex h-full w-[600vw] items-center">
          {children}
        </motion.div>
      </div>
    </section>
  );
}
