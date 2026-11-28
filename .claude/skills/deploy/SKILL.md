---
name: deploy
description: Deploy offthewall.dev safely — push to GitHub Pages, then check the live site. Use when deploying, shipping, or going live.
---

# Deploy offthewall.dev

1. Show the diff first. Never push without Billy's OK.
2. If project data, a slug, a tagline, or the header/footer changed, run `node tools/make-pages.mjs` first.
3. Deploy is a git push to this repo (`billywall732.github.io`) — GitHub Pages serves it at https://offthewall.dev. There is no build step.
4. Check the live URL after deploying — desktop and 390px phone width. Remember Cloudflare caches for 4 hours, so a fresh deploy may not show immediately.
5. Report: what deployed, the commit, the live URL, what you checked, and what is still unverified.
6. If the deploy fails, stop and report the error. Do not retry the same push unchanged.
