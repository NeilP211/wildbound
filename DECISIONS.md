# Wildbound: decisions, assumptions, and open questions

This is the log the spec asked for: every meaningful choice and any assumption I
made while building autonomously. Questions for the owner go here, not in chat.

## Name
Kept **Wildbound**. It is short, evocative, suggests "bound for the wild" and
"the bounds of the wild," and reads well in a serif wordmark. Tagline:
"Go where the map runs out of roads."

## Tech stack
- **Astro 5** (static output) + **Tailwind CSS v4** via the `@tailwindcss/vite`
  plugin. Tailwind v4's CSS-first `@theme` block is a clean home for the design
  tokens, so there is no `tailwind.config.js`.
- **No framework islands.** All interactivity (origin selector, lightbox,
  scroll-reveal, parallax, mobile menu) is plain, progressively-enhanced vanilla
  JS in Astro `<script>` tags. This keeps the site fully static and fast and
  avoids shipping a UI runtime.
- **Fonts self-hosted** via `@fontsource-variable/fraunces` (serif display) and
  `@fontsource-variable/inter` (body). Self-hosting beats Google Fonts CDN links
  for speed, privacy, and not depending on an external request that could fail.
- **Base path** is `/wildbound` because this is built to deploy to GitHub Pages
  at `neilp211.github.io/wildbound`, matching the owner's other projects. Every
  internal link is built through `withBase()` so it is correct in dev and prod.

## Design
- Editorial / cinematic. Palette tokens: warm bone background (`#f5f1e8`), deep
  forest green primary (`#2d3b2a`), charcoal ink (`#1f241d`, not pure black),
  sand neutrals, and a single muted terracotta accent (`#b25a36`).
- Type: Fraunces for headings (optical sizing, has real character), Inter for
  body. Fluid `clamp()` scale for the display/h1/h2 sizes.
- Sticky nav is transparent over the hero and fades in a bone background on
  scroll; nav text flips from white to ink at the same time.

## Content
- **19 destinations** across United States (7), Europe (6), Rest of World (6),
  within the 15-20 target. Descriptions (110-175 words), highlights, best-time,
  getting-there, difficulty and coords were written specifically for each place,
  not templated. A parallel research pass (one agent per destination) drafted
  them; all were spot-checked for accuracy (airports, seasons, named features).
- **5 itineraries** with day-by-day outlines: Ten Days in the Alps, Mountain
  West Parks Road Trip, Iceland Ring Road, Patagonia W Trek, New Zealand Fiords.

## Images (this was the riskiest part, so it is the most engineered)
- **Source: Wikimedia Commons only.** No API key was present (`PEXELS_API_KEY` /
  `UNSPLASH_ACCESS_KEY` were unset), and Commons gives stable URLs under free
  licenses, so links will not rot.
- Pipeline: query the Commons API for each destination -> keep high-res
  (>= 1200px), landscape, on-topic bitmaps -> a research agent curated the best 5
  per place -> **every final URL was hard-verified over HTTP** (200 + an
  `image/*` content type) with a script that backs off on rate limits and would
  have swapped in a spare candidate for any dead URL. Result: 19 x 5 = 95 images,
  0 dead.
- Each image stores `url`, `credit` (author, cleaned of Commons boilerplate),
  `license`, `sourcePage`, and screen-reader `alt`. Per-photo credit shows on
  every destination page; the footer carries the blanket attribution.
- Responsive: Commons thumbnail URLs encode width as a path segment, so
  `src/lib/img.js` rewrites them to build `srcset`s at multiple widths with no
  build-time image processing. Everything below the fold is lazy-loaded.

## Booking / planning integration
- **No price scraping.** `src/lib/bookingLinks.js` builds deep links into real,
  pre-filled searches, opened in new tabs:
  - Flights: Google Flights `?q=Flights to DEST from ORIGIN` (primary) and a
    Skyscanner route URL (secondary).
  - Hotels: Booking.com `searchresults?ss=` (primary) and Airbnb `/s/<q>/homes`.
  - Experiences: GetYourGuide `/s/?q=`.
- **Origin selector**: a dropdown of common US airports (default `SFO`), stored
  in `localStorage`. A global script rewrites every flight link live when the
  origin changes, so links are correct without a page reload. It appears in the
  nav, the home "planning hub" section, and each booking card.
- All patterns were verified to load a real, pre-filled search (see the
  verification phase notes). They degrade to a clean homepage if a code is
  missing.

