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

/* ---------- Settings, kept on this device: reading depth, school year, answered checks ---------- */
const KEY = 'glassbox.v2';
const store = (() => {
  let s = {}; try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  s.checks = s.checks || {}; s.depth = s.depth || 2;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  return {get: () => s, save, set(k, v){ s[k] = v; save(); }};
})();
const S = () => store.get();

/* Which turn an idea is read in. Backbone ideas are read inside the turn that first needs them. */
const homeStage = id => C[id].st;
const stretch = st => G.journey.filter(id => homeStage(id) === st && !O.BASES[C[id].b].field);

/* ---------- Shell ----------
   glassbox is one map with three ways of seeing it, plus a page for every idea:
   Fly (the home page), Subjects and Genome. */
const views = {dive: $('#v-dive'), atlas: $('#v-atlas'), genome: $('#v-genome'), idea: $('#v-idea'), roots: $('#v-roots')};
const bar = $('.bar');
addEventListener('scroll', () => {
  bar.classList.toggle('solid', scrollY > 8);
  /* On an idea page the reading bar takes the top of the screen once you reach the text. */
  const rh = document.body.dataset.view === 'idea' && $('#rdhead');
  document.body.classList.toggle('rdstuck', !!rh && rh.getBoundingClientRect().top <= 1);
}, {passive: true});

