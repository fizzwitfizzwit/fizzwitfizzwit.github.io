# Solar Panels and Permits in Michigan — and the Exact Line for a Portable, Off-Grid Setup

**Project 2026-031 · Prepared for the owner · 2026-12-13**

> **Plain-language disclaimer:** This report is general research, not legal advice. Permit
> requirements depend on the exact installation and on how local officials read their own codes.
> Before building anything, call the City of Royal Oak Building Inspection Department
> (248-246-3210) and run the question script in Section 7. Everything below is cited to saved
> source files in `research/`; tags [S#] resolve to the Sources list at the end.

## Assumptions (from the project plan, restated)

- **A1.** "Oupes mega 5" = the **OUPES Mega 5** portable power station (5,040 Wh). No product
  named "Mega 5000" exists on oupes.com; the ~5,040 Wh capacity likely caused the confusion.
  [S30]
- **A2.** The home is in Royal Oak, Michigan, with a basement that has a window or other access
  point for the panel cable.
- **A3.** The system is temporary/portable (panel on a stand or at a window, not roof-mounted).
  Fixed/roof-mounted variants are covered as the "permit zone" contrast.
- **A4.** No grid tie and no backfeed — the system never touches house wiring or the utility.
- **A5.** This is general information, not legal advice (see disclaimer above).
- **A6.** Michigan code status is as of December 2026, verified against LARA pages at that date.
- **A7.** No HOA review is assumed; if the owner has an HOA, its rules still apply (see §3.5 —
  state law voids outright solar *prohibitions* by HOAs).

---

## 1. Executive summary — the line in plain bullets

- **Michigan has no solar-specific permit law.** Residential solar is governed by the general
  rules of the Michigan Residential Code (2015 edition, currently enforced) and the Michigan
  Electrical Code (NEC 2023 + Part 8 rules). [S10][S11][S14][S16]
- **The electrical line is about *hard-wiring*, not solar.** Cord-and-plug connections of
  approved portable equipment to ordinary outlets need **no electrical permit**. Permanently
  mounting a panel and running its conductors into a building **does**. [S12][S16]
- **The building line is *construction*, not solar.** Attaching anything to the house or erecting
  a permanent structure needs a building permit; a freestanding panel on a stand is not a
  "structure" being built. Ground-mount arrays under Royal Oak's zoning rules can be exempt from
  the state building-permit baseline but still trigger wiring permits if hard-wired. [S11][S24]
- **Zoning is a separate, local game.** Royal Oak's Chapter 770 §770-54 regulates where solar
  may go: ground systems out of front yards, ≤800 sq ft of collectors, ≤20 ft height, 6-ft fence
  or fenced yard, screening, no front-facade mounting. Window/balcony placement is **not
  addressed** in the text — one of the questions for the city. [S24]
- **Utility interconnection rules don't apply here** — they only matter if you tie into house
  wiring or sell power back. This design never does. [S24][S19]
- **The owner's baseline setup — portable panel on a stand outside a window, Anderson cable to an
  OUPES Mega 5 in the basement, computer plugged into the station — falls on the no-permit side
  of both lines**, provided nothing is hard-wired or attached to the dwelling. The moment a
  cable is run through a wall or the panel is bolted to the house, the permit conversation begins.
  [S11][S16]
- **Winter is the real constraint, not permits.** One 240 W panel yields ~329 Wh/day in
  December (NREL) to ~227 Wh/day (conservative ERA5), vs 1,109 Wh/day in July. A laptop is
  coverable; a gaming desktop needs ~5 panels plus heavy battery reliance. [S36][S37]
- **The Mega 5 is listed End-of-Life/sold-out** on oupes.com — verify availability before
  planning around it. [S30]
- **City text caveat:** Royal Oak's ordinance is hosted at ecode360, which blocks automated
  reads; section texts were recovered from Internet Archive snapshots (dated 2016–2024). The
  city began a zoning-ordinance rewrite in September 2026 — re-verify specifics by phone before
  acting. [S22][S23]
- **When in doubt, call.** Building Inspection: 248-246-3210 (Jason Craig, CBO). Planning:
  248-246-3280. Section 7 has the exact script. [S20][S22][S29]

---

<div class="figure">

<img src="permit-flowchart.png" alt="Permit decision flowchart">

<p class="caption">Figure 1 — The permit decision flowchart. Walk the questions for your setup and land on
no-permit, zoning check, building/electrical permit, or utility interconnection. Your recommended
configuration (portable panel → Mega 5 → computer) is the bottom path.</p>

</div>

## 2. The three permission tracks — and why off-grid changes the answer

People merge three different approvals into one idea of "a solar permit." They are separate:

**Track 1 — Building / electrical permits.** A *building* permit is triggered by constructing,
altering, or attaching something to a structure (MRC 2015 R105.1). An *electrical* permit is
triggered by equipping a building with electrical conductors or equipment — broadly written, so
wiring a panel into a building counts unless an exemption fits. [S11][S12][S16]

**Track 2 — Zoning / land use.** Where a structure or collector may sit, how tall, how far from
property lines, whether it blocks light to neighbors. In Michigan this is *entirely local* law
under the Zoning Enabling Act — the state sets no height or setback numbers for solar. [S13]

**Track 2b (Royal Oak adds one more): batteries.** §770-54(D)(4) requires batteries to sit in
enclosures meeting City building and electrical code requirements — a local rule with no state
counterpart for residential solar batteries. [S24]

**Track 3 — Utility interconnection / state energy siting.** Interconnection agreements matter
only if the system ties into house wiring or the grid. Michigan's energy-siting law (PA 233 of
2023) applies only to "energy facilities" — solar ≥50 MW, wind ≥100 MW — sharing one grid point;
a residential off-grid system is outside it entirely. [S19]

