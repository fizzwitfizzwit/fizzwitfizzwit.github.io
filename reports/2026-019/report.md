# Follow the money — Oakland County Commissioner Dave Woodward

**Investigative report · compiled 2026-12-11 (UTC) · project 2026-019**

*Method: corruption-investigation skill. Public records only. Every number, date and name below
carries an inline citation to a saved project file (project-relative path) or a named public record.
Language rule: "records show…" — this report states patterns in the public record, it does not
accuse. It is not legal advice. Money is fungible: a payment path shows a route, not that any
particular dollar moved. The owner should have a lawyer or editor review before anything is published.*

![One-page money-flow diagram: donors, Woodward's committees, vendors and watchlisted firms](money-flow.png)

**Figure 1 — The money map in one page.** Contributions into Woodward's committees, payments out to
vendors and to Pivot Point Strategies LLC (the firm he co-owns, medium-high confidence), the single
non-campaign Oakland Schools payment to Woodward & Associates, and the public body Woodward chairs.
Arrows carry amounts and row counts from `output/woodward-money.csv`; the diagram states patterns and
totals, not individual dollar traces (§1.1, §4, §5, §6, §8). Printed small here — the full-resolution file is `output/money-flow.png`.

---

## 0. How to read this report

This report answers the nine questions the owner asked (`notes/investigation-plan.md` §"The owner's
questions"): who funds Woodward and where the money goes; his businesses; businesses co-owned with
others; businesses his wife owns; businesses his relatives own; whether those businesses receive
campaign payments; past court cases and legal issues; associates he may be indebted to; and
anything else that might be considered unethical. Each question is answered in its section below,
or answered with a **documented negative** ("no record found in the accessible record") where that
is the honest result.

Confidence levels travel with every claim: **high** (primary source or verified filing),
**medium-high** (multiple independent outlets; registry unconfirmed), **medium** (single source or
undated), **low** (lead only). "Unknown, not absent" is used wherever a record could not be
reached rather than searched and not found.

---

## 1. Coverage first — what the record actually contains

A money map is only as good as the filings behind it. This section states, layer by layer, how much
of the reported money was parsed, which filings carry no readable totals, and how many votes are in
hand. Coverage gaps are carried into every later section.

### 1.1 The merged master

The deliverable money file is `output/woodward-money.csv` — **1,047 rows, grand total $511,523.45**
(stage 6 merge; sanity check in `notes/stage6-notes.md` §6). It is deliberately *not* a single
"Woodward received" number: it mixes money into his committees, money his committees paid out, money
he personally gave to others, and — importantly — money that **other politicians' committees** paid
to a business Woodward is reported to co-own. By direction (`notes/stage6-notes.md` §6):

| direction | rows | total | what it is |
|---|---:|---:|---|
| contribution_in | 435 | $116,860.17 | donations **into** Woodward's committees |
| contribution_out | 177 | $37,577.36 | Woodward **as a giver** to 79 other committees |
| payment_out | 251 | $98,395.09 | Woodward's committees paying vendors/payees |
| payment_to_watchlist_entity | 177 | $255,204.96 | committees paying watchlisted businesses — mostly other politicians' committees paying Pivot Point |
| payment_to_subject | 7 | $3,485.87 | other committees paying Woodward personally |
| **grand total** | **1,047** | **$511,523.45** | |

The $255,204.96 `payment_to_watchlist_entity` line is **not** money into Woodward's own campaigns. It
is the re-verified 2026-011 Pivot Point sweep ($253,603.06 — 97 payments from other committees plus
one $3,722.43 from Woodward's own committee) plus small payments to two other watchlisted entities
(Cornerstone Community Financial CU $1,076.75; Oakland Schools ISD $525.15); see §5.

### 1.2 County layer (Oakland County clerk portal)

Source: `data/cf/coverage.csv`, `notes/stage2-notes.md`. Two Woodward committees exist on the
portal: **93678 DAVE WOODWARD FOR COMMISSIONER** and **97191 FRIENDS OF DAVE WOODWARD** (his 2019/20
county-executive run). Woodward signs as treasurer of both (`data/entities.csv`).

- **93678:** 18 filings carry itemized totals; **all 18 fully captured** — $46,300.00 in
  contributions (100%) and $18,156.67 in expenditures (100%) (`data/cf/coverage.csv`).
- **97191:** 2 filings carry itemized totals; both captured — $1,500.00 expenditures (100%); **no
  itemized contributions** in the dataset (a coverage gap, not proof of no donors —
  `notes/stage4-links.md` §coverage).
- Of 71 portal filings, 43 were downloaded (all financial statements 2013+). Excluded from the
  denominator for stated reasons: 12 BLANK (genuine $0-period), **3 NO-TOTALS** (cover/summary only),
  **2 EXCEEDS** (summary claims money, no schedule attached: 899152 $2,000; 876772 $90 in-kind),
  4 NOT-FIN (org forms), 19 filing-compliance notices, 4 SUPERSEDED duplicates
  (`notes/stage2-notes.md` §4).
- **Known county gaps:** filing 880765 Schedule 1A pages 2–4 are unrecoverable (scan too poor;
  ~$12,800 of contributions implied by the filing's own grand total, only $500 recovered); the
  portal holds **no** 93678 financial statements before Jul-2020 and **none** for 97191 after
  Dec-2022 — Woodward's 2005–2019 commissioner statements are absent from the portal, not absent
  from history (`notes/stage2-notes.md` §6). A clerk/FOIA request is the settling record (§9).
- **Compliance record:** 19 late-filing / failure-to-file / Attorney-General notices on the portal,
  escalating to AG letters in 2026 (`notes/stage2-notes.md` §5b). These are disclosure-conduct
  evidence (§8), not transactions.

### 1.3 State layer (Michigan Bureau of Elections — MiTN)

Source: `notes/stage3-notes.md`, `data/mitn.csv`. Exactly **two** Woodward-name state committees
exist, both **Dissolved**: **508606 COMMITTEE TO ELECT DAVE WOODWARD** (his state-rep committee,
confirmed by district-34/address evidence) and **511574 WOODWARD LEADERSHIP FUND** (independent-
expenditure committee; **ownership by the subject not independently confirmed** — flagged throughout).

- 508606: **355 contributions, $65,555.17**, 1997-12-25 → 2004-05-04 (`notes/stage3-notes.md` §2).
- 511574: **32 contributions, $4,805.00**, 2003–04 (ownership unconfirmed).
- Donor-side: 109 rows of Woodward-as-giver to other committees; 223 expenditure rows (Woodward
  committees as payer). His two county committees have **zero** MiTN records (they file with the
  county clerk, not the state) — documented empty (`notes/stage3-notes.md` §1).
- **Documented empty:** Oakland Health Plan expenditure search returned 0 results;
  "FRIENDS OF DAVE WOODWARD" committee-side expenditure sweep returned 0 results
  (`notes/stage3-notes.md` §3).

### 1.4 Federal layer (FEC)

Source: `notes/stage3-notes.md` §4. **No Woodward-linked federal committee exists** (committee and
candidate searches returned none Michigan, none the subject) — documented empty. The subject's
federal giving 1999–2026 was triaged to **71 rows, $10,128.27** merged. Broad recipient-name
queries (NORTHWOOD, CORNERSTONE, SHEETZ) return **HTTP 504 timeout** from the FEC API (evidence
saved, `notes/stage6-notes.md` §0), so coverage of those broad queries is incomplete where narrowed
variants were used instead.

### 1.5 Votes and board minutes in hand

Source: `data/votes.csv`, `notes/stage8-conflicts.md`. **17 watchlist-touchpoint vote rows** are
catalogued. Full-Board meeting minutes/agenda text were pulled for **105 meetings, 2021-01-05 →
2026-12-10** (CivicClerk portal), plus **21 Legislative Affairs committee meetings** (2025-06 →
2026-12). Gaps stated, not guessed around: **2019–2020 board records are missing** (CivicClerk's
earliest event is 2021-01-05; Wayback CDX returned empty); three scanned PDFs have no extractable
text; the 2026-10-15 board minutes file is corrupted on the portal (the whistleblower-discharge
outcome is unknown); Public Health & Safety and Finance committee minutes were not swept
(`notes/stage8-conflicts.md` §coverage).

### 1.6 Payee sweeps (stage 6)

Source: `notes/stage6-notes.md`. Every watchlisted entity has a result: payments (Pivot Point,
Cornerstone, Oakland Schools ISD) or a **documented zero** (Woodward & Associates, Oakland Health
Plan, Northwood CU, Blue Haven) or a documented block (FEC broad queries). Sheetz returned **zero
Michigan-relevant federal payments** across all 17 pages of its 501-disbursement federal history
(`notes/stage6-notes.md` §2). The county publishes **no** vendor/AP/check-register search
(evidence saved `research/oc-ap/`), so donor-as-county-vendor status is **untestable from public web
data** — a FOIA draft is in §10.

**Bottom line on coverage:** the county-era picture (2020–2026) is well parsed but has a stated
~$12,800 hole in one filing and a portal gap before 2020; the state era (1997–2004) is fully
fetched; the federal layer is thin and partly block-limited; board minutes cover 2021+ only. Where a
record could not be reached, this report says "unknown," never "absent."

---

## 2. Who is Woodward — roles, boards, outside positions

**David T. ("Dave") Woodward**, Democrat. Chair of the **Oakland County Board of Commissioners**,
District 1 (portions of Birmingham, Royal Oak, Troy); board member since 2004/2005, first elected
chair November 2019, current term 2025–2028. Former Michigan House of Representatives, 1999–2004
(saved biography lists the 34th district 1999–2003 and the 26th district 2003–2005,
`research/reused-007/src-55-wikipedia-dave-woodward.txt`; county filing labels read "STATE REP 34",
`notes/stage3-notes.md` — both district numbers appear in the record, `notes/investigation-plan.md`
§Subject). County salary
$82,500 per WXYZ (`research/stage5/wxyz-sheetz-waterford-sep2025.txt`; also
`research/stage5/wxyz-flock-no-one-knew-jun2026.txt`). He also chaired the
Oakland County Democratic Party 2002–2008 (`research/stage4-web/woodward-hall.html`).

Outside roles from the official county biography and saved bios (`data/entities.csv`;
`notes/stage4-links.md` §appointments):

| Role | Entity | Confidence | Source |
|---|---|---|---|
| Founding President 2007–2014 (county bio page still lists "President," dates unclarified) | Oakland Health Plan, Inc. | high (role); bios disagree on dates | `research/stage5/rohshalloffame-woodward.txt`; `research/reused-007/src-79-woodward-county-page.txt` |
| Board Trustee | Northwood Credit Union (merged into Cornerstone Community Financial CU, May 2024) | high (official bio) | `research/stage5/county-bio-district1-woodward.txt`; `research/stage4-web/northwood2.txt` |
| Board of Directors (undated; historical) | Cornerstone Community Financial CU | medium | `research/stage5/rohshalloffame-woodward.txt` |
| Treasurer (personally signs) | committees 93678 and 97191 | high (saved filings) | `research/cf/93678_840618.pdf`; `research/cf/97191_869148.pdf` |
| Member / Associate Trustee | Royal Oak Chamber of Commerce; South Oakland Boys & Girls Club | high (official bio) | `research/stage5/county-bio-district1-woodward.txt` |
| Chair, vice-chair, delegate and member roles | **Chair:** Special Committee to Study RCOC Operations. **Vice chair (2023–24):** Mental Health & Wellbeing Nonprofit Grant Program ad hoc. **SEMCOG delegate.** **Member:** Claims Review Committee, Airport Committee, TIF Review, Human Trafficking Prevention Task Force, County Transit ad hoc | high (official bio) | `research/reused-007/src-79-woodward-county-page.txt` |

Two structural notes belong in any report, stated here as context, not findings: he chairs the body
that oversees county departments while a saved bio lists him as president of a nonprofit health plan
(Oakland Health Plan) and a trustee of a credit union that was the official depository of his own
campaign committee (§8). The Claims Review Committee "reviews claims against the county" while he
chairs the Board (`notes/stage4-links.md` §appointments). No donor overlap was found for any of
these bodies in the available data.

**Family (privacy rule applied).** His wife **Stacie Woodward** is a "Disciplinary Literacy and
Social Studies Consultant" at Oakland Schools ISD (official staff page; matches her campaign-filing
employer field — `research/stage5/oakland-schools-stacie-page.txt`; `data/entities.csv`). No public
record found ties any relative's business to Woodward or his money; children are out of scope by the
privacy rule, and the household address used for matching is referenced only as "the household
address on file, per filings" (`notes/stage5-businesses.md` §E–F).

---

## 3. Entity map — businesses and entities tied to Woodward

Machine-readable version: `data/entities.csv` (17 rows). Confidence levels per `notes/stage5-businesses.md` §2.

### 3.1 Companies Woodward owns or co-owns

**Pivot Point Strategies LLC** — Michigan domestic LLC #801742829, incorporated in 2013 (the exact date
is not in any saved record: the OpenCorporates mirror gates the incorporation date behind a login, and
the Oakland Press — via 2026-011 `/mnt/projects/2026-011-research-pivot-point-strategies-llc-owne/notes/ownership.md` — reports "founded 2013" per state business
records), active;
registered address 312 Fairgrove Ave, Royal Oak; registered agent **Kyle Dubuc**
(`research/stage5/src-opencorporates-pivot-point-mirror.txt`). Woodward's ownership: **medium-high**
— four independent outlets agree (Oakland Press 2025-11-13 "partner owner"; WXYZ 2026-01-15 "owns two
outside companies"; Michigan News Source 2025-11-14 "co-owns"; Wikipedia "owns"), with no denial in
any saved source (`notes/stage5-businesses.md` §A1). The registry itself was never directly confirmed:
LARA blocks automation (403 evidence saved, `research/stage5/lara-business-search-pivot.html`), so
registry facts sit one level removed (OpenCorporates mirror). Dubuc's co-ownership: **low-medium**
(a registered-agent role is routinely clerical; the Free Press "business partner" piece is paywalled,
402 evidence saved). Money: see §5.

**Woodward & Associates L.L.C.** — Woodward's consulting business. Ownership: **high** — named as his
company in three separate WXYZ 7 Investigators reports across 13 months (2025-09-22, 2026-06-23,
2026-10-20; `notes/stage5-businesses.md` §A2). WXYZ 2026-10-20 reports Woodward's home is also the
business address (`research/stage5/wxyz-motorola-vendor-oct2026.txt`). Registry details unconfirmed
(LARA blocked). One hard public-entity payment found: **$500.00 from Oakland Schools ISD, check
AP 00266866, 2025-05-08** — purpose not stated in the register (`notes/stage5-businesses.md` §A2;
§5 below). Campaign-finance sweeps found **zero** campaign payments to this firm (§5).

**Blue Haven Beach Resort** — 14-cottage resort, 2779 S US-23, Greenbush (Alcona County). Woodward
co-ownership: **medium-low** — the Detroit Free Press investigative piece exists but is paywalled
(402 saved, `research/stage5/freep-blue-haven.txt`); the only saved source naming Woodward is a WXYZ
official Facebook-post snippet ("Woodward & Mayor Fournier (of Royal Oak) own Blue Haven Resort
together (with other elected officials)"). Settles by an Alcona County parcel-owner record or a LARA
search for the owning LLC (§9).

### 3.2 Co-owned / reported-shared entities

**Kyle Dubuc** — Pivot Point's registered agent; claimed co-owner (low-medium, §3.1); former Royal
Oak commissioner 2011–2023; United Way SEM VP (`data/entities.csv`). Reported Blue Haven co-owner
(low; names come from non-citable leads only). MiTN shows 24 payments **to** Dubuc totaling
$21,068.75 in 2008–2012 from four other committees (`notes/stage3-notes.md` §3) — his own
consulting income, not Woodward money.

**Michael Fournier (Royal Oak mayor)** — appears in the Blue Haven reporting (§3.1) and in the
verified money circle: Fournier's committee paid Pivot Point $8,584.05 (2024) + $421.66 (2022,
low-confidence OCR) (`data/entities.csv` Blue Haven row), and Stacie Woodward donated $250 to
FRIENDS OF MIKE FOURNIER (2023) (`notes/stage5-businesses.md` §A3). These are documented overlaps,
stated as patterns; no record shows any improper exchange.

### 3.3 Wife's and relatives' businesses — documented negatives

**Stacie Woodward: no business ownership found.** A grep of every saved Woodward-committee filing
text (43 files) for "STACIE" returned zero contributor rows; an employer-field scan of all 4,383
2026-007 county transactions and 2,196 MiTN Woodward-surname donor rows found no employer value
naming a Stacie Woodward business (her only employer value is OAKLAND SCHOOLS)
(`notes/stage5-businesses.md` §E). LARA's individual search — the definitive record — blocks
automation, so this is a "not found in accessible records" negative, owner-action in §9.

**Relatives: no record found.** No public record (filings, news, registries) ties any Woodward
relative's business to Woodward or his money (`notes/stage5-businesses.md` §F; `data/entities.csv`
relatives row). Per the investigation plan this is a result, not a failure.

### 3.4 Client/vendor relationships (not ownership)

**Sheetz** — client of Woodward & Associates; Woodward appeared at public meetings on its behalf and
admitted being a paid consultant, declining to state the amount (WXYZ 2025-09-22, 2026-01-15;
`notes/stage5-businesses.md` §C). **Flock Safety** — a company-paid trip to Flock's Atlanta HQ (fall
2025) confirmed by Woodward; a second Flock-organized trip to Motorola in October 2026 before a key
vendor vote (`notes/stage5-businesses.md` §C; §8 below). Whether any fee reached Woodward or his
firms is an open question (§9).

---

## 4. Money in — who funds Woodward

Sources: `data/donors.csv` (317 donors), `output/donors-top.csv` (top 40, per-row source references
and reviewed cross-link verdicts), `notes/stage4-donors.md`. All figures are donations **into**
Woodward's committees (`contribution_in` in `output/woodward-money.csv`).

### 4.1 Headline numbers

**$116,660.17 across 317 unique donors and 434 gift rows, 1997-12-25 → 2024-10-08**
(`notes/stage4-donors.md` §1). By committee: 508606 (state, 1997–2004) 355 gifts / $65,555.17;
93678 (county, 2020–2024) 47 gifts / $46,300.00; 511574 (state, ownership unconfirmed) 32 gifts /
$4,805.00; 97191 (county executive run) **0 contribution rows in the dataset** (coverage gap, §1.2).

Reconciliation note (required, per stage 6): the merged master's `contribution_in` is 435 rows /
$116,860.17 — **one row / $200 more** than `data/donors.csv`. The difference is the Oakland
Educators PAC $200 (2002) payer-side record added during the stage-6 merge (a receipt-side fetch
missed it; `notes/stage6-notes.md` §2). Both figures are correct for what they count.

Gift distribution: median $100, mean $268.80, max $5,000. **66% of gifts are ≤$100** (286/434);
**gifts ≥$500 carry 70% of the money** ($82,027.46 of $116,660.17) — a small-dollar base propped up
by a thin layer of near-maximum checks (`notes/stage4-donors.md` §1).

### 4.2 Top donors

All ten largest donors are **organizations, and all ten give from outside District 1**
(`notes/stage4-donors.md` §2; `output/donors-top.csv`):

| # | Donor | Total | Gifts | Years | Type |
|---|---|---:|---:|---|---|
| 1 | UAW Michigan Voluntary PAC (V-PAC) | $7,500.00 | 3 | 2002–2022 | labor PAC |
| 2 | Michigan Laborers Political League PAC | $5,250.00 | 3 | 2020–2022 | labor PAC |
| 3 | Michigan Regional Council of Carpenters | $5,000.00 | 1 | 2022 | labor |
| 4 | Iron Workers PAC of Michigan | $4,500.00 | 2 | 2020–2022 | labor PAC |
| 5 | MI Trial Lawyers Justice PAC | $4,300.00 | 4 | 2001–2003 | trial-lawyers PAC |
| 6 | Oakland County Deputy Sheriffs Assoc PAC | $4,000.00 | 2 | 2020 | county-employee union |
| 7 | Operating Engineers Local 324 PAC | $3,500.00 | 2 | 2002–2024 | labor/public-employee |
| 8 | Teamsters Drive PAC | $3,500.00 | 2 | 2002–2022 | labor PAC |
| 9 | MI Beer/Wine Wholesalers Assn PAC | $3,427.46 | 5 | 2001–2002 | trade PAC |
| 10 | Blue Cross Blue Shield MI PAC | $3,100.00 | 5 | 2001–2004 | health-insurer PAC |

The largest individual donors in the dataset are James (Jim) and Janet Blanchard, $2,000 each in
two $1,000 gifts (household $4,000, Beverly Hills; identity via filing fields + public bios — former Governor
Blanchard, `notes/stage4-links.md` §unresolved). The top 10 donors alone account for
$44,077.46 (37.8% of all money); the top 40 total $76,928.46 (66%; `output/donors-top.csv`).

![Horizontal bar chart of the top 10 donors to Woodward's campaigns, 1997-2024](chart-donors.png)

**Figure 2 — Top-10 contributors, 1997–2024.** All ten are organizations, all ten give from outside
District 1; bar labels carry gift counts and year spans. Source: `data/donors.csv` (317 donors,
$116,660.17, 434 gifts); top 10 = $44,077.46 = 37.8%.

### 4.3 Patterns

- **Labor and PAC money dominates:** labor/unions $42,050.00 = **36.0%** of all money (16 donors);
  PAC-flagged donors $67,627.46 = **58%**; 228 individuals gave $37,937.71 (32.5%) vs 89 orgs/PACs
  $78,722.46 (67.5%) (`notes/stage4-donors.md` §3). Two top-10 donors are **county-employee unions**
  (Deputy Sheriffs $4,000; Sheriff's Command $2,250) giving $6,250 combined to the Board chair while
  the county is their employer — standard Democratic giving, but a structural note that belongs in
  any report (§3 above).
- **The county-era donor base is outside the district:** for committee 93678's 47 gifts, in-district
  money is **$1,750 (3.8%)**; of gifts carrying a parsable address, **96.1% come from outside the
  district** (`notes/stage4-donors.md` §4). The graph's outside-money check flags the same pattern
  across committees (`data/graph-findings.md` G006–G007). The base reads as a statewide labor-and-
  trade-PAC network, not district residents.
- **Era contrast:** the state era (1997–2004) had a broad base (283 donors, Royal Oak addresses
  common, trade PACs); the county era (2020–2024) is a thin list of 38 donors concentrated in labor
  and public-employee unions with max-size $500 checks (`notes/stage4-donors.md` §5). Four donors
  gave in both eras (UAW V-PAC, Operating Engineers 324, Teamsters Drive, Realtors PAC).
- **In-kind:** six donors, $2,617.71, all on one 2002-09-05 fundraiser (catering, tent,
  photographer); household/network concentration, no payee links (`notes/stage4-links.md` §in-kind).
- **The same labor PACs fund across the Democratic network** — e.g., Carpenters gave $28,500+ to
  Royal Oak officials (2026-007 data) and $5,000 here; UAW gave $25,000 there and $7,500 here
  (`notes/stage4-links.md` §Royal Oak overlap). That is network structure, not evidence of anything
  improper by itself.

### 4.4 Where the money goes — and what is *not* there

No loan or indebtedness signal: **no loan receipts** in any Woodward committee; one $100 loan
repayment with a blank counterparty (2002-11-22, `data/mitn.csv` receipt 5071)
(`notes/stage4-donors.md` §6). Woodward is also a **net giver** into the network: 177 rows /
$37,577.36 to 79 committees, topped by the Oakland County Democratic Party $3,854.89 (35×),
ActBlue $2,023.40, M POWER PAC $2,000 (`notes/stage4-donors.md` §7; `output/woodward-money.csv`
`contribution_out`). The "indebtedness" question therefore runs the other way — who gave to *him* —
and §6 answers it.

One number needs framing before §5: the largest single flow attached to Woodward's name in the
entire dataset is **other politicians' committees paying Pivot Point Strategies** — the firm he is
reported to co-own. That is §5.

---

## 5. Money out — payments to and from watchlisted businesses

Sources: `output/woodward-money.csv` (merged master), `notes/stage6-notes.md` (payee sweeps, all
layers), and the verified 2026-011 Pivot Point totals reused here, not redone
(`/mnt/projects/2026-011-research-pivot-point-strategies-llc-owne/output/README.md`;
`data/reused-011/pivot-payments.csv`).

### 5.1 Pivot Point Strategies LLC — the center of the money map

**What the records show.** Pivot Point Strategies LLC — the consulting firm Michigan News Source
reports Woodward co-owns — received **$257,627.69 from campaign committees across all layers**
(100 rows in `output/woodward-money.csv`; payee sweeps in `notes/stage6-notes.md` §1). Read by **who
paid**, the total splits into two non-overlapping parts that sum to the entity total.

*(a) Woodward's own committees paid the firm $7,747.06* (3 payments). Committee 93678 paid Pivot
Point $1,875.00 (2020-10-14, "printing & postage") and $2,149.63 (2020-10-16, "newspaper ad
insert") — handwritten Schedule 1B, transcribed at 400 dpi and cross-footed to the form's own
subtotal boxes (`notes/stage2-notes.md` §5; filing 880764.PDF p7) — plus $3,722.43 (2024-08-07,
"purpose MAILING," filing 909742.PDF p3). Michigan News Source (2025-11-14) reports Pivot Point is
Woodward's own consulting firm and "has been paid by six commissioners since 2020"
(`research/reused-007/src-54-mns-woodward-pivot-point.txt`); Crain's (2025-07-30) and Axios
(2025-08-07) are consistent (`research/reused-007/src-55-wikipedia-dave-woodward.txt`, refs [4][5]).

*(b) Every other payer — 27 other committees — paid the firm $249,880.63* (97 payments,
2014-02-12 → 2026-11-06): fellow politicians' committees plus one ballot-question committee. The
2026-011 sweep re-verified these row by row in stage 6 (`notes/stage6-notes.md` §1; PASS in
`notes/stage6-pivot-verify.txt`). Largest payers in this project's merge
(`output/woodward-money.csv`, `payment_to_watchlist_entity`, Woodward's own committees excluded):

| Payer committee | Payments | Total |
|---|---:|---:|
| Jim Nash for Water Resources Commissioner | 10 | $86,181.89 |
| Friends of Mike Fournier | 15 | $44,706.64 |
| Committee to Elect Theresa Orlaske-Rich for Representative | 4 | $13,825.00 |
| Committee to Elect Melanie Macey | 10 | $11,150.00 |
| Jim Ellison for State Rep | 10 | $11,050.00 |
| CTE William Miller | 3 | $8,919.05 |
| Friends of Mari Manoogian | 1 | $7,000.00 |
| Friends of Melanie Hartman | 1 | $6,386.85 |
| Committee to Elect Penny Luebs | 1 | $5,941.41 |
| Citizens for John Coggeshall | 3 | $5,272.24 |
| (17 further committees, each ≤$5,125.91) | 39 | $49,447.55 |
| **Total — other payers** | **97** | **$249,880.63** |

![Horizontal bar chart of payments to Pivot Point Strategies LLC by paying committee, 2014-2026](chart-payments.png)

**Figure 3 — Payments to Pivot Point Strategies LLC, by paying committee, 2014–2026.** Woodward's own
committee (red) is separated from the 27 other payers; the gray bar collects the 17 committees below
$5,000. Entity total $257,627.69 / 100 rows. Source: `output/woodward-money.csv`.

**(a) + (b) = $7,747.06 + $249,880.63 = $257,627.69** — the entity total, with no double counting.
(Melanie Macey also gave through a second committee, Friends of Melanie Macey, $4,175.00 / 3
payments, which sits in the "17 further" row.)

**Reconciling the 2026-011 sweep total.** The re-verified 2026-011 sweep counts **98 payments /
$253,603.06** — that is part (b)'s $249,880.63 **plus** Woodward's own $3,722.43 (2024-08-07), the
one Woodward payment that sweep's electronic-filing pass captured. The two 2020 handwritten Woodward
payments ($4,024.63) were transcribed separately in stage 2 and are not in that sweep. Hence
$253,603.06 (sweep) + $4,024.63 (stage-2 handwritten) = $257,627.69 (entity total). Layer subtotals
of the 98-row sweep: county 65 / $200,133.06; state 32 / $51,970.00; federal 1 / $1,500.00. Two
flagged near-duplicate rows (the "Peltonen twins," $7,698.36/$7,698.86, 2022-08-02) are excluded
from the sweep.

**Year distribution of all 100 rows** (`output/woodward-money.csv`, computed in
`notes/stage9-aggregates.txt`): 2014 $14,225.00; 2016 $11,050.00; 2018 $9,300.00; **2020
$90,728.03**; 2021 $22,954.11; 2022 $16,343.84; 2023 $26,940.64; 2024 $41,687.25; 2025 $17,348.82;
2026 $7,050.00.

**The graph's independent check** (`data/graph-findings.md`) classifies these as:
**G001 payment-to-colleague-business, $249,880.63** — other officials' committees paying a business
tied to Woodward — and **G002 self-payment, $7,747.06** — Woodward's own committee paying the same
business. Innocent explanations to rule out (stated in the finding): real services at a fair price
(look for work product: mailers, filings, websites); reimbursement of a candidate's own campaign
expenses; same name, different person. The record that would settle it: invoices or a description of
services; a business record listing members; the payee's other clients.

**What the records do not show:** no board vote ever involved Pivot Point (the payments are
campaign-finance records, not county expenditures — `notes/stage8-conflicts.md` F1); no Pivot Point
entity or principal appears as a Woodward donor (`notes/stage4-links.md` §vendor); the saved MCFA
excerpts contain no self-dealing clause (§8.5). Whether the payments were for services at fair
prices cannot be determined from the public record; the work product (mailers, ad inserts) is
described on the filings' faces but was not independently obtained.

### 5.2 Woodward & Associates L.L.C. — one hard payment, zero campaign money

Campaign-payee sweeps across all three layers found **zero campaign payments** to Woodward &
Associates (`notes/stage6-notes.md` §2). The only hard payment record anywhere: **Oakland Schools
ISD check AP 00266866, $500.00, 2025-05-08** (FY2025 check register, the only W&A line in it;
`research/stage5/oakland-schools-fy25-check-register.txt`). The purpose is not published in the
register. Note the double tie: Oakland Schools is also Stacie Woodward's employer (§3.3), and the
district is a public entity, not a campaign. **Conflict confidence: medium-low** — $500 could be any
minor lawful service; no county vote connects the district and the firm (§8 F2). The settling record
is the district's AP detail/purchase order for that check (FOIA, §10).

### 5.3 Other watchlisted entities — documented results

| Entity | Result | Detail |
|---|---|---|
| Cornerstone Community Financial CU | 73 rows / $1,076.75 | all routine bank/depository fees by various committees (county 47 / $146.00; state 26 / $930.75); **no payment to any Woodward-owned entity**; Woodward's own committee 93678 named Cornerstone as its official depository (`notes/stage6-notes.md` §2; `data/entities.csv`) |
| Oakland Schools ISD | 6 rows / $525.15 | small payments **to** the district **from** other committees — Andy Meisner for County Treasurer $250 (meeting food, ISD main office), Citizens for Oakland County Parks $98.40 (printing, ISD print shop), Oakland Educators PAC $176.75 (printing/stamps/meals, 1999–2002); captured because the ISD is watchlisted (Stacie Woodward's employer); **no Woodward-nexus payments** — the district is not a party in any Woodward campaign flow (`notes/stage6-notes.md` §2; `output/woodward-money.csv`) |
| Woodward & Associates | documented zero (campaign) | §5.2 |
| Oakland Health Plan, Inc. | documented zero | 0 county rows; 0 MiTN results (documented empty); FEC exact-count 0 (`notes/stage6-notes.md` §2) |
| Northwood Credit Union | documented zero | 24 county hits all street names/employers; MiTN rows ordinary bank fees; FEC broad query 504-blocked (caveat) (`notes/stage6-notes.md` §2) |
| Blue Haven Beach Resort | documented zero | 0 county; 0 MiTN (documented empty); FEC hits all lookalikes (`notes/stage6-notes.md` §2) |
| Sheetz, Inc. | zero Michigan-relevant | 501 federal disbursements, all 17 pages fetched; recipients PA/NC/MD/VA/WV/OH; **zero MI** (`notes/stage6-notes.md` §2) |

### 5.4 Money out of Woodward's committees (payment_out)

$98,395.09 across 251 rows. Largest payees (`notes/stage9-aggregates.txt`;
`output/woodward-money.csv`): GOODWILL PRINTING CO. $19,180.70 (5); US POSTAL SVC $14,571.01 (26);
KRAMER CHUCK $9,950.00 (25); **Oakland County Democratic Commissioners $4,500.00 (5** — donations
of $1,000 + $2,000 (2020), $500 (2021), $500 (2022), $500 (2023), booked as expenditures with
purpose "donation"/"contribution"; `notes/stage2-notes.md` §7); Pivot Point $4,024.63 (§5.1);
PRACTICAL POLITICAL CONSULTING $2,010.68 (7). The OCDC pattern — the board chair's committee
funding the county party's commissioners association — is carried to §6/§8 as a reciprocity lead.

### 5.5 Money paid to Woodward personally

Seven rows, $3,485.87, from other committees to the subject (`data/stage6-subject-payments.csv`;
`notes/stage6-notes.md` §2): Donigan committee $269.90 reimbursement (2004); Iron Workers Local 25
$250 (2016, flagged: description says "District 19" while the subject is District 1); Laborers
Political League $2,500 "DIRECT CONTRIBUTION" to the individual (2020, flagged: paid to a person,
not a committee); Denno $55 refund; Clean Water Action $160.97 field-canvas (1998); Sierra PAC $150
(2014, flagged: odd direction); Motorcycle Riders $100 (2002, purpose blank). Each flag travels with
the row; none is presented as a finding.

---

## 6. Reciprocity and associates — documented patterns, not accusations

Sources: `notes/stage4-links.md` (all 317 donors checked against nine target lists; verdicts for the
top 40 hand-reviewed in `output/donors-top.csv`), `notes/stage8-conflicts.md`, `data/votes.csv`.
The skill's language rule applies: these are patterns the records show, with innocent explanations
and confidence stated per item — never quid-pro-quo claims.

### 6.1 Donor ↔ Woodward two-way flows

Mutual-giving pairs found (all small; `notes/stage4-links.md` §mutual-giving):

1. **Dave Coulter** (sitting Oakland County Executive since 2019): Coulter's committee gave Woodward
   $100 (2020-09-24); Woodward gave Coulter's committee $100 (2019-08-24). Board chair ↔ county
   executive, $100 each way. No larger flow either direction in the data.
2. **HiRak Chanda** (2024 county commissioner candidate): gave Woodward $100 (2024-05-17); Woodward's
   committee gave him $100 (2024-07-20). Same-cycle mutual support.
3. **Christopher Trebilcock** (now Michigan Court of Appeals judge, 2nd Dist.): gave Woodward
   $1,000 (2020-10-28, late-contribution filing 882041); Woodward gave his judicial committee $250
   (2026-03-06). Woodward funded a sitting appellate judge's campaign; the judge had earlier given
   Woodward $1,000. Documented; amounts small; no vote evidence found.
4. **Jeff Knaggs**: gave $200 (2002); Woodward's committee bought his fundraiser ticket $100 (2003).
5. **Jim Ellison**: gave $100 (2002); Woodward later gave him $350 (2016–17) and Woodward's
   committees paid Ellison's committee $374.76 (2003). Ellison later a state rep.

Committee-paid-donor cases (all with innocent explanations available): MI Beer/Wine Wholesalers PAC
($3,427.46 in gifts; Woodward committees paid it $777.78 for "FACILITY/CATERING" — likely a
fundraiser venue); MI Democratic State Central Committee ($2,000 gift; $300 dues paid back — Woodward
chaired Oakland County Dems 2002–2008); Richard Wallace ($501 gifts; an $85.50 reimbursement two
days before his first gift — mildly unusual but tiny, identity unresolved); Ameritech family
($750 gifts; $1,231.70 in phone bills paid back — utility vendor + union donors, ordinary);
an unresolved same-day $500 pair (97191 → "Emboldern PAC" and Woodward personally → EMBOLDEN PAC,
2021-06-03 — possibly one $500 recorded on both sides; needs the raw filings, §9)
(`notes/stage4-links.md` §two-way-flows).

**The bottom line the records support:** the "indebted to" list is short and small-dollar. No loans,
no donor→public-money receipts found in available data (`notes/stage4-donors.md` §9). The one hard
conflict-shaped fact is the vendor side (§5.1), not a donor link.

### 6.2 Donors who also fund other officials; appointments

The same labor/trade PACs fund Woodward, Royal Oak officials and state committees (§4.3) — network
structure. No Woodward donor was found to be a county or city vendor in the **available** data — but
that test is **untestable** for county money because Oakland County publishes no AP/vendor search
(`notes/stage4-links.md` §coverage; FOIA draft §10). One land-use exposure surface is noted: donor
**JORDAN JONNA** ($3,450 to Royal Oak officials in 2026-007 data; developer, A.F. Jonna Development /
JCJ Development). Developer money reaching a board chair is a land-use exposure surface, but there is
no payee hit in available lists and payee status is untestable without AP records
(`notes/stage4-links.md`). Woodward's own appointments (Claims Review Committee, SEMCOG, Northwood
CU, Oakland Health Plan — §2) showed **no donor overlap** in the searched data.

### 6.3 The board-level reciprocity leads

Two patterns from the minutes and filings, stated as leads:

- **OCDC $4,500** (§5.4): the Board chair's committees made five donations to the Oakland County
  Democratic Commissioners association 2020–2023. The association is a body of county party
  commissioners; no vote linkage was found in the swept minutes.
- **Fundraiser tickets** to county-office candidates/CTEs (Peltonen, Charles, Macy, Hunt, Garza,
  Douglas, Fournier, Kolo) — `notes/stage2-notes.md` §7. Ordinary campaign practice; listed because
  the owner asked about associates.

### 6.4 What would settle the reciprocity question

A county vendor/AP ledger (FOIA §10) cross-checked against `output/donors-top.csv`; the raw 2021
Embolden filings; and any commissioner-disclosure filings that the July-2026 policy may now require
(§7.5). Until then: patterns only.

---

## 7. Legal history — court cases, ethics proceedings, documented negatives

Source: `notes/stage7-legal.md`; structured table `data/legal.csv`. Scope swept: Woodward, Stacie
Woodward, Kyle Dubuc, Pivot Point, Woodward & Associates, Oakland Health Plan, Northwood CU,
Cornerstone CU, Blue Haven, Oakland Schools ISD, Sheetz, Flock Safety, and the 2026 recall effort.

### 7.1 The one active case: Woodward's recall appeal (2026)

Woodward (through counsel, former MDP chair Mark Brewer) filed a **claim of appeal** in Oakland
County Circuit Court challenging the Board of Election Commissioners' 2026-04-27 approval of the
recall-petition language (`research/stage7/wxyz-appeal-recall.txt`; `research/stage7/wdet-recall-may2026.txt`).
Filed on/about 2026-05-06; **pending as of 2026-09-30** per Detroit News via NewsBreak
(`research/stage7/newsbreak-recall-fails-sep2026.txt`); no published ruling located after that date.
The recall itself became moot on the signature shortfall (2026-09-30, ~3,000 of 8,678 signatures —
`notes/stage7-legal.md` §4). **Docket number not obtained** — both public docket routes block
automation (evidence saved, `notes/stage7-legal.md` §7) → owner-action lookup (§9). Relevance to the
money questions: **indirect** — the recall is the political consequence of the consulting/Flock
controversy (§8), not a money trail; no dollar amounts, payments or entities appear in this case in
any saved source.

### 7.2 The one historical named-defendant case: Waeschle v. Dragovic (2008–2012)

A class action (*Waeschle v. Dragovic*, E.D. Mich. No. 2:08-cv-10393; 6th Cir. Nos. 08-2228 and
11-1878) naming, among the Oakland County commission and the Board itself, **"David Woodward"** as a
personally-served defendant (2008-02-16). Subject: the county medical examiner's retention/disposal
of a deceased's brain without informing the family — a constitutional property/due-process claim
(`research/stage7/cl-waeschle-docket.txt`; `research/stage7/findlaw-waeschle-2009.txt`,
`findlaw-waeschle-2012.txt`). **Outcome: defendants prevailed** — qualified immunity granted on
remand (2009); summary judgment for defendants affirmed (2012); **no adverse finding against Woodward
or the county in any saved source**. Identity confidence medium-high (he joined the Board in 2005;
the complaint is PACER-gated and was not pulled). Relevance to money: **none found** — logged because
the stage asks for every court case involving the subject, including a case where he was a named
defendant who won.

### 7.3 Keyword hits reviewed and excluded (documented negatives)

CourtListener `"Dave Woodward" Oakland` returned five cases; two were **excluded** as keyword-only
collisions: *Hieber v. Oakland County* (Woodward deposition appears only as an exhibit; the published
opinion does not mention him) and the *Wren US Holdings* bankruptcies (no Woodward in parties/
attorneys; probable creditor-list name collision) (`notes/stage7-legal.md` §3; `data/legal.csv`).

### 7.4 The recall effort (administrative) — organizers, grounds, status

Organizers: "I Am Oakland County" (a PAC per the Detroit News), Troy residents Mike Flores and
Justine Galbraith. Grounds: the 2026-04-08 Flock drone vote and the decision at the same meeting to
move public comment to **after** the vote; context cited by organizers is the scrutiny of Woodward's
outside consulting and the company-paid Flock trip (§8) (`notes/stage7-legal.md` §4). Process:
petition language approved 2026-04-27; Woodward's appeal ~2026-05-06; signature collection continued
despite the court fight; the effort **ended 2026-09-30** short of the ballot (~3,000 of 8,678). The
filed petitions and approval minutes are public records but not published online → owner-action
lookup (§9). **No money flow to Woodward appears in recall coverage.**

### 7.5 Ethics rules, disclosure filings, complaints

- **No commissioner ethics code or disclosure filings are published by the county** (documented
  negative; sections checked 2026-12-11, `notes/stage7-legal.md` §5).
- The county's financial-disclosure program covers **only the County Executive's leadership team**
  (Coulter, Herzig, Lynch, Tariq, Sellers, Lefler); **Woodward is not a filer and no Woodward
  disclosure form exists** on the county site (re-verified live 2026-12-11,
  `research/stage5/county-disclosures-page.txt`; `research/stage7/probes/county-disclosures-dec2026.html`).
  This answers plan-Q11: there is no county disclosure listing his businesses because he never filed
  one.
- A WXYZ Facebook post of 2026-07-16 reports Woodward announced a new financial-disclosure policy
  for county elected officials; **text not published on oakgov.com** and unverified → owner-action
  (§9).
- **Ethics complaints against Woodward: none found.** No public complaint register exists for
  Michigan county commissioners (the state Ethics Act reaches state officials, not county
  commissioners). The only "ethics" trail is journalistic (WXYZ 7 Investigators) and the recall
  organizers' statements — opinion, not adjudication (`notes/stage7-legal.md` §5).
- **Sheetz conflict controversy** (not a legal proceeding): Woodward admitted being a paid consultant
  for Sheetz and denies any conflict; no lawsuit, complaint or enforcement action found
  (`notes/stage7-legal.md` §5).

### 7.6 The overall legal picture

**No court case, ethics adjudication, enforcement action or disclosure filing was found** connecting
Woodward, his firms, his wife, co-owners or tied entities to any payment or money-flow question
(`notes/stage7-legal.md` §8). The ethics picture is a **rules gap, not a violation record** (§8).
Search-engine negatives from 2026-12-11 are weaker (engines partially degraded); the load-bearing
negatives (no filings page, no complaint register, no published ruling) rest on direct site probes
saved in `research/stage7/probes/`.

---

## 8. Conflicts of interest and rules analysis

Sources: `notes/stage8-conflicts.md` (findings F1–F7, from 105 board meetings + 21 committee
meetings + filings), `notes/stage8-rules.md` (statute texts saved in `research/stage8/text/`),
`notes/stage8-timeline.md`. Every legal statement cites a **saved** statute text or a saved county
record. This section describes what the rules allow; it is **not a legality determination about any
person**.

### 8.1 The findings, as the minutes and filings show them

**F1 — Committee → Pivot Point.** Woodward's committee 93678 paid Pivot Point Strategies
$1,875.00 + $2,149.63 (2020) and $3,722.43 (2024) = **$7,747.06** (§5.1). No Board vote involves
Pivot Point; these are campaign-finance records, not county expenditures. Confidence: payments HIGH
(county filings); Pivot Point = Woodward's firm MEDIUM-HIGH (four news outlets; registry unconfirmed).
Innocent explanations: a candidate may lawfully hire any vendor; printing/postage through an
office-affiliated firm is common; amounts are small; no county money or vote is implicated.

**F2 — Oakland Schools → Woodward & Associates.** The $500 check AP 00266866 (§5.2). No board vote
connects Oakland Schools and Woodward & Associates; the payment was made by the school district, not
the county, and its purpose is unpublished. Confidence: payment HIGH; any conflict MEDIUM-LOW.

**F3 — Sheetz: the only Board touchpoint is a referred resolution.** The sole Sheetz item in all
161 saved board texts (100 minutes, 57 agendas, 4 notices; 105 meetings downloaded) is resolution **#2025-5664** (2025-08-14, condemning the federal EEOC retraction in
*EEOC v. Sheetz*), added by a Cavell agenda amendment and then **referred to Legislative Affairs by
Chair Woodward, no objections — no floor vote** (`research/minutes/txt/2025-08-14-Minutes.txt`;
`data/votes.csv`). The Highland Road/Waterford easement WXYZ reported involved the county aviation
office and township zoning; WXYZ reports the county announced it would **not** grant the easement
after its investigation. **No Board of Commissioners vote on any Sheetz matter appears in 2021–2026
minutes** (confidence HIGH — full minutes text swept).

**F4 — Flock: vote, agenda shuffle, paid trip, and a termination that never got a vote.** On
2026-04-08 the Board approved the Flock "Project Prove It" nine-month drone pilot (#2026-6416,
passed 13-4-0 after Hoffman amendment #2026-6482 passed 16-1-0); **Woodward voted Yes on both, no
recusal recorded**; the motion authorized "the Chair of the Board … to execute all necessary
agreements." At the same meeting a Powell/Gershenson motion to **move Public Comment to the end of
the agenda passed by voice vote under Chair Woodward** (WXYZ reports residents were then unable to
speak before the vote). Flock paid for Woodward and two sheriff's employees to visit Flock's Atlanta
HQ (fall 2025), confirmed by a Flock executive (`research/stage5/wxyz-flock-no-one-knew-jun2026.txt`;
`wxyz-recall-drone-trip-apr2026.txt`). On 2026-05-21 a termination resolution (#2026-6625) was
**referred by Chair Woodward** to Public Health & Safety; **no adoption of termination appears in any
board minutes through 2026-12-10**. Confidence: vote records HIGH (approved minutes); shuffle HIGH;
paid trip MEDIUM-HIGH (vendor admission + WXYZ). Innocent explanations: the pilot was no-cost and
data-restrictive; 13 commissioners voted for it (not a one-man decision); termination may be a
contract-timing question; a vendor-paid site visit after a public approval can be legitimate
evaluation travel — though no disclosure rule existed to require reporting it (§8.3.1).

**F5 — Motorola: consent-agenda contract vote; later paid-trip reporting.** #2025-5783 (2025-10-16,
extend Motorola Callworks support contract up to 3 years) passed **15-2-0** on the Finance consent
agenda — Woodward Yes; Cavell and Nelson No (`research/minutes/txt/2025-10-16-Minutes.txt`). WXYZ
(2026-10-20) reports a second vendor trip — Oakland County officials flew to Motorola and dined with
the vendor before a key vote, trip organized by Chair Woodward, undisclosed before the vote; Macomb
County bars vendor-sponsored travel by policy; **Oakland County has no commissioner ethics policy**
(`research/stage5/wxyz-motorola-vendor-oct2026.txt`). Which vote the trip preceded is not identified
in saved sources [verify].

**F6 — The disclosure/ethics pattern: referred, ruled out of order, or never taken up.** Every
vehicle that would have imposed disclosure/ethics obligations **on commissioners** was stopped by
chair action or never left committee: #2025-5265 (Board of Ethics) and #2025-5270 (disclosure
obligations) referred 2025-05-01; #2025-5899 (disclosure policy) referred 2025-10-16; #2025-6084
(adopt disclosure policy incl. candidate filing per Act 282) **ruled out of order by the Chair**
2025-12-11, and Cavell's discharge notice ruled out of order again 2026-01-22; #2026-6192
(outside-employment restrictions for high-compensation **employees** — not commissioners) referred
2026-01-22. The **only** adopted disclosure item is #2025-6090 — asking the **state legislature** to
act — **co-sponsored by Woodward himself**, passed 15-2-0, citing a Corporation Counsel opinion that
the county lacks authority (`data/votes.csv`; `research/stage8/packet-2025-12-11-disclosure-extract.txt`).
The Legislative Affairs committee's 21 meetings show **zero action or mention** of any of these
resolutions (`research/minutes/txt-leg/`). Confidence: HIGH on the procedural sequence (approved
minutes + packet texts); LOW-MEDIUM on motive (no record states why; chair rulings are procedurally
ordinary even if consequential).

**F7 — Recall organizers as frequent public-comment speakers** (context only): Mike Flores and
Justine Galbraith appear in public-comment rosters at 20+ board meetings 2024-11-21 → 2026-11-19;
identity match to the organizers is name-level only [verify] (`notes/stage8-conflicts.md` F7).

### 8.2 What the rules actually cover (saved statute texts)

- **Open Meetings Act (MCL 15.261–15.275):** requires open meetings, notice, minutes; says **nothing**
  about conflicts, disclosure, gifts, vendor travel, recusal, or agenda order; does not guarantee
  public comment (that comes from Board rules, which were not retrieved). The saved text does not
  appear to forbid reordering the agenda (`notes/stage8-rules.md` §1.1).
- **Standards of Conduct (MCL 15.341 et seq.):** binds "public officer" = governor-appointed and
  "employee" = state executive branch. **An elected county commissioner is not within the saved
  definition** (`notes/stage8-rules.md` §1.2).
- **Conflict of Interest act (MCL 15.301–15.307):** covers legislators and listed state officers;
  **county commissioners are not listed** (`notes/stage8-rules.md` §1.3).
- **Campaign Finance Act (MCL 169.209/169.221a/169.245):** the saved excerpts contain **no
  self-dealing clause**; whether other MCFA provisions apply is unverified — **no legality claim is
  made either way** (`notes/stage8-rules.md` §1.5).
- **PA 281 & PA 282 of 2023 (financial disclosure):** full text **not obtained**; the county's own
  resolution records a Corporation Counsel opinion that Oakland County "does not currently possess
  the statutory or constitutional authority to mandate financial disclosure" for elected county
  officials (the opinion itself was not retrieved) (`notes/stage8-rules.md` §1.6).
- **County level:** no commissioner ethics code or disclosure requirement is published (re-verified
  live 2026-12-11); the executive-team disclosure program covers the County Executive's team only
  (`notes/stage8-rules.md` §2).

### 8.3 The loophole section — what the rules leave open

Each item: what the records show, then the rule gap. Absence of a prohibition in saved text is **not**
proof no rule exists elsewhere (Board rules, counsel opinions, common law were not fully swept).

1. **No commissioner-level conflict-of-interest or disclosure law applies (on saved text).** A
   commissioner may hold outside consulting clients (reportedly including counterparties the Board
   touches), accept vendor-paid travel (WXYZ reporting), and face **no published disclosure or
   recusal rule**. Macomb County, by contrast, has an ethics policy barring vendor-sponsored travel
   (`notes/stage8-rules.md` §3.1).
2. **Chair-controlled referrals.** Every ethics/disclosure item routed to committee by the Chair died
   there without committee action (seven referrals in `data/votes.csv`; zero committee action in 21
   meetings). The Chair also rules motions out of order and conducts voice votes. The OMA as saved
   does not regulate referral practice (`notes/stage8-rules.md` §3.2).
3. **Agenda order is chair-manageable.** The 2026-04-08 record shows public comment moved after the
   Flock vote by voice vote under the Chair; the OMA requires openness and notice, not a
   comment-before-vote sequence (`notes/stage8-rules.md` §3.3).
4. **Consent agenda can carry vendor contracts through a single roll call** (Motorola #2025-5783,
   15-2-0; no item-by-item debate recorded) (`notes/stage8-rules.md` §3.4).
5. **Campaign committees paying the candidate's own firm.** Records show $7,747.06 from Woodward's
   committee to Pivot Point (§5.1); the saved MCFA excerpts contain no self-dealing prohibition
   (`notes/stage8-rules.md` §3.5).
6. **Recusal is not recorded anywhere in the swept minutes** (grep "recus" across all 161 saved
   board texts = 0 hits); commissioners vote on items touching their firms, clients or employer-linked entities
   without recorded recusal (`notes/stage8-rules.md` §3.6).
7. **Termination of the Flock pilot was never voted.** The Chair who authorized the Flock agreements
   also controlled the referral of its termination (#2026-6625; no adoption through 2026-12-10)
   (`notes/stage8-rules.md` §3.7).

**The policy question these raise (stated neutrally):** Michigan writes conflict-of-interest rules
sector by sector, and no saved general statute covers elected county commissioners. Whether the
county should adopt a commissioner disclosure/recusal/vendor-travel policy — and whether the
July-2026 announcement amounts to one — is a policy question for the owner, the county, and the
legislature, not a legal conclusion this report can draw from the public record.

### 8.4 Gaps in the rules sweep (stated, not guessed around)

PA 281/282 full text not obtained; MCL 15.342 §2b text not in the saved excerpt; the Board's own
rules not retrieved; other MCFA sections not saved; 2019–2020 board records missing; only Legislative
Affairs committee minutes swept; the 2026-10-15 minutes file corrupted (`notes/stage8-rules.md` §4).

---

## 9. Open questions — the record that would settle each, and owner-action lookups

Each open question from `notes/investigation-plan.md` is listed with the record that would settle it
and, where automation was blocked, the exact owner-action lookup. Blocked lookups were **never
bypassed**; evidence of the blocks is saved (paths cited).

| # | Question | Settles by | Status / owner action |
|---|---|---|---|
| Q1 | Does **Stacie Woodward** own or officer any filed entity? | LARA individual search "WOODWARD, STACIE"; property owner search | **No record found in accessible records** (§3.3). LARA blocks automation (403 saved `research/stage5/lara-individual-search.html`) → owner opens LARA Individual Name tab (§9.1) |
| Q2 | Who **co-owns Pivot Point** per any registry copy? | LARA business #801742829 annual statements 2017–2024 + member/manager roster | **Open.** LARA 403 (`research/stage5/lara-api-business-pivot.json`); OpenCorporates officer roster login-gated; Free Press piece paywalled (402) → owner-action §9.1 |
| Q3 | What **court cases** exist (Woodward, Stacie, Dubuc, Pivot Point, W&A)? | MiCOURTS / Oakland Court Explorer with a docket in hand | Two cases found (§7.1–7.2); docket routes block automation (screenshot + shell saved `notes/stage7-legal.md` §7) → owner-action §9.2 |
| Q4 | What is **Woodward & Associates** — line of business, clients, money? | LARA registry profile; Oakland Schools AP detail for check AP 00266866 | Narrowed to "consulting," clients incl. Sheetz, $500 ISD payment (§5.2); full client list unknown (Woodward declines to name clients); registry unconfirmed → §9.1, §9.3 |
| Q5 | **Sheetz**: how much, through which entity, did any Board matter touch it while Woodward chaired/consulted? | Detroit News piece (paywalled); county aviation/travel records (FOIA) | Amount unknown; **no Board vote touched Sheetz** (§8 F3, HIGH confidence); Waterford easement was killed by the county before any board vote → FOIA §10 |
| Q6 | Which **Woodward committees** exist on the county portal; contributors/expenditures since 2013? | Done (stage 2) | **Answered:** 93678 + 97191 (§1.2); portal gap 2005–2019 statements → clerk/FOIA §10 |
| Q7 | The **six-commissioner client pattern** — do news-reported amounts appear in parsed filings? | Cross-check news amounts vs filings | **Partly answered:** Pivot Point payments re-verified ($257,627.69/100 rows = $249,880.63 other committees + $7,747.06 Woodward's own; §5.1); the six-commissioner figure is MNS reporting, amounts for Markham/Nelson not individually re-verified in this project's parse → §9.4 |
| Q8 | **Oakland Health Plan** — funding, county contracts, payments touching Woodward? | County contract history; plan filings | **Documented zero** campaign payments (§5.3); no county contract found in saved data; role = founding president 2007–2014 (§2) → owner may FOIA county contracts |
| Q9 | **Reciprocity map** — donors who also appear as payees/appointees/vote matters? | County vendor/AP ledger (FOIA); minutes | Patterns documented (§6); **untestable** for county vendor status without AP records → FOIA §10 |
| Q10 | **Recall effort** — who funds/organizes it, money link back? | Date-stamped news; petition records (Clerk Elections Div.) | Organizers identified (§7.4); **no money flow to Woodward appears in recall coverage**; petitions are public records but not online → owner-action §9.2 |
| Q11 | **Disclosure conduct** — did county disclosures list his businesses? | County disclosure filings | **Answered:** no county disclosure exists for Woodward; he never filed one; board has no disclosure requirement (§7.5). July-2026 policy text unobtainable → owner-action §9.5 |
| Q12 | **Relatives' entities** | Public records tying a relative to the question | **No record found** (§3.3) — a result, not a failure |

### 9.1 Owner-action: Michigan business registry (LARA)

Open each in your own browser; save result pages as PDF/screenshots into `research/` and the agent
will transcribe (`notes/stage5-businesses.md` §3.1).

- **Business Name tab:** PIVOT POINT STRATEGIES (#801742829) → profile + **Annual Statements
  2017–2024** + member/manager roster (settles Woodward + Dubuc ownership exactly — top priority);
  WOODWARD & ASSOCIATES (also "WOODWARD AND ASSOCIATES," "WOODWARD ASSOCIATES LLC"); BLUE HAVEN /
  BLUE HAVEN BEACH RESORT (find the resort's owning LLC).
- **Individual Name tab:** WOODWARD, DAVID T; WOODWARD, STACIE (settles Q1); DUBUC, KYLE K (settles
  agent-vs-owner for Pivot Point); FOURNIER, MICHAEL J (Blue Haven + Pivot Point money-circle
  cross-check); KOLO, BRANDON A (verify or drop the non-citable Reddit lead).

### 9.2 Owner-action: court dockets and recall petitions

- **MiCOURTS** (micourt.courts.michigan.gov/moccs) — search Oakland County (6th Circuit) civil cases
  for "Woodward, David T." / the recall-appeal docket; note any other Woodward civil cases.
  (WAF block evidence saved `research/stage7/probes/moccs-browser-blocked.png`.)
- **Oakland County Court Explorer** (courtexplorer.oakgov.com) — with a docket number in hand, pull
  the register of actions for the recall appeal (Incapsula challenge saved
  `research/stage7/probes/courtexplorer-search.body`).
- **Oakland County Clerk — Elections Division** ([email removed], 248-858-0563): the
  recall petitions filed April 2026 (two against Woodward), the 2026-04-27 approval minutes, and any
  signature-certification records.
- **Oakland County Circuit Court clerk** ([email removed], 248-858-0582): docket
  confirmation for the recall appeal. A free CourtListener token would allow full RECAP searches.

### 9.3 Owner-action: property and the $500 payment

- **Alcona County** parcel/owner search for 2779 S US-23, Greenbush (Blue Haven) → owner name(s).
- **Oakland County Property Gateway** / Royal Oak-Birmingham-Troy assessor owner searches for the
  household address (matching only) and 312 Fairgrove Ave (Pivot Point's registered address).
- **Oakland Schools** financial-services page → FY2025-26 check register (grep WOODWARD & ASSOCIATES
  and PIVOT POINT); and the **AP detail/purchase order for check AP 00266866** (what was the $500
  for?) — FOIA to Oakland Schools ISD if not published (MCL 388.1618 applies to ISDs).

### 9.4 Owner-action: paywalled reporting and the six-commissioner pattern

- Detroit Free Press (Dave Boucher) 2026-02-27 "Up North Resort Ownership…" → full Blue Haven owner
  names + owning entity; Free Press 2025-09-28 "business partner" piece → names the Pivot Point
  partner; Detroit News 2025-07-31 Sheetz piece → amount/structure of the Sheetz engagement.
- Cross-check the MNS "six commissioners" figure against the county filings once LARA/annual
  statements are in hand (Q7).

### 9.5 Owner-action: county disclosure and travel records

- Oakland County Board of Commissioners: does a **financial-disclosure policy or filings page** exist
  after the July-2026 announcement? If commissioners file disclosures, save Woodward's.
- Oakland County Clerk: **lobbyist registration list** (search Woodward, Pivot Point, Woodward &
  Associates) — websearch found none; confirm against the official list or FOIA.
- Oakland County **travel/expense records** for the Flock Atlanta trip + Motorola trip (FOIA) →
  whether any payment reached Woodward or his firms.

---

## 10. Draft FOIA requests and complaint text for the owner

These are **drafts for the owner to send**; this investigation files nothing and contacts no one
(skill limitation). Text is written to be copy-paste ready; bracketed fields need the owner's input.

### 10.1 FOIA — Oakland County vendor/AP records (settles donor-as-vendor status, Q9)

> To: Oakland County Clerk / Fiscal Services (per `research/oc-ap/fiscal-services.html`).
> Subject: FOIA — vendor payment records, 2019-01-01 to present.
> "Under the Michigan Freedom of Information Act, MCL 15.231 et seq., please provide all vendor
> payment records (check register / accounts-payable ledger / P-card) showing payments to, or
> invoices from, any of the following persons or entities, 2019-01-01 to present: [attach the top-40
> donor names and addresses from `output/donors-top.csv`], plus Cornerstone Community Financial Credit
> Union, Northwood Credit Union, Oakland Health Plan Inc., Pivot Point Strategies LLC, and Woodward &
> Associates L.L.C. For each payment include payee name, address, amount, date, purpose, department,
> and purchase-order or check number."

Confidence note: without this, donor-as-county-vendor status stays "untestable" (§6.2).

### 10.2 FOIA — Oakland County travel/expense records (settles the vendor-trip question, §8 F4/F5)

> To: Oakland County Board of Commissioners / County Clerk.
> Subject: FOIA — commissioner travel and expense records.
> "Please provide all records of travel, meals, lodging, or expenses paid or reimbursed by any county
> source, or by any vendor, for Commissioner David T. Woodward and county staff, relating to (a) the
> fall 2025 visit to Flock Safety's Atlanta headquarters and (b) any 2026 trip involving Motorola
> Solutions, including agendas, attendee lists, payment source, and any disclosure filed."

### 10.3 FOIA — Oakland County campaign-filing records (settles the county coverage gaps, §1.2)

> To: Oakland County Clerk (campaign finance unit).
> "Please provide (a) all financial statements filed by committee 93678 (DAVE WOODWARD FOR
> COMMISSIONER) for 2005–2019 and by committee 97191 (FRIENDS OF DAVE WOODWARD) after December 2022,
> which the public portal does not carry; (b) a legible copy of filing 880765, Schedule 1A pages 2–4;
> (c) the schedule pages, if any exist, for filings 899152 and 876772; and (d) the county's file on
> the $100 difference between the itemized entries and the stated total on filing 97191_885810."

### 10.4 FOIA — Oakland Schools AP detail (settles the $500 payment, Q4/§5.2)

> To: Oakland Schools ISD (financial services), via FOIA (MCL 388.1618 applies to intermediate school
> districts).
> "Please provide the accounts-payable detail, purchase order, and invoice supporting check
> AP 00266866, dated 5/8/2025, payee WOODWARD & ASSOCIATES, amount $500.00, including the stated
> purpose and the requesting department. Please also provide the FY2023-24 and FY2025-26 check
> registers and any other fiscal-year register listing WOODWARD & ASSOCIATES or PIVOT POINT
> STRATEGIES."

### 10.5 Draft Bureau of Elections / county complaint text (only if the owner chooses to file)

This is **not** an allegation that any law was broken — the saved rules text does not establish a
violation (§8). It is a records request / inquiry the owner may send to the Michigan Bureau of
Elections or the Oakland County Clerk asking the agency to confirm what the public record shows:

> To: Michigan Bureau of Elections (or Oakland County Clerk, campaign finance).
> "I am a voter reviewing the public campaign-finance record of David T. Woodward, Oakland County
> Commissioner. The public record shows his committee 93678 paid Pivot Point Strategies LLC
> $1,875.00 (2020-10-14), $2,149.63 (2020-10-16), and $3,722.43 (2024-08-07), and that news reports
> identify Pivot Point Strategies as a business Mr. Woodward co-owns. Could you confirm (1) whether
> the Campaign Finance Act or Bureau rules require a candidate committee to disclose a payment to a
> business owned by the candidate, beyond the purpose and amount already filed; (2) whether any
> complaint, inquiry, or advisory opinion involving these filings exists; and (3) the status of the
> late-filing and Attorney-General notices the portal shows for committees 93678 and 97191 in 2022
> and 2026?"

### 10.6 What not to do

Do not contact Woodward, his firms, or the reported co-owners; do not use logins, purchases,
CAPTCHA workarounds, or pretexting; do not file anything without the owner's own decision and,
ideally, a lawyer's review (skill limitation; `notes/investigation-plan.md`).

---

## 11. Limits of this report

- **Public records only.** No logins, accounts, purchases, CAPTCHA or bot-check workarounds,
  pretexting, contacting subjects, or filing anything. Draft FOIA requests and complaint text are
  provided for the owner (§10); nothing was filed.
- **Coverage gaps are "unknown, not absent."** Michigan has no searchable payee database outside
  Oakland County, so payments from other counties are unknown; LARA and most property/registry sites
  block automation; MiTN refuses very large searches; FEC broad recipient queries time out (504,
  evidence saved). The county portal's pre-2020 gap and the ~$12,800 unrecovered filing section
  (§1.2) are stated holes, not clean results.
- **OCR and name matching make mistakes.** County texts are OCR of scans; every counted new row was
  image-verified (300–400 dpi) or image-verified on one filing per paying committee for the uniform
  fee series (`notes/stage6-notes.md` §5). Woodward/DuBoc name variants are in the watchlist and
  matched rows were checked against page images; filing totals were reconciled
  (campaign-filing-reconcile discipline). Anything unconfirmed is marked.
- **Absence from a record is not evidence.** The documented negatives (§3.3, §5.3, §7) mean "not
  found in the accessible record," not "does not exist."
- **Money is fungible.** A payment path shows a route, not that any particular dollars moved. Legal
  status depends on facts the records may not show.
- **This is not legal advice.** Every legal statement cites a saved statute text or county record and
  states its own gaps (§8). The owner should have a lawyer or editor review before anything is
  published, and should decide independently whether to send any FOIA or complaint.
- **Privacy.** No home addresses or family details are reproduced; the household address used for
  matching is referenced only as "the household address on file, per filings"; children are out of
  scope; private people appear only as donors, vendors or co-owners in public records tied to the
  question.

---

## Appendix A — the nine owner questions, answered in one place

1. **Woodward and his donors:** labor-and-PAC money from outside his district — $116,660.17 / 317
   donors / 434 gifts; 36% labor, 58% PACs, 96.1% of addressable county-era gifts out-of-district
   (§4). His committees' spending and his personal giving are in §5; no loan/indebtedness signal.
2. **His businesses:** Pivot Point Strategies LLC (co-owner, medium-high) and Woodward & Associates
   L.L.C. (owner, high) (§3.1).
3. **Businesses co-owned with others:** Pivot Point with Kyle Dubuc reported (low-medium); Blue Haven
   Beach Resort with Mayor Fournier + "other elected officials" reported (medium-low) (§3.2).
4. **Businesses his wife owns:** **none found** in accessible records; she is an Oakland Schools ISD
   consultant (§3.3). LARA individual search is the settling record (§9.1).
5. **Businesses his relatives own:** **no record found** (§3.3).
6. **Do those businesses receive campaign payments:** Pivot Point **yes** — $257,627.69 total:
   $249,880.63 from 27 other committees + $7,747.06 from Woodward's own committees (§5.1). Woodward & Associates:
   **zero campaign payments**; one $500 non-campaign public-entity payment from Oakland Schools ISD
   (§5.2). Oakland Health Plan, Northwood CU, Blue Haven: documented zero (§5.3). Sheetz: zero
   Michigan-relevant federal payments (§5.3).
7. **Past court cases / legal issues:** one active case (his own recall appeal, pending 2026-09-30,
   now moot in practice); one historical named-defendant case he won (Waeschle); no ethics
   adjudication, enforcement action, or disclosure filing found; no commissioner disclosure
   requirement exists (§7).
8. **Associates he may be indebted to:** a short, small-dollar mutual-giving list (Coulter, Chanda,
   Trebilcock, Knaggs, Ellison) and network PAC overlap; no loans, no donor→public-money receipts in
   available data; the one hard conflict-shaped fact is the vendor side (§6).
9. **Anything else unethical (other observations):** the conflicts and rules picture in §8 — vendor
   payments to his own firm, vendor-paid trips, the disclosure/ethics referral pattern, no recorded
   recusals, and a rules gap that leaves commissioners without a published disclosure or recusal
   requirement. These are patterns and rule gaps, stated neutrally; none is a legal conclusion.

*End of report. Every figure was fact-checked against the saved sources it cites, and every chart,
diagram and page was visually reviewed before delivery.*
