---
paths:
  - "js/**"
  - "tools/**"
  - "projects/**"
  - "home/**"
  - "feed.xml"
---
## How pages get their data
- `js/projects.js` is an ES module and the existing single source of truth. `js/main.js` and `js/project-page.js` import it directly in the browser (no fetch, no build).
- Status values: `live` → big cards; `rough` and `workshop` → "Projects Still on the Workbench" list. The Off the Clock counts are computed from these.
- Each project has `tags` (short, for its card) and `toolkit` (the Toolkit box). A tool named in `tags` must also be in `toolkit`; only list tools found in that app's code. The note at the end of `js/projects.js` says where each one was checked.
- **Run `node tools/make-pages.mjs`** after adding/removing a project, changing a slug, name or tagline, bumping a project's `updated` date, or changing the header/footer in `home/index.html`. It regenerates `projects/*` and `feed.xml` and refreshes the header/footer in the app, contact and privacy pages. Other data edits show up without it.
- When a project changes in a way worth telling feed readers, bump its `updated` (YYYY-MM-DD). Every public page has the `<link rel="alternate" type="application/atom+xml" href="/feed.xml">` tag (not the redirect pages or hidden /stats/); add it to new pages. The other repos' apps (Snow & Surf, Budget Ledger, the league) don't have it yet.
- Anchors on /home/: `#workshop`, `#workbench`, `#toolkit`, `#under-the-hood`, `#off-the-clock` (`#about`), `#hobbies`; old `#rough`, `#polished`, `#story`, `#work` are mapped in `js/main.js`.
