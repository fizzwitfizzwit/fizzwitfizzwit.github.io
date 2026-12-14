# Leelanau Hillside House — Supporting Design Report

Project 2026-002 · Concept/schematic design · Written 2026-12-06.
This report is the master copy of every number in the project. Citations `[n]` resolve to rows in `research/index.md`; `[W1]`/`[W2]`/`[W3]` are the supplied weather files (`inputs/weather/…726387_TMYx.2011-2025` `.epw`/`.ddy`/`.stat`); `[SG]` is the derived sun-geometry entry in `research/index.md` (`scripts/sun_geometry.py` → `notes/sun-output.txt`). Geometry values come from `design/geometry.json` (single source of truth, summary in `design/geometry-summary.txt`); energy values from `energy/results-table.csv` and `energy/run-design/summary.txt`; envelope layers from `design/geometry.json` §thermal.

## 1. Project & site

**What is being built.** An energy-efficient contemporary house for a client on a rural south-facing hillside in Leelanau County, Michigan: three bedrooms (four sleeping rooms provided), a walk-out lower level of exposed concrete masonry block (CMU) opening downhill to the south, corrugated steel siding and roof, a large south deck, and a rooftop observation deck for sunset viewing west over Lake Michigan and stargazing under dark-sky-friendly lighting. All-electric, no combustion. (Owner direction, `brief/00-common.md`.)

**Where.** A rural lot in Leelanau County on ground sloping down to the south at **1 m per 8 m ≈ 12.5 % (7.13°)** (`design/geometry.json` §site, `site.slope_per_m = 0.125`). The building's long axis runs east–west along the contour; its 12 m-deep plan is entered at grade on the sheltered north (upslope) side and walks out at grade on the south (downslope) side. Sky is open to the south and west, with a distant view toward Lake Michigan to the west (assumption A3, `design/concept.md` §12). The north side is the quiet, bermed, service side.

**Climate zone.** IECC **climate zone 6A** is the project's envelope assumption (`plan/plan.md` §1). The weather station's own ASHRAE 169-2021 classification is **5A – Cool-Humid** [W3, lines 147–148]; the conflict is recorded and the colder 6A assumption is kept, as stated in `notes/climate.md` §1.

**Weather basis.** Traverse City – Cherry Capital AP (WMO 726387), TMYx 2011–2025, latitude 44.741° N, longitude −85.583°, elevation 188 m [W1]. The site is assumed within ~25 km of the station at similar elevation (assumption A6, `design/concept.md` §12).

**Sunset and view.** On 21 December the sun sets at azimuth **236.43°** (WSW) and on 21 June at **304.72°** (NW) [SG]. The west view cone the design keeps open is therefore roughly **230°–305°**, and the rooftop deck's open side faces the 250°–280° sunset band (`design/concept.md` §2, §9).

### Client checklist — where each line is answered

Every row of the client checklist in `plan/plan.md` §2, and the section of this report that answers it:

| Row | Requirement (abridged) | Answered in |
|---|---|---|
| A1 | Contemporary, simple raw materials | §3 (three moves), §10 (four materials) |
| A2 | Walk-out exposed-CMU basement opening south | §1 (site), §4 (lower level −2.850, walk-out), §5 (CMU assembly) |
| A3 | Corrugated steel siding | §5 (rainscreen over steel), §10 |
| A4 | Corrugated steel roof | §5 (vented over-roof, 2:12 planes), §10 |
| A5 | A large deck | §4 (48 + 12 = 60 m² decks), §10 |
| A6 | Rooftop observation deck: west sunset + stargazing, safe access, guards, seating, dark-sky lighting | §4 (32 m² roof deck, +5.70, guard 1.10 m), §8 (stair access), §9 (lighting) |
| B1 | Efficient to heat **and** cool in 6A | §2 (climate basis), §6 (shading/overheating), §7 (3,948 kWh heating, 7,120 kWh cooling) |
| B2 | Passive solar on the south slope | §3 (move 1), §6 (9.9 % south glass under 0.95 m overhang) |
| B3 | Very well insulated + airtight envelope | §5 (R-48/R-34/R-22 targets, ≤0.6 ACH50), §7 (−52.6 % vs code-min; roof compliance route open — §5 note) |
| B4 | Efficient all-electric systems | §8 (heat pump, ERV, HPWH, deferred PV) |
| C1 | ~2,000 ft² (185 m²) main level + walk-out lower | §4 (117.00 m² main + 96.00 m² upper = 213 m² principal; 92.04 m² walk-out lower) |
| C2 | 3 bedrooms | §4/§3 program: four sleeping rooms + flex (concept §3); count met with one spare |
| C3 | 12.5 % south slope, open S/W sky, west lake view | §1 (above), §4 (levels stepping with grade) |
| C4 | Buildable and affordable-ish | §10 (6 m module, standard trades, cost range and levers) |
| C5 | State every assumption | §11 (assumption register) and `Assumption:` labels throughout |

## 2. Climate & sun basis

All values below are computed from the supplied weather files or from `scripts/sun_geometry.py` (pvlib 0.16.1) at 44.74° N — no web sources. Full working in `notes/climate.md`.

**Design temperatures** [W2]:

