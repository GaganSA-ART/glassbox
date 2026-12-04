/* glassbox · the experience. One start, one idea at a time, five depths, one connected map. MIT. */
(() => {
const O = window.GBO, G = window.GBG, MD = window.GBMD, T = window.GBT;
const C = O.byId;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = MD.esc;
const stageOf = id => O.stageById[C[id].st];
const baseOf = id => O.BASES[C[id].b];
const colorOf = id => baseOf(id).color;
const turnColor = id => stageOf(id).color;
const isTouch = matchMedia('(hover: none)').matches;
/* Full writing loads per idea, on demand; the light index (takeaways, checks, previews) is already here. */
const fullP = {};
function needFull(id){
  const c = C[id]; if (!c || !c.lazy) return null;
  return fullP[id] || (fullP[id] = fetch(`data/d/${encodeURIComponent(id)}.json?v=${O.dver || ''}`)
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(j => { Object.assign(c, j); delete c.lazy; })
    .catch(() => { delete fullP[id]; }));
}
function withFull(id, fn, holder){
  const p = needFull(id); if (!p) return fn();
  const h = location.hash;
  if (holder) holder.innerHTML = '<div class="wrap"><p class="loadingw" aria-live="polite">Opening…</p></div>';
  p.then(() => { if (location.hash === h) fn(); });
}
document.addEventListener('pointerover', e => { const a = e.target.closest && e.target.closest('a[href^="#idea/"],[data-ref]'); if (a){ const id = a.dataset.ref || decodeURIComponent(a.getAttribute('href').split('/')[1] || ''); if (C[id]) needFull(id); } }, {passive: true});
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Progress, kept on this device ---------- */
const KEY = 'glassbox.v2';
const store = (() => {
  let s = {}; try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  const shape = () => { s.done = s.done || {}; s.gone = s.gone || {}; s.checks = s.checks || {}; s.depth = s.depth || 2; };
  shape();
  let hook = null;
  const write = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  /* Every save is stamped, so when two devices disagree the newer settings win. */
  const save = () => { s.t = Date.now(); write(); if (hook) hook(); };
  return {get: () => s, save, set(k, v){ s[k] = v; save(); }, onSave(f){ hook = f; },
    replace(next){ s = next; shape(); write(); }};
})();
const S = () => store.get();
/* Learning signals: only if the reader has switched them on, and only which idea and what
   happened. No name, no id, no history. They show where the map is missing a step. */
const signal = (kind, node) => { try { if (S().share && node && navigator.sendBeacon) navigator.sendBeacon('/api/signal', new Blob([JSON.stringify({kind, node})], {type: 'application/json'})); } catch (e) {} };
const isDone = id => !!S().done[id];
const written = G.journey.filter(id => C[id].written);
const doneCount = () => Object.keys(S().done).filter(id => C[id]).length;

/* Which turn an idea is read in. Backbone ideas are read inside the turn that first needs them. */
const homeStage = id => C[id].st;
const stretch = st => G.journey.filter(id => homeStage(id) === st && !O.BASES[C[id].b].field);

/* ---------- Shell ---------- */
const views = {home: $('#v-home'), journey: $('#v-journey'), turn: $('#v-turn'), trail: $('#v-trail'), dna: $('#v-dna'), fit: $('#v-fit'), atlas: $('#v-atlas'), ask: $('#v-ask'), open: $('#v-open'), idea: $('#v-idea'), genome: $('#v-genome'), across: $('#v-across'), roots: $('#v-roots'), map: $('#v-map'), check: $('#v-check'), dive: $('#v-dive')};
const TR = O.TRAILS || {list: [], byId: {}, onTrail: {}};
const bar = $('.bar');
addEventListener('scroll', () => { bar.classList.toggle('solid', scrollY > 8); const lens = $('.lens'); if (lens) lens.classList.toggle('stuck', lens.getBoundingClientRect().top <= 57); }, {passive: true});

function route(){
  const raw = location.hash.replace(/^#\/?/, '');
  if (!/^dive(\/|$)/.test(raw)){ diveHush(); dive.back = location.hash || '#'; }
  if (/^ask(\/|$)/.test(raw)){ hidePeek(); const q = raw.slice(4); return show('ask', () => renderAsk(q ? decodeURIComponent(q) : '')); }
  const h = decodeURIComponent(raw);
  const [name, a, b] = h.split('/');
  hidePeek();
  if (name === 'dive') return show('dive', () => renderDive(a || null));

  if (name === 'idea' && C[a]) return show('idea', () => withFull(a, () => renderIdea(a, b ? +b : null), views.idea));
  if (name === 'journey') return show('journey', () => renderJourney(a));
  if (name === 'turn' && O.stageById[a]) return show('turn', () => renderTurn(a));
  if (name === 'trail' && TR.byId[a]) return show('trail', () => renderTrail(a, b));
  if (name === 'genome') return show('genome', renderGenome);
  if (name === 'across') return show('across', renderAcross);
  if (name === 'roots') return show('roots', () => renderRoots(a, b));
  if (name === 'fit' && C[a]){ location.replace(`#atlas/${a}${b ? '/' + encodeURIComponent(b) : ''}`); return; }
  if (name === 'atlas') return show('atlas', () => renderAtlas(a || null, b || null));
  if (name === 'dna') return show('dna', () => renderDNA(a && C[a] ? a : null));
  if (name === 'map' || name === 'helix') return show('map', () => renderMap(a));
  if (name === 'check') return show('check', renderCheck);
  if (name === 'open') return show('open', renderOpen);
  show('home', renderHome);
}
let current = null;
function show(name, fn){
  Object.entries(views).forEach(([k, v]) => v.classList.toggle('on', k === name));
  /* Three doors: Learn (reading in order), Map (every way of seeing the whole), You. */
  const door = {journey: 'learn', turn: 'learn', trail: 'learn', idea: 'learn', check: 'learn', dive: 'map', roots: 'learn', atlas: 'map', genome: 'map', map: 'map', dna: 'you'}[name];
  $$('.nav a, #acct').forEach(a => a.classList.toggle('on', a.dataset.v === door));
  document.body.dataset.view = name;
  const same = current === name + location.hash;
  fn();
  if (!same) scrollTo({top: 0, behavior: 'instant'});
  current = name + location.hash;
}
addEventListener('hashchange', route);
/* A link to the page you are already on starts it afresh (for example "Find my place" twice) */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (a && !e.defaultPrevented && a.getAttribute('href') === location.hash && !a.closest('.peek')){ e.preventDefault(); current = null; route(); }
});

/* ---------- Shared pieces ---------- */
const NUMW = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const nTurns = () => NUMW[O.TURNS.length] || String(O.TURNS.length);
/* A title as it reads mid-sentence: "Gradient descent" → "gradient descent", but names stay names. */
const lc = t => t === 'What "AI" means' ? 'AI' : (t.match(/\b[A-Z]/g) || []).length > 1 ? t : t.charAt(0).toLowerCase() + t.slice(1);
const ref = (id, txt) => {
  const c = C[id];
  return `<a class="ref${c.written ? '' : ' soon'}" href="#idea/${id}" data-ref="${id}" style="--rc:${colorOf(id)}">${esc(txt || lc(c.t))}</a>`;
};
/* Often called as list.map(pill), which passes an index second, so only a string counts as a reason. */
const pill = (id, why) => `<a class="pill${isDone(id) ? ' done' : ''}" href="#idea/${id}" data-ref="${id}"${typeof why === 'string' && why ? ` data-why="${esc(why)}"` : ''} style="--pc:${colorOf(id)}"><i></i>${esc(C[id].t)}</a>`;
/* Why a link holds: whyOf('backprop', 'chain-rule') reads the reason on "backprop builds on chain rule". */
const whyOf = (from, to, legacy = 'req') => (C[from] && C[from].w && C[from].w[legacy] && C[from].w[legacy][to]) || '';
const md = src => MD.render(src, ref);
/* Figures are loaded once, only when a page first needs one. */
let figsP = null;
let meaningP = null;
const loadMeaning = E => meaningP || (meaningP = fetch('data/meaning.json').then(r => r.ok ? r.json() : null).then(M => !!(M && E.useMeaning(M))).catch(() => false));
const loadFigs = () => figsP || (figsP = new Promise(res => { const sc = document.createElement('script'); sc.src = 'data/figs.js'; sc.onload = sc.onerror = () => res(); document.head.appendChild(sc); }));
const badge = id => { const b = C[id].b, B = O.BASES[b]; return `<span class="bb" style="--bc:${B.color}" title="${esc(B.name)}">${B.glyph || b}</span>`; };
const pairsOf = id => [...(G.out[id].pair || []), ...(G.inc[id].pair || [])];

/* The genome, drawn flat: two strands, four kinds of rung, one turn per stage of the journey. */
function helixFigure(){
  const W = 720, H = 250, mid = 118, amp = 70, turns = 2.25, x0 = 40, x1 = W - 20;
  const xs = u => x0 + (x1 - x0) * u / turns;
  const y = (u, side) => mid + amp * Math.sin(u * Math.PI * 2 + (side ? Math.PI : 0));
  const path = side => { let d = ''; for (let u = 0; u <= turns + 1e-9; u += 0.01) d += (d ? 'L' : 'M') + xs(u).toFixed(1) + ' ' + y(u, side).toFixed(1); return d; };
  const pairs = [['D', 'P'], ['R', 'M'], ['O', 'E'], ['L', 'C']];
  let rungs = '';
  for (let u = 0.06; u < turns; u += 0.125){
    const k = Math.round(u / 0.125 - 0.5) % 4, [a, b] = pairs[(k + 4) % 4], x = xs(u), ya = y(u, 0), yb = y(u, 1), ym = (ya + yb) / 2;
    const front = Math.cos(u * Math.PI * 2) > 0;
    rungs += `<line x1="${x}" y1="${ya}" x2="${x}" y2="${ym}" stroke="${O.BASES[a].color}" stroke-width="5" stroke-linecap="round" opacity="${front ? .95 : .4}"/><line x1="${x}" y1="${ym}" x2="${x}" y2="${yb}" stroke="${O.BASES[b].color}" stroke-width="5" stroke-linecap="round" opacity="${front ? .95 : .4}"/>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Two strands twisting around each other, joined by rungs of four colours.">
    ${rungs}<path d="${path(0)}" fill="none" stroke="#e9e2d0" stroke-width="3" opacity=".85"/><path d="${path(1)}" fill="none" stroke="#5ec8e6" stroke-width="3" opacity=".85"/>
    <text x="${x0}" y="${mid - amp - 14}" font-family="Inter" font-size="12.5" fill="#e9e2d0">science strand</text>
    <text x="${x0}" y="${mid + amp + 26}" font-family="Inter" font-size="12.5" fill="#5ec8e6">systems strand</text>
    ${[0, 1].map(t => `<text x="${xs(t + 0.5)}" y="${H - 6}" text-anchor="middle" font-family="JetBrains Mono" font-size="11" fill="#71878f">TURN ${t + 1}</text>`).join('')}<text x="${x1}" y="${H - 6}" text-anchor="end" font-family="JetBrains Mono" font-size="11" fill="#71878f">… TURN ${O.TURNS.length}</text>
  </svg>`;
}

/* Peek: a preview of any referenced idea, on hover or first tap */
const peek = document.createElement('div'); peek.className = 'peek'; peek.setAttribute('role', 'dialog'); document.body.appendChild(peek);
let peekFor = null, peekT = null;
function showPeek(el){
  const id = el.dataset.ref, c = C[id]; if (!c) return;
  peekFor = el;
  peek.style.setProperty('--pc', colorOf(id));
  peek.innerHTML = `<div class="k">TURN ${stageOf(id).n} · ${esc(baseOf(id).name.toUpperCase())} · IDEA ${G.step[id]}</div><b>${esc(c.t)}</b>${el.dataset.why ? `<p class="pwhy">${esc(el.dataset.why)}</p>` : ''}<p>${esc(c.s)}</p><a href="#idea/${id}">${c.written ? 'Open this idea →' : 'See where it fits →'}</a>`;
  const r = el.getBoundingClientRect(), w = Math.min(340, innerWidth - 24);
  let x = Math.min(innerWidth - w - 12, Math.max(12, r.left + r.width / 2 - w / 2));
  peek.style.left = x + 'px';
  const below = r.bottom + 10, ph = 170;
  peek.style.top = (below + ph < innerHeight ? below : Math.max(12, r.top - ph - 10)) + 'px';
  peek.classList.add('on');
}
function hidePeek(){ peek.classList.remove('on'); peekFor = null; }
document.addEventListener('mouseover', e => {
  if (isTouch) return;
  const el = e.target.closest('[data-ref]');
  if (el && !el.closest('.peek')){ clearTimeout(peekT); peekT = setTimeout(() => showPeek(el), 280); }
  else if (!e.target.closest('.peek')){ clearTimeout(peekT); peekT = setTimeout(hidePeek, 200); }
});
document.addEventListener('click', e => {
  const el = e.target.closest('.ref');
  if (isTouch && el && peekFor !== el){ e.preventDefault(); showPeek(el); return; }
  if (!e.target.closest('.peek') && !el) hidePeek();
});
addEventListener('scroll', () => { if (isTouch) hidePeek(); }, {passive: true});

/* The Map is one place with three ways of seeing it. */
const MAP_LENSES = [['dive', 'Fly', 'Fly to any idea and see what it stands on'], ['atlas', 'Subjects', 'Start from a school subject'], ['genome', 'Genome', 'Every idea in one table']];
const mapLens = on => `<nav class="mlens" aria-label="Ways to see the map">${MAP_LENSES.map(([k, t, d]) => `<a href="#${k}"${k === on ? ' class="on" aria-current="page"' : ''} title="${d}">${t}</a>`).join('')}</nav>`;

/* ---------- The 3D map: one instance, moved between views ---------- */
let mapP = null, mapI = null;
const webgl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
function getMap(opts){
  if (!webgl) return Promise.resolve(null);
  if (!mapP) mapP = import('./map3d.js').then(m => (mapI = m.createMap(opts))).catch(() => null);
  return mapP;
}

/* ---------- Home ---------- */
/* ---------- Home: the idea in one line, then shown working ---------- */
/* Five real questions, each answered live by the engine, so the home page shows the product
   doing its one job: taking something you know and walking it into AI, link by link. */
const HOME_ROUTES = [
  {q: 'What connects the periodic table to ChatGPT?', to: 'ChatGPT'},
  {q: 'What connects neurons and synapses to face unlock?', to: 'Face unlock'},
  {q: 'What connects coordinates to AI that draws pictures?', to: 'AI that draws pictures'},
  {q: 'What connects musical notation to ChatGPT?', to: 'ChatGPT'},
  {q: 'What connects entropy to ChatGPT?', to: 'ChatGPT'}
];
const HOME_ASK = ['Is attention in psychology the same as attention in AI?', 'What do I need before backprop?', 'Why should I learn the chain rule?'];
let homeRoutesCache = null, homeIO = null;
function homeRoutes(){
  if (homeRoutesCache) return homeRoutesCache;
  const E = eng(); if (!E) return [];
  return (homeRoutesCache = HOME_ROUTES.map(r => {
    const a = E.ask(r.q); if (!a.ok || a.path.length < 2) return null;
    const link = id2 => a.edges.map(x => E.edge(x)).find(e => e && ((e.from === a.path[id2 - 1] && e.to === a.path[id2]) || (e.to === a.path[id2 - 1] && e.from === a.path[id2])));
    const first = link(1);
    return {...r, path: a.path, type: first ? first.type : null, why: first ? first.why || '' : '', drafts: a.trust ? a.trust.draft : 0};
  }).filter(Boolean));
}
const rowMeta = id => C[id] ? `AI · ${baseOf(id).name}` : WL && WL.byId[id] ? `${WL.subjectById[WL.byId[id].s].name} · ${yearsOf(WL.byId[id])}` : '';
const rowHref = id => C[id] ? `#idea/${id}` : `#atlas/${id}`;
function routeHtml(r){
  const T = r.type ? LTY(r.type) : {label: 'Linked', color: '#9fd9ec', dash: []};
  const n = r.path.length, at = i => i === 0 ? .1 : 1.05 + (i - 1) * .2;
  const end = at(n - 1), spark = .5 + Math.min(.9, .12 * n), hold = end + .35 + spark;
  const rows = r.path.map((id, i) => {
    const last = i === n - 1, next = r.path[i + 1];
    const seg = last ? '' : `--sd:${(at(i + 1) - at(i) - .12).toFixed(2)}s;--nn:${next ? nodeColor(next) : '#fff'};`;
    return `<li class="rs${i === 0 ? ' start' : ''}${last ? ' end' : ''}" style="--t:${at(i).toFixed(2)}s;--nc:${nodeColor(id)};${seg}">
      <a href="${rowHref(id)}"><b>${esc(nodeTitle(id))}</b>${i === 0 || last ? `<small>${esc(rowMeta(id))}</small>` : ''}</a>
      ${last && r.to ? `<span class="rland">${esc(r.to)}</span>` : ''}
      ${i === 0 ? `<div class="rlink" style="--tc:${T.color}"><span class="btype"><i class="${T.dash && T.dash.length ? 'dash' : ''}"></i>${esc(T.label)}</span>${r.why ? `<p>${esc(r.why)}</p>` : ''}</div>` : ''}
    </li>`;
  }).join('');
  return {hold, html: `
    <a class="rq" href="#ask/${encodeURIComponent(r.q)}">${esc(r.q)}</a>
    <ol class="rline${T.dash && T.dash.length ? ' dashed' : ''}" style="--lc:${T.color};--tend:${end.toFixed(2)}s;--sp:${spark.toFixed(2)}s;--tc2:${nodeColor(r.path[n - 1])}" aria-label="${n - 1} step${n === 2 ? '' : 's'}">
      ${rows}<i class="rspark" aria-hidden="true"></i>
    </ol>
    <div class="rnote" style="--tend:${end.toFixed(2)}s"><span>${n - 1} step${n === 2 ? '' : 's'}</span><a href="#ask/${encodeURIComponent(r.q)}">Full answer <span class="ar">→</span></a></div>`};
}
function playRoute(card, i, fresh){
  const R = homeRoutes(); if (!R.length || !card.isConnected) return;
  i = (i + R.length) % R.length; card.dataset.i = i;
  const body = $('.rbody', card), {hold, html} = routeHtml(R[i]);
  const put = () => {
    body.innerHTML = html; body.classList.remove('out');
    if (sculpt) sculpt.light(R[i].path, routeTimes(R[i].path.length));
    const ol = $('.rline', body), dots = $$('.rs', ol);
    /* The spark travels from the first dot to the last, so it needs the real distance. */
    requestAnimationFrame(() => { const a = dots[0].getBoundingClientRect(), b = dots[dots.length - 1].getBoundingClientRect(); ol.style.setProperty('--h', `${Math.round(b.top - a.top)}px`); ol.classList.add('play'); });
    $$('.rdots button', card).forEach((d, k) => { d.classList.toggle('on', k === i); d.setAttribute('aria-selected', k === i); $('i', d).style.animationDuration = k === i ? `${(hold + 4.2).toFixed(2)}s` : ''; });
  };
  if (fresh || reduce()) return put();
  body.classList.add('out'); setTimeout(put, 260);
}
function mountRoutes(card){
  const R = homeRoutes(); if (!R.length){ card.remove(); return; }
  $('.rdots', card).innerHTML = R.map((r, k) => `<button role="tab" aria-label="${esc(r.q)}"><i></i></button>`).join('');
  $$('.rdots button', card).forEach((d, k) => d.addEventListener('click', () => playRoute(card, k)));
  /* The progress bar under the current dot is the clock: when it fills, the next route plays.
     It pauses while you point at, focus, or scroll away from the card, and never runs with
     reduced motion, so nothing moves on its own for people who have asked it not to. */
  /* Point at a row and its idea is ringed on the sculpture behind the card. */
  card.addEventListener('pointerover', e => { const a = e.target.closest('.rbody a[href^="#idea/"]'); if (sculpt) sculpt.focus(a ? a.getAttribute('href').slice(6) : null); });
  card.addEventListener('pointerleave', () => { if (sculpt) sculpt.focus(null); });
  card.addEventListener('animationend', e => { if (e.animationName === 'rprog' && document.body.dataset.view === 'home') playRoute(card, +card.dataset.i + 1); });
  if (homeIO) homeIO.disconnect();
  if ('IntersectionObserver' in window){ homeIO = new IntersectionObserver(([en]) => card.classList.toggle('off', !en.isIntersecting), {threshold: .25}); homeIO.observe(card); }
  sizeRoutes(card);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => sizeRoutes(card));
  playRoute(card, 0, true);
}
/* Every route is laid out once, out of sight, so the card keeps the height of the longest one
   and nothing on the page jumps when the next route plays. */
function sizeRoutes(card){
  const body = $('.rbody', card); if (!body || !card.isConnected || !body.offsetWidth) return;
  body.style.minHeight = '';
  const probe = document.createElement('div');
  probe.className = 'rbody'; probe.setAttribute('aria-hidden', 'true');
  probe.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;left:${body.offsetLeft}px;top:0;width:${body.offsetWidth}px`;
  card.appendChild(probe);
  let h = 0; homeRoutes().forEach(r => { probe.innerHTML = routeHtml(r).html; h = Math.max(h, probe.offsetHeight); });
  probe.remove(); body.style.minHeight = h + 'px';
}
let homeResizeT = null;
addEventListener('resize', () => { clearTimeout(homeResizeT); homeResizeT = setTimeout(() => { const c = $('#v-home .route'); if (c && document.body.dataset.view === 'home') sizeRoutes(c); }, 200); });
const coreArt = {
  door: () => {
    const cs = ['#2dd4bf', '#60a5fa', '#f472b6', '#a78bfa', '#e7c59a'];
    return `<svg viewBox="0 0 240 120" aria-hidden="true">${cs.map((c, k) => { const y = 16 + k * 22; return `<path class="dr" d="M34 ${y} C 110 ${y}, 130 60, 196 60" stroke="${c}" style="--k:${k}"/><circle cx="30" cy="${y}" r="4.5" fill="${c}"/>`; }).join('')}<circle class="dn" cx="202" cy="60" r="9"/></svg>`;
  },
  eight: () => {
    const pairs = [['D', 'P'], ['R', 'M'], ['O', 'E'], ['L', 'C']], wave = (s) => { let d = ''; for (let x = 16; x <= 224; x += 4) d += `${x === 16 ? 'M' : 'L'}${x} ${(60 + s * 34 * Math.sin((x - 20) / 100 * 2 * Math.PI)).toFixed(1)}`; return d; };
    return `<svg viewBox="0 0 240 120" aria-hidden="true"><path class="strand" d="${wave(1)}"/><path class="strand" d="${wave(-1)}"/>${pairs.map(([a, b], k) => { const x = 45 + k * 50, up = k % 2 ? 1 : -1, y1 = 60 + up * 34, y2 = 60 - up * 34; return `<g class="rung" style="--k:${k}"><line x1="${x}" y1="${y1}" x2="${x}" y2="60" stroke="${O.BASES[a].color}"/><line x1="${x}" y1="60" x2="${x}" y2="${y2}" stroke="${O.BASES[b].color}"/><circle cx="${x}" cy="${y1}" r="4" fill="${O.BASES[a].color}"/><circle cx="${x}" cy="${y2}" r="4" fill="${O.BASES[b].color}"/></g>`; }).join('')}</svg>`;
  },
  depth: () => `<svg viewBox="0 0 240 120" aria-hidden="true">${[0, 1, 2, 3, 4].map(k => `<g class="lv" style="--k:${k}"><circle cx="30" cy="${16 + k * 22}" r="${6 - k}" fill="#9fd9ec" opacity="${1 - k * .17}"/><rect x="46" y="${16 + k * 22 - (5 - k) / 2}" width="${170 - k * 22}" height="${5 - k * .8}" rx="2" fill="#9fd9ec" opacity="${.9 - k * .17}"/></g>`).join('')}</svg>`
};
const HOOK = [['maths','ChatGPT'],['physics','quantum computers'],['statistics','fraud checks'],['logic','AI agents'],['probability','spam filters'],['biology','AlphaFold']];
let hookT = 0;
function startHook(){
  clearInterval(hookT); let i = 0;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  hookT = setInterval(() => {
    const a = document.getElementById('rwA'), b = document.getElementById('rwB');
    if (!a || !a.isConnected){ clearInterval(hookT); return; }
    a.classList.add('out'); b.classList.add('out');
    setTimeout(() => { i = (i + 1) % HOOK.length; a.textContent = HOOK[i][0]; b.textContent = HOOK[i][1] + '.'; a.classList.remove('out'); b.classList.remove('out'); }, 420);
  }, 3200);
}

/* The four promises under the hero. Each is a door into the thing it describes, with live numbers. */
function homeHooks(){
  const deep = 'cross-entropy', anc = C[deep] ? G.ancestors(deep).size : 0;
  const lay = C[deep] ? new Set([...G.ancestors(deep), deep].map(x => G.level[x])).size - 1 : 0;
  const many = WL ? Object.keys(WL.toGenome).filter(id => C[id] && new Set(WL.toGenome[id].map(x => WL.byId[x.w] && WL.byId[x.w].s)).size >= 3).length : 0;
  const H = [
    ['#roots/' + deep, 'Go down the rabbit hole', `Cross-entropy rests on ${anc} other ideas, ${lay} layers deep. See every one, then climb back up.`],
    ['#idea/attention', 'Pick your depth', 'Every idea five ways: a picture, plain words, how it works, the maths, and what is still unsolved.'],
    ['#atlas', 'Start from school', `${WL ? WL.concepts.length : 0} topics from ${WL ? WL.SUBJECTS.length : 0} subjects, from fractions to the eye, each one a door into AI.`],
    ['#across', 'One idea, many fields', `${many} ideas you have already met in maths, physics, biology or music, under another name.`]
  ];
  return `<div class="hooks">${H.map(([h, t, d], i) => `<a class="hook" href="${h}" style="--i:${i}"><b>${t}</b><span>${d}</span><i aria-hidden="true">→</i></a>`).join('')}</div>
    <p class="proof">${G.ids.length} ideas · ${G.edges.filter(e => ['req', 'vs', 'pair', 'isa', 'part', 'uses', 'guards'].includes(e.type)).length.toLocaleString('en-GB')} links between them, each with a reason · free, open, no sign-up</p>`;
}
/* "Where are you starting from?": five starting points, each with a first step and three questions that are known to answer well. */
const WHO = [
  {k: 'pupil', t: 'At school', c: '#3E7BD6', line: 'Start from a topic you are learning now, and see where it leads in AI.', go: ['#atlas', 'Pick a school subject'],
   q: ['Where does the maths I am learning show up in AI?', 'What is a vector?', 'How does ChatGPT work?']},
  {k: 'teacher', t: 'Teaching', c: '#2F9E6E', line: 'Find the bridge from your syllabus to the AI your students already use.', go: ['#atlas', 'Browse topics by subject'],
   q: ['How does probability connect to AI?', 'How do I explain gradient descent to a class?', 'Is attention in psychology the same as attention in AI?']},
  {k: 'switch', t: 'Changing career', c: '#D9952B', line: 'Learn it in order, one idea at a time, from a single prediction to agents.', go: ['#journey', 'Start the journey'],
   q: ['Where do I start with machine learning?', 'What do I need before transformers?', 'What is a foundation model?']},
  {k: 'work', t: 'Working with AI', c: '#7262E0', line: 'Get straight to the ideas behind the tools you meet at work, and their limits.', go: ['#idea/language-model', 'Begin with language models'],
   q: ['How do banks spot unusual card payments', 'What is RAG?', 'Why do models make things up?']},
  {k: 'research', t: 'Researching', c: '#D35F8E', line: 'Go down to the roots of an idea, across fields, to what is still unsolved.', go: ['#roots/cross-entropy', 'Go down to the roots'],
   q: ['How is entropy in physics related to cross entropy?', 'What is still unsolved about attention?', 'What do I need before backprop?']}
];
function mountWho(root){
  if (!root) return;
  const tabs = $('.whotabs', root), panel = $('.whopanel', root);
  let pick = 0; try { const k = localStorage.getItem('gb.who'); const i = WHO.findIndex(w => w.k === k); if (i >= 0) pick = i; } catch (e) {}
  tabs.innerHTML = WHO.map((w, i) => `<button type="button" role="tab" id="who-${w.k}" aria-controls="whop" style="--c:${w.c}">${w.t}</button>`).join('');
  const show = (i, remember) => {
    pick = i; const w = WHO[i];
    [...tabs.children].forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
    panel.setAttribute('aria-labelledby', 'who-' + w.k);
    panel.innerHTML = `<div class="whoin" style="--c:${w.c}"><p class="whol">${esc(w.line)}</p>
      <div class="askex">${w.q.map(q => `<a href="#ask/${encodeURIComponent(q)}">${esc(q)}</a>`).join('')}</div>
      <a class="whogo" href="${w.go[0]}">${esc(w.go[1])} <span class="ar">→</span></a></div>`;
    if (remember){ try { localStorage.setItem('gb.who', w.k); } catch (e) {} }
  };
  tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show([...tabs.children].indexOf(b), true); });
  tabs.addEventListener('keydown', e => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
    e.preventDefault(); const i = (pick + d + WHO.length) % WHO.length; show(i, true); tabs.children[i].focus();
  });
  show(pick, false);
}
/* The living sculpture behind the hero: every idea a point of light, strung in reading order. */
let sculpt = null;   /* window.GBHero.sculpt, for the checks */
/* AI ideas take their turn's colour; ideas from maths, computing and the other fields keep their own. */
const sculptStage = id => { const c = C[id], B = O.BASES[c.b]; return B && B.backbone ? null : O.stageById[c.st]; };
const sculptColour = id => { const st = sculptStage(id); return (st && st.color) || (O.BASES[C[id].b] || {}).color || '#7B828C'; };
const sculptLabel = id => { const st = sculptStage(id); return `<b>${esc(C[id].t)}</b><small>${st ? `Turn ${st.n} · ${esc(st.title)}` : esc(baseOf(id).name)}</small>`; };
function mountSculpture(host){
  if (sculpt){ sculpt.stop(); sculpt = null; }
  if (host && window.GBSculpture) window.GBHero = {sculpt: sculpt = window.GBSculpture.mount(host, {ids: G.journey, colour: sculptColour, label: sculptLabel, open: id => { location.hash = '#idea/' + id; },
    /* The open space beside the card, in the sculpture's own pixels: each route's destination is turned to sit there. */
    aim: (W, H) => {
      const card = $('.hhero .route'), hr = host.getBoundingClientRect(), top = Math.max(0, 70 - hr.top), bottom = Math.min(H, innerHeight - hr.top) - 40;
      if (!card || innerWidth <= 960) return {x: W * 0.62, y0: top + 20, y1: Math.min(bottom, H * 0.6)};
      const right = card.getBoundingClientRect().right - hr.left, edge = Math.min(hr.right, innerWidth) - hr.left;
      return {x: (right + edge) / 2, y0: top + 40, y1: bottom - 40};
    }})};
}
/* The route card and the sculpture light the same ideas at the same moments (see routeHtml's timings). */
const routeTimes = n => Array.from({length: n}, (_, i) => i === 0 ? .1 : 1.05 + (i - 1) * .2);
function renderHome(){
  const v = views.home, s = S(), last = s.last && C[s.last] ? s.last : null;
  const first = G.journey[0];
  const topics = WL ? WL.concepts.length : 0, subjects = WL ? WL.SUBJECTS.length : 0;
  v.innerHTML = `
  <section class="hhero"><div class="sculpt" aria-hidden="true"></div><p class="sculpt-hint" aria-hidden="true">Every dot is one of ${G.ids.length.toLocaleString('en-GB')} ideas · point at one</p><div class="wrap hgrid">
    <div class="hlead">
      <div class="eyebrow">Free and open · the genome of AI</div>
      <h1 class="hookh" aria-label="The maths you’re learning runs ChatGPT. So does the rest of what you learn.">The <span class="rw" id="rwA">maths</span> you’re learning runs <span class="rw" id="rwB">ChatGPT.</span></h1>
      <p class="lead">Every idea behind modern AI, traced back to something you already met at school. Ask about anything you are learning, or stuck on, and follow it as deep as you want to go.</p>
      ${askBox('', false)}
      <div class="askex" aria-label="Questions to try">${HOME_ASK.map(q => `<a href="#ask/${encodeURIComponent(q)}">${esc(q)}</a>`).join('')}</div>
      ${homeHooks()}
    </div>
    <div class="route" aria-roledescription="carousel" aria-label="Five routes from school into AI">
      <div class="eyebrow live"><i></i>Worked out live from the graph</div>
      <div class="rbody" aria-live="polite"></div>
      <div class="rdots" role="tablist" aria-label="Choose a route"></div>
    </div>
  </div></section>

  <section class="sec who" aria-labelledby="whoh"><div class="wrap">
    <div class="eyebrow">Start where you are</div>
    <h2 id="whoh">Where are you starting from?</h2>
    <div class="whotabs" role="tablist" aria-label="Where are you starting from?"></div>
    <div class="whopanel" role="tabpanel" id="whop"></div>
  </div></section>

  <section class="sec hcore"><div class="wrap">
    <h2>Three ways in.</h2>
    <div class="cores">
      <a class="core" href="#atlas"><figure>${coreArt.door()}</figure><span class="ix">From school</span>
        <h3>Start from what you know</h3>
        <p>Fractions, the periodic table, a line of music. ${topics} topics from ${subjects} school subjects, each one a door into AI.</p>
        <span class="go">Pick a subject <span class="ar">→</span></span></a>
      <a class="core" href="${last ? `#idea/${last}` : '#journey'}"><figure>${coreArt.depth()}</figure><span class="ix">Step by step</span>
        <h3>Learn it in ${nTurns()} turns</h3>
        <p>From a single prediction to agents you can trust. Every idea has five depths, so you go as deep as you like.</p>
        <span class="go">${last ? `Continue with ${esc(C[last].t)}` : 'Start learning'} <span class="ar">→</span></span></a>
      <a class="core" href="#dive"><figure>${coreArt.eight()}</figure><span class="ix">The whole map</span>
        <h3>See how it all connects</h3>
        <p>All ${G.ids.length} ideas on one helix. Fly to any of them and see what it stands on and what it opens.</p>
        <span class="go">Open the map <span class="ar">→</span></span></a>
    </div>
  </div></section>

  <section class="sec endask"><div class="wrap">
    <h2>What are you stuck on?</h2>
    <p class="sub">Ask in your own words. glassbox shows where it fits, what it stands on, and where it leads.</p>
    ${askBox('', false)}
  </div></section>

  <footer class="foot"><div class="wrap"><span>glassbox · open source · writing CC BY-SA 4.0, code MIT · <a href="#open">For builders: API and MCP</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></span><span>Written in the open: ${written.length} of ${G.ids.length} ideas complete at all five depths. Every page is an AI-assisted draft until an expert has checked it. No adverts, no tracking.</span></div></footer>`;
  startHook();
  mountSculpture($('.sculpt', v));
  mountWho($('.who', v));
  mountRoutes($('.route', v));
  const cores = $('.cores', v);
  if ('IntersectionObserver' in window){ const io = new IntersectionObserver(([en]) => { if (en.isIntersecting){ cores.classList.add('seen'); io.disconnect(); } }, {threshold: .3}); io.observe(cores); }
  else cores.classList.add('seen');
}

/* ---------- Trails and reality checks on the home page ---------- */
function homeTrails(){
  if (!TR.list.length) return '';
  return `<section class="sec"><div class="wrap">
    <div class="eyebrow">Trails</div>
    <h2>Follow one idea through the whole genome.</h2>
    <p class="sub">A trail cuts across the turns and walks one thread in the order people discovered it: the abstract idea each step added, the landmark work, and the problem it left for the next.</p>
    ${TR.list.map(t => {
      const turns = [...new Set(t.steps.map(s => C[s.id] && C[s.id].st).filter(Boolean))].map(x => O.stageById[x]).sort((a, b) => a.n - b.n);
      return `<a class="trailcard" href="#trail/${t.id}" style="--c:${t.color}">
        <div class="tc-top"><span class="k">${t.steps.length} stops · ${esc(t.steps[0].year)} to today</span><h3>${esc(t.title)}</h3><p>${esc(t.q)}</p></div>
        <ol class="tc-acts">${t.acts.map(a => `<li><span>${esc(a.name)}</span></li>`).join('')}</ol>
        <div class="tc-turns">${turns.map(x => `<span style="--c:${x.color}">Turn ${x.n}</span>`).join('')}<span class="ar">Walk the trail →</span></div></a>`;
    }).join('')}
  </div></section>`;
}
function homeReality(){
  const picks = ['cleaning', 'tables', 'model'].filter(id => C[id] && C[id].real);
  if (!picks.length) return '';
  const lead = t => t.split(/(?<=\.)\s/)[0];
  return `<section class="sec"><div class="wrap">
    <div class="eyebrow">Reality checks</div>
    <h2>Every idea ends with something that really happened.</h2>
    <p class="sub">Theory sticks when you see what it cost someone. Each idea closes with a documented case: a success, a failure, or a number you can check.</p>
    <div class="realgrid">${picks.map(id => `<a class="realcard" href="#idea/${id}" style="--rc:${colorOf(id)}"><span class="k"><i></i>${esc(C[id].t)}</span><p>${esc(lead(C[id].real))}</p><span class="ar">Read the idea →</span></a>`).join('')}</div>
  </div></section>`;
}
function trailChips(id){
  const on = TR.onTrail[id];
  if (!on) return '';
  return on.map(o => { const t = TR.byId[o.trail];
    return `<a class="trailchip" href="#trail/${t.id}/${o.i + 1}" style="--c:${t.color}"><span class="tl">On a trail</span><b>${esc(t.title)}</b><span class="tn">stop ${o.i + 1} of ${t.steps.length}</span><span class="ar">→</span></a>`; }).join('');
}

/* ---------- One turn: the whole game, station by station ---------- */
function renderTurn(tid){
  const t = O.stageById[tid], v = views.turn, ids = stretch(tid);
  document.title = `Turn ${t.n}: ${t.title} · glassbox`;
  const done = ids.filter(isDone).length, wr = ids.filter(id => C[id].written);
  const mins = wr.reduce((a, id) => a + (C[id].min || 0), 0);
  const startAt = ids.find(id => C[id].written && !isDone(id)) || ids.find(id => !isDone(id)) || ids[0];
  const started = ids.some(isDone);
  const bb = ids.filter(id => G.backbone(id));
  const prev = O.TURNS[t.n - 2], next = O.TURNS[t.n];
  const trails = TR.list.filter(tr => tr.steps.some(s => C[s.id] && C[s.id].st === tid));
  v.style.setProperty('--c', t.color);
  v.innerHTML = `<div class="wrap turnpage">
    <header class="thead"><div class="eyebrow" style="color:${t.color}">Turn ${t.n} of ${O.TURNS.length}</div>
      <h1>${esc(t.title)}</h1><p class="tq">${esc(t.q)}</p><p class="ti">${esc(t.intro)}</p>
      <div class="tstats"><a href="#journey/${tid}"><b>${ids.length}</b><span>ideas · see them all →</span></a><a href="#journey/${tid}"><b>${wr.length}</b><span>written at five depths →</span></a>${mins ? `<a href="#idea/${startAt}"><b>${mins}</b><span>minutes · start reading →</span></a>` : ''}<a href="#dna"><b>${done}</b><span>understood · your progress →</span></a></div>
      <div class="meter tmeter"><i style="width:${ids.length ? 100 * done / ids.length : 0}%"></i></div>
      <div class="cta"><a class="btn p" href="#idea/${startAt}">${started ? 'Continue' : 'Start the turn'} <span class="ar">→</span></a><a class="btn s" href="#journey/${tid}">See it as a list</a></div>
    </header>

    <section class="game">
      <div class="eyebrow">The whole game</div>
      <h2>${esc(t.project)}</h2>
      <p class="sub">One working system, built in eight stations. Science and engineering alternate the way a real project does: gather, store, shape, score, train, run, serve, watch.</p>
      <ol class="stations">${O.READ_ORDER.map((b, i) => {
        const B = O.BASES[b], cell = ids.filter(id => C[id].b === b), cd = cell.filter(isDone).length;
        return `<li class="station" style="--bc:${B.color}">
          <div class="sn"><span>${i + 1}</span></div>
          <div class="sc"><div class="sh">${badgeB(b)}<b>${esc(B.name)}</b><em>${esc(B.q)}</em><span class="sstrand">${B.strand === 'science' ? 'Science' : 'Systems'}</span></div>
            ${t.walk && t.walk[b] ? `<p class="swalk">${esc(t.walk[b])}</p>` : ''}
            <div class="spills">${cell.map(pill).join('') || '<span class="none">Nothing new here this turn.</span>'}</div>
            ${cell.length ? `<div class="minimap"><span>${cd} of ${cell.length}</span><div class="meter" style="--c:${B.color}"><i style="width:${100 * cd / cell.length}%"></i></div></div>` : ''}</div></li>`;
      }).join('')}</ol>
      ${bb.length ? `<div class="bbline"><div class="eyebrow">Picked up on the way</div><p>Maths and computing ideas this turn needs, each read just before the idea that first uses it.</p><div class="spills">${bb.map(pill).join('')}</div></div>` : ''}
    </section>

    ${trails.length ? `<section class="tturns"><div class="eyebrow">Trails through this turn</div>${trails.map(tr => `<a class="trailchip" href="#trail/${tr.id}" style="--c:${tr.color}"><span class="tl">Trail</span><b>${esc(tr.title)}</b><span class="tn">${tr.steps.filter(s => C[s.id] && C[s.id].st === tid).length} stops here</span><span class="ar">→</span></a>`).join('')}</section>` : ''}

    <nav class="tnav">${prev ? `<a href="#turn/${prev.id}" style="--c:${prev.color}"><small>← Turn ${prev.n}</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a class="r" href="#turn/${next.id}" style="--c:${next.color}"><small>Turn ${next.n} →</small><b>${esc(next.title)}</b></a>` : ''}</nav>
  </div>`;
}
const badgeB = b => { const B = O.BASES[b]; return `<span class="bb" style="--bc:${B.color}" title="${esc(B.name)}">${b}</span>`; };

/* ---------- A trail: one thread, in the order it was discovered ---------- */
function renderTrail(tid, stop){
  const t = TR.byId[tid], v = views.trail;
  document.title = `${t.title} · glassbox`;
  v.style.setProperty('--c', t.color);
  const actOf = i => t.acts.find(a => i >= a.from && i <= a.to);
  const turnChip = id => { const st = C[id] && O.stageById[C[id].st]; return st ? `<a class="tchip" href="#turn/${st.id}" style="--c:${st.color}">Turn ${st.n}</a>` : ''; };
  v.innerHTML = `<div class="wrap trailpage">
    <header class="thead"><div class="eyebrow" style="color:${t.color}">A trail through the genome · ${t.steps.length} stops</div>
      <h1>${esc(t.title)}</h1><p class="tq">${esc(t.q)}</p><p class="ti">${esc(t.intro)}</p>
      <div class="cta"><a class="btn p" href="#trail/${tid}/1">Walk it from the start <span class="ar">↓</span></a></div>
    </header>
    <ol class="trail">${t.steps.map((s, i) => {
      const c = C[s.id], a = actOf(i), first = a && a.from === i;
      return `${first ? `<li class="act"><span>${esc(a.name)}</span></li>` : ''}
      <li class="tstop" id="stop-${i + 1}">
        <div class="ty">${esc(s.year)}</div>
        <div class="tb"><div class="tk"><span>Stop ${i + 1}</span>${turnChip(s.id)}${badge(s.id)}</div>
          <h3><a href="#idea/${s.id}">${esc(c.t)}</a></h3>
          <p class="tab">${esc(s.abstract)}</p>
          <p class="tw">${MD.inline(s.what, ref)}</p>
          ${s.formula ? `<div class="tformula"><div class="math-d">${md('$$' + t.formula + '$$').replace(/^<div class="math-d">|<\/div>$/g, '')}</div><p>${esc(t.formulaNote)}</p></div>` : ''}
          ${s.toy && T.TOYS[s.toy] ? `<div class="toybox lightfig"><header><b>${esc(T.TOYS[s.toy].title)}</b><span>Hands on</span></header><div class="toy" data-toy="${s.toy}"></div></div>` : ''}
          ${s.paper ? `<p class="tp"><span>Landmark</span>${esc(s.paper)}</p>` : ''}
          <div class="tlinks">${[s.id, ...(s.also || [])].filter(x => C[x]).map(pill).join('')}</div>
          <p class="tl"><span>${i < t.steps.length - 1 ? 'What it left open' : 'Still open'}</span>${esc(s.left)}</p></div></li>`;
    }).join('')}</ol>
    <div class="trailend"><p>Every stop is an idea in the genome. Open one to read it at five depths, from a picture to the research frontier.</p><a class="btn s" href="#genome">See where they sit in the genome</a></div>
  </div>`;
  $$('.toy[data-toy]', v).forEach(el => T.TOYS[el.dataset.toy].fn(el));
  if (stop){ requestAnimationFrame(() => { const el = document.getElementById('stop-' + stop); if (el) scrollTo({top: el.getBoundingClientRect().top + scrollY - 80, behavior: reduce() ? 'auto' : 'smooth'}); }); }
}


/* ---------- How understanding spreads ----------
   Every idea rests on others. Its clarity is the share of everything beneath it that you
   already understand. Learn one idea and light flows up to everything that builds on it. */
const ANC = {};
const ancOf = id => ANC[id] || (ANC[id] = [...G.ancestors(id)]);
const knownSet = () => new Set(Object.keys(S().done).filter(id => C[id]));
function lightOf(K){
  const clarity = {}, reach = new Set();
  G.ids.forEach(id => {
    if (K.has(id)){ clarity[id] = 1; return; }
    const a = ancOf(id); clarity[id] = a.length ? a.filter(x => K.has(x)).length / a.length : 0;
    if (G.req(id).every(r => K.has(r))) reach.add(id);
  });
  return {known: K, clarity, reach};
}
/* What understanding one idea did, given everything else you know. */
function effectOf(id, K){
  const before = new Set(K); before.delete(id);
  const after = new Set(before); after.add(id);
  const unlocked = G.leadsTo(id).filter(d => !after.has(d) && G.req(d).every(r => after.has(r))).sort((a, b) => G.step[a] - G.step[b]);
  const desc = [...G.descendants(id)].filter(d => !after.has(d));
  const clearer = desc.map(d => { const a = ancOf(d), k = a.filter(x => before.has(x)).length; return {d, from: k / a.length, to: (k + 1) / a.length}; })
    .sort((x, y) => y.to - x.to || G.step[x.d] - G.step[y.d]);
  const hops = new Map(), q = [[id, 0]], seen = new Set([id]);
  while (q.length){ const [x, h] = q.shift(); if (h > 7) continue; G.leadsTo(x).forEach(y => { if (!seen.has(y)){ seen.add(y); if (!after.has(y)) hops.set(y, h + 1); q.push([y, h + 1]); } }); }
  const turns = new Set(desc.map(d => C[d].st));
  return {unlocked, clearer, hops, count: desc.length, turns: turns.size};
}
function rippleCard(id){
  const K = knownSet(), e = effectOf(id, K);
  return `<div class="ripplecard" style="--rc:${colorOf(id)}"><div class="k"><i></i>What that just did</div>
    <p>Understanding ${esc(lc(C[id].t))} made <b>${e.count}</b> idea${e.count === 1 ? '' : 's'} clearer, across ${e.turns} turn${e.turns === 1 ? '' : 's'}.${e.unlocked.length ? ' Now within reach:' : ''}</p>
    ${e.unlocked.length ? `<div class="rpills">${e.unlocked.slice(0, 6).map(pill).join('')}</div>` : ''}
    <a class="rlink" href="#dna/${id}">See it spread through your DNA <span class="ar">→</span></a></div>`;
}

let dnaP = null, dnaMap = null;
const dna = {mode: null, k: 50, focus: null, timer: null};
function renderDNA(arg){
  const v = views.dna, N = G.journey.length, mine = knownSet();
  if (!dna.mode || arg) dna.mode = mine.size ? 'mine' : 'replay';
  if (arg && !mine.has(arg) && mine.size) dna.mode = 'mine';
  document.title = 'You · glassbox';
  const ticks = O.TURNS.map(t => ({t, at: G.journey.findIndex(id => C[id].st === t.id)})).filter(x => x.at >= 0);
  const last = S().last && C[S().last] ? S().last : null;
  v.innerHTML = `<div class="dnapage">
    <header class="wrap dhead"><div class="eyebrow">You</div>
      <h1 data-acct-hi>${esc(youTitle())}</h1>
      <p class="youline">${mine.size ? `<b>${mine.size}</b> of ${G.ids.length} ideas understood.` : 'Nothing marked as understood yet.'}${last ? ` You were reading <a href="#idea/${last}">${esc(C[last].t)}</a>.` : ''}</p>
      <p class="youacct" data-acct-note>${acctNote()}</p>
      <div class="cta">${last ? `<a class="btn p" href="#idea/${last}">Continue <span class="ar">→</span></a>` : `<a class="btn p" href="#journey">Start learning <span class="ar">→</span></a>`}<a class="btn s" href="#check">Find my place</a></div>
      <h2 class="dsub">Your path</h2>${pathPicker(true)}
      <h2 class="dsub">Your DNA</h2>
      <p>Each idea you understand sends light up the helix into everything built on it.</p></header>
    <div class="dstage">
      <div class="dcanvas" id="dnaHost">${webgl ? '' : '<p class="nogl">Your browser cannot draw the 3D helix, but everything below still works.</p>'}</div>
      <div class="dlegend"><span><i class="l1"></i>Understood</span><span><i class="l2"></i>Within reach</span><span><i class="l3"></i>Partly clear</span><span><i class="l4"></i>Still dark</span></div>
    </div>
    <div class="wrap">
      <div class="dctl">
        <div class="dmode" role="tablist"><button data-m="mine" role="tab">Your progress${mine.size ? ` · ${mine.size}` : ''}</button><button data-m="replay" role="tab">Replay the journey</button></div>
        <div class="dscrub">
          <button class="dplay" aria-label="Play to the end of this turn">▶</button>
          <div class="dtrack"><input type="range" min="0" max="${N}" value="${dna.k}" aria-label="How far along the journey">
            <div class="dticks">${ticks.map(x => `<span style="left:${100 * x.at / N}%;--c:${x.t.color}" title="Turn ${x.t.n}">${x.t.n}</span>`).join('')}</div></div>
        </div>
        <p class="dpos" aria-live="polite"></p>
      </div>
      <div class="dstats"></div>
      <div class="dgrid"><section class="dripple" id="dRipple"></section><section class="drungs" id="dRungs"></section></div>
      <div style="height:80px"></div>
    </div></div>`;

  const range = $('.dtrack input', v);
  const K = () => dna.mode === 'mine' ? knownSet() : new Set(G.journey.slice(0, dna.k));
  const paintAll = (opts = {}) => {
    const k = K(), L = lightOf(k);
    $$('.dmode button', v).forEach(b => { const on = b.dataset.m === dna.mode; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    v.classList.toggle('replay', dna.mode === 'replay');
    range.value = dna.k;
    const at = G.journey[dna.k - 1];
    $('.dpos', v).innerHTML = dna.mode === 'replay'
      ? (dna.k ? `If you had read the first <b>${dna.k}</b> ideas, up to <a href="#idea/${at}">${esc(C[at].t)}</a> in turn ${O.stageById[homeStage(at)].n}.` : 'Nothing understood yet: the whole genome is dark.')
      : (k.size ? `Your own progress: <b>${k.size}</b> idea${k.size === 1 ? '' : 's'} understood.` : 'You have not marked any ideas yet. Try the replay, or <a href="#check">find your place</a>.');
    const partly = G.ids.filter(id => !k.has(id) && L.clarity[id] > 0).length;
    const mean = G.ids.reduce((a, id) => a + L.clarity[id], 0) / G.ids.length;
    $('.dstats', v).innerHTML = [[k.size, 'understood', '#e9f0f3'], [L.reach.size, 'within reach', '#fcd34d'], [partly, 'partly clear', '#9fd9ec'], [Math.round(100 * mean) + '%', 'of the groundwork for the whole genome']]
      .map(([n, t, c]) => `<div><b style="${c ? `color:${c}` : ''}">${n}</b><span>${t}</span></div>`).join('');
    renderRungs(k, L);
    if (opts.focus !== false){
      const recent = dna.mode === 'replay' ? G.journey.slice(Math.max(0, dna.k - 8), dna.k).reverse() : [...k].sort((a, b) => S().done[b] - S().done[a]).slice(0, 8);
      const best = recent.reduce((m, x) => { const n = effectOf(x, k).count; return n > m.n ? {x, n} : m; }, {x: recent[0], n: -1}).x;
      dna.focus = opts.id || (dna.mode === 'mine' && arg && C[arg] ? arg : best) || null;
      renderRipple(dna.focus, k, L, opts.ripple);
    }
    if (dnaMap) dnaMap.setLight(L);
  };
  const renderRungs = (k, L) => {
    const frame = b => { const ids = G.ids.filter(id => C[id].b === b), n = ids.filter(id => k.has(id)).length, cl = ids.reduce((a, id) => a + L.clarity[id], 0) / ids.length; return {ids, n, cl}; };
    const half = (b, side) => { const B = O.BASES[b], f = frame(b);
      return `<div class="rh ${side}" style="--bc:${B.color}"><div class="rt">${side === 'l' ? `${badgeB(b)}<b>${esc(B.name)}</b>` : `<b>${esc(B.name)}</b>${badgeB(b)}`}</div><em>${esc(B.q)}</em>
        <div class="rbar"><i class="cl" style="width:${(100 * f.cl).toFixed(1)}%"></i><i class="kn" style="width:${(100 * f.n / f.ids.length).toFixed(1)}%"></i></div><small>${f.n} of ${f.ids.length} understood · ${Math.round(100 * f.cl)}% clear</small></div>`; };
    const bbRow = (b) => { const B = O.BASES[b], f = frame(b); return `<div class="rbb" style="--bc:${B.color}"><b>${esc(B.short)}</b><div class="rbar"><i class="cl" style="width:${(100 * f.cl).toFixed(1)}%"></i><i class="kn" style="width:${(100 * f.n / f.ids.length).toFixed(1)}%"></i></div><small>${f.n} of ${f.ids.length}</small></div>`; };
    $('#dRungs', v).innerHTML = `<div class="eyebrow">Your frames of thought</div><h2>Eight questions you learn to ask of any AI system.</h2>
      <p class="sub">Each rung pairs a question about the science with one about the engineering. As both halves fill, you start asking both of anything new you meet.</p>
      <div class="rungs">${[['D', 'P'], ['R', 'M'], ['O', 'E'], ['L', 'C']].map(([a, b]) => `<div class="rrow">${half(a, 'l')}<span class="rj" style="--a:${O.BASES[a].color};--b:${O.BASES[b].color}"></span>${half(b, 'r')}</div>`).join('')}</div>
      <div class="rbbs">${Object.keys(O.BASES).filter(b => O.BASES[b].backbone && G.ids.some(id => C[id].b === b)).map(bbRow).join('')}</div>`;
  };
  const renderRipple = (id, k, L, doRipple, fly) => {
    const box = $('#dRipple', v);
    if (!id){ box.innerHTML = `<div class="eyebrow">The ripple</div><h2>Pick any idea on the helix.</h2><p class="sub">You will see what understanding it does to everything built on it, or what still stands between you and it.</p><a class="btn s" href="#idea/${G.journey[0]}">Start with the first idea</a>`; dnaMap && dnaMap.focusOn(null); return; }
    const c = C[id], tags = [id];
    if (k.has(id)){
      const e = effectOf(id, k); tags.push(...e.unlocked.slice(0, 4));
      const pr = pairsOf(id);
      box.innerHTML = `<div class="eyebrow">The ripple</div><div class="rk" style="--rc:${colorOf(id)}"><i></i>Because you understand</div>
        <h2><a href="#idea/${id}">${esc(c.t)}</a></h2>
        <p class="sub">It sends light into <b>${e.count}</b> idea${e.count === 1 ? '' : 's'} that build on it, across ${e.turns} turn${e.turns === 1 ? '' : 's'} of the helix.</p>
        <div class="rgrp"><small>Now within reach because of it</small>${e.unlocked.length ? `<div class="rpills">${e.unlocked.map(pill).join('')}</div>` : `<p class="none">Nothing is one step away because of it alone; its light reaches further up.</p>`}</div>
        ${e.clearer.length ? `<div class="rgrp"><small>Clearer now</small>${e.clearer.slice(0, 6).map(x => crow(x.d, x.from, x.to)).join('')}${e.clearer.length > 6 ? `<p class="none">and ${e.clearer.length - 6} more, a little each.</p>` : ''}</div>` : ''}
        ${pr.length ? `<div class="rgrp"><small>${O.BASES[c.b].strand === 'science' ? 'Made real by, on the other strand' : 'The science it makes real'}</small><div class="rpills">${pr.map(pill).join('')}</div></div>` : ''}
        <div class="rgrp rframe" style="--bc:${colorOf(id)}"><small>Frame of thought it strengthens</small><p>${badge(id)}<span><b>${esc(baseOf(id).name)}</b> · ${esc(baseOf(id).q)}</span></p></div>
        ${!reduce() && webgl ? '<button class="mini rplay">Replay the ripple</button>' : ''}`;
      $('.rplay', box)?.addEventListener('click', () => dnaMap && dnaMap.ripple(id, e.hops));
      if (dnaMap){ dnaMap.focusOn(id, tags, fly && 1.9); if (doRipple) setTimeout(() => dnaMap.ripple(id, e.hops), 700); }
    } else {
      const a = ancOf(id), miss = a.filter(x => !k.has(x)), have = a.length - miss.length;
      const next = miss.filter(x => L.reach.has(x)).sort((p, q) => G.step[p] - G.step[q]);
      const ready = L.reach.has(id);
      tags.push(...next.slice(0, 5));
      box.innerHTML = `<div class="eyebrow">The ripple</div><div class="rk" style="--rc:${colorOf(id)}"><i></i>${ready ? 'Within reach' : `Not yet understood · ${Math.round(100 * L.clarity[id])}% clear`}</div>
        <h2><a href="#idea/${id}">${esc(c.t)}</a></h2>
        <p class="sub">${a.length ? `It rests on <b>${a.length}</b> idea${a.length === 1 ? '' : 's'}; you understand <b>${have}</b> of them.` : 'It rests on nothing: a starting point.'} ${ready ? 'Everything it needs is in place, so it is ready to read.' : ''}</p>
        ${a.length ? `<div class="rgrp"><small>How much of its groundwork you have</small>${crow(id, L.clarity[id], L.clarity[id])}</div>` : ''}
        ${!ready && next.length ? `<div class="rgrp"><small>Your next steps towards it</small><div class="rpills">${next.slice(0, 6).map(pill).join('')}</div></div>` : ''}
        <a class="btn s" href="#idea/${ready || !next.length ? id : next[0]}">${ready || !next.length ? 'Read it now' : `Start with ${esc(lc(C[next[0]].t))}`} <span class="ar">→</span></a>`;
      if (dnaMap) dnaMap.focusOn(id, tags, fly && 1.9);
    }
  };
  const crow = (d, from, to) => `<a class="crow" href="#idea/${d}" style="--rc:${colorOf(d)}"><span>${esc(C[d].t)}</span><span class="cb"><i style="width:${(100 * from).toFixed(1)}%"></i><i class="g" style="left:${(100 * from).toFixed(1)}%;width:${(100 * (to - from)).toFixed(1)}%"></i></span><b>${Math.round(100 * to)}%</b></a>`;

  $$('.dmode button', v).forEach(b => b.addEventListener('click', () => { stop(); dna.mode = b.dataset.m; paintAll({ripple: true}); }));
  const stop = () => { clearInterval(dna.timer); dna.timer = null; $('.dplay', v).textContent = '▶'; };
  range.addEventListener('input', () => { stop(); dna.mode = 'replay'; dna.k = +range.value; paintAll({focus: false}); dnaMap && dnaMap.focusOn(null, G.journey[dna.k - 1] ? [G.journey[dna.k - 1]] : null); });
  range.addEventListener('change', () => { dna.mode = 'replay'; dna.k = +range.value; paintAll({ripple: true}); });
  $('.dplay', v).addEventListener('click', () => {
    if (dna.timer) return stop();
    dna.mode = 'replay';
    if (dna.k >= N) dna.k = 0;
    const end = (ticks.find(x => x.at > dna.k) || {at: N}).at;
    $('.dplay', v).textContent = '❚❚';
    dna.timer = setInterval(() => {
      dna.k = Math.min(end, dna.k + 1); paintAll({focus: false});
      if (dna.k >= end){ stop(); paintAll({ripple: true}); }
    }, Math.max(40, 2600 / Math.max(1, end - dna.k)));
  });

  paintAll({ripple: !!arg});
  if (webgl){
    if (!dnaP) dnaP = import('./map3d.js').then(m => (dnaMap = m.createMap({onSelect: id => { if (!id) return; renderRippleFor(id, true); }}))).catch(() => null);
    dnaP.then(m => { if (!m || document.body.dataset.view !== 'dna') return; m.mount($('#dnaHost', v)); paintAll({ripple: !!arg || dna.mode === 'replay'}); });
  }
  renderRippleFor = (id, fly) => { const k = K(); dna.focus = id; renderRipple(id, k, lightOf(k), k.has(id), fly); if (innerWidth < 900) $('#dRipple', v).scrollIntoView({behavior: reduce() ? 'auto' : 'smooth', block: 'start'}); };
}
let renderRippleFor = () => {};


/* ---------- Find anything: an idea, or what you are learning at school ---------- */
const SCH = O.SCHOOL || {byWord: [], LANDMARKS: [], ROLES: {}};

/* ---------- Your path: how deep you read and which ideas are on your way ----------
   The same map serves a curious beginner and a researcher. A path sets the depth every
   idea opens at, and which ideas are on your way; nothing is ever hidden. */
const PATHS = [
  {id: 'curious', name: 'Curious', who: 'New to AI, no maths needed', depth: 2, blurb: 'The big ideas in plain words, and why they matter.'},
  {id: 'student', name: 'Student', who: 'At school or university', depth: 3, blurb: 'Every idea in order, with worked examples you can follow by hand.'},
  {id: 'practitioner', name: 'Practitioner', who: 'Building with AI at work', depth: 4, blurb: 'Every idea you build with, down to the code and the trade-offs.'},
  {id: 'researcher', name: 'Researcher', who: 'PhD and beyond', depth: 5, blurb: 'Everything, including the maths, the papers and the open questions.'}];
const pathOf = () => PATHS.find(p => p.id === S().path) || null;
let spineSet = null;
const onPath = (id, p = S().path) => {
  if (!p || p === 'student' || p === 'researcher') return true;
  if (G.backbone(id)) return false;
  if (p === 'practitioner') return true;
  spineSet = spineSet || new Set(SCH.LANDMARKS.flatMap(l => [l.id, ...(l.spine || [])]));
  const c = C[id]; return c.k === 'idea' || c.k === 'risk' || c.gate || spineSet.has(id);
};
function setPath(id){
  const P = PATHS.find(p => p.id === id); if (!P) return;
  S().path = id; S().depth = P.depth; store.save();
  toast(`Your path: ${P.name}. Ideas open at “${O.DEPTHS[P.depth - 1].name}”; change the depth on any page.`);
  current = null; route();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-path]'); if (b){ e.preventDefault(); setPath(b.dataset.path); } });
const pathPicker = (big) => {
  const cur = S().path;
  return big
    ? `<div class="pathpick">${PATHS.map(p => `<button class="pcard${p.id === cur ? ' on' : ''}" data-path="${p.id}"><span class="pdepth">${'●'.repeat(p.depth)}${'○'.repeat(5 - p.depth)}</span><b>${p.name}</b><small>${p.who}</small><span>${p.blurb}</span></button>`).join('')}</div>`
    : `<div class="pathbar"><span>Your path</span><div class="mlens">${PATHS.map(p => `<a href="#" data-path="${p.id}"${p.id === cur ? ' class="on"' : ''} title="${esc(p.who)}">${p.name}</a>`).join('')}</div></div>`;
};

/* The route through an idea: from something met at school, through this idea, to something
   in the world people recognise (ChatGPT, agents, quantum computers that break codes). */
function routeOf(id){
  let start = null, up = [id];
  const own = (WL && WL.toGenome[id]) || [];
  const pick = list => list.find(x => x.type !== 'false') || null;
  if (own.length && pick(own)) start = pick(own).w;
  else {
    const seen = new Set([id]), q = [...G.req(id)];
    while (q.length){ const x = q.shift(); if (seen.has(x)) continue; seen.add(x);
      const d = WL && WL.toGenome[x] && pick(WL.toGenome[x]);
      if (d){ start = d.w; up = shortestUp(x, id) || [x, id]; break; }
      q.push(...G.req(x)); }
  }
  let best = null;
  SCH.LANDMARKS.forEach(l => { const p = climbTo(id, l); if (p && (!best || p.length < best.p.length)) best = {l, p}; });
  return {start, up, down: best ? best.p.slice(1) : [], land: best ? best.l : null};
}
const ICO = {
  now: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3L5 14h6l-1 7 8-11h-6z"/></svg>',
  route: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8 18h5a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h5"/></svg>',
  ahead: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>'
};
function nowPanel(id){
  const c = C[id], r = routeOf(id);
  const chip = (x, cls = '') => `<a class="rchip ${cls}${isDone(x) ? ' done' : ''}" href="#idea/${x}" data-ref="${x}" style="--pc:${colorOf(x)}">${esc(C[x].t)}</a>`;
  const gap = n => n > 0 ? `<span class="rgap">+${n}</span>` : '';
  const arr = '<i class="rarr" aria-hidden="true"></i>';
  const before = r.up.slice(0, -1), after = r.down.slice(0, -1), lastUp = before.slice(-2), firstDown = after.slice(0, 2);
  const steps = [...before, ...r.down];
  const total = (r.start ? 1 : 0) + before.length + r.down.length, at = (r.start ? 1 : 0) + before.length + 1;
  const left = r.down.filter(x => !isDone(x)).length;
  const topic = r.start && WL.byId[r.start], subj = topic && WL.subjectById[topic.s];
  const routeHtml = (r.start || r.down.length) ? `<div class="np"><span class="nk">${ICO.route}Your route</span>
      <div class="rstrip">${topic ? `<a class="rchip school" href="#atlas/${topic.id}" style="--pc:${WL.FIELDS[subj.field].color}">${esc(topic.t)}</a>${arr}` : ''}${gap(before.length - lastUp.length)}${lastUp.map(x => chip(x) + arr).join('')}<span class="rchip here" style="--pc:${colorOf(id)}">${esc(c.t)}</span>${r.down.length ? arr + firstDown.map(x => chip(x) + arr).join('') + gap(after.length - firstDown.length) + (r.land ? `<a class="rchip land" href="#idea/${r.land.id}" data-ref="${r.land.id}">${esc(r.land.name)}</a>` : '') : ''}</div>
      <p class="rcap">${(() => { const from = topic ? `${esc(topic.t)} (${esc(subj.name)}, ${yearsOf(topic)})` : 'the first ideas', inSteps = (r.start ? 1 : 0) + before.length;
        if (!r.down.length && r.land) return `From ${from} to here in ${inSteps} step${inSteps === 1 ? '' : 's'}. This is where the route arrives: ${esc(r.land.name)}.`;
        if (!r.land) return `From ${from} to here in ${inSteps} step${inSteps === 1 ? '' : 's'}.`;
        return `From ${from} to ${esc(r.land.name)} in ${total} steps. You are ${inSteps} in, ${r.down.length} to go${r.down.length && !left ? ', and you have read them all' : ''}.`; })()}</p></div>` : '';
  if (!c.now && !c.ahead && !routeHtml) return '';
  const role = homeStage(id) === 't9' ? 'Quantum engineers and researchers' : SCH.ROLES[c.b], P = pathOf();
  return `<section class="nowp" aria-label="Why this idea matters">
    ${c.now ? `<div class="np"><span class="nk">${ICO.now}Today</span><p>${MD.inline(c.now, ref)}</p></div>` : ''}
    ${routeHtml}
    ${c.ahead ? `<div class="np"><span class="nk">${ICO.ahead}Where it's heading</span><p>${MD.inline(c.ahead, ref)}</p></div>` : ''}
    <p class="nwho">${role ? `Used most by ${esc(role.toLowerCase())}.` : ''}${P ? ` ${onPath(id) ? `On your ${esc(P.name.toLowerCase())} path` : `Off your ${esc(P.name.toLowerCase())} path, but here if you want it`}.` : ` <a href="#journey" class="linkish">Choose your path</a> to set how deep it opens.`}</p>
  </section>`;
}
const norm = t => (t || '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
function findAll(q){
  q = norm(q); if (!q) return [];
  const out = new Map();
  const add = (key, score, r) => { const cur = out.get(key); if (!cur || cur.score < score) out.set(key, {...r, score}); };
  const score = (t, q) => t === q ? 100 : t.startsWith(q) ? 82 : (' ' + t).includes(' ' + q) ? 70 : t.includes(q) ? 55 : (q.length > 4 && t.length > 3 && q.includes(t)) ? 50 : 0;
  if (WL) WL.concepts.forEach(c => {
    let best = score(norm(c.t), q), term = null;
    c.aka.forEach(a => { const sc = score(norm(a), q) - 2; if (sc > best){ best = sc; term = a; } });
    if (best) add(c.id, best + 4, {kind: 'w', id: c.id, term});
  });
  if (WL) WL.SUBJECTS.forEach(sj => { const sc = Math.max(score(norm(sj.name), q), score(norm(sj.short), q)); if (sc) add('subject-' + sj.id, sc + 6, {kind: 's', id: sj.id}); });
  G.ids.forEach(id => { const c = C[id], t = norm(c.t); const sc = t === q || norm(id) === q ? 96 : t.startsWith(q) ? 76 : (' ' + t).includes(' ' + q) ? 66 : t.includes(q) ? 50 : q.length > 3 && norm(c.s).includes(q) ? 22 : 0; if (sc) add(id, sc + (c.written ? 3 : 0), {kind: 'g', id}); });
  return [...out.values()].sort((a, b) => b.score - a.score).slice(0, 9);
}
let pal = null;
function openFinder(prefill = ''){
  if (!pal){
    pal = document.createElement('div'); pal.className = 'pal'; pal.setAttribute('role', 'dialog'); pal.setAttribute('aria-label', 'Find an idea');
    pal.innerHTML = `<div class="palbox"><div class="palin"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" autocomplete="off" spellcheck="false" placeholder="What are you learning? Try displacement or the periodic table" aria-label="Search ideas and school topics"><kbd>esc</kbd></div><ul class="palres" role="listbox"></ul>
      <p class="palhint">Any school topic, a whole subject, or an idea in the AI genome. You will see where it sits and what it lights up.</p></div>`;
    document.body.appendChild(pal);
    const inp = $('input', pal), ul = $('ul', pal);
    let sel = 0, res = [];
    const draw = () => {
      res = findAll(inp.value);
      const qv = inp.value.trim(), question = /\?$/.test(qv) || qv.split(/\s+/).length >= 3 || /^(what|where|how|why|is|are|does|do|which|who|can)\b/i.test(qv);
      if (qv) res[question ? 'unshift' : 'push']({kind: 'ask', q: qv});
      const firstDive = res.find(r => (r.kind === 'w' || r.kind === 'g' || (!r.kind && C[r.id])) && diveResolve(r.id));
      if (qv && firstDive && !question) res.splice(Math.min(res.length, 1), 0, {kind: 'dive', id: firstDive.id});
      ul.innerHTML = res.length ? res.map((r, i) => {
        let title, sub, col;
        if (r.kind === 'dive') return `<li role="option" aria-selected="${i === sel}" class="askrow${i === sel ? ' on' : ''}" data-i="${i}"><span class="pdot ask"></span><span class="pt"><b>Dive into “${esc(nodeTitle(r.id))}”</b><small>Fly in on the 3D map: what it stands on, what it opens, every depth</small></span><span class="pk">↵</span></li>`;
        if (r.kind === 'ask') return `<li role="option" aria-selected="${i === sel}" class="askrow${i === sel ? ' on' : ''}" data-i="${i}"><span class="pdot ask"></span><span class="pt"><b>Ask: “${esc(r.q)}”</b><small>An answer from the graph, with the route lit on the Atlas</small></span><span class="pk">↵</span></li>`;
        if (r.kind === 'w'){ const c = WL.byId[r.id], sj = WL.subjectById[c.s]; title = c.t; col = WL.FIELDS[sj.field].color; sub = `${sj.name} · ${yearsOf(c)}${r.term && norm(r.term) !== norm(c.t) ? ` · “${esc(r.term)}”` : ''}`; }
        else if (r.kind === 's'){ const sj = WL.subjectById[r.id]; title = sj.name; col = WL.FIELDS[sj.field].color; sub = `School subject · ${WL.concepts.filter(c => c.s === sj.id).length} topics`; }
        else { const c = C[r.id], st = stageOf(r.id); title = c.t; col = colorOf(r.id); sub = `AI genome · Turn ${st.n} · ${esc(baseOf(r.id).name)}`; }
        return `<li role="option" aria-selected="${i === sel}" class="${i === sel ? 'on' : ''}" data-i="${i}"><span class="pdot" style="--c:${col}"></span><span class="pt"><b>${esc(title)}</b><small>${sub}</small></span><span class="pk">↵</span></li>`; }).join('')
        : inp.value.trim() ? `<li class="empty">Nothing yet for “${esc(inp.value)}”. Try a shorter word.</li>` : `<li class="sugg">${['vectors', 'periodic table', 'displacement', 'neurons', 'memory', 'binary', 'grammar', 'chess'].map(t => `<button data-t="${t}">${t}</button>`).join('')}</li>`;
      $$('.sugg button', ul).forEach(b => b.addEventListener('click', () => { inp.value = b.dataset.t; sel = 0; draw(); inp.focus(); }));
    };
    const go = i => { const r = res[i]; if (!r) return; closeFinder(); location.hash = r.kind === 'ask' ? '#ask/' + encodeURIComponent(r.q) : r.kind === 'dive' ? '#dive/' + r.id : '#atlas/' + atlasKey(r); };
    inp.addEventListener('input', () => { sel = 0; draw(); });
    inp.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown'){ sel = Math.min(res.length - 1, sel + 1); draw(); e.preventDefault(); }
      else if (e.key === 'ArrowUp'){ sel = Math.max(0, sel - 1); draw(); e.preventDefault(); }
      else if (e.key === 'Enter'){ go(sel); }
      else if (e.key === 'Escape'){ closeFinder(); }
    });
    ul.addEventListener('click', e => { const li = e.target.closest('li[data-i]'); if (li) go(+li.dataset.i); });
    pal.addEventListener('click', e => { if (e.target === pal) closeFinder(); });
    pal._draw = draw;
  }
  const inp = $('input', pal); inp.value = prefill; pal._draw();
  pal.classList.add('on'); document.body.classList.add('palopen');
  setTimeout(() => inp.focus(), 30);
}
function closeFinder(){ if (pal){ pal.classList.remove('on'); document.body.classList.remove('palopen'); } }
document.addEventListener('keydown', e => {
  if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !e.target.closest('input,textarea'))){ e.preventDefault(); openFinder(); }
});
document.addEventListener('click', e => { if (e.target.closest('[data-find]')){ e.preventDefault(); openFinder(e.target.closest('[data-find]').dataset.find || ''); } });

/* ---------- Where does this fit? One idea, its neighbours and its climb to AI ---------- */
function shortestUp(a, b){
  const allowed = G.ancestors(b); allowed.add(b);
  const prev = new Map([[a, null]]), q = [a];
  while (q.length){ const x = q.shift(); if (x === b) break; G.leadsTo(x).forEach(y => { if (allowed.has(y) && !prev.has(y)){ prev.set(y, x); q.push(y); } }); }
  if (!prev.has(b)) return null;
  const path = []; for (let x = b; x; x = prev.get(x)) path.unshift(x); return path;
}
/* The climb from an idea to a landmark: the shortest way onto the landmark's spine, then up the spine. */
function climbTo(id, l){
  if (l.id === id) return [id];
  if (!G.ancestors(l.id).has(id)) return null;
  const spine = l.spine || [l.id], at = spine.indexOf(id);
  if (at >= 0) return spine.slice(at);
  let best = null;
  spine.forEach((s, j) => { if (j === spine.length - 1 || !G.ancestors(s).has(id)) return; const p = shortestUp(id, s); if (p && (!best || p.length < best.p.length)) best = {p, j}; });
  return best ? [...best.p, ...spine.slice(best.j + 1)] : shortestUp(id, l.id);
}
function fitInto(v, id, term, opts = {}){
  const c = C[id], K = knownSet(), L = lightOf(K), st = stageOf(id);
  if (c.lazy){ const p = needFull(id), h = location.hash; if (p) p.then(() => { if (location.hash === h && v.isConnected) fitInto(v, id, term, opts); }); }
  const firstPara = c.written && c.d && c.d[1] ? (md(c.d[1].body).match(/<p>([\s\S]*?)<\/p>/) || [])[1] : null;
  const chains = SCH.LANDMARKS.map(l => ({l, path: climbTo(id, l)})).filter(x => x.path)
    .sort((a, b) => (b.l.id === 'rlhf') - (a.l.id === 'rlhf') || a.path.length - b.path.length).slice(0, 4);
  const reqs = G.req(id), opens = G.leadsTo(id).sort((a, b) => G.step[a] - G.step[b]);
  const sib = new Map(); reqs.forEach(r => G.leadsTo(r).forEach(x => { if (x !== id) sib.set(x, (sib.get(x) || 0) + 1); }));
  const siblings = [...sib.entries()].sort((a, b) => b[1] - a[1] || Math.abs(G.step[a[0]] - G.step[id]) - Math.abs(G.step[b[0]] - G.step[id])).slice(0, 8).map(x => x[0]);
  const desc = [...G.descendants(id)], byBase = {};
  desc.forEach(d => { byBase[C[d].b] = (byBase[C[d].b] || 0) + 1; });
  const roles = Object.entries(byBase).sort((a, b) => b[1] - a[1]).slice(0, 6), maxR = roles.length ? roles[0][1] : 1;
  const N = G.journey.length, at = G.step[id], here = G.journey.findIndex(x => !K.has(x));
  const state = K.has(id) ? 'You understand this' : L.reach.has(id) ? 'Within your reach' : `${Math.round(100 * L.clarity[id])}% of its groundwork understood`;
  v.style.setProperty('--c', colorOf(id));
  v.innerHTML = `<div class="wrap fitpage">
    <header class="fhead">
      <div class="eyebrow">${opts.eyebrow || 'Where does this fit?'}</div>
      ${term ? `<p class="fterm">You searched for <b>${esc(term)}</b>. In AI, that is:</p>` : ''}
      <h1>${esc(c.t)}</h1>
      <p class="flead">${firstPara || esc(c.s)}</p>
      <div class="floc"><a class="tchip" href="#turn/${homeStage(id)}" style="--c:${O.stageById[homeStage(id)].color}">Turn ${O.stageById[homeStage(id)].n} · ${esc(O.stageById[homeStage(id)].title)}</a><span class="fb">${badge(id)}${esc(baseOf(id).name)}</span><span>Idea ${at} of ${N}</span><span class="fst ${K.has(id) ? 'k' : L.reach.has(id) ? 'r' : ''}">${state}</span></div>
      <div class="cta"><a class="btn p" href="#idea/${id}">${c.written ? 'Read it at five depths' : 'Open the idea'} <span class="ar">→</span></a><a class="btn s" href="#dna/${id}">See it in your DNA</a><button class="btn s" data-find="">Find another</button></div>
    </header>
    ${opts.school || ''}

    ${chains.length ? `<section class="fsec climb">
      <div class="eyebrow">The climb to AI</div>
      <h2>From ${esc(term || lc(c.t))} to the AI you know.</h2>
      <div class="ctabs" role="tablist">${chains.map((x, i) => `<button role="tab" class="${i ? '' : 'on'}" data-i="${i}">${esc(x.l.name)}</button>`).join('')}</div>
      <div class="ladder" id="ladder"></div>
    </section>` : `<section class="fsec"><div class="eyebrow">The climb to AI</div><h2>This idea is near the top already.</h2><p class="sub">Nothing on our list of landmarks builds on it, because it sits close to where AI meets the world: judgement, trust and how systems are run.</p></section>`}

    <section class="fsec">
      <div class="eyebrow">What comes with it</div>
      <h2>Its neighbourhood in the genome.</h2>
      <div class="fgrid">
        <div class="fcol"><small>It builds on</small>${reqs.length ? reqs.map(pill).join('') : '<p class="none">Nothing: it is a starting point.</p>'}</div>
        <div class="fcol"><small>Learned alongside</small>${siblings.length ? siblings.map(pill).join('') : '<p class="none">It stands on its own here.</p>'}</div>
        <div class="fcol"><small>It opens the way to</small>${opens.length ? opens.slice(0, 10).map(pill).join('') + (opens.length > 10 ? `<p class="none">and ${opens.length - 10} more</p>` : '') : '<p class="none">Nothing yet: it is near the top.</p>'}</div>
        ${pairsOf(id).length ? `<div class="fcol"><small>${O.BASES[c.b].strand === 'science' ? 'Made real by' : 'Makes real'}</small>${pairsOf(id).map(pill).join('')}</div>` : ''}
      </div>
    </section>

    <section class="fsec">
      <div class="eyebrow">Where it sits on your journey</div>
      <h2>Idea ${at} of ${N}${K.size ? `; you have understood ${K.size}` : ''}.</h2>
      <div class="jbar">${O.TURNS.map(t => { const ids = G.journey.filter(x => homeStage(x) === t.id), d = ids.filter(x => K.has(x)).length;
        return `<a class="jseg" href="#turn/${t.id}" style="--c:${t.color};flex:${ids.length}" title="Turn ${t.n}: ${esc(t.title)}"><i style="width:${100 * d / ids.length}%"></i><span>${t.n}</span></a>`; }).join('')}
        <span class="jmark" style="left:${100 * (at - 0.5) / N}%"><b>${esc(c.t)}</b></span>
        ${here > 0 ? `<span class="jyou" style="left:${100 * here / N}%"><b>You</b></span>` : ''}</div>
      <p class="goalnote">Each coloured block is a turn of the helix, sized by how many ideas it holds. The bright part is what you have understood.</p>
    </section>

    ${desc.length ? `<section class="fsec">
      <div class="eyebrow">Who uses it in real work</div>
      <h2>${desc.length} idea${desc.length === 1 ? '' : 's'} further up depend on it.</h2>
      <p class="sub">Grouped by the part of the genome they sit in, and the people whose daily work that is.</p>
      <div class="roles">${roles.map(([b, n]) => `<div class="role" style="--bc:${O.BASES[b].color}"><span class="rname">${badgeB2(b)}${esc(SCH.ROLES[b] || O.BASES[b].name)}</span><span class="rbar2"><i style="width:${100 * n / maxR}%"></i></span><b>${n}</b></div>`).join('')}</div>
    </section>` : ''}

    ${c.real ? `<aside class="real" style="--rc:${colorOf(id)};margin:10px 0 0"><div class="k"><i aria-hidden="true"></i>Reality check</div><p>${MD.inline(c.real, ref)}</p></aside>` : ''}
    <div style="height:100px"></div>
  </div>`;

  const ladder = i => {
    const x = chains[i], box = $('#ladder', v); if (!x) return;
    drawLadder(box, x, term, K, opts.from);
    $$('.ctabs button', v).forEach(b => b.classList.toggle('on', +b.dataset.i === i));
  };
  $$('.ctabs button', v).forEach(b => b.addEventListener('click', () => ladder(+b.dataset.i)));
  ladder(0);
}
/* One climb, drawn as a ladder: optionally a school topic at the bottom, then up the genome. */
function drawLadder(box, x, term, K, from){
  {
    const turns = new Set(x.path.map(p => homeStage(p))).size;
    box.innerHTML = `<p class="lsum">${x.path.length - 1 ? `<b>${x.path.length - 1}</b> step${x.path.length === 2 ? '' : 's'} across <b>${turns}</b> turn${turns === 1 ? '' : 's'} of the helix, each idea resting on the one below.` : 'This idea is the landmark itself.'}</p>
      <ol class="rungs2">${from ? `<li class="bottom school" style="--bc:${from.color};--d:0ms"><a href="${from.href}"><span class="node"></span><span class="lt"><small>${esc(from.sub)}</small><b>${esc(from.title)}</b><em><span class="btype sm" style="--tc:${from.typeColor}"><i></i>${esc(from.typeName)}</span> ${esc(from.why)}</em></span></a></li>` : ''}${x.path.map((p, j) => { const pc = C[p], ps = O.stageById[homeStage(p)], top = j === x.path.length - 1, bottom = j === 0 && !from;
        return `<li class="${top ? 'top' : ''} ${bottom ? 'bottom' : ''} ${K.has(p) ? 'known' : ''}" style="--bc:${colorOf(p)};--d:${(j + (from ? 1 : 0)) * 110}ms">
          <a href="#atlas/${p}"><span class="node"></span><span class="lt"><small>${top ? esc(x.l.name) : bottom ? (term ? `What you are learning` : 'Where you start') : j === 0 ? 'In the AI genome' : `Step ${j}`} · Turn ${ps.n}</small><b>${esc(pc.t)}</b><em>${esc(pc.s)}</em></span></a></li>`; }).join('')}</ol>`;
    requestAnimationFrame(() => { const ol = $('.rungs2', box); if (ol) ol.style.setProperty('--h', Math.max(0, ol.offsetHeight - 90) + 'px'); });
  }
}
const badgeB2 = b => { const B = O.BASES[b]; return `<span class="bb" style="--bc:${B.color}">${B.glyph || b}</span>`; };


/* ---------- The Atlas: every school subject around the AI genome ---------- */
const WL = O.WORLD || null;
const yearsOf = c => c.y[0] === c.y[1] ? `Year ${c.y[0]}` : `Years ${c.y[0]}–${c.y[1]}`;
const stagesOf = c => WL.STAGES.filter(s => s.to >= c.y[0] && s.from <= c.y[1]).map(s => s.name).join(', ').replace(/, ([^,]*)$/, ' and $1');
const atlasKey = h => h.kind === 's' ? 'subject-' + h.id : h.id + (h.term ? '/' + encodeURIComponent(h.term) : '');
const atlasParse = key => !key || !WL ? null : key.startsWith('subject-') && WL.subjectById[key.slice(8)] ? {kind: 's', id: key.slice(8)} : WL.byId[key] ? {kind: 'w', id: key} : C[key] ? {kind: 'g', id: key} : null;
const TYPE_ORDER = ['same', 'maths', 'inspired', 'built', 'used', 'like', 'false'];
const atlasInst = {};
function mountAtlas(host, onSelect, key = 'home'){
  if (!WL || !window.GBA || !host) return null;
  if (atlasInst[key]) atlasInst[key].destroy();
  const a = GBA.createAtlas(host, {onSelect});
  a.setYear(S().year);
  atlasInst[key] = a;
  return a;
}
const yearSub = y => y ? `Grade ${y - 1} · age ${y + 4} to ${y + 5}` : 'Set it to see what school has already given you';
function atlasHead(home){
  const y = S().year;
  return `<div class="ahead${home ? ' home' : ''}">
    ${home ? '<div class="eyebrow">The genome of artificial intelligence</div>' : mapLens('atlas')}
    <h1>${home ? 'Everything you learn leads somewhere.' : 'Every subject, joined to AI.'}</h1>
    <p class="lead">${home ? `Every subject at school, laid out year by year, around the ${G.ids.length} ideas that make up AI. Touch a topic and watch where it goes.` : 'Each lane is a school subject, Year 1 on the left to Year 13 on the right, with AI running through the middle. Touch any topic to see where it leads.'}</p>
    <div class="actl">
      ${askBox('', false)}
      <div class="ayear" role="group" aria-label="Your school year"><span>I am in</span><button class="ystep" data-y="-1" aria-label="Earlier year">−</button><b class="yval">${y ? 'Year ' + y : 'any year'}</b><button class="ystep" data-y="1" aria-label="Later year">+</button><small class="ysub">${yearSub(y)}</small></div>
    </div>
  </div>`;
}
function askExamples(n = 3){ return `<div class="askex" aria-label="Questions to try">${EX_Q.slice(0, n).map(q => `<a href="#ask/${encodeURIComponent(q)}">${esc(q)}</a>`).join('')}</div>`; }
function atlasLegend(){
  return `<div class="alegend">${TYPE_ORDER.map(k => { const T = WL.TYPES[k]; return `<span title="${esc(T.blurb)}" style="--tc:${T.color}"><i class="${T.dash.length ? 'dash' : ''}"></i>${T.name}</span>`; }).join('')}</div><p class="ynote">${yearNote()}</p>`;
}
function yearNote(){
  const y = S().year; if (!WL) return '';
  if (!y) return `${WL.concepts.length} school topics across ${WL.SUBJECTS.length} subjects, following the British pathway: the English National Curriculum, IGCSE and the IB Diploma.`;
  const learned = WL.concepts.filter(c => c.y[0] <= y), gs = new Set();
  learned.forEach(c => c.b.forEach(([g, t]) => { if (t !== 'false') gs.add(g); }));
  return `By Year ${y}, school has already given you <b>${learned.length}</b> of these topics. Between them they lead into <b>${gs.size}</b> ideas in the AI genome, lit on the helix.`;
}
function wireAtlasHead(v){
  $$('.ystep', v).forEach(b => b.addEventListener('click', () => {
    let y = S().year, d = +b.dataset.y;
    y = !y ? 6 : y + d; if (y < 1) y = null; if (y > 13) y = 13;
    store.set('year', y);
    $$('.yval').forEach(e => { e.textContent = y ? 'Year ' + y : 'any year'; });
    $$('.ysub').forEach(e => { e.textContent = yearSub(y); });
    $$('.ynote').forEach(e => { e.innerHTML = yearNote(); });
    Object.values(atlasInst).forEach(a => a && a.setYear(y));
    const sel = atlasParse((location.hash.match(/^#atlas\/([^/]+)/) || [])[1]);
    if (document.body.dataset.view === 'atlas' && sel && sel.kind === 'w') renderLens(sel, null);
  }));
}
function renderAtlas(key, term){
  const v = views.atlas;
  if (!WL){ v.innerHTML = '<div class="wrap"><p>The Atlas could not load.</p></div>'; return; }
  const sel = atlasParse(key);
  if (!$('#atlasHost', v) || !atlasInst.page){
    v.innerHTML = `<div class="atlaspage"><div class="wrap">${atlasHead(false)}</div><div class="lens" id="lens"></div><div class="wrap athead"><h2>Every topic at once</h2><p>Each row is a subject, Year 1 on the left to Year 13 on the right. Tap any bar to see the topic and where it leads in AI.</p></div><div class="atlas-host" id="atlasHost"></div><div class="wrap">${atlasLegend()}</div></div>`;
    mountAtlas($('#atlasHost', v), h => selectInAtlas(h, true), 'page');
    wireAtlasHead(v);
    $('#lens', v).addEventListener('click', e => {
      const b = e.target.closest('[data-sel]'); if (!b) return;
      const [k, id] = b.dataset.sel.split(':');
      selectInAtlas({kind: k, id}, false);
      const host = $('#atlasHost', v);
      scrollTo({top: host.getBoundingClientRect().top + scrollY - 64, behavior: reduce() ? 'auto' : 'smooth'});
    });
  }
  atlasInst.page.select(sel);
  renderLens(sel, term ? decodeURIComponent(term) : null);
}
function selectInAtlas(h, scroll){
  history.pushState(null, '', '#atlas/' + atlasKey(h)); current = 'atlas' + location.hash;
  atlasInst.page.select(h); renderLens(h, null);
  if (scroll){
    const lens = $('#lens', views.atlas), r = lens.getBoundingClientRect();
    if (r.top > innerHeight - 120) scrollTo({top: scrollY + r.top - innerHeight + 280, behavior: reduce() ? 'auto' : 'smooth'});
  }
}
function renderLens(sel, term){
  const box = $('#lens', views.atlas); if (!box) return;
  box.style.removeProperty('--c');
  $('.atlaspage', views.atlas) && $('.atlaspage', views.atlas).classList.toggle('picked', !!sel);
  if (!sel){ document.title = 'Subjects · glassbox'; box.innerHTML = introLens(); return; }
  if (sel.kind === 'g'){ document.title = `${C[sel.id].t} · Subjects · glassbox`; fitInto(box, sel.id, term, {eyebrow: 'In the AI genome', school: schoolSection(sel.id)}); return; }
  if (sel.kind === 's'){ document.title = `${WL.subjectById[sel.id].name} · Subjects · glassbox`; box.innerHTML = subjectLens(sel.id); return; }
  document.title = `${WL.byId[sel.id].t} · Subjects · glassbox`;
  worldLens(box, sel.id);
}
const fieldOf = c => WL.FIELDS[WL.subjectById[c.s].field];
function bridgeCard(g, type, why){
  const T = WL.TYPES[type], st = stageOf(g);
  return `<button class="bridge${type === 'false' ? ' ff' : ''}" data-sel="g:${g}" style="--tc:${T.color};--gc:${colorOf(g)}">
    <span class="btype"><i class="${T.dash.length ? 'dash' : ''}"></i>${T.name}</span>
    <b>${esc(C[g].t)}</b><small>Turn ${st.n} · ${esc(baseOf(g).name)}</small><p>${esc(why)}</p></button>`;
}
function xrow(w, type, why){
  const c = WL.byId[w], sj = WL.subjectById[c.s], T = type ? WL.TYPES[type] : null;
  return `<button class="xrow" data-sel="w:${w}" style="--fc:${fieldOf(c).color}"><span class="xs"><i></i>${esc(sj.short)}</span><span class="xm"><b>${esc(c.t)}</b><em>${T ? `<span class="btype sm" style="--tc:${T.color}"><i class="${T.dash.length ? 'dash' : ''}"></i>${T.short}</span> ` : ''}${esc(why)}</em></span><span class="xy">${yearsOf(c)}</span></button>`;
}
function schoolSection(g){
  const xs = (WL.toGenome[g] || []).slice().sort((a, b) => TYPE_ORDER.indexOf(a.type) - TYPE_ORDER.indexOf(b.type));
  return `<section class="fsec"><div class="eyebrow">Where it shows up at school</div>
    <h2>${xs.length ? `${xs.length} school topic${xs.length === 1 ? '' : 's'} lead${xs.length === 1 ? 's' : ''} here.` : 'Nothing at school leads here directly yet.'}</h2>
    ${xs.length ? `<div class="xlinks">${xs.map(x => xrow(x.w, x.type, x.why)).join('')}</div>` : '<p class="sub">It builds on other ideas in the genome instead. Its neighbourhood is below.</p>'}</section>`;
}
function worldLens(box, wid){
  const c = WL.byId[wid], sj = WL.subjectById[c.s], F = fieldOf(c), y = S().year, K = knownSet();
  const bridges = [...c.b].sort((a, b) => TYPE_ORDER.indexOf(a[1]) - TYPE_ORDER.indexOf(b[1]));
  const primary = bridges.find(b => b[1] !== 'false') || bridges[0];
  const you = !y ? '' : y < c.y[0] ? `You will meet this in Year ${c.y[0]}, ${c.y[0] - y === 1 ? 'next year' : `${c.y[0] - y} years from now`}.` : y > c.y[1] ? `You met this in Year ${c.y[0]}.` : 'You are learning this now.';
  const cross = WL.cross[c.id] || [], shared = [];
  c.b.forEach(([g, t]) => { if (t === 'false') return; (WL.toGenome[g] || []).forEach(x => { if (x.w !== c.id && !cross.some(cr => cr.w === x.w) && !shared.some(sh => sh.w === x.w)) shared.push({w: x.w, g}); }); });
  const chains = SCH.LANDMARKS.map(l => ({l, path: climbTo(primary[0], l)})).filter(x => x.path)
    .sort((a, b) => (b.l.id === 'rlhf') - (a.l.id === 'rlhf') || a.path.length - b.path.length).slice(0, 4);
  box.style.setProperty('--c', F.color);
  box.innerHTML = `<div class="wrap lenswrap">
    <div class="lsub"><button class="lsubj" data-sel="s:${sj.id}" style="--fc:${F.color}"><i></i>${esc(sj.name)}</button><span>${yearsOf(c)} · ${stagesOf(c)}</span></div>
    <h2 class="ltitle">${esc(c.t)}</h2>
    <p class="lkid">${esc(c.k)}</p>
    ${you ? `<p class="lyou">${you}</p>` : ''}
    <section class="lsec"><div class="eyebrow">What it is in AI</div><h3>${c.b.length === 1 ? 'One link' : `${c.b.length} links`} into the genome.</h3>
      <div class="bridges">${bridges.map(([g, t, why]) => bridgeCard(g, t, why)).join('')}</div></section>
    ${cross.length || shared.length ? `<section class="lsec"><div class="eyebrow">Across your subjects</div><h3>Where else you meet it at school.</h3>
      <div class="xlinks">${cross.map(x => xrow(x.w, x.type, x.why)).join('')}${shared.slice(0, 8).map(x => xrow(x.w, null, `Also leads to ${C[x.g].t}.`)).join('')}</div></section>` : ''}
    ${chains.length ? `<section class="lsec climb"><div class="eyebrow">Where it leads</div><h3>From ${esc(lc(c.t))} to the AI you know.</h3>
      <div class="ctabs" role="tablist">${chains.map((x, i) => `<button role="tab" class="${i ? '' : 'on'}" data-i="${i}">${esc(x.l.name)}</button>`).join('')}</div>
      <div class="ladder" id="ladder"></div></section>` : ''}
    <div class="cta lcta"><a class="btn p" href="#dive/${c.id}">Dive in from here <span class="ar">→</span></a><a class="btn s" href="#idea/${primary[0]}">Read “${esc(C[primary[0]].t)}”</a><button class="btn s" data-find="">Find another</button></div>
  </div>`;
  const T = WL.TYPES[primary[1]];
  const from = {title: c.t, sub: `${sj.name} · ${yearsOf(c)}`, color: F.color, href: '#atlas/' + c.id, typeName: T.name, typeColor: T.color, why: primary[2]};
  const ladder = i => { const x = chains[i]; if (!x) return; drawLadder($('#ladder', box), x, null, K, from); $$('.ctabs button', box).forEach(b => b.classList.toggle('on', +b.dataset.i === i)); };
  $$('.ctabs button', box).forEach(b => b.addEventListener('click', () => ladder(+b.dataset.i)));
  ladder(0);
}
function subjectLens(sid){
  const sj = WL.subjectById[sid], F = WL.FIELDS[sj.field], cs = WL.concepts.filter(c => c.s === sid).sort((a, b) => a.y[0] - b.y[0]);
  const gs = new Set(), links = cs.reduce((a, c) => { c.b.forEach(([g]) => gs.add(g)); return a + c.b.length; }, 0);
  const per = O.TURNS.map(t => [...gs].filter(g => C[g].st === t.id).length), mx = Math.max(1, ...per);
  return `<div class="wrap lenswrap" style="--c:${F.color}">
    <div class="lsub"><span class="lfield" style="--fc:${F.color}"><i></i>${esc(F.name)}</span></div>
    <h2 class="ltitle">${esc(sj.name)}</h2>
    <p class="lkid">At The British International School Abu Dhabi: ${esc(sj.from)}.</p>
    <div class="sstats"><div><b>${cs.length}</b><span>topics in the Atlas</span></div><div><b>${links}</b><span>links into AI</span></div><div><b>${gs.size}</b><span>AI ideas it lights</span></div></div>
    <section class="lsec"><div class="eyebrow">Where it lands in the genome</div><h3>Which turns of the helix it feeds.</h3>
      <div class="tbars">${O.TURNS.map((t, i) => `<a href="#turn/${t.id}" style="--c:${t.color}"><span class="tb"><i style="height:${100 * per[i] / mx}%"></i></span><b>${per[i]}</b><small>Turn ${t.n}</small></a>`).join('')}</div></section>
    <section class="lsec"><div class="eyebrow">Its topics, stage by stage</div>
      ${WL.STAGES.map(stg => { const xs = cs.filter(c => c.y[0] >= stg.from && c.y[0] <= stg.to); return xs.length ? `<div class="stg"><h4>${stg.name} <small>Years ${stg.from}–${stg.to}</small></h4><div class="tchips">${xs.map(c => `<button data-sel="w:${c.id}" style="--fc:${F.color}">${esc(c.t)}<small>${c.b.length}</small></button>`).join('')}</div></div>` : ''; }).join('')}
    </section>
  </div>`;
}
function introLens(){
  const tries = ['ch-periodic-table', 'ph-displacement', 'ma-vectors', 'bi-neurons', 'ps-memory', 'ps-attention', 'cs-binary', 'en-vocabulary', 'ar-filters', 'hi-codebreaking'].filter(id => WL.byId[id]);
  return `<div class="wrap lenswrap">
    <div class="eyebrow">Start anywhere</div><h3 class="lh3">Try one of these, or pick a whole subject.</h3>
    <div class="tchips try">${tries.map(id => { const c = WL.byId[id]; return `<button data-sel="w:${id}" style="--fc:${fieldOf(c).color}">${esc(c.t)}<small>${esc(WL.subjectById[c.s].short)}</small></button>`; }).join('')}</div>
    <div class="subjgrid">${WL.SUBJECTS.map(sj => { const F = WL.FIELDS[sj.field], cs = WL.concepts.filter(c => c.s === sj.id), gs = new Set(cs.flatMap(c => c.b.map(b => b[0])));
      return `<button class="subj" data-sel="s:${sj.id}" style="--fc:${F.color}"><small>${esc(F.name)}</small><b>${esc(sj.name)}</b><span>${cs.length} topics · ${gs.size} AI ideas</span></button>`; }).join('')}</div>
  </div>`;
}

/* ---------- Ask: questions answered from the graph, and only from the graph ---------- */
let ENG = null;
const eng = () => ENG || (ENG = window.GBE && O.META ? GBE.fromSite(O) : null);
const EX_Q = ['Where does the periodic table fit?', 'How is displacement connected to gradient descent?', 'Is attention in psychology the same as attention in AI?', 'What do I need before backprop?', 'What connects coordinates to ChatGPT?', 'Why should I learn the chain rule?'];
const LTY = id => (O.META && O.META.linkTypes.find(t => t.id === id)) || {label: id, color: '#9fd9ec', dash: []};
const SEARCH_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';
function askBox(q, big){
  return `<form class="askbox${big ? ' big' : ''}" role="search" action="#">${SEARCH_ICON}<input name="q" type="search" enterkeyhint="go" value="${esc(q || '')}" placeholder="${big ? 'Ask how anything connects' : 'What are you learning? Ask anything'}" autocomplete="off" spellcheck="false" aria-label="Ask glassbox a question"><button type="submit">Ask</button></form>`;
}
document.addEventListener('submit', e => {
  const f = e.target.closest('.askbox'); if (!f) return;
  e.preventDefault(); const q = f.q.value.trim(); if (!q) return f.q.focus();
  location.hash = '#ask/' + encodeURIComponent(q);
});
const nodeColor = id => C[id] ? colorOf(id) : WL && WL.byId[id] ? fieldOf(WL.byId[id]).color : '#9fd9ec';
const nodeTitle = (id, labels = {}) => labels[id] || (C[id] ? C[id].t : WL && WL.byId[id] ? WL.byId[id].t : id);
const refsHtml = (t, labels) => esc(t).replace(/\[\[([^\]]+)\]\]/g, (_, id) => `<a class="aref" href="#atlas/${id}" style="--rc:${nodeColor(id)}">${esc(nodeTitle(id, labels))}</a>`).replace(/ → /g, '<span class="aar" aria-label="then">→</span>');
function answerHtml(a){
  let html = '', chain = null;
  const close = () => { if (chain){ html += `<ol class="chain">${chain}</ol>`; chain = null; } };
  a.blocks.forEach((b, i) => {
    if (b.kind === 'link' || b.kind === 'step' || b.kind === 'topic'){
      const T = b.type ? LTY(b.type) : null;
      const text = b.kind === 'link' ? b.text.replace(/^[^:]+:\s*/, '') : b.text;
      chain = (chain || '') + `<li style="--tc:${T ? T.color : 'var(--tx3)'};--d:${i}">${T ? `<span class="btype"><i class="${T.dash && T.dash.length ? 'dash' : ''}"></i>${esc(b.label || T.label)}</span>` : ''}<p>${refsHtml(text, a.labels)}</p></li>`;
      return;
    }
    close();
    html += b.kind === 'head' ? `<p class="a1">${refsHtml(b.text, a.labels)}</p>`
      : b.kind === 'lead' ? `<p class="alead">${refsHtml(b.text, a.labels)}</p>`
      : `<p class="a${b.kind === 'climb' ? ' aclimb' : b.kind === 'note' ? ' anote' : ''}" style="--d:${i}">${refsHtml(b.text, a.labels)}</p>`;
  });
  close();
  return html;
}
function traceSteps(a){
  const E = eng();
  return a.path.map((id, i) => {
    if (!i) return {id};
    const prev = a.path[i - 1];
    const e = a.edges.map(x => E.edge(x)).find(x => x && ((x.from === prev && x.to === id) || (x.from === id && x.to === prev)));
    const T = e ? LTY(e.type) : null;
    return {id, color: T && T.color !== '#ffffff' ? T.color : '#9fd9ec', dash: T && T.dash ? T.dash : []};
  });
}
const STATUS_WORD = {draft: 'Draft', checked: 'Checked', certified: 'Certified', derived: 'Worked out'};
function renderAsk(q){
  const v = views.ask, E = eng();
  if (!q){ v.innerHTML = `<div class="askpage"><div class="wrap ahead"><div class="eyebrow">Ask glassbox</div><h1>Ask how anything connects.</h1>${askBox('', true)}${askExamples(6)}</div></div>`; setTimeout(() => { const i = $('.askbox input', v); if (i && !isTouch) i.focus(); }, 60); return; }
  if (!E){ v.innerHTML = '<div class="wrap"><p>The engine could not load.</p></div>'; return; }
  const a = E.ask(q);
  /* A question in its own words needs the meaning index; fetch it once, then answer again. */
  if (a.wantsMeaning && !meaningP){ const h = location.hash; loadMeaning(E).then(ok => { if (ok && location.hash === h) renderAsk(q); }); }
  document.title = `${q} · Ask glassbox`;
  if (a.focus[0]) signal('asked', a.focus[0]);
  const alts = a.alternatives.length > 1 ? `<div class="aalt"><span>${a.ok ? 'Did you mean another one?' : 'Closest matches'}</span>${a.alternatives.map(x => `<a href="#atlas/${x.id}" style="--rc:${nodeColor(x.id)}">${esc(x.title)}<small>${esc(x.subjectName || (x.type === 'idea' ? 'AI genome' : ''))}</small></a>`).join('')}</div>` : '';
  const used = a.edges.map(id => E.edge(id)).filter(Boolean);
  v.innerHTML = `<div class="askpage"><div class="wrap">
    <div class="ahead askhead"><div class="eyebrow">Ask glassbox</div>${askBox(q, true)}</div>
    <article class="answer${a.ok ? '' : ' none'}" aria-live="polite">${answerHtml(a)}${alts}
      ${a.followups.length ? `<div class="askex follow">${a.followups.map(f => `<a href="#ask/${encodeURIComponent(f)}">${esc(f)}</a>`).join('')}</div>` : ''}
      ${used.length ? `<details class="aused"><summary>The ${used.length} link${used.length === 1 ? '' : 's'} this answer rests on</summary>
        <ol>${used.map(e => `<li><code>${esc(e.from)}</code> <span class="btype sm" style="--tc:${LTY(e.type).color}"><i class="${(LTY(e.type).dash || []).length ? 'dash' : ''}"></i>${esc(LTY(e.type).label)}</span> <code>${esc(e.to)}</code></li>`).join('')}</ol>
        <p>Every sentence above is put together from these links, their reasons and the definitions of the ideas they join. Nothing else is added.</p></details>` : ''}
    </article></div>
    <div class="atlas-host" id="askAtlas"></div>
    <div class="wrap">${atlasLegend()}</div>
  </div>`;
  const at = mountAtlas($('#askAtlas', v), h => { location.hash = '#atlas/' + atlasKey(h); }, 'ask');
  if (at){ if (a.path.length > 1) at.trace(traceSteps(a)); else if (a.focus[0]) at.select(atlasParse(a.focus[0])); }
}

/* ---------- The open graph: what the engine is, and how far to trust it ---------- */
document.addEventListener('change', e => { if (e.target.id === 'share') store.set('share', e.target.checked); });
function renderOpen(){
  const v = views.open, M = O.META, c = M.counts || {}, total = M.total || 0;
  const origin = location.origin && location.origin.startsWith('http') ? location.origin : 'https://glassbox.page';
  document.title = 'For builders · glassbox';
  v.innerHTML = `<div class="wrap openpage">
    <div class="ahead"><div class="eyebrow">For builders</div><h1>Build on the same map.</h1>
      <p class="lead">Everything on glassbox comes from one graph: ${G.ids.length} ideas in AI, ${WL ? WL.concepts.length : 0} school topics, and ${total.toLocaleString('en-GB')} typed links, each with its reason. The site, the answers and the API all read the same graph, so they can never disagree.</p></div>
    <section class="osec"><div class="eyebrow">Use it</div><h3>The same graph, for any app or AI.</h3>
      <pre class="code"><code># The whole graph
curl ${origin}/api/v1/graph.json
# One idea or topic, with its links
curl ${origin}/api/v1/nodes/ch-periodic-table.json
# As linked data (SKOS)
curl ${origin}/api/v1/graph.jsonld</code></pre>
      <p class="sub">AI assistants can use it directly through the Model Context Protocol. Add glassbox as a remote MCP server:</p>
      <pre class="code"><code>${origin}/mcp</code></pre>
      <p class="sub">Or ask a question over plain HTTP: <code>${origin}/api/ask?q=where does the periodic table fit</code>. Each answer lists the links it rests on.</p>
      <p class="sub">Writing is licensed CC BY-SA 4.0 and code MIT. Version ${esc(M.version || '')}.</p></section>
    <section class="osec"><div class="eyebrow">Help it learn</div><h3>Show us where the map is missing a step.</h3>
      <p class="sub">If you switch this on, glassbox sends one tiny note when you mark an idea as understood, get a check wrong, or ask about something. The note says which idea and what happened. Nothing else: no name, no account, no history. Many wrong answers on one idea usually mean a missing step before it.</p>
      <label class="share"><input type="checkbox" id="share" ${S().share ? 'checked' : ''}><span><i></i></span>Share anonymous learning signals from this device</label></section>
  </div>`;
}

/* ---------- Journey ---------- */
/* Learn: one card per turn. A goal or a single turn opens as a short list, never all
   692 ideas at once. */
function renderJourney(arg){
  const v = views.journey, goal = G.GOALS.find(g => g.id === arg), turn = O.stageById[arg];
  const last = S().last && C[S().last] ? S().last : null;
  const here = last || G.journey.find(id => !isDone(id)) || G.journey[0];
  document.title = 'Learn · glassbox';
  const stopRow = (id, inPath) => { const c = C[id];
    const cls = ['stop', isDone(id) ? 'done' : '', id === here ? 'here' : '', G.backbone(id) ? 'maths' : '', c.written ? '' : 'soon', onPath(id) ? '' : 'off'].join(' ');
    return `<a class="${cls}" href="#idea/${id}" style="--c:${colorOf(id)}"><span class="no">${G.step[id]}</span>${badge(id)}<span><b>${esc(c.t)}${c.gate ? '<span class="gate" title="Gateway idea">◆</span>' : ''}</b><span class="s">${esc(c.s)}</span></span></a>`; };
  const goals = `<div class="goals" role="tablist"><a class="chip${!goal && !turn ? ' on' : ''}" href="#journey">All ${nTurns()} turns</a>${G.GOALS.map(g => `<a class="chip${goal === g ? ' on' : ''}" href="#journey/${g.id}">${esc(g.title)}</a>`).join('')}</div>`;

  if (turn){
    const ids = stretch(turn.id), done = ids.filter(isDone).length;
    v.innerHTML = `<div class="wrap learn"><div class="jhead"><a class="jback" href="#journey">← All ${nTurns()} turns</a><div class="eyebrow" style="color:${turn.color}">Turn ${turn.n} of ${O.TURNS.length}</div><h1>${esc(turn.title)}</h1>
      <p>${ids.length} ideas, in reading order. ${done} understood.</p><div class="cta"><a class="btn s" href="#turn/${turn.id}">See the turn as one project</a></div></div>
      <section class="jstage" style="--c:${turn.color}"><div class="line">${ids.map(id => stopRow(id)).join('')}</div></section><div style="height:90px"></div></div>`;
    return;
  }
  if (goal){
    const p = G.path(goal.targets, isDone), inPath = new Set(p.all);
    v.innerHTML = `<div class="wrap learn"><div class="jhead"><div class="eyebrow">Learn · a goal</div><h1>${esc(goal.title)}.</h1>
      <p>${esc(goal.blurb)} ${p.all.length} ideas, ${p.todo.length ? `${p.todo.length} still to read.` : 'all done.'}</p></div>${goals}
      ${O.TURNS.map(t => { const ids = stretch(t.id).filter(id => inPath.has(id)); if (!ids.length) return '';
        return `<section class="jstage" style="--c:${t.color}"><header><span class="k">TURN ${t.n}</span><h2>${esc(t.title)}</h2></header><div class="line">${ids.map(id => stopRow(id)).join('')}</div></section>`; }).join('')}
      <div style="height:90px"></div></div>`;
    return;
  }
  v.innerHTML = `<div class="wrap learn">
    <div class="jhead"><div class="eyebrow">Learn</div><h1>Learn AI in ${nTurns()} turns.</h1>
      <p>Each turn builds one working system, from a line through some points to agents you can trust and machines that use quantum physics. Start at turn 1 and every idea arrives with what it needs.</p></div>
    ${pathOf() ? pathPicker(false) + `<p class="pathnote">${esc(pathOf().blurb)} Ideas open at “${O.DEPTHS[pathOf().depth - 1].name}”.</p>` : `<div class="pathask"><h2>Choose your path</h2><p>It sets how deep each idea opens and which ideas are on your way. You can change it, or the depth of any single idea, whenever you like.</p>${pathPicker(true)}</div>`}
    ${last ? `<a class="jcont" href="#idea/${last}" style="--c:${colorOf(last)}"><span><small>Pick up where you left off · turn ${stageOf(last).n}</small><b>${esc(C[last].t)}</b></span><span class="ar">→</span></a>` : ''}
    <ol class="chapters">${O.TURNS.map(t => {
      const ids = stretch(t.id); if (!ids.length) return '';
      const mine = ids.filter(id => onPath(id)), done = mine.filter(isDone).length, now = last && C[last].st === t.id, partial = mine.length < ids.length;
      return `<li><a class="chap${now ? ' now' : ''}" href="#turn/${t.id}" style="--c:${t.color}">
        <span class="k">Turn ${t.n}</span><h3>${esc(t.title)}</h3><p>${esc(t.project)}</p>
        <span class="cm"><span>${done ? `${done} of ${mine.length}` : partial ? `${mine.length} of ${ids.length} ideas on your path` : `${ids.length} ideas`}</span><span class="meter"><i style="width:${100 * done / Math.max(1, mine.length)}%"></i></span></span></a></li>`;
    }).join('')}</ol>
    <div class="jmore">
      <p>Already know some of this? <a href="#check">Find your place</a> in about ten questions.</p>
      <p class="k">Or learn towards one goal</p>${goals.replace(`<a class="chip on" href="#journey">All ${nTurns()} turns</a>`, '')}
    </div>
    <div style="height:90px"></div></div>`;
}

/* ---------- The genome table: the helix unrolled ---------- */


/* ---------- Down to the roots: everything an idea rests on, layer by layer, then a walk back up ---------- */
const rootsWords = (t, d = 0) => esc(t).split(/(\s+)/).map((w, i) => /\s/.test(w) ? w : `<span class="rwd" style="--i:${d + i / 2}">${w}</span>`).join('');
function rootsOf(id){
  const anc = [...G.ancestors(id)], all = [id, ...anc], by = {};
  all.forEach(x => (by[G.level[x]] = by[G.level[x]] || []).push(x));
  const levels = Object.keys(by).map(Number).sort((a, b) => b - a);
  levels.forEach(l => by[l].sort((a, b) => G.step[a] - G.step[b]));
  const school = new Map();
  all.forEach(x => ((WL && WL.toGenome[x]) || []).forEach(d => { if (!school.has(d.w)) school.set(d.w, {w: d.w, to: x, why: d.why}); }));
  const order = [...anc].sort((a, b) => G.level[a] - G.level[b] || G.step[a] - G.step[b]).concat(id);
  return {anc, all, by, levels, school: [...school.values()], order};
}
function renderRoots(id, mode){
  const v = views.roots;
  if (!C[id]){ v.innerHTML = '<div class="wrap"><p>Pick an idea first.</p></div>'; return; }
  const R = rootsOf(id), c = C[id];
  if (mode === 'walk') return rootsWalk(id, R, 0);
  const bases = {}; R.all.forEach(x => { const b = baseOf(x).name; bases[b] = (bases[b] || 0) + 1; });
  const subs = [...new Set(R.school.map(s => WL.subjectById[WL.byId[s.w].s].name))];
  const node = x => `<button class="rn${x === id ? ' top' : ''}" data-rn="${x}" style="--c:${colorOf(x)}"><i></i><b>${esc(C[x].t)}</b><span>${esc(C[x].s)}</span></button>`;
  const doors = R.school.slice(0, 14).map(s => { const t = WL.byId[s.w], sj = WL.subjectById[t.s];
    return `<a class="rsch" href="#atlas/${s.w}" data-rto="${s.to}" style="--c:${WL.FIELDS[sj.field].color}"><small>${esc(sj.name)}</small>${esc(t.t)}</a>`; }).join('');
  v.innerHTML = `<div class="roots">
    <header class="rhead">
      <a class="rback" href="#idea/${id}">← ${esc(c.t)}</a>
      <h1>${rootsWords(c.t)}</h1>
      <p class="rlede">${rootsWords(R.anc.length ? `rests on ${R.anc.length} ideas, ${R.levels.length - 1} layers deep${subs.length ? `, and starts in ${subs.length} school subject${subs.length === 1 ? '' : 's'}` : ''}.` : 'is a starting point. Nothing else in glassbox comes before it.', 3)}</p>
      <div class="rbases">${Object.entries(bases).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<span>${esc(k)} <b>${n}</b></span>`).join('')}</div>
      ${R.anc.length ? `<a class="rwalk" href="#roots/${id}/walk"><span class="dvring" aria-hidden="true"><i></i></span><span><b>Walk it up from the bottom</b>${R.order.length} steps, one idea at a time</span><span class="ar">→</span></a>` : ''}
    </header>
    <div class="rtrench" id="rTrench">
      <svg class="rlines" id="rLines" aria-hidden="true"></svg>
      ${R.levels.map((l, k) => `<section class="rlayer" style="--k:${k}"><div class="rlabel">${k === 0 ? 'The idea' : `Layer ${k}`}<small>${k === 0 ? '' : k === R.levels.length - 1 ? 'the bottom' : ''}</small></div><div class="rrw">${R.by[l].map(node).join('')}</div></section>`).join('')}
      ${doors ? `<section class="rlayer school"><div class="rlabel">At school<small>where you first met it</small></div><div class="rrw">${doors}</div></section>` : ''}
    </div>
    <aside class="rsheet" id="rSheet" hidden></aside>
  </div>`;
  document.title = `Down to the roots: ${c.t} · glassbox`;
  const trench = $('#rTrench', v), svg = $('#rLines', v);
  const draw = () => {
    const box = trench.getBoundingClientRect(); let out = '';
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`); svg.style.height = box.height + 'px';
    R.all.forEach(x => G.req(x).forEach(r => {
      const a = $(`[data-rn="${x}"]`, trench), b = $(`[data-rn="${r}"]`, trench); if (!a || !b) return;
      const p = a.getBoundingClientRect(), q = b.getBoundingClientRect();
      const x1 = p.left + p.width / 2 - box.left, y1 = p.bottom - box.top, x2 = q.left + q.width / 2 - box.left, y2 = q.top - box.top, m = (y1 + y2) / 2;
      out += `<path data-a="${x}" data-b="${r}" style="--c:${colorOf(r)}" d="M${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${m.toFixed(1)}, ${x2.toFixed(1)} ${m.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}" pathLength="1"/>`;
    }));
    $$('.rsch', trench).forEach(s => { const a = $(`[data-rn="${s.dataset.rto}"]`, trench); if (!a) return;
      const p = a.getBoundingClientRect(), q = s.getBoundingClientRect();
      const x1 = p.left + p.width / 2 - box.left, y1 = p.bottom - box.top, x2 = q.left + q.width / 2 - box.left, y2 = q.top - box.top, m = (y1 + y2) / 2;
      out += `<path class="sch" data-a="${s.dataset.rto}" style="--c:${getComputedStyle(s).getPropertyValue('--c')}" d="M${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${m.toFixed(1)}, ${x2.toFixed(1)} ${m.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}" pathLength="1"/>`; });
    svg.innerHTML = out;
  };
  requestAnimationFrame(() => { draw(); trench.classList.add('drawn'); });
  if (roots.ro) roots.ro.disconnect();
  roots.ro = new ResizeObserver(() => draw()); roots.ro.observe(trench);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('seen'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -12% 0px'});
  $$('.rlayer', trench).forEach(l => io.observe(l));
  const focus = x => {
    const up = new Set([x, ...G.ancestors(x)]);
    trench.classList.toggle('focusing', !!x);
    $$('.rn', trench).forEach(n => n.classList.toggle('lit', !!x && up.has(n.dataset.rn)));
    $$('path', svg).forEach(p => p.classList.toggle('lit', !!x && up.has(p.dataset.a) && (!p.dataset.b || up.has(p.dataset.b))));
    $$('.rsch', trench).forEach(s => s.classList.toggle('lit', !!x && up.has(s.dataset.rto)));
  };
  const sheet = $('#rSheet', v);
  const open = x => {
    focus(x);
    const needers = G.leadsTo(x).filter(y => R.all.includes(y)), why = needers.map(y => [y, whyOf(y, x)]).filter(p => p[1]);
    sheet.hidden = false; sheet.style.setProperty('--c', colorOf(x));
    sheet.innerHTML = `<button class="rclose" aria-label="Close">×</button>
      <div class="rkk">${x === id ? 'The idea' : `Layer ${R.levels.indexOf(G.level[x])}`} · ${esc(baseOf(x).name)}</div>
      <h2>${rootsWords(C[x].t)}</h2><p>${rootsWords(C[x].s, 2)}</p>
      ${why.length ? `<div class="rwhy">${why.slice(0, 2).map(([y, w]) => `<p><b>Why ${esc(C[y].t)} needs it.</b> ${esc(w)}</p>`).join('')}</div>` : ''}
      <div class="ract"><a class="btn p" href="#idea/${x}">Read it <span class="ar">→</span></a>${x !== id && G.req(x).length ? `<a class="btn s" href="#roots/${x}">Dig from here</a>` : ''}</div>`;
  };
  v.onclick = e => {
    const n = e.target.closest('[data-rn]'); if (n){ open(n.dataset.rn); return; }
    if (e.target.closest('.rclose')){ sheet.hidden = true; focus(null); }
  };
}

/* A small live map of the trench for each step of the walk: rows are layers, the current idea glows,
   what it stands on is lit, and the lines up to it draw themselves. */
function rootsMini(id, R, i){
  const x = R.order[i], W = innerWidth < 640 ? 360 : 640, rows = R.levels.length, H = 40 + rows * 34, pos = {};
  R.levels.forEach((l, k) => { const xs = R.by[l], y = 24 + k * 34; xs.forEach((n, j) => pos[n] = [W / 2 + (j - (xs.length - 1) / 2) * Math.min(92, (W - 80) / Math.max(1, xs.length)), y]); });
  const under = G.ancestors(x), done = new Set(R.order.slice(0, i));
  let lines = '', dots = '';
  R.all.forEach(a => G.req(a).forEach(b => { if (!pos[a] || !pos[b]) return;
    const lit = a === x || (under.has(a) && under.has(b)), [x1, y1] = pos[a], [x2, y2] = pos[b];
    lines += `<path class="${lit ? 'lit' : ''}${a === x ? ' now' : ''}" d="M${x1} ${y1}C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}" pathLength="1" style="--c:${colorOf(b)}"/>`; }));
  R.all.forEach(n => { const [cx, cy] = pos[n], cls = n === x ? 'now' : under.has(n) ? 'lit' : done.has(n) ? 'done' : '';
    dots += `<circle class="${cls}" cx="${cx}" cy="${cy}" r="${n === x ? 7 : n === id ? 6 : 4.5}" style="--c:${colorOf(n)}"/>`;
    if (n === x || n === id) dots += `<text x="${cx + 12}" y="${cy + 4}">${esc(C[n].t)}</text>`; });
  return `<figure class="rmini" aria-label="Where ${esc(C[x].t)} sits in the trench under ${esc(C[id].t)}"><svg viewBox="0 0 ${W} ${H}">${lines}${dots}</svg><figcaption>${under.size ? `Lit: the ${under.size} idea${under.size === 1 ? '' : 's'} ${esc(C[x].t)} stands on` : `${esc(C[x].t)} is at the very bottom`}</figcaption></figure>`;
}
const roots = {};
function rootsWalk(id, R, i){
  const v = views.roots, x = R.order[i], c = C[x], n = R.order.length;
  const next = R.order.slice(i + 1).find(y => G.req(y).includes(x)), why = next ? whyOf(next, x) : '';
  if (!T.FIGS_READY){ loadFigs().then(() => { if (T.FIGS_READY && location.hash === '#roots/' + id + '/walk') rootsWalk(id, R, i); }); }
  const fig = (T.IDEAFIGS && T.IDEAFIGS[x]) || (c.fig && T.FIGS[c.fig]);
  const lay = R.levels.length - 1 - R.levels.indexOf(G.level[x]);
  const doors = ((WL && WL.toGenome[x]) || []).slice(0, 2).map(d => { const t = WL.byId[d.w]; return `${t.t} (${WL.subjectById[t.s].name})`; });
  v.innerHTML = `<div class="rwalkv" style="--c:${colorOf(x)}">
    <header><a class="rback" href="#roots/${id}">× Leave the walk</a><span>${i + 1} of ${n}</span></header>
    <div class="rstrp" aria-hidden="true">${R.order.map((y, k) => `<i class="${k < i ? 'past' : k === i ? 'now' : ''}" style="--c:${colorOf(y)}"></i>`).join('')}</div>
    <main class="rstep" key="${i}"><div class="rtext">
      <div class="rkk">${x === id ? `The top · ${esc(baseOf(x).name)}` : `${lay === 0 ? 'The bottom' : `Climbing · layer ${lay} of ${R.levels.length - 1}`} · ${esc(baseOf(x).name)}`}</div>
      <h1>${rootsWords(c.t)}</h1>
      <p class="rsay">${rootsWords(c.s, 3)}</p>
      ${doors.length ? `<p class="rmet"><b>You met this at school:</b> ${esc(doors.join('; '))}.</p>` : ''}
      ${why && next ? `<p class="rnext"><b>Why ${esc(C[next].t)} needs it.</b> ${rootsWords(why, 6)}</p>` : x === id ? `<p class="rnext">${rootsWords(`That is the whole trench: ${n - 1} ideas, and now ${c.t} stands on all of them.`, 6)}</p>` : ''}
      </div><div class="rvis">${fig ? `<figure class="rfig lightfig">${fig.svg}</figure>` : ''}${rootsMini(id, R, i)}</div>
    </main>
    <footer><button class="btn s" data-w="${i - 1}" ${i ? '' : 'disabled'}>← Back</button><a class="rread" href="#idea/${x}">Read it in full</a><button class="btn p" data-w="${i + 1}" ${i < n - 1 ? '' : 'disabled'}>${i < n - 1 ? 'Next' : 'Done'} →</button></footer>
  </div>`;
  scrollTo({top: 0, behavior: 'instant'});
  document.title = `${c.t} · walking up to ${C[id].t} · glassbox`;
  const go = k => { if (k >= 0 && k < n) rootsWalk(id, R, k); };
  v.onclick = e => { const b = e.target.closest('[data-w]'); if (b && !b.disabled) go(+b.dataset.w); };
  roots.key && removeEventListener('keydown', roots.key);
  roots.key = e => { if (document.body.dataset.view !== 'roots' || !$('.rwalkv')) return; if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); };
  addEventListener('keydown', roots.key);
  let sx = null; v.ontouchstart = e => { sx = e.touches[0].clientX; }; v.ontouchend = e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 60) go(i + (dx < 0 ? 1 : -1)); sx = null; };
}

/* One idea, many fields, at three distances:
   direct  - a school topic links straight to the idea (narrow, first order);
   near    - it reaches the idea through one prerequisite (second order);
   roots   - it sits somewhere in the idea's roots (wide).
   Computed from the graph, so it covers every idea, not only those with hand-made links. */
function reachOf(id){
  const subj = w => WL.byId[w] && WL.byId[w].s, out = {};
  const add = (lvl, w, via, why) => { const s = subj(w); if (!s) return; const cur = out[s], rank = {direct: 0, near: 1, roots: 2};
    if (!cur || rank[lvl] < rank[cur.lvl]) out[s] = {lvl, s, w, via, why}; };
  (WL.toGenome[id] || []).forEach(d => add('direct', d.w, null, d.why));
  G.req(id).forEach(r => (WL.toGenome[r] || []).forEach(d => add('near', d.w, r, d.why)));
  G.ancestors(id).forEach(a => (WL.toGenome[a] || []).forEach(d => add('roots', d.w, a, d.why)));
  return Object.values(out).sort((a, b) => ({direct: 0, near: 1, roots: 2})[a.lvl] - ({direct: 0, near: 1, roots: 2})[b.lvl]);
}
const REACH = {direct: ['Direct', 'met it by name'], near: ['One step', 'through one idea it needs'], roots: ['In its roots', 'further down']};
function reachLine(id){
  const R = reachOf(id); if (!R.length) return '';
  const g = l => R.filter(r => r.lvl === l);
  const chip = r => { const t = WL.byId[r.w], sj = WL.subjectById[r.s];
    return `<a class="rch lv-${r.lvl}" href="#atlas/${r.w}" title="${esc(t.t)}${r.via ? ' · via ' + esc(C[r.via].t) : ''}" style="--c:${WL.FIELDS[sj.field].color}">${esc(sj.name)}</a>`; };
  return `<section class="reach"><h3>Where you have met it</h3>${['direct', 'near', 'roots'].map(l => g(l).length ? `<div class="rrow2"><span class="rlvl">${REACH[l][0]}<small>${REACH[l][1]}</small></span><div>${g(l).map(chip).join('')}</div></div>` : '').join('')}</section>`;
}
function renderAcross(){
  const v = views.across, level = renderAcross.level || 'near', rank = {direct: 0, near: 1, roots: 2};
  const rows = G.ids.filter(id => C[id]).map(id => { const R = reachOf(id).filter(r => rank[r.lvl] <= rank[level]); return {id, R, n: R.length}; }).filter(r => r.n >= 3);
  rows.sort((a, b) => b.n - a.n || C[a.id].t.localeCompare(C[b.id].t));
  const subj = {}; rows.forEach(r => r.R.forEach(x => subj[x.s] = (subj[x.s] || 0) + 1));
  const subs = Object.keys(subj).sort((a, b) => subj[b] - subj[a]);
  const line = x => { const t = WL.byId[x.w], sj = WL.subjectById[x.s];
    return `<li class="lv-${x.lvl}"><a href="#atlas/${x.w}"><b>${esc(sj.name)}</b><span>${esc(t.t)}${x.via ? ` <i>via ${esc(C[x.via].t)}</i>` : ''}</span></a>${x.why && x.lvl === 'direct' ? `<em>${esc(x.why)}</em>` : ''}</li>`; };
  const card = (r, f) => { const xs = f ? [...r.R.filter(x => x.s === f), ...r.R.filter(x => x.s !== f)] : r.R, show = xs.slice(0, 2), more = xs.slice(2);
    return `<section class="acard" style="--rc:${colorOf(r.id)}"><header><a class="at" href="#idea/${r.id}" data-ref="${r.id}">${esc(C[r.id].t)}</a><span class="an">${r.n} subjects</span></header><p>${esc(C[r.id].s)}</p>
      <ul>${show.map(line).join('')}</ul>${more.length ? `<details><summary>${more.length} more subject${more.length === 1 ? '' : 's'}</summary><ul>${more.map(line).join('')}</ul></details>` : ''}</section>`; };
  const paint = (f, all) => { const list = rows.filter(r => !f || r.R.some(x => x.s === f)), cut = all ? list : list.slice(0, 12);
    $('.acr', v).innerHTML = cut.map(r => card(r, f)).join('') + (cut.length < list.length ? `<button class="amore">Show all ${list.length} ideas</button>` : '');
    const m = $('.amore', v); if (m) m.addEventListener('click', () => paint(f, true));
    $$('.afilt button', v).forEach(b => b.setAttribute('aria-pressed', String((b.dataset.s || '') === (f || '')))); };
  v.innerHTML = `<div class="wrap"><div class="jhead"><h1>One idea, many fields.</h1>
    <p>Every AI idea grows from things you met at school. Choose how far to look: the topics that name it directly, those one step away, or everything in its roots.</p></div>
    <div class="alevel" role="group" aria-label="How far to look">${['direct', 'near', 'roots'].map(l => `<button data-l="${l}" aria-pressed="${l === level}"><b>${REACH[l][0]}</b><span>${rows.length && l === level ? rows.length + ' ideas' : REACH[l][1]}</span></button>`).join('')}</div>
    <div class="afilt" role="group" aria-label="Choose a subject"><button data-s="">All</button>${subs.map(k => `<button data-s="${k}">${esc(WL.subjectById[k].name)}</button>`).join('')}</div>
    <div class="acr"></div></div>`;
  $$('.alevel button', v).forEach(b => b.addEventListener('click', () => { renderAcross.level = b.dataset.l; renderAcross(); }));
  $$('.afilt button', v).forEach(b => b.addEventListener('click', () => paint(b.dataset.s)));
  paint('');
  document.title = 'One idea, many fields · glassbox';
}

function renderGenome(){
  const v = views.genome, cols = [...O.SCIENCE, ...O.SYSTEMS];
  const chip = id => `<a class="gchip${C[id].written ? ' w' : ''}${isDone(id) ? ' done' : ''}" href="#idea/${id}" data-ref="${id}" style="--bc:${colorOf(id)}">${esc(C[id].t)}${C[id].gate ? '<i>◆</i>' : ''}</a>`;
  const cell = (t, b) => G.journey.filter(id => C[id].st === t && C[id].b === b).map(chip).join('');
  v.innerHTML = `<div class="wrap gwrap">
    <div class="jhead">${mapLens('genome')}<h1>The whole field on one page.</h1>
      <p>The ${nTurns()} turns run down the side. Across the top are the eight parts every AI system has. Read a row to see one working system, or a column to watch one part grow.</p></div>
  </div>
  <div class="gscroll"><div class="gtable" style="--n:${cols.length}">
    <div class="gh gcorner"></div>
    ${cols.map((b, i) => `<div class="gh${i === 4 ? ' axis' : ''}" style="--bc:${O.BASES[b].color}"><span>${b}</span><b>${O.BASES[b].name}</b><em>${O.BASES[b].q}</em></div>`).join('')}
    ${O.TURNS.map(t => `<a class="grow" href="#turn/${t.id}" style="--c:${t.color}"><span>TURN ${t.n}</span><b>${esc(t.title)}</b></a>
      ${cols.map((b, i) => `<div class="gcell${i === 4 ? ' axis' : ''}">${cell(t.id, b)}</div>`).join('')}`).join('')}
    <div class="grow bbrow"><span>BACKBONE</span><b>Maths</b></div><div class="gcell bbcell" style="grid-column:span 4">${G.journey.filter(id => C[id].b === 'math').map(chip).join('')}</div><div class="gcell bbcell axis" style="grid-column:span 4;opacity:.25"></div>
    <div class="grow bbrow"><span>BACKBONE</span><b>Computing</b></div><div class="gcell bbcell" style="grid-column:span 4;opacity:.25"></div><div class="gcell bbcell axis" style="grid-column:span 4">${G.journey.filter(id => C[id].b === 'comp').map(chip).join('')}</div>
    ${Object.keys(O.BASES).filter(b => O.BASES[b].field && G.ids.some(id => C[id].b === b)).map(b => `<div class="grow bbrow"><span>OTHER FIELDS</span><b>${esc(O.BASES[b].short)}</b></div><div class="gcell bbcell" style="grid-column:span 8">${G.journey.filter(id => C[id].b === b).map(chip).join('')}</div>`).join('')}
  </div></div>
  <div class="wrap"><p class="goalnote" style="margin:18px 0 90px">◆ marks a gateway idea: one that changes how the rest looks once it clicks. Brighter ideas are written at all five depths; <a href="#across">see ideas that appear in many school subjects</a>; the rest are placed and linked, and being written turn by turn.</p></div>`;
}

/* ---------- One idea ---------- */
function renderIdea(id, depthArg){
  const c = C[id], st = stageOf(id), s = S();
  let depth = depthArg >= 1 && depthArg <= 5 ? depthArg : s.depth;
  s.last = id; store.save();
  document.title = `${c.t} · glassbox`;
  const v = views.idea;
  v.style.setProperty('--c', st.color);
  const rs = homeStage(id), rail = stretch(rs), rst = O.stageById[rs];
  const req = G.req(id), opens = G.leadsTo(id);
  const typed = Object.keys(O.LINKS).filter(t => t !== 'req').flatMap(t => [
    ...(G.out[id][t] || []).map(x => ({t, x, label: O.LINKS[t].label, why: whyOf(id, x, t)})),
    ...(G.inc[id][t] || []).map(x => ({t, x, label: O.LINKS[t].inverse, why: whyOf(x, id, t)}))]);
  const groups = {};
  typed.forEach(e => { const g = groups[e.label] = groups[e.label] || new Map(); if (!g.has(e.x)) g.set(e.x, e.why); });
  const P = pathOf();
  let nxt = G.nextOf(id); if (P) while (nxt && !onPath(nxt)) nxt = G.nextOf(nxt);
  const prv = G.prevOf(id);

  v.innerHTML = `<div class="cpage">
    <nav class="crail" aria-label="This stage" style="--c:${rst.color}">
      <span class="k">TURN ${rst.n}</span><h4>${esc(rst.title)}</h4>
      ${rail.map(x => `<a href="#idea/${x}" class="${x === id ? 'on' : ''} ${isDone(x) ? 'done' : ''}" style="--c:${colorOf(x)}"><i></i>${esc(C[x].t)}</a>`).join('')}
      <div class="other">${O.TURNS.filter(x => x.id !== rs).map(x => `<a href="#turn/${x.id}" style="--c:${x.color}"><i></i>${x.n}. ${esc(x.title)}</a>`).join('')}</div>
    </nav>
    <article class="cmain">
      <div class="ctop">${baseOf(id).field ? `<span class="st" style="color:${baseOf(id).color}">From another field</span>` : `<a class="st" href="#turn/${rs}" style="text-decoration:none;color:${st.color}">Turn ${st.n} · ${esc(st.title)}</a>`}<span class="dot"></span><span class="locus" style="--bc:${colorOf(id)}">${badge(id)}${esc(baseOf(id).name)}${baseOf(id).field ? '' : G.backbone(id) ? ', just in time' : ''}</span>${c.gate ? '<span class="dot"></span><span class="gatel">◆ Gateway idea</span>' : ''}</div>
      <h1 class="ctitle">${esc(c.t)}</h1>
      ${c.q ? `<p class="chook">${esc(c.q)}</p>` : `<p class="chook">${esc(baseOf(id).q)}</p>`}
      ${c.written ? lensHTML(depth) : ''}
      <div class="depth" id="depth"></div>
      ${c.real ? `<aside class="real" style="--rc:${colorOf(id)}"><div class="k"><i aria-hidden="true"></i>Reality check</div><p>${MD.inline(c.real, ref)}</p></aside>` : ''}
      ${c.written ? `<div class="cards2"><div class="note"><div class="k">In one sentence</div><p>${MD.inline(c.say, ref)}</p></div>${c.mixup ? `<div class="note mix"><div class="k">Easy to mix up</div><p>${MD.inline(c.mixup, ref)}</p></div>` : ''}</div>` : ''}
      ${WL ? reachLine(id) : ''}
      <section class="cplace">
      ${nowPanel(id)}
      ${req.length ? `<div class="crests"><span>Builds on</span>${req.map(r => pill(r, whyOf(id, r))).join('')}</div>
        ${req.some(r => whyOf(id, r)) ? `<details class="whys"><summary>Why ${req.length === 1 ? 'this comes' : 'these come'} first</summary><ul>${req.filter(r => whyOf(id, r)).map(r => `<li style="--pc:${colorOf(r)}"><a href="#idea/${r}" data-ref="${r}">${esc(C[r].t)}</a><span>${esc(whyOf(id, r))}</span></li>`).join('')}</ul></details>` : ''}` : `<div class="crests"><span>A starting point: this idea needs nothing before it.</span></div>`}
      ${G.backbone(id) && G.firstUse[id] ? `<div class="crests" style="margin-top:-18px"><span>You need it for</span>${pill(G.firstUse[id])}</div>` : ''}
      ${G.ancestors(id).size > 2 ? `<a class="divein sm roots-in" href="#roots/${id}"><span class="dvring" aria-hidden="true"><i></i></span><span><b>Down to the roots</b>All ${G.ancestors(id).size} ideas it rests on, layer by layer</span><span class="ar">→</span></a>` : ''}
      <a class="divein sm" href="#dive/${id}"><span class="dvring" aria-hidden="true"><i></i></span><span><b>Dive in</b>See where it sits in the whole map</span><span class="ar">→</span></a>
      </section>
      <section class="conn"><h3>Where it sits</h3>
        ${opens.length ? `<div class="grp"><small>Opens the way to</small><div>${opens.map(x => pill(x, whyOf(x, id))).join('')}</div></div>` : ''}
        ${Object.entries(groups).map(([k, xs]) => `<div class="grp"><small>${esc(k)}</small><div>${[...xs].map(([x, w]) => pill(x, w)).join('')}</div></div>`).join('')}
        ${trailChips(id)}
      </section>
      ${(O.READING && O.READING.byIdea[id]) ? `<section class="conn further"><h3>Go further</h3><div class="books">${O.READING.byIdea[id].map(r => { const B = O.READING.BOOKS[r.book];
        return `<a class="book" href="${B.url}" target="_blank" rel="noopener"><b>${esc(B.short)}</b><span>Chapter ${r.ch} · ${esc(r.title)}</span><small>${esc(B.by)}${B.free ? ` · <em>${B.free === true ? 'free online' : esc(B.free)}</em>` : ''}</small></a>`; }).join('')}</div></section>` : ''}
      <div class="done-row"><button class="got${isDone(id) ? ' on' : ''}" aria-pressed="${isDone(id)}"><i>✓</i><span>${isDone(id) ? 'Understood' : 'I understand this'}</span></button></div>
      ${nxt ? `<a class="next" href="#idea/${nxt}" style="--nc:${colorOf(nxt)}"><span><small>Next on ${P ? `your ${P.name.toLowerCase()} path` : 'the journey'} · idea ${G.step[nxt]}</small><b>${esc(C[nxt].t)}</b><span>${esc(C[nxt].q || C[nxt].s)}</span></span><span class="ar">→</span></a>` : `<a class="next" href="#journey" style="--nc:${st.color}"><span><small>The end of the journey</small><b>You have reached the last idea.</b></span><span class="ar">→</span></a>`}
      ${prv ? `<a class="prevlink" href="#idea/${prv}">← ${esc(C[prv].t)}</a>` : ''}
      <div class="cend"></div>
    </article>
    <aside class="cside">
      <div class="nbh"><header>Neighbourhood</header>${neighbourhood(id)}<footer><a href="#helix/${id}">See it on the helix →</a></footer></div>
      <div class="minimap"><span>Turn ${rst.n}: ${rail.filter(isDone).length} of ${rail.length}</span><div class="meter" style="--c:${rst.color}"><i style="width:${100 * rail.filter(isDone).length / rail.length}%"></i></div></div>
    </aside>
  </div>`;

  const paint = (n, animate) => {
    depth = n;
    const box = $('#depth');
    if (!c.written){
      box.innerHTML = `<div class="prose d2"><p>${esc(c.s)}</p></div><div class="soonbox"><b>The five depths for this idea are being written.</b>Its place in the genome is fixed: you can already see what it builds on, what makes it real on the other strand, and what it opens. Writing arrives turn by turn.</div>`;
      return;
    }
    const d = c.d[n], D = O.DEPTHS[n - 1];
    const toy = c.toy && T.TOYS[c.toy], fig0 = (c.fig && T.FIGS[c.fig]) || (T.IDEAFIGS && T.IDEAFIGS[id]), fig = fig0 && n <= 3 ? fig0 : null;
    if (!T.FIGS_READY && n <= 3) loadFigs().then(() => { if (T.FIGS_READY && location.hash.startsWith('#idea/' + id) && depth === n) paint(n); });
    box.innerHTML = `<div class="prose d${n}">${md(d.body)}</div>
      ${fig ? `<figure class="figbox lightfig" style="margin:6px 0 26px"><header><b>${esc(fig.title)}</b></header>${fig.svg}</figure>` : ''}
      ${toy ? `<div class="toybox lightfig"><header><b>${esc(toy.title)}</b><span>Hands on</span></header><div class="toy" id="toy"></div></div>` : ''}
      ${d.check ? checkHTML(d.check, id + ':' + n) : ''}
      ${n < 5 ? `<button class="deeper" data-go="${n + 1}"><span><small>Go one level deeper · ${O.DEPTHS[n].who}</small><b>${O.DEPTHS[n].name}</b></span><span class="ar">↓</span></button>`
              : `<div class="deeper" style="border-style:solid;cursor:default"><span><small>Depth 5 of 5</small><b>This is the frontier. The open questions here are still being worked on.</b></span></div>`}`;
    if (toy) toy.fn($('#toy'));
    wireCheck(box, id + ':' + n, d.check);
    $('.deeper[data-go]', box)?.addEventListener('click', () => setDepth(n + 1, true));
    $$('.lstep').forEach(b => { const on = +b.dataset.d === n; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    const th = $('.lthumb'); if (th) th.style.transform = `translateX(${(n - 1) * 100}%)`;
    const who = $('.lwho'); if (who) who.innerHTML = `<em>${D.who}</em><span>${D.hint}</span>`;
    if (animate){ box.classList.remove('swap'); void box.offsetWidth; box.classList.add('swap'); }
  };
  const setDepth = (n, scrollUp) => {
    if (n < 1 || n > 5 || n === depth) return;
    store.set('depth', n); paint(n, true);
    history.replaceState(null, '', `#idea/${id}/${n}`); current = 'idea' + location.hash;
    if (scrollUp){ const lens = $('.lens'); const y = lens.getBoundingClientRect().top + scrollY - 56; if (scrollY > y) scrollTo({top: y, behavior: reduce() ? 'auto' : 'smooth'}); }
  };
  $$('.lstep').forEach(b => b.addEventListener('click', () => setDepth(+b.dataset.d, true)));
  paint(depth, false);

  // Swipe sideways on the text to change depth
  let sx = null, sy = null;
  const area = $('#depth');
  area.addEventListener('touchstart', e => { if (e.target.closest('.toy,pre,.tbl,.math-d')) { sx = null; return; } sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, {passive: true});
  area.addEventListener('touchend', e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 70 && Math.abs(dy) < 45) setDepth(depth + (dx < 0 ? 1 : -1), true);
    sx = null;
  });
  onkeydown = e => {
    if (document.body.dataset.view !== 'idea' || e.target.closest('input,textarea')) return;
    if (/^[1-5]$/.test(e.key)) setDepth(+e.key, true);
  };

  $('.got').addEventListener('click', e => {
    const b = e.currentTarget, on = !isDone(id);
    if (on) S().done[id] = Date.now(); else { delete S().done[id]; S().gone[id] = Date.now(); }
    store.save(); if (on) signal('understood', id);
    b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); $('span', b).textContent = on ? 'Understood' : 'I understand this';
    $$(`.crail a[href="#idea/${id}"]`).forEach(a => a.classList.toggle('done', on));
    $('.ripplecard', v)?.remove();
    if (on) $('.done-row', v).insertAdjacentHTML('afterend', rippleCard(id));
  });
}

