# Who paid Pivot Point Strategies LLC — and how much

Project 2026-011 · 2026-12-09 · Master data: [`output/pivot-payments.csv`](pivot-payments.csv) · All totals below come from [`notes/stage5-numbers.md`](../notes/stage5-numbers.md), computed by [`scripts/aggregate.py`](../scripts/aggregate.py) from page-verified filing records.

## Summary

- **26 politicians** paid Pivot Point Strategies LLC (Royal Oak, MI) **$250,603.06** in counted campaign expenditures — 97 payments from 27 politician committees, 2014-02-12 → 2026-11-06.
- One further payment, $3,000.00, came from a **ballot-question committee** (Michigan One Fair Wage — not a politician), bringing the counted grand total to **$253,603.06** across 98 payments and 28 committees.
- Biggest payers: **Jim Nash** (Oakland County Water Resources Commissioner) $86,181.89; **Michael Fournier** (Royal Oak mayor) $44,706.64; **Melanie Macey** $15,325.00 (city + state committees); **Theresa Orlaske-Rich** $13,825.00; **Jim Ellison** $11,050.00.
- Two flagged records (Cyndi Peltonen's twin MiTN entries, $0.50 apart) are **excluded from totals** pending review; if both are real, the grand total would be $269,000.28.
- Coverage: every Royal Oak city committee, 576 Oakland County committees (all 3,694 in-scope filings read), Michigan's state expenditure database, and the FEC. Payments from other Michigan counties are **unknown, not absent** — none of the counties examined has a searchable payee database.
- The purposes are ordinary vendor work — consulting, mailers, literature design, GOTV phones. Nothing in the records supports an allegation of wrongdoing.

## The firm

PIVOT POINT STRATEGIES LLC is an active Michigan LLC (#801742829) registered at 312 Fairgrove Ave, Royal Oak, with **Kyle Duboc** (the records spell his surname *DuBuc*) as registered agent [1]. LARA's own registry blocks automated access (403 evidence saved [2]), so registry facts come from a mirror, one level removed from the primary source.

- **Dave Woodward — owner: medium-high confidence.** Four independent outlets report he owns/co-owns the firm — The Oakland Press [3], WXYZ 7 Investigators [4], Michigan News Source [5], Wikipedia [6] — with consistent details and no denial of ownership. Not registry-verified.
- **Kyle Duboc — co-owner (the assignment's claim): low-medium confidence.** Registered agent is a clerical role, not proof of ownership; no saved source states outright that he owns the LLC. The Detroit Free Press investigation whose headline questions a "business partner" is paywalled (402 saved; the snippet does not name the partner [7]). Duboc was a Royal Oak city commissioner 2011–2023 and is now VP for Communications & Advocacy at United Way for Southeastern Michigan [8].
- Founded ~2013; political consulting firm [3]. Note: `pivotpointstrat.com` is a **name collision**, not the firm's site [9].

The firm's second payee address, 1829 E Goulson Ave, Hazel Park, appears on 2021–2022 payments and on all six 2025 Bastian payments; its ownership is unresolved [10].

## Findings

Per-politician totals (deduped — amendments and memo lines counted once; the two needs_review rows excluded):

| Politician | Office | Layer | Payments | Total | Dates |
|---|---|---|--:|---:|---|
| Jim Nash | Water Resources Comm. | county | 10 | $86,181.89 | 2020-09 → 2024-11 |
| Michael Fournier | Mayor, Royal Oak | county | 15 | $44,706.64 | 2021-10 → 2025-11 |
| Melanie Macey | City comm. → State Rep-elect MI-6 | county+state | 13 | $15,325.00 | 2021-09 → 2026-11 |
| Theresa Orlaske-Rich | State rep candidate | state | 4 | $13,825.00 | 2014 |
| Jim Ellison | State rep candidate | state | 10 | $11,050.00 | 2016 |
| William Miller | County Comm. | county | 3 | $8,919.05 | 2020 → 2024 |
| Mari Manoogian | State rep | state | 1 | $7,000.00 | 2020-10 |
| Melanie Hartman | County Comm. | county | 1 | $6,386.85 | 2020-11 |
| Penny Luebs | County Comm. | county | 1 | $5,941.41 | 2020-10 |
| John Coggeshall | Berkley City Council | county | 3 | $5,272.24 | 2021 → 2022 |
| Gwen Markham | County Comm. | county | 1 | $5,125.91 | 2020-10 |
| Monica Hunt | City comm., Royal Oak | county | 3 | $4,841.21 | 2021 → 2023 |
| Mallory McMorrow | State senate candidate | state | 4 | $4,800.00 | 2018 |
| Brandon Kolo | City comm., Royal Oak | county | 2 | $4,253.66 | 2025 |
| Rebecca Cheezum | City comm., Royal Oak | county | 7 | $3,895.00 | 2023-11 |
| Amanda Herzog | City comm., Royal Oak | county | 2 | $3,895.00 | 2023 |
| Paul Bastian | City comm., Royal Oak | county | 6 | $3,875.00 | 2025 |
| Woody Gontina | City comm., Royal Oak | county | 2 | $3,828.66 | 2025 |
| Dave Woodward | County Comm. (chair) | county | 1 | $3,722.43 | 2024-08 |
| Dave Coulter | County Executive | county | 1 | $2,477.55 | 2020-09 |
| Debbie Stabenow | US Senate | federal | 1 | $1,500.00 | 2018-06 |
| Ann Erickson Gault | County Comm. | county | 1 | $1,435.56 | 2024-11 |
| Marcia Gershenson | County Comm. | county | 2 | $1,000.00 | 2020-06 |
| Vicki Barnett | Former state senator | state | 1 | $745.00 | 2022-10 |
| Rebecca Thompson | State rep candidate | state | 1 | $400.00 | 2014-07 |
| Lisa Brown | County Clerk/Register | county | 1 | $200.00 | 2020-11 |
| **Total** | | | **97** | **$250,603.06** | |

Notable: Melanie Macey is the **same politician** at city and state level — Royal Oak city commissioner (paid $4,175.00 in 2021) who won the 2026 general election for State House MI-6 (member-elect; assumes office 2027-01-01) and paid $11,150.00 from her state committee, 2022 and 2026 [11][12]. Dave Woodward's own committee paid the firm $3,722.43 in 2024 [10].

The full 100-row payment list — every amount, date, purpose, filing URL and page — is in [`output/pivot-payments.csv`](pivot-payments.csv) [12]. The ten largest payments (purposes as filed):

| Amount | Date | Politician | Purpose |
|---:|---|---|---|
| $22,980.35 | 2020-09-30 | Jim Nash | Mailing |
| $13,874.01 | 2024-10-28 | Jim Nash | CAMPAIGN COSTS |
| $9,676.00 | 2020-10-23 | Jim Nash | postage (payment of debt) |
| $9,086.20 | 2024-11-17 | Jim Nash | FINAL CAMPAIGN COSTS |
| $8,700.00 | 2020-09-27 | Jim Nash | Consultant fees |
| $8,487.50 | 2021-10-01 | Michael Fournier | Mail Plan |
| $8,421.66 | 2022-01-19 | Michael Fournier | Consulting/Mail |
| $7,465.33 | 2020-10-22 | Jim Nash | printing |
| $7,096.55 | 2021-10-11 | Michael Fournier | Consulting |
| $7,000.00 | 2020-10-23 | Mari Manoogian | MAIL CONSULTING (NO OUTSIDE VENDORS) |

Excluded from the table above, listed for completeness: Cyndi Peltonen's two twin records ($7,698.36 + $7,698.86, 2022-08-02, "design print mail lit") are flagged needs_review and uncounted; Michigan One Fair Wage's $3,000.00 (2018-02-13) is a ballot-question committee, not a politician.

## Name variants

Matched to the firm and counted: "PIVOT POINT STRATEGIES" (78 payments, $227,911.85), "PIVOT POINT STRATEGIES LLC" (10, $11,050.00 — all Ellison 2016), "Pivot Point Strategies" (4, $8,550.00), and the short form "PIVOT POINT" (6, $6,091.21 — each carries a firm address and firm-type purpose) [12].

Flagged but **not** counted as the firm:

- **"Pivot Point Campaign Management" is not a separate entity.** The phrase is the form's *purpose* column ("CAMPAIGN MANAGEMENR", typo on the form itself) printed next to payee "PIVOT POINT" — verified on the filing images [10].
- **"PIVOT POINT CONSULTING"** (MiTN: 4 records, $7,950.00 — Barnett 2014 at 1718 W Farnum; Bedi 2016 at 312 Fairgrove) is a differently-named entity. The Bedi row sits at the firm's registered address, which is suggestive, but no registry evidence links the names; excluded and flagged [13].
- **Name collisions excluded:** PIVOT GROUP / PIVOT MEDIA GROUP (Washington DC), PIVOT LLC (Lansing), an Illinois "Pivot Point Strategies" (FEC), and a "Pivot Point" in Salem OR (FEC) [13].
- **In-kind and debt records** (services *donated by* the firm to a Dillaha committee; costs the firm fronted and a Coggeshall committee repaid; Schedule 1E debts) are not committee→firm payments and are excluded, documented in the stage notes [10].

## Method and coverage

- **Royal Oak (city):** all 32 city committees' 4,382 parsed transaction rows swept; every one of the 56 Pivot rows verified against its filing page image; amendments, memo lines and a duplicate filing deduped to 40 unique payments (16 drops logged with reasons) [10].
- **Oakland County:** the portal has no payee search [14], so coverage is by full enumeration — 576 committees, 3,694 in-scope filings (received ≥ 2019), **all downloaded and text-extracted (3,694/3,694)**; 41 hit files triaged against 300-dpi page renders → 25 payment records from 11 committees [15].
- **State (MiTN):** the Committee Expenditure Analysis payee search, run with no date filter: "PIVOT" → 131 cards; "PIVOT POINT STRATEGIES" → 56 cards, the identical firm set; collapsed to 34 unique expenditures, every row citing its saved search page [13].
- **Federal (FEC):** the site's own disbursement search, recipient "PIVOT POINT", all years → exactly 3 disbursements; the one to the firm (Stabenow for US Senate, $1,500.00, 2018-06-27) verified on the filing image [16].
- **Cross-check:** Royal Oak's $73,470.17 differs from the earlier project's fact-checked $60,078.67 by a fully bridged $13,391.50 — that project missed 7 image-verified payments ($29,180.71) and counted 14 memo/amendment rows as payments ($15,789.21) [10]. No unexplained difference.

## Limits and open questions

- **Other Michigan counties are a coverage gap, not a finding of zero.** Wayne and Washtenaw do not host a campaignfinance.us portal (DNS probes failed); Macomb and Kent have committee search but no payee-side expenditure search (probe evidence saved [17]). The same enumerate→OCR→verify pipeline would work per county but was not run. The ~49 remaining Oakland jurisdictions beyond the swept tiers are likewise unswept [15].
- **Pre-2019 local filings** were out of the sweep's date filter; the earliest counted payment is a 2014 state record.
- **MiTN's data-entry completeness** (older paper filings) can't be independently verified from its public search.
- **Peltonen twins:** which record (if either) is the real payment — settled only by MiTN's correction history.
- **Ownership:** a human-browser LARA lookup of entity #801742829's member roster would settle Woodward's and Duboc's status exactly [2]; the paywalled Free Press piece would identify the "business partner" [7].
- **Innocent explanations, plainly:** hiring a well-known local consultant at market rates is normal campaign practice; the purposes here are mailers, design and phone work; the payments are disclosed in public filings; Woodward states campaigns and county business are legally separate and that nothing is done "under the table" [3]. Two commissioners who used the firm said they hired it for its experience and saw no conflict — the relationship was no mystery to them [3]. The records show payments, not misconduct — and this report makes no allegation.

## Sources

1. `research/src-53-opencorporates-pivot-point.txt` — LLC registry record (OpenCorporates mirror)
2. `research/src-lara-blocked.txt` — LARA registry HTTP 403 to automated access
3. `research/src-oaklandpress-woodward-firm.txt` — The Oakland Press, 2025-11-13
4. `research/src-wxyz-disclosures.txt` — WXYZ 7 Investigators, "Amid controversy, Oakland County's leadership team posts financial disclosures" (saved copy carries no publication date)
5. `research/src-54-mns-woodward-pivot-point.txt` — Michigan News Source, 2025-11-14
6. `research/src-55-wikipedia-dave-woodward.txt` — Wikipedia, "Dave Woodward"
7. `research/src-freep-paywalled-woodward-votes.txt` — Detroit Free Press 2025-09-28 (paywall, 402 saved)
8. `research/src-56-unitedwaysem-dubuc.txt` — United Way for SE Michigan bio (DuBuc)
9. `research/src-pivotpointstrat-live.html`, `research/src-pivotpointstrat-wayback-2024.html` — domain collision evidence
10. `notes/stage2-notes.md` (+ `data/pivot-royaloak.csv`, `data/pivot-royaloak-drops.csv`, `notes/stage3-notes.md` §5b, `data/pivot-oakland-extra.csv`) — verification, dedupe and reconciliation
11. `research/src-web-ballotpedia-macey.txt`, `research/src-web-melaniemacey-com.txt` — Macey identity
12. `output/pivot-payments.csv` — master payment table (100 rows)
13. `notes/stage4-notes.md` (+ `research/mitn2/sweepB-page1.html`, `data/state-federal.csv`) — state/federal layer
14. `research/src-oakland-search-pivotpoint.html` — Oakland portal: no payee search
15. `notes/stage3-notes.md` — Oakland County sweep coverage
16. `research/fec/stabenow-2018-pivot-page2470.pdf` — FEC filing page image
17. `research/probe-macomb-home.html`, `research/probe-kent-home.html`, `research/probe-wayne-washtenaw-dns-fail.txt` — county-gap probes
18. `notes/stage5-numbers.md` — every number in this report, with the cross-check bridge
