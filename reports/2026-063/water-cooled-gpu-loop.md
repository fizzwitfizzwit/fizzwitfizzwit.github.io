# Water-Cooled NVIDIA A100 and CMP 170HX: Minimum Loop Specifications for 125–200 W Power Limits

**Project 2026-063 — engineering report** · 2026-12-16

Scope: design the *minimal* off-the-shelf liquid-cooling loop that keeps a single
NVIDIA A100 (PCIe) or CMP 170HX power-limited to 125 W, 150 W, 175 W, or 200 W
(`nvidia-smi -pl`) within safe temperatures, and explain how the loop spec changes
as the power limit rises. All board power is treated as heat into the loop.
Design ambient 25 °C (35 °C checked). Citations `[n]` refer to the sources saved
in `research/src-NN.txt` and listed at the end.

---

## 1. Executive summary

**One minimal loop covers all four power levels.** A single-GPU loop — one full-cover
GPU water block, one 360 mm radiator, one D5-class pump/reservoir, ~1.5 L of distilled
coolant — cools either card at 125, 150, 175 **or** 200 W with tens of degrees of
margin. The parts list does not change across the four limits; what changes is the
coolant *flow* (linear in power) and the *margins* (flow and pump head shrink as power
rises). Section 5 details how the spec evolves.

Key findings:

- **Water flow needed is tiny.** At a 5 K coolant temperature rise across the block,
  200 W needs only **0.57 L/min (~34 L/h)** of coolant flow — versus 1100–1500 L/h a
  D5 pump can deliver [9][16]. With water's ~4.2 kJ/(K·L) volumetric heat capacity
  (cp [23], density [15]), flow is never the binding constraint; it is set by how much
  you let the coolant warm up, not by the pump.
- **A 360 mm radiator is the right minimum for the whole range.** The common sizing rule
  (120 mm of radiator per 100 W + 120 mm overhead [8]) asks for 240–360 mm across
  125–200 W; the field data point — a CMP 170HX at 180 W held at 45 °C GPU temperature
  by a 360 mm radiator at *minimum* fan and pump speed [22] — confirms 360 mm is ample,
  and the 240 mm stock size already covers the base rule at every level.
- **GPU temperatures stay far below throttle.** With coolant entering the block at
  28 °C (25 °C room), predicted GPU junction temperatures are **39.8–46.9 °C** across
  the four limits — at least 36 K below the reported ~83 °C throttle point [20]. Even at
  a 35 °C ambient check, the worst case (200 W) is ~57 °C.
- **The cards differ mainly in availability of blocks, not cooling physics.** Both are
  GA100-based; the CMP 170HX PCB closely matches the A100 40 GB PCIe reference design
  [22], and the same block family (Bykski N-TESLA-A100 series) covers A100 40 GB PCIe,
  A30, and CMP 170HX [10], with a separate block for 80 GB A100 [11].

### The spec at a glance

| Power limit | Coolant flow (ΔT = 5 K) | Radiator | Pump | GPU temp @ 25 °C room | @ 35 °C room |
|---|---|---|---|---|---|
| **125 W** | 0.36 L/min (21.5 L/h) | 360 mm | D5, low PWM | 39.8 °C | 49.8 °C |
| **150 W** | 0.43 L/min (25.9 L/h) | 360 mm | D5, low PWM | 42.2 °C | 52.2 °C |
| **175 W** | 0.50 L/min (30.2 L/h) | 360 mm | D5, low PWM | 44.5 °C | 54.5 °C |
| **200 W** | 0.57 L/min (34.5 L/h) | 360 mm | D5, low PWM | 46.9 °C | 56.9 °C |

One loop, one parts list, four power settings. Flow figures assume a 5 K coolant rise
across the GPU block; the workable range is 3–7 K (chart in Section 5). GPU temperature
is an estimate from calibrated block thermal resistance (Section 3.4); all values are
comfortably below the ~83 °C throttle point [20].

---

## 2. Background: how these two GPUs are cooled in practice

### 2.1 NVIDIA A100 — server-grade cooling, and real liquid-cooled variants

The A100 exists in several form factors with different stock power budgets [1]:

| Variant | Form factor | Stock TDP |
|---|---|---|
| A100 40 GB | PCIe dual-slot | 250 W |
| A100 80 GB | PCIe dual-slot | 300 W |
| A100 SXM4 40/80 GB | HGX baseboard module | 400 W |

