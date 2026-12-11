// Writes a page for every project in js/projects.js, at projects/<slug>/index.html, and then
// /feed.xml (tools/make-feed.mjs). Run it after adding a project, changing a name or tagline, or
// bumping a project's `updated` date:
//   node tools/make-pages.mjs
// The header and footer are copied from the home page (home/index.html), so change them there.
// Each page is a small shell; js/project-page.js fills it in from the data.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { projects } from '../js/projects.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const home = readFileSync(join(root, 'home', 'index.html'), 'utf8');
const header = home.match(/  <header class="nav wrap">[\s\S]*?<\/header>/)[0];
const footer = home.match(/  <footer class="wrap">[\s\S]*?<\/footer>/)[0];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const page = (p) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(p.name)} · Off the Wall</title>
  <meta name="description" content="${esc(p.tagline)}">
  <meta property="og:title" content="${esc(p.name)} · Off the Wall">
  <meta property="og:description" content="${esc(p.tagline)}">
  <meta property="og:image" content="https://offthewall.dev${p.image ?? '/img/og-card.jpg'}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="https://offthewall.dev${p.image ?? '/img/og-card.jpg'}">
  <link rel="icon" href="/icon.svg?v=2" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="alternate" type="application/atom+xml" title="Off the Wall: projects" href="/feed.xml">
  <meta name="theme-color" content="#121110">
  <!-- This file is made by tools/make-pages.mjs; edit js/projects.js instead -->
  <script>
    document.documentElement.dataset.theme = 'dark';
    try { const t = localStorage.getItem('otw-theme'); if (['dark', 'light', 'blueprint'].includes(t)) document.documentElement.dataset.theme = t; } catch {}
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Inter:wght@400..700&display=swap">
  <link rel="stylesheet" href="/css/site.css?v=3">
  <!-- Anonymous visit counts (GoatCounter: no cookies, no personal data) -->
  <script data-goatcounter="https://offthewall.goatcounter.com/count" async src="/shared/count.js"></script>
  <script type="module" src="/js/project-page.js?v=8"></script>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>

${header}

  <main id="main" class="detail wrap" data-slug="${p.slug}">
    <h1>${esc(p.name)}</h1>
    <p>${esc(p.tagline)}</p>
  </main>

${footer}

  <noscript><p class="wrap">Turn on JavaScript to see this project, or visit <a href="https://github.com/billywall732">github.com/billywall732</a>.</p></noscript>
</body>
</html>
`;

// Start clean, so a renamed or removed project doesn't leave an old page behind
const dir = join(root, 'projects');
rmSync(dir, { recursive: true, force: true });
for (const p of projects) {
  mkdirSync(join(dir, p.slug), { recursive: true });
  writeFileSync(join(dir, p.slug, 'index.html'), page(p));
}
console.log(`Wrote ${projects.length} project pages: ${projects.map((p) => `/projects/${p.slug}/`).join(' ')}`);

// Old addresses of renamed projects: a tiny page that sends visitors on to the new one (GitHub Pages
// can't do server redirects). Add a line here whenever a slug changes, and never remove one.
const RENAMED = {
  'portfolio-ledger': 'wall-street-ledger', // renamed Nov 12, 2026
  'happily-ever-wall': 'wall-wedding', // renamed Nov 12, 2026
  'keys-boating-report': 'slack-tide', // renamed Dec 2026
};
const redirect = (to, name) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${esc(name)} · Off the Wall</title>
  <!-- This project moved; made by tools/make-pages.mjs -->
  <meta name="robots" content="noindex">
  <meta http-equiv="refresh" content="0; url=/projects/${to}/">
  <link rel="canonical" href="https://offthewall.dev/projects/${to}/">
</head>
<body>
  <p>This page moved: <a href="/projects/${to}/">${esc(name)}</a></p>
</body>
</html>
`;
for (const [from, to] of Object.entries(RENAMED)) {
  const target = projects.find((p) => p.slug === to);
  if (!target) throw new Error(`Redirect ${from} → ${to}: no project has the slug ${to}`);
  mkdirSync(join(dir, from), { recursive: true });
  writeFileSync(join(dir, from, 'index.html'), redirect(to, target.name));
}
console.log(`Wrote ${Object.keys(RENAMED).length} redirects: ${Object.entries(RENAMED).map(([a, b]) => `/projects/${a}/ → /projects/${b}/`).join(', ')}`);

// The app pages (Loop Lab), Contact, Privacy and Terms keep their own content; their header and footer come from the home page too.
// Contrail's pages (contrail/, contrail/analytics/) and Wallet (wallet/) are left out on purpose: they fill the window with no site header or footer.
const APP_PAGES = ['loop-lab/index.html', 'contact/index.html', 'privacy/index.html', 'terms/index.html'];
for (const f of APP_PAGES) {
  const path = join(root, f);
  const html = readFileSync(path, 'utf8');
  const next = html.replace(/  <header class="nav wrap">[\s\S]*?<\/header>/, header).replace(/  <footer class="wrap">[\s\S]*?<\/footer>/, footer);
  if (next !== html) writeFileSync(path, next);
}
console.log(`Refreshed the header and footer of ${APP_PAGES.join(', ')}`);

// The Atom feed comes from the same data
await import('./make-feed.mjs');