| Design day | Dry-bulb | Notes |
|---|---|---|
| Heating 99.6 % (the brief's "99 %") | **−16.9 °C** (1.6 °F) | Jan 21; daily range 0.0 K; wind 2.6 m/s from 280° |
| Heating 99 % (legacy "97.5 %") | −14.1 °C | cross-check |
| Cooling 0.4 % | **31.7 °C** DB / 21.8 °C MWB | worst-case cooling |
| Cooling 1 % | 30.0 °C DB / 21.1 °C MWB | glazing/cooling sizing basis; daily range 12.9 K |

Extreme annual values from the handbook row [W3]: −20.3 °C / +34.3 °C; the TMYx file's own recorded extremes are −17.8 °C (Jan 4) and 35.0 °C (Aug 27) [W1] (`notes/climate.md` §3).

**Degree days** [W3]: HDD 18.3 °C = **3,905 K·d/yr**, CDD = **301 K·d/yr** — a heating/cooling balance of about **13 : 1** (3,905/301 = 12.97). On the file's base-18 °C basis: 3,642 / 358 (≈10:1) [W3, lines 786–795]. The building is a heating problem with a shading exception, not a cooling problem.

**Monthly insolation.** Horizontal global horizontal irradiance (TMYx series, `notes/climate.md` §4 [W3, line 566]) ranges from **1,053 Wh/m²·day in December** to **6,672 in June**; annual totals are 1,442 kWh/m²·yr global horizontal, 1,629 direct normal, 516 diffuse horizontal [W3, lines 570–572]. Because the south façade is vertical, the number that matters for passive solar is insolation **on a vertical south surface**, derived in `notes/south-irradiance.md` (script `scripts/south_irradiance.py`, from the [W1] hourly file; method: POA = DNI·max(0,cos AOI) + DHI·0.5 + GHI·ρ_g·0.5, monthly ground albedo from [W3] lines 553–555; Assumption: isotropic diffuse and ground reflection):

| Month | Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec | Year |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South vertical kWh/m² | 42 | 66 | 75 | 73 | 72 | 66 | 67 | 70 | 67 | 52 | 44 | 27 | **722** |

The vertical-south resource is flat-ish (Dec 0.87 vs Jun 2.16 kWh/m²·day, a 2.5:1 ratio) — far less seasonal contrast than the horizontal (6.3:1), which is exactly why south glass works here: winter gets a usable share of a modest resource, and the overhang (§6) removes the summer excess.

**Noon sun altitude** [SG] (cross-checked by 90 − latitude + declination in `notes/climate.md` §7):

| Date | Solar noon altitude |
|---|---|
| 21 March (equinox) | **45.72°** |
| 21 June (summer solstice) | **68.68°** |
| 21 December (winter solstice) | **21.86°** |

**Overhang sizing — the maths, shown once** (re-derivable from [SG] altitudes and `design/geometry-summary.txt`). Model: a horizontal overhang of depth D at the head of a vertical south window 2.4 m tall; the shadow it casts down the glass at solar noon is `s = D · tan(α)`, where α is the noon altitude.

- Fully shade the whole window at 21 Jun noon: need `s ≥ 2.4 m` → `D ≥ 2.4 / tan(68.68°) = 2.4 / 2.562 = **0.94 m**`.
- Still admit 21 Dec noon sun to the window base: need `s ≤ 2.4 m` → `D ≤ 2.4 / tan(21.86°) = 2.4 / 0.401 = **5.98 m**`.
- Practical band **0.94 m ≤ D ≤ 5.98 m**. **Chosen: D = 0.95 m** (the shallow end — `design/concept.md` §5 chose it over the conventional 50 %-of-window-height rule [S11], which would give 1.20 m and shade 20 % of the glass at December noon, unacceptable at 3,905 HDD [W3]).

At D = 0.95 m: June noon shadow = 0.95 × tan(68.68°) = **2.43 m ≥ 2.40 m → 100 % of the window shaded**; December noon shadow = 0.95 × tan(21.86°) = **0.38 m → 15.9 % shaded, 84.1 % of the glass in sun** (`design/geometry-summary.txt`, `notes/climate.md` §7). March/equinox sits between: 0.95 × tan(45.72°) = 0.97 m → 40.6 % shaded.

**Wind and snow context.** Mean annual wind 2.9 m/s; the record winter gust is **13.4 m/s on 24 December** [W3, line 459]. The TMYx winter wind-direction distribution peaks from **S/SSW**, while the ASHRAE design-day pairing is −16.9 °C with wind from **280°** — both recorded, and the design shelters both sectors (`notes/climate.md` §5). Design ground snow load for Leelanau County is **60 lb/ft² (2.9 kPa)** [S26][S27]. Persistent snow cover runs December–March (mean depth 34 cm in January, max 46 cm) with surface albedo 0.41–0.46 in Jan–Feb (0.19 in Dec, 0.27 in Mar) [W3, lines 548–555].

## 3. Design concept

The design is three moves (`design/concept.md` §1, drawn in `renders/massing.png`). Each move exists because of a computed site or climate fact, not style.

**Move 1 — Cut into the hill and bury the north side.** The building is set into the 12.5 % south slope on a bench cut, with its north (upslope) wall lightly earth-bermed and its south face opened full-height to the view and the winter sun. *Reason:* the climate is heating-dominated by ~13:1 (HDD 3,905 vs CDD 301 [W3]), so the section is organised around capturing and holding December sun; measured ground temperature at 4 m depth stays 2.9–14.9 °C all year while 0.5 m ground reaches −2.9 °C in February [W3, lines 774–778], so earth on the cold windward side buys wall performance for free and costs nothing of the solar asset (the north wall is the wall daylight and gain do not care about [S10]). *Checklist:* **B2** (passive solar on the south slope), **B3** (bermed wall is part of the insulated envelope, §5), **C3** (builds with the slope, not against it).

**Move 2 — Two blocks and a glazed link, stepping down westward.** An east block (12 × 9.75 m, main level 0.000 + upper level +2.850), a 2.5 m glazed circulation link, and a west block (12 × 7.67 m) whose floor sits at −2.850 and walks out at grade on its own terrace. Floors step 2.850 m apart (one riser set of 19 × 150 mm); the cut-and-bench section into the slope keeps every level walk-out or at grade on one side, with no sunken windows anywhere. Living spaces run along the full south face of the main level (2.4 m glazed doors, winter gain, view, the deck); the quietest rooms sit inside the hill. *Reason:* the slope makes winter gain better (the 7.13° south grade depresses the visible southern horizon) and the view direction is also the late-afternoon heat direction — the 21 Jun 17:00 sun is 45.09° high at azimuth 258.43°, the 21 Dec 17:00 sun 0.32° at 236.15° [SG] — so the west end is a shaded, finned view end, not a wall of clear glass (`design/concept.md` §1). *Checklist:* **A2** (walk-out CMU lower level opening south), **B1** (the section does the summer work: shading + night purge instead of big cooling plant), **C1/C2** (program stepped into the area budget).

**Move 3 — The roof as a destination: 32 m² observation deck at +5.70.** The east block's flat top plane (ridge-free, 2:12) carries a 4.0 × 8.0 m observation deck at its west end, open side facing the 250°–280° sunset band, reached by the interior stair continuing to a landing — no ladder, no hatch, so winter use costs no conditioned air — with a 1.10 m guard on a curb, seating, and shielded warm switchable lighting for stargazing (§9). A 34 m² PV array sits east of the deck on the same plane, kept out of the view. *Reason:* the brief's rooftop deck for sunset over Lake Michigan and stargazing (A6), and the west sky is the project's darkest-sky asset (Sleeping Bear Dunes NLS in Leelanau County [S46]; distance to the assumed parcel unconfirmed — site coordinates are not yet fixed). *Checklist:* **A6** (all of it), **C4** (the deck is a walking surface on a roof plane that already exists; no new structure over the hill).

The material palette that carries the three moves is deliberately short — exposed CMU, corrugated steel, glass, timber (§10) — which is the "simple, raw materials" requirement **A1** made concrete: every joint is a real junction rather than a cover strip (`design/concept.md` §7).

## 4. Geometry & areas

Single source of truth: `design/geometry.json`, verified by `design/check_geometry.py` (all checks passed, exit 0); values below are from `design/geometry-summary.txt` unless marked otherwise. Building box: **22.17 m (E–W) × 12.00 m (N–S)**; floor-to-floor **2.850 m**; enclosed volume **912.1 m³**.

**Levels and conditioned area**

| Level | Floor z (m) | Area (m²) | Role |
|---|---|---|---|
| Lower (walk-out) | −2.850 | **92.04** | 2 bedrooms, bath, flex, plant/storage |
| Main / entry | ±0.000 | **117.00** | living, kitchen/dining, study nook, entry, utility |
| Upper | +2.850 | **96.00** | 2 bedrooms, bath, laundry |
| Link (circulation, excluded from conditioned total) | ±0.000 | 15.00 | glazed spine + stairs |
| **Total conditioned floor area** | | **305.04** | used by the energy model (`energy/run-design/summary.txt`) |

The concept's "311 m² gross" (`design/concept.md` §3) is this 305.04 m² plus a 6 m² lowered study nest inside the main level; this report uses **305.04 m²** everywhere as *the* conditioned area. Principal living (main + upper) = 213.00 m² (2,293 ft²), over the ~185 m² / 2,000 ft² ask of checklist **C1** (interpretation registered as assumption A18); four sleeping rooms satisfy **C2** (3 bedrooms) with one spare.

**Facades, glazing and window-to-wall ratios** (from `design/geometry-summary.txt`; "% of floor" uses 305.04 m²)

| Facade | Wall m² | Glass m² | WWR % of facade |
|---|---|---|---|
| lower-south (CMU) | 21.86 | 10.08 (S3, 4.2×2.4) | 46.1 |
| main-south | 68.40 | 20.16 (S1, 8.4×2.4) | 29.5 |
| **South total** | **90.26** | **30.24** | **33.5** |
| link-west | 17.10 | 14.40 (finned view band) | 84.2 |
| **West total** | **74.10** | **14.40** | **19.4** |
| north total | 90.26 | 9.00 (punched) | 10.0 |
| east total | 112.58 | 5.76 (punched) | 5.1 |
| **Total glazing** | | **59.40** | 19.5 % of floor area |

South glazing as % of conditioned floor area: 30.24 / 305.04 = **9.9 %** — below the ~12 % direct-gain cap for a heating-dominant climate [S10, which gives the cap, not a lower bound] and above the 5–7 % sun-tempering band (`notes/research-notes.md`, passive solar). West 4.7 %, north 3.0 %, east 1.9 % of floor area. The west band's 84 % WWR is deliberate: it is the view wall, filtered by vertical fins (§6) and low-SHGC glass (§5).

**Window specification** (`design/geometry.json`, concept §5.2; code basis [S13][S20][S21]): south **U-0.30 / SHGC 0.50** — the CZ6 prescriptive path requires fenestration U ≤ 0.30 and sets **no** SHGC limit (SHGC 0.40 applies at CZ5 and below [S13, Table N1102.1.3]), so the high-gain pairing is code-compliant while collecting aggressive winter sun; north and east **U-0.22 / SHGC 0.40**; west **U-0.22 / SHGC 0.30**. Triple-glazed with warm-edge spacers and thermally broken frames (product specification); whole-window U rating and warm-edge condensation control per [S21].

**Roof and decks** (`design/geometry.json`): flat, ridge-free, pitch **2:12 = 9.46°**, corrugated steel; total roof area **209.04 m²** (east top plane at +5.70: 117.00 m²; west plane at ±0.000: 92.04 m²). **South overhang depth D = 0.95 m** on both south facades (blade at window head, doubling as rainscreen head flashing). **Guards 1.10 m** on all three decks. Decks: **large deck 48.0 m²** (4.0 × 12.0 m at z −0.19, on the west roof plane), **terrace step 12.0 m²** (4.0 × 3.0 at z −0.38, cantilevered on 4 point foundations at 1.4 m depth, below the 1.07 m frost line), **roof deck 32.0 m²** (4.0 × 8.0 at +5.70). **Total deck area 92.0 m²** — 60 m² of main-level deck (checklist **A5**) plus the 32 m² observation deck (**A6**).

## 5. Envelope

Assembly layers, thicknesses and per-layer RSI are from `design/geometry.json` §thermal (drawn in `renders/envelope-diagram.png`). Each assembly's **target** is the whole-assembly value including framing bridging — not a plain sum of layers. RSI is m²·K/W; IP R-values in parentheses (SI = IP × 0.1761).

**Above-grade walls (steel-framed), target RSI 6.0 (R-34), U-0.17 W/m²·K; code CZ6 wall options: R-30 cavity, or R-20+5ci, or R-13+10ci, or R-20ci continuous [S13, Table N1102.1.3] — the R-37 continuous layer meets every ci option**

| Layer (warm → cold) | Thickness | RSI |
|---|---|---|
| Gypsum | 13 mm | 0.07 |
| Air-barrier service layer | — | 0.10 |
| Stud cavity, dense-pack cellulose (framing fraction ≤ 25 %) | 165 mm | 3.3 |
| Taped sheathing = air layer | — | 0.17 |
| Graphite EPS (R-37) | 150 mm | 6.5 |
| Ventilated rainscreen cavity | 20 mm | 0.15 |
| Corrugated steel cladding | 0.7 mm | 0.0 |

**Bermed / below-grade walls (8-in CMU), target RSI 3.9 (R-22); code min R-15ci [S13]**

| Layer | Thickness | RSI |
|---|---|---|
| CMU 8-in, partially grouted at junctions only, exposed inside and at the walk-out face | 203 mm | 1.0 |
| Capillary break at footing | — | 0 |
| XPS below grade (100–150 mm, rated for permanent soil contact) | 100 mm | 3.5 |
| Protection board + drainage mat | 25 mm | 0.10 |

Bare 8-in CMU is only about R-4.2 IP by itself, and its webs are thermal bridges — insulation must be continuous on the exterior face [S12]. Code accepts mass wall at R-15 (R-20 where more than half the insulation is on the interior of the mass wall) [S13, CZ6 row]; this design's continuous exterior layer beats that and puts the block on the warm side, which is also the moisture-correct order below grade [S15].

**Roof (all planes), target RSI 8.5 (R-48); code CZ6 ceiling minimum R-60 [S13] — see the compliance note below the table**

| Layer | Thickness | RSI |
|---|---|---|
| Gypsum | 13 mm | 0.07 |
| Air layer | — | 0.17 |
| Polyiso above the deck (R-45) | 200 mm | 7.9 |
| Ventilated over-roof: 2 in cross-laid 1-in battens | 50 mm | 0.30 |
| Deck + underlayment + ice barrier | 20 mm | 0.10 |
| Corrugated metal roof | 0.7 mm | 0.0 |

The ventilated over-roof above the insulation is the ice-dam answer: ice dams are likely above 30 lb/ft² of snow and prevalent above 60 lb/ft², and snow self-insulates at R-1 to R-2 per inch, so a warm deck under deep snow melts from underneath and refreezes at the eaves [S19]; the recipe for compact roofs over 60 lb/ft² is ventilation above the deck [S19]. All planes are set at 2:12 so either panel system is code-legal (lapped corrugated needs 3:12 without lap sealant, 1/2:12 with; standing seam 1/4:12) [S17]; ice-barrier underlayment runs 24 in inside the **exterior** wall line where eave ice backup has been experienced per Table R301.2 [S17]; Michigan's January average ≤ 25 °F additionally drives solid-cemented valley underlayment below 7:12 [S17].

**Roof code-compliance note (stage 13).** The CZ6 prescriptive ceiling minimum is **R-60**, and N1102.2.1 permits R-49 over 100 % of the ceiling where it extends over the wall top plate [S13]. The design's roof insulation is **R-45** (assembly R-48), below both — and PNNL's ice-dam guidance asks compact roofs in >60 lb/ft² ground-snow regions to exceed R-60 [S19]. The roof compliance route (Total UA alternative N1102.1.5, or added roof insulation) is therefore an **open item for design development**, flagged here rather than claimed as code-passing.

**Slab (lower level), target RSI 2.6 (R-15) under slab; code min 10ci down 4 ft [S13]**

| Layer | Thickness | RSI |
|---|---|---|
| EPS under slab (R-15) | 150 mm | 2.6 |
| Reinforced concrete slab | 150 mm | 0.13 |
| Perimeter edge insulation (R-10 down 4 ft at the exposed edge; 150 mm to frost depth at the walk-out face) | 50 mm | 1.77 |

**Airtightness target: ≤ 0.6 ACH50** (`design/geometry.json` §thermal `ach50`; the Passivhaus Trust blower-door limit n50 ≤ 0.6 h⁻¹ ≈ this scale [S14]), with the continuous air layer on the warm side of every assembly: taped/fluid-applied sheathing in the framed walls, sealed CMU face with grouted joints below grade, roof air layer continuous with the wall layer at every junction [S14][S18]. For metal cladding the air layer is placed on the warm side (a cold-climate design principle; the saved [S18] text supports the drained + back-ventilated cavity and the air-barrier recommendation, not this placement rule explicitly).

**Thermal-bridge control.** Framing fraction capped at 25 % in walls so the whole-wall value does not collapse toward the cavity value (a design rule adopted here — no saved source states a 25 % figure); CMU grout limited to load-bearing junctions, with one-web units elsewhere, since the CMU webs act as thermal bridges [S12]; every shell penetration (slab edge, frame connections, window edges, link roof) detailed so the insulation plane stays continuous outside the structure.

**CMU walk-out — moisture and frost.** Water, not vapor, is the governing below-grade risk [S15][S16]. The fixed detailing order: gutters and grading keep water off the wall; drainage mat against the XPS carries water to a perimeter drain located **outside** the footing; crushed stone under the slab ties into that drain; a capillary break sits on top of the footing [S16]. **No interior vapor barrier is permitted against a below-grade wall** — interior poly over a leaking wall traps liquid water [S15]. Exterior insulation runs the **full wall height**, because full-height exterior insulation delivers ~70 % reduction in basement heat loss versus ~50 % from the upper half alone [S15]. Frost depth 42 in / 1.07 m sets the footing, dry-well and deck-post depth [S26][A14]; XPS below that depth is rated for permanent soil contact.

**Rainscreen and ventilated roof deck.** The corrugated steel hangs on a drained **and** back-ventilated cavity [S18] — rain that gets past the panels drains down the back and exits at the bottom vent; the cavity is detailed open at top and bottom with capillary breaks at head and sill (design detailing — beyond the saved [S18] text). For metal cladding the air barrier is placed on the **warm side** (cold-climate design principle); [S18] supports the drained + back-ventilated cavity definition and that an air barrier is "always recommended, or required by code" where interior and exterior space are separated. Both walking decks sit on adjustable pedestals over the waterproofing so the drainage plane stays continuous and nothing penetrates the membrane [S37][S38].

## 6. Passive solar, shading & overheating

**The passive-solar aperture.** South glazing is **30.24 m² = 9.9 %** of the 305.04 m² conditioned floor (§4) — below the ~12 % direct-gain cap [S10], sized to collect December sun (noon altitude 21.86° [SG]) onto the mass floor of the lower level and the main-level slab.

**Shading result at the three dates** (overhang D = 0.95 m at the head of each 2.4 m south window; method `s = D·tan α` shown in §2; altitudes [SG]; shadow depths verified in `design/geometry-summary.txt`):

| Date | Noon altitude | Shadow down the glass | Fraction of window shaded |
|---|---|---|---|
| 21 March | 45.72° | 0.97 m | 40.6 % |
| 21 June | 68.68° | 2.43 m | **100 %** (shadow ≥ full 2.40 m height) |
| 21 December | 21.86° | 0.38 m | **15.9 %** → 84.1 % of the glass in low winter sun |

The 21 Jun 17:00 low-west sun (45.09° at 258.43° [SG]) is handled on the west band by **vertical fins** — 150 mm deep steel fins at 600 mm centres over the 6.0 m link glazing, plus U-0.22/SHGC-0.30 glass (§4) — because west sun is the hard case for fixed horizontal shading: [S11] advises avoiding or fully shading west glazing, and [S20] gives west fenestration "low SHGC (or shaded)". The fins are **not modelled** in EnergyPlus (simplification 5, `energy/results.md`), so the modelled west cooling peak is conservative.

**Overheating indicator, stated honestly.** From `energy/run-design/summary.txt`: hours of zone-mean air above 25 °C = **0** and above 26 °C = **0** in all four zones. That zero is **structural, not a comfort result**: the model uses `ZoneHVAC:IdealLoadsAirSystem`, which clamps zone temperature to the 20/25 °C setpoints, so the exceedance counter cannot rise (`energy/results.md`, simplification 2). The honest summer signals from the same run are the **cooling energy, 7,120 kWh/yr (23.34 kWh/m²·yr)**, and the **peak cooling rate, 6.74 kW**, whose governing hour is 19 Sep 15:00 on the west link band — low west sun, fins unmodelled (`energy/results.md`). A free-running or night-purge exceedance study would need a different model; none was run.

**Natural ventilation strategy.** The climate does most of the summer work: the summer daily temperature swing is 12.9 K [W2], hot runs are short (957 h/yr above 23 °C counted from the 8,760 hourly records of [W1], longest unbroken run 40 h — `design/concept.md` §11.1 hot-hour audit), and only 145 h pair >23 °C with **dew point** >21 °C (the EPW carries dry-bulb and dew-point columns, not wet-bulb; stage-13 recompute confirms 145 h / 34 h on the dew-point basis). The design therefore relies on **night purge** — operable south and link glazing opened after hot afternoons, with the bermed lower level and CMU mass buffering the phase shift — plus the ERV's afternoon summer running, and carries **no dedicated cooling plant** beyond the heat pump's own cooling mode (`design/concept.md` §11.5). This is a strategy claim about the built house; the ideal-loads model cannot confirm or refute it (§7 simplifications).

**Thermal-mass shortfall, recorded.** The passive-solar rules ask for internal mass of about 6× the direct-gain glass area [S10]; this design provides roughly 2.4× because the required view glazing is large relative to the exposed mass the massing can carry (`design/concept.md` §6.4). Mitigations carried forward: night interior shading on the south wall, ERV running in summer afternoons, and the main-level floor finish decision (exposed polished concrete = mass vs finished = less mass) left to construction documents. This is the design's main passive-solar risk, deliberately accepted rather than hidden.

## 7. Energy model & variants

**Inputs and method.** Model built by `energy/make_idf.py` **from `design/geometry.json`** (single source of truth), run on EnergyPlus 26.2 against the supplied EPW [W1], full-year RunPeriod. One zone per level (LOWER, MAIN, UPPER, LINK), conditioned area **305.04 m²**. Setpoints 20 °C heating / 25 °C cooling via `ZoneHVAC:IdealLoadsAirSystem` — reported energies are **delivered** heat (what must be given to / removed from the house), to be converted to electricity with the heat-pump COP (§8). Ventilation identical in all runs: ducted balanced ERV, sensible recovery 0.75, outdoor air 35 L/s (0.14 ACH) split by floor area. Infiltration modelled as a constant natural ACH = ACH50 ÷ 20: design variant 0.6 ACH50 → 0.03 ACH; code variant 3 ACH50 → 0.15 ACH (*the 3 ACH50 is the 2021 Michigan Residential Code prescriptive leakage limit for climate zones 3–8 [S13, N1102.4.1.3]; the ACH50 ÷ 20 conversion and the 0.6 ACH50 design target — [S14]-derived — are studio assumptions*). Every run's `eplusout.err`: 0 Severe, 0 Fatal. Extraction: `scripts/collect_variants.py` → `energy/results-table.csv`.

**Results table** (reproduced from `energy/results-table.csv`):

| Variant | Run dir | Heating kWh/yr | Cooling kWh/yr | Peak heat kW | Peak cool kW | Heat kWh/m²·yr | Cool kWh/m²·yr | h>25 °C |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| **design** | `run-design/` | **3,948** | **7,120** | **3.58** | **6.74** | **12.94** | 23.34 | 0* |
| code | `run-code/` | 8,331 | 5,926 | 5.26 | 6.92 | 27.31 | 19.43 | 0* |
| deep-overhang (×1.3 → 1.24 m) | `run-deep-overhang/` | 3,949 | 7,118 | 3.58 | 6.74 | 12.95 | 23.34 | 0* |
| shallow-overhang (×0.7 → 0.67 m) | `run-shallow-overhang/` | 3,946 | 7,123 | 3.58 | 6.74 | 12.94 | 23.35 | 0* |
| less-glazing (×0.75) | `run-less-glazing/` | 4,913 | 4,742 | 3.58 | 4.94 | 16.11 | 15.55 | 0* |
| more-glazing (×1.25, clamped) | `run-more-glazing/` | 3,200 | 9,100 | 3.57 | 8.29 | 10.49 | 29.83 | 0* |

\* Zero by construction — ideal loads clamp zone temperature (§6).

**Design vs IECC code-minimum, with the arithmetic shown.** The code variant is an IECC 2021 CZ6A code-minimum envelope of the same shape — Table N1102.1.3 CZ6 values [S13]: wall "13 & 10ci" (the as-built dense-pack cellulose cavity kept, continuous layer cut to R-10ci), ceiling R-60, bermed wall R-15ci, slab as designed (meets "10ci, 4 ft"), fenestration U-0.30 (CZ6 sets no SHGC limit; a uniform SHGC 0.40 is modelled as a conservative baseline) — plus 3 ACH50 infiltration [S13, N1102.4.1.3]. *Stage-13 note: the stage-7 code run used continuous layers below every CZ6 option and was rebuilt and re-simulated; the superseded numbers (12,041 / 5,008 kWh, peaks 6.53 / 6.86 kW) are kept in `energy/results.md` for the audit trail.*

- Heating saved: 8,331 − 3,948 = **4,383 kWh/yr**; 4,383 / 8,331 = **52.6 % reduction**.
- Heating intensity: 27.31 → 12.94 kWh/m²·yr. At the Passivhaus heating-demand limit of 15 kWh/m²·yr [S14], the design variant sits **under** the limit in a 6A climate; the code-minimum house sits at 1.8× it.
- Peak heating headroom: 5.26 kW (code) vs **3.58 kW** (design) — code-minimum needs a bigger heat pump for the same house.
- Cooling is *higher* in the design variant: 7,120 vs 5,926 kWh/yr = (7,120 − 5,926)/5,926 = **+20.1 %**, because the tight, high-gain envelope trades winter loss for smaller summer solar gains. In a 13:1 heating-dominated climate [W3] that is the right trade; the summer excess is shading-and-fins territory (§6), not a cooling-plant problem.
- At a seasonal COP of ~2.5–3.0 (§8), the 4,383 kWh of saved delivered heat is roughly **1,500–1,800 kWh/yr less electricity** (`energy/results.md`).

**Variant lessons.** Envelope insulation + airtightness is the dominant lever (−4,383 kWh vs code-min); glazing area is second-order but real (−25 % glazing costs +965 kWh heating and saves 2,378 kWh cooling; +25 % saves 748 kWh heating but adds 1,980 kWh cooling and raises the cooling peak to 8.29 kW); overhang depth ±30 % moves annual totals by ≤3 kWh (noise) — the 0.95 m design is confirmed, with the caveat that the modelled summer peak is driven by the **west** band whose fins are not modelled (`energy/results.md`). No variant says the geometry should change; `design/geometry.json` stands as final.

**Model simplifications, stated honestly** (items 1–10 from `energy/results.md` §"Model simplifications" and `energy/runlog.md`; item 11 from `design/concept.md` §11.1):

1. One zone per level (4 zones); no interior partitions or inter-zone air movement.
2. Ideal loads with fixed 20/25 °C setpoints — delivered energy, not electricity; no part-load matching, no capacity-class curves, no defrost cycle, no backup-heat strategy; the >25 °C counter is 0 by construction.
3. No thermal-mass dynamics beyond the surface constructions; no furniture mass.
4. No tree or neighbour shading; deck/roof-deck shading not modelled (decks sit on roofs, do not shade south glass).
5. Link vertical fins not modelled → west cooling peak conservative; deck door and stair bulkhead not modelled.
6. ERV modelled as outdoor-air flow + sensible recovery 0.75 only — no fans, defrost or latent recovery.
7. Infiltration constant at ACH50 ÷ 20 (stated assumption above).
8. Humidity not modelled; no latent cooling detail.
9. Below-grade north window N5 dropped (not allowed on Ground surfaces); the unconditioned void strip above the main south band not modelled; LINK roof modelled opaque.
10. No PV in the baseline (`no-pv` ≡ `design` by construction); PV belongs to the systems decision, not the envelope comparison.
11. Duct losses: ducts assumed to run entirely inside the conditioned volume (concept §11.1), so no duct-loss term appears.

## 8. Systems

All-electric, per checklist **B4**: one ducted cold-climate air-source heat pump, one ducted balanced ERV, one heat-pump water heater inside the envelope, and a deferred PV array. No combustion, no flue, no fuel delivery (`design/concept.md` §11).

**Heat-pump sizing, derived in the open** (basis: `energy/results.md` §"Recommended heat-pump capacity", `energy/run-design/summary.txt`):

1. Simulated TMY-year **peak heating rate: 3.58 kW** (11 Jan, outdoor −10.6 °C).
2. The TMY does not contain the full 99.6 % design day of **−16.9 °C** [W2]. Scale by the temperature difference: (20 − (−16.9)) / (20 − (−10.6)) = 36.9 / 30.6 = 1.21 → **3.58 × 1.21 ≈ 4.3 kW at the design day**. (The coldest actual TMY day, 4 Jan at −17.8 °C, reaches 3.12 kW in-model; TMY years smooth extremes, so the ΔT-scaled 4.3 kW is the honest design load.)
3. Add a ~20 % selection margin → the unit must deliver **≈ 5–5.5 kW (17,000–19,000 BTU/h) at −16.9 °C outdoor**.
4. Cold-climate capacity **derates** with outdoor temperature, so the selection is made from the manufacturer's capacity table at −15 °C, not the nameplate: typically a **nominal 7–9 kW (24–30 kBtu/h, ~2–3 ton) unit** whose tabled capacity at −15 °C is ≥ 5 kW.
5. Specification bars [S24]: **COP ≥ 1.75 at −15 °C (5 °F) at maximum-capacity operation**, **HSPF2 ≥ 8.5** ducted (SEER2 ≥ 15), chosen from the NEEP Cold Climate list; base-pan heaters penalized. Keep a small deliberate backup (~1–2 kW, a design choice) with a crossover setpoint around −12 to −15 °C rather than letting the unit sag into low-COP operation — the band the Minnesota field study documents: its homes set changeover at 10 °F (−12 °C), one at 5 °F (−15 °C), and field COPs stayed > 1.5 [S25].
6. Annual electricity, derived (not simulated): 3,948 kWh delivered heating ÷ seasonal COP 2.5–3.0 → **≈ 1,300–1,600 kWh/yr**; 7,120 kWh cooling ÷ EER 2.6–3.0 → ≈ 2,400–2,800 kWh/yr; plus fans and domestic electricity.

**Not modelled, said plainly:** no part-load matching, no capacity-class curves, no defrost cycle, no duct losses (ducts assumed inside the conditioned volume), no backup-heat strategy simulated. The recommendation is a *selection envelope*; final sizing belongs to the mechanical engineer against the 4.3 kW design load and the chosen unit's cold-temperature capacity table.

**Ventilation.** Ducted balanced ERV, counterflow plate, modelled at **35 L/s outdoor air (0.14 ACH)** split by floor area, **sensible recovery 0.75** (`design/geometry.json` §thermal). Code basis: Michigan 2021 IRC M1505, whole-house rate from Table M1505.4.3(1) by floor-area band × bedroom count — the 75–90 cfm (35–42 L/s) class for this house, with the balanced-system rate credit; local exhaust kitchen 100 cfm intermittent / 25 continuous, baths 50/20, ducted outside [S41]. The model's ventilation accounting (`energy/run-design/summary.txt`): OA full load 2,164 kWh/yr, ERV recovered 1,805 kWh, net 358 kWh. Equipment spec: project-specified **SRE ≥ 70–75 % at 0 °F** (`design/geometry.json` §thermal), with certification per AHRI 1060/1061 and HVI — whose SRE tests run at 0 °C and −25 °C [S31][S32]; frost is the real risk at −16.9 °C design — demand-based control with defrost, indoor RH held ≤ 40–45 % in deep winter (wheel frost thresholds −26 °C at 20 % RH, −19 °C at 30 %, −15 °C at 40 %, at 70 °F / 21 °C indoor [S30]; plate-ERV test point 0 °C outdoor / 22 °C / 40 % RH, and the documented frozen-core case ran indoor RH far above 50 % [S31]), and expect as-operated RERh ≈ 30–40 W/W against a certified 110 W/W at −29 °C and a Minnesota fleet average ≈ 35 W/W [S33]. Fan power and defrost are not modelled (simplification 6).

**Distribution.** Conventional ducted air distribution with **all duct runs inside the conditioned envelope** (the §6 box already wraps the lower level; no unconditioned attic or crawl), one damper splitting east and west blocks (`design/concept.md` §11.1). The plan's "VentilatedSlab-free approach" was taken: **no radiant/ventilated slab is modelled or built** — the lower-level slab is the insulated concrete slab of §5. Condensate runs inside the envelope to a proper drain; the outdoor unit sits on the north/NE side, clear of the snow-drift deposition against the east block's west face (assumption A12).

**Domestic hot water.** Heat-pump water heater **inside the conditioned lower level**: integrated **UEF ≥ 3.30**, first-hour recovery ≥ 45 gal/h, ≥ 6-year sealed-system warranty [S29]; ~70 % less water-heating energy than a standard electric tank, ≈ $550/yr and > $5,600 lifetime for a household of four [S28]. Inside the envelope, its rejected cold is a genuine summer cooling contribution to the coolest, least-glazed part of the house, and its intake air is already conditioned (`design/concept.md` §11.3).

**PV (deferred).** **34 m²** array on the east/central part of the top plane at +5.70, low ballasted **south tilt 10°**, 1.0 m maintenance walk, kept east of the rooftop deck so the sunset view never crosses modules (assumption A11; plane, ballast, walk and conduit built now, panels bought later). **Estimated output, method shown:** nameplate ≈ array area × module power density; the concept's allocation of **≈ 7–8 kW from 34 m²** implies 206–235 W/m², consistent with current commercial module classes (*Assumption: module power density per `design/concept.md` §9/A11 — panel data not yet selected*). **Annual generation is not simulated** (simplification 10: no PV in the baseline) and no site yield factor exists in the saved sources, so no annual kWh figure is claimed here; interconnect and yield belong to the systems design stage when panels are chosen. Electrical provision is non-deferrable: 200 A service with reserved PV backfeed space, dedicated HPWH circuit, headroom for ERV and backup coil (`design/concept.md` §11.4).

**Controls.** Deliberately simple: one thermostat for the air handler with demand-based ventilation control (ERV frost logic + winter RH ≤ 40–45 %), night setback on the heat pump, no complex zoning — the envelope and shading do the behavioural work (§6). Rooftop-deck interior light treated as an interior source with a curfew (assumption A10, §9).

## 9. Dark-sky & site lighting

**What the guidance requires** (each requirement cited; full working in `notes/dark-sky.md`):

- **Full cut-off / fully shielded:** 0 % uplight and at most 10 % of output in the glare zone (80°–90° from nadir) [S35]; home-assessment plain language: light directed downward, no higher than 80° from nadir — "light needs shield and timer" [S40].
- **Warm colour:** 2700 K recommended as "most night-friendly"; 3000 K acceptable only with shielding; 5000 K discouraged [S40]. Cool white LED carries up to 10× the glare impact of amber light and drives insect attraction [S35]; the ideal is amber-filtered ~1900 K [S35].
- **Low lumen budgets:** paths ≤ 300 lm; general path/garage fixtures 300–800 lm is enough [S40].
- **Control, not continuous burn:** timers/motion; lights off when not needed [S40] — the brief's "switchable" requirement.
- **Local context:** no dark-sky ordinance currently binds Leelanau County (DarkSky International's Michigan database page as saved lists five Dark Sky Approved Policy entries — e.g. Milford Charter Township Ordinance 231-169 — none in Leelanau/Traverse City; the Bay Harbor designation could not be confirmed) [S50]; but the 13-member Leelanau Dark Sky Committee is active [S48] and Sleeping Bear Dunes NLS, in the same county, markets natural darkness as "quickly becoming a rare sight" [S46] (distance to the assumed parcel to be confirmed once site coordinates exist). FCO + 2700 K now is future-proofing at near-zero cost [S40][S35].

**This design's answer** (fixture schedule as rendered in `model/render.py` NIGHT block; `notes/dark-sky.md`): **thirteen fixtures, every one 2700 K**, with a scripted DARKSKY check that fails the render run if any source emits above horizontal:

| Fixtures | What | Power | Aim / mounting |
|---|---|---|---|
| 4 emissive cards (`fx_glow_*`) | interior glow seen through the glazing (main south, link west, lower south, door) | radiance 3.5–6.0 | horizontal normals — light leaves through the glass only |
| 3 area lights inside the envelope (`fx_spill_*`) | warm spill through the glass | 45 / 30 / 12 W | normalised direction z −0.45…−0.62 (down-and-out; the render script asserts nothing aims above horizontal) |
| 3 hooded bollards on the roof observation deck | deck-edge safety light | 15 W each | straight down, recessed under a visible hood; posts 0.95 m, emitter 60 mm below the hood lip |
| 3 hooded bollards along the main deck | same | 15 W each | straight down, hooded |

No floodlights, no façade wash, no upward-facing source anywhere. The six hooded bollards are specified at 15 W each — a low-output, downward-only class; their lumen output is to be confirmed against the ≤300 lm path guidance at fixture selection [S40] — the decks are lit for safety at the step edges, not for visibility.

**Switching (checklist A6, "switchable").** Deck and path fixtures are on a separate switched circuit from the interior lighting, so the observation deck can be dark for stargazing while the house glows; interior light toward the north night view carries a curfew (assumption A10). Seating on the roof deck faces the 250°–280° sunset band (§3, move 3); dark adaptation — shielded, warm, dim light keeping night vision intact — is the user-facing payoff for the west view over Lake Michigan.

**Proof in the renders.** `renders/04-roof-deck-dusk.png`: warm interior/door light spills across the deck boards, the three roof bollards read as shielded pools, west sky still readable with first stars (measured sky mean luminance 42/255, deck 83/255, 0.00 % blown pixels). `renders/05-night-stars.png`: house glowing from within against a sky that reads as the subject (mean 5/255, 400+ isolated star pixels, no light dome over the house, 0.00 % blown pixels) (`notes/dark-sky.md`).

## 10. Materials, durability & cost

**The four materials** (`design/concept.md` §7; swatches in `renders/materials-board.png`), each used where its own behaviour is the reason it is there:

- **Exposed CMU — the part in the ground.** Retains the cut, carries the berm's earth pressure, forms the thermal mass of the cool core; left raw inside and at the walk-out face. Durability rests on the water-management order of §5 (drainage mat, perimeter drain outside the footing, capillary break, no interior vapor barrier [S15][S16]) and on grout only at load-bearing junctions [S12]. Maintenance: essentially none — block, formed coping at grade so the insulation edge is never exposed to impact or UV.
- **Corrugated steel — the box above ground.** Vertical ribs on a drained, back-ventilated rainscreen over a taped air barrier [S18]; the same panel system wraps wall and roof planes, so one trade does both and the box reads as one wrapped object. Durability: ≥ 0.019-in (No. 26 galvanized) class metal, lap-sealed at 2:12 with the code-legal slope, ice barrier 24 in inside the exterior wall line [S17]; dissimilar-metal isolation at the aluminium window frames. Maintenance: none planned beyond gutter/drain clearance; it weathers, it does not peel.
- **Glass — only where it earns its place.** South glass is a gain device (9.9 % of floor, §4/§6), west glass a filtered view device, north glass small daylight. Whole-window U rated, warm-edge spacers, thermally broken frames [S21]; warm-edge glass significantly reduces interior-surface condensation [S21].
- **Timber — the decks and the inside of the glass.** Pressure-treated frames on point foundations below the 1.07 m frost line [S26][A14], milled deck surface on adjustable pedestals over the waterproofing so nothing penetrates the membrane and the membrane stays inspectable [S37][S38]; posts isolated from the deck surface so timber does not hold moisture against framing. Maintenance: the one periodic item — oiling or accepting the silver, and pedestal/deck-board checks.

**Lake Michigan hillside exposure.** *Wind:* record winter gust **13.4 m/s on 24 Dec** [W3, line 459]; the TMYx winter direction peaks S/SSW and the design-day pairing is −16.9 °C from 280° [W2][W3] — the solar façade and the worst wind share a sector, which is why the plan is pushed into the hill and the west end carries a solid finned screen (§3). *Snow:* design ground snow load **60 lb/ft² (2.9 kPa)** for Leelanau County [S26][S27]; persistent Dec–Mar cover (Jan mean 34 cm, max 46 cm) with albedo 0.41–0.46 in Jan–Feb [W3]; the stepped massing drifts snow against the east block's west face (assumption A12 — engineer to confirm the drift case); decks are cleared north, never toward the glass or the path. *Ice:* ice dams likely above 30 lb/ft² and prevalent above 60 lb/ft² [S19] — answered by the vented over-roof above the insulation and the 24-in ice barrier (§5), with overflow drains sized for rain-on-snow (assumption A13). *Freeze–thaw:* 0.5 m ground reaches −2.9 °C in February while 4 m ground stays 2.9–14.9 °C [W3]; frost depth 42 in / 1.07 m governs footings, dry wells and deck posts [S26][A14], and the bermed north wall sits where the ground is mildest.

**Order-of-magnitude cost.** Northern-Michigan custom-quality benchmark: **$275–$400+/ft² = $2,960–$4,300+/m²** of finished area [S49]. At this house's 305.04 m² conditioned area: 305.04 × $2,960 ≈ **$0.90 M** to 305.04 × $4,300 ≈ **$1.31 M**. *Caveat: not a quotation — order-of-magnitude, 2026 US dollars, region-adjusted from a 2025 northern-Michigan custom-home benchmark [S49]; site work, well/septic and hillside structure are outside the band.* The performance premium itself is modest: US single-family passive-house premiums run **3–5 %** (Passive House Canada single-family study: 2–7 %, incremental $20–25 k) [S52], and Phius cost data shows experienced teams bringing certified projects to or near conventional cost [S51]. The further claim that the premium shrinks when targets are fixed at schematic design and trades are not overlapped is a studio synthesis (`design/concept.md` §10), not a sourced number.

**What drives the range** (`design/concept.md` §10.3, in order of size):

1. **Floor area, first.** At the benchmark rate, every 10 m² added costs **$30–43 k** (10 × $2,960–4,300). The program is held at 305.04 m² conditioned inside a 209 m² footprint for this reason.
2. **How deep we dig.** The walk-out west block turns a full basement into one bermed face — about 34 m² of below-grade wall instead of ~110 m²; below-grade work costs roughly twice above-grade (assumption A15: $250–400/m²), so the bermed box is worth roughly **$19–30 k** avoided.
3. **Glass.** 59.40 m² of cold-climate-performance windows is a real line item; if the budget tightens, trim **west and north first** (assumption A16, ≈13 m² at 19.5 % → 15 % of floor), because the 30.24 m² of south glass is doing heating work (§7: +25 % glazing run confirms south glass is a net heating asset).
4. **Deferrable:** the PV array is the one package that can be postponed without re-doing the roof — plane, ballast, walk and conduit built now, panels bought later (A11).

**Buildability (checklist C4).** 6 m + 6 m clear spans on stock 20-ft members, 12 m width, 2.85 m level spacing matching the slope's fall, CMU in standard coursing, engineered-joist bays at 60 lb/ft² — no crane, no welded frame, no exotic system; two crews (mason, then framer/roofer) in an inspectable sequence (`design/concept.md` §10.2).

## 11. Risks, open questions & assumptions

**What is unproven (and how it gets proven).** The full assumption register is `design/concept.md` §12 (A1–A26) plus `notes/site.md` §7 (A1–A8); every assumption this report adds is labelled `Assumption:` inline. The ones that could change the design:

- **Zoning and shoreline (A22)** — the biggest single risk: a shoreline/dune setback or height cap could move the building or remove the rooftop deck (A6). Zoning pre-application is the highest-value action before design development.
- **Ground (A19–A21)** — continuous uniform slope, ordinary bearing without bedrock in excavation depth, and a water table below the slab and dry wells year-round. Geotech borings are the cheapest way to kill this risk; a high water table would push the lower level toward a tanked box (~2× below-grade cost).
- **Daylight depth (A25)** — the 12 m plan depth asks a 2.4 m window-head to light a 5.7 m core (2.4× penetration, past the usual 1.0–2.0× rule); unmodelled here, to be checked with an illuminance grid; fallback is a 10.5 m depth re-cut.
- **Bermed bedroom temperatures (A26)** — the lower-level bedrooms are estimated to free-float 12.8–15.0 °C; if the built house runs above ~17 °C in July–August, the "no dedicated cooling plant" decision (§6) reopens.
- **Drift geometry (A12)** and **rain-on-snow drain sizing (A13)** — magnitudes to be computed, not guessed.
- **Cost rates (A15)** and **PV module density (A11)** — order-of-magnitude only until bids and panel data exist.

**What a licensed engineer must confirm.**

1. **Roof-deck framing and guard loads.** The 32 m² roof deck and both main decks carry 60 lb/ft² ground snow [S26][S27] plus occupancy live load; guards are specified at 1.10 m high with the code's **200 lb concentrated load in any direction at the top and a 50 lb concentrated load on 1 ft² of infill** [S26, Table R301.5][S44][S45], mounted on a curb, never through the membrane. The engineered framing grid for the roof deck is an open structural question, not a concept decision.
2. **Snow/structural.** The full snow case from the 60 psf ground load: balanced/unbalanced and drift multipliers (ASCE 7 / IRC R301.2.2 mechanics — the saved Michigan tables give only the ground load, so multipliers are flagged for the engineer, not guessed [S26][S27]), drift against the east block's west face (A12), rain-on-snow surcharge, and the 6 m module member sizes.
3. **EMV — energy-model validation / mechanical verification** (the stage brief's item): the ideal-loads peaks (3.58 kW heating, 6.74 kW cooling) are delivered-heat figures with fixed setpoints, not equipment sizing; a Manual-J-equivalent calculation against the ΔT-scaled **4.3 kW** design-day load, the chosen unit's **−15 °C capacity table**, the NEEP bars (COP ≥ 1.75 at −15 °C, HSPF2 ≥ 8.5 [S24]), the backup crossover (−12 to −15 °C [S25]) and the ERV frost-control strategy ([S30][S31]) all belong to the mechanical engineer.

**What the model cannot answer.** Everything in §7's simplification list, in client language: whether the house actually feels comfortable in a July heat wave (ideal loads clamp 20/25 °C — the 0-hours-above-25 °C figure is structural); real electricity use (delivered heat ÷ assumed COP, no part-load, no defrost, no fans, no duct losses, no backup strategy); humidity and latent loads; PV annual generation; the west fins' actual effect; thermal-mass dynamics and furniture mass; neighbourhood/tree shading; and how infiltration behaves between 0.03 and 0.15 ACH as built. The code-variant infiltration (3 ACH50) is the 2021 Michigan code prescriptive leakage limit for CZ3–8 [S13, N1102.4.1.3]; the ÷20 conversion to natural ACH is an *Assumption:* of the comparison, not a measurement.

**Open questions for the next stages.** (1) Attic vs double-height for the unconditioned void strip above the main south band (concept §13 item 4). (2) Main-level floor finish: exposed polished concrete (mass) vs finished (§6). (3) ERV floor-area column re-read from the final take-off (A24). (4) Panel selection and interconnect when the PV is bought (A11). (5) Bulkhead position at the roof deck (concept §13 item 8).

## Appendix: Sources

One line per row of `research/index.md` (accessed 2026-12-05 unless noted). `[W1]`–`[W3]` are supplied local weather files; `[SG]` and the south-irradiance note are project-derived, not web sources.

- [W1] EnergyPlus weather file — Traverse City – Cherry Capital AP, MI, USA (TMYx 2011–2025) — inputs/weather/USA_MI_Traverse.City-Cherry.Capital.AP.726387_TMYx.2011-2025.epw
- [W2] Design-day (DDY) file — same station — inputs/weather/USA_MI_Traverse.City-Cherry.Capital.AP.726387_TMYx.2011-2025.ddy
- [W3] Statistical (STAT) weather report — same station — inputs/weather/USA_MI_Traverse.City-Cherry.Capital.AP.726387_TMYx.2011-2025.stat
- [S10] Passive Solar Heating — WBDG (Whole Building Design Guide, NIBS) — https://legacy.wbdg.org/resources/passive-solar-heating
- [S11] Passive Design Toolkit: Homes (Fei Bittner, Passive House Canada / City of Vancouver) — https://www.passivehousecanada.com/downloads/Passive_Design_Toolkit_Homes.pdf
- [S12] NCMA TEK 06-01C: R-Values of Multi-Wythe Concrete Masonry Walls — https://www.lampus.com/files/Resources/NCMA-TEK-06-01C.pdf
- [S13] 2021 Michigan Residential Code Ch. 11 [RE] Energy Efficiency — Climate Zone 6 (up.codes) — https://up.codes/viewer/michigan/mi-residential-code-2021/chapter/11/re-energy-efficiency
- [S14] Passivhaus primer: Airtightness Guide (BRE / Passivhaus Trust) — https://www.passivhaustrust.org.uk/UserFiles/File/Technical%20Papers/BRE_Passivhaus_Airtightness_Guide.pdf
- [S15] BA-0202: Basement Insulation Systems (Building Science Corp) — https://buildingscience.com/sites/default/files/migrate/pdf/BA-0202_Basement_Insulation.pdf
- [S16] BSD-103: Understanding Basements (Building Science Corp) — https://buildingscience.com/documents/digests/bsd-103-understanding-basements
- [S17] 2021 Michigan Residential Code Ch. 9 Roof Assemblies (up.codes) — https://up.codes/viewer/michigan/mi-residential-code-2021/chapter/9/roof-assemblies
- [S18] Introduction to Rainscreen Walls (RAiNA — Rainscreen Association in North America) — https://rainscreenassociation.org/wp-content/uploads/2024/05/Introduction-to-Rainscreen-Walls.pdf
- [S19] Construct Roofs and Attics for Ice Dam Prevention (PNNL Building America Solution Center) — https://basc.pnnl.gov/resource-guides/construct-roofs-and-attics-ice-dam-prevention
- [S20] Guide to Energy Efficient Windows (U.S. DOE) — https://www.energy.gov/sites/prod/files/guide_to_energy_efficient_windows.pdf
- [S21] Selecting Energy-efficient New Windows in Michigan (MichiTec) — https://michigantec.org/wp-content/uploads/Selecting-Energy-efficient-New-Windows-in-Michigan.pdf
- [S24] NEEP Cold Climate ASHP Specification v4.0 — https://neep.org/sites/default/files/media-files/cold_climate_air_source_heat_pump_specification_-_version_4.0_final.pdf
- [S25] Field Assessment of Ducted/Ductless CCHPs (MN CEE, Minnesota) — https://www.mncee.org/sites/default/files/report-files/Field-Assessment-of-Ducted-and-Ductless-Cold-Climate-Air-Source-Heat-Pumps.pdf
- [S26] Michigan Residential Code 2021, Ch. 3 Building Planning (UpCodes) — https://up.codes/viewer/michigan/mi-residential-code-2021/chapter/3/building-planning
- [S27] Mich. Admin. Code R 408.30515 — Ground snow loads — https://www.law.cornell.edu/regulations/michigan/Mich-Admin-Code-R-408-30515
- [S28] ENERGY STAR Heat Pump Water Heater Technical Guide — https://www.energystar.gov/sites/default/files/2024-07/ENERGY%20STAR%20Heat%20Pump%20Water%20Heater%20Technical%20Guide%20508C.pdf
- [S29] ENERGY STAR Water Heater Key Product Criteria — https://www.energystar.gov/products/water_heaters/residential_water_heaters_key_product_criteria
- [S30] Airxchange Frost-Control Strategies for Enthalpy Wheels — https://www.airxchange.com/wp-content/uploads/2019/10/Frost-Control-Strategies-for-Airxchange-Wheels.pdf
- [S31] RenewAire ERV Frost Control White Paper — https://renewaire.com/wp-content/uploads/2025/07/MAR-LIT-165-RGB-WhitePaper-FrostControl-web.pdf
- [S32] ASHRAE Standards Idea — ERV Equipment (SI Ch. 26) — https://www.ashrae.org/file%20library/technical%20resources/covid-19/si_s20_ch26.pdf
- [S33] Minnesota ERC — Practical ERV Operations Guide — https://mn.gov/commerce-stat/pdfs/card-guide-practical-erv-operations.pdf
- [S35] RASC Guidelines for Outdoor Lighting (DarkSky International, 2018) — https://darksky.org/app/uploads/bsk-pdf-manager/RASC-GOL_2018_51.pdf
- [S37] Archatrak Paver Support Systems — https://archatrak.com/system/paver-support-systems/
- [S38] Belgard Guide to Roof Paver Pedestal Systems — https://www.belgardcommercial.com/roof-paver-pedestal-systems/
- [S40] Dark Sky Home Outdoor Lighting Assessment (Kerr Night Sky / IDA affiliate) — https://kerrnightsky.org/DarkSky%20Home%20Outdoor%20Lighting%20Assessment.pdf
- [S41] UPCodes — 2021 Michigan IRC Chapter 15 Exhaust Systems — https://up.codes/viewer/michigan/mi-residential-code-2021/chapter/15/exhaust-systems
- [S44] IRC Residential Guards Tip Sheet (2021 IRC, City of Pullman WA) — https://cms3.revize.com/revize/pullman/IRC%20Residential%20Guards%20Tip%20Sheet.pdf
- [S45] Guardrails Handout — 2021 IRC R312 (City of Lake Stevens WA) — https://lakestevenswa.gov/DocumentCenter/View/13261/Guardrails-Handout
- [S46] Sleeping Bear Dunes NL — Exploring Dark Skies (NPS) — https://www.nps.gov/slbe/planyourvisit/exploring-dark-skies.htm
- [S47] Michigan Dark Sky Places (University of Michigan Dark Skies) — https://sites.lsa.umich.edu/darkskies/michigan-places/
- [S48] Leelanau Dark Sky Committee (leelanau.com / Leelanau Energy) — https://leelanau.com/leelanau-dark-sky-committee-working-to-reclaim-our-night-sky/
- [S49] What It Really Costs to Build a Home in Michigan (Benner Builders, 2025) — https://bennerbuilders.com/2025-08-27/what-it-really-costs-to-build-a-home-in-michigan-in-2025/
- [S50] Michigan Lighting-Ordinance Database (DarkSky International) — https://findpolicy.darksky.org/states/michigan
- [S51] Phius Cost Data (certified passive-house cost premium) — https://www.phius.org/resources/policy-work/cost-data
- [S52] Passive House cost premium in North America (Under the Hard Hat) — https://underthehardhat.org/infrastructure/sustainability/passive-house/
- [SG] Derived: sun geometry (noon altitudes, sunset azimuths, overhang band) — scripts/sun_geometry.py → notes/sun-output.txt (listed as a derived entry in research/index.md)
- Derived (stage 12): south-vertical-surface monthly insolation — scripts/south_irradiance.py → notes/south-irradiance.md (from [W1])

