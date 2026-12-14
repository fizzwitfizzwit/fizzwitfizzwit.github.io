# Southeast Michigan corruption cases, ≈2003–2026 — and a pattern read on Royal Oak

**What was made:** a fact-checked report (PDF) cataloguing 16 southeast-Michigan corruption cases the FBI/DOJ
took public action on, the two cases you named resolved, a data-backed look at the Royal Oak
population-vs-construction puzzle, and a clearly-labelled hypotheses section. Every claim cites a saved source.

## Key findings / numbers

- **Your two named cases, resolved:**
  - *"Rizzo trash"* = **Charles B. "Chuck" Rizzo**, Rizzo Environmental Services — bribery of Macomb County
    officials to protect his trash-hauling business (+ ~$900K embezzled from his own investors).
    Sentenced to **5½ years (66 months), Apr 23 2018**.
  - *"Corrupt drain commissioner"* = **Anthony Marrocco**, Macomb County Commissioner of Public Works
    1993–2016 — extorted builders/contractors (fundraiser tickets, permits, payments). Convicted of extortion;
    sentenced **Mar 16 2023** (3 months + 14 months home confinement + $50K fine).
  - Both grew out of the same Macomb probe: **22 convictions, incl. nine public officials**.
- **Catalogue size: 16 cases (2003–2026)** — 12 ended in conviction, 3 in guilty pleas, 1 pending indictment;
  Macomb (5), Wayne (7), Oakland (3), one multi-county labor case. All FBI/DOJ public actions.
- **The Royal Oak puzzle:** population peaked at **86,238 (1970)** and was **58,211 (2020) — 32.5% below peak**,
  while city records document a **$197.5M five-year capital program**, **~$6.0M/yr TIF capture** for the
  downtown authority, and **360 announced housing units — all on infill/redevelopment sites**. The report
  examines this honestly: six neutral explanations fit on their face (redevelopment cycle, institutional
  investment, housing-policy shift, etc.).
- **Pattern/hypothesis headline:** mechanically, **yes** — the 16 cases show public contracts are an effective
  value-transfer vehicle (7 recurring mechanics, jurisdiction-agnostic). **Evidentially, no** — none of the 16
  cases is municipal construction used to pay off organized crime, and **the research holds no evidence of any
  crime in the City of Royal Oak**. The report closes with 4 labelled hypotheses (H1–H4) and a FOIA-ready
  checklist of records that would settle or retire the question either way.

## Main assumptions and limits (A1–A7 condensed)

- **A1** "Last 20 years" read as ≈2003–2026. **A2** "FBI public action" = indictments/convictions/pleas/
  press releases; pure news allegations excluded or marked. **A3** your two named cases identified to the best
  documented candidates. **A4** the Royal Oak part is pattern analysis and hypothesis, **not accusation**.
  **A5** public records only; no FOIAs filed (draft text provided). **A6** flat-population + high-construction
  treated as a puzzle to examine, not evidence. **A7** earlier project 2026-007 data reused and cited.
- **Standing caveat:** evidence chains, not accusations. No named person or company in the City of Royal Oak
  is accused or suspected of anything; named entities appear only as parties to resolved, cited court cases or
  as documented public facts. **No evidence of crime is asserted about Royal Oak. This is not legal advice.**

## Files

- `output/report.pdf` — the report, 13 pages (read this first).
- `output/report.html` — HTML source the PDF was built from.
- `output/cases.csv` — the 16-case catalogue as data (one row per case: people, scheme, charges, outcome, sources).
- `output/chart-population-vs-construction.png` — Royal Oak population 1950–2020 vs construction milestones.
- `output/chart-case-timeline.png` — all 16 cases on a timeline, grouped by theme.
- `output/README.md` — this file.
- `research/` (62 files) — every saved source page, URL on the first line.
- `data/` — `population.csv`, `construction-notes.csv`, `cases.csv` (working data behind charts/report).
- `notes/` — case catalogue, fact-check log, pattern analysis, visual-review log.
- `scripts/` — reproducible build: `build_report.py`, `make_charts.py`, `extract_claims.py`, `finalize_check*.py`.
- `skills-proposed/` — the reusable technique from this project, proposed as a skill.
