import type { Metadata } from "next";
import { Work_Sans, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SITE } from "@/lib/content";

/*
 * Grass carries every display line. It is a high-contrast serif with a lot of
 * personality in the thin strokes, so it is used at display sizes only -- below
 * about 24px the hairlines start to disappear and it just reads as a wobbly serif.
 *
 * NOTE: public/fonts/iFonts-License.txt records this face as "Demo for Personal
 * Use". A commercial licence is needed from ifonts before this site goes live.
 *
 * Work Sans sits under it for body and UI. A decorative serif wants a genuinely
 * quiet partner, and Work Sans is humanist rather than geometric, so its slightly
 * open, warm shapes agree with Grass instead of arguing with it the way a hard
 * geometric sans would. Geist Mono keeps the figures and labels.
 */
const grass = localFont({
  src: "../../public/fonts/grass.otf",
  variable: "--font-grass",
  display: "swap",
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.infinitygreen.ca",
  ),
  title: {
    default: `${SITE.name} - organic microgreens grown by vertical farming`,
    template: `%s | ${SITE.shortName}`,
  },
  description: SITE.description,
  icons: { icon: "/images/favicon.jpg" },
  openGraph: {
    title: SITE.name,
    description: SITE.tagline,
    type: "website",
    images: ["/images/og.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${workSans.variable} ${geistMono.variable} ${grass.variable} h-full antialiased`}
      style={{ colorScheme: "light" }}
    >
      <head>
        <noscript>
          {/* Scroll reveals are inlined at opacity 0 by Motion during SSR. Without
              hydration they would never play, hiding real content (a whole recipe
              method, the roster). This restores the resting state when JS is off. */}
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body className="min-h-full">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className="grain" aria-hidden />
        <SmoothScroll>
          <Nav />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