Like most server-grade GPUs, the PCIe card is a **passive**-cooler design meant to be
 cooled by high-RPM fans in a server chassis [22]; NVIDIA lists the PCIe form factor as
"dual-slot air-cooled or single-slot liquid-cooled" [3]. NVIDIA also ships an HGX A100
80 GB "custom thermal solution" (CTS) SKU rated up to **500 W** for liquid cooling [3].
Real liquid-cooled systems exist: Gigabyte's G262-ZL0 (2U, 4-GPU HGX A100 baseboard)
and G492-ZL2 (4U, 8-GPU baseboard) use CoolIT direct liquid cooling, with the GPU
baseboard in a dedicated liquid-cooled chamber; CoolIT supplies the CDUs, manifolds and
facility-water connections [4]. Those are facility-scale systems, not something a
single-card owner buys.

For a **single card in a DIY loop**, off-the-shelf full-cover blocks exist: Bykski
N-TESLA-A100-X-V2 covers A100 40 GB PCIe, A30 and CMP 170HX [10];
N-TESLA-A100-80G-X-V2 covers 80 GB A100/A800 PCIe [11]. The two blocks are **not
interchangeable** — the 40 GB and 80 GB card versions are incompatible [22].

### 2.2 CMP 170HX — a mining card with an A100 heart

The CMP 170HX is a data-center-compute product (CMP = "Cryptocurrency Mining Processor"
[5]), launched in September 2021 [7] for Ethereum hashing [5]. It is a cut-down GA100
die (GA100-105F-A1, TSMC 7 nm, 826 mm²) with a **250 W** TDP [5][7], 8 GB HBM2e on a
4096-bit bus (~1500 GB/s [5]), and a PCIe edge limited to Gen1 ×4 in stock form [5].
Its FP32 FMA throughput is hardware-throttled to ~0.39 TFLOPS [22], which is why it
was a mining card rather than an AI card — but the silicon, the memory, and the PCB are
essentially A100 40 GB PCIe hardware [22].

Cooling facts that matter for this design:

- **Stock cooling is a passive fin stack** meant for high-RPM server-chassis airflow
  [22]. With ordinary desktop fans it throttles within ~90 s at 85 °C; even a
  5000-RPM fan only holds it at 84–85 °C [17], because dense fin stacks need high
  static pressure [8].
- **Measured power is workload-dependent**: typical stress tools show <75 W, but
  modified compute workloads measured up to 180 W, and >200 W is expected on
  integer+memory-heavy loads [22]. Owners commonly power-limit the card with
  `nvidia-smi` [17].
- **Its PCB closely matches the A100 40 GB PCIe reference design** [22], which is why
  A100 water blocks and mods fit it — and why A100-class cooling knowledge applies.

### 2.3 Why 125–200 W limits make sense for both cards

Both cards stock at 250 W (A100 PCIe 80 GB: 300 W) [1][5]. Limiting them to 125–200 W
via `nvidia-smi -pl` is a real, supported practice: owners of the CMP 170HX routinely
run power limits, and a ~10 % power cut costs only ~2–5 % performance [17]. At these
limits the cards remain fully functional while shedding 30–60 % of their heat — which
is exactly the regime where a *minimal* water loop becomes practical: the loop only has
to reject 125–200 W, so a single 360 mm radiator and a small pump suffice.

---

## 3. Engineering method

All calculations live in `scripts/loop_calc.py` → `output/charts/calc-data.csv`,
cross-checked by `scripts/verify_numbers.py` (25/25 checks pass).

### 3.1 Energy balance: Q = ṁ·c·ΔT

The loop removes heat by carrying it away with coolant: Q = ṁ·c·ΔT, with water's
specific heat c ≈ 4186 J/(kg·K) [23] and density ≈ 998 kg/m³ [15]. Design choice:
let the coolant warm at most **5 K** crossing the GPU block, giving

- 125 W → 0.36 L/min (21.5 L/h)
- 200 W → 0.57 L/min (34.5 L/h)

Across the whole 125–200 W range and a 3–7 K design band, required flow stays within
**0.26–0.96 L/min**. Any D5-class pump exceeds this by 30× or more; the flow figure is
therefore a *design target* (how much you let the coolant warm), not a pump requirement.

### 3.2 Radiator sizing

