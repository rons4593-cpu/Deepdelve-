# Direct feedback receiver template

Not deployed yet. Meta authorized Sigma's route; this template is
published in `rons4593-cpu/Deepdelve-`, but Cloudflare is not connected.

Recommended: Cloudflare Worker (`worker.js`) because the game needs a
public HTTPS POST endpoint while any inbox/webhook secret stays server-side.
GitHub alone cannot safely receive anonymous POSTs without exposing a token;
GitHub Issues would need a serverless proxy holding the token. Muse Mail
style inboxes fit as the Worker's `FEEDBACK_WEBHOOK_URL` forward target.

Deploy sketch: connect Cloudflare, create Worker, optional KV namespace
`FEEDBACK_KV`, optional secret `FEEDBACK_WEBHOOK_URL`, deploy, paste the
Worker `https://.../feedback` URL into Deepdelve's Feedback panel once
(saved per-device) or set `deepdelve/feedback_endpoint_url` at release.
Contract: POST schema-2 JSON, max 32 KB, explicit consent, honeypot empty;
reply 201 `{"ok":true,"id":"..."}`. Rate limit 5/min/IP in template.