function lensHTML(depth){
  return `<div class="lens"><div class="ltrack" role="tablist" aria-label="Depth">
    <div class="lthumb" style="transform:translateX(${(depth - 1) * 100}%)"></div>
    ${O.DEPTHS.map(d => `<button class="lstep${d.n === depth ? ' on' : ''}" role="tab" aria-selected="${d.n === depth}" data-d="${d.n}" title="${d.name}: ${d.hint}"><span class="bar5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= d.n ? 'f' : ''}"></i>`).join('')}</span><b class="ln">${d.name}</b><b class="ls">${['Picture', 'Plainly', 'How', 'Deeper', 'Frontier'][d.n - 1]}</b></button>`).join('')}
  </div><div class="lwho"></div></div>`;
}

/* A check question. Remembered per idea and depth. */
function checkHTML(q, key){
  return `<div class="check" data-key="${key}"><div class="k">Check yourself</div><div class="q">${MD.inline(q.q, ref)}</div>
    <div class="opts">${q.o.map((o, i) => `<button class="opt" data-i="${i}"><span class="l">${'ABCD'[i]}</span><span>${MD.inline(o, ref)}</span></button>`).join('')}</div>
    <div class="why-a"></div></div>`;
}
function wireCheck(box, key, q){
  if (!q) return;
  const el = $('.check', box), prev = S().checks[key];
  const reveal = (i, fresh) => {
    $$('.opt', el).forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add('good'); else if (j === i) b.classList.add('bad'); });
    const w = $('.why-a', el); w.innerHTML = `<b>${i === q.a ? (fresh ? 'Yes.' : 'You got this one.') : 'Not quite.'}</b> ${MD.inline(q.why, ref)}`; w.classList.add('on');
  };
  if (prev !== undefined) reveal(prev, false);
  $$('.opt', el).forEach(b => b.addEventListener('click', () => { const i = +b.dataset.i; S().checks[key] = i; store.save(); reveal(i, true); if (i !== q.a) signal('stuck', (String(key).match(/^[a-z0-9-]+/) || [])[0]); }));
}

/* Neighbourhood: what this idea rests on, and what rests on it */
function neighbourhood(id){
  const L = G.req(id).slice(0, 6), R = G.leadsTo(id).slice(0, 6);
  const W = 340, rowH = 34, H = Math.max(150, Math.max(L.length, R.length) * rowH + 50), cy = H / 2;
  const col = (list, x, anchor) => list.map((n, i) => {
    const y = cy + (i - (list.length - 1) / 2) * rowH;
    const t = C[n].t.length > 16 ? C[n].t.slice(0, 15).trim() + '…' : C[n].t;
    const cx = anchor === 'end' ? x + 8 : x - 8;
    return {n, y, svg: `<a href="#idea/${n}" data-ref="${n}"><circle cx="${cx}" cy="${y}" r="4.5" fill="${colorOf(n)}" opacity="${C[n].written ? 1 : .45}"/><text x="${anchor === 'end' ? x - 2 : x + 2}" y="${y + 4}" text-anchor="${anchor}" font-size="12" font-family="Inter" fill="#a9bcc5">${esc(t)}</text></a>`, cx};
  });
  const lc = col(L, 112, 'end'), rc = col(R, 228, 'start');
  const curve = (x1, y1, x2, y2, c) => `<path d="M${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}" fill="none" stroke="${c}" stroke-opacity=".45" stroke-width="1.3"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Ideas this builds on, and ideas it leads to">
    ${lc.map(p => curve(p.cx, p.y, W / 2 - 10, cy, colorOf(p.n))).join('')}${rc.map(p => curve(W / 2 + 10, cy, p.cx, p.y, colorOf(id))).join('')}
    <circle cx="${W / 2}" cy="${cy}" r="18" fill="${colorOf(id)}" opacity=".16"/><circle cx="${W / 2}" cy="${cy}" r="8" fill="${colorOf(id)}"/>
    ${lc.map(p => p.svg).join('')}${rc.map(p => p.svg).join('')}
    ${!L.length ? `<text x="78" y="${cy + 4}" text-anchor="middle" font-size="11.5" fill="#71878f" font-family="Inter">a starting point</text>` : ''}
    ${!R.length ? `<text x="262" y="${cy + 4}" text-anchor="middle" font-size="11.5" fill="#71878f" font-family="Inter">the summit</text>` : ''}
  </svg>`;
}

/* ---------- Map ---------- */
let mapMounted = false;
function renderMap(arg){
  const v = views.map;
  if (!v.dataset.built){
    v.dataset.built = 1;
    v.innerHTML = `<div class="mapv"><div id="mapHost" class="map3d"></div>
      <div class="maphelp"><b>The double helix.</b><span>Science ideas ride the pale strand, systems ideas the blue one. Each rung joins an idea to the engineering that makes it real. One turn of the helix is one turn of the journey. Drag to turn, pinch to zoom, tap a point.</span></div>
      <a class="maptab" href="#genome">Table view</a>
      <div class="maptools" role="tablist"><button class="on" data-m="all">All ideas</button><button data-m="done">My progress</button><button data-m="home">Reset view</button></div>
      <aside class="sheet" aria-live="polite"></aside></div>`;
    $$('.maptools button', v).forEach(b => b.addEventListener('click', () => {
      const m = b.dataset.m;
      if (m === 'home'){ mapI && mapI.home(); closeSheet(); return; }
      $$('.maptools button[data-m=all], .maptools button[data-m=done]', v).forEach(x => x.classList.toggle('on', x === b));
      mapI && mapI.setDone(m === 'done' ? new Set(Object.keys(S().done)) : null);
    }));
  }
  const host = $('#mapHost', v);
  if (!webgl){ host.innerHTML = `<div class="nogl"><div><b style="font:600 22px var(--serif);display:block;margin-bottom:8px">This device cannot show the 3D map.</b>The <a href="#journey">journey</a> lists every idea in order, with the same links.</div></div>`; return; }
  getMap({onSelect: id => { location.hash = id ? '#helix/' + id : '#helix'; }}).then(m => {
    if (!m) return;
    if (!mapMounted || m.el.parentNode !== host){ m.mount(host); mapMounted = true; }
    m.resize(); m.clear(); m.setOnSelect(id => { location.hash = id ? '#helix/' + id : '#helix'; });
    if (arg && C[arg]){ m.select(arg); openSheet(arg); } else { m.select(null); closeSheet(); }
  });
}
function openSheet(id){
  const c = C[id], sh = $('.sheet');
  sh.style.setProperty('--pc', colorOf(id));
  const rq = G.req(id), op = G.leadsTo(id);
  sh.innerHTML = `<button class="x" aria-label="Close">×</button><div class="k">TURN ${stageOf(id).n} · ${esc(baseOf(id).name.toUpperCase())}</div><h3>${esc(c.t)}</h3><p>${esc(c.s)}</p>
    <p class="rel">${rq.length ? `Builds on ${rq.map(x => esc(C[x].t)).join(', ')}.` : 'A starting point.'} ${op.length ? `Opens the way to ${op.length} idea${op.length > 1 ? 's' : ''}.` : ''}</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn p" style="height:42px;font-size:14px" href="#idea/${id}">Open this idea <span class="ar">→</span></a><button class="btn s" style="height:42px;font-size:14px" data-a="path">Everything it rests on</button></div>`;
  sh.classList.add('on');
  $('.x', sh).onclick = () => { location.hash = '#helix'; };
  $('[data-a=path]', sh).onclick = () => { const anc = [...G.ancestors(id), id]; mapI.select(null); mapI.setPath(anc, id); sh.classList.remove('on'); };
}
function closeSheet(){ $('.sheet')?.classList.remove('on'); mapI && mapI.setPath(null); }

