# How the small drainage boards vote — verified statistics (Q3)

All numbers below are re-derived from the packet minutes by
`scripts/verify_votes.py` → `data/votes-verified.csv` → `scripts/s4_vote_stats.py`
→ `data/vote-stats.csv` (per-board detail). They are **not** taken from
`research/drainage-boards/votes.json`, which was used only as a cross-check
(see `notes/vote-verification.md`: 3,775 of its rows match the verified
parse; 537 verified votes are missing from it; 132 rows disagree on
mover/seconder/tally).

## Coverage

- 173 agenda/minutes packets parsed (2022-01 … 2026-12 files), 0 parse
  failures; minutes of a meeting appear in the next-dated packet (README).
- **4,455 verified vote rows** across **139 boards** (141 raw labels merged
  for OCR variants) and **877 board-meetings**, meeting dates
  2012-03-20 … 2026-11-18 (bulk 2021-12 … 2026-11; 241 verified votes pre-2022).
- 4,418 rows carry an explicit yeas/nays tally (71 of them roll calls naming each
  member); the other 37 record the result in words (25), carry no
  recorded result (11 rows, mostly quoted contract boilerplate — see notes), or are the single failed motion (1).

## Overall voting pattern (verified data)

| metric | value |
|---|---|
| votes with a tally | 4,418 |
| unanimous (yeas>0, nays=0) | **4,416 = 99.95%** |
| votes with any nay | **2** (0.05%) |
| votes where only 2 of 3 members voted (yeas+nays ≤ 2) | **1,316 = 29.8%** of tallied votes (all 2–0) |
| motions that failed | 1 (OMID 2025-03-19, lost for want of a second) |
| Nash moved | 982 |
| Nash seconded | 1,221 |
| Nash present, not named in tally | 1,967 |
| Nash individually recorded voting yea / nay | 4 / **1** |
| Nash absent | 149 |
| Deputy attended for Nash (vote not named) | 46 |
| Nash action unknown (damaged OCR) | 85 |

The only two non-unanimous tallies in five years of minutes:

1. **OMID 2024-03-20** (`2024-4-17-omid-agenda-packet.pdf.txt:408-415`): budget
   motion, Miller/Gregg, carried 2–1 — yeas Gregg, Miller; **nay: Nash**.
2. **George W. Kuhn Drain 2026-04-28** (`may-26-2026.pdf.txt:2553`): rate
   charges, Markham/Woodward, carried 2–1 — **nay: Woodward** (the county
   board commissioners chair), Nash not recorded as voting either way.

Largest boards by verified vote count: OMID 699, Evergreen-Farmington 455,
Clinton River WRRF 386, George W. Kuhn 334, Red Run 237, Bloomfield Village
CSO 222, Birmingham CSO 185, Acacia Park CSO 183 (full table in
`data/vote-stats.csv`).

## Donor-linked items (stage-3 events, stage-4 vote linkage)

656 of 1,387 stage-3 donor work events were tied to a specific verified vote
(`data/donor-vote-actions.csv`, 886 vote links; firm named on a
contract-context line in the minutes of that meeting). On those linked votes:

- Nash **moved** 141, **seconded** 274, was present but not named in the
  tally 427, a deputy attended 11, action unknown 33.
- **No linked vote records Nash voting yea or nay individually** — his
  recorded participation is as mover/seconder/present, consistent with
  word-style consent agendas where the tally is "Yeas – 3" without names.
- Per-donor counts are now written into `output/donor-benefit-table.csv`
  (`nash_action_on_vote`, stage-4 verified), replacing stage 3's "vote
  detail not stated". Stage-3 original kept at
  `output/donor-benefit-table.stage3.bak.csv`.

## Interpretation: what these numbers DO say, and what they DON'T say

**What they say.**

