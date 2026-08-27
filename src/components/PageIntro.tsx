/*
 * The opening block for an inner page.
 *
 * No breadcrumb trail: the site is two levels deep with five nav links, so a crumb row
 * would restate the nav and add a row of chrome for nothing. Breadcrumbs earn their
 * place at three levels or more.
 *
 * The standfirst sits directly under the heading rather than floating off to one side,
 * and is capped near 65 characters a line so it stays comfortable to read.
 */
export function PageIntro({
  eyebrow,
  title,
  standfirst,
}: {
  eyebrow?: string;
  title: string;
  standfirst: string;
}) {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 pb-16 pt-32 sm:px-12 md:pb-20 md:pt-40">
      {eyebrow && (
        <p className="mb-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
          <span className="h-px w-8 bg-accent" aria-hidden />
          {eyebrow}
        </p>
      )}
      <h1 className="font-display max-w-4xl text-5xl leading-[0.98] tracking-[-0.025em] text-balance sm:text-6xl lg:text-7xl">
        {title}
      </h1>
      <p className="mt-10 max-w-[62ch] border-t border-foreground/12 pt-8 text-lg leading-relaxed text-muted">
        {standfirst}
      </p>
    </section>
  );
}
