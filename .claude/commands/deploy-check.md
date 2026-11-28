---
description: Pre-deploy checklist for offthewall.dev
---

Run the pre-deploy checklist for the current change (or the files named in $ARGUMENTS):

1. Show `git status` and `git diff` first, so Billy sees exactly what will ship.
2. Project data, a slug, a name, a tagline, an `updated` date, or the header/footer in `home/index.html` changed? Run `node tools/make-pages.mjs` and include the regenerated `projects/*` and `feed.xml` in the diff.
3. A shared script changed? Bump its `?v=` number everywhere it is loaded: every import and `src`, and `tools/make-pages.mjs`.
4. A page now loads a new third-party origin? Check the CSP allowlist in `worker-headers/` covers it, or the browser will block it.
5. End with a short list: ready to push, fix these first, or needs a decision — with the decision stated as a question.

Never push without Billy's OK.