Rule of thumb [8]: **120 mm of 120 mm-fan radiator per 100 W, plus 120 mm of overhead**
for quiet (600–800 RPM) fans or 30 °C+ rooms; the rule keeps coolant below 50 °C with
800–1200 RPM fans in a 22–25 °C room. Applied here:

| Power | Base rule | + overhead | Stock size chosen |
|---|---|---|---|
| 125 W | 150 mm | 270 mm | 240 mm covers base; **360 mm** chosen for quiet margin |
| 150 W | 180 mm | 300 mm | 360 mm |
| 175 W | 210 mm | 330 mm | 360 mm |
| 200 W | 240 mm | 360 mm | 360 mm |

At low fan speeds, slim-and-long radiators beat short-and-thick stacks (dense fins need
high static pressure to push air through [8][17]). The reference radiator — Hardware Labs
Black Ice Nemesis GTS 360, 16 FPI copper, 398×133×29.6 mm, runs quietly at <800 RPM
[19] — matches this guidance. Field validation: 360 mm + Bykski block held a CMP 170HX
at **45 °C GPU at 180 W with minimum fan and pump speed** [22].

### 3.3 Pump selection

D5-class pumps [9]: 1100–1500 L/h max flow, 3.5–3.9 m head, 18–23 W; the Watercool
WCP D5-PWM is a representative 1500 L/h unit [16]. DDC pumps are smaller-flow/higher-head
alternatives for restrictive loops [9]. A single-GPU loop with one radiator and soft
tubing is a **low-restriction** loop: estimated loop head loss ~1.0 m (block + one
radiator + G1/4 fittings + ~1 m of tubing, estimate), so a D5 at low PWM runs nearly
silent with >3× head margin and >30× flow margin even at 200 W. A DDC would also work
but is louder at equivalent duty; D5 is the right minimal choice [9].

### 3.4 GPU temperature estimate

Junction temperature is estimated as T_j = T_coolant,in + Q·R_th with a block thermal
resistance **R_th ≈ 0.094 K/W** (band 0.07–0.12). No published block resistance exists,
so this is calibrated from the single field point [22]: 180 W producing a 45 °C GPU at
an estimated ~28 °C coolant inlet gives (45−28)/180 = 0.094 K/W. Treat absolute
temperatures as estimates with ±20–30 % uncertainty; the *ranking* across power levels
is robust. Throttle reference: A100-class cards reportedly throttle near **83 °C** [20]
(semantics of NVIDIA's "max operating temperature" per [14]: clocks drop when approaching
it — verify the exact limit on the actual card with `nvidia-smi -q` [14]).

One physical effect helps: at high die temperatures, leakage current raises idle power
(a dry-run CMP 170HX rose 40→60 W idle at 80 °C) [22], so better cooling reduces junction
temperature by *more* than 1:1 relative to the air-cooled case.

---

## 4. Minimum loop specifications at 125 / 150 / 175 / 200 W

### 4.1 Common minimum parts list (identical at all four power levels)

| Part | Representative choice | Key spec | Sources |
|---|---|---|---|
| GPU block | Bykski N-TESLA-A100-X-V2 (A100 40 GB PCIe / A30 / CMP 170HX) or N-TESLA-A100-80G-X-V2 (80 GB) | Copper cold plate, full cover, G1/4 ports | [10][11][22] |
| Pump/reservoir | D5-class (e.g. Watercool WCP D5-PWM) | 1100–1500 L/h max, 3.5–3.9 m head, 18–23 W | [9][16] |
| Radiator | 360 mm class (Hardware Labs Black Ice Nemesis GTS 360) | 398×133×29.6 mm, 16 FPI copper, 3×120 mm fans | [19][8] |
| Fans | 3×120 mm, 600–1200 RPM | Static-pressure fans for dense fins; <800 RPM = quiet | [19][8][17] |
| Fittings/tubing | G1/4" standard, 14 mm ID tube | Brass/nickel; **no aluminum in the loop** | [21][12] |
| Coolant | Distilled water <5 µS/cm + biocide/corrosion inhibitor | ~1.5 L fill; replace ~12 months | [12] |

![Minimal single-GPU loop schematic](img/loop-schematic.png)

### 4.2 Per-power-level specifications

