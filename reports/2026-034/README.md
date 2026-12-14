# Fake social accounts & political propaganda — research package

**Headline:** A fact-checked report (10-page PDF + Markdown) and a 12-slide Instagram carousel (1080×1350 PNGs) covering troll factories, bot networks and AI deepfakes from 2007 to late 2026 — every number cited to a saved source, every slide verified pixel-exact.

**Start here:** read `report.pdf` (or `report.md` on a phone), or swipe through `slides/slide-01.png` … `slide-12.png` as an Instagram carousel.

## What this is

- **Report** — year-by-year behavior of inauthentic accounts used for political purposes (2007–2026), the detection strategies that worked, who funds them, where they're based, and the evasion toolkit. Every `[n]` marker maps to a saved source file in `research/`.
- **Instagram carousel** — 12 portrait slides (4:5, 1080×1350 px, the platform standard), one idea each, big numbers, every claim carrying its citation marker. `slides.pdf` is the same deck as a readable PDF; the PNGs are what you actually upload.
- **Timeline chart** — `timeline.png`, embedded in the report.

## Key findings

- **~126 million Americans** saw posts from Russia-based influence operations during the 2016 election (Facebook's own figure) [8].
- **Twitter counted 2,752 IRA-linked accounts + 36,746 bots** (Nov 2017) [9]; Facebook's ad-fraud disclosure found 470 accounts behind ~3,000 ads, ~$100K spent (mid-2015 onward) [6].
- **The IRA ran on more than $1.25M/month** by September 2016, funded through Concord/Prigozhin entities later indicted by Mueller [35]; troll-house workers were paid roughly **$790/month** (~45,000 roubles) [39].
- **Fake engagement was wholesale:** click farms sold likes at ~$1 per 1,000 [1]; China's paid-poster "water armies" earned under 1 yuan per post [37].
- **2019–2020 went multinational:** Twitter removed ~170,000 China-linked accounts in one June 2020 takedown [14]; "Spamouflage Dragon" already used AI-generated profile pictures [22].
- **Brazil's 2026 election:** of 972 AI-suspect political items monitored, 920 were confirmed AI-generated — **554 deepfakes** — and only ~40% carried disclosure labels [34].
- **December 2026 "A7 leaks":** a fintech tied to a sanctioned Moldovan oligarch moved roughly **$8 billion in stablecoins** tied to sanctions evasion and election interference [55].
- **Detection that worked:** 2018 coordinated takedowns and court-ordered domain seizures [58][60]; the 2024 Kramer case (AI-cloned "Biden voice") drew 13 felonies plus a $6M FCC fine [30][31]; SynthID and the EU AI Act made watermarking routine in 2025–26 [63].

## Assumptions and limits

- **Scope:** political/inauthentic accounts (state troll armies, bots, click farms, rented profiles, AI personas). Commercial spam is covered only where it explains technique.
- **Early years are thin.** 2007–2013 rests mainly on a few sources [1][2]; the often-cited 2009 Iran flashpoint is explicitly weak in the saved sources [21] and is flagged as such in the report.
- **Unverifiable famous numbers were dropped:** e.g. "3,600 IRA accounts / 150M impressions" — the report uses the documented figures instead (470 accounts / ~3,000 ads; 2,752 + 36,746).
- **Single-source case studies:** the A7 crypto leak [55], Brazil 2026 monitoring [34] and Veles farms [7] each rest on one primary account — treat as documented cases, not totals.
- **The IRA budget figure is a monthly operating budget**, not lifetime ad spend [35][6].
- **Dark-money social advertising** is thinly sourced [44][46]; Wikipedia-style background sources [67][68][78] are used for orientation, not headline numbers.
- **The AI era moves fast.** All 2025–26 figures are dated "as of late 2026"; re-check that section first if reading later.
- **Fact-check method:** stage 5 verified every claim against saved sources only (no new web fetches); 48 claims checked, 18 corrected, 3 removed, logged in `notes/factcheck.md`.
- **Slides:** cosmetic extra spacing on the sparse slides (03, 05, 10); footer source lines are intentionally small — they point to the report, not replace it.

## Files

| File | What it is |
|---|---|
| `output/README.md` | this file |
| `output/report.md` | full report, Markdown (phone-readable), with `[n]` citations |
| `output/report.pdf` | the report as a 10-page PDF |
| `output/report.html` | HTML source of the report (for re-printing) |
| `output/timeline.png` | 2007–2026 timeline chart embedded in the report |
| `output/slides/slide-01.png` … `slide-12.png` | the Instagram carousel, exactly 1080×1350 each |
| `output/slides/slide-*.html`, `combined.html` | slide sources (editable, re-renderable) |
| `output/slides.pdf` | the deck as a 12-page PDF (for reading, not uploading) |
| `output/report-v1.md` | pre-fact-check draft, kept for the audit trail |
| `research/src-*.txt` (64 files) | every saved source, URL on line 1 |
| `research/notes.md`, `research/searches/` | source log and saved searches |
| `notes/factcheck.md` | stage-5 fact-check verdicts (what was corrected) |
| `notes/visual-review.md` | stage-7 slide review rounds and fixes |
| `notes/timeline.md`, `funding-geo.md`, `detection.md` | stage research notes |
| `scripts/` | re-render scripts (`make_slides.py`, `render_slides.py`) |
| `status/` | stage completion markers 1–8 |

## Re-rendering the slides

```bash
python3 scripts/make_slides.py     # regenerate slide HTML
python3 scripts/render_slides.py   # PNGs (1080×1350) + slides.pdf
```
