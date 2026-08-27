import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

export const metadata = {
  title: "Page not found",
};

const ELSEWHERE = [
  { label: "Our harvest", href: "/products" },
  { label: "Recipes", href: "/recipes" },
  { label: "The farm", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <main
      id="main"
      className="mx-auto flex min-h-[100dvh] w-full max-w-7xl flex-col justify-center px-6 py-32 sm:px-12"
    >
      <p className="mb-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
        <span className="h-px w-8 bg-accent" aria-hidden />
        Error 404
      </p>

      <h1 className="font-display max-w-3xl text-5xl leading-[0.98] tracking-[-0.025em] text-balance sm:text-6xl lg:text-7xl">
        This one never sprouted.
      </h1>

      <p className="mt-10 max-w-[52ch] border-t border-foreground/12 pt-8 text-lg leading-relaxed text-muted">
        The page you asked for is not here. It may have been moved, or the link that
        brought you may have been mistyped.
      </p>

      <div className="mt-12 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="group flex h-14 w-full items-center justify-between gap-3 rounded-full bg-accent pl-8 pr-2 text-sm font-semibold whitespace-nowrap text-on-accent transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 active:scale-[0.98] sm:w-auto"
        >
          Back to the farm
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-on-accent/10 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowRight weight="bold" className="h-4 w-4" />
          </span>
        </Link>
      </div>

      <nav aria-label="Elsewhere on this site" className="mt-16">
        <h2 className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/45">
          Or try
        </h2>
        <ul className="flex flex-wrap gap-3">
          {ELSEWHERE.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-flex h-11 items-center rounded-full border border-foreground/20 px-5 text-sm transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
