# Technical report — efficient contemporary house, Leelanau County, Michigan

Project 2026-004 · Studio technical document behind the client presentation ·
Written 2026-12-08 (stage 13).

This report supports `output/presentation.pdf`. Every quantitative statement
carries a source tag [S1]…[S18] resolving to a saved file in §12; the complete
claim-by-claim index is `notes/number-index.md` (the spine for the stage-14
fact-check). Units are US customary for client-facing figures; metric appears
in parentheses for engineering values where useful.

**House in one sentence:** a steel-clad gabled volume (4:12 roof) on an
exposed-CMU walk-out basement — glass to the south sun, a large deck below and
a level observation platform at the west sunset end [S5].

---

## 1. Site & climate summary

### 1.1 Location and terrain (from LiDAR, not assumption)

The site is at 44.925139 N, −85.695417 W in Leelanau County, Michigan, at
**719.9 ft NAVD88** [S1][S2]. All terrain figures in this report are measured
from the USGS 3DEP LiDAR tile covering the parcel (Leelanau County 2015,
3,734,471 points, acquired 17–30 April 2015, leaf-off) [S2][S14].

- The terrain is a **west-southwest-facing slope**: best-fit descent aspect
  **244° (WSW)** [S2 §3].
- Parcel relief (assumed 300×300 ft square, see §10) is **73.5 ft**
  (669.3–742.8 ft), mean slope **16.5° (30%)**, p90 27.0°, steepest cell 47.9°
  just northwest of the site point [S2 §3].
- Across the assumed 60×40 ft analysis footprint the mean slope is **11.2°
  (20%)**, with the fall running east–west (≈8.7–9.3 ft over 60 ft, ≈15%,
  higher on the east) rather than north–south [S2 §3]. The house sits on a
  cross-slope, resolved with a stepped foundation [S5 D3].
- The parcel's south edge strip averages **25.8 ft below** the north edge over
  280 ft (9.2%); the land drops **~44 ft toward the west within 250 ft** of the
  site [S2 §3].
- **Views and sunsets are open:** terrain profiles along the client's 250–280°
  view corridor and both solstice sunset azimuths (236° winter, 304° summer)
  all fall downslope — maximum terrain angle between −8.7° and −2.9°, no
  rising ground anywhere in the corridor [S2 §5][S5 D29]. Caveat: the 2015
  leaf-off capture cannot rule out trees (§10).

**Data quality and age.** The LiDAR is **~11.6 years old** (April 2015) with
**vertical accuracy 24.5 cm (~9.6 in) FVA at 95% confidence (USGS QL2)** and
horizontal RMSE 1.0 m [S2 §1]. The 2-ft contours used in the site plan are at
the edge of what this accuracy supports; individual contour elevations should
be treated as ±1 ft [S2 §7.5].

### 1.2 Weather station and its limitation

Weather data come from the given TMYx file for **Traverse City Cherry Capital
AP (WMO 726387)**, **~22–25 km from the site** (computed straight-line
22.3 km) [S1][S12]. The station sits at airport elevation inland; the site is
on a Lake Michigan-facing slope, so **local lake moderation, wind exposure, fog
and snow can differ from the file** — this limitation applies to every climate
and energy figure in this report [S1]. TMYx months are stitched from 2011–2025
source years [S1].

### 1.3 Design temperatures and climate designation

From the given .ddy/.stat files [S12], summarized in [S1]:

| Condition | Value |
|---|---|
| Heating 99.6% design day (Jan 21) | **1.6 °F** (−16.9 °C) |
| Heating 99% | 6.6 °F |
| Cooling 0.4% (Jul 21) | **89.1 °F** DB / 71.2 °F MCWB (21.8 °C wetbulb) |
| Extreme annual max / min | 93.7 °F / −4.5 °F |

The climate is decisively **heating-dominated**: HDD 65 °F = **6,724 °F-day**
versus CDD 65 °F = **592 °F-day**, a ratio of **11.4 : 1** (computed from the
EPW hourly temperatures, ASHRAE daily-mean method) [S1 §1/§3]. IECC climate
zone **6A** per the brief; the .ddy header notes ASHRAE zone 5A [S1].

### 1.4 Wind and snow

Mean wind speed **7.0 mph**, wind-speed-weighted direction **273° (W)**; the
heating design wind is 2.6 m/s from 280°, and the max hourly speed in the
15-year record stitched into the TMYx is **30 mph** [S1 §4]. The lake-facing
slope will be gustier than the station suggests (limitation above). Snow is
indicative only in this TMYx file: January mean depth **10.3 in**, max
**18.1 in** [S1 §8]. Structural snow loads come from code practice, not this
file [S1 §8].

### 1.5 Solar resource — the passive-solar driver

Annual global horizontal irradiance **1,442 kWh/m² (134.0 kWh/ft²)** [S1 §5].
On a **south-vertical plane** the resource is **1,385.5 kWh/m²
(439,400 Btu/ft²) per year** — 0.96× horizontal overall, but **1.3× horizontal
in December–January**, exactly when heating demand peaks [S1 §5]. This
seasonal reversal is the entire justification for the high-SHGC south glass
(§4).

Noon sun altitude at this latitude spans **46.9°** between seasons — winter
solstice **21.6°**, equinox **44.9°/45.4°**, summer solstice **68.5°** [S1
§6]. That spread makes fixed overhangs work (design in §2.3). Sunset azimuths
span **235.8° (winter) to 304.2° (summer)** through ~270° at the equinoxes;
the client's 250–280° sunset/view corridor matches spring/autumn sun [S1 §7].

---

## 2. Design description

All decisions below are the numbered D-decisions of `design/concept.md` [S5],
executed in the canonical geometry file `design/geometry.json` [S7] that also
drives the drawings, the Blender model and the energy model.

### 2.1 Massing and siting

- **Footprint:** one rectangular volume **40 ft (E–W) × 25 ft (N–S) = 1,000
  sq ft gross per floor, three floors ≈ 3,000 sq ft conditioned** (D1) [S5][S7].
  The 40-ft long axis tiles the stock window modules on the south wall with no
  filler panels [S5 D1].
- **Position:** long axis E–W, centered ~20 ft south and ~10 ft east of the
  site point in the gentle southeast quadrant (14.8° mean slope) — the
  placement the LiDAR analysis recommends (D2) [S5 D2][S2 §6].
- **Honesty about aspect:** the site's descent is WSW (244°), not due south.
  The walk-out, deck and observation platform face south-southwest to west;
  the glass itself keeps true-south orientation for solar geometry (D4) [S5 D4].
- **Form:** single gabled volume, ridge E–W, **4:12 (18.4°) on both roof
  planes**, gable ends east and west (D5, D21) [S5]. One simple gable is the
  most buildable 4:12 form for ordinary local trades and the calmest
  contemporary profile [S5 D21].
