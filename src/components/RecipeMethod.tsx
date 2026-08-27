"use client";

import { motion } from "motion/react";
import type { RecipeSection } from "@/lib/content";
import { useReveal } from "@/lib/useReveal";

/*
 * Steps arrive one after another as you scroll into them.
 *
 * The motion is here for one reason: a method is a sequence, and revealing it in
 * sequence matches what the content is. Everything else on these pages stays still.
 * Under prefers-reduced-motion the whole list renders in its final state immediately.
 */
export function RecipeMethod({ steps }: { steps: RecipeSection[] }) {
  const reveal = useReveal({ y: 18, amount: 0.4 });

  return (
    <ol className="mt-8 flex flex-col">
      {steps.map((step, i) => (
        <motion.li
          key={step.lead ?? step.items[0]}
          data-reveal
          {...reveal}
          className="grid grid-cols-[3rem_1fr] gap-4 border-t border-foreground/10 py-8 sm:grid-cols-[4.5rem_1fr] sm:gap-6"
        >
          <span
            aria-hidden
            className="font-mono text-2xl leading-none text-accent sm:text-3xl"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            {step.lead && (
              <h3 className="mb-3 text-xl font-medium tracking-tight">
                {step.lead.replace(/:$/, "")}
              </h3>
            )}
            <div className="flex max-w-[62ch] flex-col gap-3 leading-relaxed text-muted">
              {step.items.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
