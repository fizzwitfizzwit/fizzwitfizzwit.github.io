# Fiat X1/9 — data · 3D model · street scene · renders · clip

Everything the owner asked for, in formats that open anywhere. **Read `x1-9-data.pdf` first** (the
verified data package), then look at the renders and the 2-second clip.

## What was made

1. **Data package** — history, every variant, full specs, dimensions, production numbers, known
   source discrepancies. Cited to saved web sources, fact-checked claim by claim
   (`x1-9-data.pdf` / `.md` + machine-readable `data/specs.csv`, 90 rows).
2. **3D model** — exterior of the X1/9 built from script in Blender: lofted body surfaces first,
   then details (mirrors, lights, bumpers, trim, badges, glass, wipers, exhaust), real materials.
   **Measured against published dimensions: within 1 mm** (L 3968.9 vs 3969 · W 1570.0 vs 1570,
   mirrors excluded · H 1180.0 vs 1180 · wheelbase 2202 vs 2202). Files: `model/fiat-x1-9.blend`
   (working source, 38 meshes) and `model/fiat-x1-9.glb` (opens in any 3D viewer/browser).
3. **Orthographic diagrams** — side / front / top / rear views rendered from the finished model,
   labelled with the published dimensions (`diagrams/*.png`, combined `diagrams.pdf`).
4. **1972 Italian street scene + photorealistic stills** — Cycles renders of the car on a
   Mediterranean small-city street, front and rear, 720p (`render-front-720p.png`,
   `render-rear-720p.png`), materials/lighting/shadows tuned over several passes.
5. **2-second clip** — the car drives past and the camera pans to follow it
   (`x1-9-drive.mp4`, H.264/yuv420p, 1280×720, 24 fps — opens on any phone).

## Key findings (sources in `x1-9-data.pdf`)

- Unveiled 1972 (Turin), Bertone-designed; production 1972–1989: ~140,500 built by Fiat
  (1972–82) + ~19,500 by Bertone (1982–89); ~⅔ of ~160,000 sold in the USA. *(Wikipedia; conceptcarz)*
- Dimensions: wheelbase 2202 mm · width 1570 mm · length 3830 mm (1972–78) / 3969 mm US
  (1979–89) · height 1170/1180 mm. *(Wikipedia; ultimatespecs; drawingdatabase)*
- Engines: 1290 cc · 75 PS · 4-speed (1972–78); 1498 cc · 85 PS · 5-speed (1979–89);
  top speed 170 / 185 km/h. *(Wikipedia; conceptcarz; ultimatespecs)*
- The modelled body matches those published figures within 1 mm (checks in `notes/`).

## Assumptions (recorded, not asked)

- **A1** "Fiat X1/9" = the classic 124-series body (1972–1989, essentially unchanged); the
  1972 street scene sets the era to the car's launch (unveiled Nov 1972).
- **A2** "Orthographic diagrams" = both collected published drawings (cited in the data package)
  and our own model-consistent ortho sheets.
- **A3** Exterior only (as asked): no interior, engine bay or drivetrain; wheels modelled.
- **A4** 720p = 1280×720; clip = 24 fps, 48 frames, MP4/H.264.
- **A5** 1 mm check applies to length/width/height/wheelbase of the body (mirrors excluded —
  published width excludes them; with mirrors the car is 1820 mm wide).
- **A6** No owner files were supplied; all references from the web, saved and cited.
- **A7** Left-hand drive (Italian-market default).
- **A8** Street scene = Italian small-city street, 1972-era buildings and props, no modern elements.

## Limits

- Model is a faithful stylised exterior: simple hubcap discs, slab-style bumper blades, slightly
  uniform paint in flat light (logged in `notes/visual-review.md`; changing them risks the 1 mm
  envelope).
- Dimensions come from published sources; disagreeing sources (launch date, EPA mpg, US power
  ratings) are recorded in the data package rather than hidden.
- Diagrams are 1280×790: the 1280×720 ortho render plus a 70 px caption band (the only size
  deviation; renders and video are exactly 1280×720).
- No OBJ export — GLB is the universal 3D format; `.blend` is the working source.

## Every file here

| File | What it is |
|---|---|
| `x1-9-data.pdf` | verified data package — read this first |
| `x1-9-data.md` | same content as Markdown |
| `data/specs.csv` | 90-row machine-readable specs (variant, year, spec, value, unit, source) |
| `diagrams/x1-9-ortho-side.png` | orthographic side view (model-consistent) |
| `diagrams/x1-9-ortho-front.png` | orthographic front view |
| `diagrams/x1-9-ortho-top.png` | orthographic top/plan view |
| `diagrams/x1-9-ortho-rear.png` | orthographic rear view |
| `diagrams.pdf` | the four diagrams combined (4 pages) |
| `model/fiat-x1-9.blend` | car model, working source (BODY + DETAILS, materials) |
| `model/fiat-x1-9.glb` | car model, universal format (any 3D viewer / browser) |
| `render-front-720p.png` | photorealistic front view, 1280×720 |
| `render-rear-720p.png` | photorealistic rear view, 1280×720 |
| `x1-9-drive.mp4` | 2 s drive-by with camera pan, 1280×720 H.264 |
| `x1-9-data.html`, `print.css` | source files behind the PDF |

Sources and scripts kept next to the outputs: `research/` (saved pages, images, spec JSON),
`scripts/` (model build, scene, renders, animation, verification), `model/geometry.json` +
`model/street-scene-tuned.blend` (the street scene used for the renders), `notes/` (fact-check,
dimension checks, visual review log).
