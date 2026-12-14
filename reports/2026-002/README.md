# Leelanau Hillside House — what you are receiving

Concept design package for the client meeting of 2026-12-05. Everything below lives
relative to the project root. Every number in the presentation comes from the
fact-checked report, the checked geometry file, or real EnergyPlus runs — never from
estimate or memory.

## The presentation
- **`output/presentation.pdf`** — 20 slides, 16:9: cover, your checklist answered line
  by line, site and climate, the design idea, section, both floor plans, materials,
  south-facade shading, the winter/summer sun study, both decks, dark-sky lighting,
  the envelope, simulated energy performance, systems, cost, risks and next steps.
- **`output/presentation.html`** — the editable source of that PDF (print it with the
  Chromium command at the bottom of this file).
- **`notes/presentation-review.md`** — the slide-by-slide review: every image checked,
  every figure matched to the corrected report, word counts.

## The supporting report
- **`output/report.md`** — the full design report, 11 sections, every claim carrying a
  numbered source `[n]`. **`research/index.md`** maps every `[n]` to the saved source
  text in `research/`.
- **`output/report-v1.md`** and **`notes/factcheck.md`** — the honest audit trail: v1 is
  the pre-correction copy; the fact-check table shows what was verified, corrected,
  weakened or removed (90 checked, 21 corrected, 6 weakened, 2 removed). The corrected
  `report.md` is the only version to quote.

## Drawings & visuals (`renders/`)
Drawings, all generated from the single geometry file by `model/drawings.py`:
- `plan-main.png` — main level plan with room areas (117.0 m²)
- `plan-lower.png` — lower level plan, walk-out at grade, terrace (92.04 m²)
- `section.png` — north–south section through the hillside: berm, roof deck, overhang
- `site-axon.png` — site axonometric on the 12.5 % slope, sun and view arrows
- `massing.png` — the design in three moves
- `sun-shading.png` — south facade at March/June/December noon
- `envelope-diagram.png` — wall/roof/slab build-ups with RSI values
- `systems-diagram.png` — air and energy paths, heat pump, ERV, HPWH, PV
- `materials-board.png` — CMU, corrugated steel, glass, timber swatches
- `chart-monthly.png`, `chart-variants.png` — climate and energy-variant charts
  (copied from `energy/`)

Camera renders (Blender Cycles from the 3D model): `01-southwest-sunset.png` (hero),
`02-south-elevation.png`, `03-aerial.png`, `04-roof-deck-dusk.png` (west at dusk),
`05-night-stars.png` (dark-sky night), `06-sun-winter-noon.png` and
`07-sun-summer-noon.png` (the shading pair).

## The 3D model
`model/house.blend` (editable scene), `model/house.glb` (universal 3D export),
`model/build_house.py` (builds the scene from `design/geometry.json`),
`model/render.py` (the camera/sun renderer), `model/README.md` (the drawings manifest).

## The energy model
`energy/make_idf.py` generates `energy/design.idf` from the geometry file; variant
IDFs sit beside it. Run directories `energy/run-design/`, `run-code/`,
`run-deep-overhang/`, `run-shallow-overhang/`, `run-less-glazing/`,
`run-more-glazing/` hold the EnergyPlus outputs. Headline results:
`energy/results.md` and `energy/results-table.csv` — heating 3,948 kWh/yr
(12.94 kWh/m²·yr), 52.6 % less than the code-minimum house; charts in `energy/`.

## The design basis
`design/concept.md` (the decisions), **`design/geometry.json` (the single source of
truth every drawing, model and simulation reads)**, `design/check_geometry.py` (the
check script; its output is `design/geometry-summary.txt`), `notes/climate.md` (the
weather basis from the supplied EPW/DDY/STAT files in `inputs/weather/`).

## What is reliable — and what is not yet proven
The energy numbers are real simulations of this exact geometry on real Traverse City
weather. But the model is a concept model: ideal loads with fixed 20/25 °C setpoints
(delivered heat, not electricity bills), one zone per level, no tree or neighbour
shading, no part-load or defrost behaviour. Before construction a licensed engineer
must confirm: the **roof-deck framing and guard loads**, the full **snow/structural
design** (60 lb/ft² ground snow, drifts), and the **heat-pump sizing and permits**
(the mechanical engineer checks the 4.3 kW design-day load against the chosen unit's
−15 °C capacity table). Zoning, shoreline setbacks and ground conditions are assumed
until borings and a zoning pre-application say otherwise.

## How to re-run it
```sh
cd /mnt/projects/2026-002-leelanau-hillside-house
energyplus -w inputs/weather/USA_MI_Traverse.City-Cherry.Capital.AP.726387_TMYx.2011-2025.epw -d energy/run-design energy/design.idf
/opt/design-venv/bin/python scripts/make_charts.py          # charts → energy/, then copy to renders/
blender -b --python model/build_house.py                    # rebuild model/house.blend + .glb
blender -b model/house.blend --python model/render.py -- --name renders/01-southwest-sunset.png --camera cam_southwest --sun-alt 14.82 --sun-az 212.84 --samples 64 --mode day
/opt/design-venv/bin/python model/drawings.py               # regenerate all nine drawings
chromium-headless --headless --disable-gpu --no-sandbox --allow-file-access-from-files --print-to-pdf=output/presentation.pdf --no-pdf-header-footer output/presentation.html
```
