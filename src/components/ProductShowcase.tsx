import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { PRODUCTS, SITE } from "@/lib/content";
import { HorizontalPan } from "./HorizontalPan";

/*
 * Each product rides a lit tray.
 *
 * Every product photograph is shot on white. Dropped straight onto the dark ground
 * each one would read as a white stamp, so the white is made deliberate: the card
 * is a pale seeding tray with a grow-light bar bleeding off its top edge. The
 * constraint becomes the concept.
 *
 * The trays are all the same cream on purpose. The produce is the only thing that
 * changes colour from card to card, which is the point of the section.
 */
export function ProductShowcase() {
  return (
    <HorizontalPan>
      {PRODUCTS.map((product, i) => (
        <div
          key={product.slug}
          className="flex h-full w-[100vw] flex-shrink-0 items-center justify-center p-6 sm:p-12"
        >
          <div className="tray shape-leaf relative flex h-[78vh] w-full max-w-[1200px] flex-col overflow-hidden md:flex-row">
            <div className="relative z-[2] flex h-full flex-col justify-center p-8 md:w-1/2 lg:p-16">
              <div className="mb-6 flex items-center gap-4">
                <span className="tabular font-mono text-xs text-on-tray/70">
                  {String(i + 1).padStart(2, "0")} / {String(PRODUCTS.length).padStart(2, "0")}
                </span>
                <span className="inline-flex w-fit items-center rounded-full border border-on-tray/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em]">
                  {product.category}
                </span>
              </div>

              <h3 className="font-display mb-4 text-4xl leading-[1.02] tracking-[-0.02em] text-balance sm:text-5xl">
                {product.name}
              </h3>

              {product.blend && (
                <p className="mb-6 font-mono text-sm text-on-tray/75">{product.blend}</p>
              )}

              <p className="mb-8 max-w-[46ch] leading-relaxed text-on-tray/75 line-clamp-4">
                {product.description}
              </p>

              <a
                href={SITE.shopUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex w-fit items-center gap-2 border-b border-on-tray/40 pb-1 text-sm font-medium text-on-tray transition-all duration-300 hover:gap-4 hover:border-on-tray"
              >
                Shop now
                <ArrowRight
                  weight="bold"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>

            <div className="relative h-full min-h-[240px] md:w-1/2">
              <Image
                src={product.image}
                alt={`${product.name} microgreens`}
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      ))}
    </HorizontalPan>
  );
}
