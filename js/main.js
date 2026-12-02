// The home page at /home/: two pages built from js/projects.js. Workshop (#workshop; #workbench,
// #toolkit and #under-the-hood open its boxes) and Off the Clock (#about; #hobbies goes to Hobbies & Interests). The
// address picks the page, so each can be linked to and the back button works.
import { clockPhotos, hobbies, projects } from './projects.js?v=4';
// hood is read off the whole module: a stale cached projects.js without it leaves Under the Hood
// empty instead of stopping the page (a missing named import would)
import * as data from './projects.js?v=4';
import { $, accentStyle, actions, h, iconTile, markNav, preview, projectHref, setUpPage, spotlight, statusPill } from '/js/ui.js?v=7';

const byStatus = (s) => projects.filter((p) => p.status === s);

// ---------- Polished and rough projects: big cards ----------

function card(p, wide) {
  return h('article', { class: `project${wide ? ' featured' : ''}`, style: accentStyle(p) },
    h('span', { class: 'spot', 'aria-hidden': 'true' }),
    // Icon, category and status sit above the preview window
    h('div', { class: 'project-meta' },
      iconTile(p),
      h('span', { class: 'kicker' }, p.kicker),
      statusPill(p)),
    preview(p),
    h('div', { class: 'project-body' },
      h('h2', {}, h('a', { href: projectHref(p) }, p.name)),
      h('p', { class: 'blurb' }, p.blurb),
      h('ul', { class: 'highlights' }, p.highlights.map((x) => h('li', {}, x))),
      h('ul', { class: 'tags', 'aria-label': 'Built with' }, p.tags.map((t) => h('li', {}, t))),
      actions(p, { code: false })));
}

const empty = (text) => h('p', { class: 'view-empty' }, text);

for (const grid of document.querySelectorAll('.projects')) {
  const list = byStatus(grid.dataset.status);
  // The first polished project gets the wide card; a lone card always does
  grid.replaceChildren(...(list.length
    ? list.map((p, i) => card(p, i === 0 && (grid.dataset.status === 'live' || list.length === 1)))
    : [empty('Nothing here right now. Check the other tabs.')]));
}
spotlight(document.querySelectorAll('.project'));

// ---------- Still on the workbench: a compact list (rough projects first, then the rest) ----------

const workshop = [...byStatus('rough'), ...byStatus('workshop')];
$('.workshop-list').replaceChildren(...(workshop.length ? workshop.map((p) => h('li', { style: accentStyle(p) },
  h('a', { class: 'workshop-item', href: projectHref(p) },
    iconTile(p),
    h('span', { class: 'workshop-text' },
      h('strong', {}, p.name),
      h('span', { class: 'workshop-line' }, p.tagline)),
    h('span', { class: 'workshop-status' }, p.statusNote),
    h('span', { class: 'workshop-more' }, 'Learn more ', h('span', { 'aria-hidden': 'true' }, '→'))))) : [empty('The bench is clear.')]));

// ---------- Workshop, Toolkit: each app's main tools, as checked in its code ----------

$('.toolkit').replaceChildren(...projects.filter((p) => p.toolkit?.length).map((p) => h('section', { class: 'kit', style: accentStyle(p), 'aria-labelledby': `kit-${p.slug}` },
  h('h3', { id: `kit-${p.slug}` }, h('a', { href: projectHref(p) }, p.name)),
  h('ul', { class: 'kit-tools' }, p.toolkit.map((t) => h('li', {}, t))))));

// ---------- Workshop, Under the Hood: what each app talks to ----------
// Three columns of buttons (apps, what runs them, data and services) with curved wires drawn behind
// them. Hovering or tapping an app lights its path; tapping a service lights the apps that use it;
// a legend chip lights one kind. The path card below says what's picked.