/* Pages that have gone. Old links still land somewhere sensible instead of a dead end. */
function legacy(name, a, b){
  if (name === 'fit' && C[a]) return `#atlas/${a}${b ? '/' + encodeURIComponent(b) : ''}`;
  if ((name === 'helix' || name === 'map' || name === 'dna') && C[a]) return `#dive/${a}`;
  if (name === 'turn' && O.stageById[a]) return `#genome/${a}`;
  if (name === 'journey') return '#genome';
  if (name === 'ask') return a ? `#atlas/route/${encodeURIComponent(a)}` : '#atlas';
  if (['home', 'trail', 'dna', 'check', 'open', 'across', 'roots', 'helix', 'map', 'idea'].includes(name)) return '#';
  return null;
}
function route(){
  const raw = location.hash.replace(/^#\/?/, '');
  if (!/^dive(\/|$)/.test(raw)) diveHush();
  const [name, a, b] = decodeURIComponent(raw).split('/');
  hidePeek();
  if (!name || name === 'dive') return show('dive', () => renderDive(a || null));
  if (name === 'from' && (C[a] || (WL && WL.byId[a]))) return show('dive', () => renderDive(null, a));
  if (name === 'idea' && C[a]) return show('idea', () => withFull(a, () => renderIdea(a, b ? +b : null), views.idea));
  if (name === 'atlas') return show('atlas', () => renderAtlas(a || null, b || null));
  if (name === 'genome') return show('genome', () => renderGenome(a && O.stageById[a] ? a : null));
  if (name === 'roots' && C[a]) return show('roots', () => renderRoots(a, b));
  location.replace(legacy(name, a, b) || '#');
}
let current = null;
function show(name, fn){
  Object.entries(views).forEach(([k, v]) => v.classList.toggle('on', k === name));
  /* The bar names the three ways of seeing; the roots of an idea are part of Fly, and an idea page sits under none of them. */
  const tab = name === 'roots' ? 'dive' : name;
  $$('.tabs a').forEach(a => { const on = a.dataset.v === tab; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  document.body.dataset.view = name;
  document.body.classList.remove('flying', 'rdstuck');
  const same = current === name + location.hash;
  fn();
  if (!same){ scrollTo({top: 0, behavior: 'instant'}); bar.classList.remove('solid'); }
  current = name + location.hash;
}
addEventListener('hashchange', route);
/* A link to the page you are already on starts it afresh */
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
const pill = (id, why) => `<a class="pill" href="#idea/${id}" data-ref="${id}"${typeof why === 'string' && why ? ` data-why="${esc(why)}"` : ''} style="--pc:${colorOf(id)}"><i></i>${esc(C[id].t)}</a>`;
/* Why a link holds: whyOf('backprop', 'chain-rule') reads the reason on "backprop builds on chain rule". */
const whyOf = (from, to, legacy = 'req') => (C[from] && C[from].w && C[from].w[legacy] && C[from].w[legacy][to]) || '';
const md = src => MD.render(src, ref);
/* Figures come in parts of twenty ideas in reading order (data/figs/p<N>.json), fetched only when a
   page needs one; the next idea's figure has usually arrived with the current one. If a part ever
   lacks the figure it should hold, map.json says where it really is. */
const figPartP = {};
let figMapP = null;
const figPart = n => figPartP[n] || (figPartP[n] = fetch(`data/figs/p${n}.json`).then(r => r.ok ? r.json() : {})
  .then(P => { T.IDEAFIGS = Object.assign(T.IDEAFIGS || {}, P); }).catch(() => { delete figPartP[n]; }));
const loadFig = id => figPart(G.figPart(id)).then(() => (T.IDEAFIGS && T.IDEAFIGS[id]) ? null
  : (figMapP || (figMapP = fetch('data/figs/map.json').then(r => r.ok ? r.json() : {}).catch(() => ({})))).then(M => M[id] >= 0 && M[id] !== G.figPart(id) ? figPart(M[id]) : null));
let meaningP = null;
const loadMeaning = E => meaningP || (meaningP = fetch('data/meaning.json').then(r => r.ok ? r.json() : null).then(M => !!(M && E.useMeaning(M))).catch(() => false));
const badge = id => { const b = C[id].b, B = O.BASES[b]; return `<span class="bb" style="--bc:${B.color}" title="${esc(B.name)}">${B.glyph || b}</span>`; };
const pairsOf = id => [...(G.out[id].pair || []), ...(G.inc[id].pair || [])];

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

/* ---------- The 3D map: one instance, moved between views ---------- */
let mapP = null, mapI = null;
const webgl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
function getMap(opts){
  if (!webgl) return Promise.resolve(null);
  if (!mapP) mapP = import('./map3d.js').then(m => (mapI = m.createMap(opts))).catch(() => null);
  return mapP;
}

/* School landmarks, roles and words, for routes from school into AI. */
const SCH = O.SCHOOL || {byWord: [], LANDMARKS: [], ROLES: {}};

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
  const chip = (x, cls = '') => `<a class="rchip ${cls}" href="#idea/${x}" data-ref="${x}" style="--pc:${colorOf(x)}">${esc(C[x].t)}</a>`;
  const gap = n => n > 0 ? `<span class="rgap">+${n}</span>` : '';
  const arr = '<i class="rarr" aria-hidden="true"></i>';
  const before = r.up.slice(0, -1), after = r.down.slice(0, -1), lastUp = before.slice(-2), firstDown = after.slice(0, 2);
  const steps = [...before, ...r.down];
  const total = (r.start ? 1 : 0) + before.length + r.down.length, at = (r.start ? 1 : 0) + before.length + 1;
  const topic = r.start && WL.byId[r.start], subj = topic && WL.subjectById[topic.s];
  const routeHtml = (r.start || r.down.length) ? `<div class="np"><span class="nk">${ICO.route}Your route</span>
      <div class="rstrip">${topic ? `<a class="rchip school" href="#atlas/${topic.id}" style="--pc:${WL.FIELDS[subj.field].color}">${esc(topic.t)}</a>${arr}` : ''}${gap(before.length - lastUp.length)}${lastUp.map(x => chip(x) + arr).join('')}<span class="rchip here" style="--pc:${colorOf(id)}">${esc(c.t)}</span>${r.down.length ? arr + firstDown.map(x => chip(x) + arr).join('') + gap(after.length - firstDown.length) + (r.land ? `<a class="rchip land" href="#idea/${r.land.id}" data-ref="${r.land.id}">${esc(r.land.name)}</a>` : '') : ''}</div>
      <p class="rcap">${(() => { const from = topic ? `${esc(topic.t)} (${esc(subj.name)}, ${yearsOf(topic)})` : 'the first ideas', inSteps = (r.start ? 1 : 0) + before.length;
        if (!r.down.length && r.land) return `From ${from} to here in ${inSteps} step${inSteps === 1 ? '' : 's'}. This is where the route arrives: ${esc(r.land.name)}.`;
        if (!r.land) return `From ${from} to here in ${inSteps} step${inSteps === 1 ? '' : 's'}.`;
        return `From ${from} to ${esc(r.land.name)} in ${total} steps. You are ${inSteps} in, ${r.down.length} to go.`; })()}</p></div>` : '';
  if (!c.now && !c.ahead && !routeHtml) return '';
  const role = homeStage(id) === 't9' ? 'Quantum engineers and researchers' : SCH.ROLES[c.b];
  return `<section class="nowp" aria-label="Why this idea matters">
    ${c.now ? `<div class="np"><span class="nk">${ICO.now}Today</span><p>${MD.inline(c.now, ref)}</p></div>` : ''}
    ${routeHtml}
    ${c.ahead ? `<div class="np"><span class="nk">${ICO.ahead}Where it's heading</span><p>${MD.inline(c.ahead, ref)}</p></div>` : ''}
    ${role ? `<p class="nwho">Used most by ${esc(role.toLowerCase())}.</p>` : ''}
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

/* ---------- Where does this fit? One idea, its neighbours and its climb to AI ---------- */
function shortestUp(a, b){
  const allowed = new Set(G.ancestors(b)); allowed.add(b);   // a copy: G.ancestors is cached and shared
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
  const c = C[id], K = new Set();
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
  const N = G.journey.length, at = G.step[id];
  v.style.setProperty('--c', colorOf(id));
  v.innerHTML = `<div class="wrap fitpage">
    <header class="fhead">
      <div class="eyebrow">${opts.eyebrow || 'Where does this fit?'}</div>
      ${term ? `<p class="fterm">You searched for <b>${esc(term)}</b>. In AI, that is:</p>` : ''}
      <h1>${esc(c.t)}</h1>
      <p class="flead">${firstPara || esc(c.s)}</p>
      <div class="floc"><a class="tchip" href="#genome/${homeStage(id)}" style="--c:${O.stageById[homeStage(id)].color}">Turn ${O.stageById[homeStage(id)].n} · ${esc(O.stageById[homeStage(id)].title)}</a><span class="fb">${badge(id)}${esc(baseOf(id).name)}</span><span>Idea ${at} of ${N}</span></div>
      <div class="cta"><a class="btn p" href="#idea/${id}">${c.written ? 'Read it at five depths' : 'Open the idea'} <span class="ar">→</span></a><a class="btn s" href="#dive/${id}">Fly to it on the map</a></div>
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
function atlasHead(){
  const y = S().year;
  return `<div class="ahead">
    <h1>Every subject, joined to AI.</h1>
    <p class="lead">Each lane is a school subject, Year 1 on the left to Year 13 on the right, with AI running through the middle. Touch any topic to see where it leads.</p>
    <div class="actl">
      <form class="askbox afind" role="search" action="#" autocomplete="off">${SEARCH_ICON}<input name="q" type="search" placeholder="A topic, an idea, or two things to join" aria-label="Find a topic, a subject or an AI idea, or type two things to see the route between them" aria-controls="afindRes" aria-autocomplete="list"><button type="submit">Find</button><ul id="afindRes" role="listbox"></ul></form>
      <div class="ayear" role="group" aria-label="Your school year"><span>I am in</span><button class="ystep" data-y="-1" aria-label="Earlier year">−</button><b class="yval">${y ? 'Year ' + y : 'any year'}</b><button class="ystep" data-y="1" aria-label="Later year">+</button><small class="ysub">${yearSub(y)}</small></div>
    </div>
  </div>`;
}
/* Find, inside Subjects: school topics, whole subjects and AI ideas, picked on the spot. */
function wireAtlasFind(v){
  const f = $('.afind', v); if (!f) return;
  const inp = f.q, ul = $('#afindRes', f);
  const label = r => r.kind === 's' ? [WL.subjectById[r.id].name, 'Whole subject', WL.FIELDS[WL.subjectById[r.id].field].color]
    : r.kind === 'w' ? [WL.byId[r.id].t, `${WL.subjectById[WL.byId[r.id].s].name} · ${yearsOf(WL.byId[r.id])}`, fieldOf(WL.byId[r.id]).color]
    : [C[r.id].t, `AI · Turn ${stageOf(r.id).n} · ${baseOf(r.id).name}`, colorOf(r.id)];
  let res = [], rq = null;
  const paint = () => {
    const q = inp.value.trim(); rq = routeQuestion(q); res = q ? findAll(q).slice(0, rq ? 4 : 6) : [];
    const ask = rq ? `<li role="option" aria-selected="true" class="ask"><button type="button" data-q=""><i></i><span><b>${rq === q ? 'Ask' : 'Show the route'}: ${esc(rq)}</b><small>An answer from the graph, with the route drawn on the map</small></span></button></li>` : '';
    ul.innerHTML = !q ? '' : ask + (res.length ? res.map((r, i) => { const [t, sub, col] = label(r); return `<li role="option" aria-selected="${!rq && i === 0}"><button type="button" data-i="${i}" style="--fc:${col}"><i></i><span><b>${esc(t)}</b><small>${esc(sub)}</small></span></button></li>`; }).join('')
      : rq ? '' : `<li class="none">Nothing found for “${esc(q)}”. Try one word, two things such as <i>vectors and attention</i>, or <a href="#dive">fly the map</a>.</li>`);
  };
  const route = q => { inp.value = ''; ul.innerHTML = ''; inp.blur(); location.hash = '#atlas/route/' + encodeURIComponent(q); };
  const pick = r => { if (!r) return; inp.value = ''; ul.innerHTML = ''; inp.blur(); selectInAtlas({kind: r.kind, id: r.id}, true); };
  let pt = null; inp.addEventListener('input', () => { clearTimeout(pt); pt = setTimeout(paint, 120); });
  inp.addEventListener('keydown', e => { if (e.key === 'Escape'){ inp.value = ''; ul.innerHTML = ''; } });
  ul.addEventListener('click', e => { if (e.target.closest('[data-q]')) return route(rq); const b = e.target.closest('[data-i]'); if (b) pick(res[+b.dataset.i]); });
  f.addEventListener('submit', e => { e.preventDefault(); paint(); if (rq) route(rq); else if (res[0]) pick(res[0]); else inp.focus(); });
  document.addEventListener('click', e => { if (!e.target.closest('.afind')) ul.innerHTML = ''; });
}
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
  const route = key === 'route' && term ? decodeURIComponent(term) : null;
  const sel = route ? null : atlasParse(key);
  if (!$('#atlasHost', v) || !atlasInst.page){
    v.innerHTML = `<div class="atlaspage"><div class="wrap">${atlasHead()}</div><div class="lens" id="lens"></div><div class="wrap athead"><h2>Every topic at once</h2><p>Each row is a subject, Year 1 on the left to Year 13 on the right. Tap any bar to see the topic and where it leads in AI.</p></div><div class="atlas-host" id="atlasHost"></div><div class="wrap">${atlasLegend()}</div></div>`;
    mountAtlas($('#atlasHost', v), h => selectInAtlas(h, true), 'page');
    wireAtlasHead(v); wireAtlasFind(v);
    $('#lens', v).addEventListener('click', e => {
      const b = e.target.closest('[data-sel]'); if (!b) return;
      const [k, id] = b.dataset.sel.split(':');
      selectInAtlas({kind: k, id}, false);
      const host = $('#atlasHost', v);
      scrollTo({top: host.getBoundingClientRect().top + scrollY - 64, behavior: reduce() ? 'auto' : 'smooth'});
    });
  }
  if (route){
    $('.atlaspage', v).classList.remove('picked'); routeLens($('#lens', v), route);
    requestAnimationFrame(() => { const l = $('#lens', v); scrollTo({top: l.getBoundingClientRect().top + scrollY - 72, behavior: reduce() ? 'auto' : 'smooth'}); });
    return;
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
  const c = WL.byId[wid], sj = WL.subjectById[c.s], F = fieldOf(c), y = S().year, K = new Set();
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
    <div class="cta lcta"><a class="btn p" href="#dive/${c.id}">Dive in from here <span class="ar">→</span></a><a class="btn s" href="#idea/${primary[0]}">Read “${esc(C[primary[0]].t)}”</a></div>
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
      <div class="tbars">${O.TURNS.map((t, i) => `<a href="#genome/${t.id}" style="--c:${t.color}"><span class="tb"><i style="height:${100 * per[i] / mx}%"></i></span><b>${per[i]}</b><small>Turn ${t.n}</small></a>`).join('')}</div></section>
    <section class="lsec"><div class="eyebrow">Its topics, stage by stage</div>
      ${WL.STAGES.map(stg => { const xs = cs.filter(c => c.y[0] >= stg.from && c.y[0] <= stg.to); return xs.length ? `<div class="stg"><h4>${stg.name} <small>Years ${stg.from}–${stg.to}</small></h4><div class="tchips">${xs.map(c => `<button data-sel="w:${c.id}" style="--fc:${F.color}">${esc(c.t)}<small>${c.b.length}</small></button>`).join('')}</div></div>` : ''; }).join('')}
    </section>
  </div>`;
}
function introLens(){
  const tries = ['ch-periodic-table', 'ph-displacement', 'ma-vectors', 'bi-neurons', 'ps-memory', 'ps-attention', 'cs-binary', 'en-vocabulary', 'ar-filters', 'hi-codebreaking'].filter(id => WL.byId[id]);
  return `<div class="wrap lenswrap">
    <div class="eyebrow">Start anywhere</div><h3 class="lh3">Try one of these, or pick a whole subject.</h3>
    <div class="askex routes" aria-label="Routes to try">${['How is displacement connected to gradient descent?', 'How is the periodic table connected to ChatGPT?', 'Is attention in psychology the same as attention in AI?', 'What do I need before backprop?'].map(q => `<a href="#atlas/route/${encodeURIComponent(q)}">${esc(q)}</a>`).join('')}</div>
    <div class="tchips try">${tries.map(id => { const c = WL.byId[id]; return `<button data-sel="w:${id}" style="--fc:${fieldOf(c).color}">${esc(c.t)}<small>${esc(WL.subjectById[c.s].short)}</small></button>`; }).join('')}</div>
    <div class="subjgrid">${WL.SUBJECTS.map(sj => { const F = WL.FIELDS[sj.field], cs = WL.concepts.filter(c => c.s === sj.id), gs = new Set(cs.flatMap(c => c.b.map(b => b[0])));
      return `<button class="subj" data-sel="s:${sj.id}" style="--fc:${F.color}"><small>${esc(F.name)}</small><b>${esc(sj.name)}</b><span>${cs.length} topics · ${gs.size} AI ideas</span></button>`; }).join('')}</div>
  </div>`;
}

/* ---------- The engine: finds ideas by meaning when their names do not match (Fly's search uses it) ---------- */
let ENG = null;
const eng = () => ENG || (ENG = window.GBE && O.META ? GBE.fromSite(O) : null);
const SEARCH_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';
const nodeColor = id => C[id] ? colorOf(id) : WL && WL.byId[id] ? fieldOf(WL.byId[id]).color : '#9fd9ec';
const nodeTitle = (id, labels = {}) => labels[id] || (C[id] ? C[id].t : WL && WL.byId[id] ? WL.byId[id].t : id);

/* ---------- Routes: a question answered from the graph, and the route drawn on the Subjects map ---------- */
const LTY = id => (O.META && O.META.linkTypes.find(t => t.id === id)) || {label: id, color: '#7B828C', dash: []};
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
    return {id, color: T && T.color !== '#ffffff' ? T.color : '#3E62D6', dash: T && T.dash ? T.dash : []};
  });
}
/* Two things typed into Find ("displacement and gradient descent") become a question about the route between them. */
const ROUTE_SPLIT = /^\s*(?:how (?:is|are|does|do)\s+)?(.+?)\s+(?:and|to|with|vs\.?|versus|→|->)\s+(.+?)(?:\s+(?:connected|related|linked))?\s*\??\s*$/i;
function routeQuestion(q){
  q = q.trim(); if (!q) return null;
  if (/\?\s*$/.test(q) || /^(how|what|why|where|which|is|are|does|do|can)\b/i.test(q)) return q;
  const m = q.match(ROUTE_SPLIT);
  if (!m) return null;
  const rq = `What connects ${m[1].trim()} to ${m[2].trim()}?`, E = eng();
  /* Ask the engine first: it knows landmarks such as ChatGPT that are not ideas of their own. */
  if (E){ try { const a = E.ask(rq); if (a.path && a.path.length > 1) return rq; } catch (e) {} }
  if (findAll(m[1]).length && findAll(m[2]).length) return rq;
  return null;
}
function routeLens(box, q){
  const E = eng();
  if (!E){ box.innerHTML = '<div class="wrap lenswrap"><p>The engine could not load.</p></div>'; return; }
  const a = E.ask(q);
  if (a.wantsMeaning && !meaningP){ const h = location.hash; loadMeaning(E).then(ok => { if (ok && location.hash === h) routeLens(box, q); }); }
  document.title = `${q} · Subjects · glassbox`;
  const used = a.edges.map(id => E.edge(id)).filter(Boolean);
  const alts = a.alternatives.length > 1 ? `<div class="aalt"><span>${a.ok ? 'Did you mean another one?' : 'Closest matches'}</span>${a.alternatives.map(x => `<a href="#atlas/${x.id}" style="--rc:${nodeColor(x.id)}">${esc(x.title)}<small>${esc(x.subjectName || (x.type === 'idea' ? 'AI genome' : ''))}</small></a>`).join('')}</div>` : '';
  box.innerHTML = `<div class="wrap lenswrap routewrap">
    <div class="eyebrow">${a.path.length > 1 ? `The route · ${a.path.length - 1} step${a.path.length === 2 ? '' : 's'}, drawn on the map below` : 'From the graph'}</div>
    <p class="rq">${esc(q)}</p>
    <article class="answer${a.ok ? '' : ' none'}" aria-live="polite">${answerHtml(a)}${alts}
      ${a.followups.length ? `<div class="askex follow">${a.followups.map(f => `<a href="#atlas/route/${encodeURIComponent(f)}">${esc(f)}</a>`).join('')}</div>` : ''}
      ${used.length ? `<details class="aused"><summary>The ${used.length} link${used.length === 1 ? '' : 's'} this rests on</summary>
        <ol>${used.map(e => `<li><code>${esc(e.from)}</code> <span class="btype sm" style="--tc:${LTY(e.type).color}"><i class="${(LTY(e.type).dash || []).length ? 'dash' : ''}"></i>${esc(LTY(e.type).label)}</span> <code>${esc(e.to)}</code></li>`).join('')}</ol>
        <p>Every sentence above is put together from these links, their reasons and the definitions of the ideas they join. Nothing else is added.</p></details>` : ''}
    </article>
    ${a.path.length > 1 && C[a.path[a.path.length - 1]] ? `<div class="cta lcta"><a class="btn p" href="#dive/${a.path[a.path.length - 1]}">Fly to ${esc(nodeTitle(a.path[a.path.length - 1]))} <span class="ar">→</span></a></div>` : ''}
  </div>`;
  const at = atlasInst.page;
  if (at){ if (a.path.length > 1) at.trace(traceSteps(a)); else if (a.focus[0] && atlasParse(a.focus[0])) at.select(atlasParse(a.focus[0])); }
}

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
  /* Rows squeeze as the trench deepens, so a deep idea still fits and its labels stay readable. */
  const x = R.order[i], W = innerWidth < 640 ? 360 : 640, rows = R.levels.length, rh = Math.max(14, Math.min(34, 280 / rows)), H = 48 + rows * rh, pos = {};
  R.levels.forEach((l, k) => { const xs = R.by[l], y = 24 + k * rh; xs.forEach((n, j) => pos[n] = [W / 2 + (j - (xs.length - 1) / 2) * Math.min(92, (W - 80) / Math.max(1, xs.length)), y]); });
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
  const fig = (T.IDEAFIGS && T.IDEAFIGS[x]) || (c.fig && T.FIGS[c.fig]);
  roots.at = x;
  if (!fig) loadFig(x).then(() => { if (T.IDEAFIGS && T.IDEAFIGS[x] && roots.at === x && location.hash === '#roots/' + id + '/walk') rootsWalk(id, R, i); });   // only the part that holds this step's figure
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

