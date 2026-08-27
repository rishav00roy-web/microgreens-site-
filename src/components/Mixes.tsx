"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { PRODUCTS, SITE } from "@/lib/content";

/*
 * The row list from the subscription section, refilled with the four blends.
 *
 * No row is given the accent treatment: on the live site none of the mixes is marked
 * as recommended, and colouring one row would invent a claim. The accent instead lands
 * on the closing row, which is a link to the shop rather than a product.
 */
export function Mixes() {
  const reduce = useReducedMotion();
  const mixes = PRODUCTS.filter((product) => product.category === "Mix");

  return (
    <section
      id="mixes"
      className="relative z-[2] mx-auto w-full max-w-7xl px-6 py-24 sm:px-12 md:py-32"
    >
      <div className="mb-14 max-w-2xl">
        <p className="mb-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
          <span className="h-px w-8 bg-accent" aria-hidden />
          The blends
        </p>
        <h2 className="font-display mb-5 text-4xl leading-[1.02] tracking-[-0.02em] text-balance sm:text-5xl md:text-6xl">
          Four blends, built for how you actually cook.
        </h2>
        <p className="text-lg leading-relaxed text-muted">
          Every mix is grown, cut and packed on the same farm. Order single packs or a
          standing weekly order through our shop.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {mixes.map((mix, i) => (
          <motion.div
            key={mix.slug}
            data-reveal
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            // Information surface: shape rule 3, square with a hairline.
            className="group grid grid-cols-1 items-center gap-6 border border-foreground/12 bg-surface p-6 transition-colors duration-300 hover:border-accent/40 sm:p-8 md:grid-cols-12"
          >
            {/* Contained media: shape rule 2, the leaf cut. */}
            <div className="shape-leaf relative aspect-square w-20 shrink-0 overflow-hidden ring-1 ring-foreground/10 sm:w-24 md:col-span-2 md:w-full">
              <Image
                src={mix.image}
                alt={`${mix.name} microgreens`}
                fill
                sizes="(min-width: 768px) 12vw, 96px"
                className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
              />
            </div>

            <div className="md:col-span-3">
              <h3 className="font-display text-2xl leading-tight tracking-[-0.01em]">
                {mix.name}
              </h3>
              <p className="mt-1.5 font-mono text-xs text-muted">{mix.blend}</p>
            </div>

            <p className="leading-relaxed text-muted md:col-span-4">{mix.description}</p>

            <div className="md:col-span-3 md:text-right">
              <a
                href={SITE.shopUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-foreground/25 px-6 text-sm font-medium whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-px hover:border-accent hover:text-accent active:scale-[0.98] md:w-auto"
              >
                Shop now
                <ArrowRight weight="bold" />
              </a>
            </div>
          </motion.div>
        ))}

        <motion.div
          data-reveal
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: 0.5,
            delay: mixes.length * 0.06,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-1 grid grid-cols-1 items-center gap-6 bg-accent p-8 text-on-accent sm:p-10 md:grid-cols-12"
        >
          <div className="md:col-span-9">
            <h3 className="font-display text-2xl leading-tight tracking-[-0.01em] sm:text-3xl">
              Single greens as well as blends
            </h3>
            <p className="mt-2 leading-relaxed text-on-accent/90">
              Broccoli and pea shoots are sold on their own. The full range, pack sizes
              and current prices all live on our online shop.
            </p>
          </div>
          <div className="md:col-span-3 md:text-right">
            <a
              href={SITE.shopUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-on-accent px-6 text-sm font-semibold whitespace-nowrap text-accent transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-px active:scale-[0.98] md:w-auto"
              aria-label="Shop single greens"
            >
              Shop now
              <ArrowRight weight="bold" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
