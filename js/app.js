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
   glassbox is one map with two ways of seeing it, plus a page for every idea:
   Fly (the home page) and Genome. School topics keep their own pages, reached from the ideas. */
const views = {dive: $('#v-dive'), atlas: $('#v-atlas'), genome: $('#v-genome'), idea: $('#v-idea'), roots: $('#v-roots')};
const bar = $('.bar');
addEventListener('scroll', () => { bar.classList.toggle('solid', scrollY > 8); const lens = $('.lens'); if (lens) lens.classList.toggle('stuck', lens.getBoundingClientRect().top <= 57); }, {passive: true});

/* Pages that have gone. Old links still land somewhere sensible instead of a dead end. */
function legacy(name, a, b){
  if (name === 'fit' && C[a]) return `#atlas/${a}${b ? '/' + encodeURIComponent(b) : ''}`;
  if ((name === 'helix' || name === 'map' || name === 'dna') && C[a]) return `#dive/${a}`;
  if (name === 'turn' && O.stageById[a]) return `#genome/${a}`;
  if (name === 'journey') return '#genome';
  if (name === 'ask') return a ? `#atlas/route/${encodeURIComponent(a)}` : '#';
  if (['home', 'trail', 'dna', 'check', 'open', 'across', 'roots', 'helix', 'map', 'idea'].includes(name)) return '#';
  return null;
}
function route(){
  const raw = location.hash.replace(/^#\/?/, '');
  if (!/^dive(\/|$)/.test(raw)) diveHush();
  const [name, a, b, c] = decodeURIComponent(raw).split('/');
  hidePeek();
  if (!name || name === 'dive') return show('dive', () => renderDive(a || null));
  if (name === 'idea' && C[a]) return show('idea', () => withFull(a, () => renderIdea(a, b ? +b : null), views.idea));
  /* Subjects is no longer a tab: a school topic or a route still opens its page, and the bare list goes home to Fly. */
  if (name === 'atlas' && !a) return location.replace('#');
  if (name === 'atlas') return show('atlas', () => renderAtlas(a || null, b || null));
  if (name === 'genome') return show('genome', () => renderGenome(a && O.stageById[a] ? a : null));
  if (name === 'roots' && C[a]) return show('roots', () => renderRoots(a, b, c));
  location.replace(legacy(name, a, b) || '#');
}
let current = null;
function show(name, fn){
  Object.entries(views).forEach(([k, v]) => v.classList.toggle('on', k === name));
  /* The bar names the two ways of seeing; the roots of an idea are part of Fly, and an idea page sits under none of them. */
  const tab = name === 'roots' ? 'dive' : name;
  $$('.tabs a').forEach(a => { const on = a.dataset.v === tab; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  document.body.dataset.view = name;
  document.body.classList.remove('flying');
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
  if (sel.kind === 'g'){ document.title = `${C[sel.id].t} · glassbox`; fitInto(box, sel.id, term, {eyebrow: 'In the AI genome', school: schoolSection(sel.id)}); return; }
  if (sel.kind === 's'){ document.title = `${WL.subjectById[sel.id].name} · glassbox`; box.innerHTML = subjectLens(sel.id); return; }
  document.title = `${WL.byId[sel.id].t} · glassbox`;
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
/* When an answer misses, the reader may send the question so glassbox can cover it. Nothing is sent
   unless they tap Send; the worker scrubs it and keeps no id or address (see privacy.html). */
const gapSent = (() => { try { return new Set(JSON.parse(sessionStorage.getItem('glassbox.sent') || '[]')); } catch (e) { return new Set(); } })();
const gapKey = q => q.trim().toLowerCase().replace(/\s+/g, ' ');
function gapBox(q, a){
  const sent = gapSent.has(gapKey(q));
  return `<aside class="gapask${sent ? ' sent' : ''}" aria-live="polite">
    <p class="gk">${a.ok ? 'Not what you asked?' : 'glassbox cannot answer this yet.'}</p>
    <p class="gt">${sent ? 'Sent. Thank you.' : 'Send the question and it can be covered: questions are read each week, and a person checks every new idea before it appears.'}</p>
    ${sent ? '' : `<button class="btn s gsend" type="button">Send this question</button><small>Only the words are sent. Please leave out your name and anything about you.</small>`}
  </aside>`;
}
function wireGap(box, q, a){
  const b = $('.gsend', box); if (!b) return;
  b.addEventListener('click', async () => {
    const el = b.closest('.gapask'); b.disabled = true; b.textContent = 'Sending…';
    let ok = false;
    try { const r = await fetch('/api/gap', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({q, near: (a.focus || [])[0] || ''})}); ok = r.ok; } catch (e) {}
    if (ok){ gapSent.add(gapKey(q)); try { sessionStorage.setItem('glassbox.sent', JSON.stringify([...gapSent])); } catch (e) {} }
    el.classList.toggle('sent', ok);
    $('.gt', el).textContent = ok ? 'Sent. Thank you. glassbox gathers these each week, and a person checks every new idea before it appears.' : 'It could not be sent just now. Please try again later.';
    if (ok){ b.remove(); $('small', el)?.remove(); } else { b.disabled = false; b.textContent = 'Send this question'; }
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
  document.title = `${q} · glassbox`;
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
    ${(!a.ok || a.partial) ? gapBox(q, a) : ''}
    ${a.path.length > 1 && C[a.path[a.path.length - 1]] ? `<div class="cta lcta"><a class="btn p" href="#dive/${a.path[a.path.length - 1]}">Fly to ${esc(nodeTitle(a.path[a.path.length - 1]))} <span class="ar">→</span></a></div>` : ''}
  </div>`;
  wireGap(box, q, a);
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
  /* A false friend only shares a name, so it is never where you first meet an idea */
  all.forEach(x => ((WL && WL.toGenome[x]) || []).forEach(d => { if (d.type !== 'false' && !school.has(d.w)) school.set(d.w, {w: d.w, to: x, why: d.why}); }));
  const order = [...anc].sort((a, b) => G.level[a] - G.level[b] || G.step[a] - G.step[b]).concat(id);
  return {anc, all, by, levels, school: [...school.values()], order};
}
function renderRoots(id, mode, step){
  const v = views.roots;
  if (!C[id]){ v.innerHTML = '<div class="wrap"><p>Pick an idea first.</p></div>'; return; }
  const R = rootsOf(id), c = C[id];
  if (mode === 'walk') return rootsWalk(id, R, step ? parseInt(step, 10) - 1 : 0);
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
  R.levels.forEach((l, k) => { const xs = R.by[l], y = 24 + k * rh; xs.forEach((n, j) => pos[n] = [W * .42 + (j - (xs.length - 1) / 2) * Math.min(92, (W - 80) / Math.max(1, xs.length)), y]); });
  const under = G.ancestors(x), done = new Set(R.order.slice(0, i));
  let lines = '', dots = '';
  R.all.forEach(a => G.req(a).forEach(b => { if (!pos[a] || !pos[b]) return;
    const lit = a === x || (under.has(a) && under.has(b)), [x1, y1] = pos[a], [x2, y2] = pos[b];
    lines += `<path class="${lit ? 'lit' : ''}${a === x ? ' now' : ''}" d="M${x1} ${y1}C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}" pathLength="1" style="--c:${colorOf(b)}"/>`; }));
  R.all.forEach(n => { const [cx, cy] = pos[n], cls = n === x ? 'now' : under.has(n) ? 'lit' : done.has(n) ? 'done' : '';
    dots += `<circle class="${cls}" cx="${cx}" cy="${cy}" r="${n === x ? 7 : n === id ? 6 : 4.5}" style="--c:${colorOf(n)}"/>`;
    if (n === x || n === id) dots += `<text x="${cx + 12}" y="${cy + 4}">${esc(C[n].t)}</text>`; });
  return `<figure class="rmini" aria-label="Where ${esc(C[x].t)} sits in the trench under ${esc(C[id].t)}"><svg viewBox="0 0 ${W} ${H}">${lines}${dots}</svg><figcaption>${under.size ? `Lit: the ${under.size} idea${under.size === 1 ? '' : 's'} ${esc(C[x].t)} stands on` : `${esc(C[x].t)} is where the climb starts: it stands on nothing else here`}</figcaption></figure>`;
}
const roots = {};
/* The walk: one idea at a time, from the bottom of the trench up to the idea you started from.
   Each step is the whole idea, read in place at your depth, so there is nothing to leave the walk
   for. The step is in the address (#roots/<id>/walk/<n>), so Back, refresh and sharing all work. */
function rootsWalk(id, R, i){
  const v = views.roots, n = R.order.length;
  i = Math.max(0, Math.min(n - 1, Number.isFinite(i) ? i : 0));
  const x = R.order[i], c = C[x];
  /* Each step reads the whole idea, so fetch its text first; the next step's text starts loading now. */
  const wait = needFull(x);
  if (wait){ const h = location.hash; if (!$('.rwalkv', v)) v.innerHTML = '<div class="wrap"><p class="loadingw" aria-live="polite">Opening…</p></div>';
    wait.then(() => { if (location.hash === h) rootsWalk(id, R, i); }); return; }
  if (i + 1 < n) needFull(R.order[i + 1]);
  const next = R.order.slice(i + 1).find(y => G.req(y).includes(x)), why = next ? whyOf(next, x) : '';
  const nextStep = i < n - 1 ? R.order[i + 1] : null;
  const fig = (T.IDEAFIGS && T.IDEAFIGS[x]) || (c.fig && T.FIGS[c.fig]);
  roots.at = x;
  if (!fig) loadFig(x).then(() => { const f = T.IDEAFIGS && T.IDEAFIGS[x], box = $('.rvis .rfig', v); if (f && roots.at === x && box) box.innerHTML = f.svg; });
  const lay = R.levels.length - 1 - R.levels.indexOf(G.level[x]);
  const doors = ((WL && WL.toGenome[x]) || []).slice(0, 2).map(d => { const t = WL.byId[d.w]; return `${t.t} (${WL.subjectById[t.s].name})`; });
  const strip = `<div class="rstrp" aria-hidden="true">${R.order.map((y, k) => `<i class="${k < i ? 'past' : k === i ? 'now' : ''}" style="--c:${colorOf(y)}"></i>`).join('')}</div>`;
  const stepUrl = k => `#roots/${id}/walk/${k + 1}`;
  v.innerHTML = `<div class="rwalkv reading" style="--c:${colorOf(x)}">
    <header class="rwtop"><a class="rback" href="#roots/${id}">× Leave the walk</a><span class="rcount">${i + 1} of ${n}</span></header>
    ${strip}
    <div class="rwbody" key="${i}">
      <div class="rwhead">
        <div class="rkk">${x === id ? `The top · ${esc(baseOf(x).name)}` : `${lay === 0 ? 'The bottom' : `Climbing · layer ${lay} of ${R.levels.length - 1}`} · ${esc(baseOf(x).name)}`}</div>
        <h1>${rootsWords(c.t)}</h1>
        <p class="rsay">${rootsWords(c.s, 3)}</p>
        ${doors.length ? `<p class="rmet"><b>You met this at school:</b> ${esc(doors.join('; '))}.</p>` : ''}
      </div>
      <aside class="rvis"><figure class="rfig lightfig">${fig ? fig.svg : ''}</figure>${rootsMini(id, R, i)}</aside>
      <div class="rdepth">
        ${c.written ? lensHTML(S().depth, strip) : ''}
        <div class="depth"></div>
        ${c.real ? `<aside class="real" style="--rc:${colorOf(x)}"><div class="k"><i aria-hidden="true"></i>Reality check</div><p>${MD.inline(c.real, ref)}</p></aside>` : ''}
        ${c.written && c.mixup ? `<div class="cards2"><div class="note mix"><div class="k">Easy to mix up</div><p>${MD.inline(c.mixup, ref)}</p></div></div>` : ''}
      </div>
      <div class="rbridge">
        ${why && next ? `<p class="rnext"><b>Why ${esc(C[next].t)} needs it.</b> ${esc(why)}</p>` : x === id ? `<p class="rnext">That is the whole trench: ${n - 1} ideas, and now ${esc(c.t)} stands on all of them.</p>` : ''}
        <a class="rall" href="#idea/${x}">Everything ${esc(c.t)} connects to <span class="ar">→</span></a>
      </div>
    </div>
    <footer class="rwbar">
      <a class="btn s${i ? '' : ' off'}" ${i ? `href="${stepUrl(i - 1)}"` : 'aria-disabled="true"'}>← Back</a>
      <span class="rnt">${nextStep ? `Next: <b>${esc(C[nextStep].t)}</b>` : `The top: <b>${esc(C[id].t)}</b>`}</span>
      ${nextStep ? `<a class="btn p" href="${stepUrl(i + 1)}">Next →</a>` : `<a class="btn p" href="#idea/${id}">Done →</a>`}
    </footer>
  </div>`;
  document.title = `${c.t} · walking up to ${C[id].t} · glassbox`;
  const reader = depthReader(v, x, S().depth, {fig: false, top: 56});
  const go = k => { if (k >= 0 && k < n) location.hash = stepUrl(k); };
  roots.key && removeEventListener('keydown', roots.key);
  roots.key = e => { if (document.body.dataset.view !== 'roots' || !$('.rwalkv') || e.target.closest('input,textarea')) return;
    if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); if (/^[1-5]$/.test(e.key)) reader.set(+e.key, true); };
  addEventListener('keydown', roots.key);
  /* A clear sideways swipe moves a step; not on toys, code, tables, maths or the depth bar. */
  let sx = null, sy = null;
  v.ontouchstart = e => { if (e.target.closest('.toy,pre,.tbl,.math-d,.lens,figure')){ sx = null; return; } sx = e.touches[0].clientX; sy = e.touches[0].clientY; };
  v.ontouchend = e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 80 && Math.abs(dy) < 40) go(i + (dx < 0 ? 1 : -1)); sx = null; };
  v.onclick = null;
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
function renderIdea(id, depthArg){
  const c = C[id], st = stageOf(id), s = S();
  let depth = depthArg >= 1 && depthArg <= 5 ? depthArg : s.depth;
  document.title = `${c.t} · glassbox`;
  const v = views.idea;
  v.style.setProperty('--c', st.color);
  const rs = homeStage(id), rst = O.stageById[rs], fb = baseOf(id).field ? C[id].b : null;
  /* An AI idea lists its turn. An idea from another field lists its own field in reading order:
     no AI idea needs most of them, so their "turn" is only the last one, which says nothing. */
  const rail = fb ? G.journey.filter(x => C[x].b === fb) : stretch(rs);
  const railHead = fb ? {k: 'OTHER FIELD', h: O.BASES[fb].name, c: O.BASES[fb].color} : {k: `TURN ${rst.n}`, h: rst.title, c: rst.color};
  const req = G.req(id), opens = G.leadsTo(id);
  const typed = Object.keys(O.LINKS).filter(t => t !== 'req').flatMap(t => [
    ...(G.out[id][t] || []).map(x => ({t, x, label: O.LINKS[t].label, why: whyOf(id, x, t)})),
    ...(G.inc[id][t] || []).map(x => ({t, x, label: O.LINKS[t].inverse, why: whyOf(x, id, t)}))]);
  const groups = {};
  typed.forEach(e => { const g = groups[e.label] = groups[e.label] || new Map(); if (!g.has(e.x)) g.set(e.x, e.why); });
  const nxt = G.nextOf(id);
  const prv = G.prevOf(id);

  v.innerHTML = `<div class="cpage">
    <nav class="crail" aria-label="${fb ? 'This field' : 'This stage'}" style="--c:${railHead.c}">
      <span class="k">${railHead.k}</span><h4>${esc(railHead.h)}</h4>
      ${rail.map(x => `<a href="#idea/${x}" class="${x === id ? 'on' : ''}"${x === id ? ' aria-current="page"' : ''} style="--c:${colorOf(x)}"><i></i>${esc(C[x].t)}</a>`).join('')}
      <div class="other">${fb ? Object.keys(O.BASES).filter(b => O.BASES[b].field && b !== fb && G.journey.some(x => C[x].b === b)).map(b => `<a href="#idea/${G.journey.find(x => C[x].b === b)}" style="--c:${O.BASES[b].color}"><i></i>${esc(O.BASES[b].name)}</a>`).join('')
        : O.TURNS.filter(x => x.id !== rs).map(x => `<a href="#genome/${x.id}" style="--c:${x.color}"><i></i>${x.n}. ${esc(x.title)}</a>`).join('')}</div>
    </nav>
    <article class="cmain">
      <header class="chero" style="--hc:${colorOf(id)}">
        ${heroField(id)}
        <div class="htags">${baseOf(id).field ? `<span class="htag k">From another field</span>` : `<a class="htag k" href="#genome/${rs}" aria-label="Turn ${st.n}: ${esc(st.title)}" title="${esc(st.title)}">Turn ${st.n}</a>`}<span class="htag"><i></i>${esc(baseOf(id).name)}${baseOf(id).field ? '' : G.backbone(id) ? ', just in time' : ''}</span>${c.gate ? '<span class="htag">◆ Gateway</span>' : ''}<span class="hstep" aria-label="Idea ${G.step[id]} of ${G.journey.length} in reading order">${G.step[id]} / ${G.journey.length.toLocaleString('en-GB')}</span></div>
        <h1 class="ctitle htitle" style="--lw:${Math.max(8, ...c.t.split(/\s+/).map(w => w.length))}">${esc(c.t)}</h1>
        <p class="hsay">${esc(c.s)}</p>
        <p class="hdraft"><span>AI-assisted draft</span>until a teacher checks it</p>
        <div class="hq"><span class="k">Hold this question</span><p class="chook">${esc(c.q || baseOf(id).q)}</p></div>
      </header>
      ${c.written ? lensHTML(depth) : ''}
      <div class="depth"></div>
      ${c.real ? `<aside class="real" style="--rc:${colorOf(id)}"><div class="k"><i aria-hidden="true"></i>Reality check</div><p>${MD.inline(c.real, ref)}</p></aside>` : ''}
      ${c.written ? `<div class="cards2"><div class="note"><div class="k">In one sentence</div><p>${MD.inline(c.say, ref)}</p></div>${c.mixup ? `<div class="note mix"><div class="k">Easy to mix up</div><p>${MD.inline(c.mixup, ref)}</p></div>` : ''}</div>` : ''}
      ${WL ? reachLine(id) : ''}
      <section class="cplace">
      ${nowPanel(id)}
      ${req.length ? `<div class="crests"><span>Builds on</span>${req.map(r => pill(r, whyOf(id, r))).join('')}</div>
        ${req.some(r => whyOf(id, r)) ? `<details class="whys"><summary>Why ${req.length === 1 ? 'this comes' : 'these come'} first</summary><ul>${req.filter(r => whyOf(id, r)).map(r => `<li style="--pc:${colorOf(r)}"><a href="#idea/${r}" data-ref="${r}">${esc(C[r].t)}</a><span>${esc(whyOf(id, r))}</span></li>`).join('')}</ul></details>` : ''}` : `<div class="crests"><span>A starting point: this idea needs nothing before it.</span></div>`}
      ${G.backbone(id) && G.firstUse[id] ? `<div class="crests" style="margin-top:-18px"><span>You need it for</span>${pill(G.firstUse[id])}</div>` : ''}
      ${G.ancestors(id).size > 2 ? `<a class="divein sm roots-in" href="#roots/${id}"><span class="dvring" aria-hidden="true"><i></i></span><span><b>Down to the roots</b>All ${G.ancestors(id).size} ideas it rests on, ${G.level[id]} layers deep, with a walk back up</span><span class="ar">→</span></a>` : ''}
      <a class="divein sm" href="#dive/${id}"><span class="dvring" aria-hidden="true"><i></i></span><span><b>Fly to it on the map</b>See what it stands on and what it opens, across the whole field</span><span class="ar">→</span></a>
      </section>
      <section class="conn"><h3>Where it sits</h3>
        <div class="nbh nbh-m" aria-label="Neighbourhood">${neighbourhood(id, 44)}</div>
        ${opens.length ? `<div class="grp"><small>Opens the way to</small><div>${opens.map(x => pill(x, whyOf(x, id))).join('')}</div></div>` : ''}
        ${Object.entries(groups).map(([k, xs]) => `<div class="grp"><small>${esc(k)}</small><div>${[...xs].map(([x, w]) => pill(x, w)).join('')}</div></div>`).join('')}
      </section>
      ${(O.READING && O.READING.byIdea[id]) ? `<section class="conn further"><h3>Go further</h3><div class="books">${O.READING.byIdea[id].map(r => { const B = O.READING.BOOKS[r.book];
        return `<a class="book" href="${B.url}" target="_blank" rel="noopener"><b>${esc(B.short)}</b><span>Chapter ${r.ch} · ${esc(r.title)}</span><small>${esc(B.by)}${B.free ? ` · <em>${B.free === true ? 'free online' : esc(B.free)}</em>` : ''}</small></a>`; }).join('')}</div></section>` : ''}
      ${nxt ? `<a class="next" href="#idea/${nxt}" style="--nc:${colorOf(nxt)}"><span><small>Next idea · ${G.step[nxt]} of ${G.journey.length}</small><b>${esc(C[nxt].t)}</b><span>${esc(C[nxt].q || C[nxt].s)}</span></span><span class="ar">→</span></a>` : `<a class="next" href="#genome" style="--nc:${st.color}"><span><small>The last idea in the reading order</small><b>See the whole field on one page.</b></span><span class="ar">→</span></a>`}
      ${prv ? `<a class="prevlink" href="#idea/${prv}">← ${esc(C[prv].t)}</a>` : ''}
      <div class="cend"></div>
    </article>
    <aside class="cside">
      <div class="nbh"><header>Neighbourhood</header>${neighbourhood(id)}<footer><a href="#dive/${id}">Fly to it on the map →</a></footer></div>
    </aside>
  </div>`;

  const hero = $('.chero', v);
  fitTitle($('.htitle', v));
  /* Long lists (a whole field) open scrolled to this idea, without moving the page. */
  const railEl = $('.crail', v), railOn = railEl && $('a.on', railEl);
  if (railOn) railEl.scrollTop = Math.max(0, railOn.offsetTop - railEl.clientHeight / 3);
  if (heroIO) heroIO.disconnect();
  if (hero && 'IntersectionObserver' in window){ heroIO = new IntersectionObserver(([e]) => hero.classList.toggle('off', !e.isIntersecting)); heroIO.observe(hero); }

  const reader = depthReader(v, id, depth, {
    onSet: n => { depth = n; history.replaceState(null, '', `#idea/${id}/${n}`); current = 'idea' + location.hash; }});

  // Swipe sideways on the text to change depth
  let sx = null, sy = null;
  const area = $('.depth', v);
  area.addEventListener('touchstart', e => { if (e.target.closest('.toy,pre,.tbl,.math-d')) { sx = null; return; } sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, {passive: true});
  area.addEventListener('touchend', e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 70 && Math.abs(dy) < 45) reader.set(reader.depth() + (dx < 0 ? 1 : -1), true);
    sx = null;
  });
  onkeydown = e => {
    if (document.body.dataset.view !== 'idea' || e.target.closest('input,textarea')) return;
    if (/^[1-5]$/.test(e.key)) reader.set(+e.key, true);
  };

}

/* The five depths of one idea, read in place: the depth bar, the text, the figure and toy, the check
   and the step down. The idea page and the walk both read through this, so an idea reads the same
   wherever you meet it. opts.fig: false when the page already shows the figure beside the text;
   opts.onSet(n): after the reader changes depth; opts.top: how far below the top the bar sticks. */
function depthReader(root, id, depth, opts = {}){
  const c = C[id], box = $('.depth', root), top = opts.top || 56;
  const paint = (n, animate) => {
    depth = n;
    if (!c.written){
      box.innerHTML = `<div class="prose d2"><p>${esc(c.s)}</p></div><div class="soonbox"><b>The five depths for this idea are being written.</b>Its place in the genome is fixed: you can already see what it builds on, what makes it real on the other strand, and what it opens. Writing arrives turn by turn.</div>`;
      return;
    }
    const d = c.d[n], D = O.DEPTHS[n - 1];
    const toy = c.toy && T.TOYS[c.toy], fig0 = (c.fig && T.FIGS[c.fig]) || (T.IDEAFIGS && T.IDEAFIGS[id]), fig = opts.fig !== false && fig0 && n <= 3 ? fig0 : null;
    if (opts.fig !== false && !fig0 && n <= 3) loadFig(id).then(() => { if (T.IDEAFIGS && T.IDEAFIGS[id] && box.isConnected && depth === n) paint(n); });
    box.innerHTML = `<div class="prose d${n}">${md(d.body)}</div>
      ${fig ? `<figure class="figbox lightfig" style="margin:6px 0 26px"><header><b>${esc(fig.title)}</b></header>${fig.svg}</figure>` : ''}
      ${toy ? `<div class="toybox lightfig"><header><b>${esc(toy.title)}</b><span>Hands on</span></header><div class="toy"></div></div>` : ''}
      ${d.check ? checkHTML(d.check, id + ':' + n) : ''}
      ${n < 5 ? `<button class="deeper" data-go="${n + 1}"><span><small>Go one level deeper · ${O.DEPTHS[n].who}</small><b>${O.DEPTHS[n].name}</b></span><span class="ar">↓</span></button>`
              : `<div class="deeper" style="border-style:solid;cursor:default"><span><small>Depth 5 of 5</small><b>This is the frontier. The open questions here are still being worked on.</b></span></div>`}`;
    if (toy) toy.fn($('.toy', box));
    wireCheck(box, id + ':' + n, d.check);
    $('.deeper[data-go]', box)?.addEventListener('click', () => set(n + 1, true));
    $$('.lstep', root).forEach(b => { const on = +b.dataset.d === n; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    const th = $('.lthumb', root); if (th) th.style.transform = `translateX(${(n - 1) * 100}%)`;
    const who = $('.lwho', root); if (who) who.innerHTML = `<em>${D.who}</em><span>${D.hint}</span>`;
    if (animate){ box.classList.remove('swap'); void box.offsetWidth; box.classList.add('swap'); }
  };
  const set = (n, scrollUp) => {
    if (n < 1 || n > 5 || n === depth) return;
    store.set('depth', n); paint(n, true);
    if (opts.onSet) opts.onSet(n);
    if (scrollUp){ const lens = $('.lens', root); if (lens){ const y = lens.getBoundingClientRect().top + scrollY - top; if (scrollY > y) scrollTo({top: y, behavior: reduce() ? 'auto' : 'smooth'}); } }
  };
  $$('.lstep', root).forEach(b => b.addEventListener('click', () => set(+b.dataset.d, true)));
  paint(depth, false);
  return {set, depth: () => depth};
}

function lensHTML(depth, top = ''){
  return `<div class="lens">${top}<div class="ltrack" role="tablist" aria-label="Depth">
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
  $$('.opt', el).forEach(b => b.addEventListener('click', () => { const i = +b.dataset.i; S().checks[key] = i; store.save(); reveal(i, true); }));
}

/* The idea hero's frosted field: the idea's own neighbourhood, what it builds on (left) and what it
   leads to (right), drawn large and blurred behind the title so the page arrives with a presence
   rather than an animation. Same data as the Neighbourhood map, no extra files. */
let heroIO = null;
/* The title is sized from its longest word; a word of wide letters (Momentum, Unemployment) can
   still overrun, so measure and shrink just enough. Again once the web font arrives, and on resize. */
function fitTitle(h){
  if (!h || !h.isConnected) return;
  h.style.fontSize = '';
  const w = h.clientWidth;
  if (h.scrollWidth > w + 1) h.style.fontSize = Math.max(26, Math.floor(parseFloat(getComputedStyle(h).fontSize) * w / h.scrollWidth) - 1) + 'px';
}
addEventListener('resize', () => fitTitle($('.view.on .htitle')), {passive: true});
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitTitle($('.view.on .htitle')));
function heroField(id){
  const L = G.req(id).slice(0, 6), R = G.leadsTo(id).slice(0, 6), cy = 270;
  const at = (list, x) => list.map((n, i) => ({n, x, y: cy + (i - (list.length - 1) / 2) * 60}));
  const pts = [...at(L, 60), ...at(R, 360)];
  const path = p => p.x < 200 ? `M60 ${p.y} C 150 ${p.y}, 150 ${cy}, 225 ${cy}` : `M245 ${cy} C 300 ${cy}, 300 ${p.y}, 360 ${p.y}`;
  return `<svg class="hfield" aria-hidden="true" focusable="false" viewBox="0 0 390 560" preserveAspectRatio="xMidYMid slice">
    <g fill="none" stroke-width="5" stroke-linecap="round">${pts.map(p => `<path d="${path(p)}" stroke="${colorOf(p.n)}"/>`).join('')}</g>
    <circle cx="235" cy="${cy}" r="96" fill="${colorOf(id)}" opacity=".32"/><circle class="hcore" cx="235" cy="${cy}" r="50" fill="#2B2453" style="fill:color-mix(in srgb,${colorOf(id)} 35%,#15181D)"/>
    ${pts.map(p => `<circle class="hn" cx="${p.x}" cy="${p.y}" r="11" fill="${colorOf(p.n)}"/>`).join('')}</svg>`;
}

/* Neighbourhood: what this idea rests on, and what rests on it */
function neighbourhood(id, rowH = 34){
  /* rowH 44 on phones, so every name is a full-size tap target */
  const L = G.req(id).slice(0, 6), R = G.leadsTo(id).slice(0, 6);
  const W = 340, top = 26, H = top + Math.max(150, Math.max(L.length, R.length) * rowH + 40), cy = top + (H - top) / 2;
  const col = (list, x, anchor) => list.map((n, i) => {
    const y = cy + (i - (list.length - 1) / 2) * rowH;
    const t = C[n].t.length > 16 ? C[n].t.slice(0, 15).trim() + '…' : C[n].t;
    const cx = anchor === 'end' ? x + 8 : x - 8, hx = anchor === 'end' ? 0 : x - 14;
    return {n, y, svg: `<a href="#idea/${n}" data-ref="${n}"><title>${esc(C[n].t)}</title><rect class="nbhit" x="${hx}" y="${y - rowH / 2}" width="${anchor === 'end' ? x + 14 : W - hx}" height="${rowH}"/><circle cx="${cx}" cy="${y}" r="4.5" fill="${colorOf(n)}" opacity="${C[n].written ? 1 : .45}"/><text x="${anchor === 'end' ? x - 2 : x + 2}" y="${y + 4}" text-anchor="${anchor}" font-size="12">${esc(t)}</text></a>`, cx};
  });
  const lc = col(L, 112, 'end'), rc = col(R, 228, 'start');
  const curve = (x1, y1, x2, y2, c) => `<path d="M${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}" fill="none" stroke="${c}" stroke-opacity=".45" stroke-width="1.3"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Ideas ${esc(C[id].t)} builds on, and ideas it leads to">
    <text class="nbk" x="112" y="${top}" text-anchor="end">BUILDS ON</text><text class="nbk" x="228" y="${top}">LEADS TO</text>
    ${lc.map(p => curve(p.cx, p.y, W / 2 - 10, cy, colorOf(p.n))).join('')}${rc.map(p => curve(W / 2 + 10, cy, p.cx, p.y, colorOf(id))).join('')}
    <circle cx="${W / 2}" cy="${cy}" r="18" fill="${colorOf(id)}" opacity=".16"/><circle cx="${W / 2}" cy="${cy}" r="8" fill="${colorOf(id)}"/>
    ${lc.map(p => p.svg).join('')}${rc.map(p => p.svg).join('')}
    ${!L.length ? `<text class="nbq" x="78" y="${cy + 4}" text-anchor="middle">a starting point</text>` : ''}
    ${!R.length ? `<text class="nbq" x="262" y="${cy + 4}" text-anchor="middle">the summit</text>` : ''}
  </svg>`;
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

function renderDive(key){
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
  const typed = Object.keys(O.LINKS).filter(t => t !== 'req' && t !== 'ref').flatMap(t => [
    ...((G.out[id] && G.out[id][t]) || []).map(x => ({x, label: O.LINKS[t].label, why: whyOf(id, x, t)})),
    ...((G.inc[id] && G.inc[id][t]) || []).map(x => ({x, label: O.LINKS[t].inverse, why: whyOf(x, id, t)}))]);
  const groups = {}; typed.forEach(e => { const g = groups[e.label] = groups[e.label] || new Map(); if (!g.has(e.x)) g.set(e.x, e.why); });
  const more = (n, k) => n > k ? `<span class="lmore">and ${n - k} more on the full page</span>` : '';
  const idea = (x, why) => `<button class="lchip" data-dive="${x}" style="--c:${nodeColor(x)}"><i></i><span>${esc(nodeTitle(x))}${why ? `<small>${esc(why)}</small>` : ''}</span></button>`;
  const school = w => { const t = WL.byId[w], sj = WL.subjectById[t.s]; return `<button class="lchip" data-dive="${w}" style="--c:${WL.FIELDS[sj.field].color}"><i></i><span>${esc(t.t)}<small>${esc(sj.name)}</small></span></button>`; };
  const row = (cls, label, html, n, k) => n ? `<div class="lrow ${cls}"><small>${label}</small><div>${html}${more(n, k)}</div></div>` : '';
  const R = rootsOf(id), st = stageOf(id), subs = new Set(R.school.map(s => WL.byId[s.w].s));
  const stat = (n, one, many) => `<span><em>${n}</em>${n === 1 ? one : many}</span>`;   // a figure over its words
  el.innerHTML = `<div class="lme" style="--c:${colorOf(id)}"><div class="lk">Turn ${st.n} · ${esc(baseOf(id).name)}</div><b>${esc(c.t)}</b><span>${esc(c.s)}</span>
      ${R.anc.length ? `<div class="lstat">${stat(R.anc.length, 'idea beneath', 'ideas beneath')}${stat(R.levels.length - 1, 'layer deep', 'layers deep')}${subs.size ? stat(subs.size, 'school subject', 'school subjects') : ''}</div>` : ''}</div>
    ${diveStrata(id, R)}
    ${row('up', 'It opens the way to', over.slice(0, 5).map(x => idea(x, whyOf(x, id))).join(''), over.length, 5)}
    ${Object.entries(groups).map(([k, m]) => row('rel', esc(k), [...m].slice(0, 4).map(([x, w]) => idea(x, w)).join(''), m.size, 4)).join('')}
    ${R.school.length ? '' : row('met', 'You met it at school as', doors.map(d => school(d.w)).join(''), doors.length, 3)}`;
  el.scrollTop = 0;
  el.classList.remove('in'); void el.offsetWidth; el.classList.add('in');
}
/* The layers under an idea, drawn as strata in the ground: the layer it stands on first, each one
   deeper and darker, down to bedrock, then the school topics where a learner first meets them.
   Every idea is a door to fly to; a walk back up closes the column. */
function diveStrata(id, R){
  const n = R.levels.length - 1, CAP = 6, direct = new Set(G.req(id));
  if (!n) return `<section class="strata none"><header><small>What it rests on</small></header><p>A starting point. Nothing in glassbox comes before it, so you can begin here.</p></section>`;
  const chip = (x, why) => `<button class="schip${why ? ' why' : ''}" data-dive="${x}" style="--c:${colorOf(x)}" title="${esc(C[x].s)}"><i></i><span><b>${esc(C[x].t)}</b>${why.trim() ? `<small>${esc(why)}</small>` : ''}</span></button>`;
  const layer = (l, k) => {
    /* The ideas it builds on directly come first in their layer, each with the reason it needs them */
    const xs = [...R.by[l]].sort((a, b) => direct.has(b) - direct.has(a)), first = k === 1, last = k === n && n > 1;
    const name = first ? 'Just beneath' : last ? 'Bedrock' : `Layer ${k}`;
    const note = last ? 'where it all starts' : `${xs.length} idea${xs.length === 1 ? '' : 's'}`;
    const shown = xs.filter((x, j) => j < CAP || direct.has(x));
    return `<li class="stratum${first ? ' near' : ''}${last ? ' bed' : ''}" style="--k:${k};--d:${(k / n).toFixed(3)}">
      <span class="snum" aria-hidden="true">${String(k).padStart(2, '0')}</span>
      <div class="sbody"><div class="slabel"><b>${name}</b><small>${note}</small></div>
        <div class="schips">${shown.map(x => chip(x, direct.has(x) ? whyOf(id, x) || ' ' : '')).join('')}${xs.length > shown.length ? `<a class="smore" href="#roots/${id}">+${xs.length - shown.length} more</a>` : ''}</div></div></li>`;
  };
  const seen = new Set(), school = R.school.filter(s => { const sj = WL.byId[s.w].s; if (seen.has(sj)) return false; seen.add(sj); return true; }).slice(0, 8);
  const ground = school.length ? `<li class="stratum ground" style="--k:${n + 1};--d:1">
      <span class="snum" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M2 11h12M4 8.5l2-2.5 2 2.5M8 8.5l2.5-3 2.5 3"/></svg></span>
      <div class="sbody"><div class="slabel"><b>At school</b><small>where you first meet these</small></div>
        <div class="schips">${school.map(s => { const t = WL.byId[s.w], sj = WL.subjectById[t.s];
          return `<button class="schip sch" data-dive="${s.w}" style="--c:${WL.FIELDS[sj.field].color}"><i></i><span><b>${esc(t.t)}</b><small>${esc(sj.name)}</small></span></button>`; }).join('')}</div></div></li>` : '';
  return `<section class="strata" style="--c:${colorOf(id)};--n:${n + (school.length ? 1 : 0)}" aria-label="The layers it rests on">
    <header><small>What it rests on</small><span>${direct.size ? `<i class="sdkey" aria-hidden="true"></i>boxed: needed directly` : 'Dig down one layer at a time'}</span></header>
    <ol>${R.levels.slice(1).map((l, i) => layer(l, i + 1)).join('')}${ground}</ol>
    <a class="swalk" href="#roots/${id}/walk"><span class="swring" aria-hidden="true"><i></i></span><span><b>Walk it up from the bottom</b>${R.order.length} steps, one idea at a time</span><span class="ar" aria-hidden="true">→</span></a>
  </section>`;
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
  const pk = $('#dvPick'); pk.hidden = false; document.title = 'glassbox · nothing you learn is wasted'; $('.dive').classList.add('picking');
  const card = k => { if (C[k]){ const st = stageOf(k); return `<button class="dvpc" data-dive="${k}" style="--c:${colorOf(k)}"><i></i><span><b>${esc(C[k].t)}</b><small>Turn ${st.n} · ${esc(baseOf(k).name)}</small></span></button>`; }
    const t = WL.byId[k], sj = WL.subjectById[t.s]; return `<button class="dvpc" data-dive="${k}" style="--c:${WL.FIELDS[sj.field].color}"><i></i><span><b>${esc(t.t)}</b><small>${esc(sj.name)} · <span class="nw">${yearsOf(t)}</span></small></span></button>`; };
  pk.onscroll = () => bar.classList.toggle('solid', pk.scrollTop > 8);
  pk.innerHTML = `<div class="dvpickin">
    <p class="dveye">A free, open map of AI</p>
    <h1>Dive into anything you know.</h1>
    <p>Pick something from school, or an idea from AI. The map will fly you in, show you what it stands on, what it opens, and let you read it as deep as you like.</p>
    <form class="dvsearch" autocomplete="off"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input name="q" placeholder="Fractions, backprop, ChatGPT…" aria-label="Dive into"><ul id="dvRes" role="listbox"></ul></form>
    <div class="dvrow"><small>Start from school</small><div>${DIVE_START.kids.filter(k => WL && WL.byId[k]).map(card).join('')}</div></div>
    <div class="dvrow"><small>Go straight into the engine</small><div>${DIVE_START.deep.filter(k => C[k]).map(card).join('')}</div></div>
    <p class="dvfoot">${G.ids.length.toLocaleString('en-GB')} ideas and ${WL ? WL.concepts.length : 0} school topics, joined by links that each say why they hold. Everything here is an AI-assisted draft until a teacher has checked it. Free and <a href="https://github.com/GaganSA-ART/glassbox" target="_blank" rel="noopener">open source</a> · <a href="privacy.html">Privacy</a> · <a href="terms.html">Terms</a></p>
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
