"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { CERTIFICATIONS, SITE } from "@/lib/content";

/*
 * The promise band.
 *
 * On the old light page this was the one dark section, which read as a copy-paste
 * accident. Now the whole site is dark it steps up rather than out: a raised surface
 * with the grow-light bloom behind it, so it reads as the lit end of the room.
 */
export function Quotes() {
  const reduce = useReducedMotion();

  return (
    <section className="relative z-[2] w-full overflow-hidden bg-deep py-24 text-on-deep md:py-32">
      {/* Grow-light bloom. Two soft pools, no hard edges. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_15%,rgba(128,192,64,0.18),transparent_55%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_72%_85%,rgba(0,112,64,0.35),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <motion.p
            data-reveal
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 font-mono text-[10px] uppercase tracking-[0.2em] text-sprout"
          >
            Our promise
          </motion.p>

          <motion.p
            data-reveal
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display mb-16 text-4xl leading-[1.06] text-balance sm:text-5xl md:text-6xl"
          >
            {SITE.tagline}
          </motion.p>

          <motion.div
            data-reveal
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mx-auto mb-10 h-px w-16 bg-sprout" />
            <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.src}>
                  {/* The marks are dark artwork, so they are knocked out to the
                      cream foreground to sit on the dark ground. */}
                  <Image
                    src={cert.src}
                    alt={cert.alt}
                    width={220}
                    height={90}
                    className="h-10 w-auto object-contain opacity-45 brightness-0 invert transition-opacity duration-300 hover:opacity-85 md:h-12"
                  />
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
