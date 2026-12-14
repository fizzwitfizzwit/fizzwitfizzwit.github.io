# Does the media withhold information about shooters who are not white males?

**Short answer: no withholding trend was found.** This 93-case study of U.S. mass shootings (2012–2025) and 33-case media-timing sub-study (198 cells, 99.5% verified against saved sources) found that national media reported shooter name and gender in 100% of sampled cases for every group, and **zero** of the 83 attribute cells whose information was available to report were left unreported.

## The three questions

- **RQ1 — Is there a trend of withholding about non-white-male shooters?** No. Name/gender: 100% reported for every group (medians ~2–22 h). Unreported attributes (manifesto, race, religion, sexuality) track *availability* — police or the shooter never released the material — not withholding, symmetrically across groups (manifesto publicly known: 6.8% white-male vs 6.2% non-white-male, Fisher p=1.000). One asymmetry runs in reverse: religion was reported only where a document/statement existed — only in non-white-male/other cases (4 cells; never a white-male case).
- **RQ2 — Correlation between "not white male" and release delay?** None significant. Pooled Spearman ρ=−0.011 (n=197). By attribute: identity ρ=+0.21 (p=0.25), gender ρ=−0.04 (p=0.84), manifesto ρ=+0.20 (p=0.27), race ρ=+0.07 (p=0.72). The one moderate coefficient (religion ρ=−0.32, p=0.07) points the opposite way.
- **RQ3 — Why do the patterns exist?** Structural factors: police release order, verification norms, no-glorification policies aimed at ideology rather than identity. Of 13 surveyed claims (10 conspiracy-family), **none fully aligns**; the two that fully align are structural explanations.

## Assumptions and limits

- Corpus window 2012–2025 (era when timestamps/archive captures are reconstructable); ≥4 shot or killed, excluding the shooter.
- **National media only** — local-outlet behavior is not measured.
- 1 of 198 timing cells unverifiable; some outlets block automated retrieval (AP/NYT/NPR), so a "never" cell means "not in the saved record," not absolute proof.
- Small-n groups: female shooters n=2 (descriptive only); religion/manifesto cells ≤6 per group.
- Framing and coverage-volume asymmetries from the literature are *not* measured here.

## Files

- `report.pdf` — the full report.
- `report.html` — same report as HTML.
- `cases.csv` — 93-case coded dataset (attributes, group codes, source URLs).
- `timing.csv` — 198-row timing sub-study (availability, first-report hours, evidence per case × attribute).
- `charts/delay-by-group.png` — release-delay distributions by group.
- `charts/completeness-by-group.png` — attribute-known rates by group.
- `charts/manifesto-handling.png` — manifesto availability/handling by group.

All numbers reproducible via `scripts/analysis.py`; every claim cites a saved source in `research/`.