## Assumptions made (no owner available to ask)
- Default departure airport = SFO (central to the many western US parks). Easily
  changed in the UI and in `src/lib/origins.js`.
- "Rest of World" is the third region bucket per the spec wording.
- Itinerary gateway airports assume a sensible international entry point.
- Deploying to GitHub Pages under `/wildbound` (see Base path above). If this
  should live at a domain root instead, set `base` to `/` in `astro.config.mjs`.

## Open questions for the owner
- Want a real map embed on destination pages (e.g. MapLibre)? Today the
  coordinates link out to OpenStreetMap to keep the site dependency-free.
- Should the origin list include non-US hubs?
- Any destinations you want added or swapped? The dataset is trivially
  extensible (see README).

## Build phases (auto-advanced)
1. Scaffold: Astro + Tailwind v4, tokens, fonts, Base layout, Nav, Footer. Done.
2. Data: Commons image pipeline + 19 destinations + 5 itineraries. Done.
3. Components: Hero, DestinationCard, RegionSection, Gallery (+lightbox),
   BookingButtons, ItineraryCard. Done.
4. Pages: home, destination details, itinerary details, 404; wired bookingLinks.
   Done. `npm run build` is clean (26 pages).
5. Polish: animations, a11y, responsive, performance. Done.
6. Verify and document: link/image checks, browser pass, README + this file. Done.

## Verification and review (phase 6)

Browser pass (Playwright, desktop 1440 + mobile 390): home, a destination page,
an itinerary page, the gallery lightbox and the mobile menu were all driven and
screenshotted. Confirmed:
- The hero and all sampled images render (see the image note below).
- Booking links are correct and pre-filled; the origin selector rewrites flight
  and Skyscanner links live, syncs every selector on the page, and persists the
  choice to localStorage across navigation.
- The gallery lightbox opens, pages, shows per-photo credit + license, and traps
  focus (native dialog); the mobile menu opens, moves focus to the first link,
  and restores focus to the toggle on Escape.
- Zero console errors on every page visited.

Image integrity: all 19 x 5 = 95 photos were confirmed to exist on Wikimedia
Commons via the API (95/95), and `Special:FilePath` rendering was spot-checked
across destinations (including a percent-encoded filename and the largest, 95 MP,
source). No broken images.

A self-imposed quirk worth recording: Wikimedia refuses on-the-fly arbitrary-width
thumbnails through direct `upload.wikimedia.org` URLs for very large originals
(returns HTTP 400). The fix was to serve every image through
`commons.wikimedia.org/wiki/Special:FilePath/<file>?width=N`, which generates and
caches any width. `src/lib/img.js` builds all srcs and srcsets that way.

### Adversarial review pass

Four independent reviewers (web-interface-guidelines, WCAG 2.2 accessibility,
code correctness, and editorial art-direction) audited the codebase. Findings
applied:
- Contrast (AA): darkened `--color-muted` to `#5b6052`; reserved terracotta for
  fills and used `--color-terracotta-deep` for accent text; added a brighter
  `--color-clay-bright` for accents on the forest band (the old clay failed AA
  there). Verified the rest of the palette already passes AA.
- Focus: switched the focus ring to `currentColor` so it stays visible on both
  light and dark surfaces (the terracotta ring failed 3:1 on dark buttons).
- Mobile menu: an author `display:flex` rule was overriding the `[hidden]`
  attribute; added an explicit `.mobile-menu[hidden] { display:none }`, plus
  focus-into-menu on open, focus-restore to the toggle on Escape, a guarded
  Escape handler, and a stateful aria-label.
- Reveal robustness: split the global script so the scroll-reveal logic is
  isolated and guarded with try/catch, and added a `@media (scripting: none)`
  fallback so content is never stuck invisible without JS.
- Lightbox: aria-live caption, initial focus to the close button, background
  scroll lock + overscroll containment, and an Escape handler for the legacy
  non-modal fallback path.
- Robustness: itinerary pages now throw a clear data error for a bad
  `heroDestId` instead of crashing; `img.js` defends against bad widths and
  unencoded commas/spaces in hand-added filenames.
- Touch targets: buttons now have a 44px min-height and `touch-action`.
- Editorial polish: heavier display weight, flatter card radius with a hairline
  rest shadow, a drop-cap on destination ledes, and an alternating region band
  for vertical rhythm.

Low-value or subjective suggestions were intentionally not applied (e.g. heavy
layout-cadence changes that would hurt scannability); noted here for the record.
