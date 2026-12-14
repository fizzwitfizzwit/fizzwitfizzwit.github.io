# RTX 3090 Local-LLM Benchmark Slide — Summary

**Source:** the attachment, an infographic / benchmark card titled *"RTX 3090 — a 24 GB card that runs 27B models fast"* (model: Qwen3.6-27B-MTP-IQ4_KS, via ik-llama.cpp). Everything below is the slide's own content; no independent verification was performed.

## What this is

The attachment is a single dark-themed benchmark card showing the local-LLM performance of a 27B-parameter model running entirely in VRAM on an NVIDIA RTX 3090 (24 GB).

## The headline claim

The card's thesis is that the RTX 3090 is the **lowest-cost 24 GB graphics card that holds a full 27B model** — weights, KV cache and a 200K-token context — entirely in VRAM. It backs this with two supporting claims: the 3090 has roughly **93% of an RTX 4090's memory bandwidth** (its subtitle calls it the "second-fastest memory bandwidth of any GeForce card ever"), and it therefore delivers near-4090 local-LLM generation speed for a fraction of the price.

## Measured numbers (as the slide reports them)

- **Generation speed:** **48–60 tok/s** on Qwen3.6-27B — explicitly labelled *measured* on this card.
- **Prefill (prompt processing):** **~1,250 tok/s** on a full 3.3K-token request.
- **Context:** **200K tokens** served entirely in VRAM — no offload to system RAM.
- **Peak VRAM:** **22.6 GB** of 24 GB used (weights + KV cache all on-card).

## How it compares

The card's premise: local-LLM generation speed is set by memory bandwidth, not raw compute, because the GPU streams every weight from VRAM once per token. Five cards are compared:

| GPU | VRAM | Bandwidth | Gen speed | Fits 27B @ 200K? |
|---|---|---|---|---|
| RTX 4090 | 24 GB | 1008 GB/s | ~54 tok/s (*estimated*) | YES (~2–3× the price) |
| **RTX 3090 (this card)** | 24 GB | 936 GB/s | **48–60 tok/s (*measured*)** | YES — "best $ / token" |
| RTX 3080 | 10 GB | 760 GB/s | — (won't load) | NO — 10 GB |
| RTX 4080 SUPER | 16 GB | 736 GB/s | ~39 tok/s (*estimated*) | PARTIAL |
| RTX 4060 Ti 16 GB | 16 GB | 288 GB/s | ~15 tok/s (*estimated*) | PARTIAL |

Only the 3090 figure is measured; the other cards' speeds are scaled from that baseline by rated bandwidth.

## Caveats the slide itself gives

The test setup is Qwen3.6-27B-MTP-IQ4_KS (16 GB) on ik-llama.cpp with two-stage speculative decoding, WSL2 / Docker, temperature 0.2, GPU at its stock 350 W cap ("headroom left on the table"), with the measured range spanning short chat → code → long-form. The slide notes that the other cards' figures are *estimates* derived from the 3090 baseline and assume the model fits, and that 16 GB cards need reduced context or system-RAM offload — which is slower still. It also claims the 3090 delivers roughly **3× the throughput of any 16 GB card**.

## Bottom line

The card argues that if you want to run a full 27B local model with long context, the RTX 3090 is the value pick: ~93% of RTX 4090 bandwidth, ~48–60 measured tok/s, and — in the slide's words — "the lowest-cost 24 GB card" for keeping weights, KV cache and 200K context entirely in VRAM.

---

*Assumptions: this summary reports the slide's claims as the slide's claims. No independent verification of the benchmark was done — all numbers, comparisons and caveats come from the slide itself. Where the slide labels a figure "estimated," that label is preserved here.*
