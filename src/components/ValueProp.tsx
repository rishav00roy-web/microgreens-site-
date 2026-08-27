import Image from "next/image";
import { Leaf, Plant, MapPin } from "@phosphor-icons/react/dist/ssr";
import { ABOUT, PRODUCTS, SITE } from "@/lib/content";

export function ValueProp() {
  return (
    <section
      id="farm"
      className="relative z-[2] mx-auto w-full max-w-7xl px-6 py-24 sm:px-12 md:py-32"
    >
      <div className="mb-16 max-w-2xl">
        <p className="mb-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
          <span className="h-px w-8 bg-accent" aria-hidden />
          How we grow
        </p>
        <h2 className="font-display mb-5 text-4xl leading-[1.02] tracking-[-0.02em] text-balance sm:text-5xl md:text-6xl">
          Not just embracing the future of farming. Defining it.
        </h2>
        <p className="text-lg leading-relaxed text-muted">
          A family-founded vertical farm growing organic microgreens with state-of-the-art
          technology, so every leaf reaches the table at its nutritional peak.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-2">
        {/* Contained media: shape rule 2, the leaf cut. */}
        {/* bg-deep, not bg-surface: the copy on this tile is cream and sits on the
            photograph, so the fallback behind a failed image has to stay dark. */}
        <div className="shape-leaf group relative overflow-hidden bg-deep md:col-span-2 md:row-span-2">
          {/*
            farm-brush.jpg is a tall portrait (964x1446) in a landscape cell, so ~43%
            of the frame is discarded whatever we do. Centred, the crop landed on the
            grower's apron and cut her head off. Biasing the crop upward keeps her
            face and hands -- the part that makes this a photograph of someone working
            rather than a photograph of a shirt -- inside the frame.
          */}
          <Image
            src="/images/farm-brush.jpg"
            alt="A grower tending a tray of microgreens"
            fill
            sizes="(min-width: 768px) 66vw, 100vw"
            className="object-cover object-[50%_18%] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
          />
          {/* Copy sits on the photograph, so the scrim is an explicit deep emerald. */}
          <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/65 to-transparent" />
          <div className="relative flex h-full min-h-[420px] flex-col justify-end p-8 text-on-deep sm:p-10">
            <Leaf weight="duotone" className="mb-6 h-8 w-8 text-sprout" />
            <h3 className="font-display mb-3 text-3xl leading-tight text-balance sm:text-4xl">
              Organic, and free of synthetic pesticides
            </h3>
            <p className="max-w-md leading-relaxed text-on-deep/80">
              Vertical farming lets us control the whole growing environment, so every
              tray is cultivated in optimal conditions with no synthetic pesticides or
              fertilizers, year-round.
            </p>
          </div>
        </div>

        {/* Information surface: shape rule 3, square with a hairline. */}
        <div className="flex flex-col justify-between border border-foreground/12 bg-surface p-8 transition-colors duration-300 hover:border-accent/50 sm:p-10">
          <Plant weight="duotone" className="mb-16 h-8 w-8 text-accent" />
          <div>
            <h3 className="tabular mb-2 font-mono text-4xl leading-none tracking-tight text-foreground">
              {PRODUCTS.length} varieties
            </h3>
            <p className="leading-relaxed text-muted">
              Two single greens and four blends. Broccoli and pea shoots on their own,
              then Garden, Mellow, Protein and Spicy.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between bg-accent p-8 text-on-accent sm:p-10">
          <MapPin weight="duotone" className="mb-16 h-8 w-8" />
          <div>
            <h3 className="font-display mb-2 text-3xl leading-tight">
              Grown in Surrey, BC
            </h3>
            <p className="leading-relaxed text-on-accent/85">
              {SITE.address}. Certified organic and Buy BC, supplying homes and kitchens
              across the Lower Mainland.
            </p>
          </div>
        </div>
      </div>

      {/* The founder's line from the About page, kept as a pull quote rather than a
          testimonial: it is the only quote on the live site that is attributable. */}
      <blockquote className="mt-20 max-w-3xl border-l-2 border-accent pl-6 sm:pl-8">
        <p className="font-display text-2xl leading-[1.3] tracking-[-0.01em] text-balance sm:text-3xl">
          &ldquo;{ABOUT.quote}&rdquo;
        </p>
        <footer className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          {ABOUT.quoteAttribution}
        </footer>
      </blockquote>
    </section>
  );
}
