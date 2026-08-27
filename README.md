# Infinity Greens & Produce

Marketing site for a family-founded vertical farm in Surrey, BC that grows organic
microgreens. Next.js App Router, Tailwind v4, Motion for scroll work, Lenis for smooth
scrolling.

## Running it

```bash
npm install
```

```bash
npm run dev
```

The site runs at http://localhost:3000.

Other scripts: `npm run build` (production build), `npm start` (serve the build),
`npm run lint`.

## How it is put together

All copy lives in `src/lib/content.ts`. It is transcribed from the live site, and the
comments in that file record what was deliberately left out: the live build sits on a
Webflow landscaping template, so its lorem-ipsum testimonials, invented stat counters
and stock team bios are template filler rather than real business content. Nothing in
here is invented — figures like the variety count are derived from the data, never
typed by hand.

There is no database. Pages are static; `/blog/[slug]` is generated from `RECIPES` via
`generateStaticParams`.

```
src/app         routes
src/components  UI
src/lib         content + shared hooks
public/images   photography, logos, certification marks
public/fonts    Grass (display face)
```

## Design system

Three rules cover every shape on the page, and they are not mixed:

1. Interactive things (buttons, pills, inputs) are `rounded-full`
2. Contained media uses `.shape-leaf` — an asymmetric cut, large radius on two
   opposite corners only, so a photo reads as a cut leaf rather than a rounded card
3. Everything else (info panels, rows, full-bleed media) is square with a hairline

`.tray` is the signature. Every product photograph is shot on white, so rather than
fight that, produce sits on a white card with a grass-green light bar along its top
edge — a seeding tray under a grow light. It is reserved for produce, which is what
keeps it a signature instead of a texture.

The palette is sampled from the logo rather than chosen next to it: emerald `#007040`
carries most of the mark, grass green `#80C040` is in the leaves. Ink is a deep forest
green rather than near-black, so even body copy carries the brand hue, and the ground
is a warm ivory — a cool grey drains a produce brand.

`--sprout` (`#80C040`) is roughly 2:1 on ivory. It is decorative only: rules, dots, and
accents on the dark bands. Never body text on a light ground.

## Contact forms

The live site posts to Webflow's own handler, which does not exist outside Webflow.
Both forms post to `NEXT_PUBLIC_FORM_ENDPOINT` when one is set, and otherwise hand off
to the visitor's mail client with the message prefilled. Both paths end somewhere real;
neither pretends a message was delivered.

```bash
NEXT_PUBLIC_FORM_ENDPOINT=https://your-form-endpoint.example
```

`NEXT_PUBLIC_SITE_URL` sets the metadata base for canonical and Open Graph URLs.

## Before this goes live

- **Font licence.** `public/fonts/iFonts-License.txt` records Grass as "Demo for
  Personal Use". This is a commercial site, so a commercial licence is required from
  ifonts before launch.
- **Team portraits.** The team page carries names as typography and no headshots on
  purpose — the images shipped with the template are stock (one is a strawberry
  farmer), and a stock face beside a real person's name is a lie the design would be
  telling on the client's behalf. Real portraits drop straight into `Roster`.
- **Social links** in `SITE.socials` currently point at the bare networks, not at the
  farm's own profiles.
