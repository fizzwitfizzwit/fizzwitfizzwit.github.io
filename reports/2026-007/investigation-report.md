# Follow the money around the Royal Oak City Commission, 2021–2025

**Investigation report — evidence chains, not accusations.**
Project 2026-007 · written 2026-12-09 · status: complete draft for the owner, pending the owner's blocked lookups (`notes/lookups.md`) and a lawyer/editor review before anything is published.

**Language rule used throughout:** this report states what records show ("the committee of X paid Y LLC $Z for 'consulting'; business records list X's colleague W as Y's resident agent"). It does not use words like "laundered", "kickback" or "bribe" about any named person, because no record in this set establishes such a thing. Every number, date and name is cited to a saved source. **This is not legal advice.**

---

## 1. Scope & method

### 1.1 The body and the period

- **Body:** the Royal Oak (Michigan) City Commission — mayor + six commissioners — and the candidates for those offices in the 2021, 2023 and 2025 election cycles. Structure and term facts confirmed from romi.gov and election-result sources in stage 1 (`notes/investigation-plan.md`, `data/officials.csv`).
- **Period:** election years 2021, 2023, 2025, plus the officials elected in them and anyone who served mid-term; the campaign-finance window starts 2019-01-01 so pre-cycle giving is visible, and filings run through 2026-11-10 (`notes/stage2-notes.md` §1).
- **Questions** (from the assignment): who funds the officials; where their committees spend; whose businesses that money reaches; what officials own or invest in alone or together; how they voted on matters affecting their donors.

### 1.2 Sources used (all saved under `research/`, `data/`, `notes/`)

| Layer | What was collected | Where |
|---|---|---|
| County campaign finance | 32 Royal Oak committees (26 city-commissioner + 6 mayoral), 858 filings; the 26/668 commissioner baseline matches the skill reference exactly | `data/cf/committees.csv`, `data/cf/documents.csv` (`notes/stage2-notes.md`) |
| Filing text | in-scope statements + amendments downloaded, OCR'd, parsed to 4,382 transaction rows; per-filing reconciliation | `research/cf/`, `research/cf-text/`, `data/cf/transactions.csv`, `data/cf/transactions.csv.reconcile.csv` (`notes/parse-log.md`) |
| State layer (MiTN) | 729 rows of Royal-OAK-contributor contributions ≥$1,000 to state committees, 2019-01-08 → 2026-10-30 — a **large-dollar subset**, not the complete state record (the site refuses >25,000-record searches and offers no export) | `data/mitn.csv` (`notes/state-records.md`) |
| Federal (FEC) | 35 identity-confirmed rows (Macey 34, Fournier 1); name-ambiguous rows excluded and documented | `data/fec.csv` (`notes/state-records.md` §3) |
| City records | 69 minutes PDFs from romi.gov DocumentCenter (2017-02 → 2024-01 on disk; bulk of the coverage 2019-02 → 2024-01, with gaps); 126 vote rows over 18 donor-linked items, URL per row | `research/minutes/`, `data/votes.csv` (`notes/stage7-notes.md`) |
| Business/open-source | 93 searches, 34 page fetches, Wayback CDX, USASpending, one full OFAC SDN fetch (19,600 rows) resolved against 70 entity names — no sanctions hits | `notes/open-threads.md`, `research/src-51`…`src-87`, `data/stage8-*.csv` |
| Legal texts | MCL 169.209, .221a, .245, .246, .252, .252a, .269; MCL 15.321–15.324 (Contracts of Public Servants Act, full); SOS contribution-limit schedule (Jan-2023); 2020 Census population 58,211 — fetched current 2026-12-09 | `research/mcl-*.txt`, `research/src-85`…`src-87` (`notes/rules-analysis.md` header table) |

### 1.3 Tools

- `micf.py` (corruption-investigation skill) — Oakland County committee/document inventory, download, OCR, parse with per-filing reconciliation.
- `osint.py` — MiTN import, FEC fetch, Wayback, USASpending, OFAC, donor↔payee resolution.
- `graph.py` — money-map build and the eight pattern checks → `data/graph.json`, `data/graph-findings.md/.json` (201 findings).
- `muni_check.py` (royal-oak-city-manager skill) — procedure/deadline/vote checks for the rules analysis.
- Project scripts: `make-graph-input.py` (graph-input cleaning), `grep_precise.py` (watchlist), `parse_mitn.py`, `filter_fec.py`, `stage9_table.py`.

### 1.4 Limits of this investigation (stated up front)

1. **Public records only.** No logins, purchases, CAPTCHA workarounds, pretexting, contacting subjects, or filing anything. Draft FOIA requests and complaint text are in §7 for the owner to send.
2. **Blocked sources became lookups, not guesses.** The Michigan LARA business registry, BS&A/Oakland County property searches, ecode360 charter text, and the Escribe Meetings pages for 2025–2026 minutes all block automated access. Nothing was bypassed. Every search the owner must run by hand, with what each settles, is in `notes/lookups.md`. Findings that depend on them are marked **[blocked lookup]** in §3 and §6.
3. **OCR and parsing damage is real and bounded.** 1,017 malformed and 20 low-confidence rows were dropped from the graph input (they remain in `transactions.csv`); 261 duplicate/amended rows were collapsed; the cleaned graph input is 3,084 rows / $896,317.53 (`notes/stage6-notes.md`). 27 native (electronic) filings report summary totals larger than the itemization the county PDF actually attaches — their item-level money is unrecoverable from disk and listed for a county-clerk request (`notes/parse-log.md` §4, `notes/problem-files.md`). 130 older filings have no legible total and contribute nothing (`notes/parse-log.md` §5).
4. **The state layer is a subset.** `data/mitn.csv` covers only ≥$1,000 contributions from Royal Oak contributors; smaller state-level giving was not captured (`notes/state-records.md` §6).
5. **2025–2026 city minutes are not in hand** (Escribe bot-wall, not bypassed); vote findings stop at 2023-12-18 (`notes/stage7-notes.md` §1).
6. **kb outage.** The atlas-knowledge backend was down during planning (all endpoints failed; retried ~10 minutes — `notes/kb-outage.md`). No prior Royal Oak/campaign-finance material was found by manual grep of earlier projects, so nothing was reused; method came from the two named skills.
7. **Two patterns could not run at all** — co-owned entities, officials co-owning property, and full money paths donor→committee→payee→entity→property — because `data/entities.csv` has one row (Pivot Point/Dubuc, from OpenCorporates) and `data/properties.csv` does not exist (county sites blocked). The graph says so rather than pretending completeness (`notes/stage6-notes.md`, `notes/open-threads.md` §G).
---

## 2. The officials

Roster from `data/officials.csv` (each row carries its own source URL and the checks still open). Thirteen people held the mayor or commissioner office at any point touching the 2021–2025 window; eleven were serving during it.

