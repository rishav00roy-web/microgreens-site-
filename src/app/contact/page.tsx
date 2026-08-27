import { ContactForm } from "@/components/ContactForm";
import { CONTACT, SITE } from "@/lib/content";

export const metadata = {
  title: "Contact Us",
  description: CONTACT.heading,
};

const DETAILS = [
  { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { label: "Phone", value: SITE.phone, href: `tel:${SITE.phoneHref}` },
  { label: "Farm location", value: SITE.address },
];

export default function ContactPage() {
  return (
    <main id="main" className="min-h-screen pb-32 pt-32 sm:pt-40">
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 sm:px-12 lg:grid-cols-2 lg:gap-24">
        <div>
          <p className="mb-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            <span className="h-px w-8 bg-accent" aria-hidden />
            {CONTACT.eyebrow}
          </p>
          <h1 className="font-display mb-10 text-4xl leading-[1.02] tracking-[-0.025em] text-balance sm:text-5xl">
            Every conversation is a step toward a greener future.
          </h1>

          <p className="mb-12 max-w-[58ch] leading-relaxed text-muted">
            {CONTACT.heading}
          </p>

          <dl className="flex flex-col divide-y divide-foreground/12 border-t border-foreground/12">
            {DETAILS.map((detail) => (
              <div key={detail.label} className="py-5">
                <dt className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/65">
                  {detail.label}
                </dt>
                <dd className="text-lg">
                  {detail.href ? (
                    <a
                      href={detail.href}
                      className="transition-colors duration-300 hover:text-accent"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <span className="text-muted">{detail.value}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Information surface: shape rule 3, square with a hairline. */}
        <div className="border border-foreground/12 bg-surface p-8 sm:p-12">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
