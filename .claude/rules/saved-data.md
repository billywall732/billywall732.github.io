---
paths:
  - "shared/**"
  - "contrail/**"
  - "wallet/**"
  - "admin/**"
  - "worker-ai/**"
---
## Saved data (Contrail, Wallet)
- `shared/store.js` is the only place that talks to the `app_records` / `app_docs` tables; members' rows are tagged with `app`. `store.deleteAll()` backs each app's "Delete my saved data" button (members only, two confirm dialogs, like Budget Ledger's).
- Access: `/admin/` (admin only) approves requests and sets each member's apps, active, AI and Gmail switches and daily AI limit, through the `admin_*` database functions in offthewall-db.
- Contrail's Gmail import (`contrail/gmail.js`, `contrail/email-import.js`) runs in the member's browser; emails it can't parse from schema.org markup go to `worker-ai/` (Claude Haiku, strict JSON). It keeps only extracted fields plus `processed_emails` (message ID + outcome), never email text. `node worker-ai/test.mjs` checks the Worker's gates.
- Wallet saves on delays (number fields wait 500 ms, then `persist()` waits 300 ms). Anything that deletes or replaces the wallet must cancel those first, or a late save writes it back.
- To test member-only features without touching the real database, intercept requests to the Supabase URL in Playwright and answer from an in-memory fake, with a fake session in localStorage (`sb-yxdmuznxcqcauyehhfmp-auth-token`).
