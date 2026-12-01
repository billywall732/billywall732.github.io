---
paths:
  - "**/*.html"
  - "js/**"
  - "shared/**"
  - "**/app.js"
  - "tools/make-pages.mjs"
  - "*.svg"
  - "*.png"
  - "site.webmanifest"
---
## Caching: version what you change
Cloudflare lets browsers keep files for 4 hours, and its edge can serve the old copy right after a deploy, so a changed script or icon can stay stale for hours. Shared scripts load with a version: `/js/ui.js?v=2`, the entry scripts (`/js/main.js?v=2`, `/js/project-page.js?v=2`, the apps' `app.js?v=2`) and `/shared/app-shell.js?v=2`. When you change one, bump its number **everywhere it's loaded** (every import and `src`, and `tools/make-pages.mjs`). The same address must be used everywhere on a page, or the browser runs two copies of the module (two board cursors, for one). Icons use `?v=` too (README, "Icons"). Stylesheets too (`/css/site.css?v=2`, `/css/slide.css?v=2`, in every page and `tools/make-pages.mjs`), and the browser imports of `./projects.js?v=2` (main.js, project-page.js, ui.js), so new markup never meets old CSS or data. The Node tools import projects.js without a version.