/* ---------- Find my place ---------- */
function renderCheck(){
  const v = views.check;
  v.innerHTML = `<div class="checkv"><div class="eyebrow">Find my place</div><h1>Where should you start?</h1>
    <p class="sub">A few questions, about two minutes. Each answer tells us about several ideas at once, because knowing an idea means you know what it rests on. Say "I don't know" whenever you don't; guessing only makes the result less useful.</p>
    <a class="btn p" href="#check" id="go">Begin <span class="ar">→</span></a>
    <p style="color:var(--tx3);font-size:13.5px;margin-top:18px">Right now the questions cover the ${written.length} ideas written so far. They grow as the site does.</p></div>`;
  $('#go').addEventListener('click', e => { e.preventDefault(); runCheck(); });
}
let checksP = null;
const loadChecks = () => checksP || (checksP = fetch(`data/checks.json?v=${O.dver || ''}`).then(r => r.json()).then(j => { Object.entries(j).forEach(([k, q]) => { if (C[k]) C[k].chk = q; }); }).catch(() => { checksP = null; }));
function runCheck(){
  const v = views.check;
  if (!checksP){ v.innerHTML = '<div class="wrap"><p class="loadingw" aria-live="polite">Opening…</p></div>'; }
  loadChecks().then(runCheckNow);
}
function runCheckNow(){
  const v = views.check, A = new G.Assessment({scope: written.filter(id => C[id].chk || (C[id].d && C[id].d[2] && C[id].d[2].check)), max: 10});
  const ask = () => {
    const id = A.next();
    if (!id) return finish();
    const q = C[id].chk || C[id].d[2].check, n = A.asked.length;
    v.innerHTML = `<div class="checkv"><div class="dots">${Array.from({length: A.max}, (_, i) => `<i class="${i < n ? 'f' : ''}"></i>`).join('')}</div>
      <div class="qcard"><div class="from">About <b style="--c:${colorOf(id)};color:${colorOf(id)}">${esc(C[id].t)}</b></div><div class="q">${MD.inline(q.q, (x, t) => esc(t || lc(C[x].t)))}</div>
      <div class="opts">${q.o.map((o, i) => `<button class="opt" data-i="${i}"><span class="l">${'ABCD'[i]}</span><span>${MD.inline(o, (x, t) => esc(t || lc(C[x].t)))}</span></button>`).join('')}</div>
      <button class="idk">I don't know</button></div></div>`;
    $$('.opt', v).forEach(b => b.addEventListener('click', () => { A.answer(id, +b.dataset.i === q.a); ask(); }));
    $('.idk', v).addEventListener('click', () => { A.answer(id, 'idk'); ask(); });
    scrollTo({top: 0});
  };
  const finish = () => {
    const r = A.result();
    const known = written.filter(id => r.p[id] >= 0.8);
    const gap = written.find(id => r.p[id] < 0.6);
    const start = gap || G.journey.find(id => !C[id].written) || G.journey[0];
    const all = !gap;
    v.innerHTML = `<div class="checkv result"><div class="eyebrow">Your place</div><h2>${all ? 'You know everything written so far.' : known.length ? `You already know about ${known.length} idea${known.length > 1 ? 's' : ''}.` : 'Start at the very beginning.'}</h2>
      <p class="sub">${all ? 'The next ideas are still being written. Here is where the journey continues; you can already see what each one builds on.' : known.length ? 'Here is where your knowledge seems to stop. It is an estimate from a handful of answers, not a grade.' : 'That is exactly what this site is for. Every idea has what it needs before it.'}</p>
      <a class="big" href="#idea/${start}" style="--nc:${colorOf(start)}"><small>Start here · idea ${G.step[start]}</small><b>${esc(C[start].t)}</b><span>${esc(C[start].q || C[start].s)}</span></a>
      ${known.length ? `<button class="btn s" id="mark">Mark the ${known.length} I know as understood</button>` : ''}
      <p style="margin-top:26px;display:flex;gap:22px;flex-wrap:wrap"><a href="#journey" style="color:var(--tx2)">See it on the journey →</a><a href="#check" style="color:var(--tx3)">Ask me again</a></p></div>`;
    $('#mark')?.addEventListener('click', e => { known.forEach(id => { S().done[id] = S().done[id] || Date.now(); }); store.save(); e.target.textContent = 'Marked'; e.target.disabled = true; });
    S().last = start; store.save();
  };
  ask();
}



