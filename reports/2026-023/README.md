# Hasan Piker — research package

**What this is.** A fully sourced public-figure research report on Hasan Piker (Twitch/YouTube
streamer and political commentator), built the way a journalist's background profile would be:
42 saved web sources, every fact cited, fact-checked against those sources, plus a career-timeline
chart and an audience-growth chart.

**Read order on a phone:** this README → `hasan-piker-report.pdf` → `sources-index.md` if you want
to check anything.

## Key findings and numbers

- Born July 25, 1991, New Brunswick, New Jersey; grew up partly in Turkey; Rutgers, class of 2013.
- Audience as of Dec 12, 2026: **3,150,580** Twitch followers; **2.07M** YouTube subscribers
  (main channel). Viewership records: 700k (2020 Among Us GOTV stream with AOC), 227k (2020
  election night), 231k (Jan 6, 2021 coverage), 200k (Nov 2026 election night).
- Career: TYT intern 2013 → full-time streaming Jan 2020; TIME100 Creators 2025.
- Fundraising: >$1M Turkey–Syria earthquake (2023); >$1M Palestinian medical relief (Oct 2023);
  $56k+ single stream (Mar 2026); $32k in 45 minutes (Oklahoma U.S. Senate race, Oct 2026).
- 2026 fault line inside the Democrats: UK entry ban (June), condemnations by party leaders
  (Aug), and a **$72.5M defamation suit** against Scott Jennings, filed Oct 27, 2026 (D.D.C.);
  Jennings moved to dismiss Nov 10.
- Family (publicly reported only): mother Ülker Sedef Piker, art/architectural historian at NJIT;
  father Mehmet Behçet Piker, retired Sabancı Holding executive; uncle Cenk Uygur (TYT). No spouse
  or children publicly reported. His younger brother is a private individual: his name and
  identifying details were deliberately **not** collected.

## Assumptions and limits

- "Scrape as much information as possible" was interpreted as a comprehensive cited profile, not a
  raw data dump — the professional form of the answer.
- **Hard scope limit:** no private contact or location data about family was collected or included.
  The report carries an explicit exclusions statement (§8); family facts appear only where a
  reputable published source states them.
- Three planned sources were blocked (Forbes, Axios, StreamsCharts: HTTP 403/crash). They are
  documented as not saved in `sources-index.md`; nothing was bypassed.
- Every statistic is dated ("as of …"); follower counts change over time.
- Disagreements between sources are stated, not silently resolved.

## Files

- `output/hasan-piker-report.pdf` — the report, 12 pages. **Start here.**
- `output/hasan-piker-report.md` — editable master of the same report, citations inline as [n].
- `output/hasan-piker-report.html` — HTML source the PDF was printed from.
- `output/charts/timeline.png` — career timeline chart (1991–2026, three eras).
- `output/charts/timeline-data.csv` — every timeline event with its source number.
- `output/charts/audience-growth.png` — reported Twitch/YouTube audience growth, 2021–2026.
- `output/charts/audience-data.csv` — the plotted numbers with source numbers and caveats.
- `output/sources-index.md` — one line per saved source: number, title, URL, fetch date, what it supports.

Supporting material (not deliverables): `research/src-01.txt`…`src-45.txt` (saved source pages,
URL on line 1), `notes/factcheck.md` (claim-by-claim check), `notes/visual-review.md` (page-by-page
review), `notes/archive/hasan-piker-report-v1.md` (pre-fact-check draft).
