"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

/*
 * Split hero, deliberately not an overlay.
 *
 * An earlier version put copy on top of the photograph behind a scrim, which forces a
 * choice between legible text and a visible photo and loses both. Splitting them means
 * copy sits on solid stone at full contrast and the photograph runs unobstructed.
 *
 * Parallax rules being followed here:
 *   - decorative layers only, never text or controls (moving body copy hurts reading
 *     comfort and is a motion-sickness trigger)
 *   - keep the translate delta small, 5-15%, so layers never visibly desync
 *   - vary speed per layer; background slowest, foreground fastest
 *   - clip with overflow hidden on the wrapper
 *   - will-change on the moving layer only, released once scroll settles
 */
export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [moving, setMoving] = useState(false);
  const idleTimer = useRef<number | undefined>(undefined);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Safari reports scroll in coarse steps, so raw progress stutters on a trackpad.
  // Springing it before the transforms is what makes the zoom continuous on macOS.
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  // Two layers at different rates. The photo is the fast foreground; the wash behind
  // it drifts at roughly a third of the speed, which is what sells the depth.
  const photoScale = useTransform(progress, [0, 1], [1.06, 1.2]);
  const photoY = useTransform(progress, [0, 1], ["0%", "12%"]);
  const washY = useTransform(progress, [0, 1], ["0%", "4%"]);
  const washOpacity = useTransform(progress, [0, 0.6], [0.55, 0.15]);

  // Hold will-change only while the layer is actually moving. Leaving it on parks a
  // compositor layer in GPU memory for the life of the page.
  useMotionValueEvent(progress, "change", () => {
    setMoving(true);
    window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(() => setMoving(false), 180);
  });

  useEffect(() => () => window.clearTimeout(idleTimer.current), []);

  return (
    <section
      id="top"
      ref={ref}
      className="relative grid min-h-[100dvh] w-full grid-cols-1 bg-background md:grid-cols-2"
    >
      {/* Full-bleed media: square by shape rule 3, so no leaf cut here. */}
      <div className="relative h-[42dvh] overflow-hidden md:order-2 md:h-auto">
        {/* Slow layer. Warm wash that keeps the panel from reading as a flat crop. */}
        <motion.div
          aria-hidden
          style={reduce ? undefined : { y: washY, opacity: washOpacity }}
          className="absolute inset-[-10%] z-10 bg-[radial-gradient(70%_55%_at_70%_20%,rgba(168,54,10,0.28),transparent_70%)]"
        />

        {/* Fast layer. */}
        <motion.div
          style={
            reduce
              ? undefined
              : {
                  scale: photoScale,
                  y: photoY,
                  willChange: moving ? "transform" : "auto",
                }
          }
          className="absolute inset-0 origin-center"
        >
          {/* Stock stand-in. Replace with the client's own harvest photography, 1920x1280. */}
          <Image
            src="https://images.unsplash.com/photo-1647613233075-e0d5546b0f22?auto=format&fit=crop&q=80&w=1920&h=1280"
            alt="Freshly cut microgreens piled on a table"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </motion.div>
      </div>

      {/* Copy panel on solid stone. No scrim, so contrast is fixed and measurable. */}
      <div className="flex flex-col justify-center px-6 py-16 sm:px-12 md:order-1 md:py-24 md:pl-12 md:pr-16 lg:pl-20 xl:pl-32">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 font-mono text-[11px] uppercase tracking-[0.18em] text-accent"
        >
          Zero-mile produce
        </motion.p>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 text-4xl font-medium tracking-tighter text-balance sm:text-5xl lg:text-6xl"
        >
          Living greens, delivered daily.
        </motion.h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 max-w-md text-lg text-balance text-muted"
        >
          Grown in Toronto, cut at 5am, and at your door before you start dinner.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4 sm:flex-row"
        >
          <a
            href="#harvest"
            className="flex h-14 w-full items-center justify-center gap-3 rounded-full bg-accent px-8 text-sm font-medium whitespace-nowrap text-white transition-transform hover:-translate-y-px active:scale-[0.98] sm:w-auto"
          >
            Shop the harvest
            <ArrowRight weight="bold" />
          </a>
          <a
            href="#farm"
            className="flex h-14 w-full items-center justify-center gap-3 rounded-full border border-foreground/20 px-8 text-sm font-medium whitespace-nowrap transition-colors hover:bg-foreground/5 active:scale-[0.98] sm:w-auto"
          >
            How we grow
          </a>
        </motion.div>
      </div>
    </section>
  );
}
