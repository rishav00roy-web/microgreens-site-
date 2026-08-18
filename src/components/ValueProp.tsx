import Image from "next/image";
import { Leaf, Plant, Clock } from "@phosphor-icons/react/dist/ssr";

export function ValueProp() {
  return (
    <section
      id="farm"
      className="mx-auto w-full max-w-7xl px-6 py-24 sm:px-12 md:py-32"
    >
      <div className="mb-16 max-w-2xl">
        <h2 className="mb-4 text-3xl font-medium tracking-tight text-balance sm:text-4xl md:text-5xl">
          Grown in the city. Cut the morning it ships.
        </h2>
        <p className="text-lg text-muted">
          A climate-controlled room three kilometres from your kitchen. No pesticides,
          no cold storage, no distributor between the tray and your table.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:grid-rows-2">
        {/* Contained media: shape rule 2, the leaf cut. */}
        <div className="shape-leaf group relative overflow-hidden bg-surface md:col-span-2 md:row-span-2">
          {/* Stock stand-in. Replace with the client's own grow-room photography, 1200x800. */}
          <Image
            src="https://images.unsplash.com/photo-1640671510956-8c8e1deb0dd9?auto=format&fit=crop&q=80&w=1200&h=800"
            alt="Microgreens growing in a tray of soil"
            fill
            sizes="(min-width: 768px) 66vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/35 to-transparent" />
          <div className="relative flex h-full min-h-[400px] flex-col justify-end p-8 text-background sm:p-10">
            <Leaf weight="duotone" className="mb-6 h-8 w-8" />
            <h3 className="mb-3 text-2xl font-medium tracking-tight text-balance sm:text-3xl">
              Climate-controlled, pesticide-free
            </h3>
            <p className="max-w-md text-background/85">
              Filtered water, untreated seed, and a sealed room. When you control the
              whole environment, there is nothing to spray.
            </p>
          </div>
        </div>

        {/* Information surface: shape rule 3, square with a hairline. */}
        <div className="flex flex-col justify-between border border-foreground/10 bg-surface p-8 sm:p-10">
          <Plant weight="duotone" className="mb-16 h-8 w-8 text-accent" />
          <div>
            <h3 className="mb-2 font-mono text-4xl font-medium tracking-tight">
              6 to 14 days
            </h3>
            <p className="text-muted">
              Seed to cut, depending on the variety. Radish is quick. Amaranth makes
              you wait.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between bg-accent p-8 text-white sm:p-10">
          <Clock weight="duotone" className="mb-16 h-8 w-8" />
          <div>
            <h3 className="mb-2 text-xl font-medium tracking-tight">Hours, not days</h3>
            <p className="text-white/85">
              Cut at 5am, packed by 8, delivered by noon. Never sitting in a
              supermarket back room.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