**Why off-grid, no-house-tie changes everything:** with no interconnection, Track 3 is out of
scope — no utility application, no net metering, no backfeed hazard. Track 2 still applies to
anything *installed* (ground mounts, roof racks), and §770-54 treats interconnection as
permitted, never required [S24]. Track 1 is the one that decides the owner's actual scenario: a
portable system whose only "connections" are a plug-in solar cable and a cord-and-plug computer
stays on the no-permit side [S11][S16]; hard-wiring the panel into the building crosses the line
[S12].

---

## 3. Michigan state rules (what applies as of December 2026)

### 3.1 Which codes are in force

- The **Michigan Residential Code (MRC) 2015** is the current enforced residential code
  (effective February 8, 2016). [S14]
- The **2021 MRC and 2021 Energy Code rule sets were enjoined before taking effect** by a
  July 7, 2025 Court of Claims stipulated order (*Home Builders Assoc et al v LARA*); LARA's own
  rules page still shows them as open/enjoined, and its code list shows no 2021 residential code
  as current. [S10][S14]
- Commercial codes did advance (2021 Michigan Building Code, 2021 Mechanical/Plumbing), but
  residential requirements live in the MRC. [S14]
- **Consequence:** the enforced MRC 2015 has **no solar-specific sections**. Solar questions are
  decided by MRC Chapter 1's general permit rules plus the Michigan Electrical Code. [S10][S11][S14]

### 3.2 Electrical permit rules

- The State Electrical Code = **NEC 2023 + Michigan Part 8 rules** (effective March 12, 2024).
  [S14][S16]
- Permit trigger: "A person shall not equip a building with electrical conductors or equipment or
  make an alteration of, change in, or addition to, electrical conductors or equipment" without a
  permit. [S12]
- Exemptions from the electrical permit (Part 8 rule 80.19), the ones that matter here: [S16]
  - **Cord-and-plug connections** — installation/replacement of equipment approved for connection
    to suitable permanently installed receptacles. This is the exemption the owner's whole setup
    rides on.
  - Minor repair work (receptacles, switches, cords).
  - Listed irrigation/landscape lighting under MCL 339.5737 exemptions — note the 30-volt line
    there applies only to those systems, not solar. [S17]
- Licensing: electrical work generally requires a licensed contractor, **but a homeowner may do
  electrical work in a single-family home they own and occupy**, and may pull the permit
  themselves. [S17][S12]
- Enforcement: conducted by state, county, or local units; for Royal Oak, **building and
  electrical are both LOCAL** per LARA's Statewide Jurisdiction List (rev. 12/1/2026). [S12][S15]

### 3.3 Building permit rules (MRC 2015 R105)

- Required for constructing, altering, repairing, moving, or changing occupancy of any building
  or structure, and for installing electrical systems. [S11]
