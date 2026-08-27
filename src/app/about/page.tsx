import Image from "next/image";
import { PageIntro } from "@/components/PageIntro";
import { ABOUT } from "@/lib/content";

export const metadata = {
  title: "About Us",
  description: ABOUT.body,
};

export default function AboutPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow={ABOUT.eyebrow}
        title={ABOUT.heading}
        standfirst={ABOUT.body}
      />

      {/* Full-bleed media: square by shape rule 3, so no leaf cut here.
          A landscape source, because this band is very wide and very short --
          farm-brush.jpg is a tall portrait and cropped to an unreadable strip here. */}
      <section className="relative h-[32dvh] w-full overflow-hidden sm:h-[44dvh] md:h-[62dvh]">
        <Image
          src="/images/microgreens.jpg"
          alt="Trays of freshly grown microgreens under vertical farm lighting"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"
        />
      </section>

      {/* Mission: sticky heading against a prose column. */}
      <section className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-12 md:py-28">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <h2 className="font-display text-3xl leading-[1.05] tracking-[-0.02em] text-balance sm:text-4xl md:sticky md:top-28 md:col-span-4 md:self-start">
            {ABOUT.missionHeading}
          </h2>
          <div className="flex flex-col gap-6 md:col-span-7 md:col-start-6">
            {ABOUT.mission.map((paragraph) => (
              <p
                key={paragraph.slice(0, 32)}
                className="max-w-[62ch] leading-relaxed text-muted"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* The founder's quote, the one attributable line on the site. */}
      <section className="mx-auto w-full max-w-7xl px-6 pb-32 sm:px-12">
        <blockquote className="shape-leaf relative overflow-hidden border border-foreground/12 bg-surface p-12 text-center sm:p-20 lg:p-24">
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(195,240,74,0.12),transparent_60%)]"
          />
          <p className="font-display relative mx-auto mb-8 max-w-3xl text-2xl leading-[1.25] tracking-[-0.01em] text-balance sm:text-3xl md:text-4xl">
            &ldquo;{ABOUT.quote}&rdquo;
          </p>
          <footer className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            {ABOUT.quoteAttribution}
          </footer>
        </blockquote>
      </section>
    </main>
  );
}
