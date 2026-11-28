# Privacy — offthewall.dev

- Visit counts are GoatCounter via `shared/count.js`: aggregate-only, no cookies, no IPs. Read only by the hidden `/stats/` page (through `worker-stats/`).
- `shared/store.js` is the only place that talks to Supabase (`app_records` / `app_docs`). No other file queries those tables directly.
- `shared/config.js` holds only non-secret values. Secrets live in GitHub/Cloudflare secrets — never print, log or commit them.
- Contrail Gmail import: never log or store email text. Keep only extracted fields plus `processed_emails` (message ID + outcome).
- Update `/privacy/` whenever a feature adds data handling (e.g. Gmail import, Wallet Claude chat, Wall Street Ledger saving, wedding RSVPs).