function drawHood({ types, apps, mid, right, wires }) {
  const diagram = $('.hood-diagram'), svg = $('.hood-wires'), legend = $('.hood-legend'), card = $('.hood-path');
  const nodes = {}; // id → its data, its button, kind ('app' or 'svc') and column (0, 1, 2)
  const nodeText = (name, sub) => h('span', { class: 'hood-txt' }, h('span', { class: 'hood-name' }, name), h('span', { class: 'hood-sub' }, sub));

  for (const a of apps) {
    const p = projects.find((x) => x.slug === a.slug);
    if (!p) continue;
    const tile = iconTile(p);
    if (a.bench) tile.append(h('span', { class: 'hood-wb' }, '🔧'));
    const el = h('button', { type: 'button', class: `hood-node hood-app${a.bench ? ' is-bench' : ''}`, style: accentStyle(p), 'data-id': a.slug, 'aria-pressed': 'false', 'aria-label': `${p.name}${a.bench ? ', on the workbench' : ''}. Show its path` },
      tile, nodeText(p.name, p.kicker));
    $('.hood-col.is-apps').append(el);
    nodes[a.slug] = { ...a, p, el, kind: 'app', col: 0 };
  }
  for (const [list, col] of [[mid, 1], [right, 2]]) for (const n of list) {
    const el = h('button', { type: 'button', class: `hood-node${n.planned ? ' is-planned' : ''}`, style: `--c:var(--t-${n.type})`, 'data-id': n.id, 'aria-pressed': 'false', 'aria-label': `${n.name}${n.planned ? ' (planned)' : ''}: ${n.sub}. Show which apps use it` },
      h('span', { class: 'hood-dot', 'aria-hidden': 'true' }), nodeText(n.name, n.sub));
    $(col === 1 ? '.hood-col.is-mid' : '.hood-col.is-right').append(el);
    nodes[n.id] = { ...n, el, kind: 'svc', col };
  }

  // Each wire takes the color of the kind of thing it leads to
  const edges = wires.filter(([from, to]) => nodes[from] && nodes[to]).map(([from, to, users, planned]) => {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.style.cssText = `--c:var(--t-${nodes[to].type})`;
    if (planned) path.classList.add('is-planned');
    svg.append(path);
    return { from, to, users, planned: !!planned, path };
  });
  const usersOf = (id) => [...new Set(edges.filter((e) => e.from === id || e.to === id).flatMap((e) => e.users))].filter((u) => nodes[u]);

  legend.replaceChildren(...[...Object.entries(types), ['planned', 'Planned']].map(([kind, label]) => h('li', {},
    h('button', { type: 'button', 'data-kind': kind, 'aria-pressed': 'false', style: `--c:var(${kind === 'planned' ? '--muted' : `--t-${kind}`})` },
      h('span', { class: `hood-sw${kind === 'planned' ? ' is-dashed' : ''}`, 'aria-hidden': 'true' }), label))));

  // From the right edge of one card to the left edge of the next column's, as a soft S; within one
  // column (Refresh API → GitHub Actions) it bulges out to the right and back
  function draw() {
    if (!diagram.offsetWidth || getComputedStyle(svg).display === 'none') return;
    const box = diagram.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    for (const e of edges) {
      const a = nodes[e.from], b = nodes[e.to];
      const ra = a.el.getBoundingClientRect(), rb = b.el.getBoundingClientRect();
      const x1 = ra.right - box.left, y1 = ra.top + ra.height / 2 - box.top, y2 = rb.top + rb.height / 2 - box.top;
      const same = a.col === b.col;
      const x2 = (same ? rb.right : rb.left) - box.left;
      const k1 = same ? 34 : (x2 - x1) / 2, k2 = same ? 34 : -(x2 - x1) / 2;
      e.path.setAttribute('d', `M${x1} ${y1}C${x1 + k1} ${y1} ${x2 + k2} ${y2} ${x2} ${y2}`);
    }
  }

  let sel = { kind: 'app', id: apps[0].slug };
  function apply() {
    const litNodes = new Set(), litEdges = new Set();
    const light = (e) => { litEdges.add(e); litNodes.add(e.from); litNodes.add(e.to); };
    if (sel.kind === 'app') {
      for (const e of edges) if (e.users.includes(sel.id)) light(e);
      litNodes.add(sel.id);
    } else if (sel.kind === 'svc') {
      // Walk back from the service to every app that reaches it, then one step forward
      const seen = new Set([sel.id, ...usersOf(sel.id)]), queue = [sel.id];
      while (queue.length) {
        const at = queue.shift();
        for (const e of edges) if (e.to === at) { litEdges.add(e); if (!seen.has(e.from)) { seen.add(e.from); queue.push(e.from); } }
      }
      for (const e of edges) if (e.from === sel.id) { litEdges.add(e); seen.add(e.to); }
      for (const id of seen) litNodes.add(id);
    } else {
      const hit = (n) => (sel.id === 'planned' ? n.planned : n.type === sel.id);
      for (const e of edges) if (sel.id === 'planned' ? e.planned : hit(nodes[e.from]) || hit(nodes[e.to])) light(e);
      for (const [id, n] of Object.entries(nodes)) if (n.kind === 'svc' && hit(n)) litNodes.add(id);
    }
    for (const [id, n] of Object.entries(nodes)) {
      const picked = sel.kind !== 'type' && id === sel.id;
      n.el.classList.toggle('dim', !litNodes.has(id));
      n.el.classList.toggle('lit', n.kind === 'svc' && litNodes.has(id));
      n.el.classList.toggle('picked', picked);
      n.el.setAttribute('aria-pressed', String(picked));
    }
    for (const e of edges) { e.path.classList.toggle('on', litEdges.has(e)); e.path.classList.toggle('off', !litEdges.has(e)); }
    for (const b of legend.querySelectorAll('button')) b.setAttribute('aria-pressed', String(sel.kind === 'type' && b.dataset.kind === sel.id));
    fillCard();
  }

  const chip = (n) => h('li', { style: `--c:var(--t-${n.type})` }, h('i', { 'aria-hidden': 'true' }), n.planned ? `${n.name} (planned)` : n.name);
  function fillCard() {
    card.style.cssText = '';
    if (sel.kind === 'app') {
      const a = nodes[sel.id], p = a.p;
      const used = [...new Set(edges.filter((e) => e.users.includes(sel.id)).flatMap((e) => [e.from, e.to]))].filter((id) => nodes[id].kind === 'svc');
      const steps = a.steps.map((s) => { const li = h('li'); li.innerHTML = s; return li; }); // fixed strings from projects.js
      card.style.cssText = accentStyle(p);
      card.replaceChildren(
        h('div', {},
          h('div', { class: 'hood-path-head' }, iconTile(p), h('h3', {}, p.name)),
          h('span', { class: 'kicker' }, a.bench ? `${p.kicker} · Workbench` : p.kicker),
          h('p', { class: 'hood-blurb' }, a.blurb),
          h('ul', { class: 'hood-chips', 'aria-label': 'Uses' }, used.map((id) => chip(nodes[id])))),
        h('ol', { class: 'hood-steps' }, steps));
    } else if (sel.kind === 'svc') {
      const n = nodes[sel.id];
      card.replaceChildren(
        h('div', {}, h('p', { class: 'eyebrow' }, types[n.type]), h('h3', {}, n.name), h('p', { class: 'hood-blurb' }, `${n.sub}${n.planned ? '. Planned, not live yet.' : '.'}`)),
        h('div', {}, h('p', { class: 'eyebrow' }, 'Used by'), h('ul', { class: 'hood-chips' }, usersOf(n.id).map((id) => h('li', {}, `${nodes[id].p.icon} ${nodes[id].p.name}`)))));
    } else {
      const list = Object.values(nodes).filter((n) => n.kind === 'svc' && (sel.id === 'planned' ? n.planned : n.type === sel.id));
      card.replaceChildren(
        h('div', {}, h('p', { class: 'eyebrow' }, 'Showing'), h('h3', {}, sel.id === 'planned' ? 'Planned' : types[sel.id]), h('p', { class: 'hood-blurb' }, `${list.length} on the site.`)),
        h('div', {}, h('ul', { class: 'hood-chips' }, list.map(chip))));
    }
  }

  // Picking the same thing again does nothing, so the path card isn't read out again on every hover
  const select = (next) => { if (next.kind !== sel.kind || next.id !== sel.id) { sel = next; apply(); } };
  const canHover = matchMedia('(hover: hover)');
  diagram.addEventListener('click', (ev) => {
    const b = ev.target.closest('.hood-node');
    if (b) select({ kind: nodes[b.dataset.id].kind, id: b.dataset.id });
  });
  diagram.addEventListener('mouseover', (ev) => {
    const b = ev.target.closest('.hood-app');
    if (b && canHover.matches) select({ kind: 'app', id: b.dataset.id });
  });
  legend.addEventListener('click', (ev) => {
    const b = ev.target.closest('button');
    if (!b) return;
    // The same chip again goes back to the first app
    select(sel.kind === 'type' && sel.id === b.dataset.kind ? { kind: 'app', id: apps[0].slug } : { kind: 'type', id: b.dataset.kind });
  });

  // Redraw when anything moves: the box opening, a resize, a theme's font, the web fonts arriving
  const ro = new ResizeObserver(draw);
  ro.observe(diagram);
  for (const n of Object.values(nodes)) ro.observe(n.el);
  document.fonts?.ready.then(draw);
  apply();
  draw();
}
if (data.hood) drawHood(data.hood);

