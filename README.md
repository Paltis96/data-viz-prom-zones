# Kyiv industrial zones: redevelopment potential map

An interactive map of 104 industrial zones in Kyiv. Each zone is coloured by its
estimated starting price per m² if redeveloped into housing. Selecting a zone shows
its housing class, the number of apartments it could hold and its deal potential, and
can show the competing residential projects around it. The interface is in Ukrainian;
the method is explained in the FAQ inside the app.

Built with Vue 3, Vite, Tailwind CSS and MapLibre GL JS. Everything the map needs is
served by the app itself: no API keys and no third-party tile, font or icon servers.

## Run

```sh
npm install
npm run dev        # development server
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Test

```sh
npx playwright install chromium   # once
npm test
```

The tests build the app and check, on a desktop and a phone viewport, that it loads
from local files only, that the zone card shows the right values, that competitors and
the FAQ work, and that a message appears if the basemap file cannot be read.

## What is where

| Path | Contents |
|---|---|
| `src/data/prom.json` | the zones and their figures |
| `src/data/competitor.json` | competing residential projects, linked to zones by `promka_id` |
| `src/data/kyiv-mask.json` | everything outside the Kyiv border, drawn as a dark tint |
| `src/data/faq.json` | FAQ texts |
| `src/data/style.js` | basemap style (dark Protomaps style, reduced to the layers these tiles use) |
| `src/data/data-style.js` | sources and layers for the mask, zones and competitors |
| `public/basemap.pmtiles` | basemap tiles for Kyiv, zooms 10–13 |
| `public/fonts/` | Noto Sans glyphs, only the character ranges the labels use |
| `public/sprites/` | Maki icon sheet, built by `npm run icons` (not loaded until a layer uses an icon) |

The basemap file is trimmed to what the style draws and clipped to the Kyiv border:
outside the city only land, water and natural land cover remain. If the basemap or
the competitor names change, the font ranges in `public/fonts/` need to be rechecked.

## Hosting

Any static host works, with one requirement: it must support HTTP range requests,
because `basemap.pmtiles` is read piece by piece.

## Credits

- Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors,
  tiles in the [Protomaps](https://protomaps.com) basemap schema
- Icons: [Maki](https://github.com/elastic/maki) via `@elastic/maki`, CC0
- Fonts: Noto Sans, SIL Open Font License (`public/fonts/OFL.txt`)