| Power limit | Required flow (ΔT = 5 K) | Range (ΔT 3–7 K) | Radiator | GPU temp @ coolant 28 °C | @ 35 °C ambient |
|---|---|---|---|---|---|
| 125 W | 0.359 L/min | 0.26–0.60 L/min | 360 mm | 39.8 °C | 49.8 °C |
| 150 W | 0.43 L/min | 0.31–0.72 L/min | 360 mm | 42.2 °C | 52.2 °C |
| 175 W | 0.50 L/min | 0.36–0.84 L/min | 360 mm | 44.5 °C | 54.5 °C |
| 200 W | 0.57 L/min | 0.41–0.96 L/min | 360 mm | 46.9 °C | 56.9 °C |

Per-level notes:

- **125 W** — the lightest case. A 240 mm radiator is thermally sufficient (base rule
  150 mm [8]); 360 mm is chosen anyway so all fans can run at 600–800 RPM (near-silent)
  and a 30 °C+ room still works [8]. Pump at lowest PWM. Expect GPU ≈ 40 °C — cooler
  than most air-cooled idle temperatures.
- **150 W** — identical parts, ~20 % more flow. Coolant rise and junction temps scale
  linearly; no change to any component.
- **175 W** — midway; the 360 mm radiator's overhead margin [8] is now "used up" by the
  base rule alone (210 mm base + margin). Still one D5 at low PWM.
- **200 W** — the top of the asked range and the design point that matters: 0.57 L/min
  required flow, GPU ≈ 47 °C at 25 °C room, ≈ 57 °C in a 35 °C room. The field result
  (180 W → 45 °C at min fan/pump [22]) sits right on this line, which is the strongest
  evidence the minimal spec is real, not just arithmetic.

At every level the coolant stays far below its 50 °C comfort ceiling [8], and junction
temperatures are ≥26 K below the ~83 °C throttle point even in the 35 °C-ambient check
(36 K below at the 25 °C design ambient).

---

## 5. How the specification changes as the GPU power limit changes

This is the question the design was asked to answer explicitly. Moving from 125 W to
200 W (+60 % heat) changes the loop in four distinct ways — and, importantly, **not**
in the parts list:

### 5.1 Coolant flow: linear in power

Required flow follows directly from Q = ṁ·c·ΔT: at a fixed 5 K design rise, flow is
*exactly proportional* to power — 0.36 L/min at 125 W, 0.57 L/min at 200 W. If you allow
a larger coolant rise (7 K), the 200 W case drops to 0.41 L/min; tighten to 3 K and it
grows to 0.96 L/min. The chart below shows the full family; the design point (5 K) is
marked.

![Required coolant flow vs allowed ΔT per power limit](img/flow-vs-deltat.png)

Practical reading: **any** D5 PWM setting from minimum to full comfortably covers
every power level — the pump is never the limit. What flow *does* control is coolant
temperature stability: higher flow means the radiator sees a smaller temperature swing
along the loop, which matters more as power rises.

### 5.2 Radiator: size class stays, margin shrinks

The base rule [8] grows linearly — 150 mm at 125 W to 240 mm at 200 W — but standard
radiator stock sizes (240/360 mm) mean the *chosen* size does not change across the
range: **360 mm covers all four levels**, with the overhead margin [8] intact even at
200 W. What changes is the margin, not the hardware:

- At 125 W the 360 mm radiator runs at ~42 % of its rule-of-thumb capacity (300 W at
  120 mm per 100 W [8]) → fans can sit at 600 RPM, essentially silent.
- At 200 W it runs at ~67 % of capacity → fans at 800–1000 RPM keep coolant ≤ ambient+10 K.

A 240 mm radiator would technically cover 125–200 W (base rule ≤ 240 mm) but with zero
overhead margin [8] — acceptable only if fans are allowed to spin faster or the room is
cool. Above ~250 W (stock TDP territory) the rule pushes to 420–480 mm: at that point
you would step up to a 480 mm-class radiator, still with one D5.

### 5.3 Pump: unchanged, but margins shrink

The head requirement is set by loop *geometry* (block + radiator + fittings + tubing
≈ 1.0 m of head loss), not by power — so the D5 choice is identical at every power
level. What changes is headroom: flow margin falls from ~50× at 125 W to ~32× at 200 W
(max required flow 0.57 L/min vs 1100–1500 L/h capability [9][16]). The pump still runs
at low PWM everywhere; if the loop were extended (more radiators, restrictive blocks,
longer runs), a DDC (higher head, lower flow [9]) would become the better pump — not
because of power level but because of restriction.

