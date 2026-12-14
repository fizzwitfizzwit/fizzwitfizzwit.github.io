# Sunset Speedway — How to Play on Android & iPhone

## What you got

A complete 3D racing game, **Sunset Speedway**, built with Godot 4.8 and Blender assets: you drive the **red Fiat X1/9** around a floodlit dusk oval speedway (the Florida look from your reference photo — sunset sky, palm trees, grandstands, city skyline) against **player 2, the green car driven by the game's AI**. You get two things in this delivery: the **web build** (`output/webbuild/`), which runs right now in the browser of any Android or iPhone, and the **full Godot project** (`output/game/`) with export presets already configured, so you can build a native Android APK or iOS app on your own computer if you want a permanent install. The web build is the fast path — no installs, no developer accounts — and it is verified working at phone-screen size.

---

## Play now on Android & iPhone (web build)

The web build in `output/webbuild/` is a **single-threaded** HTML5 export, so it needs **no special server headers** (no COOP/COEP/SharedArrayBuffer setup) — any ordinary static host works, including iPhone Safari.

### Option A — quick play on your own Wi-Fi (no internet needed)

1. On a computer that has the project folder, from the project root run:
   `python3 -m http.server 8093 --directory output/webbuild`
2. On your Android or iPhone (same Wi-Fi network), open the browser and go to
   `http://<computer's-IP-address>:8093/` (e.g. `http://192.168.1.20:8093/`).
3. Turn the phone **landscape**, tap **PLAY**, pick laps (2 / 3 / **5** — 3 is the default), and race.

### Option B — host it once, play anywhere

1. Zip the **contents** of `output/webbuild/` so `index.html` is at the top level of the zip.
2. Upload to any static host: **itch.io** (zip it with `index.html` at the top level and upload as an HTML project), **GitHub Pages**, or any ordinary static host.
3. Open the URL on your phone in **Chrome (Android)** or **Safari (iPhone)** and tap PLAY.

Notes for hosting:

- The download is about **32 MB** the first time (the engine `.wasm`); enable gzip/brotli on your host — it compresses to roughly a quarter to a third of that. Wi-Fi recommended. Note: **itch.io does not compress on the fly**, so there the full ~32 MB is downloaded; GitHub Pages gzip-compresses automatically.
- Any normal static host serves `.wasm` correctly; nothing else is required.

### Optional: make it feel like a real app

In the Web export preset, **Progressive Web App** options can be enabled, then on the phone use the browser's **"Add to Home Screen"**. That gives a fullscreen, icon-launched experience — and after the first load it can play offline.

### Screens

- Desktop / landscape race view (HUD: speed, timer, position, lap counter, pause):

  ![Race chase view — red car vs green AI on the dusk oval](guide-img/race-chase.png)

- Phone landscape with the touch controls visible (◀ ▶ bottom-left, BRK + GAS bottom-right):

  ![Phone landscape view with touch controls](guide-img/phone-viewport.png)

---

## Controls

**On a phone (touch)** — four on-screen buttons, multitouch safe (steer while braking):

| Button | Where | What it does |
|---|---|---|
| ◀ / ▶ | bottom-left pair | steer left / right |
| BRK | bottom-right, inner | brake (and reverse when stopped) |
| GAS | bottom-right, outer | accelerate |
| ⏸ | top-right | pause → RESUME / RESTART / MAIN MENU |

**On a desktop (keyboard)** — the same actions:

| Key | Action |
|---|---|
| W or ↑ | accelerate |
| S or ↓ | brake / reverse |
| A or ← / D or → | steer left / right |
| Esc | pause / resume |

The race: a 3-2-1-GO countdown, then N laps (2, 3 or 5, chosen on the title screen). Beat the green AI to the finish line; the results screen shows your time, best lap and finishing position, with RACE AGAIN / MAIN MENU.

---

## Install as a real app (optional)

The web build needs nothing installed. A native app is optional and **requires your own computer** — this project was built on a Linux server, so the APK/IPA were not built here; everything is prepared in the project for you.

### Android — build an APK/AAB (any computer with Godot)

Prerequisites on your machine:

1. Godot 4.8 editor + matching **export templates** (Editor → Manage → Export Templates → Download).
2. **OpenJDK 17+** and the **Android SDK** — easiest: in the Godot editor, Project → **"Setup Android Build…"** downloads and installs both SDKs automatically. (Manual route: Android CLI — `android sdk install platform-tools build-tools platforms/android-36` — then set **Java SDK Path** and **Android SDK Path** in Editor Settings → Android.)
3. Debug keystore: Godot 4.3+ generates one automatically once the Java SDK path is set — no `keytool` needed for testing.

Build steps:

1. Open `output/game/` in the Godot 4.8 editor. The **Android preset is already configured**: package `com.sunset.speedway`, app name "Sunset Speedway", armv7 + arm64, landscape orientation.
2. Test install: enable Developer mode + USB debugging on your phone, then use the editor's Android install/run button, or from a terminal:
   `godot --headless --path output/game --export-debug "Android" game.apk`
   then `adb install game.apk`.
3. For Google Play: in the preset enable **Use Gradle Build**, set export format **AAB**, create a release keystore (`keytool -genkey ...`), fill in the keystore paths, untick "Export With Debug", and export.

### iPhone — build an IPA (requires a Mac)

There is no way to build an iOS app without **macOS + Xcode**. On a Mac:

1. Install Godot 4.8 + export templates; open `output/game/`.
2. Project → Export → **iOS** preset (already configured: bundle id `com.sunset.speedway`, iPhone + iPad, landscape). You must enter your **App Store Team ID** (from developer.apple.com; the exporter errors if it is left blank).
3. Export Project → choose an output folder (no spaces in the path) → this produces an **Xcode project**. Open it in Xcode, sign in with your Apple ID, set signing, and build to your device (or archive for App Store distribution).

---

## Troubleshooting

- **Blank/black screen or game won't start:** the game needs a browser with **WebGL 2.0** — update Chrome or Safari (iOS) to a current version. If a specific browser still misbehaves, re-export the web build with the **Compatibility renderer** (Project Settings → Rendering → Rendering Method → Compatibility), then `godot --headless --path output/game --export-release "Web" webbuild/index.html`.
- **Slow or stuttering:** close background apps; the first load downloads ~32 MB, so use Wi-Fi and let it finish before racing. The scene itself is light (low-poly track, ~80 draw calls) and is expected to run smoothly on real phone GPUs.
- **No sound:** that's by design — Sunset Speedway is deliberately silent (no music or sound effects were added), so there is no audio setting and nothing to unlock.
- **Web build won't load from a host:** make sure `index.html` is at the top level of what you uploaded, and that the host serves `.wasm` files (all normal static hosts do).