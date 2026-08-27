import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { PageIntro } from "@/components/PageIntro";
import { Roster } from "@/components/Roster";
import { ABOUT, INTRO, SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Infinity Greens & Produce is a family-founded vertical farm in Surrey, BC. Meet the people growing the trays.",
};

/*
 * No portraits, on purpose.
 *
 * The live site's three headshots are the Webflow template's stock photography. A stock
 * face beside a named real person is a lie the design would be telling on the client's
 * behalf, so the page carries one real photograph of the farm instead and lets the names
 * work as type. Real portraits drop straight into the roster when they exist.
 *
 * Four layout families, none repeated: type against a rule, full-bleed media, the
 * indented roster, and a sticky-heading prose column.
 */
export default function TeamPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="The team"
        title="A family farm that happens to be stacked vertically."
        standfirst={ABOUT.body}
      />

      {/*
        Full-bleed media: square by shape rule 3, so no leaf cut here.
        The height is stepped by breakpoint because a fixed dvh band inverts its own
        aspect ratio between screens: at 52dvh on a phone this box is portrait (0.89)
        and threw away 41% of a landscape photograph. Shorter on mobile keeps the
        band close to the source's own 1.5.
      */}
      <section className="relative h-[32dvh] w-full overflow-hidden sm:h-[44dvh] md:h-[64dvh]">
        <Image
          src={INTRO.image}
          alt={INTRO.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-12 md:py-28">
        <h2 className="font-display max-w-2xl text-3xl leading-[1.05] tracking-[-0.02em] text-balance sm:text-4xl">
          Who is behind it
        </h2>

        <Roster />

        <p className="mt-14 max-w-[62ch] text-sm leading-relaxed text-muted">
          Photographs and full roles are on the way. If you have worked with us and want
          your title corrected, tell us at{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="text-accent underline underline-offset-4"
          >
            {SITE.email}
          </a>
          .
        </p>
      </section>

      <section className="border-t border-foreground/10 bg-surface">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-6 py-20 sm:px-12 md:grid-cols-12 md:gap-16 md:py-28">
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
            <Link
              href="/#contact"
              className="mt-4 inline-flex w-fit items-center gap-2 border-b border-accent pb-1 text-accent transition-all hover:gap-4"
            >
              Get in touch
              <ArrowRight weight="bold" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
