# Direct feedback to Sigma — endpoint contract

Status: client built in v0.5.0; Meta authorized Sigma's route and the
receiver template is published in `rons4593-cpu/Deepdelve-`
(`feedback_receiver/`). **Cloudflare is not connected, so no Worker is
deployed and no delivery is faked.** Remaining step: Meta connects
Cloudflare (or deploys manually), deploys `worker.js`, then the HTTPS
endpoint is pasted into the game's Feedback panel once (saved per-device)
or set via project setting `deepdelve/feedback_endpoint_url` /
`DEFAULT_FEEDBACK_ENDPOINT_URL` in a rebuild.

Flow: tester writes feedback → taps **SEND DIRECT TO SIGMA** → game POSTs
schema-2 JSON (max 32 KB, fields max 4,000 chars, explicit-consent flag,
empty honeypot, idempotency header) → receiver replies 201
`{"ok":true,"id":"..."}` → game shows receipt and marks outbox
`sent_direct`. Network/429/5xx keeps the entry `unsent` with attempt count
and backoff for **RETRY OUTBOX**. Share/Copy/Export remain fallbacks.
No telemetry; nothing sends without the tap; client safeguard spaces direct
sends by 30s; receiver template rate-limits 5/min/IP.

Receiver template: `tools/feedback_receiver/worker.js` (+ README). It can
store in KV and/or forward to a secret webhook (Muse Mail-style inbox).
GitHub Releases remains update hosting; GitHub cannot safely accept
anonymous feedback POSTs without a proxy holding a token server-side.