/* ---------- Where you have met an idea at school ---------- */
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

function renderGenome(turn){
  document.title = 'Genome · glassbox';
  const v = views.genome, cols = [...O.SCIENCE, ...O.SYSTEMS];
  const chip = id => `<a class="gchip${C[id].written ? ' w' : ''}" href="#idea/${id}" data-ref="${id}" style="--bc:${colorOf(id)}">${esc(C[id].t)}${C[id].gate ? '<i>◆</i>' : ''}</a>`;
  const cell = (t, b) => G.journey.filter(id => C[id].st === t && C[id].b === b).map(chip).join('');
  v.innerHTML = `<div class="wrap gwrap">
    <div class="jhead"><h1>The whole field on one page.</h1>
      <p>The ${nTurns()} turns run down the side. Across the top are the eight parts every AI system has. Read a row to see one working system, or a column to watch one part grow.</p></div>
  </div>
  <div class="gscroll"><div class="gtable" style="--n:${cols.length}">
    <div class="gh gcorner"></div>
    ${cols.map((b, i) => `<div class="gh${i === 4 ? ' axis' : ''}" style="--bc:${O.BASES[b].color}"><span>${b}</span><b>${O.BASES[b].name}</b><em>${O.BASES[b].q}</em></div>`).join('')}
    ${O.TURNS.map(t => `<div class="grow${t.id === turn ? ' here' : ''}" id="g-${t.id}" style="--c:${t.color}"><span>TURN ${t.n}</span><b>${esc(t.title)}</b><a href="#idea/${G.journey.find(id => C[id].st === t.id && C[id].written) || G.journey.find(id => C[id].st === t.id)}">Start reading →</a></div>
      ${cols.map((b, i) => `<div class="gcell${i === 4 ? ' axis' : ''}">${cell(t.id, b)}</div>`).join('')}`).join('')}
    <div class="grow bbrow"><span>BACKBONE</span><b>Maths</b></div><div class="gcell bbcell" style="grid-column:span 4">${G.journey.filter(id => C[id].b === 'math').map(chip).join('')}</div><div class="gcell bbcell axis" style="grid-column:span 4;opacity:.25"></div>
    <div class="grow bbrow"><span>BACKBONE</span><b>Computing</b></div><div class="gcell bbcell" style="grid-column:span 4;opacity:.25"></div><div class="gcell bbcell axis" style="grid-column:span 4">${G.journey.filter(id => C[id].b === 'comp').map(chip).join('')}</div>
    ${Object.keys(O.BASES).filter(b => O.BASES[b].field && G.ids.some(id => C[id].b === b)).map(b => `<div class="grow bbrow"><span>OTHER FIELDS</span><b>${esc(O.BASES[b].short)}</b></div><div class="gcell bbcell" style="grid-column:span 8">${G.journey.filter(id => C[id].b === b).map(chip).join('')}</div>`).join('')}
  </div></div>
  <div class="wrap"><p class="goalnote" style="margin:18px 0 90px">◆ marks a gateway idea: one that changes how the rest looks once it clicks. Brighter ideas are written at all five depths; the rest are placed and linked, and being written turn by turn.</p></div>`;
  if (turn) requestAnimationFrame(() => { const r = $('#g-' + turn, v); if (r) scrollTo({top: r.getBoundingClientRect().top + scrollY - 76, behavior: 'instant'}); });
}

