# Crinkle-Crankle Basement Wall — Design Study (Michigan)

**What was made:** a structural-engineering design study proving a cast-in-place
concrete basement wall with a wavy (crinkle-crankle / serpentine) plan profile can
**meet or exceed** a code-compliant 8" reinforced CMU wall under the 2015 Michigan
Residential Code and ACI 318. Main document: `report.pdf` (22 pages). All numbers are
script-generated (`scripts/`) into CSV tables — nothing hand-typed — and re-verified
end-to-end.

## Headline findings

- **Chosen geometry:** sinusoidal profile, wavelength λ = 8 ft, amplitude A = 1.33 ft
  (A/λ = 1/6), 8" thick wall, developed-width ratio 1.234, plan envelope 2.67 ft.
  Beats the circular-arc alternative on developed length (−3%), formwork and crest stress.
- **Strength vs CMU (governing drained case, at-rest + surcharge):**
  wavy wall capacity-to-demand **C/D = 2.12** (exterior flexure), 5.98 (interior),
  **1.75** (shear) — vs the 8" CMU benchmark's **1.00 / 2.09**. Criterion "≥ CMU" met
  with ~2× the margin, on a conservative unfolded-plate model (curved-wall arch/hoop
  reserve is quantified but **not credited**).
- **Drainage is mandatory for every option:** under a full-hydrostatic
  (drainage-failure) case the wavy wall fails shear (C/D 0.95) and both CMU walls fail
  flexure (0.56 / 0.69). Perimeter drainage + engineered design per R404.1.1(a).
- **Quantities per linear foot of wall run:** wavy wall 0.333 CY concrete, 60.9 lb
  rebar, 23.9 SF formwork vs straight 8" wall (0.270 CY / 49.0 lb / 19.3 SF) → the
  wave costs **+23% concrete, +24% rebar, +24% formwork** — its real-world price.
  vs 8" grouted CMU (0.105 CY grout, 8.2 lb rebar, 731 lb/ft wall weight): the CIP
  wavy wall is far heavier but monolithic and 2× the flexural margin.

## Key assumptions & limits

- 8-ft wall, one-story house; granular backfill φ = 30°, γ = 110 pcf; at-rest K0 = 0.50;
  200 psf surcharge; footing bearing at the 2,000 psf presumptive value.
- Conservative model: wall checked as flat developed plate bending; soil arching,
  curvature stiffness benefit and soil-structure interaction **not credited**.
- **This is a study, NOT for construction.** Michigan requires a **licensed PE stamp**
  for this engineered design and a **site-specific soil report** before construction.
  Fact-checked 2026-12-13 against saved sources; every figure re-derivable from tables.

## Deliverables

- `report.pdf` — the full engineering report (mechanics, code basis, CMU benchmark,
  wavy-wall design, capacity checks, permitting). Start here.
- `report.html` — HTML source of the report (same content; PDF printed from it).
- `drawings/fig-geometry-plan.png` — G-201 plan geometry, sinusoidal vs circular-arc.
- `drawings/fig-profile-comparison.png` — profile/elevation comparison + section moduli.
- `drawings/fig-section-typical.png` — S-101 typical section: wall, cap, footing/keyway, drainage.
- `drawings/fig-plan-detail.png` — plan detail with rebar and footing layout.
- `drawings/fig-rebar-detail.png` — Grade 60 rebar detailing (verticals/horizontals/cap).
- `drawings/fig-load-diagram.png` — S-103 lateral loads + moment/shear envelopes.
- `drawings/fig-quantities.png` — S-105 material quantities: wavy vs straight vs CMU.
- `tables/*.csv` (12 files) — every computed number: geometry, CMU demands/capacity/
  prescriptive/quantities, wavy geometry/capacity/footing/top-connection/quantities.
- `../scripts/geometry.py`, `cmu_benchmark.py`, `wave_design.py`, `drawings.py`,
  `report_extras.py` — regenerate all tables and drawings; `verify_tables.py`
  re-checks report vs tables (71 checks, all pass).