- Exempt: one-story detached accessory structures ≤200 sq ft; fences ≤7 ft; decks/porches
  ≤200 sq ft and ≤30 in above grade, unattached; playground equipment; and — the parallel of the
  electrical exemption — **"the connection of approved portable electrical equipment to approved
  permanently installed receptacles."** [S11]
- Exemptions never authorize code violations; inspection still applies. [S11]

### 3.4 What the state does *not* regulate

No state height, setback, or placement rules for solar (zoning is local under the Zoning Enabling
Act, which contains no solar-specific provision). [S13] No state residential solar permit
threshold beyond the general rules above. [S11][S12][S16] A 2013 EGLE local-government guide
shows the common drafting pattern — freestanding solar treated like an accessory structure, with
off-grid systems exempt from utility notification — as context only; Royal Oak's own text is
Section 4. [S19b]

### 3.5 HOA rule

Under MCL 559.307 (Homeowners' Energy Policy Act, effective April 2, 2025), any HOA agreement
that prohibits or has the effect of prohibiting a solar energy system is **invalid and
unenforceable as contrary to public policy**. [S18]


---

## 4. Royal Oak rules — and how they differ from the state baseline

**Source caveat, stated honestly:** the city's ordinance text is hosted at ecode360.com, which
blocked automated reads (HTTP 403 bot wall, documented in [S23]). Sections below were recovered
from Internet Archive snapshots dated 2016–2024. The 2025 chapter landing page still lists §770-54
and shows amendments through 03-10-2025, and no amendment to §770-54 appears in saved commission
minutes 2017–2024 — but **§770-54's text is verified only to a 2017 snapshot**, and the city began
a zoning-ordinance update in September 2026 [S22][S24]. Anything specific here should be confirmed
by phone (script in Section 7).

### 4.1 §770-54 "Wind and solar energy systems" (zoning) [S24]

- Solar is an **accessory use in any district** if incidental to the main use on the lot; no kW
  cap for solar (wind is capped at ≤20 kW).
- **Interconnection is permitted, never required.** Excess power may go to the utility; selling
  off-site is banned except in General Industrial. Off-grid is fully compatible.
- **Ground-mount:** one system per lot; collector ≤800 sq ft; excluded from lot coverage; **never
  in a front yard** (residential/mixed-use districts); accessory-structure setbacks from all lot
  lines; height incl. mounts ≤**20 ft**.
- **Roof-mount:** may exceed the district height limit by ≤15 ft, must stay proportional to the
  building, be effectively **screened**, and sit back from the building edge by its own height
  [S24][S27].
- **Facade-mount:** banned on any front facade facing/visible from a right-of-way; allowed on
  side/rear facades only if not visible from a right-of-way and architecturally integrated.
- **Shading:** must not shade neighbors beyond what a bulk-standard structure would (Dec 21,
  9:30 a.m.–2:30 p.m. EST).
- **Batteries (D)(4):** must be in enclosures meeting City building and electrical code
  requirements. No specific standard is named — a question for the city (script Q5).
- **Safety (E):** ground systems enclosed by a 6-ft fence or within a fenced yard; landscaping
  screening; no exterior lighting.
- **Balcony/window-mounted panels: not addressed anywhere in Chapter 770** (full text and TOC
  searched). Closest analogues are the facade rule and the safety section — script Q4 asks the
  city directly. [S24]

### 4.2 Accessory-structure baseline and a known tension [S26][S27]

General accessory buildings: side/rear yards only, ≤2 per lot, ≤10% of lot area and ≤800 sq ft,
≤13 ft tall (with height bonuses for setbacks). But §770-54 allows ground solar mounts up to
**20 ft** and exempts collectors from lot coverage. §770-54 is the specific provision and
appears to control — **UNVERIFIED interpretation; confirm with the city (script Q3).**

### 4.3 Permits, fees, enforcement [S20][S21][S25][S28][S29]

- Chapter 260 designates the **Building Official** as the agency enforcing the state construction
  codes locally, with a 3-member **Construction Code Board of Appeals** for appeals. [S25]
- The Building Inspection department issues residential and commercial permits and **performs
  electrical, structural, and plumbing inspections in-house** — no contracted inspector found.
  CBO: **Jason Craig**; online permitting via accessmy.gov (PIN from 248-246-3210). [S20]
- Residential fees (eff. 6/28/2016): plan review $100/$250/$425 by size; building permit
  **$12 per $1,000 of estimated cost, minimum $100**; Code Board hearing $375; expired-permit
  reinstatement costs 50% of the original fee. [S21]
- Zoning violations are nuisance per se + civil infraction, ≤$250 first offense, each day
  separate. [S28]
- Code/ordinance questions: phone **Mon–Fri 8–9 a.m. or 3:30–4:30 p.m.**, 248-246-3210;
  24-hour complaint hotline 248-246-3238. No published email — phone only. [S20][S29]

### 4.4 Differences from the state default (summary) [S15][S20][S24][S27]

1. Royal Oak's §770-54 is a full local siting regime (800 sq ft, 20 ft, one per lot, front-yard
   ban, facade-visibility ban, shading, 6-ft fence, no lighting) with **no state counterpart**.