// ---------- Off the clock, About: photos, the two numbers, the line through How it got here ----------

// Three Off the Clock photos above the bio, shown whole at their own portrait shape
const COLLAGE = ['snowboarding', 'surfing', 'mountain-biking'];
$('.collage').replaceChildren(...COLLAGE.map((id) => clockPhotos.find((p) => p.id === id)).filter(Boolean).map((p) => h('li', {},
  h('img', { src: `/img/clock/${p.id}.webp`, alt: p.alt, width: '1050', height: '1400', loading: 'lazy', decoding: 'async', style: `object-position:50% ${Math.round((p.focus?.[0] ?? 0.5) * 100)}%` }))));

$('.count-live').textContent = byStatus('live').length;
$('.count-bench').textContent = byStatus('rough').length + byStatus('workshop').length;

// One curving line snakes down through the timeline cards (they zig-zag left and right): from the
// bottom of each card to the top of the next, as a soft S. Drawn from layout positions, so the
// cards' fade-in never bends it; redrawn whenever the cards change size.
const snake = $('.snake');
function drawSnake() {
  const cards = [...snake.querySelectorAll('.timeline li')];
  if (!snake.offsetWidth || cards.length < 2) return;
  const svg = $('.snake-line', snake);
  svg.setAttribute('viewBox', `0 0 ${snake.offsetWidth} ${snake.offsetHeight}`);
  let d = '';
  cards.slice(0, -1).forEach((a, i) => {
    const b = cards[i + 1];
    const x1 = a.offsetLeft + a.offsetWidth / 2, y1 = a.offsetTop + a.offsetHeight;
    const x2 = b.offsetLeft + b.offsetWidth / 2, y2 = b.offsetTop;
    const k = (y2 - y1) * 0.95;
    d += `M${x1} ${y1}C${x1} ${y1 + k} ${x2} ${y2 - k} ${x2} ${y2}`;
  });
  $('path', svg).setAttribute('d', d);
}
new ResizeObserver(drawSnake).observe(snake);
document.fonts?.ready.then(drawSnake);

