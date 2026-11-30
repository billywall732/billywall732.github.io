# CLAUDE.md

Guidance for Claude Code in this repo: **offthewall.dev** ("Off the Wall"), Billy Wall's personal site and project wall.

## About Billy and the site
- Billy is a network engineer at AT&T who builds hobby apps. He's learning as he goes: briefly explain the *why* behind non-obvious changes.
- Plain HTML/CSS/JS, **no build step** for the site. Hosted on GitHub Pages (this repo is `billywall732.github.io`, the account's main Pages site); domain via Cloudflare Registrar (`CNAME` = offthewall.dev).
- One Google sign-in for every app via **Supabase** (row-level security). `shared/auth.js`, `shared/auth-loader.js`, `shared/vendor/supabase-*.js`.
- Visit counts: GoatCounter via `shared/count.js` (no cookies), read by the hidden `/stats/` page through `worker-stats/`.
- Security headers (incl. CSP) are added by a Cloudflare Worker in `worker-headers/`. **If a page starts loading a new third-party origin, its CSP allowlist there must be updated** or the browser will block it.
- Nightly DB backup goes to a private GitHub repo (`offthewall-db`), not this one.
- Billy plans in Notion (Billy HQ: Projects, Idea Backlog, Learning Plans), reachable through the Notion connector when it's connected.

## Keep Notion's record current (every shipped change)
Notion holds the record of every edit and every planned edit for offthewall.dev and the apps. After each change is pushed live:
- **Billy HQ → Projects → "offthewall.dev (site)"**: add a bullet under **Changelog** for today's date (create the date heading if needed): what changed, the commit hash, and a mention of its Idea Backlog item. Keep **Planned next** in step.
- **Billy HQ → Idea Backlog**: move the matching item to **Shipped** and put what shipped (date, commit) in "Next step"; if there was no item, create one already Shipped, linked to its project(s). Add any new ideas or follow-ups that came up as **Idea** or **Planned**.
- **Projects**: keep each app's Status (Production Ready / Rough / Workbench) and name in step with `js/projects.js`; add a Projects page for a new project.
- If Notion isn't connected, list the updates in the reply so Billy can add them.

## How to work here
- Explore first. Small, reviewable changes. **Show the diff before every commit. Never push without Billy's OK.**
- Match the existing style in the file you are editing. Do not reformat unrelated code.
- Stay build-step-free: no frameworks, no npm dependencies for the site. (`node_modules/` here is only for temporary tool installs and is gitignored.)
- Never print or commit secrets, keys or cookies. They live in GitHub/Cloudflare secrets. `shared/config.js` holds only non-secret values.
- Confirm fixes in a real browser at desktop and phone width (Playwright MCP when available).
- Ask before renaming a project or changing a URL. If a URL changes, add a redirect (see `contrail/about/` and `wallet/about/` for the pattern).

## Projects
Live: Snow & Surf Report, Fantasy Football, Budget Ledger, Contrail, What's in My Wallet?, Krillion Code Breaker.
Workbench: Wall Street Ledger (slug `wall-street-ledger`, local folder `portfolio-ledger`, status `rough`), Quizzical, Shred Lab, Wall Wedding (slug `wall-wedding`), Loop Lab.

| Address | Where the code lives |
|---|---|
| `/`, `/home/`, `/contact/`, `/privacy/`, `/projects/<slug>/` | this repo |
| `/contrail/`, `/wallet/`, `/code-breaker/`, `/loop-lab/` | this repo (each app in its own folder) |
| `/snow-surf-report/` | repo `snow-surf-report` |
| `/snow-surf/` | this repo: a redirect to `/snow-surf-report/` (keeps the `#hash`) |
| `/my-budget-ledger/` | repo `my-budget-ledger` (local folder `my-budget-ledger`) |
| `/fantasy-football/` | built and pushed by the league repo (`fantasy-feetpics`) |
| Wall Street Ledger, Krillion runner/worker | local folders `portfolio-ledger`, `krillion-code-breaker` (no remotes yet) |

## Layout
```
index.html             the cover (brick wall, three buttons)
home/index.html        Workshop + Off the Clock (one page, hash-routed by js/main.js);
                       its <header> and <footer> are the master copy for other pages
contact/, privacy/     static pages
projects/<slug>/       GENERATED shells by tools/make-pages.mjs; don't hand-edit
js/projects.js         THE DATA: projects, toolkit, hobbies, clockPhotos, contact links
js/main.js             renders /home/ from projects.js (cards, workbench list, toolkit, counts)
js/project-page.js     renders a /projects/<slug>/ page from projects.js
js/ui.js               shared helpers (h(), cards, header toggles, phone menu, background)
js/cover.js, js/slide.js   cover animation; sideways slide between Workshop/Off the Clock/Contact
css/site.css           main styles (dark / light / blueprint themes via CSS variables)
shared/                app code shared by Contrail + Wallet (auth, store, trips, config, data/)
tools/make-pages.mjs   writes projects/<slug>/, copies the header/footer into app pages, runs make-feed.mjs
tools/make-feed.mjs    writes feed.xml (Atom, one entry per project); GENERATED, don't hand-edit
worker-headers/, worker-stats/, worker-ai/   Cloudflare Workers (deployed separately with wrangler)
prototype/, photos/, reference/  local only (not committed)
```

## Preview locally
From the repo folder: `py -m http.server 8080` (on this PC `python` is the Windows Store stub), then open http://localhost:8080/home/. Root-relative paths (`/css/...`) need the server to be rooted here. Links to the other repos' apps (`/snow-surf-report/` etc.) only work on the live site. The CSP Worker doesn't run locally, so check CSP-sensitive changes on the live site too.

## Deploy (always ask first)
- Site: `.github/workflows/pages.yml` publishes only the public files on every push to `main`. **A push to `main` is a production deploy.** A new top-level file or folder must be added to its PUBLIC or PRIVATE list, or the deploy stops. `git push` is set to ask in `.claude/settings.json`. Use the `deploy` skill.
- Workers: `npx wrangler deploy` inside `worker-headers/`, `worker-stats/` or `worker-ai/` (also set to ask).

## Brand
Off the Wall (`offthewall-brand` skill). Never mix in Wall Wedding: the wedding site is only a placeholder mention here.

## Where things live
- `.claude/rules/project-data.md`: how pages get their data (`js/`, `tools/`, `projects/`, `home/`)
- `.claude/rules/contact-email.md`: Contact page mailto and Cloudflare email obfuscation
- `.claude/rules/saved-data.md`: saved data for Contrail and Wallet (`shared/`, `contrail/`, `wallet/`, `admin/`, `worker-ai/`)
- `.claude/rules/caching.md`: version what you change (`?v=`)
- `.claude/rules/workbench-plans.md`: Later list and Workbench plans (`js/projects.js`)
- `.claude/rules/privacy.md`, `.claude/rules/testing.md`: always loaded