/* ---------- One idea ---------- */
/* Show the AI-assisted draft label on idea pages. One switch: set to false to hide it everywhere. */
const SHOW_DRAFT = true;
const DEPTH_SHORT = ['Picture', 'Plainly', 'How', 'Deeper', 'Frontier'];
const depthPills = (n, where) => `<nav class="fpills" aria-label="Depth">${O.DEPTHS.map(d => `<button type="button" data-d="${d.n}" data-at="${where}" aria-pressed="${d.n === n}" title="${esc(d.name)}: ${esc(d.who)}">${DEPTH_SHORT[d.n - 1]}</button>`).join('')}</nav>`;
/* The field behind an idea's title: what it builds on to the left, what it opens to the right,
   drawn soft and slightly out of focus, so the page opens inside its own neighbourhood. */
function ideaField(id){
  const L = G.req(id).slice(0, 6), R = G.leadsTo(id).slice(0, 6), cx = 235, cy = 270;
  const ys = (n, gap) => Array.from({length: n}, (_, i) => cy + (i - (n - 1) / 2) * gap);
  const ly = ys(L.length, 62), ry = ys(R.length, 58);
  const paths = L.map((x, i) => `<path d="M60 ${ly[i]} C 150 ${ly[i]}, 150 ${cy}, ${cx - 10} ${cy}" stroke="${colorOf(x)}"/>`).join('')
    + R.map((x, i) => `<path d="M${cx + 10} ${cy} C 300 ${cy}, 300 ${ry[i]}, 360 ${ry[i]}" stroke="${colorOf(x)}"/>`).join('');
  const dots = L.map((x, i) => `<circle class="hn" cx="60" cy="${ly[i]}" r="11" fill="${colorOf(x)}"/>`).join('') + R.map((x, i) => `<circle class="hn" cx="360" cy="${ry[i]}" r="11" fill="${colorOf(x)}"/>`).join('');
  return `<svg class="ffield hfield" aria-hidden="true" focusable="false" viewBox="0 0 390 560" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke-width="5" stroke-linecap="round">${paths}</g>
    <circle cx="${cx}" cy="${cy}" r="96" fill="${colorOf(id)}" opacity=".32"/><circle cx="${cx}" cy="${cy}" r="50" style="fill:color-mix(in srgb, ${colorOf(id)} 38%, #15181D)"/>${dots}</svg>`;
}
/* Where it sits: what it builds on, the idea, and what it leads to, as links you can tap. */
function sitsHTML(id){
  const req = G.req(id), opens = G.leadsTo(id), L = req.slice(0, 5), R = opens.slice(0, 6);
  const rows = Math.max(L.length, R.length, 1), H = rows * 48, cy = H / 2;
  const ys = n => Array.from({length: n}, (_, i) => cy + (i - (n - 1) / 2) * 48);
  const ly = ys(L.length), ry = ys(R.length);
  const link = (x, y, side) => `<a class="sl ${side}" href="#idea/${x}" data-ref="${x}" style="top:${y - 22}px">${esc(C[x].t)}</a>`;
  return `<div class="sdia" style="height:${H + 34}px">
    <span class="sh l">Builds on</span><span class="sh r">Leads to</span>
    <div class="sbody" style="height:${H}px">
      <svg viewBox="0 0 72 ${H}" width="72" height="${H}" aria-hidden="true"><g fill="none" stroke-width="1.4" stroke-linecap="round">
        ${L.map((x, i) => `<path d="M4 ${ly[i]} C 22 ${ly[i]}, 18 ${cy}, 33 ${cy}" stroke="${colorOf(x)}" stroke-opacity=".6"/>`).join('')}
        ${R.map((x, i) => `<path d="M39 ${cy} C 54 ${cy}, 50 ${ry[i]}, 68 ${ry[i]}" stroke="${colorOf(x)}" stroke-opacity=".6"/>`).join('')}</g>
        <circle cx="36" cy="${cy}" r="20" fill="${colorOf(id)}" opacity=".16"/><circle cx="36" cy="${cy}" r="8" style="fill:color-mix(in srgb, ${colorOf(id)} 38%, #15181D)"/>
        ${L.map((x, i) => `<circle cx="4" cy="${ly[i]}" r="4" fill="${colorOf(x)}"/>`).join('')}${R.map((x, i) => `<circle cx="68" cy="${ry[i]}" r="4" fill="${colorOf(x)}"/>`).join('')}
      </svg>
      ${L.length ? L.map((x, i) => link(x, ly[i], 'l')).join('') : `<span class="sl l none" style="top:${cy - 22}px">A starting point</span>`}
      ${R.length ? R.map((x, i) => link(x, ry[i], 'r')).join('') : `<span class="sl r none" style="top:${cy - 22}px">Near the top</span>`}
    </div>
    ${req.length > L.length ? `<span class="smore l">and ${req.length - L.length} more</span>` : ''}${opens.length > R.length ? `<span class="smore r">and ${opens.length - R.length} more</span>` : ''}
  </div>`;
}
/* A big title never breaks inside a word: if its longest word is wider than the space, the
   title shrinks just enough. Measured again once the web font arrives and when the window changes. */