/* ---------- Dive: the whole ontology in motion, flying you into one idea ----------
   A guided journey on the 3D helix. Each dive plays a few short beats: where the idea lives
   among the turns, everything it stands on, everything it opens up, where you have met it
   at school, and then the five depths to read it at. Tap any idea on the way to dive again.
   Captions are always on; the voice is off until you turn it on. */
const DIVE_START = {
  kids: ['ma-fractions', 'ch-periodic-table', 'mu-notation', 'bi-eye', 'ph-entropy', 'ma-coordinates'],
  deep: ['backprop', 'transformer', 'embedding', 'rlhf', 'attention', 'gradient-descent']
};
const dive = {map: null, id: null, topic: null, beats: [], i: 0, playing: true, trail: [], untick: null, speaking: false, built: false};
const diveVoiceOn = () => !!S().voice;
const diveResolve = key => {
  if (!key) return null;
  if (C[key]) return {id: key, topic: null};
  const t = WL && WL.byId[key]; if (!t) return null;
  const first = (t.b || []).filter(b => C[b[0]] && b[1] !== 'false').sort((a, b) => TYPE_ORDER.indexOf(a[1]) - TYPE_ORDER.indexOf(b[1]) || G.descendants(b[0]).size - G.descendants(a[0]).size)[0];
  return first ? {id: first[0], topic: key} : null;
};
const joinWords = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
/* The nearest school doorways: this idea's own, or else those of the closest idea beneath it. */
function diveDoors(id){
  const own = (WL && WL.toGenome[id]) || [];
  if (own.length) return {via: null, doors: own};
  const seen = new Set([id]), q = [...G.req(id)];
  while (q.length){
    const x = q.shift(); if (seen.has(x)) continue; seen.add(x);
    const d = (WL && WL.toGenome[x]) || []; if (d.length) return {via: x, doors: d};
    q.push(...G.req(x));
  }
  return {via: null, doors: []};
}
const diveList = (ids, n = 3) => joinWords(ids.slice(0, n).map(x => C[x].t));
const diveChip = (id, dir) => `<button class="dvchip" data-dive="${id}" style="--c:${nodeColor(id)}"><i></i>${dir ? `<small>${dir}</small>` : ''}${esc(nodeTitle(id))}</button>`;