2. Roof-mounted height (+15 ft with screening/edge setback) is a local rule; the MRC is silent.
3. Ground-mount height: state has none; the city says 20 ft (§770-54) vs its own 13-ft accessory
   cap (§770-22) — unresolved tension, see 4.2.
4. Battery enclosures: required by the city; the 2015 MRC has no residential solar-battery rule.
5. Enforcement is local and in-house, with a local appeals board.
6. Interconnection is permitted but optional; off-site sale is banned.
7. Fees and penalties are purely local. [S21][S28]


---

## 5. The owner's scenario, item by item

This section walks the owner's exact setup — panel, cable entry, battery, and computer load — against
the rules established above. Figure 2 shows the whole system at a glance; the subsections that follow
take each piece in turn.

<div class="figure portrait">

<img src="system-diagram.png" alt="System diagram: portable panel, window cable entry, Mega 5 in the basement, computer load">

<p class="caption">Figure 2 — The recommended setup: one portable panel outside, solar cable through a window
(sealed gap), the Mega 5 indoors in the basement, and the computer plugged into the station. Nothing is
attached to the house; no grid tie, no backfeed.</p>

</div>

### 5.1 Panel mounting options, ranked by permit risk

**Rank 1 — freestanding on a portable stand (lowest risk; the recommended baseline).** Nothing is
constructed or attached to the dwelling, so no building permit [S11]. The panel's output reaches
the Mega 5 through its solar input connector, and the computer plugs into the station — every
connection is cord-and-plug of approved portable equipment, which both codes exempt
[S11][S16]. Royal Oak's zoning text doesn't regulate a portable panel on a stand; if it's
placed where it's visible from a right-of-way in a way an official might treat as a "collector,"
that's a zoning question, not a building question — include it in script Q4.

**Rank 2 — window-mounted (foldable panel tilted outside a south window, or a suction/tilt
frame).** Same permit analysis as Rank 1: no attachment to the structure in the building-code
sense if it rests on the sill with no fasteners [S11]. The ordinance is silent on window
placement [S24] — script Q4 asks the city directly. Note: the facade-mount ban (§770-54
(D)(3)(c)) targets panels *mounted to facades*; a panel simply resting outside a window is not
bolted to the facade, but visible-from-the-street placement is worth asking about. Glazing losses
are real (Section 6.3).

**Rank 3 — railing/deck-rail mounted.** Not addressed by MRC 2015; attachment to the dwelling
reads as an alteration [S11], and local zoning/COA rules still apply. Ask before drilling.

**Rank 4 — ground-mount in the yard (zoning-compliant, still permit-light if not hard-wired).**
Royal Oak allows one system per lot, ≤800 sq ft of collectors, ≤20 ft, out of the front yard,
6-ft fence or fenced yard, screening [S24]. Building-permit side: if it qualifies as a ≤200 sq ft
detached accessory structure the MRC exempts it [S11]; but hard-wiring conductors into the
building still needs an electrical permit unless it fits the cord-and-plug exemption [S12][S16].
The 20 ft vs 13-ft internal tension is flagged in 4.2.

**Rank 5 — roof-mounted (permit zone; contrast case).** Attaching a structure to the dwelling
plus permanent conductors is squarely permit territory: building permit (alteration to the
structure) + electrical permit [S11][S12]. Royal Oak adds screening, +15 ft height allowance, and
edge setback rules [S24][S27]. This is the world the owner is *not* trying to enter — and the
report shows exactly where the fence is.

### 5.2 Cable entry into the basement

