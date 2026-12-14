# Sunset Speedway — what you got, and how to play it now

**Sunset Speedway** is a complete 3D racing game built with **Godot 4.8** and **Blender 4.5**:
you drive a **red Fiat X1/9** (player 1) around a floodlit oval speedway at dusk — the Florida
vibe of your reference photo: sunset sky, palm trees, grandstands, city skyline, and a big
infield wordmark — against **player 2, a green Fiat X1/9 driven by the game's AI**. Beat it over
2, 3 or 5 laps (3 by default). It is playable **today on both Android and iPhone** through the
included web build, and the full Godot project (with Android/iOS export presets already
configured) lets you build a native app on your own computer if you want one.

---

## How to play right now

The fast path is the **web build** in `output/webbuild/` — no installs, works in any modern
browser (Chrome on Android, Safari on iPhone):

1. **Play from your own computer (30 seconds):** run
   `python3 -m http.server 8093 --directory output/webbuild`
   in this project folder, then on your phone (same Wi-Fi) open
   `http://<computer's-IP>:8093/` in the browser.
2. Turn the phone **landscape**, tap **PLAY**, pick laps, race. Touch controls appear:
   ◀ ▶ steer (bottom-left), BRK + GAS (bottom-right), pause top-right.
3. **Or host it once:** zip the *contents* of `output/webbuild/` (so `index.html` is at the top
   level) and upload to itch.io / GitHub Pages / any static host, then open the URL on your
   phone. The build is single-threaded, so **no special server headers are needed**.

Full instructions, controls tables, troubleshooting and native-app steps:
**`output/How-to-Play-Android-iPhone.pdf`** (3 pages, opens anywhere).

## Key facts & numbers

- **Track:** ~1.15 km oval (1148.3 m lap), 14 m wide, 12° banked turns, 260 m straights,
  100 m turn radius — built parametrically in Blender, exported as a low-poly GLB (~80 draw calls).
- **Race:** countdown 3-2-1-GO, **2 / 3 / 5 laps** (3 default), results screen with race time,
  best lap and finishing position.
- **Cars:** Fiat X1/9 model **reused from project 2026-032** (Bertone wedge, 3969 mm long),
  recolored red (player) and green (AI) in Blender.
- **Web build:** 32 MB engine `.wasm` (compresses to ~9.6 MB ≈ 30% with gzip — Wi-Fi
  recommended; itch.io does not compress on the fly, GitHub Pages does).
- **Versions:** Godot **4.8.stable**, Blender **4.5.17 LTS**. App package `com.sunset.speedway`.
- **Verified:** the web build was served and loaded in a headless browser at desktop (1440×900)
  and phone-landscape (844×390) viewports — game renders, **zero console errors**.

## Assumptions & limits (honest)

- **No native APK/IPA was built here** — this machine has no Android SDK/JDK and no macOS/Xcode.
  The web build is the immediately playable path. Native builds are fully prepared: Android and
  iOS export presets are configured in the project; step-by-step instructions (SDK setup,
  keystore, Team ID, Xcode) are in `output/game/EXPORT-NOTES.md` and the PDF guide.
- The track is an **original oval in the style/vibe** of your reference photo (an aerial dusk
  shot of a Florida speedway), not an exact replica of its geometry.
- Single-player vs AI only — no multiplayer/networking.
- **No audio** by design (nothing to unlock, no autoplay issues on mobile browsers).
- The in-game dusk look is intentionally darker/moodier than the bright Blender preview renders.
- Some screenshots are documented test states: the results shot is a 1-lap fast-forward, and the
  web race screenshots show an idle player (the automated check never presses the gas).

## Every deliverable

Paths are relative to the project folder.

| File | What it is |
|---|---|
| `output/webbuild/` | **Playable HTML5 build** — 9 files: `index.html`, `index.js`, `index.wasm` (32 MB), `index.pck` (~1 MB), icons + audio worklets. Serve it and play. |
| `output/game/` | **Godot 4.8 project source** — scenes, GDScript (car controller, AI, race flow, HUD, touch controls), track/car GLBs, layout JSON, Web/Android/iOS export presets. |
| `output/game/EXPORT-NOTES.md` | How to build the native Android APK / iOS IPA on your own computer. |
| `output/How-to-Play-Android-iPhone.pdf` | The 3-page directions document (web play, controls, native builds, troubleshooting). |
| `output/How-to-Play.md` + `.html` | Editable sources of the guide. |
| `output/guide-img/` | The two figures embedded in the PDF (race view, phone touch controls). |
| `output/renders/` | 4 Blender preview renders: track aerial + side, red + green car. |
| `output/screenshots/` | 10 in-game screenshots: title, race start/chase, results, pause, phone viewport, web-build desktop/phone/race. |
| `output/blender/` | `track.blend` + `cars.blend` — the Blender scene sources. |
| `assets/track.glb`, `assets/car_p1_red.glb`, `assets/car_p2_green.glb` | Game-ready GLB exports (track 0.97 MB, cars 0.28 MB each). |
| `assets/track-layout.json` | Parametric track layout (centerline, banking, checkpoints, lap length) used by the game for lap counting and the AI racing line. |
| `scripts/` | Reproducible build pipeline: `build_track.py`, `build_cars.py` (Blender headless), render/verify/check scripts, `web_check.py` (browser verification). |

## Credit

The Fiat X1/9 3D model is reused from **project 2026-032** (`fiat-x1-9.blend/.glb`, verified
Bertone proportions). Everything else — track, cars' colors, game code, guide — was built for
this project.

*Delivered 2026-12-14. All files verified to exist and open; numbers cross-checked
(`notes/final-check.md`).*
