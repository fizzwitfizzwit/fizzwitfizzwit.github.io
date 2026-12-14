# The DNC and the money-laundering hypothesis: what the records show

**Investigation report — evidence chains, not accusations.**
Project 2026-012 · draft written 2026-12-10 · status: fact-checked against saved sources (stage 7, 2026-12-10 — see `notes/factcheck.md`); draft for visual review (stage 8); not legal advice; the owner should have it reviewed by a lawyer and an editor before publishing anything derived from it.

**The question (the owner's words, 2026-12-09):** *"Think about the idea the DNC says they are a political party BUT in actuality a large amount of their activity is money laundering and money funneling for wealthy international supporters (these international supporters may or may not be crime syndicates) using the Panama papers or epstein files might help."*

**Language rule used throughout:** this report states what records show — "the DNC's FEC filings report $X of receipts, of which $Y was individual contributions" — and does not use words like "laundered", "bribed" or "kicked back" about any named person or committee, because no record in this set establishes such a thing. Allegations are labelled as allegations. Absence of a record is recorded as silence, never as proof. Every number, date and name is cited to a saved source: `[n]` points to a file in `research/` (source list at the end); `[D1]`–`[D5]` point to the data files and search logs listed in `research/notes.md`.

---

## 1. Executive answer

**The public records do not support the hypothesis that the DNC is a money-laundering or funneling operation for wealthy international supporters. No source consulted — including the Panama Papers and the suggested Epstein-files record — links DNC money to offshore or criminal structures.**

The records show:

1. **The DNC's money is domestic and disclosed.** Across six FEC cycles, individual contributions are 96.5–99.4% of the contributions line, half of it small unitemized money [D1]; big receipts swings are lawful domestic party-family transfers, and 23 of the 2024 top-25 receipts are joint-fundraising/affiliated-committee transfers ($203.3M of $683.7M; the other two are recount-account transfers from the DNC itself) [D2]. No FEC form has a foreign-contribution line; all but one donor row pulled carries a US state or territory (one Harris Victory Fund row carries the FEC code ZZ, which is not a US state) [D2][D3].
2. **The leaks angles find no DNC link — but are not wholly empty.** A complete ICIJ search (810k+ entities, all five leaks) found zero DNC-linked entries [D5][19]. A new cross-check found 9 of the 57 largest itemized individual donors in the DNC's 2024 joint-fundraising pipeline share names with officers in the leak data — name-level only, identities unconfirmed, no DNC money recorded to those entities (§6) [D4].
3. **The Epstein record shows ordinary contributions.** The DNC kept $32,000 of mid-1990s Epstein donations other Democratic bodies returned; Epstein gave Democrats $147,426 since 1990 [13][17]. No source alleges laundering.
4. **The one live foreign-money controversy sits at ActBlue — the DNC's processor, not the committee — at allegation stage:** GOP-led House reports allege vetting failures and a cover-up; ActBlue denies them; no adjudicated finding exists [8][22][23][24].

Caveat, honestly: public records cannot show source-of-funds or bank-level flows; leak datasets cover only leaked firms' clients; "not shown" is not "disproven" (§9). **Bottom line: the hypothesis is unsupported by the record as it stands — but the documented "wealthy supporter" threads (JFCs, donor dinners, big-donor legal funds) are real, disclosed, worth watching, and ActBlue is an open controversy.**

---

## 2. Method & sources

**What was searched, and how.** The investigation ran in four research stages plus this writing stage, all logged in `notes/`:

- **FEC records (primary).** The DNC's FEC committee identity was verified first: **C00010603, "DNC Services Corp / Democratic National Committee"** (the id assumed in the original plan, C00124469, does not exist — FEC returns 404; correction recorded in `notes/stage2-notes.md` §0). Financial summaries for six cycles (2015–2016 through 2025–2026 partial) were scraped from fec.gov and saved as page text [D1]. Schedule A top-25 receipts pulls for 2018, 2020, 2022 and 2024 were saved as raw JSON [D2]. In this stage, the JFC-side gap was closed: receipts ≥$100,000 for the Harris Victory Fund and Harris Action Fund (2023–2024 period) were scraped from the public fec.gov receipts interface — the FEC API demo key is rejected, so the website path was used; no embedded keys were taken [D3].
- **Legal texts (primary).** 52 U.S.C. §30121 and 11 CFR §110.20 (Cornell LII) [1][3], the FEC's "Foreign nationals" help page including the conduit/intermediary prohibition and the knowing-acceptance standard [2], and an enforcement precedent summary (Campaign Legal Center on the Zekelman fine) [4].
- **ICIJ leak datasets (primary, full coverage).** The interactive ICIJ search UI is bot-walled; instead the entire Offshore Leaks database was downloaded as ICIJ publishes it (ODbL/CC-BY-SA; `full-oldb.LATEST.zip`, generated 2026-12-07) and searched locally with saved logs [D5][31→stage3 logs]. Patterns: the DNC and DNC Services Corp, every named DNC officer and chair, and the major documented Democratic donors from the FEC pulls — plus, in this stage, all 57 natural-person donors ≥$100K in the JFC-side pull, cross-matched against 771,253 officer names [D4]. Every search, including the empty ones, is logged in `notes/search-logs/`.
- **Epstein record (primary + established outlets).** House Oversight/Judiciary document sets (docs.house.gov) [14][15], the saved block evidence that justice.gov's disclosure library is not machine-readable from here (HTTP 401) [16], Business Insider's CRP-sourced donation tally [17], Fox News reporting on the DNC's retained Epstein donations [13], and a date-stamped release timeline [21]. Every Epstein-related claim in this report is date-stamped 2026-12-10 because the record is volatile (releases, removals, restorations and litigation continued through 2026) [21].
- **Claims inventory.** 35 claims circulating around "DNC + foreign/offshore money + laundering" were classified against saved sources with verdicts: DOCUMENTED / ALLEGED-UNVERIFIED / DEBUNKED-OR-EXPLAINED / LEGAL-FRAMEWORK / UNKNOWN (`data/claim-status.csv`; `notes/stage4-claim-analysis.md`).
- **Empty and blocked searches are part of the method.** Politico and OpenSecrets bot-walls, the NYT paywall (saved as 267-byte block evidence [25]), the justice.gov 401 [16], and a mid-stage local search-engine outage (DDG CAPTCHA, Google CSE suspension; logged in `notes/search-logs/stage4/`) are recorded as gaps, not papered over. Nothing behind a wall was circumvented.

**Confidence labels.** Each ledger row and claim verdict carries a confidence note. In brief: FEC filings and the ICIJ dataset = high (primary, reproducible); established-outlet reporting citing primary records (Fox, LA Times, Business Insider, National Review) = medium-high; political claims and interim staff reports = allegation-stage; secondary aggregators (factually.co) = medium-low, used only to corroborate; Wikipedia = timeline/background only, with its sources checked where load-bearing.

**Known limitations of the FEC layer.** The FEC has no "foreign national" flag on contributions; the Schedule A pulls cover top-25-by-amount, not every receipt; the top-*individual*-donor filter for the DNC itself could not be run (API key exhausted mid-stage-2); the "other receipts" line ($156.1M in 2023–2024) is not decomposed in this report; and the DNC's 2016-cycle Schedule A pull failed (rate-limited). These are listed again in §9.

---

## 3. The DNC's money, per FEC records

All figures below are the FEC's own financial summaries for committee **C00010603 (DNC Services Corp / Democratic National Committee)**, retrieved 2026-12-10 and saved as page text per cycle [D1]; the derived table is `data/dnc-profile.csv`. The 2025–2026 cycle is partial (through 2026-11-23).

| Cycle | Total receipts | Contributions | of which individual | Transfers from affiliated committees | Loans received | Other receipts | Total disbursements |
|---|---|---|---|---|---|---|---|
| 2015–2016 | $354,610,725.76 | $98,473,809.39 | $95,852,481.52 | $209,266,979.64 | $0 | $44,329,413.02 | $351,005,434.05 |
| 2017–2018 | $175,769,640.31 | $132,761,177.63 | $128,060,434.89 | $2,151,396.77 | $8,500,000.00 | $30,111,787.40 | $177,726,635.56 |
| 2019–2020 | $491,727,344.43 | $233,187,642.14 | $231,706,866.89 | $182,231,447.13 | $3,000,000.00 | $68,163,420.05 | $461,488,365.11 |
| 2021–2022 | $306,790,180.07 | $203,038,348.56 | $201,557,458.62 | $25,849,284.48 | $0 | $72,453,160.35 | $315,027,836.15 |
| 2023–2024 | $683,665,789.81 | $200,228,884.45 | $198,991,259.20 | $299,613,640.70 | $0 | $156,145,354.30 | $692,095,414.04 |
| 2025–2026 (partial) | $264,796,625.58 | $178,380,827.00 | $177,191,805.71 | $22,253,209.22 | $15,000,000.00 | $45,888,183.82 | $268,589,901.01 |

Four things these numbers show, and one they do not:

1. **The contributions line is overwhelmingly individual money.** In every cycle, individual contributions are 96.5–99.4% of total contributions (2023–2024: $198.99M of $200.23M). Party-committee contributions are trivial in every cycle ($0–$110,792; even the 2019–2020 maximum is 0.02% of that cycle's total receipts). Unitemized money — the FEC's category for contributions below the itemization threshold, i.e., mostly small donations — is roughly half of individual money in recent cycles (2023–2024: $96.6M unitemized vs $102.4M itemized) [D1].
2. **Total-receipts swings come from two non-individual lines:** transfers from affiliated committees (state parties, leftover campaign funds, joint fundraising committees — all domestic, all itemized in FEC filings; $2.2M in 2017–2018 up to $299.6M in 2023–2024), and an "other receipts" line ($30.1M–$156.1M per cycle) that the FEC's summaries do not decompose. The $156.1M other-receipts line in 2023–2024 is large enough that it should be decomposed from the underlying filings before anyone interprets it; this report does not interpret it (§9).
3. **The biggest single receipts are committee-to-committee transfers, and they are disclosed.** In 2024, 23 of the DNC's top-25 receipts by amount are joint-fundraising or affiliated-party-committee transfers — Harris Victory Fund ($21M on 2024-10-11; $15M; $12.5M twice; $10M; $8M), Harris Action Fund ($16.5M; $7.5M; $7M), Biden Victory Fund ($10M; $10M; $8.75M; $8.5M), Democratic Grassroots Victory Fund ($4M) — and the other two are recount-account transfers from the DNC itself ($6.96M; $3.65M). The top 25 total $203.28M — 29.7% of the cycle's $683.7M receipts. No natural person appears in any cycle's top-25-by-amount [D2].
4. **Loans are rare, documented, and the DNC is not flush.** $8.5M (2017–2018), $3M (2019–2020), $15M (2025–2026). The 2025 $15M loan matches contemporaneous reporting that the DNC used its headquarters as collateral and carried roughly $18.5M of debt while the RNC held a larger cash advantage [7]. A committee laundering money does not normally pledge its building to borrow $15M.
5. **What the records do not show:** there is no foreign-contribution line on the FEC form, and the API carries no foreign-nationality flag — so "no foreign money" can never be proven from a single field. What can be said from the records: no non-US state entry appears in any top-25 pull [D2], and in this stage's JFC-side pull of every receipt ≥$100K for the Harris Victory Fund (1,452 rows, $332.7M) and Harris Action Fund (216 rows, $45.1M), every but one of the 1,458 scraped Harris Victory Fund rows carries a US state or territory — the non-state codes present are PR (Puerto Rico, a US territory; once) and ZZ (not a US state or territory; once, in a $125,000 row dated 2024-08-22 that this investigation did not pursue); all 216 Harris Action Fund rows carry US states [D3].

**The wealthy-donor layer, itemized.** Stage 2 noted that the DNC's own filings show committees, not people, at the top — and that the wealthy individuals behind those transfers are itemized on the joint fundraising committees' own Schedule A filings. This stage pulled those records. For the 2023–2024 period, the Harris Victory Fund's receipts ≥$100K total $332.7M across 991 named donors; the largest are JStreetPAC ($3.88M, a PAC), Meta Platforms Inc. ($3.25M, a corporate contribution), and Infinex Financial Group ($2.69M); the largest individual rows include Peter Lowy (CA, $1.85M), Haim Saban (CA, $1.85M), Laurene Powell Jobs (CA/DC, $1.85M), William H. Freeman (TN, $1.85M), George Soros (NY, $1.80M), and Reid Hoffman (CA, $1.62M). The Harris Action Fund's ≥$100K receipts total $45.1M across 161 donors, including John and Ann Doerr (CA, $832,600 each), S. Donald Sussman (FL, $825,750), Tom Steyer (CA, $812,883), and Cari B. Sacks (IL, $800,000) [D3].

Two documented single-source episodes complete the picture. When Michael Bloomberg quit the 2020 presidential race, his failed campaign transferred $18M to the DNC on 2020-03-13 — more than half the DNC's $32.7M haul that month [12], cross-verified in the FEC's own Schedule A record [D2]. In the 2017–2018 cycle, Amalgamated Bank made five payments to the DNC totaling about $8.5M [D2]. Both are domestic, disclosed, lawful transfers: the kind of "wealthy supporter" money the hypothesis posits, recorded in public filings with no indication of anything improper.

Context for scale: in the 2023–2024 cycle, all national, state and local party committees combined reported $2.7B of receipts (transfer-adjusted); the DNC alone is $683.7M of that [5].

---

## 4. The legal frame

The hypothesis is only coherent against a specific legal backdrop, and the backdrop matters:

- **The ban.** 52 U.S.C. §30121 makes it unlawful for a foreign national to make a contribution or donation of money or anything of value "directly or indirectly" in connection with any federal, state or local election — including contributions or donations to a committee of a political party — and unlawful for **any person to solicit, accept, or receive** such a contribution [1]. "Foreign national" means a foreign principal under 22 U.S.C. §611(b) (excluding US citizens) or a non-citizen/non-national individual not lawfully admitted for permanent residence [1].
- **The implementing rule.** 11 CFR §110.20 bars foreign nationals from contributing or donating anything of value to a national, state or local party committee, from directing or controlling party election decision-making, and from contributing toward the purchase or construction of party office buildings [3].
- **The conduit and knowing-acceptance rules — the ones a "funneling" hypothesis runs into.** The FEC's guidance states that the prohibition "includes, but is not limited to, acting as a conduit or intermediary for foreign national contributions and donations," and that providing "substantial assistance" in making or receiving such contributions is itself a violation. A recipient violates the ban if it (a) knows the source is a foreign national, (b) is aware of facts making that conclusion substantially probable, or (c) is aware of facts requiring **reasonable inquiry** but fails to inquire [2]. This is precisely the vetting-failure risk area at the center of the ActBlue controversy (§8, Thread 3).
- **A nuance, so the frame is fair.** US corporations (including subsidiaries of foreign corporations) may make certain political donations if the money is US-sourced and no foreign national decides — the FEC so held in Advisory Opinion 2006-15, as FactCheck.org explained in 2010 [29]. So "a donor with foreign ownership" is not automatically "foreign money"; the law turns on source and control.
- **The ban is enforced, and the documented funneling cases are real — and Republican-side.** The largest foreign-ban penalty ever — $975,000, settled in 2022 — came from Canadian billionaire Barry Zekelman's US subsidiary (Wheatland Tube) routing $1.75M to a Trump-aligned super PAC while Zekelman participated in contribution decisions; in 2019 the FEC fined $940K over foreign contributions to the Jeb Bush super PAC, and in 2016 the Commission directed its Office of General Counsel to prioritize foreign-influence cases [4]. **No DNC foreign-money enforcement action was found in this investigation's searches** — and the searches were not exhaustive of the FEC enforcement database (§9).

The legal frame cuts both ways, and the report keeps both edges visible: the law makes the hypothesized mechanism a serious crime when intentional (so the hypothesis is not crazy on its face), while the documented enforcement history shows the mechanism being prosecuted when it happened — on the other side of the aisle, and with findings against individuals rather than the DNC.

---

## 5. Claim by claim

Thirty-five claims circulating around "DNC + foreign/offshore money + laundering" were classified against saved sources (full evidence summaries, innocent explanations and "what would settle it" per row: `data/claim-status.csv`; machine-readable copy with the four documented threads and two stage-5 additions: `output/evidence-ledger.csv`). Verdict counts: **22 DOCUMENTED, 7 ALLEGED-UNVERIFIED, 2 DEBUNKED-OR-EXPLAINED, 3 LEGAL-FRAMEWORK, 1 UNKNOWN** — plus two findings added in this stage (C36–C37; see §3, §6, §8).

| ID | Claim (short) | Verdict |
|---|---|---|
| C01 | DNC is a laundering/funneling operation for wealthy international supporters (the hypothesis) | ALLEGED-UNVERIFIED — no source documents it; the affirmative record runs the other way (§1, §6, §8) |
| C02 | Federal law bans foreign-national contributions directly or indirectly | LEGAL-FRAMEWORK [1] |
| C03 | US-controlled organizations can make some legal donations despite foreign money | LEGAL-FRAMEWORK [29] |
| C04 | 11 CFR §110.20 bars foreign nationals donating to party committees | LEGAL-FRAMEWORK [3] |
| C05 | House Judiciary joint staff report (Apr 2026) details ActBlue "illicit foreign donations" and alleged cover-up | DOCUMENTED (report exists; conduct allegations unadjudicated) [22] |
| C06 | NYT (Apr 2026): ActBlue facing DOJ + congressional investigations; allegations it misled Congress | DOCUMENTED (as reported; primary text paywalled, block evidence saved) [24][25] |
| C07 | ActBlue CEO invoked the Fifth at a June 2026 House hearing | ALLEGED-UNVERIFIED (clip-only lead; no committee record retrieved) |
| C08 | ActBlue did not notify Congress it was not blocking foreign gift-card donations until Sept 2025 | ALLEGED-UNVERIFIED |
| C09 | ActBlue denies wrongdoing; says measures prevented illegal foreign donations | DOCUMENTED (that the denial exists) [23] |
| C10 | "ActBlue probes may shut down the DNC's money laundry" (Spectator; rodmartin.org) | ALLEGED-UNVERIFIED — opinion rhetoric, not evidence |
| C11 | "Unveiling the ActBlue Controversy: Allegations of Money Laundering" (regtechtimes.com) | ALLEGED-UNVERIFIED — low-credibility site; not evidence |
| C12 | ActBlue accused of covering up acceptance of fraudulent donations and misleading Congress on security | DOCUMENTED (accusation exists in staff reports/press); unadjudicated [22][24] |
| C13 | 1996: intelligence information showed the Chinese embassy in Washington was used for coordinating contributions to the DNC | DOCUMENTED [9][10] |
| C14 | 2016 FEC complaint: Clinton campaign + DNC used state party chapters in a "corrupt" money scheme (~$84M funneled) | DOCUMENTED (complaint filed; scheme unadjudicated; disposition not found) [26] |
| C15 | H.Rept. 105-829 "Investigation of political fundraising" (1998, House) surfaces in DNC-foreign-donor searches | DOCUMENTED (existence/title/date; full text not retrieved) [27] |
| C16 | DNC v. FEC (08-0639) — McCain matching-funds case — surfaces in DNC-money searches | DOCUMENTED (unrelated to laundering; DNC was plaintiff; dismissed procedurally 2008) [28] |
| C17 | DNC retained ~$32,000 in Epstein donations (mid-1990s) while other Democrats returned theirs | DOCUMENTED (Fox, from FEC records; corroborated by a secondary aggregator) [13][18] |
| C18 | Epstein donated extensively to Democratic campaigns/parties, 1990s–early 2000s | DOCUMENTED ($147,426 to Democrats vs $18,250 to Republicans since 1990, CRP via Business Insider) [17] |
| C19 | 2026 files: Democratic fundraiser/consultants (Dynamic SRG) sought Epstein donations; Epstein invited to a 2013 Democratic fundraiser | DOCUMENTED (document exists); the "solicited money" characterization is a political claim [14] |
| C20 | Reid Hoffman (major Democratic donor) has Epstein ties | ALLEGED-UNVERIFIED (no saved source establishes it) |
| C21 | Panama Papers contain DNC-linked offshore entries | DEBUNKED — full ICIJ dataset search, zero hits [D5][19] |
| C22 | Panama Papers show shell corporations can funnel money into US elections (general capability) | DOCUMENTED as mechanism + enforcement precedent — not DNC-specific [4] |
| C23 | ICIJ "Power Players: Politicians in the Panama Papers" list exists | DOCUMENTED (page is a JS shell; the Wikipedia named-people list substitutes) [19][20] |
| C24 | DNC/DSCC/DLC donor dinners — sponsors not disclosed ("who paid the piper") | DOCUMENTED (Public Integrity investigation; CPI closed 2026, archived by POGO) [30] |
| C25 | Politico (Jul 2026): Democrats face an "outside cash problem"; pay-to-play criticism | UNKNOWN — source bot-walled; not retrieved |
| C26 | Billionaires bankroll both parties' legal funds challenging election rules | DOCUMENTED (RNC and DNC alike) [31] |
| C27 | DNC made a six-figure investment in Democrats Abroad (Aug 2024) | DOCUMENTED — money OUT to US-citizen voters abroad, not foreign money IN [32] |
| C28 | "DNC revenue is >70% individual contributions" (SEO spam domain) | DEBUNKED as stated — recomputed from FEC data: individuals are 96.5–99.4% of the *contributions* line but 27.0–72.9% of *total receipts* [D1] |
| C29 | DNC took a $15M loan (Oct 2025) using headquarters as collateral; ~$18.5M debt vs a larger RNC war chest | DOCUMENTED (FEC loans line + Fox) [7][D1] |
| C30 | Failed Bloomberg 2020 campaign transferred $18M to the DNC (Mar 2020) — >50% of the DNC's March haul | DOCUMENTED (cross-verified in FEC Schedule A) [12][D2] |
| C31 | Amalgamated Bank made five payments totaling ~$8.5M to the DNC (2017–2018 cycle) | DOCUMENTED (FEC Schedule A pull) [D2] |
| C32 | Epstein appears in ICIJ leak data as director/chairman of Liquid Funding, Ltd. (Paradise Papers/Appleby) — not Panama Papers, no DNC connection | DOCUMENTED (primary dataset; reproducible) [D5] |
| C33 | DSCC reportedly kept ~$59,000 in Epstein-era donations (1994–2000) | ALLEGED-UNVERIFIED (secondary aggregator only; needs FEC primary data) [18] |
| C34 | DNC accepted >$90,000 from Glenn Dubin's hedge fund; Epstein invested millions in Dubin's fund | DOCUMENTED (Fox, FEC-sourced) — association link, labelled weak [13] |
| C35 | DNC's largest 2024 receipts are JFC transfers (Harris Victory Fund, Harris Action Fund, Biden Victory Fund) — top-25 = $203.3M | DOCUMENTED (DNC-side Schedule A; 23 of 25 are JFC/affiliated transfers, two are DNC recount-account transfers) [D2] |
| C36 | *(stage 5)* JFC-side itemization: all but one ≥$100K receipt in the 2024 Harris JFC pipeline carries a US state or territory (one row coded ZZ); top donors are named US individuals and US entities | DOCUMENTED [D3] |
| C37 | *(stage 5)* 9 of the 57 top individual JFC donors share names with officers in the ICIJ leak datasets; identities unconfirmed; no record connects DNC money to those entities | DOCUMENTED as a name-level finding [D4] |

### The claims that carry the weight

**C01 — the hypothesis itself: ALLEGED-UNVERIFIED.** No source in this investigation documents money laundering or funneling by the DNC. The affirmative record runs the other way: a small-dollar-dominated, domestically funded, FEC-disclosed structure (§3); zero DNC-linked entries in the complete ICIJ leak dataset (§6); no DNC foreign-money enforcement found (§4); and the one documented episode of foreign-source money reaching the DNC — 1996 — ended in returns, congressional investigations, and individual convictions rather than concealment (§8, Thread 4). The hypothesis most plausibly conflates (a) ActBlue, a private processor used by many Democratic committees, with the DNC committee itself, and (b) scrutiny of *vetting failures* with *laundering*. But "not supported" is not "disproven": the records that would prove or exclude a laundering scheme (bank-level source-of-funds) are not public (§9).

**C05–C12 — the ActBlue cluster: controversy DOCUMENTED, conduct ALLEGATION-STAGE.** The documented spine: a joint interim staff report of House Judiciary/Administration/Commerce committees (April 2026), "Fraud on ActBlue, Part II: Illicit Foreign Donations and a Cover-Up," followed by Part III (September 2026) on ActBlue's failure to prevent illegal foreign political contributions [8][22]; Part III documents an ineffective "passport verification" (no valid US passport number required) and instructions to "give the donor the benefit of the doubt" despite red flags, and a flagged small-prepaid-card donation pattern to the Harris campaign marked "good to accept" [8]. Press reporting described in committee communications and by Fox News says internal memos from ActBlue's outside counsel concluded its CEO may have misled Congress about foreign-contribution review, and that acceptance of illegal foreign contributions appeared "knowing and willful"; a Trump-requested DOJ report was never made public; three GOP-led House investigations are ongoing [24]. Five current or former ActBlue employees invoked the Fifth Amendment 146 times across congressional depositions; the CEO was subpoenaed in summer 2025; chairs said ActBlue "suspended its cooperation" [22]. Whether the CEO herself invoked the Fifth at a June 2026 public hearing is unverified (clip-only lead, C07). ActBlue's own statement denies that foreign nationals contribute — "Period" — says it tightened rules in 2025 (Americans abroad must be physically present in the US to donate), and calls terrorism-funding claims "completely false and defamatory" [23]. **Nothing in the saved record shows the DNC committee itself directed, received, or benefited from foreign money through ActBlue**; the reports describe a processor's alleged vetting failures. That is DNC-adjacent, not DNC.

**C21 — "Panama Papers contain DNC-linked offshore entries": DEBUNKED.** The complete ICIJ Offshore Leaks database — all five leaks, 810k+ entities — was searched locally for the DNC, DNC Services Corp, every named DNC officer and chair, and the major documented Democratic donors: zero hits [D5]. The Wikipedia list of people named in the Panama Papers corroborates: its US section has business figures (Weill, Olenicoff, Wey, Nakash, Geffen and others), no Democratic officials or DNC-linked figures [19].

**C28 — ">70% individual revenue": DEBUNKED as stated.** The figure circulates from an SEO spam domain. Recomputed from the FEC's own summaries: individuals are 96.5–99.4% of the *contributions* line, but 27.0–72.9% of *total receipts* depending on cycle, because transfers and other receipts make up the rest [D1]. The claim is wrong as stated even though the underlying spirit (individual money dominates contributions) is true.

---

## 6. Panama Papers findings

The owner suggested the Panama Papers "might help." Here is plainly what they do and do not show.

**The search (primary data, full coverage).** The ICIJ search UI is bot-walled, so the investigation downloaded the entire Offshore Leaks database as ICIJ publishes it — 810k+ entities and 771k officer names spanning Offshore Leaks (2013), the Panama Papers (2016), Bahamas Leaks (2016), Paradise Papers (2017) and Pandora Papers (2021) — and searched it locally, logging every pattern and every count (`notes/search-logs/stage3/`, `notes/search-logs/stage5/`) [D5].

**Results for the DNC: zero.** "Democratic National Committee": 0. "DNC Services": 0. "DNC" as a standalone: 2 hits — DNC Inc. (Nevis) and DNC Co. Ltd. (Malta), unrelated initials companies. Every named DNC officer and chair searched (Perez, Harrison, Martin, Wasserman-Schultz), plus Democratic leaders and documented Democratic donors (Pelosi, Schumer, Jeffries, Reid Hoffman, Soros, Steyer, Bloomberg, Clinton, Obama, Pritzker, Plaskett, Richardson, Dynamic SRG, Groff): no leak-data officer attribution ties any of them to DNC-linked money; surname-only noise (unrelated Richardsons, Pelosis, Hoffmans, Groffs) was reviewed and excluded. The first group of patterns is logged in `notes/search-logs/stage3/s3_icij_db_searches.log` and `s3_icij_names_batch2.log`; the Pritzker/Plaskett/Richardson/Dynamic-SRG/Groff patterns were re-run and logged during this fact-check in `s3_icij_names_batch3_supplement.log`. "Democratic"/"democrat" matches were country names (DR Congo, North Korea, Laos) or foreign-party registries. Ghislaine Maxwell: absent from the dataset entirely [D5].

**Results for the DNC's documented donors: nine name-level overlaps — with caveats that matter.** In this stage, all 57 natural-person donors ≥$100K from the Harris JFC pipeline (§3) were cross-matched against the 771k ICIJ officer names [D4]. Nine share a name with an officer node:

| FEC donor (2024 JFC receipts ≥$100K) | ICIJ officer-of (leak source) | Match quality |
|---|---|---|
| S. Donald Sussman (FL; $825,750 to Harris Action Fund) | China Consolidated Foods, Ltd. (Bermuda; Paradise Papers–Appleby); Simply Radiant Ltd. (BVI; Offshore Leaks) | Strong ("SUSSMAN S DONALD", US) |
| David E. Shaw (CA) | Mid Ocean Company Ltd. and Shaw Family Trust I (both Cook Islands; Offshore Leaks) | Exact name ("David E. Shaw", US) |
| Beth Shaw (CA) | Shaw Family Trust I (Cook Islands; Offshore Leaks) | Exact-ish ("BETH KOBLINER SHAW", US) — same family trust as David E. Shaw |
| Sean Parker (CA) | "Caerte…" entity (Cayman Islands; Paradise Papers–Appleby) | Name ("Parker - Sean", US) |
| Peter Lowy (CA; $1.85M to Harris Victory Fund) | Westland International Finance Ltd. (Bermuda; Paradise Papers–Appleby) | Strong ("Lowy - Peter S.", US) |
| Robert Goodman | Deerhurst Equities Ltd. (Barbados); Innovative Workforce Solutions Ltd. (Malta; Paradise Papers–registries) | Middle initial K in ICIJ; FEC row has none |
| Joshua Bekenstein (CA) | BB Holdings Inc. (Barbados; Paradise Papers–Barbados registry) | Exact name |
| Stephen F. Mandel | Multiple Mauritius investment-holding companies (Paradise Papers–Appleby) | "Mandel JR - Stephen Frank" |
| William H. Freeman (TN; $1.85M to Harris Victory Fund) | Aquagel Ltd. (Bermuda; "FREEMAN WILLIAM C"); Semitoool FSC Inc. (Barbados; "FREEMAN WILLIAM A") | Weakest — middle initials C/A vs H |

**What this does not show, stated as carefully as what it does.** (1) These are name-level matches; neither dataset carries a shared identifier, so identity is unconfirmed — for Sean Parker and David E. Shaw in particular, the public namesakes are famous, but the records in hand do not prove the donors are those men. (2) Being an officer of an offshore entity is legal and extremely common among high-net-worth people — the Shaw rows visibly connect to a single "Shaw Family Trust I," the classic family structure. (3) Nothing in the leak data connects any of these entities to DNC money: no DNC receipt, transfer or disbursement in the saved records names any of them. (4) The two organizational candidates (Meta Platforms, JStreetPAC) produced no entity match; the only "INFINEX" entities in the dataset — INFINEX HYDROCARBON(INTERNATIONAL) LTD (Bahamas Leaks) and INFINEX GROUP LLC (St. Kitts and Nevis registry) — share only the name token and are not established as the Connecticut annuities firm that donated [D4].

The honest formulation: **the owner's intuition found a real, checkable trail — the DNC's largest disclosed individual donors' names do appear in the offshore-leak records — but the records stop there. A name overlap plus a lawful offshore holding is a lead for beneficial-ownership research, not evidence that DNC money was laundered through it.** The Panama Papers' documented general lesson — that shell structures can move money across borders — is exactly why the ban reaches indirect contributions and conduit conduct [1][2][4], and why the ActBlue vetting controversy (§5, C05–C12) is the place the mechanism is actually being contested in 2026.

---

## 7. Epstein-files findings

Date-stamp warning: the Epstein record is volatile — releases, removals, restorations and litigation continued through 2026 [21]. Everything in this section was checked against saved sources on 2026-12-10.

**What the records show about Epstein money and the DNC:**

1. **$32,000, never returned.** Per FEC records reported by Fox News, the DNC received $32,000 in Jeffrey Epstein contributions in the mid-1990s and never returned them, while other Democratic figures and entities returned theirs — the DCCC returned a $10,000 Epstein gift within three days in 2018 [13][17]. Former DNC chair Don Fowler (since deceased)'s documented response to a question about the donations: they are "too old to address" [13]. A secondary fact-check aggregator corroborates the ~$32K figure and separately reports the DSCC kept ~$59K of Epstein-era donations (1994–2000) — that DSCC figure rests on the aggregator alone and is labelled ALLEGED-UNVERIFIED (C33) [18].
2. **The giving pattern was broad and mostly small.** Center for Responsive Politics totals (via Business Insider, 2019): Epstein gave Democrats $147,426 since 1990 vs $18,250 to Republicans. The Democratic side of the tally includes Chuck Schumer (seven $1,000 donations in 1992, 1995 and 1997), Jeff Bingaman ($4,073 in 1993, some returned), Joe Lieberman ($3,000), Tom McMillen ($3,000: $1,000 in 1990, $2,000 in 1992), Stacey Plaskett ($2,700), and the Clinton Foundation ($25,000 in 2006, per Reuters); Chris Dodd returned a $1,000 Epstein donation in 2006 and Bingaman returned some of his [17]. This is ordinary political giving across decades, not a funnel.
3. **A Dubin-fund association, labelled weak.** The DNC also accepted more than $90,000 from Glenn Dubin's hedge fund, into which Epstein invested millions; Dubin was never criminally charged [13]. The record shows association, not any DNC receipt of Epstein money through Dubin.
4. **The 2013 fundraiser solicitation — a document, plus a political claim.** A May-2013 email from Democratic fundraiser Lisa Rossi (Dynamic SRG), in the House Oversight document set, invited Epstein to a Democratic dinner and to "get to know" Hakeem Jeffries; Oversight Chairman Comer stated "Jeffries' campaign solicited money from Jeffrey Epstein." The article in the same exhibit notes Jeffries does not appear to have received Epstein donations around that time [14]. The document's existence is high-confidence (primary source, docs.house.gov); the "solicited" characterization is a claim by one chairman and is labelled as such. It concerns a House race, not DNC committee money.
5. **Democratic officials appear in the Epstein record as actors about the files, not as money recipients** — e.g., Rep. Debbie Wasserman Schultz filed the "No Escaping Justice Act" (March 2026) to sanction foreign nationals implicated in the files; separately, after the DOJ removed roughly 9,500 documents containing victim information from a release (to be restored after further redactions), Senate Democratic Leader Chuck Schumer criticized the department's taking files down from its website [21][15].
6. **The record itself:** the Epstein Files Transparency Act was signed 2025-11-19; DOJ's first batch (2025-12-19) was criticized as incomplete; a fifth release (2026-01-30) claimed >3.5M pages complete; a sixth followed 2026-03-05; DOJ's disclosure library is not machine-readable from this environment (saved HTTP 401 block evidence) [21][16][15]. Release facts here come from the sourced Wikipedia timeline and the committee release page, not from the DOJ library itself.

**What the Epstein record does not show:** no source consulted — Fox, Business Insider, the House document sets, the fact-check aggregator, or the release timeline — alleges money laundering, funneling, or criminal conduct involving DNC money. What this section documents is a contributions-and-access history: retained donations (a disclosure/optics question), returned donations, a fundraiser dinner invitation, and legislative activity about the files. The hypothesis's suggested "Epstein files might help" angle returns a documented but ordinary money trail, not a laundering trail.

---

## 8. The strongest documented money-flow threads

These are the threads the public records actually support — lawful, or allegation-stage where noted. "Records show" language throughout.

### Thread 1 — Small-dollar individual money is the backbone

**Flow: U.S. individuals (mostly small-dollar) → DNC (C00010603).**

Records show individual contributions of 96.5–99.4% of the DNC's contributions line in every cycle from 2015 to 2026 (2023–2024: $198.99M of $200.23M), with unitemized — mostly small — money roughly half of it (2023–2024: $96.6M unitemized vs $102.4M itemized; 2025–2026 partial: $90.5M vs $86.7M) [D1]. Online processing of much of this money runs through ActBlue, a private platform used by many Democratic committees — not a DNC committee [8][23]. **Innocent reading:** a mass-membership party funded overwhelmingly by small domestic donations, disclosed to the FEC. This is the structural opposite of a laundering vehicle, which needs large, opaque, source-concealing flows.

### Thread 2 — The wealthy-donor pipeline: big donors → joint fundraising committees → DNC

**Flow: large individual donors → Harris Victory Fund / Biden Victory Fund / Harris Action Fund (JFCs) → transfers to the DNC.**

Records show 23 of the DNC's 2024 top-25 receipts are JFC/affiliated-committee transfers (the other two are DNC recount-account transfers), totaling $203.28M (29.7% of cycle receipts), with no natural person and no non-US state entry anywhere in the pulls [D2]. The JFC side — pulled in this stage — itemizes who is actually behind those transfers: Harris Victory Fund receipts ≥$100K for 2023–2024 total $332.7M across 991 named donors; Harris Action Fund ≥$100K receipts total $45.1M across 161 donors; every but one row carries a US state or territory (one row carries the FEC code ZZ), and the top individual donors are named Americans with US addresses (Peter Lowy, Haim Saban, Laurene Powell Jobs, William H. Freeman, George Soros, Reid Hoffman, S. Donald Sussman, Tom Steyer, John and Ann Doerr, among hundreds more) [D3]. Two single-donor episodes are fully documented: the Bloomberg campaign's $18M transfer on 2020-03-13 (>50% of the DNC's March 2020 haul) [12][D2], and Amalgamated Bank's five payments totaling ~$8.5M in 2017–2018 [D2]. Both parties' legal-fund operations are bankrolled by big donors in the same disclosed way [31]. Documented big-donor access around DNC events runs the same way: the 2024 Chicago convention was financed by ultra-wealthy donors, corporations and unions through a host-committee model [11] — an access channel on the public record, not a laundering one.

**Innocent reading:** standard joint-fundraising mechanics under FEC-approved allocation agreements. The "wealthy supporter" money the hypothesis posits is real — and it is itemized, domestic, and public. **Caveat carried forward:** the Biden Victory Fund's own 2024 receipts were not pulled (its committee id does not surface in FEC committee search; the DNC-side transfer rows are cited instead), and the DNC's "other receipts" line ($156.1M in 2023–2024) is not decomposed (§9).

### Thread 3 — ActBlue's foreign-vetting controversy (ALLEGATION-STAGE)

**Flow (as alleged): donors with foreign indicators → ActBlue fraud-prevention review → accepted despite red flags → contributions processed to Democratic campaigns and committees.**

Records show: the April 2026 joint staff report "Fraud on ActBlue, Part II: Illicit Foreign Donations and a Cover-Up" and the September 2026 Part III on ActBlue's failure to prevent illegal foreign political contributions [8][22]; Part III's documented descriptions of an ineffective passport-verification check and "benefit of the doubt" instructions, and a flagged prepaid-card pattern to the Harris campaign marked "good to accept" [8]; press-described outside-counsel memos concluding the CEO may have misled Congress and that acceptance appeared "knowing and willful," a never-public DOJ report, and three ongoing GOP-led House investigations [24][25]; 146 Fifth-Amendment invocations by five current/former employees across depositions, a summer-2025 CEO subpoena, and ActBlue's "suspended its cooperation" [22]; and ActBlue's denial — no foreign-national contributions, "Period," tightened 2025 rules, terrorism claims "completely false and defamatory" [23].

**Status:** the controversy is documented; the conduct is allegation-stage — Republican-majority staff reports plus press reporting, denied by the processor, with no adjudicated finding. This thread is DNC-adjacent: ActBlue is a private processor serving many Democratic committees, and nothing in the saved record shows the DNC committee directed, received, or benefited from foreign money through it. The legal frame makes processor vetting the exact pressure point the statute targets (conduit ban; knowing-acceptance; failure-to-inquire) [2], and the Zekelman fine shows the mechanism is prosecuted when intentional [4]. **Innocent reading (available and unrefuted):** a private company's compliance failures at scale, policed aggressively by a Republican-led majority, with the processor denying the core allegation.

### Thread 4 — Historical foreign money: the DNC as the rejecter, not the funnel

**Flow: foreign-linked donors → DNC → returned (1996) or retained (Epstein-era, 1990s).**

Records show: in 1996, intelligence information indicated the Chinese embassy in Washington was used for coordinating contributions to the DNC (China denied the accusations) [10]; the DNC returned more than $1.5M in questionable foreign-sourced contributions — and roughly $600K in similarly questionable contributions was returned by the president's legal defense fund — amid contemporaneous reporting that framed the question as "truly U.S. money or laundered money from overseas" [9]; documented outcomes landed on individuals — Johnny Chung and John Huang guilty pleas, James Riady convicted and fined, Charlie Trie convicted [10]. A 2016 FEC complaint alleged a ~$84M scheme routing hard money through state party chapters to the DNC and Clinton campaign (Backer/Committee to Defend the President); the complaint's existence is documented, the scheme unadjudicated, and its disposition was not found in this investigation [26]. The Epstein-era items (§7) — $32K retained, $90K+ from the Dubin fund, the DCCC's three-day $10K return — are contribution-history facts, not laundering evidence [13][17].

**Innocent reading:** the one documented episode of foreign-source money reaching the DNC ended in returns, congressional investigations, and individual convictions — detection and rejection, not funneling. If the hypothesis were right about 1996, the record would look very different from how 1996 actually looks.

---

## 9. Limits & what would settle it

**What public records cannot show (and this report does not pretend they can):**

1. **Source of funds.** FEC filings record what a contributor filed — name, address, employer, occupation, conduit — not where the money came from. A foreign national donating through a US address or a US-controlled entity would look domestic on these records unless independently caught. The law anticipates this (the ban reaches indirect contributions and imposes a reasonable-inquiry duty [1][2]), but detection requires records the FEC does not publish.
2. **Bank-level flows.** No public record in this set traces a dollar from a donor's account to the DNC to anywhere else. Laundering, by definition, lives in the records this investigation cannot see.
3. **Leak-dataset coverage.** The ICIJ databases cover the clients of Mossack Fonseca, Appleby, and the registry sources of the other leaks. Absence of a DNC-linked entry means absence *from those firms' client books* — not absence of offshore money anywhere. The same logic applies with more force to the nine name matches in §6: a name overlap is a lead, and its absence would not have been exculpatory either.
4. **The 2023–2024 "other receipts" line ($156.1M) is not decomposed** in this report; the underlying filings were not opened line by line.
5. **Blocked or failed lookups, logged not bypassed:** Politico's July-2026 piece (C25, bot-wall); OpenSecrets (bot-wall); the NYT April-2026 ActBlue article's primary text (paywall; 267-byte block evidence saved [25]) — its characterization rests on the committee's and Fox's descriptions [22][24]; justice.gov's Epstein library (HTTP 401 [16]); the DNC's 2016-cycle Schedule A top pull and the top-individual-donor filter (FEC API demo key rate-limited, then rejected; stage-2 log), and the 1996-cycle primary verification of the $32K Epstein figure (same key failure — that figure rests on Fox's FEC-sourced reporting [13] plus aggregator corroboration [18]); the ICIJ interactive UI (bot-wall; substituted by the full published dataset); Senate Report 105-167 Part 2 and H.Rept. 105-829 full texts (primary 1996/1998 documents not retrieved; 1996 facts rest on the LA Times and the sourced Wikipedia overview [9][10]); the disposition of the 2016 Backer FEC complaint [26].
6. **Volatility.** Epstein-record claims are date-stamped 2026-12-10 and may need re-checking; the ActBlue investigations were ongoing at that date; the DNC's 2025–2026 cycle is partial through 2026-11-23.
7. **Search-engine outage.** The local search engine was down for part of stage 4 (DDG CAPTCHA, Google CSE suspended); discovery gaps there are marked UNKNOWN rather than guessed.

**What would settle the hypothesis, if it were ever to be settled one way or the other:**

- **Bank and conduit-level records** for the DNC's largest receipts (the JFC transfers) — obtainable only via subpoena in a live proceeding, or from the JFCs' own filings plus banking records in litigation.
- **An adjudicated finding** — FEC enforcement, a DOJ prosecution, or a court judgment — naming the DNC or its officials in connection with foreign-source money. None exists in the records searched as of 2026-12-10.
- **The ActBlue record to judgment:** the ongoing House investigations, any DOJ action on the referred conduct, and the civil/criminal cases (if any) arising from the flagged donations would establish whether illegal foreign contributions in fact passed through the Democratic fundraising ecosystem — the open question closest to the hypothesis.
- **Beneficial-ownership research on the §6 name matches:** registered-agent and ownership records for the nine entities, and the donors' own disclosures, would confirm or eliminate each identity. Until then they are name-level observations, explicitly not accusations.
- **FOIA paths** (limited): FEC enforcement files and complaint dispositions (the 2016 Backer complaint's outcome), and DOJ records on the foreign-contribution referrals, are the plausible FOIA targets; bank records are not.

**Not legal advice.** This report summarizes public records for the owner's research. Nothing here is a legal opinion, and no named person or committee is accused of any crime. Anyone publishing derived work should have it reviewed by counsel.

---

## Sources

Saved under `research/` (URL on line 1 of each file; fetch date 2026-12-10 unless noted). Data and log artifacts `[D1]`–`[D5]` are mapped in `research/notes.md`.

- [1] `src-01-usc52-30121.txt` — 52 U.S.C. §30121 (Cornell LII): ban on foreign-national contributions, direct or indirect; solicit/accept/receive ban.
- [2] `src-02-fec-foreign-nationals.txt` — FEC "Foreign nationals" help page: scope of the ban; conduit/intermediary prohibition; knowing-acceptance and reasonable-inquiry standards.
- [3] `src-03-11cfr-110.20.txt` — 11 CFR §110.20 (Cornell LII): party-committee contribution bar; no foreign role in election decisions.
- [4] `src-04-clc-zekelman-fine.txt` — Campaign Legal Center (2022-04-11): Zekelman/Wheatland Tube $1.75M funnel; $975K FEC penalty (largest foreign-ban fine); 2019 Right to Rise $940K; 2016 OGC prioritization.
- [5] `src-05-fec-statistical-summary-2023-2024.txt` — FEC official 24-month statistical summary, 2023–2024 cycle: party committees combined $2.7B receipts (transfer-adjusted).
- [7] `src-07-fox-dnc-15m-loan-collateral.txt` — Fox News (Nov 2025): DNC $15M loan, headquarters as collateral; ~$18.5M debt vs RNC cash.
- [8] `src-08-house-judiciary-actblue-part3-press.txt` — House Judiciary press release (Sep 2026): "Fraud on ActBlue, Part III" — failure to prevent illegal foreign political contributions; passport-verification and "benefit of the doubt" details.
- [9] `src-09-latimes-1996-dnc-donor-dilemma.txt` — LA Times (1996-12-23): DNC returned >$1.5M in questionable foreign-sourced contributions; ~$600K in similarly questionable contributions returned by the president's legal defense fund.
- [10] `src-10-wikipedia-1996-controversy.txt` — Wikipedia: 1996 campaign-finance controversy ("Chinagate") overview; embassy-coordination reporting; individual outcomes (Chung, Huang, Riady, Trie). Background/lead source; primary Senate Report 105-167 Pt 2 not retrieved (§9).
- [11] `src-11-wbez-2024-convention-financing.txt` — WBEZ (2024-07-29): 2024 DNC convention financed by ultra-wealthy donors, corporations, unions (host-committee model).
- [12] `src-12-nr-bloomberg-18m-transfer.txt` — National Review (Mar 2020): Bloomberg campaign's $18M transfer = >50% of the DNC's $32.7M March 2020 haul.
- [13] `src-13.txt` — Fox News Digital (2025): DNC never returned $32,000 in mid-1990s Epstein contributions (FEC-sourced); >$90K from the Glenn Dubin fund; Fowler "too old to address". Partisan framing flagged.
- [14] `src-14.txt` (+ `src-14.txt.pdf.txt`) — docs.house.gov exhibit HHRG-119-JU00-20260211-SD014 (NY Post, 2025-11-19): Dynamic SRG May-2013 email inviting Epstein to a Democratic dinner / to "get to know" Jeffries; Comer "solicited money" claim; article notes no apparent donation at that time.
- [15] `src-15.txt` — House Oversight release: additional ~20,000 pages from the Epstein estate (release page; estate documents, not DNC-specific).
- [16] `src-16.txt` — Block evidence: justice.gov/epstein/doj-disclosures returns HTTP 401 / bot redirect; DOJ library not machine-readable from this environment.
- [17] `src-17.txt` — Business Insider (2019-07): CRP totals — Epstein→Democrats $147,426 vs →Republicans $18,250 since 1990; Schumer, Bingaman, Lieberman, McMillen, Plaskett, Dodd, Clinton Foundation details; DCCC returned $10K (2018).
- [18] `src-18.txt` — factually.co fact-check (loaded via playwright after curl 403): secondary aggregator; DSCC ~$59K "reported"; DNC ~$32K corroboration; no verified ledger. Medium-low confidence.
- [19] `src-19.txt` — Wikipedia: List of people named in the Panama Papers; US section contains no Democratic officials or DNC-linked figures.
- [20] `src-20.txt` — Partial: ICIJ "Power Players" page is a JS shell (title only); limitation noted, [19] substitutes.
- [21] `src-21.txt` — Wikipedia: Epstein Files Transparency Act — date-stamped release timeline (2025-11-19 signing → 2026-03-05 sixth release; removals/restorations; Wasserman Schultz "No Escaping Justice Act" 2026-03; Schumer criticism of file removals).
- [22] `src-22.txt` — House Judiciary in-the-news (2026-04-20): Part II title ("Illicit Foreign Donations and a Cover-Up"); 146 Fifth-Amendment invocations across five employee depositions; Wallace-Jones subpoena summer 2025; "suspended its cooperation"; obstruction language.
- [23] `src-23.txt` — ActBlue's own statement: denies foreign-national contributions ("Period"); 2025 rule tightening; terrorism-funding claims "completely false and defamatory".
- [24] `src-24.txt` — Fox News: Covington memos re CEO claims to Congress possibly misleading; Trump-requested DOJ report never public; three GOP House investigations ongoing.
- [25] `src-25.txt` — Block evidence: NYT 2026-04-02 ActBlue article, paywalled/empty (267 bytes); existence corroborated via [22][24].
- [26] `src-26.txt` — Fox News (2016): Committee to Defend the President (Backer) FEC complaint — ~$84M hard-money-via-state-parties allegation against Clinton campaign + DNC; disposition not covered.
- [27] `src-27.txt` — govinfo metadata: H.Rept 105-829, "Investigation of Political Fundraising Improprieties… Interim Report", 105th Congress, 1998-11-05; full text not retrieved.
- [28] `src-28.txt` — FEC court-cases page: DNC v. FEC 08-0639 (McCain matching-funds withdrawal); DNC plaintiff; dismissed procedurally 2008-05-14; not laundering-related.
- [29] `src-29.txt` — FactCheck.org (2010): FEC AO 2006-15 — US subsidiaries of foreign corporations may donate for state/local races if US-funded and no foreign national decides; nuance, not a loophole for the federal party ban.
- [30] `src-30.txt` — Public Integrity: DNC/DSCC/DLC donor dinners, sponsors non-disclosed; DCCC partner list; LA Host Committee >$28M; CPI closed 2026, site archived by POGO.
- [31] `src-31.txt` — Issue One: both RNC and DNC collect large earmarked contributions for election-legal fights; RNC 130+ cases that year.
- [32] `src-32.txt` — DNC press release (Aug 2024): six-figure DNC investment in Democrats Abroad; ~9M Americans abroad; money out to US-citizen voters, not foreign money in.
- [src-06] deliberately unused: reserved for a Politico DNC-loan story that returned no text (bot wall); see `research/notes.md`.
- [D1]–[D5] `data/dnc-profile.csv`, `data/dnc-top-contributors.csv`, `data/jfc-top-donors-2024.csv` + `data/fec/JFC-*`, `notes/search-logs/stage5/*`, `data/leak-hits.csv` + `notes/search-logs/stage3/*` — mapped in `research/notes.md`; underlying FEC pages/JSON in `data/fec/`; ICIJ dataset in `/mnt/quarantine/offshoreleaks-csv/` (zip kept at `/mnt/quarantine/offshoreleaks-full.zip`).

*End of report. Fact-checked against the saved sources 2026-12-10 (stage 7); corrections applied, original preserved at `output/report-v1.md`.*
