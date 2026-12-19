# Deepdelve 3D v0.5.0 — family-test release notes

Build: **Deepdelve 3D v0.5.0 (versionCode 5, family-debug)**
Package `com.deepdelve.sigma` · arm64 Android APK · 27,687,338 bytes
SHA-256 `77a63dbc6ef249d2b64e6c8901786a76a89f0985bf1bc6919f1eb5e45081a4d8`

## What's in

- Permanent retained six-skill tray: all fragment skills visible between
  the thumbs, tap to use, long-press for exact effect/cooldown/passive.
  Using or unlocking one never removes another.
- Stronger, unmistakable skill effects with floating numbers:
  Ambition Surge, Web Sight, Phantom Construct, Restoration,
  Perfect Counter, Mirror of Identity.
- Analog movement stick (smooth through centre), long-range Ki Blast
  projectile, Shadow Punch, Phase Step, telegraphed guardian/blocker
  attacks, spare-vs-finish mercy choice, fragment claim → teleporter →
  next floor loop with no dead ends.
- Skippable in-engine cutscene beats (opening, first guardian, fragment/
  teleporter, mercy choice, ending hook) — placeholder staging now,
  rendered graphics/voice/music in final form.
- Ember Exchange store: gold earned in the descent (no real money),
  potions, bombs, mend, tonic, attack/defence/max-health, Second Wind,
  skill cooldown/power upgrades, rising prices and caps.
- Update checker wired to this repo's `update-manifest.json`; SHA-256
  verified before install is offered.
- Direct-feedback client: SEND DIRECT TO SIGMA, explicit tap only,
  outbox/retry, Share/Copy/Export fallbacks. No telemetry.

## Install + home screen

Install the APK (allow install from the source app if asked). It installs
over previous family builds; save, settings, and home-screen icon carry
over. If the icon is missing: swipe up → long-press **Deepdelve 3D** →
drag to Home or tap **Add to Home screen** → launch once from the icon.

## Known limitations

Placeholder primitive art and flat glyph icons; same arena geometry each
floor; debug-signed family build; direct-feedback delivery awaits the
Cloudflare Worker receiver deploy; phone FPS/thermals are measured by
this family test.
