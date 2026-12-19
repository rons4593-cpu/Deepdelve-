# Where to host Deepdelve updates and feedback

Meta gave full permission for Sigma's suggested route: **GitHub Releases
for updates + Cloudflare Worker direct-feedback receiver**. GitHub account
`rons4593-cpu` is connected and Meta created the public repo
`rons4593-cpu/Deepdelve-`; text infrastructure (README, root
`update-manifest.json`, family test, release notes, receiver template) is
pushed there, and the game defaults to the raw manifest URL
`https://raw.githubusercontent.com/rons4593-cpu/Deepdelve-/main/update-manifest.json`.
The GitHub connector has no release-create/asset-upload tool, so creating
release `v0.5.0` and uploading the APK + manifest assets remains a manual
GitHub web step for Meta (or a future tool); nothing about that is faked.
Cloudflare is not connected, so the feedback Worker is not deployed yet.
The game already supports all of these: the update
manifest URL is configurable in-game (Update screen), via the
`deepdelve/update_manifest_url` project setting, or `DEFAULT_MANIFEST_URL`
in `project/scripts/version.gd`.

## Recommended first: GitHub Releases (family testing)

- Free, permanent version history: every release keeps its APK, notes, and
  manifest, so rollback is "install the previous release's APK".
- Direct HTTPS asset URLs the game can check, including a stable
  "latest" manifest address:
  `https://github.com/<owner>/<repo>/releases/latest/download/update-manifest.json`
- Release flow: export APK → `python3 tools/make_update_manifest.py ...`
  → create release `v<version>` → upload APK + `update-manifest.json`.
- Direct feedback uses the Worker receiver template
  (`tools/feedback_receiver/`), not GitHub: anonymous POSTs need a
  server-side secret holder. See `FEEDBACK_ENDPOINT.md`.
- Caveat: a public repo makes builds public; a private repo's asset URLs
  need authentication, which the game does not do. Family-only distribution
  with a public repo means anyone with the link can download — acceptable
  for testing if Meta agrees, not a store.

## Alternatives

- **itch.io** — indie/public alternative: free game page, butler uploads,
  optional pay-what-you-want, built-in community/feedback. Direct APK
  download URLs are less stable for an in-game manifest checker, so it fits
  public releases better than silent family updates.
- **Cloudflare R2** — if large asset packs (the ≥5 GB reserve growing into
  regions/voice/music) or private control are needed: cheap object storage,
  custom domain, signed URLs possible. Needs a Cloudflare account and a
  small amount of setup; egress is free, which suits big downloads.
- **Google Play internal/closed testing** — later, for automatic updates
  at scale: up to 100 internal testers get Play-delivered updates with no
  install prompts. Requires a Play developer account (fee, identity
  verification), release signing key custody, store listing, and review;
  AAB + Gradle build instead of debug APK. The right endgame, heavy for
  tonight's family loop.

## Signing note (applies everywhere)

Android upgrades in place — preserving save, settings, and home-screen
icon — only when package name (`com.deepdelve.sigma`) **and signing key**
match and `versionCode` increases. Family builds use the local debug
keystore under `toolchain/`; losing it means testers must uninstall
(losing saves) to move to a differently-signed build. Before any public
hosting, decide keystore custody/backup with Meta. Rollback = install an
older APK only after uninstall (Android refuses versionCode downgrades in
place), so keep saves exported via feedback/save backup before risky jumps.
