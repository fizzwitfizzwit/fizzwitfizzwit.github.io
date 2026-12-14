# Rent burden in the United States, 2005–2025: what the data behind two viral slides shows

**Status:** FINAL — fact-checked (stage 6: 29 claim groups PASS, all corrections applied) and
visually reviewed (stage 7, deck closed clean). All numbers cite saved sources
(`research/src-NN.txt`, listed in `data/sources.csv`) and project CSVs
(`data/rent-income-timeseries.csv` = TS; `data/state-rent-ratios.csv` = ST).

## (a) The two source slides, and the data behind them

The owner attached two Instagram screenshots of a carousel post by **@usafacts**
(map screenshot `intake/1000187872-jpg`, line-chart screenshot `intake/1000187873-jpg`; post status
2132481246320107941, posted 2026-12-14, src-02):

1. **Slide 1 — choropleth map**, "Where is rent most and least affordable": ratio of median
   gross rent to median renter household income by state, 2025, color scale 23.0%–37.0%,
   "Source: Census Bureau" (src-01).
2. **Slide 2 — line chart**, "Median rent was 32.8% of median renter household income in 2025":
   national ratio 2005→2025 with the 30% HUD cost-burden threshold shaded, a "Great Recession"
   marker, and an annotation: median rent **$1,557/month** (incl. utilities), median renter
   household income **$4,754/month** (src-01).

**What the data is.** USA Facts' own data page (src-01) cites "American Community Survey
1-Year Data"; the slide vintage is therefore the **ACS 2025 1-year estimates** (released
Dec 2025), not the 2024 release (2024 1-yr national rent is $1,487, ratio 32.77% — does not
match the $1,557 annotation). The two variables are:

- **B25064_001E** — median gross rent (renter-occupied), *includes utilities*, matching the
  slide's label (variable metadata: src-09);
- **B25119_003E** — median household income of renter-occupied households (src-09).

Ratio = median gross rent ÷ (median renter household income ÷ 12). The 30% shading is the HUD
"housing cost-burdened" definition, quoted on the USA Facts page (src-01).

**Reproduction from primary data** (independently re-derived, per verify-numbers-pipeline):

- National 2025: rent **$1,557**, renter HH income **$57,048/yr = $4,754/mo** (src-05, Census
  2025 ACS 1-yr summary file). Re-derived ratio: 1557 ÷ 4754 = **32.75% → 32.8%** ✓ — both
  annotation values reproduce exactly.
- Cross-checks against the USA Facts page text: "high point of 33.8% in 2011" — our series gives
  **33.79% (2011)** ✓; "unchanged 2024→2025 (−0.02 pp)" — ours: 32.77% → 32.75% ✓ (src-01, src-07).
