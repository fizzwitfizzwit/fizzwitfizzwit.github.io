# Final 5 research topics — Project 2026-098 (stage 2)

Selected from the 12-candidate longlist (`research/topics-longlist.md`) by score (distance ≥3, relatability ≥4), domain diversity, and novelty (each checked against `research/portfolio.md` and `kb` searches saved in `notes/kb-check-1.txt`). All five are distinct domains and none duplicates a past project's main subject.

---

## F1. Michigan auto-insurance fraud & no-fault insurance economics

**Description.** How Michigan's no-fault (PIP) insurance system works economically, where insurance fraud actually happens (staged accidents, inflated medical claims, fraud rings), and what public data says about who profits and how fraud is caught.

**Why distant (d=4).** No project in the portfolio touches insurance or the insurance sector (verified in `research/portfolio.md`). It moves from government/vendor money (007, 011, 019) into a regulated private industry with its own fraud machinery.

**Why relatable.** Fraud/OSINT is the owner's second-strongest theme: the fraud-detection toolkit (2026-068), CMS fraud detection (2026-072), SE-Michigan corruption catalogue (2026-020), and SE-Michigan organised-crime money history (2026-078) all train exactly the "records show, never accuse" method this needs. Michigan anchor: 2026-007 (Royal Oak), 2026-084 (pensions). Car context from 2026-032/2026-090; indicator-detection data skill from 2026-089.

**First research pass.** Pull NLB/CSI insurance-fraud statistics and Michigan no-fault reform history (2019–2020 PIP changes); map which fraud types are documented in public records; check whether fraud patterns are visible from public data the way 2026-089's indicators worked. Output: cited report + a "what's provable from public data" verdict, mirroring 2026-012's honest-hypothesis-test format.

## F2. Michigan cannabis industry money & regulation

**Description.** Who gets Michigan cannabis licenses and pays what, how the industry's taxes and fees flow, and whether regulatory revenue matches public claims.

**Why distant (d4).** No cannabis project exists; kb search ("cannabis industry Michigan regulation money") returned only peripheral hits — Whitmer cabinet/CRA sources inside 2026-014/2026-039 and one unreachable mlive article — never a main subject.

**Why relatable.** Michigan regulation + state-revenue analysis (2026-014, 2026-039 decision registers), money-tracing method (2026-007, 2026-011, 2026-019), and the 990/state-spending toolkit (2026-009, 2026-013, 2026-068). Owner's recurring question — "does the reported number match the observable world" (2026-093) — applies directly to reported tax vs observed sales.

**First research pass.** Licensing records and fees from the Michigan Cannabis Regulatory Agency; trace license-holder money and any public-fund ties; compare reported tax revenue against observed sales trends. Output: cited report with evidence chains, 007-style.

## F3. Great Lakes maritime economy

**Description.** The economics of Great Lakes freight: what moves, who owns the ships/ports, and where the money from lake freight actually goes.

**Why relatable.** Strongest fit is the Michigan geography/land anchor (2026-021, 2026-093, 2026-097) plus 2026-078's Detroit-as-trade-centre material; money-tracing method (2026-007, 2026-068) transfers cleanly to port-authority finances and shipping subsidies.

**Why relatable (skills/tools).** Data-analysis tools (2026-076, 2026-076 scenario analysis, 2026-089 indicators) suit tonnage/rate datasets; the 60-sec-video style (2026-071, 2026-097) suits a phone-readable result.

**First research pass.** Freight tonnage by commodity and port (US Army Corps/NOAA data), St. Lawrence Seaway traffic, who captures freight value; produce a cited report + one 60-sec visual. This is the most "new domain" pick (d4) while staying Michigan-anchored.

## F4. Michigan farmland prices & agricultural subsidy flows

**Description.** Farmland price trends and who receives federal/state agricultural subsidies in Michigan — tracing subsidy money to counties and recipients.

**Why relatable.** Land anchor (2026-021 "50 acres" land arithmetic, 2026-095 living-in-Michigan, 2026-003 foraging/land), money-tracing method (2026-011, 2026-019), and indicator/verification skills (2026-089, 2026-093).

**Why distant.** Agricultural markets are un-studied; the portfolio's land work is housing/site-focused (2026-002, 2026-004, 2026-021), not market/subsidy analysis.

**First research pass.** USDA subsidy records by county and commodity; farmland-price trends vs county demographics; identify largest receivers and any public-fund overlap with 2026-021's land model. Output: cited report + data tables.

## F5. Michigan electricity market & rate cases

**Description.** How Michigan's electricity market is structured and priced — restructuring legacy, PJM/MISO market design, DTE rate cases, and whether retail prices are explained by market design or margin choices.

**Why relatable.** Direct DTE tie (2026-096 DTE card-fee analysis), energy/permit anchor (2026-031 solar permits; 2026-002/2026-004 energy-efficient houses), and power-sizing toolkit (2026-063). The "who captures the value" question is the owner's signature move (2026-014's benefit-test, 2026-096's fee math).

**Why distant.** No project studies energy market structure; adjacent facts (096, 031, 063) are micro-fee/permit topics, not market structure.

**First research pass.** Michigan's electricity-market history (restructuring), current PJM/MISO footprint, DTE/PJM rate-case records, retail-price comparison; identify where margin accrues. Output: cited report + benefit-benefit test in the 2026-014 style.

---

## Novelty verification (stage-2 kb checks)

Saved in `notes/kb-check-1.txt` (2026-12-19): `kb "Great Lakes shipping freight ports Detroit"`, `kb "cannabis industry Michigan regulation money"`, `kb "no-fault auto insurance fraud Michigan PIP"`, `kb "electricity market PJM PJM"`. Results: only peripheral hits (2026-078 Detroit trade-centre passage; 2026-014/2026-039 Whitmer-CRA/cannabis sources; 2026-011/2026-019 vendor-payee records; 2026-022 EIA docs; 2026-089 openalex electricity papers). **No past project has any of the five as its main subject** — all five qualify as new under the plan's novelty rule (plan/plan.md, assumption 2).

## Excluded despite interest
- **Building-code history** — partially covered by 2026-029 (2015 Michigan Residential Code), 2026-081 (code-verified CNC parts) and the `michigan-building-department` skill.
- **Property-tax assessment equity** — partially covered by the `michigan-mmao-assessor` skill and 2026-084 pensions; kept as a backup, not a finalist.
- **Transit agency finances** (d3) and **hospital billing transparency** (d4) are viable backups if the owner wants to swap one in.
