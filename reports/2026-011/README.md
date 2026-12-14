# Who paid Pivot Point Strategies LLC — read me first

**The question:** which politicians paid Pivot Point Strategies LLC (Royal Oak, MI — Dave Woodward /
Kyle Duboc), and how much, out of their campaign finances?

**The answer, in brief:**

- **26 politicians** paid the firm **$250,603.06** in counted campaign expenditures — 97 payments
  from 27 politician committees, dated **2014-02-12 → 2026-11-06**.
- Adding one $3,000.00 payment from a ballot-question committee (Michigan One Fair Wage — not a
  politician), the counted grand total is **$253,603.06** across 98 payments and 28 committees.
- **Biggest payers:** Jim Nash (Oakland County Water Resources Commissioner) **$86,181.89**;
  Michael Fournier (Royal Oak mayor) **$44,706.64**; Melanie Macey **$15,325.00** (city + state
  committees); Theresa Orlaske-Rich $13,825.00; Jim Ellison $11,050.00.
- The purposes are ordinary vendor work — mailers, design, consulting, GOTV phones. The records
  show disclosed payments, not misconduct; this report makes no allegation.
- **Coverage caveat:** payments from Michigan counties outside Oakland are **unknown, not absent** —
  no other county in the state hosts a searchable payee database.

**Key assumptions and limits**

- "Paid from campaign finances" = expenditures by candidate/officeholder committees in public
  filings; city/taxpayer contract payments and contributions to the owners' other businesses are
  out of scope.
- Ownership is reported with confidence levels, not as fact: Woodward's ownership is backed by four
  independent outlets but not by the registry (LARA blocks automated access — 403 evidence saved);
  Duboc is the registered agent, and no saved source states outright that he owns the LLC.
- Two flagged records (Cyndi Peltonen's twin MiTN entries, $0.50 apart) are excluded from all
  totals pending review; if both are real, the grand total would be $269,000.28.
- OCR noise was handled by verifying every matched row against its filing page image; a
  differently-named "Pivot Point Consulting" ($7,950) is excluded and flagged separately.
- Every number below comes from `output/pivot-payments.csv` via `scripts/aggregate.py`; every
  citation resolves to a saved file in `research/` or `notes/`.

**Files**

- `output/report.pdf` — the full report (5 pages): ownership profile, per-politician payment
  table, top-10 payments, method, coverage, limits, sources.
- `output/report.md` — the editable markdown master of the same report.
- `output/pivot-payments.csv` — the raw answer: 100 payment rows (98 counted + 2 flagged), each
  with politician, office, committee, amount, date, purpose, filing URL + page, confidence.
- `output/chart-payments-by-politician.png` — bar chart of totals per politician, labelled to the cent.
- `output/README.md` — this file.

**Where the evidence lives**

- `research/` — every saved source: registry records, news articles, saved search pages (MiTN,
  Oakland portal, FEC), filing page images, block/paywall evidence.
- `data/` — cleaned and verified layer CSVs (Royal Oak, Oakland extra, state/federal), dedupe logs.
- `notes/` — stage logs: recon, per-stage verification notes, `stage5-numbers.md` (every report
  number with its cross-checks), fact-check and visual-review records.
- `scripts/` — everything reproducible: `aggregate.py` builds the master CSV, the chart and
  `notes/stage5-numbers.md` from the layer data.