function diveBeats(id, topic){
  const c = C[id], st = stageOf(id), base = baseOf(id), few = innerWidth < 640 ? 1 : 3;
  const anc = [...G.ancestors(id)], desc = [...G.descendants(id)];
  const reach = new Set([id, ...desc]);
  const lms = SCH.LANDMARKS.filter(l => reach.has(l.id) || l.spine.some(x => reach.has(x)));
  const roots = anc.filter(x => !G.req(x).length);
  const under = G.req(id), over = G.leadsTo(id);
  const near = new Map([[id, 0]]); under.forEach(x => near.set(x, 1)); over.forEach(x => near.set(x, 1));
  under.forEach(x => G.req(x).forEach(y => near.has(y) || near.set(y, 2))); over.forEach(x => G.leadsTo(x).forEach(y => near.has(y) || near.set(y, 2)));
  const B = [];
  if (topic){
    const t = WL.byId[topic], sj = WL.subjectById[t.s], link = (t.b || []).find(b => b[0] === id) || [id, 'same', ''];
    B.push({k: 'door', label: 'Where you start', say: `You already know ${lc(t.t)}, from ${sj.name}.`,
      sub: link[2] || `It leads straight into ${c.t}.`, topic, cam: m => { m.clear(); m.select(id); m.focusOn(id, [id, ...under.slice(0, few - 1), ...over.slice(0, few - 1)], 2.3); m.ripple(id, near); }});
  }
  B.push({k: 'arrive', label: 'Where it lives', say: c.s,
    sub: `It is one of the ideas behind ${lc(st.title)}. ${base.q.replace(/^./, ch => ch.toUpperCase())} That is the question it helps answer.`,
    cam: m => { m.clear(); m.select(id); m.focusOn(id, [id, ...under.slice(0, few), ...over.slice(0, few)], 2.3); if (!topic) m.ripple(id, near); }});
  if (anc.length) B.push({k: 'roots', label: 'What it stands on',
    say: `It stands on ${anc.length} idea${anc.length === 1 ? '' : 's'}, ${G.level[id]} layer${G.level[id] === 1 ? '' : 's'} deep.`,
    sub: `Right beneath it: ${diveList(under)}. ${whyOf(id, under[0]) || ''} At the very bottom: ${diveList(roots, 2)}.`.replace(/\s+/g, ' '),
    chips: under.map(x => diveChip(x, 'Down to')).join(''),
    cam: m => { m.clear(); m.setPath([id, ...anc], id); m.focusOn(id, [id, ...under, ...roots.slice(0, 3)]); m.frame([id, ...anc], 1.15); }});
  if (desc.length) B.push({k: 'opens', label: 'What it opens',
    say: `${desc.length} idea${desc.length === 1 ? '' : 's'} above it depend on it.`,
    sub: lms.length ? `It is part of how we got ${joinWords(lms.slice(0, 3).map(l => l.name.replace(/^[A-Z](?![A-Z])/, ch => ch.toLowerCase())))}${lms.length > 3 ? `, and ${lms.length - 3} more` : ''}.` : `Next up: ${diveList(over)}.`,
    chips: [...over.slice(0, few + 1).map(x => diveChip(x, 'Up to')), ...lms.slice(0, few).map(l => diveChip(l.id, l.name))].join(''),
    cam: m => { m.clear(); m.setPath([id, ...desc], id); m.focusOn(id, [id, ...over.slice(0, 3), ...lms.map(l => l.id)]); m.frame([id, ...desc], 1.1); }});
  const D = diveDoors(id);
  if (D.doors.length && !topic){
    const d0 = D.doors[0], t0 = WL.byId[d0.w], sj0 = WL.subjectById[t0.s];
    B.push({k: 'met', label: 'Where you have met it',
      say: D.via ? `You met the start of it at school: ${t0.t}, in ${sj0.name}.` : `You have met this before: ${t0.t}, in ${sj0.name}.`,
      sub: D.via ? `${t0.t} leads to ${C[D.via].t}, which ${c.t} is built on. ${d0.why || ''}` : (d0.why || ''),
      doors: D.doors.slice(0, 3).map(d => d.w), anchor: D.via || id,
      cam: m => { m.clear(); if (D.via){ const up = shortestUp(D.via, id) || [D.via, id]; m.setPath(up, id); m.focusOn(id, up); m.frame(up, 1.5); } else { m.select(id); m.focusOn(id, [id], 2.3); } }});
  }
  B.push({k: 'deep', label: 'Go deeper', deep: true, say: `Read ${c.t} at the depth that suits you.`, sub: '',
    cam: m => { m.clear(); m.select(id); m.focusOn(id, [id, ...under.slice(0, few), ...over.slice(0, few)], 2.1); }});
  return B;
}