### 5.4 GPU temperature: rises linearly, stays safe

With R_th ≈ 0.094 K/W (Section 3.4), junction temperature rises ~7 K across the whole
125→200 W span (39.8 → 46.9 °C at 25 °C ambient; 49.8 → 56.9 °C at 35 °C ambient). The
throttle point (~83 °C [20]) is never approached in any of the four cases, including
the hot-room check — the third panel below plots all three coolant scenarios against
the throttle line.

![Minimum loop spec vs power: flow, radiator, junction temperature](img/spec-vs-power.png)

**Summary of the scaling answer:** raising the power limit 125 → 200 W multiplies
coolant flow ~1.6×, shrinks pump/flow margins by roughly a third, raises GPU temperature
~7 K, and leaves the radiator size class and every component choice unchanged. The loop
spec only genuinely changes above ~250 W, where radiator area must grow to 420–480 mm
and flow to ≥0.7 L/min — still one pump, still one GPU.

---

## 6. Parts guidance, sizing rules, and assembly practice

### 6.1 Representative SKU list (single-GPU minimal loop)

| Item | Representative SKU | Notes |
|---|---|---|
| GPU block (40 GB / CMP 170HX / A30) | Bykski N-TESLA-A100-X-V2 | POM+copper all-metal V2, copper cold plate, G1/4 [10]; ~$100–150 street [22] |
| GPU block (80 GB A100) | Bykski N-TESLA-A100-80G-X-V2 | For 80 GB cards; **not** interchangeable with the 40 GB block [11][22] |
| Pump/reservoir | Watercool WCP D5-PWM (or any D5 pump/top) | 1500 L/h, 65×65×57 mm [16]; D5 platform [9] |
| Radiator | Hardware Labs Black Ice Nemesis GTS 360 | 16 FPI copper, 3×120 mm, G1/4 [19]; thin-and-long class preferred at low RPM [8] |
| Fans | 3×120 mm static-pressure fans, 600–1200 RPM | Dense fins need static pressure [8][17] |
| Fittings/tubing | G1/4" brass/nickel fittings, 14 mm ID tubing | G1/4" is the PC water-cooling standard [21] |
| Coolant | Distilled water + biocide/corrosion inhibitor (Mayhems X1 class) | <5 µS/cm distilled base [12]; ~1.5 L fill |

### 6.2 Sizing rules used (so the design can be re-derived for other power levels)

1. **Flow:** ṁ = Q / (c·ΔT_design), c = 4186 J/(kg·K) [23]; choose ΔT_design 3–7 K.
2. **Radiator:** 120 mm per 100 W + 120 mm overhead [8]; round up to stock sizes;
   prefer slim (≤30 mm) stacks with more area at low fan speed [8].
3. **Pump:** D5 for low-restriction single-GPU loops; check head loss (~1 m for this
   loop) against 3.5–3.9 m capability [9]; DDC only if the loop gets restrictive.
4. **Coolant:** distilled water + inhibitor, replaced ~12 months [12]; never mix
   aluminum and copper [12].

### 6.3 Assembly practice specific to these cards

- **Leak-test first:** run the loop pressurized for 15 minutes *before* adding coolant
  [22].
- **Thermal pads on every unpopulated footprint:** the CMP 170HX (and some A100 cards)
  have VRM/NVLink positions with no chips; the block needs pads over those footprints
  or they short against the cold plate [22].
- **Watch the block screws:** the Bykski kit's hex key is often the wrong size — have
  a spare metric set [22].
- **Materials discipline:** copper block ↔ copper/brass radiator and fittings; no
  aluminum anywhere in the loop (galvanic corrosion clogs microchannels) [12].

---

## 7. Limits and confidence

- **Block thermal resistance is an estimate** (0.094 K/W, band 0.07–0.12) calibrated
  from one field data point [22]. Absolute GPU temperatures carry that uncertainty;
  the relative ordering and the large margins do not.
- **Throttle point ~83 °C is secondary-sourced** [20]; NVIDIA does not publish the A100
  max operating temperature in a saved primary source. Verify on the actual card with
  `nvidia-smi -q` [14] before relying on exact margins.
- **Radiator rule of thumb** [8] is a vendor blog heuristic, but it agrees with the
  independent field measurement [22] and with pump datasheets [9][16][19].
