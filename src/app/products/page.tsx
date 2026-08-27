import Image from "next/image";
import { PageIntro } from "@/components/PageIntro";
import { PRODUCTS, SITE } from "@/lib/content";

export const metadata = {
  title: "Products",
  description:
    "Two single microgreens and four blends, grown organically at our Surrey, BC vertical farm: Broccoli, Pea Shoots, Garden, Mellow, Protein and Spicy mixes.",
};

/*
 * Produce rides a lit tray, the same rule the home page uses. See .tray in
 * globals.css: the photographs are all shot on white, so the white is made
 * deliberate rather than fought.
 */
export default function ProductsPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="Our harvest"
        title="Fresh, organic, and grown with care."
        standfirst="Six varieties, cut and packed on the same farm they were grown on. Two single greens and four blends, all raised without synthetic pesticides."
      />

      <section className="mx-auto w-full max-w-7xl px-6 pb-32 sm:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product, i) => (
            <article
              key={product.slug}
              className="tray shape-leaf group flex flex-col overflow-hidden"
            >
              <div className="relative z-[2] aspect-square w-full overflow-hidden">
                <Image
                  src={product.image}
                  alt={`${product.name} microgreens`}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                />
              </div>

              <div className="relative z-[2] flex grow flex-col p-8">
                <div className="mb-4 flex items-center gap-3">
                  <span className="tabular font-mono text-xs text-on-tray/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="inline-flex w-fit items-center rounded-full border border-on-tray/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em]">
                    {product.category}
                  </span>
                </div>

                <h2 className="font-display mb-2 text-3xl leading-[1.05] tracking-[-0.02em]">
                  {product.name}
                </h2>

                {product.blend && (
                  <p className="mb-4 font-mono text-xs text-on-tray/75">{product.blend}</p>
                )}

                <p className="mb-6 grow text-sm leading-relaxed text-on-tray/75">
                  {product.description}
                </p>

                <dl className="mt-auto space-y-3 border-t border-on-tray/15 pt-5 text-xs leading-relaxed text-on-tray/70">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-on-tray">
                      Nutrition
                    </dt>
                    <dd className="mt-1">{product.nutrition}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-on-tray">
                      Culinary
                    </dt>
                    <dd className="mt-1">{product.culinary}</dd>
                  </div>
                </dl>

                <a
                  href={SITE.shopUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-on-tray px-6 text-sm font-semibold text-tray transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-px active:scale-[0.98]"
                >
                  Shop {product.name}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