// Gentle reveal as each part scrolls into view, set up when the tab first opens (so nothing waits
// at zero opacity in a hidden tab); whatever is already on screen shows at once. None of it with
// reduced motion.
let aboutWatched = false;
function revealAbout() {
  if (aboutWatched || still.matches || !('IntersectionObserver' in window)) return;
  aboutWatched = true;
  const items = [...document.querySelectorAll('#view-about .about-reveal')];
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -6% 0px' });
  for (const el of items) {
    if (el.getBoundingClientRect().top < innerHeight) continue; // on screen now: no fade
    el.classList.add('will-reveal');
    io.observe(el);
  }
}

// ---------- Off the clock, Hobbies: proudly mediocre at ----------

// Each block with photos is a button that puts its photo in the carousel
const VERDICT = ['', 'A hazard', 'Survives', 'Solidly mediocre', 'Suspiciously decent', 'Lying'];
const photos = clockPhotos;
const blocks = hobbies.map((x) => {
  const ids = (x.photos ?? []).filter((id) => photos.some((p) => p.id === id));
  const label = `${x.name}, self-rated ${x.rating} out of 5: ${VERDICT[x.rating]}`;
  const block = h(ids.length ? 'button' : 'div', ids.length
    ? { type: 'button', class: 'hobby is-pickable', 'aria-pressed': 'false', 'aria-label': `${label}. Show photo` }
    : { class: 'hobby', role: 'group', 'aria-label': label },
  h('span', { class: 'hobby-head' },
    h('span', { class: 'hobby-icon', 'aria-hidden': 'true' }, x.icon),
    h('strong', { class: 'hobby-name' }, x.name),
    ids.length ? h('span', { class: 'hobby-cam', 'aria-hidden': 'true' }, '📷') : null),
  h('span', { class: 'mediocre', 'aria-hidden': 'true' },
    h('span', { class: 'mediocre-bar' }, [1, 2, 3, 4, 5].map((n) => h('i', { class: n <= x.rating ? 'on' : null }))),
    h('span', { class: 'mediocre-text' }, `${x.rating}/5 · ${VERDICT[x.rating]}`)));
  block.ids = ids;
  return block;
});
$('.hobbies').replaceChildren(...blocks.map((b) => h('li', {}, b)));