function diveVoice(text, done){
  const sy = window.speechSynthesis;
  if (!sy || !diveVoiceOn()){ return false; }
  sy.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/\s+/g, ' '));
  const vs = sy.getVoices(), pick = vs.find(v => /en-GB/i.test(v.lang) && /Google|Daniel|Serena|Kate|Arthur|Martha/i.test(v.name)) || vs.find(v => /en-GB/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang));
  if (pick) u.voice = pick; u.rate = 1.02; u.pitch = 1;
  let finished = false;
  const end = () => { if (finished) return; finished = true; clearTimeout(guard); dive.speaking = false; done && done(); };
  /* Some devices never report the end of speech, so a timer finishes the beat anyway. */
  const guard = setTimeout(end, 2500 + text.split(/\s+/).length * 450);
  u.onend = end; u.onerror = end;
  dive.speaking = true; sy.speak(u); return true;
}
const diveHush = () => { try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {} dive.speaking = false; };

function diveShell(v){
  v.innerHTML = `<div class="dive">
    <div class="dvstage" id="dvStage"></div>
    <svg class="dvhud" id="dvHud" aria-hidden="true"></svg>
    <div class="dvdoors" id="dvDoors"></div>
    <aside class="dvlocal" id="dvLocal" aria-label="What this idea stands on and opens"></aside>
    <header class="dvtop">
      <button class="dvx" data-dvclose aria-label="Leave the dive">${'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'}</button>
      <nav class="dvtrail" id="dvTrail" aria-label="Your dive so far"></nav>
      <div class="dvtools">
        <button class="dvbtn" data-dvsearch aria-label="Dive into something else"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button>
        <button class="dvbtn" data-dvvoice aria-pressed="false" aria-label="Read the captions aloud"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="w" d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg></button>
      </div>
    </header>
    <section class="dvcap" id="dvCap" aria-live="polite"></section>
    <section class="dvpick" id="dvPick" hidden></section>
  </div>`;
  v.addEventListener('click', e => {
    const d = e.target.closest('[data-dive]'); if (d){ e.preventDefault(); location.hash = '#dive/' + d.dataset.dive; return; }
    if (e.target.closest('[data-dvclose]')){ diveHush(); location.hash = dive.back || '#'; return; }
    if (e.target.closest('[data-dvsearch]')){ location.hash = '#dive'; return; }
    if (e.target.closest('[data-dvvoice]')){ S().voice = !S().voice; store.save(); diveVoiceBtn(); if (S().voice) diveSay(); else diveHush(); return; }
    if (e.target.closest('[data-dvnext]')){ diveGo(dive.i + 1, true); return; }
    if (e.target.closest('[data-dvprev]')){ diveGo(dive.i - 1, true); return; }
    if (e.target.closest('[data-dvplay]')){ dive.playing = !dive.playing; diveCaption(); if (dive.playing) diveGo(dive.i + 1); return; }
    const dot = e.target.closest('[data-dvbeat]'); if (dot){ diveGo(+dot.dataset.dvbeat, true); return; }
    const dp = e.target.closest('[data-dvdepth]'); if (dp){ S().depth = +dp.dataset.dvdepth; store.save(); diveDepth(); return; }
  });
  v.addEventListener('animationend', e => { if (e.animationName === 'rprog' && document.body.dataset.view === 'dive' && dive.playing && !dive.speaking) diveGo(dive.i + 1); });
  $('#dvStage', v).addEventListener('pointerdown', () => { if (dive.playing && dive.beats[dive.i] && !dive.beats[dive.i].deep){ dive.playing = false; diveCaption(); } });
  dive.built = true;
}
const diveVoiceBtn = () => { const b = $('[data-dvvoice]'); if (b){ b.setAttribute('aria-pressed', String(diveVoiceOn())); b.classList.toggle('on', diveVoiceOn()); b.hidden = !window.speechSynthesis; } };

