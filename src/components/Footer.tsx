import Image from "next/image";
import {
  FacebookLogo,
  LinkedinLogo,
  TwitterLogo,
  ArrowRight,
} from "@phosphor-icons/react/dist/ssr";
import { PRODUCTS, SITE } from "@/lib/content";

const SOCIAL_ICONS = {
  Facebook: FacebookLogo,
  Twitter: TwitterLogo,
  LinkedIn: LinkedinLogo,
} as const;

const COLUMNS = [
  {
    heading: "Microgreens",
    links: PRODUCTS.filter((p) => p.category === "Microgreens").map((p) => ({
      label: p.name,
      href: "/#harvest",
    })),
  },
  {
    heading: "Mixes",
    links: PRODUCTS.filter((p) => p.category === "Mix").map((p) => ({
      label: p.name,
      href: "/#mixes",
    })),
  },
  {
    heading: "Explore",
    links: [
      { label: "Our farm", href: "/#farm" },
      { label: "Recipes", href: "/recipes" },
      { label: "Team", href: "/team" },
      { label: "Contact", href: "/#contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative z-[2] w-full bg-deep text-on-deep">
      {/* Top CTA band */}
      <div className="mx-auto max-w-7xl px-6 sm:px-12">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-on-deep/15 py-16 sm:flex-row sm:items-center md:py-20">
          <div>
            <h3 className="font-display text-3xl leading-[1.05] tracking-[-0.02em] text-balance sm:text-4xl">
              Ready to taste the difference?
            </h3>
            <p className="mt-3 leading-relaxed text-on-deep/70">
              Order online for pickup or delivery across the Lower Mainland.
            </p>
          </div>
          <a
            href={SITE.shopUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex h-14 shrink-0 items-center justify-between gap-3 rounded-full bg-sprout pl-8 pr-2 text-sm font-semibold text-deep transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:shadow-[0_8px_28px_-6px_rgba(128,192,64,0.45)] active:scale-[0.98]"
          >
            Shop now
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-deep/10 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowRight weight="bold" className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>

      {/* Footer columns */}
      <div className="mx-auto max-w-7xl px-6 sm:px-12">
        <div className="grid grid-cols-2 gap-12 py-16 md:grid-cols-5">
          <div className="col-span-2">
            <Image
              src="/images/logo-white.png"
              alt={SITE.name}
              width={200}
              height={64}
              className="mb-6 h-11 w-auto"
            />
            <p className="max-w-sm text-sm leading-relaxed text-on-deep/70">
              Organic microgreens grown by vertical farming at {SITE.address}. Order
              online for pickup and delivery across the Lower Mainland.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SITE.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.label as keyof typeof SOCIAL_ICONS];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-on-deep/20 text-on-deep/70 transition-colors duration-300 hover:border-sprout hover:text-sprout"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {COLUMNS.map((column) => (
            <div key={column.heading}>
              <h3 className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-on-deep/65">
                {column.heading}
              </h3>
              <ul className="flex flex-col gap-3 text-sm text-on-deep/70">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                      className="transition-colors duration-300 hover:text-sprout"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-on-deep/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-12">
          <p className="font-mono text-[11px] text-on-deep/65">
            &copy; {new Date().getFullYear()} {SITE.name} Ltd. Prices in CAD.
          </p>
          <p className="font-mono text-[11px] text-on-deep/65">
            Surrey, BC &middot; Canada
          </p>
        </div>
      </div>
    </footer>
  );
}
