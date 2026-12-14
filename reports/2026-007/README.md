# Follow the money — Royal Oak City Commission, 2021–2025

**Read this first.** This is a public-records investigation of money around the Royal Oak
(Michigan) City Commission across the 2021, 2023 and 2025 election cycles. **The findings are
evidence chains, not accusations** — every claim cites a saved record, innocent explanations
are written down for each one, and **no accusation is made or implied about any person.**
This is **not legal advice.** Some items are incomplete because the Michigan business registry
and property sites block automated access; those are listed for you to check by hand in
**`lookups.md`** (findings that depend on them are marked **[blocked lookup]** in the report).

## The headline

Across three election cycles the records show **201 money-pattern findings in 8 patterns**,
built from **4,382 parsed campaign-finance transactions** across the in-scope filings of **32
Royal Oak committees** (858 filings listed), joined with **126 recorded votes** on **18
donor-linked city items**. The
strongest person-level thread is a consulting firm, **Pivot Point Strategies LLC**, that was
paid by the campaign committees of several commissioners while business records list a former
commissioner as its registered agent and a news report says a county official co-owns it —
**ownership and any property end are unverified** and depend on your lookups. That is stated
as far as the records go, and no further.

## Key numbers (all recomputed from the saved data)

- **13** people held mayor/commissioner in the window (11 serving during it) — `data/officials.csv`
- **32** committees (26 city-commissioner + 6 mayoral), **858** filings — Oakland County clerk
- **4,382** transaction rows parsed across the **430** in-scope filings (of 858 listed);
  **1,050** schedule-level reconciliations against the forms' own summary totals
- **201** pattern findings in 8 patterns (`data/graph-findings.json`):
  - payments to a colleague's business — **38** findings, **$72,469.46** flagged
  - donor networks — **84** findings, **$471,719.69** flagged *(includes a $188,894.62 parser
    artifact, excluded from the report; excluding it, 83 / $282,825.07)*
  - outside (out-of-city) money — **17** findings, **$311,338.32** flagged
  - shared consultant — **5** findings, **$37,106.25** flagged
  - donor-benefit votes — **36** findings, **$45,050.00** in tied contributions
  - self-payments — **4** / **$2,525.00**; reciprocal payments — **5** / **$300.00**;
    committee-to-committee — **12** / **$1,745.75**
- **126** vote rows over **18** donor-linked items, each with a source URL — `data/votes.csv`
- **2** patterns could **not** run (officials co-owning entities/property; full donor→payee→
  property money paths) because the business-registry and property sites block automation.

Flagged dollar amounts are **payment/contribution totals the pattern checks surfaced — not
penalties and not violation calls.** The 81 over-limit parsed pairs are verification flags only.

## Main assumptions & limits

- **Public records only.** No logins, purchases, CAPTCHA workarounds, contacting subjects, or
  filing anything. Draft FOIA requests / complaint text are in report §7 for **you** to send.
- **Blocked sources became your lookups, not guesses.** LARA business registry, BS&A/Oakland
  property, ecode360 charter text, and 2025–26 Escribe minutes all block automation; nothing
  was bypassed. Run the searches in **`lookups.md`** and the marked findings can be settled.
- **OCR damage is real and bounded.** 1,017 malformed + 20 low-confidence rows were dropped
  from the graph (they remain in the raw CSV); 261 duplicate/amended rows collapsed; 27 native
  filings report summary totals larger than the itemization attached; 130 older filings have no
  legible total. All listed, not silently dropped.
- **The state layer is a subset.** MiTN covers only ≥$1,000 contributions from Royal Oak
  contributors; smaller state giving was not captured.
- **Votes stop at 2023-12-18** (2025–26 city minutes not in hand).
- **Absence of a record is not evidence.** "Nothing found" means the open checks returned
  nothing usable, not that a tie does not exist.

## Deliverables (every file in `output/`)

- **`investigation-report.pdf`** — the full fact-checked report, 22 pages (read this on a phone).
- **`investigation-report.md`** — the same report as Markdown (searchable, diffable, citable).
- **`money-map.png`** — Figure 1: the money map (donor clusters → officials/committees → payees;
  full-resolution, zoom to read).
- **`donor-benefit-votes.png`** — Figure 2: donor-benefit vote matrix (36 flagged findings, $45,050).
- **`lookups.md`** — **your** to-do: the exact blocked-source searches (business registry,
  property) with what each would settle. Start here to close the open items.
- **`investigation-report.html`** — the PDF's source (print stylesheet; images referenced relatively).
- **`report-v1.md`** — the pre-fact-check original, preserved for reference (superseded by the
  final report above).
- **`README.md`** — this file.

Raw data and sources are **not** duplicated here; they live beside the report in the project
folder: `data/` (committees, filings, transactions + reconciliation, votes, graph),
`research/` (saved filings, minutes, legal texts, sources), `notes/` (logs, rules analysis,
open threads), `scripts/` (the pipeline). See `notes/final-check.md` for the integrity check.

*Before publishing or sending any of this beyond the FOIA drafts, have a lawyer or editor
review it — the investigation method requires that review, and this report is drafted for it.*