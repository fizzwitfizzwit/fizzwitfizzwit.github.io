# Sunset Speedway — Export Notes for the Owner

Project: Godot 4.8 (GDScript), Compatibility-compatible 3D racing game, landscape.
Export presets are already configured in `export_presets.cfg` (Web, Android, iOS).
This machine (Linux container) produced the **web build**; native APK/IPA must be
built on your own machine — steps below.

## 0. Immediately playable on both phones: the web build

`output/webbuild/` (built 2026-12-14, verified in chromium at desktop and
844x390 phone-landscape viewports, zero console errors):

- Host the folder on any static host (itch.io HTML project — zip it with
  `index.html` at the top level; GitHub Pages; any static host). The build is
  **single-threaded**, so it needs **no special COOP/COEP headers** — plain
  static hosting works, including iPhone Safari. (itch.io does not compress on
  the fly — the full ~32 MB downloads there; GitHub Pages gzip-compresses,
  bringing the wasm to roughly a quarter to a third.)
- Open the URL in the phone's browser, tap PLAY. Touch controls (steer /
  GAS / BRK) appear bottom-left/right. The game has no audio (silent by
  design) — nothing to unlock.
- Optional: enable the Web preset's **Progressive Web App** option and use
  "Add to Home Screen" for a fullscreen, icon-launched experience (also gives
  offline play after first load).

## 1. Android — build an APK/AAB

Prerequisites on your machine:
1. Install **export templates** matching your Godot editor version
   (Editor → Manage → Download templates; 4.8.stable templates were used here).
2. **Java SDK: OpenJDK 17+** and the **Android SDK**. Easiest: in the Godot
   editor, Project → **"Setup Android Build…"** downloads and installs both
   SDKs automatically. Manual: Android CLI — `android sdk install
   platform-tools build-tools platforms/android-36` — then set **Java SDK Path** and
   **Android SDK Path** in Editor Settings → Android. (Google Play now requires
   new apps to target API 36; Godot 4.7.2+ defaults to it.)
3. **Debug keystore**: since Godot 4.3 the editor auto-generates one once the
   Java path is set — no manual `keytool` needed for test builds.

Build steps:
1. Open the project in Godot 4.8 editor → Project → Export → add/keep the
   **Android** preset (already present: package `com.sunset.speedway`,
   version 1.0.0, architectures armv7 + arm64, landscape via project setting
   `display/window/handheld/orientation`).
2. Swap `icon.svg` for a proper 512x512 PNG launcher icon if you want custom
   art (Godot auto-generates the lower densities).
3. **Test install (APK):** enable Developer mode + USB debugging on the phone;
   use the editor's Android install/run icon, or CLI:
   `godot --headless --path . --export-debug "Android" build/game.apk`
   then `adb install build/game.apk`.
4. **Google Play (AAB):** in the preset enable **Use Gradle Build** + export
   format **AAB**, create a release keystore
   (`keytool -genkey -v -keystore release.keystore -alias sunset -keyalg RSA -keysize 2048 -validity 10000`),
   fill keystore paths/passwords, untick "Export With Debug", export.

## 2. iOS — build an IPA

Requires **macOS with Xcode** (there is no Linux/Windows route to iOS):
1. Install export templates; open the project in Godot on your Mac.
2. Project → Export → **iOS** preset (already present: bundle id
   `com.sunset.speedway`, iPhone + iPad). **You must enter your App Store
   Team ID** (from developer.apple.com) — a blank Team ID makes the exporter
   error. Bundle id must stay unique/valid (reverse-DNS).
3. Export Project → choose an output folder (no spaces in the path) → this
   produces an **Xcode project**. Open it in Xcode, set your signing team,
   build to a device or archive for App Store / TestFlight.
4. Landscape is enforced by the project's handheld orientation setting.

## 3. If the web build misbehaves on a real device

- The project renderer is `mobile`; the web export ran fine in testing. If a
  specific browser shows issues, set Project Settings → Rendering →
  **Rendering Method = Compatibility** (the web-safe fallback) and re-export:
  `godot --headless --path . --export-release "Web" webbuild/index.html`.
- Serve `.wasm` as `application/wasm` (any normal static host does this) and
  enable gzip/brotli — the 32 MB wasm compresses to roughly 1/4.
