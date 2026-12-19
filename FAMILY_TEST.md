# Deepdelve 3D — family test checklist

Build: **Deepdelve 3D v0.5.0 (code 5, family-debug)** —
`builds/deepdelve-3d-android-debug.apk`, 27,687,338 bytes,
SHA-256 `77a63dbc6ef249d2b64e6c8901786a76a89f0985bf1bc6919f1eb5e45081a4d8`.
Placeholder art, real systems. Final graphics/regions come later; this
round tests whether the loop is clear, fair, and fun on a phone.

## Install + home screen

1. Install the APK (allow install from the source app if asked). It
   installs **over** the previous build — save, settings, and the
   home-screen icon carry over.
2. If the icon is missing: swipe up → long-press **Deepdelve 3D** → drag
   to Home or tap **Add to Home screen** → launch once from the icon.
3. Title screen → **BEGIN THE DESCENT**. HOW TO PLAY explains everything.

## Controls

- **Left thumb:** analog movement stick — push gently to walk, fully to
  run, diagonals included. **Right thumb:** PUNCH / KI / PHASE / SPARE /
  SKILL / SWAP icons (labels kept until icons prove clear). Top corner:
  PAUSE, FEEDBACK, UPDATE. Left-handed layout mirrors in settings.
- **KI** is a long-range splash projectile. **Retained skill tray**
  (bottom centre): all six fragment skills stay visible — tap an icon to
  use it, long-press for exact effect/cooldown/passive. Unlocking or using
  one never removes another. Surge/Web/Phantom/Restore/Counter/Mirror
  effects are labelled in-world with numbers.
- **STORE / Ember Exchange** (top button, pause, or G): gold from blockers,
  guardians, sparing (bonus), fragments, descents. Buy potions/bombs
  (POTION/BOMB buttons), mend, tonic, attack/defence/max-health, Second
  Wind, skill cooldown/power upgrades. Prices rise, caps shown, no real money.
- **Cutscenes**: opening, first guardian, fragment/teleporter, mercy
  choice, ending hook — placeholder staging with captions/camera moves,
  NEXT or SKIP CUTSCENE. Final form: rendered graphics/voice/music.
- Red circle/ring = telegraph. Damage lands there, honestly stated. Step out.
- Guardian yields at low health: **SPARE** for mercy + healing, or PUNCH
  to finish. Then claim the glowing fragment and walk into the teleporter
  beam. The marker arrow + distance always points at the next objective.
- If Sigma falls he returns at the entrance with 55 health; nothing else
  is lost. Pause saves; pause menu can restart the floor or the descent.

## What to test (Meta, Dameon, Beverly, Alexis)

- [ ] Title → first fight: is it obvious what to do without being told?
- [ ] Herald: telegraph readable? Damage fair? Yield moment clear?
- [ ] Spare vs finish: does the choice feel real?
- [ ] Fragment → teleporter → Floor 2: any dead end or confusion?
- [ ] Blockers on floor 2+: fair, or pile-on?
- [ ] Icons: could labels come off yet? Which icon is unclear?
- [ ] Stick: smooth through the centre? Walk/run by push feel right?
- [ ] Ki Blast: range/damage satisfying now? Splash readable?
- [ ] Retained tray: all skills visible? Tap/long-press clear? Effects obvious?
- [ ] Store: gold earn rate, prices, caps fair? Potion/bomb/Second Wind clear?
- [ ] Cutscenes: captions/camera clear? Skip easy? Too frequent?
- [ ] Thumbs: movement/action sides comfortable? Buttons big enough?
- [ ] Phone: smooth? Hot? Battery? (FPS/thermals unmeasured until now.)
- [ ] Pause/restart: anything lost or softlocked?
- [ ] Death: clear what happened and what it cost?

## Send feedback

Tap **FEEDBACK**. Optional name, what works/change, bugs, ratings;
build/floor/fragments/skills/gold/device attach automatically.
**SEND DIRECT TO SIGMA** posts only that payload to the configured HTTPS
endpoint on your tap (receipt shown; failures stay in outbox for
**RETRY OUTBOX**). Endpoint ships empty until the Cloudflare Worker
receiver (template in the GitHub repo) is deployed and its URL pasted
once — until then use **SHARE/COPY/EXPORT**. No telemetry, nothing automatic.

## Updates

Tap **UPDATE** to check. The game defaults to
`https://raw.githubusercontent.com/rons4593-cpu/Deepdelve-/main/update-manifest.json`
(Meta's public repo `rons4593-cpu/Deepdelve-`). The manifest points at
the GitHub Release APK asset; creating release `v0.5.0` and uploading
APK + manifest is the remaining manual GitHub step (connector has no
release-asset upload). See `docs/UPDATE_HOSTING.md` and
`docs/FEEDBACK_ENDPOINT.md`. APKs install over the old build; updates
verify SHA-256 and keep save/settings/icon.

## Known limitations

Placeholder primitive art and flat glyph icons; same arena geometry each
floor (guardian/blockers/difficulty change); debug-signed family build;
share sheet and in-game installer prompt are best-effort on Android with
copy/file fallbacks; phone performance measured by this test, not before.