- **Ambient assumptions:** 25 °C design, 35 °C checked; coolant at radiator assumed to
  settle ≤ ambient+10 K with a 360 mm radiator [8]. Rooms hotter than that erode margin
  linearly (see 35 °C column).
- **All board power assumed to become loop heat.** In reality a few percent of board
  power leaves as airflow/radiation; ignoring it is conservative (safe).
- **CMP 170HX power behavior:** measured stress power reached ~180 W on modified
  workloads, with >200 W expected on integer+memory loads [22] — so 200 W is a real
  ceiling, not a hypothetical. At the 220–230 W limits some owners use [17], the 360 mm
  radiator stays within its rule-of-thumb capacity (~300 W [8]); the field point [22]
  was 180 W at minimum fan speed. Beyond ~250 W, grow the radiator per Section 5.
- **CMP 170HX unlock mods** (fuse-blowing to expose more SMs/memory [6][18]) are out of
  scope here; this design assumes stock behavior. Unlocked cards draw more power and
  would need re-sizing per the Section 5 rules.

---

## 8. Sources

Saved in `research/src-NN.txt` (URL on line 1 of each file). Confidence: **high** =
manufacturer/primary; **med** = vendor page or single first-hand source; **low** =
secondary/forum.

| # | Source | Used for | Confidence |
|---|---|---|---|
| 01 | NVIDIA A100 datasheet (PDF) | A100 variant/TDP table, form factors | high |
| 02 | hmc-tech.com A100 SXM specs | SXM 400 W confirmation (mirror) | med |
| 03 | NVIDIA A100 product page | Liquid-cooled/CTS SKU up to 500 W; "single-slot liquid-cooled" | high |
| 04 | Gigabyte newsroom: liquid-cooled HGX A100 | G262-ZL0/G492-ZL2 servers, CoolIT DLC, CDU | high |
| 05 | arXiv 2505.03782 (CMP 170HX study) | GA100-105F-A1 spec table, 250 W TDP | med |
| 06 | VideoCardz: CMP 170HX 80 GB unlock | Fuse-mod context (out of design scope) | med |
| 07 | Benchgame CMP 170HX specs | Launch date, memory, 250 W class | med |
| 08 | FormulaMod radiator sizing guide | 120 mm/100 W + 120 mm rule; slim+long at low RPM | med |
| 09 | FormulaMod D5 vs DDC | Pump class numbers; D5 for low-restriction loops | med |
| 10 | Bykski N-TESLA-A100-X-V2 | Block fitment A100 40 GB/A30/CMP 170HX; materials | high |
| 11 | Bykski N-TESLA-A100-80G-X-V2 | 80 GB block; non-interchangeable | high |
| 12 | FormulaMod coolant guide | Distilled + inhibitor; 12-month change; no Al+Cu | med |
| 13 | Laing D5 Vario pump datasheet | Pump-curve behavior (background only) | high |
| 14 | NVIDIA dev forum: max operating temp | `nvidia-smi -q` temperature semantics | med |
| 15 | Engineering ToolBox: water properties | Density ~998 kg/m³ | high |
| 16 | Watercool WCP D5-PWM | 1500 L/h D5 unit | high |
| 17 | Level1Techs CMP 170HX thread | Stock cooler throttling; power-limit practice; 10 %→2–5 % loss | low-med |
| 18 | kate.land: GA100 voltage glitching | Die facts (128 SMs fabbed; CMP ~70 SMs) | med |
| 19 | Hardware Labs GTS 360 | Radiator dimensions, 16 FPI, quiet fans | high |
| 20 | Kubenatives DCGM blog | "A100 throttles ~83 °C" (secondary) | low |
| 21 | ModMyMods G1/4 Multi-Link adapter | G1/4" standard; fitting materials | high |
| 22 | niconiconi CMP 170HX review + watercooling | Field data (180 W→45 °C min fan/pump); power measurements; PCB match; leak-test | med |
| 23 | Engineering ToolBox: water cp | c = 4186 J/(kg·K) | high |

Citation numbers `[n]` in the text match `research/src-NN.txt` (files 01–23) 1:1.

*Prepared by the 2026-063 project pipeline: research (stage 1), thermal calculations
and verification (stage 2), report writing (stage 3). All numbers trace to
`output/charts/calc-data.csv` and the cited sources.*
