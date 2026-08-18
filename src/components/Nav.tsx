"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { List, X } from "@phosphor-icons/react/dist/ssr";

const LINKS = [
  { label: "Harvest", href: "#harvest" },
  { label: "Plans", href: "#plans" },
  { label: "Delivery", href: "#delivery" },
  { label: "Our farm", href: "#farm" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  // State transition: the bar earns a background once it stops sitting on the hero.
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  return (
    <header
      // Always frosted. The hero's right column is photography, so a transparent bar
      // put grey links on a bright image. The border is what appears on scroll now.
      className={`glass fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? "border-foreground/10" : "border-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-8 px-6 sm:px-12"
      >
        <a href="#top" className="text-sm font-medium tracking-tight whitespace-nowrap">
          Nightshift Greens
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-muted whitespace-nowrap transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#harvest"
            className="hidden h-10 items-center rounded-full bg-accent px-5 text-sm font-medium whitespace-nowrap text-white transition-transform hover:-translate-y-px active:scale-[0.98] sm:flex"
          >
            Shop the harvest
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 lg:hidden"
          >
            {open ? <X weight="bold" /> : <List weight="bold" />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:hidden"
        >
          <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-6 pb-6 sm:px-12">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-lg text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href="#harvest"
                onClick={() => setOpen(false)}
                className="flex h-12 w-full items-center justify-center rounded-full bg-accent px-5 text-sm font-medium text-white sm:hidden"
              >
                Shop the harvest
              </a>
            </li>
          </ul>
        </motion.div>
      )}
    </header>
  );
}
