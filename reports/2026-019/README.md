# Follow the money — Oakland County Commissioner Dave Woodward

**Final investigative report · 2026-12-11 (UTC) · project 2026-019 · not legal advice.**
Language rule: "records show…" — patterns, not accusations. Money is fungible: a path shows a
route, not a specific dollar. Gaps: "unknown, not absent."

## What was made

A cited public-records investigation of Dave Woodward (chair, Oakland County Board of
Commissioners): 21-page report (`report.pdf`), three charts, three CSVs, plus every script and saved
source. 535 claims fact-checked (527 confirmed, 8 corrected); 71/71 totals recomputed from raw
CSVs; every page and chart visually reviewed.

## The nine owner questions, in one line each

1. **Woodward and his donors:** outside-district labor and PAC money, not district residents —
   $116,660.17 / 317 donors / 434 gifts (1997–2024); top 10 = $44,077.46 (37.8%); no loan or
   indebtedness signal.
2. **His businesses:** Pivot Point Strategies LLC (co-owner, medium-high confidence);
   Woodward & Associates L.L.C. (owner, high).
3. **Co-owned:** Pivot Point with Kyle Dubuc (claimed co-owner, low-medium); Blue Haven Beach
   Resort with Mayor Fournier and "other elected officials" (medium-low).
4. **His wife's businesses:** none found — Stacie Woodward is an Oakland Schools ISD consultant; no
   business/LLC ownership in accessible records.
5. **Relatives' businesses:** no record found (documented negative; privacy rule keeps family out
   of scope).
6. **Campaign payments to those businesses:** yes for Pivot Point — $257,627.69 / 100 rows ($7,747.06
   from his own committees + $249,880.63 from 27 others); Woodward & Associates: zero campaign money
   (one $500 Oakland Schools check, 2025); Blue Haven CU: zero; Sheetz: zero federal payments of record.
7. **Past court cases / legal issues:** one active case — his own recall appeal (pending 2026-09-30,
   now moot); one historical named-defendant case (Waeschle: no ethics adjudication or enforcement
   finding); no disclosure enforcement anywhere.
8. **Associates he may be indebted to:** small-dollar mutual-giving circle (Coulter, Chanda,
   Trebilcock, Knaggs, Ellison) and network-PAC overlap; no donor→public-money receipt in available
   data; one conflict-shaped fact: a vendor-paid trip (§8).
9. **Anything else unethical:** §8 — a vendor paying into his own firm, vendor-paid trips, a
   disclosure/ethics pattern, no expected recusal on record. Patterns and rule gaps, stated
   neutrally; not legal conclusions.

## Key numbers (verified against CSVs; `notes/stage9-numbers.md` 71/71)

- `woodward-money.csv`: **1,047 rows / $511,523.45** — mixes directions; not a "received" total.
- Into his committees $116,860.17 / 435 rows (incl. one $200 payer-side record; donor-side
  $116,660.17 / 434); out to others $37,577.36 / 177 rows / 79 committees; vendors paid $98,395.09 /
  251 rows; other committees paid watchlisted businesses $255,204.96 / 177 rows — **not money into
  Woodward's campaigns**.
- No reviewed Board vote involved Pivot Point or the other watchlisted businesses; the county
  vendor/AP ledger was not retrievable (FOIA drafts in §10).

## Assumptions and limits

- Coverage gaps are "unknown, not absent": no searchable Michigan payee database; some early
  filings image-only or partial (~$12,800 hole); LARA registry blocked (403 saved).
- Ownership is news-reported, not registry-verified (four outlets for Pivot Point; three WXYZ
  reports for Woodward & Associates). Reused 2026-011 sweep ($253,603.06 / 98 payments),
  re-verified row-by-row.
- **Not legal advice** — have a lawyer or editor review before publishing.

## Files in this folder

- `report.pdf` — the report, 21 pages, page-numbered (start here).
- `report.md` — editable master · `report.html` — print layout the PDF is built from.
- `woodward-money.csv` — every counted transaction: direction, layer, source file+ref, confidence.
- `donors-top.csv` — top 40 contributors with cross-links and per-row sources.
- `entities.csv` — 17-entity map: owners, roles, confidence, what would settle each.
- `chart-donors.png`, `chart-payments.png`, `money-flow.png` — charts; money-flow is the one-page
  money map (full-res).
- `README.md` — this file.

## Where the evidence lives

`research/` (58 cited saved sources) · `data/` (raw filings, graph, coverage) · `scripts/`
(rebuild pipeline) · `notes/` (stage logs, `factcheck.md`, `visual-review.md`, `stage9-numbers.md`).