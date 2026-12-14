# Visualization guide — clear graphs, stunning visuals

Two jobs: charts that are **clear** (the point lands in 3 seconds, no caption
needed) and **stunning** (report-grade visuals that draw and keep attention).
Both come from discipline, not decoration.

## Chart design rules

1. **One message per chart.** Title states the finding, not the topic ("Unemployment
   fell below 4% and stayed there", not "Unemployment Rate"). Left-aligned bold title.
2. **Colorblind-safe palette.** Use `chart_style.PALETTE` (Okabe-Ito based: steel
   blue primary, gray context, ONE warm orange accent); `cycle` is safe for
   deuteranopia/protanopia/tritanopia. Never encode meaning by color alone.
3. **Direct labeling over legends.** ≤2 series: label lines at their end
   (`annotate_value()`); legends cost the reader a lookup. Legends only for 3+
   series, frameless.
4. **Annotate key events.** Recessions (thin gray `axvspan` + short label), policy
   dates, shocks — annotation turns a plot into an explanation. Keep annotations
   inside the axes and off the data; then look.
5. **No chartjunk.** Light horizontal gridlines UNDER data (`axes.axisbelow`), no
   top/right spines, no 3D, no gradients/shadows, no default matplotlib blue.
   Zero baseline for bars/magnitude comparisons; truncated axes only for
   rate/index lines — and say so.
6. **Small multiples for comparisons.** Same scale, same palette, one panel per
   entity beats one tangled multi-line chart:
   `plt.subplots(nrows, ncols, sharey=True)` + a loop.
7. **Units and vintages on the axis.** Label units (percent, USD bn, persons) and
   the observation window; note data vintage when it matters ("ACS 2019-2023 5-yr").
8. **Citation line under every chart.** `source_note(ax, "Source: BLS LNS14000000,
   fetched 2026-12-12; data/unrate.csv")` — gray, small, bottom-left. A chart
   without a source line is not deliverable.
9. **Save through `save_fig()`** (dpi=200, tight bbox; PNG/SVG/PDF by extension),
   then LOOK at the PNG — clipped labels and overlapping annotations are the
   usual defects.

Template: `../scripts/chart_style.py` docstring; the full fetch→chart loop runs
end-to-end in `../tests/test.sh`.

## Report pipeline: HTML → PDF

1. **Author HTML with print CSS:**
   ```css
   @page { size: letter; margin: 0.55in 0.7in; }
   body { font: 10.5pt/1.35 Georgia, serif; }
   table { border-collapse: collapse; width: 100%; font-size: 9pt; }
   .note, tr, h2, h3 { break-inside: avoid; }
   h2 { break-after: avoid; }
   .page-break { break-before: page; }
   ```
   Overflowing the page budget? Tighten font (10.5→10pt)/line-height before
   cutting content. Every figure: `<img>` + a `<p class="note">` source line.
2. **Render.** With the `html-to-pdf-memo` skill:
   `python3 <skill>/scripts/render-pdf.py input.html output.pdf "Report Title"`
   (Playwright Chromium, clean "Title · Page X of Y" footer, no URL header).
   Fallback: `chromium-headless --headless --no-pdf-header-footer --print-to-pdf=output.pdf input.html`
   (on Chrome for Testing 159 that flag is `--no-pdf-header-footer`;
   `--print-to-pdf-no-header` is a no-op — verify via `pdftotext`).
3. **Verify mechanically:** `pdfinfo output.pdf | grep Pages` and
   `pdftotext output.pdf - | grep -c "expected phrase"`.
4. **Verify visually:** `pdftoppm -png -r 80 output.pdf page` and look at every
   page — a PDF that opens is not proof it looks right. Fix orphans/overflow/
   clipped figures; re-render.
5. **Numbers agree everywhere.** Check each key figure appears identically in
   chart, data CSV and report text (`cited-data-charts` skill's `check_numbers.py`
   pattern). When a number changes: fix the data file FIRST, re-render charts,
   then update text.