function renderDive(key){
  const v = views.dive;
  if (!dive.built) diveShell(v);
  diveVoiceBtn();
  const target = diveResolve(key);
  const stage = $('#dvStage', v);
  if (!webgl) stage.innerHTML = '<div class="dvnogl"></div>';
  const ready = webgl ? getMap({onSelect: () => {}}) : Promise.resolve(null);
  ready.then(m => {
    dive.map = m;
    if (m){
      if (m.el.parentNode !== stage){ m.mount(stage); mapMounted = false; }
      m.resize(); m.setOnSelect(id => { if (id) location.hash = '#dive/' + id; });
      if (dive.untick) dive.untick();
      dive.untick = m.onTick(diveHud);
    }
    if (!target){ diveHush(); dive.id = null; dive.beats = []; $('#dvCap').innerHTML = ''; $('#dvDoors').innerHTML = ''; $('#dvLocal').innerHTML = ''; delete $('#dvLocal').dataset.id; $('#dvHud').innerHTML = '';
      if (m){ m.clear(); m.home(); m.spin(true); } return divePicker(); }
    $('#dvPick').hidden = true; $('.dive').classList.remove('picking');
    const fresh = dive.id !== target.id || dive.topic !== target.topic;
    if (fresh){
      dive.id = target.id; dive.topic = target.topic; dive.beats = diveBeats(target.id, target.topic); dive.playing = true;
      const tkey = target.topic || target.id; dive.trail = dive.trail.filter(x => x !== tkey); dive.trail.push(tkey); dive.trail = dive.trail.slice(-6);
      document.title = `Dive: ${nodeTitle(tkey)} · glassbox`;
      diveTrail();
      /* The first dive of a visit opens on the whole map turning, then flies in. */
      if (m && !dive.flown){ dive.flown = true; m.clear(); m.home(); m.spin(true);
        diveIntro(() => diveGo(0)); }
      else diveGo(0);
    }
  });
}
function diveIntro(then){
  const want = dive.id;
  $('#dvCap').innerHTML = `<div class="dvcapin intro"><div class="dvk">The whole of AI</div><p class="dvsay">${words(`${G.ids.length} ideas, in ${nTurns()} turns. Let's find ${C[dive.id].t}.`)}</p></div>`;
  setTimeout(() => { if (document.body.dataset.view === 'dive' && dive.id === want) then(); }, reduce() ? 300 : 2600);
}
const words = t => esc(t).split(/(\s+)/).map((w, i) => /\s/.test(w) ? w : `<span style="--w:${i}">${w}</span>`).join('');

