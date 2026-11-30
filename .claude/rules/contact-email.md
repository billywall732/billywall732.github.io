---
paths:
  - "contact/**"
  - "privacy/**"
  - "terms/**"
  - "shared/config.js"
---
# Contact email
- The Contact page uses a plain `mailto:` and shows the address as text (Billy's choice, Nov 2026: it must work without JavaScript, since /privacy/ sends people there to delete their data). The apps' "Email Billy" links still build it from `config.contactEmail`.
- Cloudflare's Email Address Obfuscation is on: on the live site it rewrites any email address in the HTML into a `/cdn-cgi/l/email-protection` link that needs JavaScript. Wrap addresses that must work without JavaScript in `<!--email_off-->` … `<!--/email_off-->`. Local previews don't show this, so check such changes on offthewall.dev.