- **All 51 state values** (50 states + DC) reproduce from the 2025 ACS summary file within
  **±0.05 pt** (ST; src-05). Extremes: **North Dakota 22.69%** (slide: 22.7%, just below the
  map's 23.0% floor), Wyoming 23.25%; **Florida 37.15%** (37.1% at 1 decimal — exact 37.1466%,
  matching USA Facts' own page text; the original map image labels it 37.2%), Connecticut
  36.08%. **Puerto Rico is the true maximum at 38.8%** (38.79% re-derived) but is excluded from
  the 50-state choropleth; USA Facts discusses it in the accompanying page text (src-01).
- The caption's "$1,560/month" is the slide's $1,557 rounded up — not a discrepancy (src-01, src-02).

**Bottom line:** every number on both source slides is reproducible from primary Census data.
The deck in `output/slides/` reproduces both slides' data and extends it into the 2005→2025
chronology below.

## (b) Chronology: the rent-to-income ratio, 2005–2025

Ratio = median gross rent ÷ (median renter HH income ÷ 12), ACS. National path:
**30.92% (2005) → 30.63% (2007) → 33.05% (2009) → 33.79% peak (2011) → 30.99% (2019) →
32.75% (2025)** (TS; src-05..08). The rent-burden "problem" is therefore a **2021–2025
phenomenon**, not a decade-long trend.

### Era 1 — the boom (2004–2007): ratio flat at ~30.6–30.9%
- Home prices peaked 2006-07 (Case-Shiller 184.6, +31% from 2004-01); starts 1,911k (2004) →
  2,273k (2006) (src-23, src-21). The ratio did not move: 30.92% (2005) → 30.88% (2006) →
  30.63% (2007) (TS, src-06).
- The 2000s buildup involved GSE mandate effects: Fannie/Freddie "suffered large losses and were
  seized by the federal government in the summer of 2008," having earlier pursued "federally
  mandated goals to increase homeownership" (src-16). **Attribution: markets + bipartisan federal housing policy — no single-party decision.**

### Era 2 — crash and aftershock (2007–2011): ratio spikes to 33.79%
- Prices −25% from the 2006-07 peak to early 2011 (184.6 → 139.0); the true trough was 2012-02
  at 134.0, −27% from peak (src-23). The 2009 ratio jump (31.01% → 33.05%) is an
  **income-collapse effect**: renter income fell 4.1% ($2,658 → $2,548/mo) while rent rose 2.2%
  ($824 → $842) (TS, src-06). **Not a policy that raised rents.**
- **ARRA 2009** (Democratic Congress; Obama signed 2009-02-17): $787.2B CBO deficit impact
  (src-11). HUD administered only **$13.61B (~1.7%)**, "nearly 75 percent" passed to state and
  local recipients, focused on assisted-housing improvements — **minimal direct
  housing-construction content** (src-14). The ratio stayed elevated 2009–2011 because of the
  recession's income losses, not stimulus construction. This is the item most often mis-cited as
  "Democrats caused rent burden"; the data does not support it.
- **Dodd-Frank + CFPB** (Democratic Congress; Obama signed 2010-07-21; created CFPB)
  (src-12, src-15). Mortgage credit tightened (ability-to-repay/qualified-mortgage rules) while
  starts stayed depressed: 2,273k (2006) → 478k (2009-04) → 630k (2011), **−72%** (src-21);
  construction employment 4,546k (2007-09) → 4,129k (2010-01), −9% (src-22). **Blame assessment:
  partial** — credit tightening is documented and plausibly slowed for-sale supply, but the
  rent ratio trended down from its 2011 peak to 30.99% (2019), with a small uptick in 2018
  (31.18% → 31.32%) (TS, src-07).
- Post-2007 building collapse and labor exit were driven by the crash, credit conditions, and
  local zoning — not a party decision (src-21, src-22, src-38). Fannie Mae: "Fewer new homes were
  built in the 10 years ended 2018 than in any decade since the 1960s" (src-38).

### Era 3 — recovery (2012–2019): ratio falls back to ~31%
- Renter incomes rose 33% ($2,657 → $3,540/mo, 2012→2019) while rents rose 24%: ratio fell
  33.27% → 30.99% (TS, src-07). HUD appropriations peaked FY2010 then were cut (FY2013 −15% vs
  FY2010; net budget authority −36%; but Section 8 rental assistance +120%) — congressional,
  bipartisan (src-37). Single-family rentals grew post-foreclosure to a 15.2M peak (2016); by 2021
  14.3M renter households (~33% of renters) lived in single-family homes (src-39) — a market
  response, not a policy decision.
- Meanwhile the **housing shortage** estimates: 3.8M units by 2019 (Fannie Mae, src-38), growing
  52% in 2018–2020 (src-31).

### Era 4 — pandemic and the 2021–2025 rise: 31.21% → 32.75%
- **CDC eviction moratorium**: order 2020-09-04 under the **Trump** administration/HHS
  (src-17); extended 2021-01-29 and 2021-03-28 under **Biden**/CDC, and by Congress via CAA 2021
  §502 with **$25B** emergency rental assistance (bipartisan Congress, Trump signed)
  (src-24); **ARPA 2021** added **$21.55B** ERA (Democratic Congress, Biden, src-24). The
  moratorium blocked evictions — tenant protection, not a rent driver — and spanned both
  administrations. Rents rose anyway: BLS renters' rent index, annual averages, +2.6% (2021),
  +5.7% (2022), +7.5% (2023) (src-25, CUSR0000SEHC); ACS rent $1,096 (2020) → $1,300 (2022) (TS).
- **2021–23 demand forces**: pandemic demand shift plus materials/labor shortages
  (src-38); net international migration 376k (2021) → 1.67M (2022) → 2.26M (2023) (src-30).
  Border policy is bipartisan/complex — not a one-party rent decision.
- **Fed tightening (2022–23)**: FEDFUNDS 0.08% (2021-12) → 5.12% (2023-07) (src-20); 30-yr
  mortgage 2.65% (2021-01) → 7.79% (2023-10) (src-19). Lock-in suppressed for-sale inventory,
  pushing buyers into renting. **The Fed is not a party** — it responds to inflation.
- **Supply gap persists**: Freddie Mac estimates **3.7M units short as of 3Q24** (src-32);
  wider estimates 4–7M with rents +30% since 2017 (src-31). The ratio climbs back to 32.75%
  (2025) ≈ the source slide's 32.8% (TS; src-05).
- **TCJA 2017 SALT cap** (Republican Congress; Trump signed, 2017): $10k deduction cap,
  raising costs for *homeowners* in high-tax states; limited direct effect on renters
  (src-28). Included for balance: the record contains Republican-era decisions too, but none is
  a clean cause of rent burden.

## (c) Attribution: who decided what

The owner asked for a narrative of "how Democrats created this issue." The honest, data-based
answer — stated plainly so the deck stays credible on social media — is:

**The rise in rent burden is not attributable to any single party's decisions.**

| Actor (party/administration) | Decision | What the data shows |
|---|---|---|
| Democratic Congress / Obama | ARRA 2009, $787.2B (src-11) | ~1.7% ($13.61B) went to HUD, mostly pass-through to state/local; minimal construction content (src-14). Ratio rise tracks the recession's income collapse, not stimulus (TS 2009–2011) |
| Democratic Congress / Obama | Dodd-Frank + CFPB, 2010 (src-12, src-15) | Credit tightening is documented and plausibly slowed supply, but the ratio trended down 2011–2019 (33.79% → 30.99%, small 2018 uptick, TS src-07). Effect on rent burden is indirect and contested → **partial** |
| Republican Congress / Trump | TCJA SALT cap $10k, 2017 (src-28) | Mechanism hits homeowners in high-tax states, not renters. **Partial at best** |
| Bipartisan Congress / Trump | CAA 2021: CDC moratorium extension + $25B ERA (src-24) | Tenant protection/demand-side relief; did not raise rents |
| Democratic Congress / Biden | ARPA 2021, $21.55B ERA (src-24) | Relief, not a rent driver |
| Trump admin → Biden admin (CDC) + Congress | Eviction moratorium 2020–21 (src-17, src-24) | Spanned both administrations; protected tenants |
| Bush admin / Congress | TARP 2008; GSE conservatorship (src-33, src-16) | Crisis response, not a rent-burden cause |
| Bipartisan Congress | HUD funding cuts post-FY2010 (src-37) | Cross-party budget action; Section 8 assistance grew +120% |
| Local governments (all parties) | Zoning / land-use regulation (src-34, src-36, src-31) | NBER consensus: constrains supply, raises costs. Municipal, bipartisan, decades old — **not a federal party decision**; the dominant structural force |
| Federal Reserve (not a party) | 2022–23 rate hikes (src-19, src-20) | Anti-inflation response; lock-in suppressed for-sale supply |
| Markets / private investors | SFR buildup post-foreclosure, 15.2M peak 2016 (src-39) | Market response to distress sales |

**What the data does not support:** (1) single-party causation — the ratio rose across
Democratic, Republican, and split-control eras; (2) ARRA as a rent driver; (3) the eviction
moratorium as a rent-raiser. **What it does support:** the burden is a 2021–2025 phenomenon
built on a 3.7M–7M-unit supply gap accumulated mostly 2008–2019 under mixed governance,
compounded by pandemic forces, immigration demand 2021–2023, and Fed tightening — plus local
zoning (src-31, src-32, src-38; TS). The two documented party-labeled decisions with the most
plausible rent linkage (Dodd-Frank credit tightening; SALT cap) each show limited or
contrary effects in the ratio series.

## (d) Method, data vintages, sources, limits

**Data vintages.**
- Slide vintage: **ACS 2025 1-year estimates** (released Dec 2025), tables B25064 (median gross
  rent) and B25119 (median renter HH income) — src-05, src-09.
- Timeseries 2005–2009: Census ACS 1-yr Summary File zips (src-06). 2010–2019 and 2021–2025:
  data.census.gov table API, keyless (src-07); api.census.gov itself is key-gated ("Missing Key"
  response saved as evidence).
- **2020 caveat:** no official 2020 ACS 1-year estimates exist (pandemic; only experimental
  releases, src-10). The 5-year 2016–2020 US estimate (rent $1,096, income $42,147/yr → 31.21%)
  is used for that year and flagged in the CSV `note` column (src-08).
- Policy/market sources are a mix of primary documents (CRS, HUD, Federal Register, FRED/BLS/
  Freddie data) and secondary syntheses (Wikipedia housing-shortage pages, NBER abstracts),
  flagged as such in `research/notes.md`.

**Sources:** 36 listed sources in `data/sources.csv` (src-01…src-39; ids 13, 18, 26 were failed/weak
fetches, deleted); 28 saved as page text in `research/`, Census primary data under `data/raw/`,
social posts cited by URL/ID (src-02…src-04). Full log with fetch failures in `research/notes.md`.

**Limits.**
- ACS medians are survey estimates; the 2020 timeseries point rests on a 5-year substitute.
- Causal attribution from observational data is inherently limited; "partial" labels reflect
  contested mechanisms (credit tightening, investor concentration), not settled findings.
- The source post's caption rounds rent to $1,560; the slide's $1,557 is the exact ACS value —
  both reported.
- Puerto Rico (38.8%) is the true 2025 maximum but is excluded from the 50-state map, matching
  the source slide's own coverage.

**Assumption stated in plan.md:** the owner asked for a "how Democrats caused this" narrative.
This report and the deck attribute every documented decision to its actual party/administration
and state honestly where the evidence does not support single-party causation. That is the most
useful, postable reading of the request: a sourced, chronological, data-first story that survives
fact-checking on social media.
