# Wildbound

A cinematic, image-forward guide to the world's most breathtaking nature
escapes, with one-click trip planning. Opening it should feel like flipping
through a high-end travel magazine: calm, spacious, and ready to make you pack a
bag.

Built with **Astro** + **Tailwind CSS v4**. Fully static, image-optimized,
responsive, and accessible. 19 destinations across the United States, Europe and
the rest of the world, plus 5 ready-made itineraries, every one a tap away from
real, pre-filled flight and hotel searches.

![Wildbound hero](https://commons.wikimedia.org/wiki/Special:FilePath/1_lauterbrunnen_valley_wengen_2022.jpg?width=1200)

## Quick start

```bash
npm install
npm run dev      # http://localhost:4321/wildbound
```

## Build

```bash
npm run build    # static output to dist/
npm run preview  # serve the production build locally
```

Both commands run with zero errors and the build produces 26 static pages
(home, 19 destination pages, 5 itineraries, a 404).

## What is here

- **Hero** with a full-bleed landscape, gentle parallax and ken-burns drift.
- **Featured grid** of six showstoppers, then **destinations grouped by region**.
- **Destination pages** with a vivid write-up, best-time-to-visit, highlights,
  how to get there, difficulty, a clickable map link, a photo gallery with an
  accessible lightbox, full per-photo attribution, and planning buttons.
- **Itineraries** with day-by-day outlines and their own planning links.
- **A planning hub**: pick your home airport once (saved to your device) and
  every "Find flights" link opens a pre-filled Google Flights search; hotels open
  Booking.com or Airbnb pre-filled for the exact place.

## Tech notes

- **Astro 5**, static output. No backend, no SSR.
- **Tailwind v4** via `@tailwindcss/vite`. Design tokens (colors, fonts, type
  scale, radii, shadows) live in `src/styles/global.css` under `@theme`.
- **Fonts** are self-hosted with `@fontsource-variable/fraunces` (serif display)
  and `@fontsource-variable/inter` (body).
- **No UI framework runtime.** All interactivity is small, progressively
  enhanced vanilla JS in Astro `<script>` tags (origin selector, gallery
  lightbox, scroll-reveal, parallax, mobile menu). It respects
  `prefers-reduced-motion`.
- **Deploys to a subpath** (`/wildbound`). All internal links go through
  `withBase()` in `src/lib/site.js`, so they are correct in dev and production.
  To host at a domain root instead, set `base: '/'` in `astro.config.mjs`.

## Project structure

```
src/
  data/
    destinations.js   # the 19 destinations (generated + verified, see below)
    itineraries.js    # the 5 trip concepts with day-by-day outlines
  lib/
    bookingLinks.js   # builds pre-filled flight/hotel/experience URLs
    origins.js        # the home-airport list + default (SFO)
    img.js            # responsive Commons image URLs (Special:FilePath)
    site.js           # site constants, regions, withBase() helper
  components/         # Hero, DestinationCard, RegionSection, Gallery,
                      # BookingButtons, ItineraryCard, Nav, Footer
  layouts/Base.astro  # head, fonts, global scripts
  pages/              # index, destinations/[id], itineraries/[id], 404
  styles/global.css   # design tokens + component CSS
```

## Adding a destination

Destinations are plain data, so adding one is just adding an object to
`src/data/destinations.js`:

```js
{
  id: "dolomites",                 // url slug, kebab-case
  name: "The Dolomites",
  region: "Europe",                // "United States" | "Europe" | "Rest of World"
  country: "South Tyrol, Italy",
  blurb: "One vivid sentence (~130 chars).",
  description: "110-175 words, specific and evocative.",
  highlights: ["Seceda ridge", "Tre Cime loop", "..."],
  bestTime: "Late June to September",
  bestTimeDetail: "One sentence on why.",
  difficulty: "Easy to strenuous",
  nearestAirport: "Venice (VCE) or Innsbruck (INN)",
  gettingThere: "One sentence naming the airport and the drive in.",
  flightDest: "VCE",              // IATA code used to build the flight link
  hotelQuery: "Dolomites, Italy", // used to pre-fill the hotel search
  experiencesQuery: "Dolomites guided tours",
  coords: { lat: 46.41, lng: 12.135 },
  heroIndex: 0,
  featured: false,
  mapUrl: "https://www.openstreetmap.org/?mlat=46.41&mlon=12.135#map=10/46.41/12.135",
  images: [
    {
      file: "Saslonch_y_Sela_da_Mont_Seuc.jpg", // Commons filename (URL-encoded)
      credit: "Photographer name",
      license: "CC BY-SA 4.0",
      sourcePage: "https://commons.wikimedia.org/wiki/File:...",
      alt: "Short description of what is visible, for screen readers."
    }
    // 4-5 images: index 0 is the hero, the rest fill the gallery
  ]
}
```

The booking buttons, region grouping, detail page and gallery all pick it up
automatically. Add the `id` to the `featured` list near the top of
`destinations.js` to surface it in the featured grid.

### Where the images come from

Every photo is freely licensed and pulled from **Wikimedia Commons**, so links
do not rot. URLs are built at runtime from each image's `file` via the
`Special:FilePath` endpoint (`src/lib/img.js`), which serves any width on demand,
so there is no build-time image processing and responsive `srcset`s come for
free. No API key is required.

If you would rather source images from Pexels or Unsplash, set
`PEXELS_API_KEY` or `UNSPLASH_ACCESS_KEY` in your environment and adapt the
image-sourcing step; the data shape above is all the rest of the site depends on
(store a full image `url` instead of `file` and have `img.js` pass it through).

## Booking links

`src/lib/bookingLinks.js` is a small, documented module that constructs deep
links into real booking sites with the search pre-filled (no scraping, no
prices). It is used both at build time and in the browser, where the origin
selector rewrites flight links live when you change your home airport.

## License

Code is provided as a portfolio/demonstration project. All photographs remain
under their original Wikimedia Commons licenses, credited on each destination
page.
