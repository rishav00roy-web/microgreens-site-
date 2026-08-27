"use client";

import { motion } from "motion/react";
import { TEAM } from "@/lib/content";
import { useReveal } from "@/lib/useReveal";

/*
 * Three people, set at display scale.
 *
 * The obvious builds are three equal cards or a divided list. Three cards give a
 * three-person farm the visual weight of a pricing comparison; a divided list makes
 * people look like specification rows. Neither is right for a roster this short.
 *
 * So the names are typography, at the scale the section headings use, with the monogram
 * carried in the margin as a mono glyph. Each row steps further right than the one above
 * it, which is what gives three items a shape instead of a stack. The indent is a
 * desktop device and collapses flat below md, where a horizontal offset would only eat
 * into the reading width.
 */
const INDENTS = ["md:ml-0", "md:ml-[10%]", "md:ml-[20%]"];

export function Roster() {
  const reveal = useReveal({ y: 20, amount: 0.5 });

  return (
    <ul className="mt-14 flex flex-col gap-4">
      {TEAM.map((member, i) => (
        <motion.li
          key={member.slug}
          data-reveal
          {...reveal}
          transition={
            reveal.transition ? { ...reveal.transition, delay: i * 0.08 } : undefined
          }
          className={`flex items-baseline gap-6 border-t border-foreground/10 pt-6 sm:gap-10 ${INDENTS[i % INDENTS.length]}`}
        >
          <span
            aria-hidden
            className="font-mono text-2xl leading-none text-accent sm:text-3xl"
          >
            {member.initials}
          </span>

          <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
            <h3 className="font-display text-3xl leading-[1.02] tracking-[-0.025em] text-balance sm:text-4xl lg:text-5xl">
              {member.name}
            </h3>
            {member.role && (
              <p className="font-mono text-sm whitespace-nowrap text-muted">
                {member.role}
              </p>
            )}
          </div>
        </motion.li>
      ))}
    </ul>
  );
}