let fitCanvas = null;
function fitTitle(h){
  if (!h || !h.isConnected) return;
  h.style.fontSize = '';
  const cs = getComputedStyle(h), size = parseFloat(cs.fontSize), ls = parseFloat(cs.letterSpacing) || 0;
  const c = (fitCanvas = fitCanvas || document.createElement('canvas').getContext('2d'));
  c.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`;
  const widest = Math.max(...h.textContent.split(/\s+/).filter(Boolean).map(w => c.measureText(w).width + ls * w.length));
  const room = h.clientWidth;
  if (widest > room && room > 0) h.style.fontSize = Math.floor(size * room / widest * 0.97) + 'px';
}
addEventListener('resize', () => fitTitle($('#v-idea .ftitle')));
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitTitle($('#v-idea .ftitle')));
function renderIdea(id, depthArg){
  const c = C[id], st = stageOf(id), s = S();
  let depth = depthArg >= 1 && depthArg <= 5 ? depthArg : s.depth;
  document.title = `${c.t} · glassbox`;
  const v = views.idea;
  v.style.setProperty('--c', st.color);
  const rs = homeStage(id), rail = stretch(rs), rst = O.stageById[rs], B = baseOf(id);
  const req = G.req(id), opens = G.leadsTo(id);
  const typed = Object.keys(O.LINKS).filter(t => t !== 'req').flatMap(t => [
    ...(G.out[id][t] || []).map(x => ({t, x, label: O.LINKS[t].label, why: whyOf(id, x, t)})),
    ...(G.inc[id][t] || []).map(x => ({t, x, label: O.LINKS[t].inverse, why: whyOf(x, id, t)}))]);
  const groups = {};
  typed.forEach(e => { const g = groups[e.label] = groups[e.label] || new Map(); if (!g.has(e.x)) g.set(e.x, e.why); });
  const nxt = G.nextOf(id), prv = G.prevOf(id), N = G.journey.length.toLocaleString('en-GB'), at = (G.step[id] || 0).toLocaleString('en-GB');
  const anc = G.ancestors(id).size;
  const chip = B.field ? esc((B.short || B.name).toUpperCase()) : `TURN ${rst.n}`;
  const where = B.field ? 'FROM ANOTHER FIELD' : esc(B.name.toUpperCase());

  v.innerHTML = `<div class="fpage">
    <section class="fhero chero" style="--c:${colorOf(id)};--len:${Math.max(6, c.t.length)}" aria-label="${esc(c.t)}">
      ${ideaField(id)}
      <div class="fmeta"><a class="fturn htag" href="#genome/${rs}" aria-label="${B.field ? esc(B.name) : `Turn ${rst.n}: ${esc(rst.title)}`}">${chip}</a><span class="fbase">${where}${c.gate ? ' · ◆ GATEWAY' : ''}</span><span class="fcount hstep" title="Its place in the reading order">${at} / ${N}</span></div>
      <h1 class="ftitle">${esc(c.t)}</h1>
      <p class="fsay hsay">${esc(c.s)}</p>
      ${SHOW_DRAFT ? `<p class="fdraft hdraft"><span>AI-assisted draft</span> until a teacher checks it</p>` : ''}
      <div class="fq"><div class="k">Hold this question</div><p class="chook">${esc(c.q || B.q)}</p></div>
      ${c.written ? depthPills(depth, 'hero') : `<a class="fread" href="#idea/${id}" data-jump>Read on <span class="ar">↓</span></a>`}
    </section>
    <div class="cpage">
      <nav class="crail" aria-label="This stage" style="--c:${rst.color}">
        <span class="k">TURN ${rst.n}</span><h4>${esc(rst.title)}</h4>
        ${rail.map(x => `<a href="#idea/${x}" class="${x === id ? 'on' : ''}"${x === id ? ' aria-current="page"' : ''} style="--c:${colorOf(x)}"><i></i>${esc(C[x].t)}</a>`).join('')}
        <div class="other">${O.TURNS.filter(x => x.id !== rs).map(x => `<a href="#genome/${x.id}" style="--c:${x.color}"><i></i>${x.n}. ${esc(x.title)}</a>`).join('')}</div>
      </nav>
      <article class="cmain">
        <div class="rdhead" id="rdhead"><div class="rdrow"><a class="rdt" href="#idea/${id}" data-top>${esc(c.t)}</a><span class="rdn">${c.written ? `DEPTH ${depth} OF 5` : 'BEING WRITTEN'}</span></div>${c.written ? depthPills(depth, 'read') : ''}</div>
        <div class="depth" id="depth"></div>
        ${c.real ? `<aside class="real" style="--rc:${colorOf(id)}"><div class="k"><i aria-hidden="true"></i>Reality check</div><p>${MD.inline(c.real, ref)}</p></aside>` : ''}
        ${c.written ? `<div class="cards2"><div class="note"><div class="k">In one sentence</div><p>${MD.inline(c.say, ref)}</p></div>${c.mixup ? `<div class="note mix"><div class="k">Easy to mix up</div><p>${MD.inline(c.mixup, ref)}</p></div>` : ''}</div>` : ''}
        ${WL ? reachLine(id) : ''}
        ${nowPanel(id)}
        <section class="sits" aria-label="Where ${esc(c.t)} sits">
          <div class="sk">Where it sits</div>
          ${sitsHTML(id)}
          ${req.some(r => whyOf(id, r)) ? `<details class="whys"><summary>Why ${req.length === 1 ? 'this comes' : 'these come'} first</summary><ul>${req.filter(r => whyOf(id, r)).map(r => `<li style="--pc:${colorOf(r)}"><a href="#idea/${r}" data-ref="${r}">${esc(C[r].t)}</a><span>${esc(whyOf(id, r))}</span></li>`).join('')}</ul></details>` : ''}
          ${G.backbone(id) && G.firstUse[id] ? `<p class="sneed">You need it first for ${ref(G.firstUse[id], C[G.firstUse[id]].t)}.</p>` : ''}
          <nav class="gof" aria-label="Go further">
            ${anc > 2 ? `<a href="#roots/${id}"><span><b>Down to the roots</b><small>All ${anc} ideas it rests on, ${G.level[id]} layers deep</small></span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>` : ''}
            <a href="#dive/${id}"><span><b>Fly to it on the map</b><small>The whole field around it, in 3D</small></span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
          </nav>
        </section>
        ${Object.keys(groups).length || opens.length > 6 ? `<section class="conn"><h3>Every link</h3>
          ${opens.length > 6 ? `<div class="grp"><small>Opens the way to</small><div>${opens.map(x => pill(x, whyOf(x, id))).join('')}</div></div>` : ''}
          ${Object.entries(groups).map(([k, xs]) => `<div class="grp"><small>${esc(k)}</small><div>${[...xs].map(([x, w]) => pill(x, w)).join('')}</div></div>`).join('')}
        </section>` : ''}
        ${(O.READING && O.READING.byIdea[id]) ? `<section class="conn further"><h3>Read further</h3><div class="books">${O.READING.byIdea[id].map(r => { const Bk = O.READING.BOOKS[r.book];
          return `<a class="book" href="${Bk.url}" target="_blank" rel="noopener"><b>${esc(Bk.short)}</b><span>Chapter ${r.ch} · ${esc(r.title)}</span><small>${esc(Bk.by)}${Bk.free ? ` · <em>${Bk.free === true ? 'free online' : esc(Bk.free)}</em>` : ''}</small></a>`; }).join('')}</div></section>` : ''}
        ${prv ? `<a class="prevlink" href="#idea/${prv}">← ${esc(C[prv].t)}</a>` : ''}
      </article>
    </div>
    ${nxt ? `<a class="fnext" href="#idea/${nxt}"><span class="k">Next idea · ${(G.step[nxt] || 0).toLocaleString('en-GB')} of ${N}</span><b>${esc(C[nxt].t)}</b><span class="s">${esc(C[nxt].s)}</span></a>`
          : `<a class="fnext" href="#genome"><span class="k">The last idea in the reading order</span><b>The whole field</b><span class="s">See every idea on one page.</span></a>`}
  </div>`;

  fitTitle($('.ftitle', v));
  /* The field drifts only while the opening screen is in view. */
  if (renderIdea.ho) renderIdea.ho.disconnect();
  const hero = $('.fhero', v);
  renderIdea.ho = hero && 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('paused', !e.isIntersecting))) : null;
  if (renderIdea.ho) renderIdea.ho.observe(hero);
  /* The figure plays only while you can see it. */
  if (renderIdea.io) renderIdea.io.disconnect();
  renderIdea.io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('paused', !e.isIntersecting)), {threshold: 0.15}) : null;
  const paint = (n, animate) => {
    depth = n;
    const box = $('#depth');
    if (!c.written){
      box.innerHTML = `<div class="prose d2"><p>${esc(c.s)}</p></div><div class="soonbox"><b>The five depths for this idea are being written.</b>Its place in the genome is fixed: you can already see what it builds on, what makes it real on the other strand, and what it opens. Writing arrives turn by turn.</div>`;
      return;
    }
    const d = c.d[n], D = O.DEPTHS[n - 1];
    const toy = c.toy && T.TOYS[c.toy], fig0 = (c.fig && T.FIGS[c.fig]) || (T.IDEAFIGS && T.IDEAFIGS[id]), fig = fig0 && n <= 3 ? fig0 : null;
    if (!fig0 && n <= 3) loadFig(id).then(() => { if (T.IDEAFIGS && T.IDEAFIGS[id] && location.hash.startsWith('#idea/' + id) && depth === n) paint(n); });
    box.innerHTML = `<div class="prose d${n}">${md(d.body)}</div>
      ${fig ? `<figure class="figbox lightfig"><figcaption><span>${esc(fig.title)}</span><span>Plays while in view</span></figcaption>${fig.svg}</figure>` : ''}
      ${toy ? `<div class="toybox lightfig"><header><b>${esc(toy.title)}</b><span>Hands on</span></header><div class="toy" id="toy"></div></div>` : ''}
      ${d.check ? checkHTML(d.check, id + ':' + n) : ''}
      ${n < 5 ? `<button class="deeper" data-go="${n + 1}"><span><small>Go one level deeper · ${O.DEPTHS[n].who}</small><b>${O.DEPTHS[n].name}</b></span><span class="ar">↓</span></button>`
              : `<div class="deeper" style="border-style:solid;cursor:default"><span><small>Depth 5 of 5</small><b>This is the frontier. The open questions here are still being worked on.</b></span></div>`}`;
    if (toy) toy.fn($('#toy'));
    wireCheck(box, id + ':' + n, d.check);
    $('.deeper[data-go]', box)?.addEventListener('click', () => setDepth(n + 1, true));
    $$('.fpills button', v).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.d === n)));
    const rn = $('.rdn', v); if (rn) rn.textContent = `DEPTH ${n} OF 5`;
    const fb = $('.figbox', box); if (fb && renderIdea.io) renderIdea.io.observe(fb);
    if (animate){ box.classList.remove('swap'); void box.offsetWidth; box.classList.add('swap'); }
  };
  const setDepth = (n, scrollUp) => {
    if (n < 1 || n > 5 || n === depth) return;
    store.set('depth', n); paint(n, true);
    history.replaceState(null, '', `#idea/${id}/${n}`); current = 'idea' + location.hash;
    if (scrollUp) toReading(false);
  };
  /* To the reading: the depth bar meets the top of the screen. From the title, always; from inside the text, only if you are past it. */
  const toReading = always => { const h = $('#rdhead', v); if (!h) return; const y = h.getBoundingClientRect().top + scrollY; if (always || scrollY > y) scrollTo({top: y, behavior: reduce() ? 'auto' : 'smooth'}); };
  v.onclick = e => {
    const b = e.target.closest('.fpills button');
    if (b){ const n = +b.dataset.d; if (n !== depth) setDepth(n, false); toReading(b.dataset.at === 'hero'); return; }
    const j = e.target.closest('[data-jump]'); if (j){ e.preventDefault(); toReading(true); return; }
    if (e.target.closest('[data-top]')){ e.preventDefault(); scrollTo({top: 0, behavior: reduce() ? 'auto' : 'smooth'}); }
  };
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
  $$('.opt', el).forEach(b => b.addEventListener('click', () => { const i = +b.dataset.i; S().checks[key] = i; store.save(); reveal(i, true); }));
}