The clean path: **window or basement-window well → cable runs down into the basement → Anderson
connector into the Mega 5's solar input.** No hole is drilled through framing, no conductor is
"equipped" into the building in the permitted sense, because the cable is a portable-equipment
connection at both ends [S11][S16]. If the owner later wants a sealed, permanent penetration
(grommeted wall pass-through), that starts to look like an alteration/installation — confirm with
the building department first (script Q1/Q2). Weather-seal any temporary window gap with caulk or
a foam sealer; keep the cable off walk surfaces.

### 5.3 Battery placement, ventilation, safety

- **Location:** basement, per the plan — indoors, above freezing. The Mega 5 works (charge and
  discharge) at **32–104 °F**; storage is rated −4–140 °F [S31][S35] but charging is only rated
  above freezing. Michigan basements stay above that;
  an unheated garage or detached shed in winter would not be acceptable for charging.
- **Chemistry:** LiFePO4, 3,500+ cycles at 80% depth of discharge [S30] — the most thermally stable
  common lithium chemistry.
- **Royal Oak rule:** §770-54 (D)(4) requires battery enclosures meeting City building and
  electrical code requirements; no standard is named. A listed portable power station in an
  open basement is the most defensible reading, but this is **script Q5** — ask which standard
  the city applies. [S24]
- **Storage guidance from Oupes:** store at ~60% charge; for long-term storage Oupes recommends a
  full discharge→charge cycle every ~3 months [S31]. Keep the unit's IP21-rated enclosure clear of moisture; don't block vents. [S30]
- **Ventilation:** LiFePO4 off-gassing is minimal compared to older chemistries; normal basement
  air exchange is adequate. No dedicated ventilation is required by any saved source — if the
  city cites a standard in answer to Q5, follow it.

### 5.4 Computer load and runtime math (from `research/sizing-results.txt`)

