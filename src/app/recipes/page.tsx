import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { RecipePoster } from "@/components/RecipePoster";
import { RECIPES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Recipes",
  description:
    "Two recipes built around Infinity Greens microgreens: pizza with pesto, mozzarella and arugula microgreens, and a beef burger with microgreens, mint aioli and feta.",
};

/*
 * Three layout families on one page, none of them repeated: the intro sets type against
 * a rule, the first poster runs photograph beside type, the second stacks and indents.
 * The indent is what stops the two posters reading as one pattern applied twice.
 */
export default function RecipesPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="Recipes"
        title="Cook with them, not just on top of them."
        standfirst="Microgreens usually arrive as a garnish and leave as one. These two recipes treat them as an ingredient, added late enough to keep the bite they were grown for."
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-24 px-6 pb-24 sm:px-12 md:gap-32 md:pb-32">
        {RECIPES.map((recipe, i) => (
          <RecipePoster
            key={recipe.slug}
            recipe={recipe}
            index={i}
            layout={i === 0 ? "beside" : "stacked"}
          />
        ))}
      </div>
    </main>
  );
}