- **Heights** (datum = basement FFE 0′-0″): first floor +9′-0″, second floor
  +18′-0″, wall plate +27′-0″, **ridge +31′-2″**; floor-to-floor 9′-0″ with
  8′-0″ clear heights on all three levels (D6 as revised by the geometry
  stage) [S5 D6][S7 _meta].

### 2.2 Program (client-given where given, studio-suggested elsewhere)

- **Basement (≈886 sq ft net [S7]; the concept's "~950" was approximate):**
  family/living room (SW), flexible room (NW),
  utility/mechanical (NE), storage, stair hall; walk-out door on the south
  face at the west end. **No bedroom, no bath — this program is our
  suggestion, not a client requirement** (D8, D9) [S5]. The mechanicals
  (heat pump air handler, heat-pump water heater, ERV) live here, mid-envelope
  [S5 D8].
- **First floor:** great room SW ≈270 sq ft with south + west glass and the
  gliding slider to the deck (D11); kitchen north-center ≈120 sq ft, open to
  the great room (D12); owner's suite at the quiet uphill southeast corner —
  bedroom ≈156 sq ft with egress casement, bath ≈63 sq ft on the stacked wet
  wall (D13); entry at the east/uphill face under a covered porch (D14). One
  bedroom and one bathroom here, exactly as the client gave [S5].
- **Second floor:** two south bedrooms (each with PassiveSun picture + egress
  casement, D16), shared bath center-north stacked over the first-floor wet
  wall (D17), hall with second-floor laundry (D18), and the full-glass hall
  door to the observation platform (D19). Two bedrooms and one bathroom here,
  exactly as the client gave [S5].
- **One stacked switchback stair** serves all three floors (D10) [S5].
- Net interior areas per the canonical geometry: ≈900 sq ft first/second,
  ≈886 sq ft basement (≈2,690 sq ft net total against 3,000 sq ft gross
  conditioned) [S7].
- Total: 3 bedrooms / 2 bathrooms per the client program; 3,000 sq ft
  conditioned per floor program [S5][S7].

### 2.3 Materials and the 4:12 roofs

- **Exposed CMU basement:** plain-grey 8×8×16 in concrete block per ASTM C90,
  laid on 8″ courses (7⅝″ unit + ⅜″ joint); window/door heads and sills set on
  8″ multiples so the exposed face has no cut courses (D7, D34, D39) [S5][S3
  §3.2].
- **Galvanized corrugated steel, roof and walls:** McElroy M-Cor-style true
  corrugate, **½″ rib, 26 ga, G90 hot-dip galvanized per ASTM A653, exposed
  fasteners**, on battens over a drained/ventilated gap (D7) [S5 D7][S3 §3.1].
  McElroy R-Panel (1¼″ rib, 28.8″ coverage, 29/26/24 ga stock, minimum slope
  3:12 without sealant) was researched as the value alternate [S3 §3.1]; the
  corrugate was chosen for the owner's look. One exposed-fastener family on
  roof *and* walls is the most buildable, lowest-maintenance read of the
  direction [S5 D7].
- **Roof assembly (D24):** vented attic over **R-60 blown cellulose** at the
  ceiling line, steel on 1× battens, ice-and-water shield at eaves, ridge +
  continuous vent [S5]. R-60 beats both the Michigan in-force ceiling (R-49)
  and matches the IECC 2021 CZ-6A ceiling (§3) [S3 §1].
- **Timber only where touched daily:** decks, benches, soffits (D7) [S5].

### 2.4 Overhangs and shading, derived from the sun

South eave **3′-0″**, north **1′-8″**, gable ends **1′-0″**, plus a **5-ft-deep
flat deck canopy at +17′-8″** over the inner deck edge (D22) [S5]. Shadow-line
math against the measured sun altitudes [S1 §6]:

- Summer noon (alt 68.5°): main-eave shadow reaches 18.4′ — shades the
  second-floor glass; the deck canopy shadow reaches 5.0′ — fully shades the
  first-floor glass on the two-story facade.
- Winter noon (alt 21.6°): eave shadow at 24.8′ — both floors' glass fully
  admitted; canopy at 15.7′ ≈ full admit against a 16′ head.
- Equinox noon: partial admit (23.0′ / 12.7′) — exactly the shoulder-season
  band an 11.4:1 heating-dominated climate wants [S1 design
  implications][S5 D22].

Low morning/evening sun cannot be shaded by overhangs; the west facade is
handled with small, low-SHGC glass instead (§4) [S5 D33b][S1 design
implications]. Shading surfaces were verified attached to the glass they shade
(5/5 PASS, §5.2) [S9].

### 2.5 The large deck

South face, centered under the great room and kitchen: **24 ft × 14 ft ≈ 336
sq ft**, finished floor flush with the first-floor FFE (+9′-0″), reached by the
6080 gliding patio door (D30) [S5]. Under the measured DEM the deck sits
≈11.4–13.3 ft above grade at its west end and ≈9.5–11.6 ft at the east end
(the concept's earlier 9/3–5 ft figures were superseded by measurement under
the actual 40×25 footprint) [S7 _meta.revisions]. 42″ guards on all open
edges; a stair (~17 risers) runs down to the gravel path and lawn; the
basement walk-out landing tucks under the deck's west end (D31) [S5].
Structure: 2×6 joists on a double beam, 6×6 posts on concrete piers keyed to
the DEM, hidden-fastened decking, corrugated-steel skirt (D32) [S5]. A
5-ft-deep flat canopy at +17′-8″ covers the inner edge (D22/D30) — flat
because it is canopy structure, not one of the 4:12 roof planes [S5].

### 2.6 The rooftop observation deck

The main roofs are 4:12 and not walkable, so the observation deck is
**deliberately a level platform that is part of the design**, framed off the
west gable end — not a flat patch cut into the pitched roof (D25) [S5]:

- **10 ft (W) × 16 ft (N–S) ≈ 160 sq ft** at second-floor level (+18′-0″),
  floor flush with the second-floor FFE, shifted south to center the view on
  the 250–280° sunset corridor [S5 D25].
- **Open sky** (no roof over it) for stargazing; **42″ guards** on all three
  open edges; built-in timber benches on the north and south edges [S5 D25].
- **Access is interior and easy/safe:** the stacked stair reaches the
  second-floor hall, whose west wall opens to the platform through a
  full-glass door (D19, D27). No freeze-exposed exterior stair [S5].
- **Structure:** wood joist platform braced off the second-floor floor system,
  rim beam carried on two 6×6 timber posts on concrete piers at the downhill
  face, keyed into the stepped foundation (D26) [S5].
- **Dark-sky lighting (D28):** every fixture fully shielded down-only (no
  visible source from the horizontal), ≤1,000 lm each, amber/red 1,800–2,200 K
  for star mode plus a dimmable ≤3,000 K warm white for sitting, motion/timer
  + manual switch, zero uplight — meeting DarkSky Approved v3.0 residential
  criteria exactly [S5 D28][S3 §4.3].
- The platform faces the verified-open sunset arc: terrain falls along every
  ray from 236° to 304° (§1.1) [S2 §5][S5 D29].

### 2.7 Gutters, drainage, snow

6″ gutters on the south and north eaves (the only eave edges), downspouts at
all four corners discharged into rock swales running WSW at least 10 ft from
the foundation, and **snow guards along the south eave above the deck and
walk-out landing** — sliding snow off a 4:12 metal roof onto an occupied deck
below needs retention (D23) [S5][S1 §8].

---

## 3. Envelope

### 3.1 Assembly table (R-values, IP)

As built up in `design/geometry.json` [S7] per concept decisions [S5]; the
same constructions were used in the EnergyPlus model [S17].

| Assembly | Build-up | Nominal R (IP) |
|---|---|---|
| Above-grade wall (D33a) | 2×6 @ 16″ o.c. advanced-framed + **R-23 dense-pack cellulose** + R-10 continuous mineral-wool/EPS + ¾″ drained vented gap + galvanized corrugate steel on battens | **≈R-33** |
| Ceiling / roof (D24) | Vented attic over **R-60 blown cellulose** at ceiling line; steel roof on 1× battens; ice-and-water shield at eaves; ridge + continuous vent | **R-60** |
| Basement wall (D34) | 8″ ASTM C90 CMU (exposed plain grey; cells grouted at bearing points and openings) + 2″ closed-cell spray foam interior (R-13) + finishes | **≈R-17+** |
| Basement slab (D34) | 4″ slab on grade over 2″ XPS under-slab + R-10 edge insulation (≥R-30 effective at perimeter) | **R-10 edge + 2″ XPS** |
| Floor assemblies | Wood joists + subfloor + finishes (1′-0″ structural zone) | — |

Code context [S3 §1]: Michigan's in-force code is the **2015 IECC with
Michigan amendments** — ceiling R-49, wood-frame wall R-20 (or R-13+R-5 ci),
basement wall 15/19 paths, fenestration U-0.32, **4.0 ACH50**; the 2021
adoption was enjoined by the Michigan Court of Claims on 2025-07-07
(*Home Builders Assoc. v. LARA*) and cannot take effect while litigation
continues [S3 §1.1][S13 src-c-01/02]. The **IECC 2021 CZ 6A** unamended
benchmark is ceiling **R-60**, wall R-30 (or paths), fenestration U-**0.30**,
SHGC not regulated in CZ 5–8, **3.0 ACH50** [S3 §1.2][S13 src-c-03]. The
design envelope exceeds the Michigan in-force values on every component and
matches or beats the 2021 benchmark (§3.3).

### 3.2 Airtightness target and strategy

- **Target: ≤1.5 ACH50 design / ≤2.0 ACH50 at test** — headroom under both
  the 3.0 (IECC 2021) and 4.0 (MI in-force) code limits, and future-proofing
  against the enjoined 2021 rules ever taking effect (D35) [S5 D35][S3 §1.3].
- **Method (D35):** gasketed top/bottom plates at all penetrations; seals at
  CMU-to-frame and sill-plate joints; taped housewrap; gasketed recessed cans;
  one continuous air barrier drawn in the geometry stage; **blower-door tests
  at rough-in and at completion** [S5 D35].
- **Modeled infiltration: 0.15 ACH natural** (≈65 CFM of winter air for the
  ~26,000 ft³ of zone volume) [S9 §2][S17]. This is the single biggest energy
  lever in the house: doubling it to 0.30 ACH raises annual heating **+58.9%
  (+10,832 kBtu)** (§7) [S9]. The magnitude was sanity-checked against the
  hand calculation (≈10–16 MBtu/yr band) — the model is right [S9 §2].
- **Construction consequence:** the 0.15 ACH / 1.5 ACH50 target must survive
  construction QA — flagged in §11.

### 3.3 How the envelope performs vs code

The design vs code-minimum simulation comparison (§6) quantifies the payoff:
design heating is **0.60×** the IECC 2021 CZ 6A code-minimum house and
**0.40×** the Michigan in-force house [S10 §1]. The `wallr-down` variant
(wall R-23→R-17) costs +7.1% heating — evidence the superinsulated wall
section is load-bearing for the result (§7) [S9].

---

## 4. Windows

### 4.1 Schedule summary

Full schedule with rough openings, quantities and prices: `design/windows.md`
[S6]. Products researched in `research/window-data.md` [S4], ratings from the
saved Andersen NFRC/sizing documents [S13 src-w-01/02]. **Every price is
ESTIMATED** — no public price source was fetchable (Andersen pricing is
quote-only; Pella/JELD-WEN/Home Depot blocked automated fetching); dealer
quotes are the #1 open item before any budget lock [S6].

| Tag | Product (Andersen 100 Series unless noted) | Stock size | Type | U | SHGC | VT | Glass ft² | Qty | Approx price (ea) | $/ft² glass |
|---|---|---|---|---|---|---|---|---|---|---|
| W1 | picture, PassiveSun Low-E | 2′-0″×3′-0″ | Fixed | 0.28 | 0.54 | 0.61 | 3.5 | 4 | $400 | ~$112 |
| W2 | picture, PassiveSun Low-E | 3′-0″×4′-0″ | Fixed | 0.28 | 0.54 | 0.61 | 8.4 | 3 | $675 | ~$80 |
| W3 | picture, PassiveSun Low-E | 4′-0″×4′-6″ | Fixed | 0.28 | 0.54 | 0.61 | 13.5 | 3 | $900 | ~$67 |
| W4 | casement, PassiveSun Low-E | 3′-0″×3′-0″ | Operable (egress) | 0.28 | 0.46 | 0.53 | 5.3 | 3 | $475 | ~$90 |
| W5 | picture, SmartSun Low-E | 2′-0″×3′-0″ | Fixed | 0.28 | ~0.17–0.20 (verify) | ~0.26–0.43 (verify) | 3.5 | 2 | $400 | ~$112 |
| W6 | awning, Low-E | 2′-0″×1′-6″ | Operable | 0.28 | 0.28 | 0.48 | 1.35* | 2 | $250 | ~$185* |
| D1 | gliding patio, PassiveSun Low-E | 5′-0″×6′-8″ | Gliding | 0.31 | 0.53 | 0.61 | 38.29 | 1 | $2,400 | ~$63 |
| D2 | hinged patio (stock size unverified; commodity fallback accepted) | 3′-0″×6′-8″ | Hinged | ~0.30* | — | — | door | 1 | $1,150 | n/a |
| D3 | commodity 36″×80″ insulated prehung entry | 3′-0″×6′-8″ | Hinged | ~0.30* | — | — | door | 1 | $900 | n/a |
| D4 | hinged patio full-glass (platform door; commodity fallback) | 3′-0″×6′-8″ | Hinged | ~0.30* | — | — | door | 1 | $1,400 | n/a |

\* W6 glass area uses the stage-1 frame assumption; D2/D4 stock sizes could not
be confirmed from published documents (404s) — commodity 36″×80″ insulated
fallbacks at the same rough-opening module are accepted [S6].

**Estimated schedule total ≈ $14,900 (windows + doors, supply only)** [S6].
Rough openings = stock size + ½″ (Andersen sizing docs); heads and sills sit on
the 8″ CMU coursing module at the basement and a 6″ grid above, so the
stage-6 checker passes with **zero cut blocks and no custom glass anywhere**
[S6][S5 D39].

### 4.2 South-glass rationale ($ per ft² of glass)

The brief asks for the most useful south glass per dollar, with SHGC ≈
0.45–0.60 at low U-factor [S4]. The money ranking from the stage-1 research
(all estimated prices) [S4][S6]:

- 6080 gliding patio: 38.3 ft² glass → **~$63/ft²**
- 4046 picture: 13.5 ft² → **~$67/ft²**
- 3040 picture: 8.4 ft² → **~$80/ft²**
- 3030 casement: 5.3 ft² → ~$90/ft²
- 2030 picture: 3.5 ft² → ~$112/ft²
- A-Series triple-pane picture (2015 doc): ~$179/ft², but SHGC only 0.26 —
  recorded as fallback, not picked [S4].

**One glass package does the work:** Andersen 100-Series **PassiveSun (U-0.28,
SHGC 0.54, VT 0.61)** is the only certified product in the research hitting
the brief's south-SHGC target at a low U-factor [S4][S6]. The house buys
≈69 ft² of large fixed south picture glass (the passive-solar collector) at
$63–80/ft², plus the 38.3 ft² fixed slider glass (107 ft² fixed glass in
total) [S6], and uses operables only where code or comfort demands them
[S6]. Fixed units are also the most airtight — consistent with the ≤1.5
ACH50 target (§3.2) [S6].

**South glass total ≈123.4 ft²** on the south wall (fixed pictures ≈69 ft² of
it, ≈107 ft² fixed glass incl. the slider),
SHGC 0.54 / U-0.28 except the slider (0.53/0.31) [S6]. Note: the concept's
earlier "~112 ft²" headline did not match its own table rows; the tiled
layout is the authority [S7 _meta.revisions]. At 128.7 kWh/ft²·yr
south-vertical insolation [S1 §5], this glass admits on the order of 25–30
MBtu/yr of incident-absorbed south sun before shading and efficiency
deductions (the concept's own estimate: ~26 MBtu/yr for ~112 ft²) — a real
slice of a tight CZ-6A house's load, confirmed in simulation (§6) [S5 D37][S8].

### 4.3 West glass and egress

- **West:** only two 2030 SmartSun pictures (W5, low SHGC ≈0.17–0.20, verify
  at supplier) plus the small high platform door. Low west sun sweeps a ~70°
  arc (winter sunset 236° → summer 304°) and cannot be shaded by overhangs,
  so west glass stays small and low-SHGC (D33b) [S5][S1 §7].
- **Egress:** every bedroom (1 first floor, 2 second) gets a 3030 PassiveSun
  casement with sill 2′-6″ AFF (clear-opening bottom ≈37″ ≤ the 44″ code
  limit); computed clear opening ≈5.9 ft² vs the IRC R310 minimum 5.7 ft² —
  supplier-certified confirmation remains an open item (D38) [S6][S5 D38][S4].
- **Marvin Essential** was kept only as a value alternate with **unverified**
  ratings and is **not used** [S6][S4].

### 4.4 The same windows everywhere

The exact stock sizes and NFRC ratings in this schedule are the ones in the
energy model [S17] and the 3D model [S18] — one source of truth
(`design/geometry.json` + `design/windows.md`) drives drawings, model and
simulation [S7].

---

## 5. Energy method

### 5.1 Software, weather file and why

- **EnergyPlus 26.2.0** (CLI), annual RunPeriod (Jan 1 – Dec 31), heat-balance
  Algorithm ConductionTransferFunction, inside convection TARP, outside
  DOE-2, 6 timesteps per hour [S17][S15].
- **Weather file:** the given `inputs/weather/
  USA_MI_Traverse.City-Cherry.Capital.AP.726387_TMYx.2011-2025.epw` [S12].
  Why: it is the only weather data supplied for the site, it is a 15-year TMYx
  (2011–2025) stitched series for the nearest reporting station (Traverse City
  Cherry Capital AP, ~22 km), and its .ddy supplies the sizing design days
  used in §8 [S1][S12].
- **Limitations (stated plainly):** the station is ~22–25 km away at airport
  elevation inland; the lake-facing slope's moderation, wind, fog and snow can
  differ (§1.2) [S1]. TMYx months are stitched from different source years
  [S1].

### 5.2 Zones and systems

- **Three zones**, one per floor: BASEMENT (Kiva foundation), FIRST, SECOND —
  matching the three ~1,000 sq ft floors [S17][S5 D1]. Ceiling heights
  2.5908 / 2.7432 / 2.5908 m (8.50 / 9.00 / 8.50 ft) [S17].
- **Ideal-loads air systems** per zone (zone comfort loads, no distribution
  losses) with **enthalpy heat recovery 75% sensible / 60% latent** standing
  in for the specified ERV (D36) [S17][S5 D36][S9 §4]. Ideal loads cannot
  dehumidify — a caveat carried into the results interpretation (§5.5) [S8].
- **Thermostats:** dual setpoint 70 °F heating / 76 °F cooling (21.11 /
  24.44 °C); the 71–78 °F comfort band referenced by the overheating check is
  as reported in the stage-8 runs [S17][S9 §1].
- **Ventilation:** 25 CFM per zone = **75 CFM** total, versus the ASHRAE 62.2
  computed requirement 0.01×3,000 + 7.5×(3+1) = **60 CFM** (+25% margin)
  [S9 §4].
- **Infiltration:** constant 0.15 ACH design flow per zone (0.010029–0.010619
  m³/s) [S17].
- **Internal gains:** people (0.5 / 1.0 / 1.5 per zone), lights and
  electric-equipment schedules are **identical across the design and code
  models**, so the comparison isolates envelope, glazing, infiltration and ERV
  [S8 notes][S17].
- **Shading:** south eave, deck canopy, north eave, main-deck roof and
  observation-platform roof are modeled surfaces; `scripts/check_shading.py`
  verifies **5/5 PASS** — each attached to its wall plane (gap 0.00 ft), above
  its target glass, laterally overlapping (coverage 100%, canopy 84%)
  [S9 §3]. Function was proven by shaded-vs-unshaded differential runs
  (canopy −17% first-floor cooling, eave −14% second floor, deck −8%
  basement, in summer) [S9 §3].

### 5.3 Code-minimum comparison models

Two code models were built by changing **only** the code-regulated values in
the same geometry/weather: `code.idf` to Michigan's in-force 2015-based values
(§3.1) and `code-iecc2021.idf` to the IECC 2021 CZ 6A prescriptive minimums
(§3.1), both with code-level glazing (U-0.32/U-0.30 class, SHGC 0.45) and
0.40 ACH infiltration [S8][S17]. All three annual runs completed and passed
the stage-7 sanity suite: 18/18 checks (plausible EUI band, no negative
energy, plausible zone peaks, design heating < code heating) [S8].

### 5.4 Night flushing (summer cooling realism)

The design model has no operable-window airflow; a `flush` variant adds
zone ventilation of 2.0 ACH per zone on a schedule active **22:00–06:00,
June 1 – September 15** — ≈ opening the great-room slider plus two casements
per floor, the operables that exist per the schedule [S9 §1][S6]. 2.0 ACH
vent air goes straight to zone air and the ideal loads remove it, so the
annual run shows the true effect [S9 §1].

### 5.5 Known model limitations (read before trusting any number)

1. **Ideal loads** report zone comfort energy, not equipment electricity: no
   fan/pump power, no dehumidification, uncapped capacity [S8]. Consequences:
   (a) "0 overheating hours" (§6.4) is a property of the model, not a claim
   about the built house; (b) the design house's tightness can drift indoor
   humidity that a real DOAS with DX latent control would handle — the built
   system is specified as DOAS/ERV + DX latent control [S8][S9 §4].
2. **EUI excludes building-service power** (§8.4 gives order-of-magnitude
   estimates) [S10 §4].
3. **Weather station distance** (§1.2) [S1].
4. Comfort loads are zone loads; the code comparison is apples-to-apples
   because internal gains are identical [S8].

---

## 6. Results

All figures from EnergyPlus 26.2.0 annual runs on the TMYx Traverse City EPW,
extracted by `scripts/extract_energy.py` / `extract_variants.py` /
`extract_monthly_code.py` from the run SQL [S15][S16][S11]. The frozen
report/slides numbers are `energy/final-numbers.md` [S10]; the baseline
reproduces stage 7 exactly. Comfort loads = ideal-loads zone loads (fan/pump/
DHW power excluded — see §8.4).

### 6.1 Annual energy — design vs code minimum

| Model | Heating | Cooling | Total | EUI (kBtu/ft²·yr) | EUI (kWh/ft²·yr) | Total (kWh/yr) |
|---|---|---|---|---|---|---|
| **Design house** | **18,403 kBtu** | **33,290 kBtu** | **51,693 kBtu** | **17.2** | **5.05** | **15,150** |
| Code-minimum, IECC 2021 CZ 6A | 30,804 kBtu | 28,104 kBtu | 58,908 kBtu | 19.6 | 5.76 | 17,260 |
| Code-minimum, MI in-force (2015-based) | 46,454 kBtu | 24,901 kBtu | 71,355 kBtu | 23.8 | 6.97 | 20,910 |

[S10 §1][S8]. Ratios [S10 §1]:

- **Design vs IECC 2021 CZ 6A: 0.88× total** — heating **0.60×**, cooling 1.18×.
- **Design vs MI in-force 2015: 0.72× total** — heating **0.40×**, cooling 1.34×.

Outdoor-air portion of the loads (the design ERV reduces this): design OA
heating 10,093 kBtu / OA cooling 1,700 kBtu, versus IECC-2021 code 12,752 /
1,320 kBtu [S8].

### 6.2 Monthly loads — design vs both code models (kBtu)

Extracted per month from all three runs' SQL; totals reproduce §6.1 exactly
[S11][S15].

| Month | Heating: Design | MI in-force | IECC 2021 | Cooling: Design | MI in-force | IECC 2021 |
|---|---|---|---|---|---|---|
| Jan | 4,681 | 10,172 | 7,192 | 800 | 389 | 545 |
| Feb | 3,433 | 8,108 | 5,563 | 1,053 | 442 | 633 |
| Mar | 2,601 | 6,465 | 4,332 | 1,350 | 612 | 887 |
| Apr | 1,497 | 4,273 | 2,724 | 1,352 | 671 | 932 |
| May | 428 | 1,784 | 991 | 2,633 | 1,786 | 2,110 |
| Jun | 9 | 119 | 32 | 4,224 | 3,317 | 3,710 |
| Jul | 4 | 15 | 7 | 6,476 | 6,470 | 6,458 |
| Aug | 2 | 24 | 5 | 6,163 | 5,852 | 5,988 |
| Sep | 3 | 90 | 10 | 4,399 | 3,071 | 3,653 |
| Oct | 231 | 1,685 | 784 | 2,586 | 1,243 | 1,718 |
| Nov | 1,803 | 5,104 | 3,241 | 1,461 | 647 | 923 |
| Dec | 3,712 | 8,615 | 5,923 | 793 | 401 | 547 |
| **Total** | **18,403** | **46,454** | **30,804** | **33,290** | **24,901** | **28,104** |

Per-square-foot form (kBtu/ft²·yr, 3,000 ft²): design 6.1 heating + 11.1
cooling = 17.2; IECC 2021 code 10.3 + 9.4 = 19.6; MI in-force 15.5 + 8.3 =
23.8 [computed from S10 §1/S11].

### 6.3 Heating- or cooling-dominated? (one sentence)

> "By simulated annual comfort energy the house leans slightly to cooling
> (33.3 vs 18.4 MBtu, about 1.8 : 1) — a consequence of the passive-solar
> south glass in an ultra-tight envelope — but it is fundamentally a
> heating-climate house: the 1.6 °F design day and its 21,400 Btu/h winter
> peak govern the equipment, while the summer peak is only 2.3 tons." [S10 §1]

Context: the climate itself is heating-dominated 11.4 : 1 (HDD65/CDD65)
[§1.3][S1], and the annual-run zone-load ratio inverts only because the south
glass and tightness convert a heating-season resource into shoulder-season
cooling [S8].

### 6.4 The cooling excess vs code — investigated, not a model error

The design house shows **34% more annual cooling** than the MI in-force code
house (33,290 vs 24,901 kBtu) and 18% more than the IECC 2021 house. The
stage-7 investigation [S8] and stage-8 variants [S9] establish:

- The excess **peaks in Sep–Oct (≈1,330–1,345 kBtu each)**, then **May–Jun and
  Nov (≈815–910)**; January's cooling excess is small (≈410 kBtu) and **July
  cooling is essentially equal** between models — the eave
  shading blocks high-angle sun in both (§6.2 table) [S8].
- Cause 1 — glazing: design south glass SHGC 0.54 vs code 0.45 on identical
  area; low-angle sun under the eave in shoulder seasons drives the
  difference [S8]. The `shgc045` variant confirms it quantitatively (§7)
  [S9 §2].
- Cause 2 — envelope: the design house is so tight (0.15 vs 0.40 ACH) and
  well-insulated that solar/internal gains which would offset heating losses
  in the code house instead push zones past the 76 °F setpoint in mild months
  [S8].
- Secondary — OA/ERV: design OA cooling (498 kWh) slightly exceeds code
  (345 kWh) despite the ERV; ideal loads do not dehumidify, so indoor moisture
  can drift high in a tight house (hypothesis; magnitude ~1.6% of total
  cooling, shrinks with a real dehumidifying DOAS) [S8].

**Verdict: a real design trade-off, not a modeling error.** The excess
(~8,389 kBtu/yr vs the MI code house, ~25% of design cooling) is the price of
the passive-solar south-glass strategy the client's brief prioritizes, and the
cooling equipment for 2.3 tons is cheap (§8) [S8].

### 6.5 Cooling strategy: night flushing and summer comfort

**Overheating hours.** With ideal-loads systems (uncapped capacity) the zone
air never leaves the 71–78 °F deadband: **0 hours above 78 °F and 0 hours
above 80 °F in every run, baseline and flush** (Jun 1 – Sep 15, all three
zones). That is a property of the ideal-load model, not a claim about the
built house; the meaningful metrics are the loads [S9 §1].

**What flushing does** (Jun 1 – Sep 15 window, `flush` variant vs baseline)
[S9 §1][S16]:

| Metric | Baseline | Flush | Change |
|---|---|---|---|
| Summer cooling (3 zones) | 17,674 kBtu | 14,116 kBtu | **−20.1%** |
| Evening (18:00–24:00) share of summer cooling | 52–55% | 56–62% | +3–7 pts |
| Summer peak zone cooling rate | 11,986 Btu/h (1F) | 11,911 Btu/h (1F) | ~unchanged |
| Annual heating / cooling | 18,403 / 33,290 kBtu | 21,500 / 29,207 kBtu | +16.8% / −12.3% |
| Annual net (H+C) | 51,693 kBtu | 50,707 kBtu | −1.9% |

The +3,097 kBtu annual "heating" lands entirely in Jun–Sep and is diagnosed
as an artifact of the scheduled 24/7-through-summer ventilation venting on
*cool* June nights (outdoor 50–60 °F) and then reheating — a real household
opens windows on warm nights only [S9 §1]. **Night flushing is therefore kept
as an operating strategy, not an annual-energy claim** [S9 §1][S10 §5].

**Frozen client-facing sentence** [S10 §3]: "Operable windows (3 casements, 2
awnings, gliding slider) plus night flushing on warm summer nights: the
simulation shows summer cooling loads fall about 20% with windows open
overnight (Jun–Sep, 22:00–06:00) and 3–7 percentage points more of the
remaining cooling shifting into the evening; zone air never leaves the 71–78 °F
comfort band in the model, and the 3-ton heat pump covers the 2.3-ton summer
peak — summer comfort is not a risk."

---

## 7. Variants — verdict table (stage 8)

All variants are single-change IDF copies with asserted transformations, run
on the same weather/geometry, ~9 s each; raw tables in `notes/variants-raw*.txt`
[S9][S16]. Baseline reproduces stage 7 exactly. No variant was a no-op: every
change moved its expected quantity in the expected direction [S9].

| Variant | Change (one thing) | Δ annual heating | Δ annual cooling | Δ EUI | Verdict |
|---|---|---|---|---|---|
| `flush` | night ventilation Jun 1–Sep 15, 22:00–06:00, 2.0 ACH/zone | +16.8% (+3,097 kBtu) | **−12.3% (−4,083 kBtu)** | −1.7% | **Kept as operating strategy** (§6.5); June-night reheat artifact diagnosed, not claimed as annual savings [S9 §1] |
| `shgc045` | south glass SHGC 0.54 → 0.45 | +3.4% (+618) | −4.2% (−1,383) | −1.2% | **Dropped** — keep SHGC 0.54: the change buys almost nothing overall and trades away the client's passive-solar priority and VT 0.61 daylight; kept in the record as the quantitative justification of the south-glass choice [S9 §2] |
| `wallr-down` | wall cellulose R-23 → R-17 | **+7.1% (+1,311)** | −2.2% (−733) | +1.2% | **Dropped as a change; kept as evidence** the R-23+ wall pays ~1.3 MBtu/yr; no cost case for thinning it (cellulose is the cheap insulation here anyway) [S9 §2] |
| `airtight030` | infiltration 0.15 → 0.30 ACH | **+58.9% (+10,832)** | −15.3% (−5,103) | +11% | **Dropped as a change; kept as QA evidence** — airtightness is the single biggest energy lever; magnitude sanity-checked against hand calc (10–16 MBtu/yr band) [S9 §2] |

Design decisions frozen by stage 8 (carried into this report) [S10 §5]: south
glass stays SHGC 0.54 / U-0.28 / VT 0.61; envelope stays as modeled (R-23+
wall, R-60 ceiling, CMU+R-13 basement, 0.15 ACH); night flushing is an
operating strategy, not an IDF change; the enthalpy ERV (75%/60%) stays over
an HRV because July dew points reach 68 °F; heat pump = 3-ton cold-climate +
resistance backup (§8) [S10 §5].

---

## 8. Peak loads and heat pump

### 8.1 Design loads at design condition

- **Heating: 21,400 Btu/h at 1.6 °F** (99.6% design day, .ddy [S12]) —
  simultaneous three-zone peak 20,048 Btu/h (10-min epluszsz profile);
  hourly-resolution max 21,382 Btu/h; the conservative hourly figure is used
  [S10 §2][S9 §4][S15]. Zone split: basement 8,081 / first 6,503 / second
  6,798 Btu/h [S10 §2].
- **Cooling: 27,088 Btu/h (2.26 tons)** — the annual-run evening peak (July,
  19:00: low-angle sun under the south eave on a mass-charged house plus a
  68 °F dew point, EPW field 8 [S12]). The synthetic 0.4% design day
  understates it (5,690 Btu/h sensible): its coincident moisture works out to
  a true design-day dew of ≈63 °F (RH ≈41% at 21.8 °C WB) — about 5 °F drier
  than real July evenings — and its single profile
  cannot reproduce the evening-solar + mass-charge combination [S9 §1][S10
  §2]. The annual-run peak is the conservative, physically representative
  sizing basis [S9 §1].

### 8.2 Margin and selected capacity class

- **Equipment sizing: +20% margin → 25,700 Btu/h at 1.6 °F** [S10 §2].
- **Selection: a 3-ton (36,000 Btu/h nominal @ 47 °F) cold-climate
  air-source heat pump**, filtered by the verified cold-climate criteria —
  ENERGY STAR v6.2 cold-climate designation / NEEP list: ≥70% of 47 °F
  capacity at 5 °F, COP ≥1.75 at 5 °F, HSPF2 ≥8.5 [S9 §4][S3 §4.1][S13
  src-c-12].
- **Checks:** at 5 °F the load is ≈20,400 Btu/h (ΔT-scaled) versus ≥25,200
  Btu/h capacity for any qualifying 3-ton unit ✓. At 1.6 °F a typical 3-ton
  curve gives ~18–20k Btu/h < 25,700 → **electric-resistance backup for the
  coldest hours** (standard practice; hours below ~5 °F are rare — the 1.6 °F
  day is exceeded ≈0.4% of the year) ✓. No-backup alternative: 4-ton class
  (~55% at 1.6 °F ≈ 26.4k ≥ 25.7k) [S9 §4].
- **Cooling margin:** 36,000 Btu/h nominal covers the 27,088 Btu/h (2.26-ton)
  peak with **33% margin** ✓ [S10 §2].
- The design-day load split (8.1k / 6.5k / 6.8k Btu/h) favors a small
  multi-zone or zoned ducted system; ducted vs multi-zone is a mechanical-
  design decision [S9 §4].

### 8.3 Order-of-magnitude cost against the $2,000,000 budget

- **Installed cost: $8k–$15k for a 2–3-ton cold-climate system; ~$11k–$17k
  for the 4-ton class — ESTIMATED** (no saved price source exists; both the
  stage-2 research and stage-8 freeze mark this figure estimated) [S10 §2]
  [S9 §4][S3 §4.1]. Backup strips: a few hundred dollars of element +
  controls (estimated) [S10 §2].
- Against the $2,000,000 budget that is **0.4–0.8%** — a line item, not a
  budget risk [S10 §2].

### 8.4 Whole-house equipment energy (excluded from §6 EUI — estimated)

Ideal-loads comfort loads exclude building-service power. Order-of-magnitude
adders, all **ESTIMATED** [S10 §4]:

- Distribution fans / ERV / pumps: **~1,300–2,300 kWh/yr** (ducted ASHP fan
  ~0.4–0.6 W/cfm at ~800 cfm design airflow + 75 CFM ERV ~30–50 W
  continuous).
- Domestic hot water: assume 3 occupants (3-bedroom program; assumption, not
  a client requirement), 30 gal/person-day at 110 °F → ~15,100 kBtu/yr
  thermal; heat-pump water heater at COP ~2.3 → **~1,900 kWh/yr electric**.
- **Whole-house site energy order of magnitude: ~18,400–19,400 kWh/yr**
  (15,150 comfort + services) ≈ **6.1–6.5 kWh/ft²·yr** — still far below
  code-average new-construction benchmarks. Present as order-of-magnitude
  only [S10 §4].

---

## 9. Cost estimate vs the $2,000,000 budget

### 9.1 Regional benchmark (cited, saved)

Three saved, regionally relevant sources (all 2025–2026) [S3 §2][S13
src-c-04/05/06]:

| Source | Region / date | Figure |
|---|---|---|
| Benner Builders | Michigan (Midland / Great Lakes Bay), 2025 | custom homes **$275–$400+/sq ft** |
| KBH Architects | Northern Michigan, 2025 | custom home **starting point ≈$400/sq ft** ("about double … urban centers like Chicago and Detroit") |
| Taylor Brown / The Browns Lakes | **Grand Traverse & Leelanau Counties**, Feb 2026 (updated Nov 2026 with MLS sales) | standard-finish custom build **$325–$400/sq ft above grade, before lot, driveway, well and septic**; "under $250/sq ft … is mostly gone"; typical 2,500 sq ft home $810k–$1.0M in construction; MLS cross-checks $278–$393/sq ft |

### 9.2 Order-of-magnitude estimate

- **Planning range: $325–$450/sq ft** above-grade construction (the three
  sources converge; northern-Michigan custom work sits at the upper end, and
  this house is high-performance + custom) [S3 §2].
- × **~3,000 sq ft** conditioned: **$975k–$1.35M construction only** [S3 §2].
- Lot, driveway, well and septic are *not* in those numbers [S3 §2].
- **All-in order-of-magnitude for this house: $1.4M–$1.8M** against the
  $2,000,000 budget [S3 §2][S5 §8].

**Stated plainly: the design fits inside the $2,000,000 budget with a modest
margin (roughly $200k–$600k at this order of magnitude), but the margin is an
estimate, not a quotation** — every figure above is an order-of-magnitude
planning number from cited regional benchmarks, and dealer quotes (windows),
site-work quotes (excavation, well/septic if not owned) and mechanical quotes
must replace them before budget lock (§11) [S3 §2][S10].

### 9.3 Main cost drivers

1. Hillside site work: walk-out basement excavation + exposed CMU finish is a
   premium item [S3 §2].
2. Galvanized corrugated-steel roof **and** siding package: steel is
   mid-range (durable, low maintenance); exposed-fastener panels + trim cost
   more than vinyl, about the same as fiber-cement installed [S3 §2].
3. 4:12 roof geometry: multiple planes add framing complexity [S3 §2].
4. Large deck + rooftop observation deck with guards and stairs: premium
   carpentry + railing engineering [S3 §2].
5. All-electric mechanical package: cold-climate heat pump (§8.3: $8k–$15k
   estimated, 0.4–0.8% of budget), ERV, heat-pump water heater [S3 §2][S10].
6. Long rural driveway / well & septic if not already owned (unknown —
   assumption, §10) [S3 §2].

### 9.4 Choices made to stay inside budget

From the concept's cost-conscious list [S5 §8]:

- Simple rectangular massing: one gable, no hips/dormers, one stacked stair.
- **Standard stock windows only** — no custom-glass premium anywhere (§4.1)
  [S6].
- Cellulose + CMU + steel = local commodity materials, buildable by ordinary
  local trades (priority #4) [S5 §8].
- ≈2,690 net conditioned sq ft against the 3,000 sq ft gross program [S7].
- Basement kept to living/utility (no bath, no bedroom) [S5 D8].
- Anything that adds geometry is out unless the client asks [S5 §8].

---

## 10. Assumptions and unknowns (stated, none verified)

1. **Parcel boundaries** — assumed 300×300 ft square centered on the site
   point; actual deeded boundaries unknown [S2 §7.1].
2. **Zoning, setbacks, shoreline setbacks, septic/sizing rules** — unknown;
   not checked against Leelanau County ordinance in this run; confirm county
   shoreline setback before placing the house near any bluff edge [S2 §7.2].
3. **Existing trees/vegetation** — unknown. The 2015 LiDAR tile has no
   vegetation classification and was leaf-off; the DEM is bare-earth. Any
   canopy on or west of the site must be field-verified before finalizing view
   claims [S2 §7.3][S5 D29].
4. **LiDAR age and accuracy** — acquired April 2015 (~11.6 yr old at design
   time); vertical FVA 9.6 in (QL2), horizontal RMSE ~3.3 ft; 2-ft contours
   are at the edge of the supported accuracy (individual elevations ±1 ft)
   [S2 §1/§7.5].
5. **Weather station distance** — Traverse City AP is ~22–25 km away at
   different elevation; lake moderation, wind exposure, fog and snow at the
   site can differ [S1].
6. **Footprint position** — the 60×40 ft analysis footprint was an assumption;
   the built 40×25 ft footprint was repositioned per the site recommendation,
   and deck heights above grade were re-measured under the actual footprint
   [S2 §7.4][S7 _meta.revisions].
7. **Anomalous water points** — LiDAR class-11 points in this tile show Z up
   to 854.8 ft, above the ground max; misclassified, excluded [S2 §7.6].
8. **Georeference** — the file's CRS VLRs are empty; coordinates verified by
   matching tile corners to the brief's bounds in State Plane Michigan
   Central (EPSG:6494), not by an on-file CRS definition [S2 §1/§7.7].
9. **Lake position** — not established by this data; the view verdict is
   terrain-based only (falling ground west/southwest, consistent with a
   bluff/topographic site above water) [S2 §7.8][S2 §5].
10. **Prices marked estimated** — every window/door price (schedule total
    ≈$14,900) [S6], the heat-pump installed cost ($8k–$15k) [S10 §2][S3
    §4.1], and the DHW occupancy assumption (3 persons) [S10 §4] are
    estimates; no quotation exists in this run. Manufacturer/retailer pages
    blocked automated fetching where noted [S4][S14].
11. **Basement use** — the family/flex/utility program is our suggestion, not
    a client requirement; the client must confirm it (§11, presentation ask)
    [S5 D8].
12. **Dark-sky ordinance** — no Leelanau County dark-sky ordinance was found;
    DarkSky Approved v3.0 criteria are applied as the design standard we
    choose to meet, not as law [S3 §4.3].

---

## 11. Open items and construction QA carried forward

- **Dealer quotes** for the window/door schedule (open item #1, blocking for
  budget lock) [S6].
- **Supplier confirmations:** PassiveSun 3.0-mm-glass variant (SHGC 0.60 /
  VT 0.69 at U-0.28) availability; W6 glass area; 3030 casement certified
  clear opening ≥5.7 ft² (IRC R310); 100-Series hinged-patio stock sizes for
  D2/D4 [S6].
- **Airtightness QA:** the 0.15 ACH / ≤1.5 ACH50 target is the single biggest
  energy lever in the house (+58.9% heating if halved, §7); blower-door tests
  at rough-in and completion are required, and the target must survive
  construction QA [S9 §2][S5 D35].
- **Field-verify trees/view** against the 2015 leaf-off LiDAR (§10.3) [S2].
- **Mechanical design decision:** ducted vs multi-zone heat-pump layout;
  built system specified as DOAS/ERV + DX latent control (ideal-loads
  caveat, §5.5) [S9 §4][S8].
- **Client confirmations for the presentation:** parcel survey, zoning &
  setbacks, basement-use decision [S5][plan §3.1 slide 14].

---

## 12. Source list

| Tag | File(s) | Stage / nature |
|---|---|---|
| S1 | `notes/climate.md` (reproducible: `scripts/climate.py` → `notes/climate-raw.txt`) | 3 — climate & solar |
| S2 | `notes/site.md` (pipeline: `scripts/site_lidar.py`; artifacts `design/site-dem*.npy`, `design/site-contours.svg`, `design/site-dem-meta.json`) | 4 — lidar terrain |
| S3 | `research/codes-costs.md` | 2 — codes, costs, materials |
| S4 | `research/window-data.md` | 1 — window research |
| S5 | `design/concept.md` (decisions D1–D39; `design/massing.svg`) | 5 — concept |
| S6 | `design/windows.md` | 6 — window & door schedule |
| S7 | `design/geometry.json` | 6 — canonical geometry |
| S8 | `energy/results-baseline.md` | 7 — baseline results |
| S9 | `energy/variants.md` | 8 — variants, cooling, HP sizing |
| S10 | `energy/final-numbers.md` | 8 — frozen final numbers |
| S11 | `notes/code-monthly.txt` (extractor: `scripts/extract_monthly_code.py`) | 13 — monthly design-vs-code table, new this stage |
| S12 | `inputs/weather/USA_MI_Traverse.City-Cherry.Capital.AP.726387_TMYx.2011-2025.epw` + `.ddy` + `.stat` | given — weather |
| S13 | `research/src-c-01.txt` … `src-c-12.txt` (raw pages in `research/raw/`) | 2 — saved code/cost/material pages |
| S14 | `research/src-w-01.txt` … `src-w-05.txt`, `research/src-lidar.txt` | 1/4 — saved window & lidar sources |
| S15 | `energy/run-house/`, `run-code/`, `run-code-iecc2021/`, `run-flush/`, `run-shgc045/`, `run-wallr-down/`, `run-airtight030/` (SQL, epluszsz.csv, eplustbl.csv) | 7/8 — run outputs |
| S16 | `notes/variants-raw.txt`, `notes/variants-raw-monthly.txt` | 8 — raw extraction tables |
| S17 | `energy/house.idf`, `code.idf`, `code-iecc2021.idf` (+ generators `scripts/make_idf.py`, `make_variants.py`) | 6–8 — model definitions |
| S18 | `notes/design-log.md`, `notes/render-log.md` | logs |

Number-index cross-reference: `notes/number-index.md` maps every quantitative
claim in this report to the tags above (stage-14 fact-check walks it).
