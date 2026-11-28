# Testing — offthewall.dev

- Confirm fixes in a real browser at desktop and phone width (390px), Playwright MCP when available.
- Preview locally: `py -m http.server 8080`, then http://localhost:8080/home/
- The CSP Worker does not run locally, so check CSP-sensitive changes on the live site too.
- Cloudflare caches files for 4 hours — a live check right after deploy may still show the old copy. Say so if that is the case.
- Do not claim a fix is verified from code alone. State what was checked and what was not.
