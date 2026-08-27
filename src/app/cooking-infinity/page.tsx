import { CookingApplicationForm } from "@/components/CookingApplicationForm";
import { PageIntro } from "@/components/PageIntro";
import { COOKING } from "@/lib/content";

export const metadata = {
  title: "Cooking With Infinity",
  description: COOKING.heading,
};

export default function CookingPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow={COOKING.eyebrow}
        title={COOKING.heading}
        standfirst="We film on site, you cook the dish. The episode goes out on our channels, you keep the footage, and your diners get a reason to come in that week."
      />

      <section className="mx-auto mb-24 grid max-w-7xl grid-cols-1 gap-16 px-6 sm:px-12 lg:grid-cols-2 lg:gap-24">
        <div>
          <h2 className="font-display mb-10 border-b border-foreground/12 pb-5 text-3xl leading-tight tracking-[-0.02em]">
            {COOKING.why.heading}
          </h2>
          <div className="space-y-10">
            {COOKING.why.blocks.map((block) => (
              <div key={block.title}>
                <h3 className="mb-3 text-lg font-semibold">{block.title}</h3>
                <ul className="space-y-2.5">
                  {block.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display mb-10 border-b border-foreground/12 pb-5 text-3xl leading-tight tracking-[-0.02em]">
            {COOKING.how.heading}
          </h2>
          {/* Numbered because this genuinely is a sequence: you sign up, then we film,
              then it goes out. The order carries information the reader needs. */}
          <ol className="space-y-10">
            {COOKING.how.blocks.map((block, i) => (
              <li key={block.title} className="grid grid-cols-[2.5rem_1fr] gap-4">
                <span
                  aria-hidden
                  className="tabular font-mono text-2xl leading-none text-accent"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="mb-3 text-lg font-semibold">{block.title}</h3>
                  <ul className="space-y-2.5">
                    {block.items.map((item) => (
                      <li key={item} className="text-sm leading-relaxed text-muted">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-32 sm:px-12">
        <div className="relative overflow-hidden border border-foreground/12 bg-surface p-8 text-center sm:p-12">
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(195,240,74,0.12),transparent_60%)]"
          />
          <div className="relative">
            <h2 className="font-display mb-4 text-3xl leading-tight tracking-[-0.02em]">
              {COOKING.formHeading}
            </h2>
            <p className="mx-auto mb-10 max-w-[46ch] text-sm leading-relaxed text-muted">
              Fill out the form below and our team will get in touch to schedule your
              feature.
            </p>
            <CookingApplicationForm />
          </div>
        </div>
      </section>
    </main>
  );
}