Usable AC energy from full charge: **4,284 Wh** (5,040 Wh × 0.85, Oupes' own formula) [S30].
December harvest with one Oupes 240 W panel: **329 Wh/day (NREL)** to **227 Wh/day (conservative
ERA5)**; July: 1,109 Wh/day [S36][S37].

| Load | Daily use | Dec solar covers | Runtime on full charge | Days of autonomy, no sun |
|---|---|---|---|---|
| Laptop only (50 W × 6 h) | 300 Wh/day | 110% / 76% | 86 h | 14 days |
| Laptop + 24″ monitor (63 W × 8 h) | 504 Wh/day | 65% / 45% | 68 h | 8.5 days |
| Office desktop ~100 W est. + 27″ monitor (118 W × 6 h) | 708 Wh/day | 47% / 32% | 36 h | 6.1 days |
| Gaming desktop ~350 W est. + 32″ monitor (379 W × 4 h) | 1,516 Wh/day | 22% / 15% | 11 h | 2.8 days |

(Percentages are NREL / ERA5 respectively; laptop-only is 110% / 76% — see notes. Desktop wattages
marked "est." are estimates bracketed by [S34]; monitor figures from [S38].)

Read it this way: **December sun alone is marginal for anything above a laptop**, but the 5,040 Wh
battery is the buffer — 6–14 days of no-sun weather for light loads. Two panels (480 W) cover a
laptop+monitor year-round-ish; three cover an office desktop; a gaming desktop needs ~5 panels and
still leans on the battery. The station's 2,100 W solar input cap is never the constraint —
December sun hours are. [S30][S36][S37]


---

## 6. Step-by-step setup guide

### 6.1 Setup steps

1. **Confirm availability.** The Mega 5 is listed End-of-Life/sold-out on oupes.com [S30]. If it
   is gone, any ~5 kWh LiFePO4 station with a 12–148 V MPPT solar input works the same way —
   re-check that station's solar-input voltage window against the panel's voltages before buying.
2. **Place the panel.** Foldable 240 W panel on its kickstand (or a simple tilt stand) outside a
   **south-facing window** or basement window well; December sun sits low (~22° noon altitude at
   this latitude), so tilt the panel steeply toward the sun. Nothing is attached to the house —
   that is what keeps it on the no-permit side [S11][S16].
3. **Run the cable.** MC4→Anderson solar cable from the panel through the window gap (foam or caulk
   sealing the gap around the cable) down to the Mega 5 in the basement. No drilling, no
   hard-wiring [S11][S16].
4. **Connect.** Anderson plug into the Mega 5's solar input (max 2,100 W, 12–148 V DC, MPPT
   18–140 V; the 240 W panel's OCV 25.88 V sits comfortably inside) [S30][S32][S35].
5. **Plug in the computer** into the station's AC outlets (5× NEMA 5-20R + 1× TT-30R, 4,000 W max)
   — cord-and-plug, exempt [S16][S30].
6. **Verify the line yourself.** Run the Section 7 script with Building Inspection
   (248-246-3210); write down the answer, the name, and the date.

### 6.2 Shopping / verification checklist

- [ ] Mega 5 in stock (or equivalent station: ≥5 kWh, LiFePO4, solar input voltage window
      covering the panel's OCV) [S30][S35]
- [ ] Oupes 240 W bifacial panel (OCV 25.88 V, Vmp 22.5 V, MC4, Anderson cable included) [S32]
      — or 100 W panel (OCV 24.4 V) for a light load [S33]
- [ ] Panel voltage inside the station's MPPT window; panel wattage ≤ station solar-input max
      [S30][S32][S35]
- [ ] Computer's real draw: check the power brick's label (W = V × A); laptops 30–70 W typical,
      large/gaming desktops 200–500 W [S34]
- [ ] Basement stays above 32 °F year-round (working-temp floor for charging) [S35]
- [ ] Window sill/stand sized for the 14.77 lb panel; cable protected from foot traffic [S32]
- [ ] Call logged: Building Inspection 248-246-3210 (permit questions), Zoning/Planning
      248-246-3280 (placement questions) [S20][S22][S29]

### 6.2b Expected performance

See the load/runtime table in Section 5.4 — December solar covers a laptop but not heavier
loads; the battery is the buffer. [S30][S36][S37]

### 6.3 Winter guidance

- **December is the worst month**: 1.96 PSH (NREL) or ~1.35 kWh/m²/day (ERA5) vs 6.6 PSH in
  July [S36][S37]. Plan loads around the conservative end.
- **Keep the station above freezing** — working temp is 32–104 °F; a heated basement is fine, an
  unheated shed is not [S35].
- **Snow and ice**: clear snow off the panel to keep it producing; snow cover can zero output for
  days. Ice formation on the panel surface cuts harvest further.
- **Window glazing**: double-pane glazing can cut harvest substantially more than the 0.70 derate
  assumes — treat window-mounted harvest as optimistic; tilt the panel out and angle it at the
  low winter sun where possible.
- **Long storage**: if unused for a season, store at ~60% charge; full discharge→charge cycle every ~3 months [S31].
- **Snow clearing safety**: don't lean out of windows or onto roofs — a stand at the window is the
  safe way to chase sun angle.


---

## 7. "Questions to ask the city" script

Call **Building Inspection / Code Enforcement: 248-246-3210** (CBO Jason Craig; code questions
Mon–Fri 8–9 a.m. or 3:30–4:30 p.m.) [S20][S29]. For zoning/placement questions, **Planning:
248-246-3280** [S22]. No published email — phone only [S20][S29].

Read this roughly verbatim:

> "I want to confirm permit requirements for a setup: a portable solar panel on a stand (or at a
> window), cable run to a portable power station in my basement that charges my computer — no
> hard-wiring, no attachment to the house, no grid tie.
>
> 1. Does anything in this need a **building permit**?
> 2. Does it need an **electrical permit**, given every connection is cord-and-plug?
> 3. If I instead **ground-mount** the panel in the side/rear yard, what zoning standards apply
>    (§770-54: 20 ft height, accessory setbacks, 6-ft fence, screening) — and is any zoning permit
>    or review required, or only a building permit if wiring is involved?
> 4. The ordinance doesn't mention **balcony- or window-mounted panels** — is there a rule I'm
>    missing?
> 5. §770-54(D)(4) requires battery enclosures meeting City building and electrical codes —
>    **which standard applies to a lithium portable power station** kept in a basement?
> 6. Is **contractor registration** required for anything I do myself in my own home?"

Write down the answer, the name of the person, and the date. If the line is closed, call back
during the published hours or use Planning for zoning. Because §770-54's text is verified only to
a 2017 archive snapshot and the city's zoning-ordinance rewrite began in September 2026 [S22][S24],
this call is the responsible way to pin down the current local answer.

**Remember:** this report is general information, not legal advice. Only the city's building
official can bind the owner with a permit determination.

---

## 8. Sources

Tags [S#] resolve to files saved in `research/` (fetched 2026-12-13; URLs on each file's first
line). [S19b] is the EGLE guidebook.

| Tag | File | What it is |
|---|---|---|
| [S10] | `src-10-lara-currently-open-rules.txt` | LARA — Currently Open Rules (2021 residential codes enjoined) |
| [S11] | `src-11-mrc2015-ch1.txt` | MRC 2015 Ch. 1 (R105.1/R105.2 permits & exemptions) |
| [S12] | `src-12-lara-electrical-permit-info.txt` | LARA electrical permit information (permit trigger, homeowner provisions) |
| [S13] | `src-13-act110-zea.txt` | Zoning Enabling Act, PA 110 of 2006 (MCL 125.32xx) |
| [S14] | `src-14-lara-code-books.txt` | LARA code books — current adopted editions |
| [S15] | `src-15-statewide-jurisdiction-list.txt` | LARA Statewide Jurisdiction List (rev. 12/1/2026) |
| [S16] | `src-16-part8-electrical-code-rules.txt` | 2023 Michigan Part 8 Electrical Code rules (NEC 2023; rule 80.19 exemptions) |
| [S17] | `src-17-mcl-339-5737.txt` | MCL 339.5737 — electrical licensing & exemptions |
| [S18] | `src-18-mcl-559-307.txt` | MCL 559.307 — HOA solar prohibitions void |
| [S19] | `src-19-mcl-460-1222.txt` | MCL 460.1222 — energy-siting applicability (≥50 MW) |
| [S19b] | `src-19b-egle-solar-guidebook-2013.txt` | EGLE "Becoming a Solar-Ready Community" guide (2013) |
| [S20] | `src-20-romi-building-inspection.txt` | Royal Oak Building Inspection dept. |
| [S21] | `src-21-romi-building-permit-fees-residential.txt` | Royal Oak residential permit fee schedule (eff. 6/28/2016) |
| [S22] | `src-22-romi-zoning-ordinance-page.txt` | Royal Oak Zoning Ordinance page (ecode360 pointer; ZO update notice) |
| [S23] | `src-23-ecode360-block-evidence.txt` | ecode360 HTTP 403 block evidence |
| [S24] | `src-24-ecode-770-54-wind-solar.txt` | Royal Oak §770-54 wind & solar (2017 snapshot) |
| [S25] | `src-25-ecode-ch260-construction-code-enforcement.txt` | Royal Oak Ch. 260 construction-code enforcement |
| [S26] | `src-26-ecode-770-8-definitions.txt` | Royal Oak §770-8 definitions (2024 snapshot) |
| [S27] | `src-27-ecode-770-21-height-exceptions-770-22-accessory.txt` | §770-21 height exceptions; §770-22 accessory structures |
| [S28] | `src-28-ecode-770-10-11-admin-770-17-18-fees-violations.txt` | §770-10/11 admin; §770-17/18 fees & violations |
| [S29] | `src-29-romi-code-enforcement.txt` | Royal Oak Code Enforcement contact page |
| [S30] | `src-30-oupes-mega5-product.txt` | OUPES Mega 5 product page (specs; End-of-Life listing) |
| [S31] | `src-31-oupes-faq-mega5.txt` | OUPES Mega 5 FAQ (storage at ~60%, runtime formula) |
| [S32] | `src-32-oupes-240w-panel.txt` | OUPES 240W bifacial panel specs |
| [S33] | `src-33-oupes-100w-panel.txt` | OUPES 100W panel specs |
| [S34] | `src-34-computer-watts.txt` | EnergySage — computer power draws |
| [S35] | `src-35-oupes-mega5-manual.pdf` | OUPES Mega 5 user manual (spec table p.07) |
| [S36] | `src-36-michigan-peak-sun-hours.txt` | NREL PVWatts v8 peak sun hours, Detroit MI |
| [S37] | `src-37-detroit-december-ghi.txt` | ERA5 December GHI cross-check, Royal Oak |
| [S38] | `src-38-monitor-watts.txt` | DeviceTests — monitor power draws |

Research notes: `research/notes-state.md`, `research/notes-local.md`, `research/notes-product.md`;
sizing script output: `research/sizing-results.txt` (`scripts/sizing.py`).
DSIRE and MSU Extension pages were unreachable (documented in `research/notes.md`); the 2013 EGLE
guide and primary law fill that gap. [S19b][S23]