// ---------- Off the clock: the photo carousel ----------
// Crossfades to the next photo every few seconds, with a slow zoom. Pauses
// while another tab is open, while the page is in the background, and on
// hover or focus; starts paused for reduced motion. Only the photo on screen
// and the next one are ever loaded.

const carousel = $('.carousel');
const STEP = 6000;
const still = matchMedia('(prefers-reduced-motion: reduce)');
let at = 0;
let timer = 0;
let playing = !still.matches;
let held = false; // hovered or focused

const layers = [0, 1].map(() => h('img', { class: 'carousel-img', alt: '', width: '1050', height: '1400', decoding: 'async' }));
const caption = h('span', { class: 'carousel-caption' });
const count = h('span', { class: 'carousel-count' });
const button = (cls, label, text, onClick) => {
  const b = h('button', { type: 'button', class: `carousel-btn ${cls}`, 'aria-label': label }, text);
  b.addEventListener('click', onClick);
  return b;
};
const playBtn = button('is-play', '', '', () => { playing = !playing; drawPlay(); restart(); });
const live = h('p', { class: 'sr', 'aria-live': 'polite' });
carousel.replaceChildren(
  h('div', { class: 'carousel-frame is-loading' }, ...layers),
  // One row that never changes height: previous, the caption (two lines at most), count, play, next
  h('figcaption', { class: 'carousel-bar' },
    button('is-prev', 'Previous photo', '←', () => go(at - 1, true)),
    caption,
    count,
    playBtn,
    button('is-next', 'Next photo', '→', () => go(at + 1, true))),
  live);

// Fixed strings, so innerHTML is safe
const ICON = {
  pause: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="3" y="2" width="3.5" height="12" rx="1" fill="currentColor"/><rect x="9.5" y="2" width="3.5" height="12" rx="1" fill="currentColor"/></svg>',
  play: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 2.5v11a1 1 0 0 0 1.5.86l9-5.5a1 1 0 0 0 0-1.72l-9-5.5A1 1 0 0 0 4 2.5z" fill="currentColor"/></svg>',
};

function drawPlay() {
  playBtn.innerHTML = playing ? ICON.pause : ICON.play;
  playBtn.setAttribute('aria-label', playing ? 'Pause the slideshow' : 'Play the slideshow');
}

// Frame a photo on its people. The photos are portrait and fill the frame's width, so only the
// top and bottom are ever cut: pick the slice that centers the people, but never starts below
// the top person's head, with a little headroom. The slow zoom (drift, up to 1.07x) trims the
// edges a bit more, so that's allowed for too. Uses the photo's real shape once it's known.
const ZOOM = 1.07;
function frameOn(img) {
  const [center, head] = (img.dataset.focus || '0.5,0').split(',').map(Number);
  const frame = img.parentElement.getBoundingClientRect();
  const ratio = img.naturalWidth ? img.naturalHeight / img.naturalWidth : 1400 / 1050;
  const shown = frame.width ? Math.min(1, frame.height / (frame.width * ratio)) : 0.75; // share of the photo's height on screen
  if (shown >= 1) { img.style.objectPosition = '50% 50%'; return; }
  const zoomTrim = (shown * (1 - 1 / ZOOM)) / 2; // what the zoom hides at the top, at its closest
  const top = Math.max(0, Math.min(1 - shown, center - shown / 2, head - 0.05 - zoomTrim));
  img.style.objectPosition = `50% ${(top / (1 - shown) * 100).toFixed(1)}%`;
}
// Again whenever the frame changes size (including when the Off the Clock tab first shows)
new ResizeObserver(() => layers.forEach((l) => l.dataset.focus && frameOn(l))).observe(layers[0].parentElement);