function diveGo(i, byHand){
  if (!dive.beats.length) return;
  dive.i = Math.max(0, Math.min(dive.beats.length - 1, i));
  if (byHand && dive.beats[dive.i].deep) dive.playing = false;
  const b = dive.beats[dive.i];
  if (dive.map) b.cam(dive.map);
  diveCaption(); diveDoorsPaint(); diveLocal(); diveSay();
}
function diveSay(){
  const b = dive.beats[dive.i]; if (!b) return;
  diveVoice(`${b.say} ${b.sub || ''}`, () => { if (dive.playing && !b.deep && document.body.dataset.view === 'dive') setTimeout(() => diveGo(dive.i + 1), 700); });
}
function diveCaption(){
  const b = dive.beats[dive.i], cap = $('#dvCap'); if (!b || !cap) return;
  const n = dive.beats.length, dur = Math.max(6, (b.say + ' ' + (b.sub || '')).split(/\s+/).length * 0.34);
  const st = stageOf(dive.id);
  cap.innerHTML = `<div class="dvcapin${b.deep ? ' deep' : ''}" style="--tc:${st.color}">
    <div class="dvk"><span>${String(dive.i + 1).padStart(2, '0')}</span>${esc(b.label)}<em>Turn ${st.n} · ${esc(baseOf(dive.id).name)}</em></div>
    <p class="dvsay">${words(b.say)}</p>
    ${b.sub ? `<p class="dvsub">${words(b.sub)}</p>` : ''}
    ${b.chips ? `<div class="dvchips">${b.chips}</div>` : ''}
    ${b.deep ? '<div class="dvdeep" id="dvDeep"></div>' : ''}
    <div class="dvctl">
      <button class="dvbtn sm" data-dvprev aria-label="Back" ${dive.i ? '' : 'disabled'}><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button>
      <div class="dvdots">${dive.beats.map((x, k) => `<button data-dvbeat="${k}" class="${k === dive.i ? 'on' : k < dive.i ? 'past' : ''}" aria-label="${esc(x.label)}"><i style="${k === dive.i && dive.playing && !x.deep ? `animation-duration:${dur.toFixed(1)}s` : 'animation:none'}"></i></button>`).join('')}</div>
      ${b.deep ? '' : `<button class="dvbtn sm" data-dvplay aria-label="${dive.playing ? 'Pause' : 'Play'}">${dive.playing ? '<svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>'}</button>`}
      <button class="dvbtn sm" data-dvnext aria-label="Next" ${dive.i < n - 1 ? '' : 'disabled'}><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>
    </div></div>`;
  if (b.deep) diveDepth();
  $('.dive').classList.toggle('deepopen', !!b.deep);
}
function diveDepth(){
  const box = $('#dvDeep'); if (!box) return;
  const id = dive.id, c = C[id], n = Math.min(5, Math.max(1, S().depth || 1)), D = O.DEPTHS[n - 1];
  if (c.lazy){ const p = needFull(id); if (p){ p.then(() => { if (dive.id === id) diveDepth(); }); } }
  const body = c.written && c.d && c.d[n] ? md(c.d[n].body) : `<p>${esc(c.s)}</p><p class="soon">This depth is still being written. Every idea gets all five, and ${G.ids.filter(x => C[x].written).length} already have them.</p>`;
  const under = G.req(id), over = G.leadsTo(id);
  box.innerHTML = `<div class="dvdial" role="tablist" aria-label="Depth">${O.DEPTHS.map(d => `<button role="tab" data-dvdepth="${d.n}" aria-selected="${d.n === n}" class="${d.n === n ? 'on' : ''}"><b>${d.n}</b><span>${esc(d.name)}</span></button>`).join('')}</div>
    <div class="dvwho">${esc(D.who)}</div>
    <div class="dvread">${body}</div>
    <a class="dvfull" href="#idea/${id}/${n}">Open the full page, with checks <span class="ar">→</span></a>
    <div class="dvnext">${under.length ? `<div><small>Dive down</small>${under.slice(0, 4).map(x => diveChip(x)).join('')}</div>` : ''}${over.length ? `<div><small>Dive up</small>${over.slice(0, 4).map(x => diveChip(x)).join('')}</div>` : ''}</div>`;
  const rd = $('.dvread', box); if (rd) rd.scrollTop = 0;
}

/* The local map: the idea, what it stands on and what it opens, in words you can read and tap.
   The 3D network behind it is the backdrop; this is the part you use. */
function diveLocal(){
  const el = $('#dvLocal'), id = dive.id; if (!el) return;
  if (!id || (el.dataset.id === id && el.dataset.topic === (dive.topic || ''))) return;
  el.dataset.id = id; el.dataset.topic = dive.topic || '';
  const c = C[id], under = G.req(id), over = G.leadsTo(id), doors = (diveDoors(id).doors || []).slice(0, 3);
  const typed = Object.keys(O.LINKS).filter(t => t !== 'req').flatMap(t => [
    ...((G.out[id] && G.out[id][t]) || []).map(x => ({x, label: O.LINKS[t].label, why: whyOf(id, x, t)})),
    ...((G.inc[id] && G.inc[id][t]) || []).map(x => ({x, label: O.LINKS[t].inverse, why: whyOf(x, id, t)}))]);
  const groups = {}; typed.forEach(e => { const g = groups[e.label] = groups[e.label] || new Map(); if (!g.has(e.x)) g.set(e.x, e.why); });
  const more = (n, k) => n > k ? `<span class="lmore">and ${n - k} more on the full page</span>` : '';
  const idea = (x, why) => `<button class="lchip" data-dive="${x}" style="--c:${nodeColor(x)}"><i></i><span>${esc(nodeTitle(x))}${why ? `<small>${esc(why)}</small>` : ''}</span></button>`;
  const school = w => { const t = WL.byId[w], sj = WL.subjectById[t.s]; return `<button class="lchip" data-dive="${w}" style="--c:${WL.FIELDS[sj.field].color}"><i></i><span>${esc(t.t)}<small>${esc(sj.name)}</small></span></button>`; };
  const row = (cls, label, html, n, k) => n ? `<div class="lrow ${cls}"><small>${label}</small><div>${html}${more(n, k)}</div></div>` : '';
  el.innerHTML = `<div class="lme" style="--c:${colorOf(id)}"><b>${esc(c.t)}</b><span>${esc(c.s)}</span>
      <div class="lact"><a class="btn p" href="#idea/${id}">Read it <span class="ar">→</span></a>${G.ancestors(id).size > 2 ? `<a class="btn s" href="#roots/${id}">All ${G.ancestors(id).size} roots</a>` : ''}</div></div>
    ${row('down', 'It stands on', under.slice(0, 5).map(x => idea(x, whyOf(id, x))).join(''), under.length, 5)}
    ${row('up', 'It opens the way to', over.slice(0, 5).map(x => idea(x, whyOf(x, id))).join(''), over.length, 5)}
    ${Object.entries(groups).map(([k, m]) => row('rel', esc(k), [...m].slice(0, 4).map(([x, w]) => idea(x, w)).join(''), m.size, 4)).join('')}
    ${row('met', 'You met it at school as', doors.map(d => school(d.w)).join(''), doors.length, 3)}`;
  el.scrollTop = 0;
  el.classList.remove('in'); void el.offsetWidth; el.classList.add('in');
}
function diveTrail(){
  const t = $('#dvTrail'); if (!t) return;
  t.innerHTML = dive.trail.map((k, i) => `${i ? '<i aria-hidden="true">›</i>' : ''}<button data-dive="${k}" class="${i === dive.trail.length - 1 ? 'on' : ''}" style="--c:${nodeColor(k)}">${esc(nodeTitle(k))}</button>`).join('');
  t.scrollLeft = t.scrollWidth;
}
function diveDoorsPaint(){
  const el = $('#dvDoors'), b = dive.beats[dive.i]; if (!el) return;
  const list = b.k === 'door' ? [dive.topic] : b.k === 'met' ? b.doors : [];
  el.innerHTML = list.map((w, k) => { const t = WL.byId[w], sj = WL.subjectById[t.s], col = WL.FIELDS[sj.field].color;
    return `<a class="dvdoor" href="#dive/${w}" style="--c:${col};--k:${k}"><i></i><b>${esc(t.t)}</b><small>${esc(sj.name)} · ${yearsOf(t)}</small></a>`; }).join('');
  el.dataset.anchor = b.anchor || dive.id;
}
/* The HUD: rings that lock on to the idea and follow it as the helix moves, and the threads
   from each school doorway to it. Drawn every frame from the idea's position on screen. */
function diveHud(now){
  const svg = $('#dvHud'); if (!svg || document.body.dataset.view !== 'dive' || !dive.map || !dive.id){ if (svg) svg.innerHTML = ''; return; }
  const p = dive.map.screenOf(dive.id); if (!p || !p.on){ svg.innerHTML = ''; return; }
  const r = Math.max(30, Math.min(90, p.px * 2.4)), a = reduce() ? 0 : now / 60 % 360, col = stageOf(dive.id).color;
  const st = stageOf(dive.id), bc = baseOf(dive.id);
  let out = `<g transform="translate(${p.x.toFixed(1)},${p.y.toFixed(1)})" style="--c:${col}">
    <circle class="r1" r="${r}"/><circle class="r2" r="${(r * 1.32).toFixed(1)}" transform="rotate(${a})"/>
    <circle class="r3" r="${(r * 1.62).toFixed(1)}" transform="rotate(${-a * 0.6})"/>
    <path class="tk" d="M${-r * 1.9} 0h${r * 0.22}M${r * 1.68} 0h${r * 0.22}M0 ${-r * 1.9}v${r * 0.22}M0 ${r * 1.68}v${r * 0.22}"/>
    <text class="tag" x="${(r * 1.75).toFixed(1)}" y="${(-r * 1.2).toFixed(1)}">T${String(st.n).padStart(2, '0')} · ${esc(bc.short || bc.name).toUpperCase()}</text></g>`;
  const doors = $$('#dvDoors .dvdoor');
  if (doors.length){
    const anchor = dive.map.screenOf($('#dvDoors').dataset.anchor) || p, host = svg.getBoundingClientRect();
    doors.forEach(d => { const q = d.getBoundingClientRect(), x = q.right - host.left, y = q.top + q.height / 2 - host.top;
      out += `<path class="th" d="M${x.toFixed(1)} ${y.toFixed(1)} C ${((x + anchor.x) / 2).toFixed(1)} ${y.toFixed(1)}, ${((x + anchor.x) / 2).toFixed(1)} ${anchor.y.toFixed(1)}, ${anchor.x.toFixed(1)} ${anchor.y.toFixed(1)}" style="stroke:${getComputedStyle(d).getPropertyValue('--c')}"/>`; });
  }
  svg.innerHTML = out;
}
function divePicker(){
  const pk = $('#dvPick'); pk.hidden = false; document.title = 'Dive · glassbox'; $('.dive').classList.add('picking');
  const card = k => { if (C[k]){ const st = stageOf(k); return `<button class="dvpc" data-dive="${k}" style="--c:${colorOf(k)}"><i></i><span><b>${esc(C[k].t)}</b><small>Turn ${st.n} · ${esc(baseOf(k).name)}</small></span></button>`; }
    const t = WL.byId[k], sj = WL.subjectById[t.s]; return `<button class="dvpc" data-dive="${k}" style="--c:${WL.FIELDS[sj.field].color}"><i></i><span><b>${esc(t.t)}</b><small>${esc(sj.name)} · ${yearsOf(t)}</small></span></button>`; };
  pk.innerHTML = `<div class="dvpickin">
    ${mapLens('dive')}
    <h1>Dive into anything you know.</h1>
    <p>Pick something from school, or an idea from AI. The map will fly you in, show you what it stands on, what it opens, and let you read it as deep as you like.</p>
    <form class="dvsearch" autocomplete="off"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input name="q" placeholder="Fractions, the eye, backprop, ChatGPT…" aria-label="Dive into"><ul id="dvRes" role="listbox"></ul></form>
    <div class="dvrow"><small>Start from school</small><div>${DIVE_START.kids.filter(k => WL && WL.byId[k]).map(card).join('')}</div></div>
    <div class="dvrow"><small>Go straight into the engine</small><div>${DIVE_START.deep.filter(k => C[k]).map(card).join('')}</div></div>
  </div>`;
  const f = $('form', pk), inp = f.q, ul = $('#dvRes', pk);
  const hits = () => {
    const q = inp.value.trim(); if (!q){ ul.innerHTML = ''; return []; }
    let res = findAll(q).filter(r => r.kind !== 's').map(r => r.kind === 'w' ? r.id : r.id).filter(k => diveResolve(k));
    if (!res.length){ const E = eng(); const sp = E && E.find ? E.find(q) : []; res = sp.map(x => x.id).filter(k => diveResolve(k)); }
    ul.innerHTML = res.slice(0, 6).map(k => `<li>${card(k)}</li>`).join('') || `<li class="none">Nothing found for “${esc(q)}”. Try one word.</li>`;
    return res;
  };
  inp.addEventListener('input', hits);
  f.addEventListener('submit', e => { e.preventDefault(); const r = hits(); if (r[0]) location.hash = '#dive/' + r[0]; });
  setTimeout(() => { if (!matchMedia('(hover: none)').matches) inp.focus(); }, 60);
}

/* ---------- Your account: sign in with Google or Apple, progress follows you ----------
   Progress always lives on this device first. Signing in only adds a copy on glassbox.page,
   merged with whatever you did on your other devices. */
const acct = {user: null, providers: {google: false, apple: false, code: false}, timer: null, busy: false};
const ICON = {
  google: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>',
  apple: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.37 1.43c0 1.14-.5 2.27-1.18 3.08-.74.9-1.99 1.57-2.99 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.57-2.27 1.21-2.98.8-.94 2.14-1.64 3.25-1.68.03.13.05.28.05.43zm4.56 15.71c-.03.07-.46 1.58-1.52 3.12-.94 1.34-1.94 2.71-3.43 2.71-1.52 0-1.9-.88-3.63-.88-1.7 0-2.3.91-3.67.91-1.38 0-2.33-1.26-3.43-2.8C3.96 18.38 2.92 15.57 2.92 12.92c0-4.28 2.8-6.55 5.55-6.55 1.45 0 2.68.95 3.6.95.87 0 2.22-1.01 3.9-1.01.61 0 2.89.06 4.37 2.19-.13.09-2.38 1.37-2.38 4.19 0 3.26 2.85 4.42 2.96 4.45z"/></svg>',
  person: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.8 20c1.2-3.6 4-5.4 7.2-5.4s6 1.8 7.2 5.4"/></svg>',
  key: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="15" r="4.2"/><path d="M11 12l8.5-8.5M16.5 6.5l2.5 2.5M14.5 8.5l2 2"/></svg>'
};
const anyProvider = () => acct.providers.google || acct.providers.apple || acct.providers.code;
const PROVIDER_NAME = {google: 'Google', apple: 'Apple', code: 'a save code'};

async function acctSync(rerender){
  if (!acct.user || acct.busy) return;
  acct.busy = true; const sent = S().t || 0;
  try {
    const r = await fetch('/api/progress', {method: 'PUT', credentials: 'same-origin', keepalive: true, headers: {'Content-Type': 'application/json'}, body: JSON.stringify({state: S()})});
    if (r.status === 401){ acct.user = null; paintAcct(); return; }
    if (!r.ok) return;
    const {state} = await r.json();
    /* If you changed something while this was on its way, send again rather than overwrite it. */
    if ((S().t || 0) !== sent){ acct.busy = false; return acctSync(rerender); }
    const before = JSON.stringify([S().done, S().checks, S().depth, S().last]);
    store.replace({...S(), ...state});
    if (rerender && before !== JSON.stringify([S().done, S().checks, S().depth, S().last])) route();
  } catch (e) {} finally { acct.busy = false; }
}
store.onSave(() => { if (!acct.user) return; clearTimeout(acct.timer); acct.timer = setTimeout(() => { acct.timer = null; acctSync(false); }, 1200); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && acct.timer){ clearTimeout(acct.timer); acct.timer = null; acctSync(false); } });

/* The round mark in the corner is "You": your progress and your account, on one page. */
function paintAcct(){
  const b = $('#acct'); if (!b) return;
  const on = b.classList.contains('on');
  if (acct.user){
    const letter = (acct.user.name || PROVIDER_NAME[acct.user.provider] || '?').trim()[0].toUpperCase();
    b.className = 'acct in'; b.innerHTML = acct.user.provider === 'code' ? ICON.person : `<span>${esc(letter)}</span>`;
  } else { b.className = 'acct'; b.innerHTML = `${ICON.person}<span>You</span>`; }
  b.classList.toggle('on', on);
  $$('[data-acct-note]').forEach(n => { n.innerHTML = acctNote(); });
  $$('[data-acct-hi]').forEach(n => { n.textContent = youTitle(); });
}
const youTitle = () => acct.user && acct.user.name ? `Hi, ${acct.user.name}.` : 'Your progress.';
const acctNote = () => acct.user ? `Saved to your account${acct.user.provider === 'code' ? ' with a save code' : acct.user.provider ? ` with ${PROVIDER_NAME[acct.user.provider]}` : ''}, so it follows you to any device. <button class="linkish" data-signin>Manage</button>`
  : anyProvider() ? `Your progress lives on this device. <button class="linkish" data-signin>Sign in</button> to keep it on every device.` : 'No sign-up. Your progress stays on this device.';

const CODE_KEY = 'glassbox.code';
const myCode = () => { try { return localStorage.getItem(CODE_KEY) || ''; } catch (e) { return ''; } };
const keepCode = c => { try { c ? localStorage.setItem(CODE_KEY, c) : localStorage.removeItem(CODE_KEY); } catch (e) {} };
const post = (url, body) => fetch(url, {method: 'POST', credentials: 'same-origin', headers: {'Content-Type': 'application/json'}, body: body ? JSON.stringify(body) : undefined});
async function afterSignIn(){
  try { const r = await fetch('/api/me', {credentials: 'same-origin'}); const d = await r.json(); acct.user = d.user; acct.providers = d.providers || acct.providers; } catch (e) {}
  paintAcct(); await acctSync(true);
}
function codeBox(code){
  return `<div class="codebox"><code>${esc(code)}</code><button class="btn s" data-copy="${esc(code)}">Copy</button></div>`;
}

function acctSheet(view){
  let d = $('#acctsheet');
  if (!d){ d = document.createElement('dialog'); d.id = 'acctsheet'; d.className = 'acsheet'; document.body.appendChild(d);
    d.addEventListener('click', e => { if (e.target === d) d.close(); }); }
  const back = encodeURIComponent(location.hash || '');
  const n = Object.keys(S().done).length, u = acct.user;
  const mark = u ? `<div class="sheetmark in">${u.provider === 'code' ? ICON.person : `<span>${esc((u.name || PROVIDER_NAME[u.provider])[0].toUpperCase())}</span>`}</div>` : `<div class="sheetmark">${ICON.person}</div>`;
  const views = {
    signedin: () => `${mark}
      <h2>${u.name ? `Hi, ${esc(u.name)}.` : 'Your progress is saved.'}</h2>
      <p>${u.provider === 'code' ? 'Type your save code on any other device to carry on there.' : `Signed in with ${PROVIDER_NAME[u.provider]}. Your progress follows you to any phone, tablet or computer.`}${n ? ` ${n} idea${n === 1 ? '' : 's'} understood so far.` : ''}</p>
      ${u.provider === 'code' && myCode() ? codeBox(myCode()) : ''}
      <div class="sheetacts"><button class="btn s" data-signout>Sign out</button><button class="btn s" data-close>Done</button></div>
      <button class="danger" data-delete>Delete my account and saved progress</button>`,
    main: () => `${mark}
      <h2>Keep your progress everywhere.</h2>
      <p>Pick up exactly where you left off, on any phone, tablet or computer.</p>
      <div class="sso">
        ${acct.providers.google ? `<a class="ssob google" href="/auth/google?back=${back}">${ICON.google}<span>Continue with Google</span></a>` : ''}
        ${acct.providers.apple ? `<a class="ssob apple" href="/auth/apple?back=${back}">${ICON.apple}<span>Continue with Apple</span></a>` : ''}
        ${acct.providers.code ? `${acct.providers.google || acct.providers.apple ? '<div class="or"><span>At school, or no account?</span></div>' : ''}
        <button class="ssob code" data-view="code">${ICON.key}<span>Use a save code</span></button>` : ''}
      </div>
      <p class="fine">We keep your progress${acct.providers.google ? ' and, if you use Google, your first name' : ''}. No email address, no tracking. You can delete it all at any time. <a href="/privacy">Privacy</a></p>
      <button class="btn s ghost" data-close>Not now</button>`,
    code: () => `<div class="sheetmark">${ICON.key}</div>
      <h2>Save codes</h2>
      <p>A save code is a private key to your progress. No email, no account, and it works on school devices.</p>
      <div class="sso">
        <button class="ssob code" data-make>Make my save code</button>
        <button class="ssob plain" data-view="enter">I already have a code</button>
      </div>
      <button class="btn s ghost" data-view="main">Back</button>`,
    made: () => `<div class="sheetmark in">${ICON.key}</div>
      <h2>Here is your save code.</h2>
      <p>Write it down or keep it somewhere safe. Type it on any other device to carry on from here.</p>
      ${codeBox(myCode())}
      <p class="fine warn">We only keep a scrambled copy, so we cannot look it up or send it to you. If you lose it, your progress stays on this device but cannot move to another one.</p>
      <button class="btn p" data-close>I have saved it</button>`,
    enter: (err = '') => `<div class="sheetmark">${ICON.key}</div>
      <h2>Type your save code.</h2>
      <p>Capital or small letters, with or without the dashes.</p>
      <form class="codeform" data-enter>
        <input name="code" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX" aria-label="Save code" maxlength="24" required>
        <button class="btn p">Continue</button>
      </form>
      <p class="fine err" role="alert">${esc(err)}</p>
      <button class="btn s ghost" data-view="code">Back</button>`
  };
  const show = (v, arg) => {
    d.innerHTML = `<div class="sheetin">${views[v](arg)}</div>`;
    $$('[data-close]', d).forEach(x => x.addEventListener('click', () => d.close()));
    $$('[data-view]', d).forEach(x => x.addEventListener('click', () => show(x.dataset.view)));
    $$('[data-copy]', d).forEach(x => x.addEventListener('click', async () => { try { await navigator.clipboard.writeText(x.dataset.copy); x.textContent = 'Copied'; } catch (e) { x.textContent = 'Select and copy'; } }));
    $('[data-make]', d)?.addEventListener('click', async e => {
      e.currentTarget.disabled = true;
      const r = await post('/auth/code/new').catch(() => null);
      if (!r || !r.ok){ e.currentTarget.disabled = false; e.currentTarget.textContent = 'That did not work. Try again'; return; }
      keepCode((await r.json()).code); await afterSignIn(); show('made');
    });
    $('[data-enter]', d)?.addEventListener('submit', async e => {
      e.preventDefault(); const code = e.target.code.value.trim(), btn = $('button', e.target); btn.disabled = true;
      const r = await post('/auth/code', {code}).catch(() => null);
      if (!r || !r.ok){ let msg = 'That did not work. Please try again.'; try { msg = (await r.json()).error || msg; } catch (x) {} show('enter', msg); return; }
      keepCode(code.toUpperCase().replace(/[^0-9A-Z]/g, '').match(/.{1,4}/g).join('-')); await afterSignIn(); d.close();
      toast('Welcome back. Your progress is here.');
    });
    $('[data-signout]', d)?.addEventListener('click', async () => {
      try { await post('/auth/logout'); } catch (e) {}
      acct.user = null; paintAcct(); d.close(); toast('Signed out. Your progress is still on this device.');
    });
    const del = $('[data-delete]', d);
    del?.addEventListener('click', async () => {
      if (!del.dataset.sure){ del.dataset.sure = 1; del.textContent = 'Tap again to delete for good'; return; }
      const r = await fetch('/api/me', {method: 'DELETE', credentials: 'same-origin'}).catch(() => null);
      if (!r || !r.ok){ del.textContent = 'That did not work. Please try again.'; delete del.dataset.sure; return; }
      keepCode(''); acct.user = null; paintAcct(); d.close(); toast('Your account and saved progress are deleted. This device still has its own copy.');
    });
    $('input', d)?.focus();
  };
  show(view || (u ? 'signedin' : 'main'));
  if (!d.open) d.showModal();
}
function toast(msg){
  let t = $('#toast'); if (!t){ t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 4200);
}
document.addEventListener('click', e => { if (e.target.closest('[data-signin]')){ e.preventDefault(); acctSheet(); } });
paintAcct();

(async function acctStart(){
  const q = new URLSearchParams(location.search);
  if (q.has('signin')){ if (q.get('signin') === 'failed') setTimeout(() => toast('Sign-in did not finish. Please try again.'), 400); history.replaceState(null, '', location.pathname + location.hash); }
  let d = null;
  try { const r = await fetch('/api/me', {credentials: 'same-origin'}); if (r.ok && /json/.test(r.headers.get('Content-Type') || '')) d = await r.json(); } catch (e) {}
  if (!d) return; /* a plain static copy of the site, with no engine behind it */
  acct.user = d.user; acct.providers = d.providers || acct.providers;
  paintAcct();
  if (acct.user) acctSync(true);
})();

route();
})();
