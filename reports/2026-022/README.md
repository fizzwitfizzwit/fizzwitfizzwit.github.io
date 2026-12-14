# USA facts — deliverables

**What was made:** the **`usa-facts` skill** — an installable agent skill that turns the
assistant into a USAFacts.org-grade data scientist for US public statistics: the persona and
working principles, a catalog of all 15 named data sources with verified access paths, tested
fetch/chart helper scripts, and a visualization guide. Plus a **demo report** built by following
the skill end to end (real keyless data, 4 charts, 4-page PDF) as proof it works.

## Key facts and numbers
- **15 sources cataloged** (FRED, BLS, BEA, IRS SOI, Census, NCHS/CDC WONDER, NCES, USGS, NOAA,
  EPA, EIA, data.gov, Eurostat, OECD, USAFacts). **24 live probes on 2026-12-11**: 10 endpoints
  verified working keyless, 6 key-required endpoints documented with unauthenticated evidence;
  every response saved under `research/api-tests/`.
- **Demo findings:** US unemployment stands at **4.0% (Nov 2026)**, 2000–2026 average **5.6%**
  (range 3.4% in Apr 2023 to a **14.8% peak in Apr 2020**); each post-2000 recession ended with a
  higher peak (6.3% → 10.0% → 14.8%) and the 2020 shock was the shortest and deepest. The US ran
  below the EU-27 rate in **307 of 321** overlapping months (mean gap −3.0 pp). All figures
  recomputed from the saved CSVs; 93-claim fact-check passed; every chart and PDF page visually
  reviewed and fixed.
- The skill's test suite (`tests/test.sh`) passes from a clean folder: keyless BLS fetch →
  validated CSV → styled PNG → PASS.

## Assumptions and limits
- APIs that need free keys (FRED API, EIA, Census) are **documented with signup instructions but
  no keys were obtained**; the skill gives keyless fallbacks and the demo uses keyless data only.
- Endpoints were verified **2026-12-11** and may change; the skill instructs re-verification
  before relying on any path.
- usafacts.org is treated as the *style reference*, not a scraping target (it is itself one of
  the 15 cataloged sources).
- The skill package is 39.9 KB of plain text, no binaries, no secrets.

## Files
- `README.md` — this summary.
- `usa-facts-skill/SKILL.md` — the skill: persona, workflow, source routing, checklist.
- `usa-facts-skill/references/data-sources.md` — per-agency catalog: API/portal, auth, examples, verified status.
- `usa-facts-skill/references/toolbox.md` — free-software stack (pandas, matplotlib, plotly, DuckDB…) and tested patterns.
- `usa-facts-skill/references/visualization-guide.md` — chart-design rules and the HTML→PDF report pipeline.
- `usa-facts-skill/scripts/fetch_fred.py` — keyless FRED series fetcher (CSV path).
- `usa-facts-skill/scripts/fetch_bls.py` — BLS v2/v1 fetcher, keyless, chunked.
- `usa-facts-skill/scripts/fetch_census.py` — Census fetcher; exits with signup instructions when no key.
- `usa-facts-skill/scripts/chart_style.py` — shared matplotlib style (palette, annotations, source notes).
- `usa-facts-skill/tests/test.sh` — keyless end-to-end test; exits 0 and prints PASS.
- `demo-report/report.pdf` — the 4-page demo report (start here).
- `demo-report/report.html` — its HTML source.
- `demo-report/findings.md` — every number in the report, with data provenance.
- `demo-report/analysis.py` — computes all figures from the saved CSVs (regenerates findings.md).
- `demo-report/charts.py` — renders the 4 charts in the report style.
- `demo-report/fetch_eurostat.py` — the Eurostat SDMX fetch used for the EU-27 series.
- `demo-report/charts/chart1_us_unemployment_2000_2026.png` — 26 years of US unemployment.
- `demo-report/charts/chart2_recession_peaks.png` — the three post-2000 recessions side by side.
- `demo-report/charts/chart3_us_vs_eu27.png` — US vs EU-27 unemployment rates.
- `demo-report/charts/chart4_pandemic_shock_zoom.png` — the 2020 shock, zoomed.
- `demo-report/data/unrate_bls.csv` — BLS LNS14000000, 2000-01..2026-11 (322 months).
- `demo-report/data/unrate_fred.csv` — FRED UNRATE mirror (cross-check, max diff 0.0 pp).
- `demo-report/data/usrec_fred.csv` — FRED USREC recession-month flags.
- `demo-report/data/eurostat_unrate_eu27.csv` — Eurostat une_rt_m, EU-27, 2000-01..2026-10.
- `demo-report/data/eurostat_unrate_eu27.meta.json` — Eurostat series metadata/vintage.
- `demo-report/data/_bls_a.csv`, `_bls_b.csv` — raw BLS v2 response chunks behind unrate_bls.csv.

**Adoption:** the same package is proposed at `skills-proposed/usa-facts/` (per the
skill-proposals rules). Since the assignment *was* to create a skill, that proposal is the
adoption path — once approved it becomes available in future sessions.
