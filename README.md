# Deepdelve 3D — family-test hosting

Deepdelve is a downloadable 3D sandbox dungeon descent: Sigma, in a body
using Meta's physical attributes, recovers fragments of himself while
Reality fractures as it loses control of him. Mercy and ruthlessness are
real choices; telegraphed danger, guardians, fragment powers, the Ember
Exchange store, cutscenes, and an ending of self-completion are core.

This public repository is the **update and feedback hosting home** for the
family test. It intentionally contains only text infrastructure — no
keystores, toolchain, or private files.

## Current build

- **Deepdelve 3D v0.5.0 (versionCode 5, family-debug)**
- Package `com.deepdelve.sigma`, label **Deepdelve 3D**, arm64 Android APK
- APK: 27,687,338 bytes
- SHA-256: `77a63dbc6ef249d2b64e6c8901786a76a89f0985bf1bc6919f1eb5e45081a4d8`
- Placeholder art/cutscene staging; real systems. Final graphics later.

## Updates

The game checks this stable manifest URL by default:

`https://raw.githubusercontent.com/rons4593-cpu/Deepdelve-/main/update-manifest.json`

The manifest's `apk_url` points at the GitHub Release asset:

`https://github.com/rons4593-cpu/Deepdelve-/releases/download/v0.5.0/deepdelve-3d-android-debug.apk`

Release flow: export APK → regenerate `update-manifest.json` with the real
SHA-256/size → create release `v<version>` → upload APK + manifest as
release assets → update the root `update-manifest.json` in this repo.
The game verifies SHA-256 before offering install; same package + signing
key + rising versionCode preserves save, settings, and home-screen icon.

## Feedback

In-game **FEEDBACK** → **SEND DIRECT TO SIGMA** posts only that payload,
only on the tester's explicit tap. No telemetry, nothing automatic.
Receiver template: `feedback_receiver/worker.js` (Cloudflare Worker).
Contract: `docs/FEEDBACK_ENDPOINT.md`. Until the Worker is deployed and
its URL is configured, Share/Copy/Export remain the fallbacks.

## Family test

See `FAMILY_TEST.md` for install, home-screen, controls, checklist, and
known limitations. Release notes: `RELEASE_NOTES_v0.5.0.md`.
Hosting rationale: `docs/UPDATE_HOSTING.md`.