| Official | Office | Term (start–end) | Elected | Notes / open checks |
|---|---|---|---|---|
| Michael Fournier | Mayor (commissioner 2011–2015) | 2016-12 – present | 2017, 2019, 2021, 2023, 2025 | Became mayor after Jim Ellison's 2016-12-12 resignation (entry mechanism unverified — Dec 2016/Jan 2017 minutes would settle); term expires 2027-11-22 (`research/src-01`) |
| Sharlan Douglas | Commissioner (At-Large) | 2013-12 – 2025-11 | 2017, 2021 (2013 unconfirmed) | Mayor Pro Tem by 2017-05-22; Nov 2025 outcome (lost or did not run) unverified |
| Melanie Macey | Commissioner (At-Large) | 2017-11 – 2025-11 | 2017, 2021 | Top vote-getter 2017 (7,269); Mayor Pro Tem by 2022-07-25; Nov 2025 outcome unverified |
| Kyle DuBuc | Commissioner (At-Large) | 2011-12 – 2023-11 | 2015, 2019 (2011 entry inferred) | Twelve years of service per `research/src-04`; DDA board appointment to 2025-12-31; Nov 2023 outcome unverified; **central to the Pivot Point thread (§3.1)** |
| Patricia Paruch | Commissioner (At-Large; mayor 1989–1993) | 2014-11 – 2023-08-22 | 2015 (appointed 2014) | Died in office 2023-08-22 (`research/src-09` park bio confirms 1950–2023) |
| Brandon Kolo | Commissioner (At-Large) | 2020-09-28 – present | 2021, 2025 | Appointed to Kim Gibbs's seat 2020-09-28; elected 2021 (8,046); term expires 2029-11-26 (`research/src-01`, `src-06`) |
| Monica Hunt | Commissioner (At-Large) | 2020-12-22 – present | 2021 (partial), 2023 | First Black commissioner; sworn in 2021-01-11 (`research/src-14`); elected 2021 partial (8,773) and 2023 full term (8,589; `research/src-05`) |
| Amanda Herzog | Commissioner (At-Large) | 2023-11 – present | 2023 | Elected 8,592 (`research/src-05`); Mayor Pro Tem (`research/src-01`) |
| Rebecca Cheezum | Commissioner (At-Large) | 2023-11 – present | 2023 | Elected 8,274 (`research/src-05`) |
| Paul Bastian | Commissioner (At-Large) | 2025-11 – present | 2025 | Vote count not obtained (oc115 qualitative; certified county results needed) |
| Woody Gontina | Commissioner (At-Large) | 2025-11 – present | 2025 | Vote count not obtained (same caveat) |
| Kim Gibbs | Commissioner (At-Large) | 2017-11 – 2020-08-20 | 2017 | Died in office 2020-08-20 (flagged snippet); the 2020-04-27 censure resolution (`research/res-2020-04-27-censure.txt`) was requested by Paruch, supported by Douglas + DuBuc |
| Randy LeVasseur | Commissioner (At-Large) | 2017-11 – 2020-11 | 2017 (partial), 2019 unverified | Won the 2017 partial (5,626 vs Kolo 5,586); resigned 2020-11 ("relocating" unverified; `research/src-13`) |

Candidates who ran but were not elected also appear in the data (e.g., Bill Barnes 2021, Tom Roth, Pamela Lindell, Stephen Miller, Richard Karlowski, Belem Morales, Wade Sutton, Bill Urich, Scott Warheit, Carolyn Martz, Thomas Hallock, David Buzyinski, Derrick George, Kathie Grant, Patricia Oliver, Eric Smethurst, Michael Willard, David Kniffen, Peter Ferenczy — committees in `data/cf/committees.csv`); they are covered where their committees' money appears in the findings.

**Roster caveats.** "Needs-check" items in `data/officials.csv` (unverified 2013/2019/2025 outcomes, appointment mechanisms) are listed there row by row; none of the findings below depends on an unverified roster fact except where explicitly marked.

---

## 3. Findings, one per pattern

`graph.py build` produced **201 findings in 8 patterns** (`data/graph-findings.md`, `data/graph-findings.json`). Amounts are the graph's flagged totals (payment totals or contribution totals), not penalties. Every finding's evidence rows carry the filing URL and page; the full per-finding table (all 201 rows, with rule/call/loophole/closure per row) is in `notes/rules-analysis.md` §5. This section gives the evidence chain for each pattern, the largest cases in detail, and the smaller cases grouped.

**One finding is excluded by design.** G084 ("Business Address and 465 related donors gave to 19 officials", $188,894.62) is a **parser artifact**: the employer field captured the form's column header, so the "network" is junk, not a donor cluster (`notes/lookups.md` §6, `notes/stage6-notes.md`). It is not reported as a network anywhere in this report.

### 3.1 Payment-to-colleague-business — 38 findings, $72,469.46 flagged

**What the records show (Case A — Pivot Point Strategies; findings G001, G003–G008, G022, G024, G026–G028, G036–G039, G041, G042, G046, G047, G072; shared-consultant view G085).**

Committees of seven sitting or recent officials paid PIVOT POINT STRATEGIES (LLC), per their own filed statements:

| Paying committee | Findings | Deduped total |
|---|---|---|
| Friends of Mike Fournier | G001, G004, G028, G036, G038 | $25,133.93 |
| CTE Rebecca Cheezum | G003, G024, G037, G039, G041, G042, G046, G072 | $12,485.00 |
| CTE Monica Hunt | G005, G027 | $6,357.42 |
| Friends of Amanda Herzog | G022, G026 | $3,895.00 |
| Friends of Brandon Kolo | G006 | $4,253.66 |
| Friends of Paul Bastian | G007 | $3,875.00 |
| Friends of Woody Gontina | G008 | $3,828.66 |
| (unattributed committee) | G047 | $250.00 |
| **Total (graph, deduped)** | 21 findings | **$60,078.67** |

(Source: `data/graph-findings.json`; the raw parse holds 56 rows / $72,995.25 because amended and overlapping statements re-report the same payments — `data/cf/transactions.csv`. Purposes recorded in the filings include "CONSULTING AND DESIGN WORK" (filing 903798.PDF p.27, text `research/cf-text/95371_903798.txt`), "SERVICES FOR MAIL AND PRINT", "DESIGN OF LITERATURE", "GOTV PHONES", "WIN BONUS", "DOOR HANGER DESIGN" (`data/cf/transactions.csv` purpose fields; `notes/lookups.md` §1).)

**The evidence chain, as far as the records go:**

