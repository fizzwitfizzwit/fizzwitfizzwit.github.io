# Client package — efficient contemporary house, Leelanau County, Michigan

Project 2026-004 · package assembled 2026-12-08 (stage 15). Everything the client
receives is listed below; every number quoted here is taken verbatim from the
checked technical report `output/report.md` (stage-14 fact-check: see
`notes/factcheck.md`).

## Headline numbers (as checked)

- **Energy use (design house): 17.2 kBtu/ft²·yr** (5.05 kWh/ft²·yr; 15,150 kWh/yr)
  — annual comfort energy 51,693 kBtu (heating 18,403 / cooling 33,290),
  EnergyPlus 26.2.0 on the Traverse City TMYx 2011–2025 weather file.
- **Vs code minimum: 0.88× the IECC 2021 CZ 6A code-minimum house** (19.6 kBtu/ft²·yr),
  with heating at **0.60×**; **0.72× the Michigan in-force (2015-based) house**
  (23.8 kBtu/ft²·yr), heating 0.40×.
- **Budget: inside $2,000,000.** Construction-only order of magnitude
  **$975k–$1.35M** ($325–$450/sq ft regional benchmark × 3,000 sq ft);
  all-in order of magnitude **$1.4M–$1.8M**; margin **roughly $200k–$600k** —
  an estimate, not a quotation; dealer and site-work quotes replace it before
  budget lock.
- Supporting: heating peak 21,400 Btu/h at the 1.6 °F design day (+20% margin →
  25,700 Btu/h) on a 3-ton cold-climate heat pump; cooling peak 27,088 Btu/h
  (2.26 tons); 336 sq ft main deck; 160 sq ft rooftop observation platform.

## What the client receives, file by file

| File | What it is | Where it came from |
|---|---|---|
| `output/presentation.pdf` | **The client deck** — 14 slides + 4 appendix pages (window schedule, energy results, sources, assumptions), 16:9 | stage 15, built from the checked report; reviewed page-by-page (`notes/presentation-review.md`) |
| `output/presentation.html` | Source of the deck (HTML → PDF via headless Chromium) | stage 15 |
| `output/report.md` | Technical report: site/climate, design, envelope, windows, energy method + results, peaks, cost, assumptions; every number source-tagged | stage 13, corrected in stage 14 |
| `output/report-v1.md` | Frozen pre-fact-check record (audit trail only) | stage 14 |
| `drawings/*.svg`, `drawings/_png/*.png` | Site plan with LiDAR contours; basement/first/second floor plans; long section; south + west elevations; sun study; materials board; energy chart (SVG vector + PNG rasters) | stage 10, generated from `design/geometry.json` |
| `renders/01…06*.png` | Six 1920×1080 renders: SW exterior golden hour; south approach; rooftop sunset; interior looking south; rooftop night under stars; south approach at night | stages 11–12 (Blender/Cycles, accepted in `notes/render-log.md`) |
| `energy/final-numbers.md` | The frozen numbers quoted in the deck and report | stage 8 |
| `energy/results-baseline.md`, `energy/variants.md` | Baseline results and variant verdicts (flushing, SHGC, wall R, airtightness) | stages 7–8 |
| `energy/house.idf`, `code.idf`, `code-iecc2021.idf`, `energy/run-*/` | EnergyPlus models (design + both code minimums) and annual run outputs | stages 7–8 |
| `design/windows.md` | Full window & door schedule (tags, stock sizes, U/SHGC/VT, qty, prices marked estimated) | stages 1/6 |
| `design/concept.md`, `design/geometry.json` | Design decisions D1–D39 and the canonical geometry that drives drawings, model and energy model | stages 5–6 |
| `model/house.blend` (+ `build.py`) | The 3D model at real ft/in dimensions from the shared geometry file | stage 9 |
| `notes/factcheck.md`, `notes/verify-*.txt` | Fact-check verdict record and verification scripts' output | stage 14 |
| `notes/presentation-review.md` | Client-eye review log with per-slide verdicts | stage 15 |
| `research/`, `inputs/` | Saved web sources (codes, costs, window data) and the given weather/LiDAR inputs | stages 1–4 |

Working assets used by the deck live in `output/img/` (slide images incl. the
three-floor plan strip); review rasters in `output/slide-review/`.

## Reading order for the client

1. `presentation.pdf` — the story (14 slides).
2. Appendix pages A1–A4 — schedule, energy tables, sources, assumptions.
3. `report.md` — the engineering behind every claim.
4. `drawings/` and `renders/` — full-size drawings and images.
