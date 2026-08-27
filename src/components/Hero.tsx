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
import { ArrowRight, CaretDown } from "@phosphor-icons/react/dist/ssr";
import { SITE, PRODUCTS, HERO_SLIDES } from "@/lib/content";

/*
 * The hero opens with the rack, not with a paragraph.
 *
 * The single most characteristic thing in this business's world is the wall of
 * stacked trays under grow light -- it is what a vertical farm actually looks like,
 * and it is the one photograph on this site that no other farm could have taken.
 * The previous hero shrank it to a card beside a column of type, which is the
 * arrangement every template ships with. Here it runs full bleed and the type sits
 * in it.
 *
 * The headline is the company's own tagline rather than the long sentence the old
 * hero carried: a display face this size needs a line you can read in one breath.
 * The long line moves down to the standfirst where it reads perfectly well.
 *
 * The facts strip is read off real content -- the variety count comes from PRODUCTS
 * and the rest is stated on the live site. No invented figures.
 */
/*
 * Two figures, not three. The third slot held "Year-round / Surrey, BC", which broke
 * the rhythm twice over: it set a phrase in a row of numerals, and it repeated the
 * location the eyebrow states directly above it.
 */
const FACTS = [
  { value: `${PRODUCTS.length}`, label: "varieties" },
  { value: "0", label: "synthetic pesticides" },
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [moving, setMoving] = useState(false);
  const idleTimer = useRef<number | undefined>(undefined);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const photoY = useTransform(progress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(progress, [0, 1], ["0%", "28%"]);
  const scrimOpacity = useTransform(progress, [0, 0.6], [1, 0.4]);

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
      className="relative flex min-h-[100dvh] w-full flex-col justify-end overflow-hidden bg-deep"
    >
      {/* The rack, full bleed. */}
      <motion.div
        style={
          reduce
            ? undefined
            : { y: photoY, scale: 1.12, willChange: moving ? "transform" : "auto" }
        }
        className="absolute inset-0 origin-center"
      >
        <Image
          src={HERO_SLIDES[0].image}
          alt={HERO_SLIDES[0].alt}
          fill
          priority
          // The parallax wrapper scales this to 1.12, so ask for a source wide enough
          // to cover that rather than letting the browser upscale a 100vw candidate.
          sizes="115vw"
          className="object-cover"
        />
      </motion.div>

      {/*
        Scrim. Neutral black, NOT the emerald token.
        The photograph is already a wall of green; tinting the scrim green on top of it
        doubled the hue and the whole hero read as one flat green wash. A neutral
        darkening drops the luminance for the type while letting the real greens in the
        trays -- including the purple radish -- stay their own colour.
      */}
      <motion.div
        style={{
          // Written inline, not as an arbitrary Tailwind value: the commas inside
          // rgba() stop Tailwind generating the class, and the scrim silently
          // disappeared entirely (computed background-image: none).
          // The ramp has to hold its density well past halfway. The headline sits high
          // in the frame, and an earlier version that faded out by ~62% left it at
          // 1.6:1 over the brightest tray. Only the top eighth clears completely, so
          // the rack still reads at full strength above the type.
          backgroundImage:
            "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.78) 40%, rgba(0,0,0,0.62) 70%, rgba(0,0,0,0.34) 88%, rgba(0,0,0,0) 100%)",
          ...(reduce ? {} : { opacity: scrimOpacity }),
        }}
        aria-hidden
        className="absolute inset-0"
      />
      {/*
        A second, horizontal ramp over the copy column only.
        Measured against the real photo, the headline was sitting at 1.61:1 over the
        brightest tray -- well under the 3:1 large-text minimum. Darkening the whole
        frame enough to fix that is what made the hero read as a flat wash in the
        first place, so the extra density is applied only where the type actually is
        and clears to nothing on the right, where the rack stays bright.
      */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.30) 45%, rgba(0,0,0,0) 82%)",
        }}
      />
      {/* One scrim, not two. Stacking a second horizontal gradient multiplied with
          this one and drove the corner where the type sits to ~95% black, which
          killed the photograph entirely. The copy is bottom-anchored, so the
          vertical ramp alone does the work. */}

      <motion.div
        style={
          reduce
            ? undefined
            : { y: textY, willChange: moving ? "transform" : "auto" }
        }
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-28 sm:px-12 sm:pb-32 sm:pt-32"
      >
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-sprout"
        >
          <span className="h-px w-8 bg-sprout" aria-hidden />
          Vertical farm &middot; Surrey, BC
        </motion.p>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="font-display max-w-[15ch] text-balance text-5xl leading-[0.98] text-on-deep sm:text-7xl lg:text-8xl"
        >
          {SITE.tagline}
        </motion.h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-[42ch] text-lg leading-relaxed text-on-deep/80"
        >
          Organic microgreens grown without synthetic pesticides in our
          family-founded vertical farm, and cut the day they ship.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <a
            href={SITE.shopUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex h-14 w-full items-center justify-between gap-3 rounded-full bg-accent pl-8 pr-2 text-sm font-semibold whitespace-nowrap text-on-accent transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 active:scale-[0.98] sm:w-auto"
          >
            Shop the harvest
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-on-accent/10 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowRight weight="bold" className="h-4 w-4" />
            </span>
          </a>
          <a
            href="#farm"
            className="flex h-14 w-full items-center justify-center gap-3 rounded-full border border-on-deep/30 px-8 text-sm font-medium whitespace-nowrap text-on-deep transition-colors duration-300 hover:bg-on-deep/10 active:scale-[0.98] sm:w-auto"
          >
            How we grow
          </a>
        </motion.div>

        {/* Facts, set in mono because every figure on this site is mono. */}
        <motion.dl
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap gap-x-10 gap-y-5 border-t border-on-deep/20 pt-6 sm:mt-14 sm:gap-x-12 sm:pt-8"
        >
          {FACTS.map((fact) => (
            <div key={fact.label}>
              <dd className="tabular font-mono text-2xl leading-none text-on-deep sm:text-3xl">
                {fact.value}
              </dd>
              <dt className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-on-deep/60">
                {fact.label}
              </dt>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <motion.a
        href="#farm"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        aria-label="Scroll to how we grow"
        className="absolute bottom-6 right-6 z-10 hidden flex-col items-center gap-2 text-on-deep/70 transition-colors hover:text-sprout sm:right-12 sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] [writing-mode:vertical-rl]">
          Scroll
        </span>
        <motion.span
          animate={reduce ? undefined : { y: [0, 6, 0] }}
          transition={
            reduce ? undefined : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <CaretDown weight="bold" className="h-3.5 w-3.5" aria-hidden />
        </motion.span>
      </motion.a>
    </section>
  );
}
