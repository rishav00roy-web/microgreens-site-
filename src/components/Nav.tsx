"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "motion/react";
import { List, X, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { SITE, NAV_LINKS } from "@/lib/content";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 50);
    if (latest > 300 && latest > prev) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  // Close the mobile menu on route change. Compared during render (not in an
  // effect) so the closed state lands in the same commit as the navigation.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const isCurrent = (href: string) =>
    !href.includes("#") && pathname.startsWith(href);

  return (
    <motion.header
      animate={{ y: hidden && !open ? "-100%" : "0%" }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      {/* 3D floating nav bar — lifted off the page with shadow and rounded container */}
      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-8">
        <nav
          aria-label="Main"
          className={`flex h-14 items-center justify-between gap-6 rounded-2xl border px-5 transition-all duration-300 sm:h-[56px] sm:px-6 ${
            scrolled || open
              ? "border-foreground/10 bg-background/85 shadow-[0_8px_32px_-10px_rgba(13,51,36,0.18)] backdrop-blur-xl"
              : "border-foreground/8 bg-background/55 shadow-[0_4px_16px_-6px_rgba(13,51,36,0.10)] backdrop-blur-lg"
          }`}
        >
          <Link href="/" className="flex shrink-0 items-center" aria-label={SITE.name}>
            {/* The green badge, because the bar sits on the ivory ground. */}
            <Image
              src="/images/logo.png"
              alt={SITE.name}
              width={140}
              height={44}
              priority
              className="h-8 w-auto sm:h-9"
            />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isCurrent(link.href) ? "page" : undefined}
                  className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors hover:bg-foreground/5 ${
                    isCurrent(link.href)
                      ? "text-foreground"
                      : "text-foreground/60 hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <a
              href={SITE.shopUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden h-9 items-center gap-1.5 rounded-full bg-accent px-4 text-[13px] font-semibold text-on-accent shadow-[0_2px_10px_-2px_rgba(0,112,64,0.35)] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-px hover:shadow-[0_5px_16px_-3px_rgba(0,112,64,0.45)] active:scale-[0.97] sm:flex"
            >
              Shop now
              <ArrowRight weight="bold" className="h-3 w-3" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-foreground/10 text-foreground/70 transition-colors hover:bg-foreground/5 lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {open ? (
                  <motion.span
                    key="close"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.15 }}
                  >
                    <X weight="bold" size={16} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ opacity: 0, rotate: 90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -90 }}
                    transition={{ duration: 0.15 }}
                  >
                    <List weight="bold" size={16} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-7xl px-4 pt-2 sm:px-8 lg:hidden"
          >
            <div className="rounded-2xl border border-foreground/10 bg-background/97 p-5 shadow-[0_12px_40px_-12px_rgba(13,51,36,0.25)] backdrop-blur-xl">
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-3.5 text-lg font-medium transition-colors hover:bg-foreground/5"
                    >
                      {link.label}
                      <ArrowRight weight="bold" className="h-4 w-4 text-muted" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.04, duration: 0.25 }}
                className="mt-3 border-t border-foreground/5 pt-4"
              >
                <a
                  href={SITE.shopUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent text-sm font-semibold text-on-accent shadow-[0_2px_10px_-2px_rgba(0,112,64,0.35)]"
                >
                  Shop now
                  <ArrowRight weight="bold" className="h-4 w-4" />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
