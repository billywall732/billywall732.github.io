---
description: Fix one reported issue on offthewall.dev, scoped tightly
---

Fix this issue: $ARGUMENTS

1. Reproduce or confirm it first in a real browser (desktop + 390px phone) when possible. If you cannot, say so and stop.
2. Make the smallest change that fixes it. Do not add extra features.
3. Pin the target state in plain words before editing, so the fix cannot overshoot.
4. If the fix touches project data, a slug, a tagline, or the header/footer, run `node tools/make-pages.mjs`. If it touches a shared script, bump its `?v=` everywhere.
5. Show the diff before committing. Never push without Billy's OK.
