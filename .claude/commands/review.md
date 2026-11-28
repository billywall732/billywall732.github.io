---
description: Review the current change to offthewall.dev before it ships
---

Review the uncommitted change (or the files named in $ARGUMENTS):

1. List what actually changed, file by file.
2. Flag anything that was not asked for, any factual slip, and any unverified claim.
3. Check: secrets/keys in the diff? A new third-party origin without a CSP update in `worker-headers/`? A changed shared script without its `?v=` bumped everywhere? A `projects/<slug>/` page hand-edited instead of regenerated with `node tools/make-pages.mjs`?
4. End with a short list: ship it, fix these first, or needs a decision — with the decision stated as a question.

Do not make the changes yourself in this review. Report only. Never push without Billy's OK.