/* ---------- Dive: the whole ontology in motion, flying you into one idea ----------
   A guided journey on the 3D helix. Each dive plays a few short beats: where the idea lives
   among the turns, everything it stands on, everything it opens up, where you have met it
   at school, and then the five depths to read it at. Tap any idea on the way to dive again.
   Captions are always on; the voice is off until you turn it on. */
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
    chips: (anc.length > 2 ? `<a class="dvchip dvroots" href="#roots/${id}"><i></i><small>Every layer</small>See all ${G.level[id]} layers, then walk up</a>` : '') + under.map(x => diveChip(x, 'Down to')).join(''),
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
      <button class="dvx" data-dvclose aria-label="Back to the map">${'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'}</button>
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
    if (e.target.closest('[data-dvclose]')){ diveHush(); location.hash = '#'; return; }
    if (e.target.closest('[data-dvsearch]')){ location.hash = '#'; return; }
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

function renderDive(key, from){
  const v = views.dive;
  if (!dive.built) diveShell(v);
  diveVoiceBtn();
  const target = diveResolve(key);
  document.body.classList.toggle('flying', !!target);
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
      if (m){ m.clear(); m.home(); m.spin(true); } return divePicker(from); }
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
      <div class="lact"><a class="btn p" href="#idea/${id}">Read it <span class="ar">→</span></a>${G.ancestors(id).size > 2 ? `<a class="btn s" href="#roots/${id}">All ${G.level[id]} layers</a>` : ''}</div></div>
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
/* ---------- The front door: bring your curiosity ----------
   Type anything you are learning and its pathways open right here: on into the AI people use,
   across to the other subjects that share it, and out into the wider world. Every pathway is a
   chain of links that each say why they hold, so one tap shows the whole route in words. */
const PW_TRY = ['ma-fractions', 'bi-eye', 'ec-markets', 'bi-evolution', 'en-poetry', 'ch-periodic-table', 'mu-notation', 'backprop', 'shor'];
const PW_GROUPS = {
  ai: ['Into AI', 'The AI people use every day, and how this leads there'],
  subj: ['Across your subjects', 'Where the same idea turns up in other lessons'],
  world: ['Out into the world', 'Science, the mind, society and ideas, beyond AI']
};
const pwSeeds = key => {
  const t = WL && WL.byId[key];
  if (!t) return C[key] ? [key] : [];
  return t.b.filter(b => C[b[0]] && b[1] !== 'false').sort((a, b) => TYPE_ORDER.indexOf(a[1]) - TYPE_ORDER.indexOf(b[1])).map(b => b[0]);
};
/* One step between two things on a pathway, read in the direction of travel, with the reason it holds. */
function pwHop(a, b){
  const ta = WL && WL.byId[a], tb = WL && WL.byId[b];
  if (ta && C[b]){ const x = ta.b.find(y => y[0] === b); return x ? {label: WL.TYPES[x[1]].name, why: x[2]} : {label: '', why: ''}; }
  if (C[a] && tb){ const x = tb.b.find(y => y[0] === a); return x ? {label: WL.TYPES[x[1]].name, why: x[2]} : {label: '', why: ''}; }
  if (ta && tb){ const x = (WL.cross[a] || []).find(y => y.w === b) || (WL.cross[b] || []).find(y => y.w === a); return x ? {label: WL.TYPES[x.type].name, why: x.why} : {label: '', why: ''}; }
  for (const t of Object.keys(O.LINKS)){
    if ((G.out[a][t] || []).includes(b)) return {label: O.LINKS[t].label, why: whyOf(a, b, t)};
    if ((G.inc[a][t] || []).includes(b)) return {label: O.LINKS[t].inverse, why: whyOf(b, a, t)};
  }
  return {label: '', why: ''};
}
/* Shortest climbs up the genome from several starts at once. A start can carry the steps that led to it;
   one reached in more steps joins the search later, so every climb found is a shortest one. */
function pwClimb(starts){
  const dist = new Map(), prev = new Map(), at = [];
  starts.forEach(s => { (at[s.pre.length] = at[s.pre.length] || []).push(s); });
  let front = [];
  for (let d = 0; d < at.length || front.length; d++){
    (at[d] || []).forEach(s => { if (!dist.has(s.id)){ dist.set(s.id, d); prev.set(s.id, s.pre); front.push(s.id); } });
    const next = [];
    front.forEach(x => G.leadsTo(x).forEach(y => { if (!dist.has(y)){ dist.set(y, d + 1); prev.set(y, x); next.push(y); } }));
    front = next;
  }
  const trace = id => { const out = []; let x = id; for (;;){ out.unshift(x); const p = prev.get(x); if (typeof p !== 'string') return [...p, ...out]; x = p; } };
  return {dist, trace};
}
const pwCache = new Map();
function pathwaysFrom(key){
  if (pwCache.has(key)) return pwCache.get(key);
  const t = WL && WL.byId[key], seeds = pwSeeds(key), head = t ? [key] : [];
  /* Into AI: the shortest climb to each landmark, from whichever idea this topic leads into. */
  const landmarksBy = (climb, ai, only) => SCH.LANDMARKS.forEach(l => {
    if (l.id === key || (only && only.has(l.id))) return;
    const sp = l.spine || [l.id]; let best = null;
    /* onto the landmark's spine first, as the climbs elsewhere on the site do, and only straight to it when nothing else reaches */
    sp.forEach((x, j) => { if (!climb.dist.has(x) || (j === sp.length - 1 && sp.length > 1 && best)) return; const cost = climb.dist.get(x) + sp.length - 1 - j; if (!best || cost < best.cost) best = {cost, x, j}; });
    if (best) ai.push({to: l.id, name: l.name, p: [...head, ...climb.trace(best.x), ...sp.slice(best.j + 1)]});
  });
  const ai = [];
  landmarksBy(pwClimb(seeds.map(g => ({id: g, pre: []}))), ai);
  /* Ideas from the sciences, the mind or society rarely sit beneath AI directly, so look a few
     links out for the nearest ideas that do, and climb from there. */
  if (ai.length < 4){
    const prev = new Map(), q = [], starts = [];
    seeds.forEach(g => { prev.set(g, null); q.push([g, 0]); });
    while (q.length && starts.length < 24){
      const [x, d] = q.shift(); if (d >= 3) continue;
      Object.keys(O.LINKS).forEach(ty => { if (ty === 'ref') return;
        [...(G.out[x][ty] || []), ...(G.inc[x][ty] || [])].forEach(y => {
          if (prev.has(y)) return; prev.set(y, x); q.push([y, d + 1]);
          if (O.BASES[C[y].b].field) return;
          const pre = []; for (let z = x; z; z = prev.get(z)) pre.unshift(z);
          starts.push({id: y, pre});
        }); });
    }
    landmarksBy(pwClimb(starts), ai, new Set(ai.map(a => a.to)));
  }
  ai.sort((a, b) => a.p.length - b.p.length);
  /* Across subjects: topics in other subjects that share this one, one per subject. */
  const subj = [], seenS = new Set(t ? [t.s] : []);
  const addS = (w, p) => { const o = WL.byId[w]; if (!o || seenS.has(o.s)) return; seenS.add(o.s); subj.push({to: w, p}); };
  if (WL){
    if (t){
      (WL.cross[key] || []).forEach(x => addS(x.w, [key, x.w]));
      seeds.forEach(g => (WL.toGenome[g] || []).forEach(x => { if (x.w !== key && x.type !== 'false') addS(x.w, [key, g, x.w]); }));
    } else {
      (WL.toGenome[key] || []).filter(d => d.type !== 'false').forEach(d => addS(d.w, [key, d.w]));
      G.req(key).forEach(r => (WL.toGenome[r] || []).filter(d => d.type !== 'false').forEach(d => addS(d.w, [key, r, d.w])));
      /* then further down its roots, nearest first */
      const back = new Map([[key, null]]), bq = [key];
      while (bq.length){ const x = bq.shift();
        if (x !== key){ const p = []; for (let z = x; z; z = back.get(z)) p.unshift(z); (WL.toGenome[x] || []).filter(d => d.type !== 'false').forEach(d => addS(d.w, [...p.reverse(), d.w])); }
        G.req(x).forEach(y => { if (!back.has(y)){ back.set(y, x); bq.push(y); } }); }
    }
  }
  /* Out into the world: the nearest ideas in the sciences, the mind, society and knowledge,
     by any kind of link, at most three steps out; the closest in each field first. */
  const world = [], prev = new Map(), q = [];
  seeds.forEach(g => { prev.set(g, null); q.push([g, 0]); });
  while (q.length){
    const [x, d] = q.shift(); if (d >= 3) continue;
    Object.keys(O.LINKS).forEach(ty => { if (ty === 'ref') return;
      [...(G.out[x][ty] || []), ...(G.inc[x][ty] || [])].forEach(y => {
        if (prev.has(y)) return; prev.set(y, x); q.push([y, d + 1]);
        if (O.BASES[C[y].b].field){ const p = [y]; for (let z = x; z; z = prev.get(z)) p.unshift(z); world.push({to: y, p: [...head, ...p]}); }
      }); });
  }
  const seenB = new Set(), wfirst = [], wrest = [];
  world.forEach(w => { const b = C[w.to].b; (seenB.has(b) ? wrest : wfirst).push(w); seenB.add(b); });
  const out = {ai, subj, world: [...wfirst, ...wrest.filter(w => w.p.length <= (t ? 3 : 2))]};
  pwCache.set(key, out);
  return out;
}
const pwTitle = x => x && C[x] ? C[x].t : WL && WL.byId[x] ? WL.byId[x].t : '';
const pwSay = x => C[x] ? C[x].s : WL && WL.byId[x] ? WL.byId[x].k : '';
const pwWhere = x => { if (C[x]){ const B = baseOf(x); return B.field ? B.name : `AI · Turn ${stageOf(x).n} · ${B.name}`; } const t = WL.byId[x]; return `${WL.subjectById[t.s].name} · ${yearsOf(t)}`; };
const pwStepsWord = n => `${n} step${n === 1 ? '' : 's'}`;
function pwRow(g, r, i){
  const dest = r.p[r.p.length - 1], n = r.p.length - 1, mid = r.p.slice(1, -1);
  const title = g === 'ai' ? r.name : pwTitle(dest);
  const lastHop = n ? pwHop(r.p[n - 1], dest) : {why: ''};
  const firstHop = n ? pwHop(r.p[0], r.p[1]) : {why: ''};
  const why = g === 'ai' ? C[dest].s : (g === 'subj' && n === 1 ? firstHop.why : lastHop.why) || firstHop.why;
  const via = mid.length ? `via ${esc(pwTitle(mid[0]))}${mid.length > 1 ? `${mid.length > 2 ? ` and ${mid.length - 1} more` : ` and ${esc(pwTitle(mid[1]))}`}` : ''}` : '';
  const sub = g === 'ai' ? `${pwStepsWord(n)} · ${via || 'directly'}` : g === 'subj' ? `${esc(pwWhere(dest))}${mid.length ? ' · ' + via : ''}` : `${esc(pwWhere(dest))} · ${pwStepsWord(n)}`;
  return `<li class="pwrow" data-g="${g}" data-i="${i}" style="--c:${nodeColor(dest)};--k:${i}">
    <button type="button" class="pwr" aria-expanded="false"><span class="pwdot" aria-hidden="true"></span><span class="pwt"><b>${esc(title)}</b><small>${sub}</small>${why ? `<em>${esc(why)}</em>` : ''}</span>
      <span class="pwbeads" aria-label="${pwStepsWord(n)}">${r.p.slice(1).map(x => `<i style="--c:${nodeColor(x)}"></i>`).join('')}</span><span class="pwchev" aria-hidden="true"></span></button>
    <div class="pwsteps" hidden></div></li>`;
}
/* The whole pathway, opened in place: every stop with a line on what it is, and between each pair
   the link that joins them and why it holds. */