1. **Committee → payee:** the payments above, each cited to the filing page in `data/graph-findings.md` (e.g., G001: 903798.PDF p.27, 903799.PDF pp.5–9, 921726.PDF p.28, 925070.PDF p.6, 926391.PDF p.4).
2. **Payee → entity:** business records list PIVOT POINT STRATEGIES LLC (Michigan company #801742829, previous #E2127L, domestic LLC, status active) with registered address **312 FAIRGROVE AVENUE, ROYAL OAK** and **agent KYLE DUBUC**, agent address the same (`research/src-53-opencorporates-pivot-point.txt`; saved in `data/entities.csv`).
3. **Entity → official:** Kyle K. DuBuc served on the City Commission 2011-12-05 → 2023-11 (`data/officials.csv`). His own contribution rows in these filings carry the address 312 Fairgrove and employer United Way for Southeastern Michigan at 3011 W Grand Blvd (the employer field on his rows, `data/cf/transactions.csv`; one row OCRs as "E Grand"; his VP title is confirmed by `research/src-56-unitedwaysem-dubuc.txt`; `notes/open-threads.md` §B2).
4. **Entity → second official (reported, unverified):** Michigan News Source (2025-11-14) reports **Dave Woodward** — chair of the *Oakland County* Board of Commissioners (District 1 includes Royal Oak; he is **not** a Royal Oak city official) — **co-owns Pivot Point Strategies LLC** and has been paid by six county commissioners since 2020 for campaign mailers/messaging (`research/src-54-mns-woodward-pivot-point.txt`). Woodward appears in this dataset only as a **donor** (David Woodward $1,500; Dave Woodward $1,000; Stacie Woodward), never as a payee (`notes/open-threads.md` §B2). **Ownership is UNVERIFIED against LARA** (blocked — `notes/lookups.md` §7).
5. **Second payee address:** 1829 E Goulson Ave, Hazel Park, on 6+ payment rows, e.g. a $950 "Consulting Fee" row dated 14/22/21 (`notes/lookups.md` §1; `notes/open-threads.md` §A1). Who owns/occupies it: owner-only property search (`notes/lookups.md` §8).
6. **Entity → property:** not established. No property record was reachable by automation; `data/properties.csv` intentionally does not exist (`notes/open-threads.md` §G). The chain stops here **[blocked lookup]**.

**Innocent explanations, ruled in or out:**

- *A real vendor doing real campaign work at a fair price* — **partially ruled in**: src-54 shows the firm does real mailer/messaging work paid for by county officials. Whether *these* payments bought rendered services is unanswered (no work product in the record set).
- *A slate sharing one popular consultant* — **ruled in as plausible**: seven committees retaining one firm is common in small-city races and is itself unrestricted under MCFA (`notes/rules-analysis.md` §1.4).
- *Same name, different person* — **ruled out** for the Michigan LLC (company ID + registered address match); **not ruled out** for the Hazel Park rows.
- *Dubuc's agent role is administrative or historical* (agents are often staff/attorneys; the role may have lapsed after 2023) — **cannot be ruled in or out** from open sources; LARA annual statements 2017–2024 would show it **[blocked lookup]**.
- *Name collisions* — checked and excluded: pivotpointstrat.com (a Wix site for a different "Pivot Point Strategies Inc."), pivotpoint-strategies.com (Roswell, GA), pivot-point-strategies.com (Washington DC/Brussels); Wayback CDX for both domains saved (`notes/open-threads.md` §A1; `data/stage8-wayback-pivot*.csv`).

**Confidence.** Payments made: **high** (filed, reconciled statements). Dubuc as registered agent: **medium-high** (one open-source registry mirror; LARA unconfirmed). Woodward co-ownership: **low-medium** (one news report; unverified). "The money reached Dubuc or Woodward personally": **not established by any record in this set** — and money is fungible; a payment path is a route, not proof that particular dollars moved to a person.

**The record that would settle it:** (a) LARA business-name search for PIVOT POINT STRATEGIES LLC #801742829 — officer/member roster + annual statements 2017–2024 — and individual-name searches for KYLE DUBUC and DAVID/Dave WOODWARD (`notes/lookups.md` §7, owner lookup); (b) property searches for 312 Fairgrove Ave, Royal Oak and 1829 E Goulson Ave, Hazel Park (`notes/lookups.md` §8, owner lookup); (c) invoices or a description of services from the payee — not a FOIA target (a private firm's records are not public); obtainable only from the committee or via a Bureau of Elections process (§7 draft).

**Rules and call.** MCFA places no bar on a candidate committee paying any vendor, including a business tied to a colleague; payments must be reported with a purpose, and if services were never rendered or were rendered below value, the difference is an in-kind contribution subject to the sec. 52 limits (MCL 169.209(1), (4) — `research/mcl-169-209.txt`). Call: **legal-but-questionable** on this record set; a possible violation arises only on facts not in the records (`notes/rules-analysis.md` §1.2).

**Case B — Roth committee → Pam Lindell, $7,542.17 (G002).** The committee of Thomas A. Roth paid "Pam Lindell" (one parsed row, 41/15/2021, $100 face, OCR-garbled purpose; the finding total aggregates the payee group) with the payee address (409 Englewood Ave, Royal Oak) matching the address on Lindell's own committee filing (97166, Friends of Pamela A. Lindell) — the same address also appears on a Friends of Bill Barnes filing paying Lindell for fundraiser postage (`research/cf-text/97831_886927.txt`); the payee is tied to Lindell, Pamela A., a sitting commissioner (`data/graph-findings.md` G002; evidence: filing 886301.PDF p.16 of committee 97827, Friends of Tom Roth, `research/cf-text/97827_886301.txt`). Context: a "Friends of Pamela A. Lindell" committee exists in the dataset (G179 shows 100% of its itemized contributions came from outside Royal Oak), and in Sept 2020 public comment mass-urged Lindell's commission appointment after the Gibbs vacancy — the commission did **not** appoint her (Kolo was appointed 2020-09-28) (`notes/stage7-notes.md`). Innocent explanations: a real vendor at the commissioner's address; reimbursement; same name. Confidence: payment **high**; the address tie **medium** (single parsed row). Settling record: the original filing page (on disk — a free page check, `notes/lookups.md` §6) + LARA individual-name search for PAM/PAMELA LINDELL **[blocked lookup]**.

**Case C — slate mutual-aid rows (grouped).** Small cross-payments between colleagues' committees, all reported as "campaign contribution", "fundraiser admission" or similar: Fournier→Friends of Melanie Macey $2,585.25 (G012; evidence filing 886199.PDF p.24); Douglas→CTE Cheezum / CTE Hunt $200 each (G048, G049) and →CTE Macey / Friends of Fournier / Friends of Kolo $100 rows (G054–G057); Gontina→CTE Macey $200 (G050); Cheezum→CTE Macey $100 ×2 (G058, G059); Herzog→CTE Macey $100 (G060); Macey→CTE Cheezum and →Friends of Herzog ($0-parsed OCR artifacts, G078, G079); Miller→Friends of Randy LeVasseur $424.02 ×2 (G043, G044); Miller→Friends of Tom Hallock $40.33 (G074); Grant→Carolyn Martz $50 (G073). Innocent explanations: slate mutual aid and joint event costs, lawful when reported as contributions under the $1,225 per-person-per-committee limit (`notes/rules-analysis.md` §1.8). Confidence: **medium** (OCR on several rows). Settling record: both committees' statements for each row (URLs in `data/graph-findings.json`); no blocked lookup needed beyond page checks.

**Case D — small-to-mid address-match rows, $0–$2,445 (grouped).** G024, G037, G039, G041, G042, G046, G072 (Cheezum→Pivot Point), G047, G022, G026 (Herzog→Pivot Point), G036, G038 (Fournier→Pivot Point), G028, G051, G052, G053, G076 — mostly Pivot Point or committee-to-committee rows where the graph matched a payee address to an address on the paying official's filing. These are the same two threads as Cases A and C at small scale; they are listed here so no finding is silently dropped.

### 3.2 Self-payment — 4 findings, $2,525.00 flagged

**What the records show.** (a) G025: the committee of Paul Bastian paid "BASTIAN, PAUL" $2,000 (payee matches the official by name; identity confidence medium — `data/graph-findings.md` G025). Bastian is tied in open sources to Paul Bastian Photography LLC and Good Company Realty (`notes/open-threads.md` §A1), and the donor↔payee exact match "Paul Bastian" is the one **high-confidence** link in `data/stage8-donor-payee-links.csv`. (b) G040: Richard Karlowski's committee paid "Richard Karlowski" $500 with a garbled purpose string; open threads record it as a loan repayment ("repayment of loan to campaign", `notes/open-threads.md` §A1). (c) G075: Cheezum's committee paid Thomas Cusumano $25 described "CORRECTION OF CAMPAIGN CONTRIBUTION OVER LIMIT" (`research/cf-text/98171_911749.txt` ~line 377, disbursement 07/05/2024). (d) G077: a $0.00-parsed Fournier entry — an OCR artifact.

**Innocent explanations, ruled in or out.** G075 is **ruled in** as the limit system working: a committee applying the $1,225 cap and refunding the excess unprompted (`notes/rules-analysis.md` §1.1, §2). G077 is **ruled in** as a non-finding ($0 parsed). G025/G040 are **reimbursements of real campaign costs** — plausible and lawful under MCL 169.221a(1)/169.209(1) when ordinary and necessary expenses were actually incurred — but the record set contains no invoices, so this cannot be confirmed; **not ruled out** either way.

**Confidence.** Payments: high. "What the money was for": low (purpose text thin or garbled).

**Settling record.** The original filing pages are on disk (`research/cf/`; free page check first, `notes/lookups.md` §6); LARA individual-name searches for BASTIAN and KARLOWSKI would show any entity behind the payee name **[blocked lookup]**. Call: **legal-but-questionable** for G025/G040; **legal** for G075; non-finding G077 (`notes/rules-analysis.md` §1.1).

### 3.3 Reciprocal-payments — 5 findings, $300.00 flagged

**What the records show.** Cheezum→Macey $100 (G058, G059), Herzog→Macey $100 (G060), and two $0-parsed Macey→Cheezum / Macey→Herzog rows (G078, G079 — OCR artifacts of payee-name strings). These are the same slate mutual-aid rows as §3.1 Case C, seen from the other direction.

**Innocent explanations.** A slate of colleagues sharing real services or splitting joint event costs; amounts trivial; directions mutual. **Ruled in as the most likely reading** on this record set. Call: **legal / non-finding**; no possible-violation call (`notes/rules-analysis.md` §1.3). Confidence: medium (OCR). Settling record: both committees' statements per row (URLs in `data/graph-findings.json`); page checks are free.

### 3.4 Shared-consultant — 5 findings, $37,106.25 flagged

**What the records show.** G085: five officials' committees (Fournier, Cheezum, Kolo, Bastian, Gontina — entities in `data/graph-findings.json`) paid Pivot Point Strategies $35,756.25 for consulting-type services; this is the aggregate view of the same payments as §3.1 Case A (not additive to it). G147: two committees paid Friends of Woody Gontina $500 for consulting-type services. G155/G165: two committees each paid Committee to Elect Natalie Price / Elect Natalie Price for State Senate $350/$200. G159: two committees paid Friends of Paul Bastian $300.

**Rules and call.** Hiring consultants is unrestricted under MCFA; coordination rules bite only at the margin — an expenditure made in cooperation/consultation/concert with a candidate is not an independent expenditure (MCL 169.209(2)), and value conveyed below fair market price is an in-kind contribution (169.209(4)) (`research/mcl-169-209.txt`). Call: **legal**, questionable only in the narrow sense that the record set contains no work product (`notes/rules-analysis.md` §1.4).

**Innocent explanations.** A popular local consultant; a slate campaigning together; real services at a fair price. Partially ruled in via src-54 (the firm demonstrably does campaign work for county officials). Settling record: ownership + other clients of the payee (LARA **[blocked lookup]**); work product.

### 3.5 Donor-benefit-vote — 36 findings, $45,050.00 flagged

**What the records show.** Officials voted yes on city items that benefited people and companies whose principals contributed to the voting official's committee. Four recurring clusters, with the vote-by-vote detail in §4:

- **Jonathan Witz & Associates / Arts, Beats & Eats** — Witz ($9,400 + Lori Witz $6,425 as donors; `notes/open-threads.md` §B2) produces ABE, Rock 'n' Rides, Winter Blast and Taco Fest for the city/DDA; city/DDA items benefiting him: the $17,500 DDA sponsorship 2021-06-14, the $50,000 Winter Blast PO 2022-07-25, the ice-rink agreement 2022-07-25, the ABE cannabis-area permit amendments 2022-05-09 (**failed 3-4**: DuBuc, Hunt, Paruch, Fournier nay) and 2023-02-13 (unanimous), Taco Fest 2023-04-10 (**6-1**: Paruch nay), Rock 'n' Rides 2019-10-28 (`data/votes.csv`, one URL per row).
- **Krieger Klatt Architects** — Jason Krieger ($5,150) and Jeffrey Klatt ($2,225 + $1,925) donated; KK holds city professional-services contracts: the $44,518 amendment 2020-04-13 (**passed 5-2**: LeVasseur, Gibbs nay), the $216,913 contracts 2023-02-27 (unanimous), the $12,800 animal-shelter amendment 2023-12-18 (unanimous), plus Krieger's DDA task-force confirmation 2019-10-28 (unanimous) (`data/votes.csv`; `notes/open-threads.md` §B2).
- **Anthony Yezbick (DDA board)** — Yezbick-family giving ($11,025.00 network, G089; `notes/open-threads.md` §B2); DDA board re-appointments confirmed unanimously 2019-12-09 and 2023-12-18 (`data/votes.csv`).
- **A.F. Jonna Development** — Jordan Jonna ($3,450); his 118 N Main St (Main Art Theatre) PUD amendment + development-agreement amendment approved unanimously 2022-05-23 after public pressure; Jonna and Dennis Cowan (Plunkett Cooney; $2.1k donor) met the city manager twice about the project per public comment (`notes/stage7-notes.md`; `data/votes.csv`).
- Also: the Boji Group streetlight PO 2020-06-22 (unanimous) — note the direction: Boji **reimbursed the city** $10,525.20, a city-favorable term (`data/votes.csv`).

**Rules and call.** Michigan has **no statute requiring a local official to recuse because a contributor benefits**. What exists: the Contracts of Public Servants Act reaches only the official's **own** pecuniary interest in a contract (MCL 15.322–15.323, `research/mcl-15-321.txt`…`mcl-15-324.txt`); the OMA requires votes/recusals to be minuted (MCL 15.269(3)); Royal Oak Charter ch. 3 sec. 37 (conflicts) is **UNVERIFIED** (ecode360 blocks reads). Call: **legal on the record as it stands**; a possible violation arises only if an official had a personal interest in a benefited contract, or a quid-pro-quo agreement is proven — neither is evidenced in this record set (`notes/rules-analysis.md` §1.7).

**Innocent explanations, ruled in or out.** Votes followed staff recommendations and the master plan (the packets show professional-services and event items; **ruled in as the default reading**); donors support many candidates across town (true — §3.6); consent agendas bundle unrelated items (true); contributions predate the projects (true for several). **Dissenting votes cut against any automatic-vote story**: on the 2020 KK amendment LeVasseur and Gibbs voted no; on the 2022 cannabis-area amendment DuBuc, Hunt, Paruch and Fournier voted no — Hunt and Fournier are Witz recipients (`notes/stage7-notes.md`). What **cannot** be ruled in or out: whether any official recused — `data/votes.csv` has no recusal column and the stage-7 capture did not record recusals, so **absence of recusal rows is not evidence of absence of recusals** (`notes/rules-analysis.md` §1.7, stage-9 flags).

**Confidence.** Votes: **high** (minutes, URL per row in `data/votes.csv`). Contribution amounts behind the flagged dollars: **medium** (OCR-parsed Schedule 1A). Recusal history: **unknown**.

**Settling record.** The meeting minutes and packets for each flagged item (URLs per row in `data/votes.csv`; minutes on disk in `research/minutes/`, 2017-02→2024-01 with gaps; 2025–2026 minutes via the §7 FOIA draft); any conflict disclosures filed with the City Clerk (§7); the charter ch. 3 sec. 37 text (**[blocked lookup]** — `notes/lookups.md`).

**Finding-ID map for this pattern** (every G-number in `data/graph-findings.json`, so nothing is dropped): Fournier×Krieger Klatt G009–G011; Fournier×Witz G013–G019; Kolo×Krieger Klatt G020–G021; Fournier×Jonna G023; Hunt×Witz G029, G031–G034; Kolo×Jonna G030; Cheezum×Yezbick (2023) G035; Herzog×Yezbick (2023) G045; Macey×Yezbick (2019) G061; Douglas×Krieger Klatt G062, G068, G071; Kolo×Witz G063–G067, G069; Macey×Yezbick (2023) G070; Douglas×Yezbick (2019) G080; Douglas×Jonna G081; Douglas×Yezbick (2023) G082; Kolo×Yezbick (2023) G083. (Sources: `data/graph-findings.json` summaries; vote detail in §4.)

### 3.6 Donor-network — 84 findings, $471,719.69 flagged (the total **includes** the $188,894.62 G084 parser artifact; excluding it, 83 findings / $282,825.07. G084 is not reported as a network — §2)

**What the records show.** Companies plus their owners/employees (matched on name or the Schedule 1A employer field) funding several officials at once. The largest genuine clusters (`data/graph-findings.json`):

- **Labor PACs** — Michigan Regional Council of Carpenters family $28,500 → 4 officials (G086; +$11,000 G090, +$5,000 G105); UAW Michigan V-PAC $25,000 → 7 officials (G087); Michigan Laborers $606+ (G146); LIUNA $2,500; IUPAT $1,200 (G134); Sheet Metal Workers Local 80 $2,730 (G117); IBEW Local 58 Registrars $2,200; RPAC $1,625 (G128); Plunkett Cooney Employees PAC $250 (G163). All verified real unions/firm PACs with no payee overlap found (`notes/open-threads.md` §B1).
- **Event/development business + principals** — JONATHAN WITZ & ASSOCIATES $9,500 → 7 officials (G093), ARTS BEATS AND EATS $9,500 → 7 (G092), ABE Charity $6,425 → 6 (G097); KRIEGER KLATT ARCHITECTS $9,500 → 5 (G091) + KKA $4,250 (G107); YEZBICK AND YEZBICK $11,025 → 8 officials (G089); BOJI GROUP $8,600.08 → 6 (G094); FIFTH AVENUE $19,051.06 → 9 officials (G088) + 5TH AVENUE/FIFTH AVE. variants $5,275 each → 7 (G102, G103); AF JONNA DEVELOPMENT $3,450 → 3 (G109); CHAMPION DEVELOPMENT $3,000 (G111); TROWBRIDGE COMPANIES / ARC MANAGEMENT $5,425 (G100, G101).
- **Professional-firm clusters** — RASOR LAW FIRM $7,400.23 → 7 (G095, G096); GOODMAN FROST $6,000 → 3 (G098); DENNIS COWAN PLLC / PLUNKETT COONEY $2,650 → 7 (G118, G119); THE ALLEN LAW GROUP $4,285 → 7 (G106 — Monica Hunt's own firm; she is both a donor and a sitting official, `notes/open-threads.md` §B2).
- **Employer-field clusters** — UNITED WAY for SE MICHIGAN and its address variants $2,819.85 → 9 officials (G112–G116: the same $2,819.85 under five employer-name variants; 3011 W Grand Blvd is United Way's address on DuBuc's contribution rows, `data/cf/transactions.csv`; he is VP Communications & Advocacy there, `research/src-56`); OAKLAND UNIVERSITY/SCHOOLS, U of M Dearborn, Corewell Health, Schneider+Smith, Arcadis, EW Grobbel, Plante Moran, Robertson Homes — ordinary employer giving.
- **Small local business clusters** — Bianchi Salon $5,050.60 (G104), Amber Apartments/Amber Properties $1,350/$1,150 (G130, G135), Kashat Construction $1,250 (G132), Akouri Real Estate $1,250 (G133), House of Dank $2,450 (G121), Miners Den $2,000 (G125/G126), Thompson Design Group $817 (G138), Good Company Realty $3,105.20 (G110 — tied to Bastian per `notes/open-threads.md` §A1), Randazzo $5,425 → 4 officials (G099; name-variant issue below), Rock on Third (G160), Promote the Vote (G143), and others in the G117–G172 range.

**Limit-verification flags (not violation calls).** 81 donor→committee→cycle pairs parse above the $1,225 individual limit (`notes/rules-analysis.md` §2). Triaged: (1) OCR artifacts — dismiss ("Name. & Address. ;" → $41,955 header text; garbled rows); (2) PAC-family totals — **legal on parsed numbers**, all under the $12,250 aggregated cap (MCL 169.252(10); `research/src-85`, `src-86`) provided each family is counted once per committee per cycle, which the original filings must confirm; (3) a real verification list of individual rows — e.g. Kolo → his own committee $5,437.66 (2021 self-funding), Bruner → Hunt 2021 $2,750, Boji → Fournier 2023 $2,500, and many $2,450 rows that equal exactly 2 × $1,225 (consistent with two cycle-max gifts, or with the parse re-reporting the same gift across stacked statements). The 2021-cycle limit is not in the saved Jan-2023 SOS schedule, so those rows cannot be placed either way without the earlier announcement. **None of this is a violation call**: statements re-report contributions across stacked filings, OCR confidence is low on many rows, and one affirmative data point (the $25 Cusumano over-limit refund, §3.2) shows a committee applying the limit in practice.

**Innocent explanations, ruled in or out.** Employees giving on their own — ruled in for the employer clusters (lawful; limits run per person). Union/local PACs funding every candidate within the family cap — ruled in on the parsed numbers (verify aggregation). Regular giving cycles and election calendars — plausible. Name variants (ANTHONY/ANTHONTY RANDAZZO; DANIEL YEZBECK/YEZBICK) defeating per-donor matching — **ruled in as a data problem in both directions** (over-limit givers can hide; innocent donors can false-flag). OCR/form-text phantom donors ("Name. & Address. ;" rows; empty-name rows G084/G122/G137/G148; form-header rows "✔ Services Donated" G108, "Goods Donated or Loaned" G158/G164, "Self —__—" G172) — ruled in as artifacts, excluded from the network conclusions. Ticket/goods netting on fundraiser payments is not reconstructable from the parsed data — unresolved by design.

**Confidence.** Contributions: medium-high (filed rows; some low-confidence OCR). Network membership (same name/employer): medium. Over-limit readings: **low — verification flags only**.

**Settling record.** The original filing pages for each flagged donor-cycle (URL per row in `data/graph-findings.json` evidence; filings on disk in `research/cf/` — free page checks); fundraiser ticket menus/values (committee records, §7 inquiry); the SOS limit-adjustment announcements for the 2021 cycle (`research/src-85` covers the Jan-2023 schedule; earlier announcements via the §7 SOS inquiry); LARA entity searches for FIFTH AVENUE, YEZBICK AND YEZBICK and the other named clusters **[blocked lookup]** — `notes/lookups.md` §7. The Fifth Avenue lead is the one a human lookup settles fastest: broker-site co-ownership claims were **not** used (`notes/open-threads.md` §C).

**Call.** **Legal-but-questionable** with the §2 verification flags; the loophole is structural: limits run per committee, so one donor family can lawfully fund every race with no aggregate view anywhere (`notes/rules-analysis.md` §1.6, §4 row 6).

### 3.7 Outside-money — 17 findings, $311,338.32 flagged

**What the records show.** Majorities of itemized contributions came from outside Royal Oak: Hunt 91% ($83,576.68, G173), Fournier 73% ($79,390.57, G174), Cheezum 72% (G176), Herzog 65% (G178), Bastian 64% (G175), Gontina 55% (G177), Lindell 100% (G179), Roth 86% (G180), Macey 52% (G181), Barnes 60% (G182), Miller 79% (G183), Douglas 50% (G184), Karlowski 99% (G185), Morales 100% (G186), Sutton 87% (G188), LeVasseur 100% (G189), Paruch 100% (G190). Donor addresses are from Schedule 1A (`data/cf/transactions.csv`).

**Rules and call.** **No rule is implicated** — nothing prohibits out-of-city money; limits are per person per cycle regardless of address; Schedule 1A discloses name/address/employer (`notes/rules-analysis.md` §1.5). This is an influence-transparency observation, not a compliance signal.

**Innocent explanations, ruled in or out.** Regional business owners and former residents giving on their own; union PACs and professional associations whose membership-base crosses city lines; consultants/vendors who live elsewhere; address-parsing counting a misspelled or abbreviated Royal Oak address as "outside" — all plausible; none changes the legal picture. Confidence: medium-high. Settling record: none needed — settled from the parsed donor addresses; no blocked lookup.

### 3.8 Committee-to-committee — 12 findings, $1,745.75 flagged

**What the records show.** One candidate committee paid another: Gontina→Kolo $645.75 (G187) and eleven $100 rows between colleagues' committees (G191–G201, incl. Fournier→Hunt CTE G191, Douglas→Herzog/Bastian/Gontina G194–G196, Cheezum→Kolo G197, Herzog→Gontina/Bastian G198–G199, Bastian→Fournier/Macey G200–G201); all ≤ $650 parsed.

**Rules and call.** MCL 169.245(1) permits "transfers" only between committees simultaneously held by the same person; payments between committees of different people are contributions to the recipient (sec. 52 limits — $1,225) or expenditures for services, and must be reported as such on both sides (`research/mcl-169-245.txt`). Call: **legal-but-questionable at most** — amounts are small, mutual aid between colleagues' committees is common and lawful when reported correctly, and nothing in the parsed record shows misclassification (`notes/rules-analysis.md` §1.8). Innocent explanations: slate mutual aid; joint event cost-splitting; reimbursements; OCR artifacts in payee names. Confidence: medium. Settling record: both committees' statements per row (URLs in `data/graph-findings.json`); SOS statement-review sampling would be the systematic check (§5 closure).

### 3.9 Patterns that could not run

**Co-owned-entity, officials-co-own-property, and full money-path (donor → committee → payee → entity → property) findings do not exist in this report** because the entity/property layer is blocked: `data/entities.csv` holds exactly one row (Pivot Point Strategies LLC / Kyle Dubuc / agent, from OpenCorporates — `data/entities.csv`), and no property record was reachable (`notes/open-threads.md` §G; `notes/lookups.md` §5, §8). The owner's LARA and property lookups are what would let `graph.py build` run these patterns; until then the report says so rather than guessing. The only chain that reaches an entity is §3.1 Case A, and it stops at the entity because the property end is unknown **[blocked lookup]**.

---

## 4. Donor-benefit votes — every recorded item and how each official voted

Source: `data/votes.csv` (126 rows, 18 items, 2019-10-28 → 2023-12-18; one URL per row pointing to the romi.gov DocumentCenter minutes). **Caveat:** the capture has no recusal column — a missing row is not evidence that an official was absent or recused; the minutes settle it (§3.5). "No vote recorded" appears once (Macey, 2019-10-28 ABE amendment) exactly as the minutes show it.

| Date | Item | Beneficiary | Votes (one per official) |
|---|---|---|---|
| 2019-10-28 | Consent agenda - confirm Jason Krieger as DDA representative to downtown park task force | Jason Krieger (Krieger Klatt Architects) | Michael Fournier: yes; Sharlan Douglas: yes; Patricia Paruch: yes; Kyle DuBuc: yes; Melanie Macey: yes; Randy LeVasseur: yes; Kim Gibbs: yes |
| 2019-10-28 | ABE Fourth Restated Festival Agreement amendment through 2024 - tabling amendment (fails) | Arts Beats and Eats Inc / Jonathan Witz & Associates | Michael Fournier: no; Sharlan Douglas: no; Patricia Paruch: no; Kyle DuBuc: no; Melanie Macey: no; Randy LeVasseur: yes; Kim Gibbs: yes |
| 2019-10-28 | ABE Fourth Restated Festival Agreement amendment through 2024 (adopted) | Arts Beats and Eats Inc / Jonathan Witz & Associates | Michael Fournier: yes; Sharlan Douglas: yes; Patricia Paruch: yes; Kyle DuBuc: yes; Melanie Macey: no vote recorded; Randy LeVasseur: no; Kim Gibbs: no |
| 2019-10-28 | Rock 'n' Rides 2020/2021 - amendment for resident feedback | Jonathan Witz & Associates | Michael Fournier: yes; Sharlan Douglas: no; Patricia Paruch: no; Kyle DuBuc: yes; Melanie Macey: yes; Randy LeVasseur: yes; Kim Gibbs: yes |
| 2019-10-28 | Rock 'n' Rides 2020/2021 - original motion with amendment (adopted unanimously) | Jonathan Witz & Associates | Michael Fournier: yes; Sharlan Douglas: yes; Patricia Paruch: yes; Kyle DuBuc: yes; Melanie Macey: yes; Randy LeVasseur: yes; Kim Gibbs: yes |
| 2019-12-09 | Consent agenda item i - confirm re-appointment of Anthony Yezbick to DDA Board of Directors (term to 2023-12-31) | Anthony Yezbick | Michael Fournier: yes; Sharlan Douglas: yes; Patricia Paruch: yes; Kyle DuBuc: yes; Melanie Macey: yes; Randy LeVasseur: yes; Kim Gibbs: yes |
| 2020-04-13 | Approval of amendment to Krieger Klatt professional services contract ($44,518) | Krieger Klatt Architects | Michael Fournier: yes; Sharlan Douglas: yes; Patricia Paruch: yes; Kyle DuBuc: yes; Melanie Macey: yes; Randy LeVasseur: no; Kim Gibbs: no |
| 2020-06-22 | Consent agenda - PO ornamental streetlights; ROCC project lights reimbursed by Boji ($10,525.20) | Boji Group (ROCC project) | Michael Fournier: yes; Sharlan Douglas: yes; Patricia Paruch: yes; Kyle DuBuc: yes; Melanie Macey: yes; Randy LeVasseur: yes; Kim Gibbs: yes |
| 2021-06-14 | Consent agenda - Requisition R006249 $17,500 Jonathan Witz & Associates, DDA sponsorship Rock N Ride 2021 | Jonathan Witz & Associates | Michael Fournier: yes; Sharlan Douglas: yes; Patricia Paruch: yes; Kyle DuBuc: yes; Melanie Macey: yes; Brandon Kolo: yes; Monica Hunt: yes |
| 2022-05-09 | ABE special event permit amendment - cannabis sales and consumption area (fails) | Jonathan Witz & Associates | Michael Fournier: no; Sharlan Douglas: yes; Patricia Paruch: no; Kyle DuBuc: no; Melanie Macey: yes; Brandon Kolo: yes; Monica Hunt: no |
| 2022-05-23 | PUD site plan amendment 118 N Main Street (Main Art Theatre) + fourth amendment to development agreement | A.F. Jonna Development | Michael Fournier: yes; Sharlan Douglas: yes; Patricia Paruch: yes; Kyle DuBuc: yes; Melanie Macey: yes; Brandon Kolo: yes; Monica Hunt: yes |
| 2022-07-25 | Consent agenda item k - PO $50,000 to Witz & Associates for Oakland County sponsorship of 2022 Winter Blast | Jonathan Witz & Associates | Michael Fournier: yes; Sharlan Douglas: yes; Patricia Paruch: yes; Kyle DuBuc: yes; Melanie Macey: yes; Brandon Kolo: yes; Monica Hunt: yes |
| 2022-07-25 | Downtown outdoor ice rink agreement with Jonathan Witz & Associates (incl. $25,000 deposit amendment; adopted unanimously) | Jonathan Witz & Associates | Michael Fournier: yes; Sharlan Douglas: yes; Patricia Paruch: yes; Kyle DuBuc: yes; Melanie Macey: yes; Brandon Kolo: yes; Monica Hunt: yes |
| 2023-02-13 | ABE special event permit amendment - cannabis sales/consumption area, one-year trial (adopted unanimously) | Jonathan Witz & Associates | Michael Fournier: yes; Sharlan Douglas: yes; Patricia Paruch: yes; Kyle DuBuc: yes; Melanie Macey: yes; Brandon Kolo: yes; Monica Hunt: yes |
| 2023-02-27 | Approval of Krieger Klatt Architects professional services contracts ($216,913) | Krieger Klatt Architects | Michael Fournier: yes; Sharlan Douglas: yes; Patricia Paruch: yes; Kyle DuBuc: yes; Melanie Macey: yes; Brandon Kolo: yes; Monica Hunt: yes |
| 2023-04-10 | Approval of special event permit - Royal Oak Taco Fest | Jonathan Witz & Associates | Michael Fournier: yes; Sharlan Douglas: yes; Patricia Paruch: no; Kyle DuBuc: yes; Melanie Macey: yes; Brandon Kolo: yes; Monica Hunt: yes |
| 2023-12-18 | Consent agenda item j - confirm reappointment of Anthony Yezbick to DDA (term to 2027-12-31) | Anthony Yezbick | Michael Fournier: yes; Sharlan Douglas: yes; Rebecca Cheezum: yes; Melanie Macey: yes; Brandon Kolo: yes; Monica Hunt: yes; Amanda Herzog: yes |
| 2023-12-18 | Consent agenda item l - Krieger Klatt animal shelter design contract amendment ($12,800) | Krieger Klatt Architects | Michael Fournier: yes; Sharlan Douglas: yes; Rebecca Cheezum: yes; Melanie Macey: yes; Brandon Kolo: yes; Monica Hunt: yes; Amanda Herzog: yes |

Reading notes:

- **Dissent exists and cuts both ways.** On items where a donor benefited, some officials voted no: LeVasseur + Gibbs on the 2020 KK amendment (5-2); DuBuc + Hunt + Paruch + Fournier on the 2022 cannabis-area amendment (failed 3-4 — Hunt and Fournier are Witz recipients); Paruch on Taco Fest 2023 (6-1); LeVasseur + Gibbs on the 2019 ABE amendment (4-2). The record therefore does not show automatic donor-votes; it shows divided commissions on event and contract items.
- **Consent-agenda items** (Yezbick re-appointments, Witz sponsorships, KK shelter amendment, Boji streetlight PO) passed unanimously on roll call; no recusal was captured either way.
- **The Boji item ran city-favorable**: Boji reimbursed the city $10,525.20 for streetlights (`data/votes.csv` 2020-06-22 row) — the donor paid the city, not the reverse.
- **2024–2026 items are missing** from this table because the 2025–2026 minutes live on Escribe, which bot-blocks access (not bypassed — `notes/stage7-notes.md` §1); the §7 FOIA draft covers them.

---

## 5. Rules & loopholes

Summarized from `notes/rules-analysis.md` (full analysis with citations there). The regulatory frame in one paragraph: a candidate committee may spend on campaign activity and, for an elected official, on "incidental expense" (MCL 169.209(1)(a)–(p), `research/mcl-169-209.txt`; MCL 169.221a(1), `research/mcl-169-221a.txt`); legal-defense costs are restricted (169.221a(2)–(5)); inter-committee "transfers" are same-person-only (MCL 169.245(1), `research/mcl-169-245.txt`); contribution limits for Royal Oak offices (population 58,211, `research/src-87`) are **$1,225 per person per committee per cycle** and **$12,250 per PAC family** under the SOS Jan-2023 schedule (`research/src-85`, `src-86`; MCL 169.252(1)(c), (10); CPI adjustment MCL 169.246(2)). On the municipal side, the Contracts of Public Servants Act (MCL 15.321–15.324, saved in full) reaches only an official's **own** pecuniary interest in a city contract; the OMA requires votes and recusals to be minuted (MCL 15.269(3)); Royal Oak Charter conflict/purchasing sections are **UNVERIFIED** (ecode360 blocks reads) and no violation in this report rests on them. Note: MCL 169.209 was amended by Initiated Law 1 of 2026, effective 2026-12-03 — any quoted sec. 9 text must come from the saved file, not memory (`notes/rules-analysis.md` §0.4).

| # | Pattern (findings, $) | Rule that allows the pattern | Call | Loophole | Closure (who decides) |
|---|---|---|---|---|---|
| 1 | self-payment (4, $2,525) | MCL 169.221a(1); 169.209(1) permit spending on the campaign/office with reported purpose | legal-but-questionable (G075 legal correction; G077 artifact) | Schedule 1B purpose fields are free text; nothing requires invoices, arm's-length proof or payee-tie disclosure; enforcement is complaint-driven | SOS payee-relationship + invoice-retention rule (Legislature/SOS); city has no lever over campaign money |
| 2 | payment-to-colleague-business (38, $72,469) | MCFA permits any vendor; 169.209(1), (4); 15.322–15.323 only if city money follows | legal-but-questionable | **No related-party disclosure anywhere in campaign-finance reporting** — the payee↔commissioner tie is discoverable only through business-registry work; small amounts escape casual scrutiny | Sch. 1B payee-tie disclosure (state); dais disclosure of contributors by agenda principals (Commission); if a tied firm bids on city work, Charter ch. 3 sec. 33–34, 37 apply (**UNVERIFIED** — read the charter first) |
| 3 | reciprocal-payments (5, $300) | same as #2; 169.245(1) | legal / non-finding (trivial, mutual) | invisible without graph analysis | none warranted; page checks available |
| 4 | shared-consultant (5, $37,106) | MCFA unrestricted hiring; 169.209(2)–(4) coordination/in-kind margins | legal (questionable only re work product) | purpose fields lack scope/deliverables; no consultant must disclose which campaigns they serve | consultant purpose detail above a threshold (state); vendor-campaign-tie disclosure on city bid forms (Commission) |
| 5 | outside-money (17, $311,338) | no geographic limit; 169.252(1) per-person; Sch. 1A discloses | legal — no rule implicated | donor interests never surfaced at the dais before voting on a donor's item | dais-disclosure policy recorded in the minutes (Commission; OMA-compatible) |
| 6 | donor-network (84, $471,720) | 169.252(1)(c)+169.246(2)+SOS schedule: $1,225/committee/cycle; 169.252(10): $12,250 PAC family | legal-but-questionable; §3.6 verification flags (not calls) | per-committee limits let one family fund every race with no aggregate view; name variants defeat matching; ticket netting opaque | SOS per-donor aggregate view + name normalization (SOS); jurisdiction-wide aggregate cap option (Legislature — first-amendment objections are the state's call, not this report's) |
| 7 | donor-benefit-vote (36, $45,050) | **no Michigan statute requires recusal because a contributor benefits**; 15.322–15.323 reach own-interest contracts only; Charter ch. 3 sec. 37 UNVERIFIED; OMA 15.269 minutes; zoning 125.3103/125.3203 have no contribution-based recusal | legal on current record; possible violation only with personal interest or proven quid pro quo | contributions create no disclosure duty, no recusal duty, no cooling-off period; no agenda item ever lists the principals' contributors | (1) Commission policy: dais disclosure/recusal at a contribution threshold, minuted (Commission decides; benchmarks: ICMA Code of Ethics, MML guidance); (2) charter amendment (voters; MCL 117.21 60-day election timing); (3) statewide local-official ethics act (Legislature) |
| 8 | committee-to-committee (12, $1,746) | 169.245(1) same-person transfers only; cross payments = contributions under 169.252 | legal-but-questionable at most (all ≤$650) | small cross-payments invisible without a graph; classification not systematically audited | SOS statement-review sampling of inter-committee payments (SOS) |

Two scope items stated honestly (`notes/rules-analysis.md` §0.3): MCL 169.245(1) cross-references sec. 52 **or** 69, and the exact scope of sec. 69's flat limit and $50,000 candidate+family cap vis-à-vis sec. 52 is unresolved from the saved text — it does not change the Royal Oak analysis, but the SOS Bureau of Elections should confirm it if a family-aggregate question matters (§7 draft). And the 81 over-limit parsed pairs (§3.6) are verification flags only — stacked-statement re-reporting and OCR mean nobody should be told a violation occurred before the original filings are checked.

---

## 6. Open questions & lookups

**Every blocked search is specified, with what it settles, in `notes/lookups.md`** (LARA business/individual searches §1, §4, §7; property owner searches §2, §5, §8; votes §3). Findings that depend on a blocked lookup, marked:

| Finding(s) | Depends on | Where |
|---|---|---|
| G001, G003–G008, G085 (Pivot Point payments; Dubuc agent tie) | LARA entity search PIVOT POINT STRATEGIES LLC #801742829 (roster + annual statements 2017–2024) and individual searches KYLE DUBUC, DAVID/Dave WOODWARD | `notes/lookups.md` §7 |
| Woodward co-ownership of Pivot Point (reported, unverified) | same LARA searches | §7 |
| Property end of the Pivot Point chain (312 Fairgrove Ave; 1829 E Goulson Ave; 1902 Crooks Rd) | owner property searches | §8 |
| G002 (Roth→Lindell) | LARA individual PAM/PAMELA LINDELL; free page check of filing 886301 p.16 first | §6, §7 |
| G012 (Fournier→Macey committee), G025/G039-area Bastian self-payment, G040 Karlowski | LARA individual searches BASTIAN, KARLOWSKI; page checks | §6, §7 |
| G088/G102/G103 (Fifth Avenue network) | LARA entity FIFTH AVENUE (owners; whether donors are owners/employees) | §7 |
| Co-owned-entity / officials-co-own-property / money-path patterns | entire entity+property layer | §5, §8; graph rebuild with `--entities`/`--properties` |
| Charter ch. 3 sec. 33–34 (purchasing), sec. 37 (conflicts), ch. 5, ch. 8, quorum | ecode360 charter text (blocked) | `notes/rules-analysis.md` header; no violation rests on these |
| 2025–2026 minutes/packets (Escribe wall) | City Clerk FOIA (§7 draft 1) | `notes/stage7-notes.md` §1 |
| 27 native filings with summary-only totals (core 2025 window) | Oakland County Clerk request (§7 draft 2) | `notes/parse-log.md` §4; `notes/problem-files.md` |
| 2021-cycle contribution limit; sec. 52 vs 69 scope; PAC-family aggregation | SOS Bureau of Elections inquiry (§7 draft 3) | `notes/rules-analysis.md` §0.3, §2 |
| Recusal history on the 18 vote items | minutes/packets + City Clerk conflict disclosures (§7 draft 1) | `notes/rules-analysis.md` §1.7 |

Questions that need **no** blocked lookup and are settled from records on disk: outside-money (all 17), the G084 artifact exclusion, the limit-refund data point, the vote table (§4), the slate mutual-aid rows (§3.1 Case C, §3.3), and the self-payment corrections (§3.2).

---

## 7. Draft FOIA requests / complaint text (for the owner to send — nothing was filed)

Michigan FOIA: MCL 15.231–15.246 (fees 15.234, response 15.235, appeal/suit 15.240; city FOIA page and policy: `https://romi.gov/522/Freedom-of-Information-Act-FOIA`, policy `https://www.romi.gov/DocumentCenter/View/1050` — royal-oak-city-manager skill `references/sources.md`). Fill in your name/contact, then send each to the named custodian. These drafts request **records only** and assert no violation.

### Draft 1 — Royal Oak City Clerk (city minutes, packets, disclosures, charter text)

> **To:** City Clerk, City of Royal Oak (via romi.gov FOIA page / city hall)
> **Subject:** FOIA request — City Commission records 2024–present; conflict disclosures; charter sections
>
> Under the Michigan Freedom of Information Act (MCL 15.231 et seq.), please provide copies of:
> 1. The complete minutes and all meeting packets, agenda materials, staff reports and fiscal impact notes for every regular and special meeting of the Royal Oak City Commission from January 1, 2024 to the present (including any materials posted on the City's Escribe Meetings site).
> 2. All disclosures of substantial interest, conflict-of-interest statements, or recusal records filed by or on behalf of any City Commissioner or the Mayor with the City Clerk or City Manager since January 1, 2019.
> 3. A copy of, or a link to the official text of, Royal Oak City Charter chapter 3 sections 33–34 and section 37, and the City's purchasing ordinance/procurement policy in effect at each of these times: 2019–present, 2023–present, 2025–present.
> 4. All contract files, bid/quote documentation and amendment records for: (a) Krieger Klatt Architects professional-services contracts and amendments approved February 27, 2023 ($216,913), April 13, 2020 ($44,518) and December 18, 2023 ($12,800); (b) Jonathan Witz & Associates / Arts, Beats & Eats items: requisition R006249 ($17,500, June 14, 2021), purchase order for the 2022 Winter Blast sponsorship ($50,000, July 25, 2022), the downtown outdoor ice-rink agreement and $25,000 deposit amendment (July 25, 2022), the ABE cannabis-area permit amendments (May 9, 2022; February 13, 2023) and the Royal Oak Taco Fest special-event permit (April 10, 2023).
>
> Please notify me of any fees before processing (MCL 15.234). If any record is exempt or not held, please cite the exemption or say so in the denial (MCL 15.235). I may appeal a denial to the Commission within 180 days (MCL 15.240).

### Draft 2 — Oakland County Clerk (missing itemization in campaign-finance filings)

> **To:** Oakland County Clerk — Campaign Finance / Elections (oakland.mi.campaignfinance.us site administration)
> **Subject:** Request for complete schedule pages for 27 Royal Oak statements
>
> The county's online campaign-finance repository lists 27 Royal Oak city-office statements (received 12/2023–10/2026; 23 of the 27 in 2025–2026) whose posted PDFs show summary grand totals but attach incomplete or missing Schedule 1A/1B itemization (examples: document 96808_927094 attaches Schedule 1B as "Page 6 of 6" — 4 entries, $1,326.00 — against a filed 1B grand total of $12,122.78; document 98684_925278 attaches no Schedule 1A/1B against summary figures of $7,455.00 / $1,800.00 / $9,594.86). The 27 native (electronic) filing IDs are listed below and in `notes/problem-files.md` §1 (also reproducible from `data/cf/transactions.csv.reconcile.csv`). That file separately lists 143 scanned filings with non-matching schedules — OCR-limited, a different category, not requested here.
> Please provide complete copies — as filed, including every schedule page — for the following document IDs: 95371_925070, 95371_926186, 95892_906308, 96808_927094, 96808_927096, 97747_912451, 98171_903510, 98171_908024, 98264_925118, 98264_927431, 98684_924656, 98684_924927, 98684_925278, 98684_925344, 98684_926171, 98760_925052, 98760_927347, 98761_924408, 98761_925078, 98761_926154, 98761_926155, 98768_926176, 98768_926191, 98768_926220, 98773_926357, 98773_930277, 98773_930944.
> If the complete itemization was never filed, please confirm that in writing.

### Draft 3 — Michigan Secretary of State, Bureau of Elections (limit/scope inquiry; optional complaint template)

> **To:** Michigan Department of State, Bureau of Elections
> **Subject:** Questions on contribution limits for Royal Oak city offices, 2021–2025
>
> I am researching public campaign-finance records for City of Royal Oak offices (2020 Census population 58,211). Could the Bureau please confirm:
> 1. The individual contribution limit per committee per election cycle applicable to Royal Oak city commissioner and mayoral candidates for each cycle: 2021, 2023 and 2025 (including the CPI adjustment in effect before the January 2023 schedule).
> 2. How MCL 169.252(10) PAC-family aggregation is applied when a union or corporate PAC files under variant committee names (e.g., "…POLITICAL ACTION", "…PAC", "…POLITICAL ACTION COMMITTEE") — is the $12,250 tier counted once per candidate committee per cycle across name variants?
> 3. The scope of MCL 169.269 (sec. 69) relative to MCL 169.252 (sec. 52) for local offices: does the sec. 69 flat limit and candidate+immediate-family cap apply on top of the sec. 52 district-population tiers?
> 4. Whether fundraiser ticket/goods payments to a candidate committee are netted against fair-market-value received, and where that valuation must be reported.
>
> [Optional, only if the owner chooses to pursue a specific flagged row after checking the original filings — do not send as-is:] *Complaint template:* "The Bureau of Elections accepts complaints under the Michigan Campaign Finance Act. I would like to file a complaint concerning [committee, filing document ID, schedule, row, date, amount], because [specific factual allegation tied to the record]. Supporting documents: [filings]." A complaint is a legal act with consequences for the complainant; review it with a lawyer before filing. **Nothing in this project's records establishes a violation, so no complaint is recommended on the current record.**

### Draft 4 — Oakland County (property records for the three addresses)

> **To:** Oakland County Register of Deeds and/or City/County assessor offices (FOIA under MCL 15.231 et seq.; the Register of Deeds online search returned 404 to automation — `notes/open-threads.md` §D)
> **Subject:** Property record requests — three addresses
>
> Please provide the ownership history, latest transfer deed (grantee/grantee, date, price) and current assessment record for:
> 1. 312 Fairgrove Avenue, Royal Oak, MI 48067 (registered address of PIVOT POINT STRATEGIES LLC, MI company #801742829, and of former Commissioner Kyle Dubuc's committee filings);
> 2. 1829 E Goulson Avenue, Hazel Park, MI (second payee address appearing on Pivot Point Strategies payment rows);
> 3. 1902 Crooks Road, Royal Oak, MI (address appearing on an Image Printing payment row referencing Barnes lawn signs).

### Draft 5 (optional) — Downtown Royal Oak Development Authority (DDA)

> **To:** Downtown Royal Oak Development Authority (copy: City Clerk)
> **Subject:** DDA board minutes and agreements, 2019–present
>
> Please provide DDA board minutes and all sponsorship, event and professional-services agreements involving Jonathan Witz & Associates, Arts, Beats & Eats, and Krieger Klatt Architects from January 1, 2019 to present, and the DDA's current conflict-of-interest policy. (Whether the DDA is a "public body" under FOIA depends on its structure; if it denies, the denial must cite the exemption — MCL 15.235 — and can be appealed under MCL 15.240.)

---

## 8. Limits & disclaimer

- **Money is fungible.** A path in this report (donor → committee → payee → entity → property) shows a *route* through public records. It does not show that particular dollars moved to a person, and it is not evidence that any payment was for anything other than its recorded purpose.
- **Absence of a record is not evidence.** "Nothing found" in `notes/open-threads.md` means the open checks returned nothing usable; it does not mean a tie does not exist. The 130 filings with no legible total, the 27 summary-only filings, the ≥$1,000-only MiTN subset, and the missing 2025–2026 minutes are gaps in *this record set*, not conclusions about the world.
- **OCR and name matching make mistakes.** Every flagged amount inherits the confidence of the parsed row; low-confidence rows were dropped from the graph, amended statements were collapsed, and unconfirmed name matches are marked unconfirmed. The 81 over-limit parsed pairs (§3.6) are verification flags, never violation calls.
- **UNVERIFIED charter text.** No finding in this report rests on the Royal Oak Charter's purchasing or conflicts sections, which could not be read (ecode360 blocks automated access) and are marked UNVERIFIED wherever cited.
- **No accusation is made or implied about any person.** The strongest person-level thread in the data (the Pivot Point/Dubuc/Woodward chain, §3.1) is stated as: committees of officials paid a firm; business records list a former commissioner as the firm's registered agent; a news report says a county official co-owns the firm; ownership and the property end are unverified pending the owner's lookups. Each step cites its source; nothing more is claimed.
- **This is not legal advice.** Legal status depends on facts the records may not show, and on interpretations only the City Attorney, the SOS Bureau of Elections, the Oakland County Clerk, courts and the Commission can make. Before anything here is published or sent beyond the FOIA drafts above, the owner needs a lawyer or an editor — the corruption-investigation skill requires that review, and this report is drafted for it.
- **Public records only.** No logins, purchases, CAPTCHA workarounds, pretexting, contacting subjects, or filing anything was done. Broker/people-search sites appeared in searches but were not used as evidence anywhere (`notes/open-threads.md` §E). No sanctions hits were found: the full OFAC SDN list (19,600 rows) resolved against the 70 entity names left one low-confidence name-token overlap that is not an ID match (`data/stage8-ofac-matches.csv`; project rule — a name match is not a hit until IDs agree, `notes/open-threads.md`).
