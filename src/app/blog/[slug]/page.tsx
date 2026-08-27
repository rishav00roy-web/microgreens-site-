import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarBlank, User } from "@phosphor-icons/react/dist/ssr";
import { RecipeMethod } from "@/components/RecipeMethod";
import { RECIPES, countIngredients, countSteps } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return RECIPES.map((recipe) => ({ slug: recipe.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const recipe = RECIPES.find((r) => r.slug === slug);
  if (!recipe) return {};
  return {
    title: recipe.title,
    description: recipe.excerpt,
    openGraph: {
      title: recipe.title,
      description: recipe.excerpt,
      images: [recipe.image],
    },
  };
}

/*
 * Recipe layout, built around how a recipe is actually used.
 *
 * Ingredients are a reference you glance back at while cooking, so they sit in a sticky
 * panel that stays put through the method. The method is a sequence you read forward,
 * so it runs down the wide column with its step number set large in mono, matching the
 * way the rest of the site sets figures.
 *
 * Ingredient groups get one hairline above each group heading, not a rule under every
 * single line: a fourteen-row list with fourteen dividers is a spreadsheet, not a card.
 */
export default async function RecipePage({ params }: Params) {
  const { slug } = await params;
  const recipe = RECIPES.find((r) => r.slug === slug);
  if (!recipe) notFound();

  const other = RECIPES.find((r) => r.slug !== recipe.slug);

  return (
    <main id="main">
      <article>
        <header className="mx-auto w-full max-w-7xl px-6 pb-12 pt-32 sm:px-12 md:pt-40">
          <p className="mb-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            <span className="h-px w-8 bg-accent" aria-hidden />
            Recipe
          </p>
          <h1 className="font-display max-w-4xl text-4xl leading-[1.0] tracking-[-0.025em] text-balance sm:text-5xl lg:text-6xl">
            {recipe.title}
          </h1>

          <dl className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-foreground/10 pt-8 font-mono text-sm text-muted">
            <div className="flex items-center gap-2">
              <User size={15} weight="fill" className="text-accent" aria-hidden />
              <dt className="sr-only">Author</dt>
              <dd>{recipe.author}</dd>
            </div>
            <div className="flex items-center gap-2">
              <CalendarBlank
                size={15}
                weight="fill"
                className="text-accent"
                aria-hidden
              />
              <dt className="sr-only">Published</dt>
              <dd>{recipe.date}</dd>
            </div>
            <div>
              <dt className="sr-only">Ingredients</dt>
              <dd>{countIngredients(recipe)} ingredients</dd>
            </div>
            <div>
              <dt className="sr-only">Steps</dt>
              <dd>{countSteps(recipe)} steps</dd>
            </div>
          </dl>
        </header>

        {/* Contained media: shape rule 2, the leaf cut. */}
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-12">
          <div className="shape-leaf relative aspect-16/9 w-full overflow-hidden">
            <Image
              src={recipe.image}
              alt={recipe.title}
              fill
              priority
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-12 md:py-28">
          <p className="max-w-[62ch] text-xl leading-relaxed text-balance">
            {recipe.excerpt}
          </p>

          <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
            {/* Information surface: shape rule 3, square with a hairline. */}
            <aside className="md:col-span-4 md:sticky md:top-28 md:self-start">
              <div className="border border-foreground/10 bg-surface p-8">
                <h2 className="font-display text-2xl leading-tight tracking-[-0.01em]">
                Ingredients
              </h2>
                {recipe.ingredients.map((group) => (
                  <div
                    key={group.lead ?? group.items[0]}
                    className="mt-8 border-t border-foreground/10 pt-5 first-of-type:mt-6"
                  >
                    {group.lead && (
                      <h3 className="mb-3 font-mono text-sm text-foreground">
                        {group.lead.replace(/:$/, "")}
                      </h3>
                    )}
                    <ul className="flex flex-col gap-2 text-muted">
                      {group.items.map((item) => (
                        <li key={item} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </aside>

            <div className="md:col-span-8">
              <h2 className="font-display text-2xl leading-tight tracking-[-0.01em]">
                Method
              </h2>
              <RecipeMethod steps={recipe.instructions} />

              <div className="mt-12 border-l-2 border-accent pl-6 sm:pl-8">
                <h2 className="text-xl font-medium tracking-tight">To serve</h2>
                {recipe.serving.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 32)}
                    className="mt-4 max-w-[62ch] leading-relaxed text-muted"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>

      {other && (
        <section className="border-t border-foreground/10 bg-surface">
          <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-12">
            <p className="font-mono text-sm text-muted">Next recipe</p>
            <div className="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <h2 className="max-w-2xl text-2xl font-medium tracking-tight text-balance sm:text-3xl">
                <Link
                  href={`/blog/${other.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  {other.title}
                </Link>
              </h2>
              <Link
                href="/recipes"
                className="inline-flex items-center gap-2 whitespace-nowrap border-b border-accent pb-1 text-accent transition-all hover:gap-4"
              >
                All recipes
                <ArrowRight weight="bold" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