let asked = 0; // the latest photo asked for; an older one that finishes loading later is ignored
let waiting = 0;
const frameEl = carousel.querySelector('.carousel-frame');
function go(i, byHand = false) {
  at = (i + photos.length) % photos.length;
  const p = photos[at];
  const ticket = ++asked;
  const [front, back] = layers[0].classList.contains('is-on') ? layers : [layers[1], layers[0]];
  back.src = `/img/clock/${p.id}.webp`;
  back.alt = p.alt;
  back.dataset.focus = (p.focus ?? [0.5, 0]).join(',');
  frameOn(back);
  const swap = () => {
    if (ticket !== asked) return;
    frameOn(back); // again, now that the photo's real shape is known
    back.classList.add('is-on');
    front.classList.remove('is-on');
    front.alt = '';
    clearTimeout(waiting);
    frameEl.classList.remove('is-loading', 'is-waiting');
    // The caption changes with the photo, so the two always match
    caption.textContent = p.caption;
    count.textContent = `${at + 1} / ${photos.length}`;
    if (byHand) live.textContent = `${p.caption}. ${p.alt}`;
  };
  back.decode().then(swap, swap);
  // A slow connection: if the next photo isn't here in a moment, say so over the current one
  clearTimeout(waiting);
  waiting = setTimeout(() => { if (ticket === asked) frameEl.classList.add('is-waiting'); }, 200);
  for (const b of blocks) if (b.ids.length) b.setAttribute('aria-pressed', String(b.ids.includes(p.id)));
  new Image().src = `/img/clock/${photos[(at + 1) % photos.length].id}.webp`; // ready for next time
  restart();
}

function restart() {
  clearTimeout(timer);
  if (playing && !held) timer = setTimeout(() => {
    // Wait while the Off the Clock tab isn't the one showing, or the page is in the background
    if (carousel.offsetParent && !document.hidden) go(at + 1); else restart();
  }, STEP);
}

for (const [on, off] of [['pointerenter', 'pointerleave'], ['focusin', 'focusout']]) {
  carousel.addEventListener(on, () => { held = true; restart(); });
  carousel.addEventListener(off, () => { held = false; restart(); });
}
document.addEventListener('visibilitychange', restart);

for (const b of blocks) {
  if (!b.ids.length) continue;
  b.addEventListener('click', () => {
    // Its first photo, or the next of its photos if one is already showing
    const i = b.ids.indexOf(photos[at].id);
    go(photos.findIndex((p) => p.id === b.ids[(i + 1) % b.ids.length]), true);
    // On a phone the carousel sits above the blocks: bring it into view
    const r = carousel.getBoundingClientRect();
    if (r.top < 0 || r.bottom > innerHeight) carousel.scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth', block: 'center' });
  });
}

drawPlay();
// Load the first photo as soon as the Off the Clock section opens (any of its tabs), so it's
// there the moment Hobbies is: never an empty frame. Workshop visitors don't download photos.
function startPhotos() {
  if (layers.some((l) => l.src)) return;
  layers.forEach((l, n) => { l.fetchPriority = n ? 'auto' : 'high'; l.loading = 'eager'; });
  go(0);
}

// ---------- The two pages ----------
// Each sits under a big outlined title that fades as you scroll. Workshop: the production-ready
// projects, then two boxes that open the projects still on the workbench and the Toolkit. Off the
// Clock: about me, how it got here, the numbers, then Hobbies & Interests. The top bar's Workshop
// and Off the Clock links say which page is open.

const SECTIONS = {
  work: { title: 'Workshop', views: ['workshop', 'workbench', 'toolkit', 'under-the-hood'] },
  clock: { title: 'Off the Clock', views: ['about', 'hobbies'] },
};
// Links from before (and the Off the Clock link); the old tabs go to the box or part they became
const OLD = { work: 'workshop', polished: 'workshop', rough: 'workbench', 'off-the-clock': 'about', story: 'about' };
const sectionOf = (view) => Object.keys(SECTIONS).find((k) => SECTIONS[k].views.includes(view));

function viewFromHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  const name = OLD[id] ?? id;
  // An old link (#polished, #rough...) shows the new address too
  if (OLD[id] && sectionOf(name)) history.replaceState(null, '', `#${name}`);
  return sectionOf(name) ? name : 'workshop';
}

