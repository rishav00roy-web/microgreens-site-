import { InstagramLogo } from "@phosphor-icons/react/dist/ssr";

const COLUMNS = [
  {
    heading: "Shop",
    links: ["Weekly harvest", "Mixes", "Live trays", "Subscriptions"],
  },
  {
    heading: "Learn",
    links: ["How it works", "Recipes", "Our farm", "Contact"],
  },
  {
    heading: "Help",
    links: ["Delivery area", "Freshness guarantee", "Refunds", "Privacy"],
  },
];

export function Footer() {
  return (
    <footer className="w-full bg-background pb-12 pt-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-12">
        <div className="grid grid-cols-2 gap-12 border-t border-foreground/10 pt-12 md:grid-cols-5">
          <div className="col-span-2">
            <h2 className="mb-6 text-2xl font-medium tracking-tight">
              Nightshift Greens
            </h2>
            <p className="max-w-sm text-muted">
              Grown at 41 Sterling Road, Toronto. Cut Tuesdays and Fridays, delivered
              the same morning.
            </p>
            <a
              href="#top"
              aria-label="Instagram"
              className="mt-6 inline-flex text-muted transition-colors hover:text-accent"
            >
              <InstagramLogo size={24} />
            </a>
          </div>

          {COLUMNS.map((column) => (
            <div key={column.heading}>
              <h3 className="mb-4 font-medium">{column.heading}</h3>
              <ul className="flex flex-col gap-3 text-sm text-muted">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#top" className="transition-colors hover:text-accent">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-24 text-xs text-muted">
          &copy; {new Date().getFullYear()} Nightshift Greens. Prices in CAD.
        </p>
      </div>
    </footer>
  );
}
