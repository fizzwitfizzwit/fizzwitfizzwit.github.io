# Project 2026-031 — Solar permits in Michigan & Royal Oak: what you got

Research report + setup guide on the exact line between solar setups that need permits
(Michigan + City of Royal Oak) and those that don't, applied to your scenario:
portable panel outside → OUPES Mega 5 in the basement → computer. **Not legal advice** —
call Royal Oak Building Inspection (248-246-3210) and run the Section 7 question script first.

## The permit line, in brief

- **Michigan has no solar-specific permit law.** The line is about *hard-wiring*, not solar:
  cord-and-plug portable gear on ordinary outlets needs no permit; hard-wired or building-attached
  installs do (MRC 2015 R105; Electrical Code Part 8).
- **Your baseline setup needs no permit**: portable panel on a stand/window outside →
  Anderson cable in → Mega 5 in the basement → computer plugged into the station.
  Nothing hard-wired, nothing bolted to the house, no grid tie.
- **The moment you** drill through a wall, bolt the panel/mount to the house or roof, or run
  permanent conductors — the permit conversation begins.
- **Zoning is separate** (Royal Oak §770-54): ground arrays ≤800 sq ft, ≤20 ft, no front yard,
  6-ft fence/screening, nothing on the front facade. Window/balcony placement is not addressed
  in the ordinance text — ask the city.
- **Utility interconnection rules don't apply** to a fully off-grid system.

## Key numbers (one 240 W panel, Royal Oak)

- Battery: 5,040 Wh LiFePO4 → **4,284 Wh usable** (Oupes' 0.85 formula).
- December harvest, one 240 W panel: **329 Wh/day** (NREL) to **227 Wh/day** (conservative
  ERA5); July: **1,109 Wh/day**. Winter is the real constraint, not permits.
- Laptop only (50 W × 6 h): covered ~110%/76% by Dec sun; **86 h runtime**; 14 days of no sun.
- Laptop + monitor / office desktop / gaming desktop: 68 h / 36 h / 11 h runtime; December sun
  covers 65%, 47%, 22% (NREL) — cover a laptop+monitor with 2 panels, an office desktop with 3,
  a gaming desktop needs ~5 panels and still leans on the battery.
- Station solar cap is 2,100 W — never the constraint; sun hours are.

## Assumptions & caveats

- **A1–A7** (report §0): "Mega 5" = OUPES Mega 5 (5,040 Wh); Royal Oak home with basement window
  access; portable/temporary, not roof-mounted; no grid tie/backfeed; not legal advice; code
  status as of Dec 2026; no HOA assumed (if you have one, its rules still apply).
- **Known unverified items:** §770-54's 20 ft vs §770-22's 13 ft accessory-height tension
  (§770-54 appears to control — UNVERIFIED, confirm with the city); ordinance text read via
  2016–2024 archive snapshots (ecode360 blocks automated reads); a zoning rewrite was pending
  Sept 2026 — re-verify before building. The Mega 5 is listed EOL/sold-out at oupes.com.
- Charge the station only above freezing (32–104 °F working range); clear snow off the panel.

## Files

- `report.pdf` — 14-page report (start here; §1 = the line in bullets, §7 = the call script).
- `report.md` / `report.html` — same report as Markdown / print-ready HTML.
- `setup-guide.md` — one-page quick guide: the rule, setup steps, shopping checklist, call script.
- `system-diagram.png` / `.svg` — Figure 2: outside panel → cable entry → basement station → computer.
- `permit-flowchart.png` / `.svg` — Figure 1: permit decision flowchart for your setup.
- `report-v1.md` — pre-fact-check draft (kept for audit trail; 10 claims were corrected in the final).

Sources: everything cited to `research/src-*` files; fact-check log in `notes/factcheck-log.md`
(62 claims checked, all corrections applied), visual review in `notes/visual-review.md` (all pages PASS).