let shownSection = null;
function show(name, { scroll = false } = {}) {
  const section = sectionOf(name);
  const work = section === 'work';
  const changed = section !== shownSection;
  $('#view-polished').hidden = !work;
  $('#view-about').hidden = work;
  document.documentElement.classList.toggle('on-workshop', work);
  document.documentElement.classList.toggle('on-clock', !work);
  document.title = `${SECTIONS[section].title} · Off the Wall`;
  $('#section-title').textContent = SECTIONS[section].title;
  markNav(section);
  shownSection = section;
  if (!work) { startPhotos(); revealAbout(); }
  // A link to a box opens it and goes there; a link to Hobbies goes to it
  if (boxes[name]) { boxes[name].set(true); jumpTo(boxes[name].btn, scroll); }
  else if (name === 'hobbies') jumpTo($('#hobbies-title'), scroll);
  else if (scroll || changed) window.scrollTo({ top: 0 });
  fadeTitle();
  countView(name);
}

// The boxes on the Workshop page (the workbench, the Toolkit and Under the Hood): each opens and closes its panel
const boxes = Object.fromEntries(['workbench', 'toolkit', 'under-the-hood'].map((id) => {
  const btn = $(`[aria-controls="${id}"]`), panel = $(`#${id}`);
  const set = (open) => { btn.setAttribute('aria-expanded', String(open)); panel.hidden = !open; };
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    set(open);
    history.replaceState(null, '', open ? `#${id}` : location.pathname);
  });
  return [id, { btn, set }];
}));

// Go to a group. On a fresh load the fonts and screenshots arrive afterwards and push the group
// down, so go there again once they have, unless the visitor has scrolled in the meantime.
function jumpTo(el, smooth) {
  const go = (behavior) => el.scrollIntoView({ behavior, block: 'start' });
  requestAnimationFrame(() => go(smooth && !still.matches ? 'smooth' : 'auto'));
  if (smooth) return;
  let moved = false;
  const stop = () => { moved = true; };
  for (const ev of ['wheel', 'touchstart', 'keydown']) addEventListener(ev, stop, { once: true, passive: true });
  const again = () => { if (!moved) go('auto'); };
  document.fonts?.ready.then(again);
  if (document.readyState === 'complete') setTimeout(again, 0); else addEventListener('load', again, { once: true });
}

// The page's big title fades a little more as you scroll down past it (it already dissolves toward
// its bottom edge). One update per frame at most; none with reduced motion.
const marks = [...document.querySelectorAll('.watermark')];
let fadeQueued = 0;
function fadeTitle() {
  if (still.matches || fadeQueued) return;
  fadeQueued = requestAnimationFrame(() => {
    fadeQueued = 0;
    const height = Math.max(...marks.map((m) => m.getBoundingClientRect().height)) || 150;
    const gone = Math.min(1, Math.max(0, window.scrollY / (height * 2)));
    for (const m of marks) m.style.opacity = (1 - gone * 0.85).toFixed(3);
  });
}
addEventListener('scroll', fadeTitle, { passive: true });

// Each tab counts as its own page in the visit counter (/home/#rough and so on). The counter
// script loads in the background, so the first count waits for it.
function countView(name) {
  const send = () => window.goatcounter?.count?.({ path: `/home/#${name}`, title: document.title });
  if (window.goatcounter?.count) send();
  else window.addEventListener('load', () => setTimeout(send, 0), { once: true });
}

// Switching between Workshop and Off the Clock slides sideways (js/slide.js): Workshop sits left of
// Off the Clock. A link within the same page (a box, Hobbies) just goes there.
const STACK = { work: 0, clock: 1 };
window.addEventListener('hashchange', () => {
  // The skip link (#main) and other plain anchors aren't views: the browser jumps there, and the
  // page stays put (otherwise skipping on Off the Clock would switch to Workshop)
  const id = decodeURIComponent(location.hash.slice(1));
  if (id && !sectionOf(OLD[id] ?? id) && document.getElementById(id)) return;
  const next = viewFromHash();
  const to = sectionOf(next);
  if (shownSection && to !== shownSection && window.otwSlide) window.otwSlide(STACK[shownSection], STACK[to], () => show(next));
  else show(next, { scroll: true });
});
show(viewFromHash());

setUpPage();
