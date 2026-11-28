# API / data conventions — offthewall.dev

- `shared/store.js` is the only place that talks to the Supabase `app_records` / `app_docs` tables.
- `shared/config.js` holds only non-secret values. Secrets live in GitHub/Cloudflare secrets — never print or commit them.
- If a page starts loading a new third-party origin, update the CSP allowlist in `worker-headers/` or the browser will block it.
- Visit counts are GoatCounter via `shared/count.js` (no cookies), read by the hidden `/stats/` page.
- Do not store or return email text from the Contrail Gmail import — only extracted fields plus `processed_emails` (message ID + outcome).
