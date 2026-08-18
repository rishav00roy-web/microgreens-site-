"use client";

import { motion, useReducedMotion } from "motion/react";

const PLANS = [
  {
    name: "Taster",
    packs: "2 packs a week",
    detail: "One green and one mix. Enough to stop buying supermarket salad.",
    price: "$14",
    featured: false,
  },
  {
    name: "Kitchen",
    packs: "4 packs a week",
    detail: "The standing order most households land on after a month.",
    price: "$26",
    featured: true,
  },
  {
    name: "Chef",
    packs: "8 packs a week",
    detail: "Restaurant volume, invoiced monthly. Delivered before service.",
    price: "$48",
    featured: false,
  },
];

export function Plans() {
  const reduce = useReducedMotion();

  return (
    <section id="plans" className="mx-auto w-full max-w-7xl px-6 py-24 sm:px-12 md:py-32">
      <div className="mb-14 max-w-2xl">
        <h2 className="mb-4 text-3xl font-medium tracking-tight text-balance sm:text-4xl md:text-5xl">
          Greens every week, without thinking about it.
        </h2>
        <p className="text-lg text-muted">
          Skip, swap or cancel any week. Prices in CAD, delivery included inside the zone.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {PLANS.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            // Information surface: shape rule 3, square with a hairline.
            className={`grid grid-cols-1 items-center gap-6 p-8 sm:p-10 md:grid-cols-12 ${
              plan.featured
                ? "bg-accent text-white"
                : "border border-foreground/10 bg-surface"
            }`}
          >
            <div className="md:col-span-5">
              <h3 className="text-2xl font-medium tracking-tight">{plan.name}</h3>
              <p className={plan.featured ? "mt-1 text-white/75" : "mt-1 text-muted"}>
                {plan.packs}
              </p>
            </div>

            <p
              className={`md:col-span-4 ${
                plan.featured ? "text-white/85" : "text-muted"
              }`}
            >
              {plan.detail}
            </p>

            <div className="md:col-span-3 md:text-right">
              <p className="mb-4 font-mono text-3xl font-medium tracking-tight">
                {plan.price}
                <span
                  className={`ml-1 text-sm ${
                    plan.featured ? "text-white/70" : "text-muted"
                  }`}
                >
                  /week
                </span>
              </p>
              <button
                type="button"
                className={`h-12 w-full rounded-full px-6 text-sm font-medium whitespace-nowrap transition-transform hover:-translate-y-px active:scale-[0.98] md:w-auto ${
                  plan.featured
                    ? "bg-white text-accent"
                    : "border border-foreground/25 hover:bg-foreground/5"
                }`}
              >
                Subscribe
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
