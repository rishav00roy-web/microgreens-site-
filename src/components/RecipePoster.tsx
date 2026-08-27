"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { countIngredients, countSteps, type Recipe } from "@/lib/content";
import { useReveal } from "@/lib/useReveal";

/*
 * A recipe as a poster, not as a card.
 *
 * Two recipes is too few for a grid: a 2-up of equal cards reads as a grid that lost
 * four more on the way in. It is also too few to justify the alternating image-left,
 * image-right rhythm, which needs at least four rows before it reads as a pattern
 * rather than as a repeat.
 *
 * So each recipe gets a poster instead, and the two posters use different compositions:
 * the first runs the photograph beside the type, the second stacks it above. Same
 * components, different shape, so the page does not simply mirror itself.
 *
 * The material inside the poster is the recipe's own structure. The group names
 * ("Pesto", "Toppings") and the two counts are read off the data, so the poster tells
 * you what kind of cook this is before you commit to opening it. That beats a second
 * paragraph of marketing copy in the same space.
 */
export function RecipePoster({
  recipe,
  index,
  layout,
}: {
  recipe: Recipe;
  index: number;
  layout: "beside" | "stacked";
}) {
  const reveal = useReveal({ y: 24, amount: 0.2 });
  const groups = recipe.ingredients
    .map((group) => group.lead?.replace(/:$/, ""))
    .filter((lead): lead is string => Boolean(lead));

  const figures = [
    { value: countIngredients(recipe), label: "ingredients" },
    { value: countSteps(recipe), label: "steps" },
  ];

  const media = (
    <Link
      href={`/blog/${recipe.slug}`}
      tabIndex={-1}
      aria-hidden
      // Contained media: shape rule 2, the leaf cut.
      className={`shape-leaf group relative block overflow-hidden ${
        layout === "beside" ? "aspect-3/4" : "aspect-16/9"
      }`}
    >
      <Image
        src={recipe.image}
        alt=""
        fill
        sizes={layout === "beside" ? "(min-width: 768px) 42vw, 100vw" : "(min-width: 768px) 62vw, 100vw"}
        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
    </Link>
  );

  const copy = (
    <div>
      <p className="font-mono text-sm text-muted">
        {String(index + 1).padStart(2, "0")}
      </p>

      <h2 className="font-display mt-4 text-3xl leading-[1.02] tracking-[-0.025em] text-balance sm:text-4xl lg:text-5xl">
        <Link href={`/blog/${recipe.slug}`} className="transition-colors hover:text-accent">
          {recipe.title}
        </Link>
      </h2>

      {/* Figures read off the recipe. Mono, because every number on this site is mono. */}
      <dl className="mt-8 flex gap-10">
        {figures.map((figure) => (
          <div key={figure.label}>
            <dd className="font-mono text-4xl leading-none tracking-tight">
              {figure.value}
            </dd>
            <dt className="mt-2 font-mono text-sm text-muted">{figure.label}</dt>
          </div>
        ))}
      </dl>

      {/* Information surfaces: shape rule 3, square with a hairline. */}
      <ul className="mt-8 flex flex-wrap gap-2">
        {groups.map((group) => (
          <li
            key={group}
            className="border border-foreground/15 px-3 py-1.5 font-mono text-xs text-muted"
          >
            {group}
          </li>
        ))}
      </ul>

      <p className="mt-8 max-w-[54ch] leading-relaxed text-muted">{recipe.excerpt}</p>

      <Link
        href={`/blog/${recipe.slug}`}
        className="mt-8 inline-flex items-center gap-2 border-b border-accent pb-1 text-accent transition-all hover:gap-4"
      >
        Read the recipe
        <ArrowRight weight="bold" />
      </Link>
    </div>
  );

  return (
    <motion.article
      data-reveal
      {...reveal}
      className={
        layout === "beside"
          ? "grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-14"
          : "md:ml-[8%] lg:ml-[16%]"
      }
    >
      {layout === "beside" ? (
        <>
          <div className="md:col-span-5">{media}</div>
          <div className="md:col-span-6 md:col-start-7">{copy}</div>
        </>
      ) : (
        <>
          {media}
          <div className="mt-10">{copy}</div>
        </>
      )}
    </motion.article>
  );
}
