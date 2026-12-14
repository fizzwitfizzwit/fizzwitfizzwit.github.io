# Leelanau County Foraging Guide

An interactive field guide to wild edibles of Leelanau County, Michigan:
**open `foraging-guide.html`** in any browser (it works offline except for map
tiles). Keep the `images/` folder next to it — the page loads its photos from
there.

## What it does

- **Map on top** (Leaflet) with 22 named places — Sleeping Bear Dunes NL,
  Leelanau State Park, county/township parks, conservancy preserves, river
  mouths and lake shores. Each place shows as a transparent colored area with
  its land status, permit notes and which edibles occur there.
- **Sidebar toolbar** lists all 24 edibles (8 fungi, 16 plants); toggle any
  on/off to light up its habitat areas.
- **Date picker**: type a date (or hit *Today*) and the map auto-selects every
  edible in season that day and shows them all at once.
- **Season timeline** strip: tap a month to preview what's in season.
- **Search box**, legend, and per-species **look-alike + safety warnings**.
- Below the map: a card for every edible with photo, ID features, habitat,
  harvest season, look-alikes, uses, safety notes and mapped places.

## Key numbers

- 24 species (8 fungi, 16 plants), each with a photo and ≥2 saved sources
- 22 mapped locations, every coordinate traced to a saved source
- 24 photos (Wikimedia Commons, CC/PD licensed, credited in `images/credits.txt`)
- Every fact checked against saved sources in `research/` (fact-check log in
  the project's `notes/factcheck.md`: 208 claims, 0 unresolved)

## Limits — please read

- **Safety first.** The page says it too: never eat a wild plant or mushroom
  unless you are 100% certain of its ID. Several deadly look-alikes are
  covered. This guide is educational, not medical or foraging advice.
- **Map areas are approximate** (circles/points a few hundred meters wide),
  not parcel boundaries — verify on the ground and with current land rules.
- **Land status matters.** Sleeping Bear Dunes NL requires a permit for most
  collecting (a hand-pick list applies; mushrooms up to 1 gallon by hand);
  fiddleheads, ramps and sap may NOT be taken from Michigan public lands —
  private land with permission only. Every area on the map carries its own
  note.
- **Offline:** without internet the basemap tiles won't load, but the habitat
  areas, toggles and all text still work over a plain background.
- Ramps and black walnut have general habitat guidance but no verified
  Leelanau site is mapped — find them with local knowledge, private land only.

## Files

- `foraging-guide.html` — the guide (single self-contained page; ~243 KB)
- `images/` — 24 species photos (JPEG, ≤150 KB each)
- `images/credits.txt` — photo author + license for every image
