# Rent-affordability slides + report — what you got, and what the data says

**Made for:** the two USA Facts Instagram slides you sent (choropleth map + rent-to-income
line chart), rebuilt from the primary Census data they cite, extended into a 12-slide
chronological story with every number sourced and fact-checked.

## Headline findings
- **National 2025:** median rent was **32.8%** of median renter household income —
  rent **$1,557/mo**, renter income **$4,754/mo** ($57,048/yr). Both slide numbers reproduce
  exactly from the Census ACS 2025 1-year estimates (tables B25064, B25119).
- **States (2025):** range **22.7% (North Dakota, lowest) → 37.1% (Florida, highest** of the
  50 states + DC; Connecticut 36.1% next). Puerto Rico is the true maximum at 38.8% but is
  excluded from the source map. All 51 state values reproduce within ±0.05 pt.
- **Chronology headline:** the ratio was flat at ~30.6–30.9% for 2005–2007, peaked at **33.8%
  in 2011** (post-crash), fell back to 31.0% by 2019, then climbed to **32.8% by 2025**.
  The "rent burden problem" is therefore a **2021–2025 phenomenon**, not a decade-long trend —
  driven by the pandemic-era demand/credit shock, the Fed's rate hikes (mortgage 2.65% → 7.79%),
  the construction collapse (starts 1.66M → 0.48M at the crash; still ~2M short of demand),
  and policies of **both parties** across two decades.

## The assumption you should know about (stated plainly)
You asked for slides showing "how Democrats caused this." The data does not support
single-party causation: the ratio rose and fell under both parties, and the causes are
multi-factor. So the deck does the honest version — it attributes each **documented decision**
to its actual party/administration (ARRA 2009, Dodd-Frank/CFPB 2010, CDC eviction
moratoria 2020–21, TCJA 2017, plus Bush-era TARP and Congress-mandated factors), states
plainly where the evidence does **not** support single-party blame (slide 10), and keeps
every claim data-first and citable so it survives scrutiny if posted.

## Main limits
- **ACS vintage:** the slides use the **2025 ACS 1-year** estimates (released Dec 2025);
  the 2020 timeseries point has no official 1-year release (pandemic), so the 5-year
  2016–2020 estimate is used and flagged.
- **Medians, not microdata:** everything is median-based tabulations, not household-level
  micro data; causal attribution from observational data is inherently limited.
- 36 sources listed in `output/data/sources.csv`; 27 saved as page text in `research/`,
  Census raw files in `data/raw/`; social posts cited by URL (captured in the intake
  screenshots).

## Files (one line each)
- `slides/slide-01.png` … `slide-12.png` — the carousel, 12 slides, exactly 1080×1350 (Instagram-ready).
- `slides.pdf` — same 12 slides as a 12-page PDF (for sharing/printing).
- `report.md` — full sourced report: data reproduction, 2005–2025 chronology, era-by-era
  policy/market analysis, what the data does and doesn't support, full source list.
- `report.pdf` — the report as a 6-page A4 PDF.
- `slides-html/slide-01..12.html` — slide sources (editable; re-render with the
  instagram-carousel skill).
- `data/rent-income-timeseries.csv` — national rent, renter income, ratio, 2005–2025 (21 rows).
- `data/state-rent-ratios.csv` — all 51 state values, 2025 (rent, income, ratio).
- `data/sources.csv` — all 36 cited sources with URLs and what each supports.
- `charts/` — the four charts (timeseries, choropleth, permits, attribution) as PNGs,
  regenerated from the CSVs by `scripts/make-charts.py`.

**Next step for you:** post `slides/slide-01.png` … `slide-12.png` as an Instagram carousel
(in order), or share `slides.pdf`. Nothing has been published or sent anywhere.