function pwSteps(r, g){
  const dest = r.p[r.p.length - 1];
  const stop = (x, k) => { const idea = !!C[x], href = idea ? `#idea/${x}` : `#from/${x}`;
    return `<li class="pwstop${k === 0 ? ' first' : ''}${k === r.p.length - 1 ? ' last' : ''}" style="--c:${nodeColor(x)}"><span class="pwsd" aria-hidden="true"></span><div><a href="${href}"${idea ? ` data-ref="${x}"` : ''}>${esc(pwTitle(x))}</a><small>${esc(pwWhere(x))}</small><p>${esc(pwSay(x))}</p></div></li>`; };
  const link = (a, b) => { const h = pwHop(a, b); return `<li class="pwlink"><span>${esc(h.label ? h.label.charAt(0).toUpperCase() + h.label.slice(1) : 'Leads to')}</span>${h.why ? `<p>${esc(h.why)}</p>` : ''}</li>`; };
  const acts = C[dest]
    ? `<a class="btn p" href="#idea/${dest}">Read ${esc(lc(C[dest].t))} <span class="ar">→</span></a><a class="btn s" href="#from/${dest}">Pathways from here</a><a class="btn s" href="#dive/${dest}">Fly there</a>`
    : `<a class="btn p" href="#from/${dest}">Pathways from ${esc(lc(pwTitle(dest)))} <span class="ar">→</span></a><a class="btn s" href="#atlas/${dest}">See it in Subjects</a>`;
  return `<ol class="pwol">${r.p.map((x, k) => (k ? link(r.p[k - 1], x) : '') + stop(x, k)).join('')}</ol><div class="pwact">${acts}</div>`;
}
const PW_SHOW = 4;
function pwPanel(key){
  const P = pathwaysFrom(key), t = WL && WL.byId[key], idea = !!C[key];
  const col = nodeColor(key);
  const nAI = P.ai.length, nS = P.subj.length, fields = new Set(P.world.map(w => C[w.to].b)).size;
  const near = P.ai[0], nFields = Object.values(O.BASES).filter(B => B.field).length;
  const stat = (c, n, of, label) => `<div style="--sc:${c}"><dt>${n}<small> of ${of}</small></dt><dd>${label}</dd><span class="pwbar" aria-hidden="true"><i style="width:${of ? Math.round(100 * n / of) : 0}%"></i></span></div>`;
  const group = g => { const L = P[g]; if (!L.length) return '';
    return `<section class="pwg" data-g="${g}"><header><b>${PW_GROUPS[g][0]}</b><small>${PW_GROUPS[g][1]}</small></header>
      <ol class="pwlist">${L.slice(0, 10).map((r, i) => pwRow(g, r, i)).join('')}</ol>
      ${L.length > PW_SHOW ? `<button type="button" class="pwmore" data-more="${g}">${Math.min(10, L.length) - PW_SHOW} more</button>` : ''}</section>`; };
  return `<article class="pw" style="--c:${col}" aria-label="Pathways from ${esc(pwTitle(key))}">
    <div class="pwsrc">
      <span class="pwnode" aria-hidden="true"></span>
      <small>${esc(pwWhere(key))}</small>
      <h2 style="--len:${Math.max(9, ...pwTitle(key).split(/\s+/).map(w => w.length))}">${esc(pwTitle(key))}</h2>
      <p>${esc(pwSay(key))}</p>
      <dl class="pwstat">
        ${stat('var(--pw-ai)', nAI, SCH.LANDMARKS.length - (SCH.LANDMARKS.some(l => l.id === key) ? 1 : 0), `kinds of AI it leads to${near ? `, the nearest ${pwStepsWord(near.p.length - 1)} away` : ''}`)}
        ${stat('var(--pw-subj)', nS, WL ? WL.SUBJECTS.length - (t ? 1 : 0) : 0, t ? 'other subjects it turns up in' : 'school subjects where you meet it')}
        ${stat('var(--pw-world)', fields, nFields, 'fields of the wider world it touches')}
      </dl>
      <div class="pwgo">${idea ? `<a href="#idea/${key}">Read it</a><a href="#dive/${key}">Fly in</a>` : `<a href="#atlas/${key}">See it in Subjects</a><a href="#dive/${key}">Fly in</a>`}</div>
    </div>
    <div class="pwbody"><svg class="pwfan" aria-hidden="true"></svg>${['ai', 'subj', 'world'].map(group).join('')}</div>
  </article>`;
}
/* The fan: a curve from the topic to every pathway, drawn after layout so it meets each row exactly. */
function pwFan(box){
  const svg = $('.pwfan', box), body = $('.pwbody', box), node = $('.pwnode', box); if (!svg || !body || !node) return;
  const B = body.getBoundingClientRect(), N = node.getBoundingClientRect();
  const narrow = innerWidth < 760;
  const sx = narrow ? 13 : N.left + N.width / 2 - B.left, sy = narrow ? 0 : N.top + N.height / 2 - B.top;
  svg.setAttribute('width', B.width); svg.setAttribute('height', B.height); svg.setAttribute('viewBox', `0 0 ${B.width} ${B.height}`);
  let d = '';
  $$('.pwrow', box).forEach(li => {
    if (li.offsetParent === null) return;
    const dot = $('.pwdot', li).getBoundingClientRect(), x = dot.left + dot.width / 2 - B.left, y = dot.top + dot.height / 2 - B.top;
    const n = $$('.pwbeads i', li).length, w = Math.max(1.1, 3 - n * 0.28).toFixed(2), col = li.style.getPropertyValue('--c');
    const path = narrow ? `M${sx} ${Math.max(0, sy)} L${sx} ${y - 12} Q${sx} ${y} ${sx + 12} ${y} L${x} ${y}`
      : `M${sx} ${sy} C${(sx + x) / 2} ${sy}, ${(sx + x) / 2} ${y}, ${x} ${y}`;
    d += `<path d="${path}" stroke="${col}" stroke-width="${w}" data-for="${li.dataset.g}-${li.dataset.i}" pathLength="1"/>`;
  });
  svg.innerHTML = d;
}
function pwMount(box, key){
  box.innerHTML = pwPanel(key);
  const P = pathwaysFrom(key);
  box.onclick = e => {
    const more = e.target.closest('[data-more]');
    if (more){ more.closest('.pwg').classList.add('all'); more.remove(); pwFan(box); return; }
    const b = e.target.closest('.pwr'); if (!b) return;
    const li = b.closest('.pwrow'), st = $('.pwsteps', li), open = b.getAttribute('aria-expanded') === 'true';
    if (!open && !st.innerHTML) st.innerHTML = pwSteps(P[li.dataset.g][+li.dataset.i], li.dataset.g);
    b.setAttribute('aria-expanded', String(!open)); st.hidden = open; li.classList.toggle('open', !open);
    pwFan(box);
  };
  box.onmouseover = e => { const li = e.target.closest('.pwrow'); $$('.pwfan path', box).forEach(p => p.classList.toggle('hi', !!li && p.dataset.for === `${li.dataset.g}-${li.dataset.i}`)); };
  box.onmouseleave = () => $$('.pwfan path.hi', box).forEach(p => p.classList.remove('hi'));
  box.classList.remove('settled');
  requestAnimationFrame(() => pwFan(box));
  clearTimeout(box._st); box._st = setTimeout(() => box.classList.add('settled'), 1400);
  /* On a wide screen the topic stays in view as you scroll, and the fan follows it. */
  const pk = box.closest('.dvpick');
  if (pk && !pk._pwScroll){ let raf = 0; pk._pwScroll = true; pk.addEventListener('scroll', () => { if (raf || innerWidth < 760) return; raf = requestAnimationFrame(() => { raf = 0; const h = $('#pwHost', pk); if (h) pwFan(h); }); }, {passive: true}); }
  if (window.ResizeObserver){ if (box._ro) box._ro.disconnect(); box._ro = new ResizeObserver(() => pwFan(box)); box._ro.observe($('.pwbody', box)); }
}
function divePicker(from){
  const pk = $('#dvPick'); pk.hidden = false; $('.dive').classList.add('picking');
  const key = from && (C[from] || (WL && WL.byId[from])) ? from : null;
  document.title = key ? `${pwTitle(key)}: where it leads · glassbox` : 'glassbox · bring your curiosity';
  const tries = PW_TRY.filter(k => C[k] || (WL && WL.byId[k]));
  const chip = k => `<a class="pwtry${k === key ? ' on' : ''}" href="#from/${k}" style="--c:${nodeColor(k)}"><i></i>${esc(pwTitle(k))}</a>`;
  const card = k => { if (C[k]){ const st = stageOf(k); return `<a class="dvpc" href="#from/${k}" data-k="${k}" style="--c:${colorOf(k)}"><i></i><span><b>${esc(C[k].t)}</b><small>${baseOf(k).field ? esc(baseOf(k).name) : `AI · Turn ${st.n} · ${esc(baseOf(k).name)}`}</small></span></a>`; }
    const t = WL.byId[k], sj = WL.subjectById[t.s]; return `<a class="dvpc" href="#from/${k}" data-k="${k}" style="--c:${WL.FIELDS[sj.field].color}"><i></i><span><b>${esc(t.t)}</b><small>${esc(sj.name)} · <span class="nw">${yearsOf(t)}</span></small></span></a>`; };
  pk.onscroll = () => bar.classList.toggle('solid', pk.scrollTop > 8);
  if (!$('.dvpickin', pk)){
    pk.innerHTML = `<div class="dvpickin">
      <div class="dvhero">
        <p class="dveye">A free, open map of how things connect</p>
        <h1>Bring your curiosity.</h1>
        <p>Type anything you are learning, from fractions to photosynthesis to supply and demand. See where it leads: across your other subjects, out into the wider world, and on to the AI you use every day.</p>
        <form class="dvsearch" autocomplete="off" role="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input name="q" type="search" placeholder="What are you learning?" aria-label="What are you learning?" aria-controls="dvRes" aria-autocomplete="list"><ul id="dvRes" role="listbox"></ul></form>
        <div class="pwtries" aria-label="Or start with one of these"></div>
      </div>
      <div class="pwhost" id="pwHost" aria-live="polite"></div>
      <p class="dvfoot">${G.ids.length.toLocaleString('en-GB')} ideas and ${WL ? WL.concepts.length : 0} school topics, joined by links that each say why they hold. Everything here is an AI-assisted draft until a teacher has checked it. Free and <a href="https://github.com/GaganSA-ART/glassbox" target="_blank" rel="noopener">open source</a> · <a href="privacy.html">Privacy</a> · <a href="terms.html">Terms</a></p>
    </div>`;
    const f = $('form', pk), inp = f.q, ul = $('#dvRes', pk);
    let res = [];
    const hits = () => {
      const q = inp.value.trim(); if (!q){ ul.innerHTML = ''; return (res = []); }
      res = findAll(q).filter(r => r.kind !== 's').map(r => r.id).filter(k => C[k] || WL.byId[k]);
      if (!res.length){ const E = eng(); const sp = E && E.find ? E.find(q) : []; res = sp.map(x => x.id).filter(k => C[k] || (WL && WL.byId[k])); }
      ul.innerHTML = res.slice(0, 6).map(k => `<li>${card(k)}</li>`).join('') || `<li class="none">Nothing found for “${esc(q)}”. Try one word.</li>`;
      return res;
    };
    let ht = null; inp.addEventListener('input', () => { clearTimeout(ht); ht = setTimeout(hits, 90); });
    inp.addEventListener('keydown', e => { if (e.key === 'Escape'){ inp.value = ''; ul.innerHTML = ''; } });
    f.addEventListener('submit', e => { e.preventDefault(); const r = hits(); if (r[0]){ inp.value = ''; ul.innerHTML = ''; inp.blur(); location.hash = '#from/' + r[0]; } });
    ul.addEventListener('click', () => { inp.value = ''; setTimeout(() => { ul.innerHTML = ''; }, 0); });
    document.addEventListener('click', e => { if (!e.target.closest('.dvsearch')) ul.innerHTML = ''; });
    setTimeout(() => { if (!matchMedia('(hover: none)').matches && !location.hash.startsWith('#from/')) inp.focus(); }, 60);
  }
  $('.pwtries', pk).innerHTML = `<small>Or start with</small>${tries.map(chip).join('')}`;
  /* With nothing asked yet, one example is already open, so the first thing you see is what it does. */
  const show = key || pk.dataset.example || (pk.dataset.example = tries[Math.floor(Math.random() * 6)]);
  const host = $('#pwHost', pk);
  if (host.dataset.key !== show){ host.dataset.key = show; pwMount(host, show); host.classList.toggle('example', !key); }
  if (!key) $$('.pwtry', pk).forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#from/' + show));
  if (key) requestAnimationFrame(() => { const r = host.getBoundingClientRect(); if (r.top > 140 || r.top < 0) pk.scrollTo({top: pk.scrollTop + r.top - 72, behavior: reduce() ? 'auto' : 'smooth'}); });
}