- These boards are tiny and statutory. Under the Drain Code of 1956 (MCL
  280.1 et seq.), a Chapter 20 intracounty project drainage board consists of
  the county drain commissioner (as chairperson), the chairperson of the
  county board of commissioners, and the chair of the board of county
  auditors (or finance-committee chair) — three *ex officio public
  officials*, and "the chairperson shall keep minutes of the proceedings …
  and all records and files of the board shall be kept in his or her office"
  (MCL 280.464(1)). An intercounty board is the MDARD director (chairperson)
  plus the drain commissioner of each county involved (MCL 280.514(1)–(2);
  MCL 280.102), which is why OMID minutes show the MDARD director's *deputy*
  chairing (Brezvai) beside the Oakland and Macomb drain commissioners.
  Nash's office (Water Resources Commissioner = county drain commissioner)
  therefore staffs, chairs or secretarys these boards and keeps their files.
- A majority of members is a quorum and can act: "A majority of the members
  of the board shall constitute a quorum … an action shall not be taken by
  the board except by a majority vote of its members" (MCL 280.465 for
  Chapter 20 boards; MCL 280.518 for intercounty boards). On a 3-member
  board, 2 votes suffice — so the 29.8% of votes passed by only two members
  present is *within* the statutory normal, not an anomaly.
- 99.95% unanimity and word-style "Yeas – 3, Nays – 0" tallies are the
  signature of routine consent agendas (minutes approval, invoices, pay
  estimates, work orders) voted by small boards of public officials who
  generally agree. One motion in 4,455 failed, and exactly two drew a nay.
- Nash's recorded participation is overwhelmingly procedural: mover (982) or
  seconder (1,221) or simply present (1,967). The single documented nay
  (OMID 2024-03-20 budget) shows dissent was possible and occasionally
  recorded.

**What they DON'T say.**

- **Not proof of control.** Unanimous small-board votes are equally consistent
  with (a) routine, non-controversial items that any board would pass, and
  (b) an office that staffs the boards and sees items pre-cleared. The vote
  record alone cannot separate (a) from (b); the donor-linkage evidence
  (`output/donor-benefit-table.csv`, stage 3) is what makes specific
  coincidences worth examining, and even then it shows *links, not an
  exchange*.
- **Not "members are landowners deciding their own money."** For
  these Chapter 20/21 boards the members are public officials, not the
  assessed landowners (MCL 280.464(1), 280.514(1)); the landowners' stake
  enters through assessments on district property, and in Chapter 6
  intercounty proceedings the chairperson "shall not vote, except … in case
  of a tie" (MCL 280.122(3)) — a conflict rule that does not even apply to
  the word-style consent tallies used here.
- **Not evidence of rigged tallies — but the record is thinner than it
  looks.** Word-style minutes ("unanimously adopted", "Yeas – 3") do not name
  each voter, so individual member behavior beyond mover/seconder is mostly
  unobservable; 46 meetings record only that a deputy attended for Nash
  (votes.json's `nash="none"` usually means this, per README), and 85 rows
  are OCR-damaged. Absence of a recorded dissent is weak evidence of
  agreement.
- **Not complete coverage.** 8 rows lack a meeting date (OCR-damaged
  minutes), 11 rows carry no recorded result, Sharkey Relief Intercounty
  Drain appears only as an agenda reference, and pre-Oct-2021 records are
  partial (README). Statistics describe the 2022–2026 packet corpus, not
  every drainage-board decision ever made.

**Bottom line for the report:** the small boards vote fast, unanimously and
procedurally, with Nash's office chairing/secretarying and keeping the
records; two-member votes are statutorily normal (majority quorum, MCL
280.465/280.518). That pattern is consistent with both efficient routine
government and with concentrated office influence — the minutes settle the
former only where items are non-controversial on their face, and the
donor-timing evidence is where the report's scrutiny belongs.

## Reproduce

```
python3 scripts/verify_votes.py --all   # data/votes-verified.csv
python3 scripts/s4_vote_stats.py        # data/vote-stats.csv (per board + OVERALL)
python3 scripts/s4_donor_votes.py       # data/donor-vote-actions.csv + donor table update
```

Statute texts saved: `research/wrc/mcl-280.464.txt` (via 2026-162 corpus),
`mcl-280.465.txt`, `mcl-280.514.txt`, `mcl-280.518.txt`, `mcl-280.102.txt`,
`mcl-280.122.txt` (fetched 2026-12-31 from legislature.mi.gov, HTTP 200).
