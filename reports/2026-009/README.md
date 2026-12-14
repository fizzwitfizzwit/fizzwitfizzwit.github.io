# Who Pays for Immigrant Services in Oakland County?

An investigative-style research package: the nonprofit organizations in
Oakland County, Michigan that serve immigrants and refugees — including
undocumented residents — and where their money comes from, traced through IRS
Form 990 public filings.

**Start with `report.pdf`** (10 pages, phone-readable). The HTML source and
the CSV datasets are next to it if you want to recut anything.

## Key findings

- **9 organizations** serve immigrant/refugee communities in Oakland County
  (out of 34 candidates evaluated; every exclusion is documented with its
  reason). They span immigration legal aid, refugee resettlement, free
  healthcare with no insurance screening, family services, and business
  support for immigrant entrepreneurs.
- Across FY2020–FY2025 (40 org-year filings) they reported a **pooled
  $807,124,029 in revenue** — but that is a ceiling, not an immigrant-services
  budget: three multi-program agencies (Samaritas, Jewish Family Service,
  Catholic Charities SE Michigan) account for **85%** of it.
- The six immigration-focused orgs split the remaining **$121.3 million**.
- Where funders are actually named in the record, it is **mostly government**:
  six named funders — four government (State of Michigan ×2, City of Detroit,
  Oakland County) and two private (Presbytery of Detroit, Ford Philanthropy).
  None discloses a dollar amount.
- Fastest riser: **Detroit Immigrant Center**, revenue **+247%** from FY2020
  to FY2024 as government grants went from $0 to 47% of its revenue.
- Contributions/gifts/grants are 39–57% of revenue every year; program-service
  fee income carries the rest for the larger agencies.

## Main assumptions and limits

- "Help undocumented immigrants" was read broadly: orgs that serve everyone
  regardless of status (e.g. FernCare Free Clinic) count, since few orgs
  literally say "undocumented". The inclusion criteria and every decision are
  in `orgs.csv`.
- "All" is aspirational: discovery used a 14-keyword ProPublica API sweep
  (~3,700 records), 15 web searches and five independent directories, but no
  list is provably complete. The report states coverage honestly.
- 990s do not itemize most donors, so funding is reported by **category**;
  funders are named only where the record names them. No speculation.
- Yearly totals are not like-for-like (orgs file in different years); FY2025
  covers only 4 orgs so far.
- Public records only — no contacting orgs, no paywalls.

## Files

- `report.pdf` — the investigative report (start here).
- `report.html` — editable source of the report; figures referenced relatively.
- `figures/revenue-mix.png` — per-org revenue mix by source category.
- `figures/top-funders.png` — named funders and sector concentration.
- `figures/category-shares.png` — sector revenue shares by year.
- `orgs.csv` — all 34 candidate orgs: mission, evidence of serving
  undocumented immigrants, include/exclude decision + reason + sources.
- `funding.csv` — 40 org-year rows: revenue and expense lines by category
  from IRS 990 filings, each row citing its cached source filing.

Supporting material lives one level up: `../data/` (sector totals, top
funders, analysis), `../research/` (saved sources and cached filings),
`../scripts/` (the full pipeline, reproducibly), `../notes/` (fact-check and
review logs).