/* ---------- Accounts made before sign-in was retired ----------
   glassbox no longer offers sign-in. Anyone still signed in from before sees one quiet note
   with a way to delete their account and saved progress, as the privacy page promises. */
(async function retiredAccount(){
  let d = null;
  try { const r = await fetch('/api/me', {credentials: 'same-origin'}); if (r.ok && /json/.test(r.headers.get('Content-Type') || '')) d = await r.json(); } catch (e) {}
  if (!d || !d.user) return; /* not signed in, or a plain static copy of the site */
  const note = document.createElement('aside');
  note.className = 'oldacct'; note.setAttribute('aria-label', 'Your old glassbox account');
  note.innerHTML = `<p><b>Sign-in has been retired.</b> Your account and saved progress are still kept on glassbox.page.</p><div><button data-a="del">Delete my account and saved progress</button><button data-a="out">Sign out</button></div>`;
  document.body.appendChild(note);
  const call = (url, method) => fetch(url, {method, credentials: 'same-origin', headers: {'Content-Type': 'application/json'}}).then(r => r.ok).catch(() => false);
  note.addEventListener('click', async e => {
    const a = e.target.closest('[data-a]'); if (!a) return;
    if (a.dataset.a === 'del' && !confirm('Delete your glassbox account and everything saved with it? This cannot be undone.')) return;
    const ok = a.dataset.a === 'del' ? await call('/api/me', 'DELETE') : await call('/auth/logout', 'POST');
    note.innerHTML = `<p>${ok ? (a.dataset.a === 'del' ? 'Your account and saved progress have been deleted.' : 'You are signed out.') : 'That did not work. Please try again in a moment.'}</p>`;
    if (ok) setTimeout(() => note.remove(), 4000);
  });
})();

route();
})();
