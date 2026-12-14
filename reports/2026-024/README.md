# Project 2026-024 — Record-setting rowing sculls + an improved carbon 1x

**What you're holding:** a fact-checked research report on the brands and
hull designs behind rowing's best times, plus a complete design package for
an improved carbon-fibre single scull sized for a 6 ft 5 in / 220 lb
(195.6 cm / 99.8 kg) rower — orthographic drawings, a 3D model, and studio
renderings.

Start with **report.pdf** (17 pages). Everything else supports it.

---

## Key findings — the boats that set the times

Rowing keeps no world records; the benchmark is the **World Rowing world
best time (WBT)** on certified courses. 24 current class WBTs are tabulated
in the report (§2.2), each with crew, date and sources. Headlines:

- **M1x 6:30.74** — Robbie Manson (NZL), 2017 World Cup II final, Poznań
- **M2x 5:59.72** — Mirko & Valent Sinković (CRO), 2014 World Champs, Amsterdam
- **M4x 5:32.03** — Netherlands, 2021 Tokyo Olympics final
- **M8+ 5:17.75** — Netherlands, 2026 World Champs final, Amsterdam
- **W1x 7:07.71** — Rumyana Neykova (BUL), 2002 World Champs, Seville
- **LM1x 6:39.56** — Niels Torre (ITA), 2024 — rowed a **Filippi F15**
- **LW1x 7:23.36** — Imogen Grant (GBR), 2022 World Cup III, Lucerne

**Builders:** Empacher (DE, est. 1923 — first plastic skiff 1956, first
plastic Olympic gold 1972), Filippi (IT, est. 1980 — 72.9% of the 2026
Worlds fleet), Hudson (CA, est. 1981 — early pre-preg carbon pioneer),
WinTech (world's largest volume builder). Several brand↔record links are
single-source and labelled REPORTED in the report.

**Physics that decides races:** roughly **80% of drag is hull friction,
~13% aerodynamic (half of it the oars), ~7% wave-making**. Shells race
*above* hull speed (Fn ≈ 0.58 vs the 0.40 hull-speed point) because they
are ultra-slender (L/B ≈ 28–30). Every +1% of speed costs +2.9–3.7% of
power — so small drag cuts matter more than styling.

---

## The design — headline numbers

An 8.42 m carbon-fibre single scull scaled from the Empacher R01 record
mould (8.37 m) for the bigger rower, with volume placed where the evidence
says (deep hull, zero rocker, max section under the feet):

- **LOA 8.42 m** · waterline length 7.947 m · L/B 28.4
- **Waterline beam 0.280 m** · draft 0.1118 m · C_B 0.494
- **Displacement 123.0 kg** (rower 99.8 + boat 14.6 + oars 8.2 + 0.4)
- **Boat weight 14.6 kg** — passes the 14 kg / 14.2 kg (wireless) rule minimum
- Zero rocker amidships; max section **202 cm²** at x ≈ 4.2 m (under the feet)
- Rigging scaled up: track 0.78 m, seat travel 0.76 m, oar 3.02 m,
  gearing 2.625, aerofoil wing riggers (builder wind-tunnel: −1% drag)
- T700S-class prepreg carbon layup, foam-cored riggers

Displacement was solved exactly (draft bisection) and verified two ways
(Simpson vs trapezoid: −0.004% error); the built mesh was checked against
the spec within 2% on LOA, beam, depth and volume.

---

## Main assumptions and limits

- 7 of the 24 WBTs rest on a single saved source → labelled **REPORTED**,
  never stated as fact. The official worldrowing.com best-times page is a
  JavaScript app that could not be fetched; two saved sources agree on
  every double-sourced row.
- The brief's names "Veseli, Top Row, FZR, Rapid, Livak…" could not be
  verified in any source and are treated as misremembered (§6.1).
- Design assumptions (all listed in report §6.2): +5 cm LOA stretch over
  the R01 mould for leg length; mass split (oars ~4.1 kg each); wetted
  surface ~2.8 m²; rigging at the upper end of World Rowing bands; layup
  schedule = standard carbon laminate practice (no rowing-specific source);
  rower frontal area +10–15% vs average elite.
- **Open items:** flooded-flotation and GZ-at-heel checks are named
  verification items, not yet closed. Friction absolutes (500–700 W hull
  power) sit at the edge of plausible elite sustained power — the
  percentage drag budget drives the trade-offs, not the absolute watts.
- Final boat setup would follow a builder's manual; this is a design
  package, not a production specification.

---

## What's in this folder

**Report**
- `report.pdf` — the full cited report: WBT tables, builder histories,
  hydro/aero physics, design rationale, limits, 39 saved sources.
- `report.html` — source of the PDF (edit + re-print).
- `report-assets/` — report-sized images and chart data:
  `chart-wbt.png` (all 24 class WBTs, fastest first),
  `chart-resistance.png` (drag budget 80/13/7),
  `chart-dimensions.png` (this design vs record shells),
  `wbt-data.csv` + `resistance-data.csv` (the chart data, cited),
  `render-hero-profile.jpg`, `render-hero-34.jpg`,
  `render-feature-rigger.jpg`, `drawing-side.jpg`,
  `drawing-sections.jpg` (JPEGs embedded in report.pdf).

**Drawings** (generated from the same geometry JSON as the model —
dimensions cannot drift)
- `drawings/sheet-01-side.png` — side elevation: LOA, depth, rocker, sheer.
- `drawings/sheet-02-top.png` — plan: beam, oarlock span, track, riggers.
- `drawings/sheet-03-bottom.png` — underside + keel/rocker profile.
- `drawings/sheet-04-sections.png` — six hull cross-sections.
- `drawings/sheet-05-rigging.png` — rigging detail for the 1.956 m rower.
- `drawings/drawings.pdf` — all five sheets in one 5-page PDF.
- `drawings-src/*.svg` — editable vector sources (text stays editable).

**3D model**
- `model/scull.blend` — Blender source (hull, riggers, rig, seat/track,
  cameras, lights). Open with Blender 4.x.
- `model/scull.glb` — the same boat as glTF; opens in any 3D viewer or
  browser, no software needed.

**Renderings** (2560×1440 Cycles studio shots; profile is 2560×800)
- `renders/hero-34.png` — hero 3/4 bow view on studio water.
- `renders/hero-profile.png` — studio side elevation (matches sheet 01).
- `renders/stern.png` — stern three-quarter view.
- `renders/top.png` — top-down view.
- `renders/feature-bow.png` — fine entry + 50 mm bow ball.
- `renders/feature-rigger.png` — aerofoil wing rigger + oar at the catch.
- `renders/feature-cockpit.png` — low flush deck, cockpit slot + seat.
- `renders/feature-section.png` — head-on waterline entry view.

Sources, scripts and working files live outside `output/`:
`research/` (saved sources, URL on line 1), `design/geometry.json`
(machine-readable spec), `scripts/` (model, drawings, verification),
`notes/` (fact-check tables, review logs).
