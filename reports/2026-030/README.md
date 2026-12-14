# What was made

You sent a benchmark slide ("RTX 3090 — a 24 GB card that runs 27B models fast").
This package is a faithful, fact-checked summary of what the slide says — its claims,
key numbers, comparisons and caveats — as a readable text file and a one-page PDF.

## Key content

- The slide's thesis: the RTX 3090 is the lowest-cost 24 GB card that holds a full
  27B model (Qwen3.6-27B) entirely in VRAM — weights, KV cache and 200K context.
- Headline numbers (all from the slide): **48–60 tok/s** generation (measured),
  **~1,250 tok/s** prefill, **200K** context all in VRAM, **22.6 GB** peak VRAM.
- It compares five GPUs: the 3090 (936 GB/s) has ~93% of the 4090's bandwidth
  (1008 GB/s), and claims ~3× the throughput of any 16 GB card.
- Bottom line: if you want a full 27B local model with long context, the 3090 is
  the slide's value pick.

## Assumptions and limits

- The summary reports the **slide's own claims**; no independent re-benchmarking or
  external research was done.
- Figures the slide labels *measured* vs *estimated* are kept with their labels.
- Every number in the summary was fact-checked against zoomed crops of the slide
  (33 checks, 0 mismatches — see `notes/factcheck.md`).

## Files

- `summary.pdf` — the summary as a clean one-page PDF (start here).
- `summary.md` — the same summary in Markdown (easy to quote from).
- `summary.html` — the HTML the PDF was printed from.
