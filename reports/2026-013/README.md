# Why did immigrant-services funding in Oakland County rise in 2021?

This is the follow-up report you asked for, to the earlier "Who Pays for Immigrant
Services in Oakland County?" (project 2026-009). It takes your four questions — why
funding "nearly doubled", whether the jump tracked the immigrant population, whether
it hints at a larger undocumented population than officials admit, and whether
bussed/flown arrivals would be documented anywhere — and answers each with numbers
traceable to saved sources: IRS Form 990 e-file XMLs, USASpending award data, Census
ACS, DHS/ORR/State Department statistics, and state records. Every claim carries a
numbered citation; the data sits in the CSVs listed below so you can recut it.

**Start with `report.pdf`** (9 pages, phone-readable; `report.html` is the editable
source with the same content and charts).

## Key findings — your four questions

1. **Why did funding rise?** Mostly *who was counted*, plus a real but smaller
   program-funding wave. The pooled "$96.4M → $153.4M (+59.2%)" picture is **84%
   organizations missing from the 2020 pool** — $19.2M from Jewish Family Service
   (no FY2020 e-file exists in any IRS index) and $28.7M from three orgs the earlier
   dataset had not cached (their FY2020 filings do exist; now filled). Like-for-like,
   the six comparable orgs grew **+11.1%** ($120.8M → $134.2M), driven mainly by
   Samaritas's government grants (**+$10.6M, ~79% of the rise**) — federal refugee-
   resettlement, unaccompanied-children and resettlement-program money rebounding
   after the FY2020 trough, plus American Rescue Plan money reaching the same orgs
   through Michigan state agencies. Funding then **fell 4.5–6.1% in FY2022**.

2. **Proportional to the immigrant population?** **No.** Official ACS data show the
   foreign-born population growing just **+1.3%** (Oakland County), **+2.6%** (Detroit
   metro) and **+1.6%** (Michigan) in 2021. Even the conservative like-for-like view
   (+11.1%) outpaced population by ~ten points; funding per foreign-born resident in
   Oakland County rose $739 → $811. The wave was policy- and program-driven, not
   population-driven.

3. **Does the jump indicate more undocumented immigrants than officials admit?**
   **The funding record cannot be read that way.** Every documented driver is program
   money for legal arrivals and status-blind services (refugee resettlement —
   Michigan: 534 refugees FY2021 plus ~1,734 Afghans after the withdrawal — plus
   unaccompanied-children, victim-services and health-navigation awards), not payment
   keyed to population size. Published unauthorized-population estimates (national
   ~10.5M–15.8M depending on source/method; Michigan ~80,000, MPI mid-2023) show no
   hidden surge funding could be tracking. A funding jump is evidence of policy and
   money flows; this one neither supports nor refutes any claim about how many
   undocumented people live here.

4. **Would bussed/flown-arrival documentation exist somewhere?** **Yes — for the
   programs that actually operated, and most of it is already public.** Operation
   Allies Welcome placed 1,734 Afghans in Michigan in its first five months, with
   federal dollars traceable through USASpending and 990s. Detroit appears on the
   list of 45 US cities' airports that received CHNV humanitarian-parole flights —
   a list made public only through a FOIA request and congressional subpoena, which
   is itself proof this documentation exists and can be extracted. Organized busing
   (Texas moved 100,000+ to six cities) did **not** include Michigan; what reached
   Michigan was largely self-directed migration, whose records live with CBP
   processing files, city/county shelter contracts (FOIA-able) and the nonprofits'
   own filings. Report §6 maps every route.

## Main assumptions and limits

- **Assumptions (from the plan, A1–A6):** "funding" = revenue of the same 9 orgs as
  the earlier report, measured from IRS 990 filings; your "nearly doubled" premise
  was checked honestly rather than assumed (it is +59.2% pooled, mostly a coverage
  artifact); the undocumented-population question is answered as an evidence
  question, neutrally; "bussed and flown" is treated as a records question, not an
  allegation; deliverable form follows the earlier report you liked; "official data"
  = Census/ACS, state, MPI/Pew, USASpending/DHS/State Dept, each cited.
- **Limits (report §7):** 990s don't itemize most donors (categories, not names);
  filing-year gaps (JFS has no FY2020 e-file anywhere; FernCare none FY2020/21;
  Oakland Thrive starts FY2023) keep those orgs in pooled views only; the
  government-grants line isn't comparable across all orgs/years (2020/22 totals are
  lower bounds); USASpending subaward rows include modifications and must not be
  naively summed; three dataset rows are JSON-LD fallbacks, not XML; fiscal years
  end in different months by org; unauthorized-population estimates are uncertain
  (national spread ~10.5M–15.8M, ~50% wide); public-records-only — a missing record
  means the public record doesn't show it, not that nothing happened. Two findings
  are flagged partly unresolved: Samaritas's FY2022 gov-grant drop (−$12.2M) has no
  single documented cause, and CCSEM's FY2021 +92% program-service rise has no
  public figure.

## Files in `output/`

- `report.pdf` — the report: 9 pages, all four answers, charts, numbered citations (§8).
- `report.html` — editable source of the same report (charts linked relatively).
- `figures/funding-by-year.png` — pooled + same-org revenue by year, FY2020–FY2022.
- `figures/jump-waterfall.png` — decomposition of the +$57.07M pooled rise: organic vs coverage artifact.
- `figures/org-deltas.png` — per-org revenue/gov-grant changes 2020→2021 and 2021→2022.
- `figures/gov-grant-share.png` — government-grant share of revenue by year.
- `figures/funding-vs-population.png` — funding growth vs official foreign-born population growth.
- `funding-comparison.csv` — 38 rows: every org-year FY2020–22 with revenue lines,
  driver notes, and a source citation per row (cached IRS e-file XML or documented
  negative search), plus subtotal/decomposition rows.
- `population.csv` — 130 rows: Oakland County / Detroit MSA / Michigan foreign-born
  counts and unauthorized-population estimates 2019–2023, each row citing its saved
  source (identical copy of `data/population.csv`, which the report cites).
- `README.md` — this file.

*Fact-checked (116 claims against saved sources, 15 corrections applied) and
visually reviewed (all 9 pages + 5 charts, two passes). Verification log:
`notes/final-checklist.md`.*
