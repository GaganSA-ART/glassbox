/* glassbox · the engine
   One library that answers questions about the graph, used by the website, the MCP server,
   the open API and the tests, so that every surface gives the same answer.

   It only ever says what the graph says. Every sentence it produces is built from stored
   titles, definitions and link reasons, and carries the ids of the links it rests on, so a
   reader (or another AI) can check it. When the graph has no answer, it says so.

     const E = GBE.create(graph)          graph: the shape of api/v1/graph.json
     const E = GBE.fromSite(window.GBO)   in the browser, from the files the site loads
     E.find('periodic table')             ranked matches
     E.ask('where does the periodic table fit?')
     E.connect('ph-displacement', 'gradient-descent')

   MIT licence. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.GBE = factory();
}(typeof self !== 'undefined' ? self : this, function () {
'use strict';

const VERSION = '1.0.0';
const TYPE_ORDER = ['same-idea', 'same-maths', 'built-from', 'ai-at-work', 'origin', 'works-like', 'false-friend'];
const STOP = new Set(('a an the and or but of in on at to for from by with about into is are was were be been being am do does did done ' +
  'i me my we our you your it its this that these those there here what whats which who whom whose why how when where ' +
  'can could should would will shall may might must have has had not no yes so if then than too very just also really ' +
  'same different thing things stuff learn learning learnt studying study doing school class lesson year grade connect connected ' +
  'link linked related relate relationship between fit fits need needs before after lead leads next use used matter idea ideas ' +
  'topic topics get got go goes make makes like').split(' '));
/* Words that mean "the AI side" when they qualify another word: "attention in AI". */
const AI_WORDS = new Set(['ai', 'artificial intelligence', 'machine learning', 'ml', 'transformer', 'transformers', 'chatgpt', 'llm', 'llms', 'neural network', 'neural networks', 'deep learning']);
/* Everyday names for subjects, beyond their titles. */
const SUBJECT_WORDS = {cs: ['computers', 'computer', 'computer science', 'ict'], ma: ['math'], tk: ['tok', 'theory of knowledge'], pe: ['pe', 'sport'], ec: ['economics', 'business studies']};

/* ---------- Text ---------- */
const plain = t => String(t || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .replace(/[’'`]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();
const stem = w => w.length > 4 && w.endsWith('ies') ? w.slice(0, -3) + 'y'
  : w.length > 3 && w.endsWith('s') && !/(ss|us|is|ys)$/.test(w) ? w.slice(0, -1) : w;
const norm = t => plain(t).split(' ').filter(Boolean).map(stem).join(' ');
function lev(a, b, max){
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({length: b.length + 1}, (_, j) => j);
  for (let i = 1; i <= a.length; i++){
    const cur = [i]; let best = i;
    for (let j = 1; j <= b.length; j++){ cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); best = Math.min(best, cur[j]); }
    if (best > max) return max + 1; prev = cur;
  }
  return prev[b.length];
}

function create(graph){
  const V = graph.vocab || {};
  const LT = {}; (V.linkTypes || []).forEach(t => { LT[t.id] = t; });
  const SUBJ = {}; (V.subjects || []).forEach(s => { SUBJ[s.id] = s; });
  const TURN = {}; (V.turns || []).forEach(t => { TURN[t.id] = t; });
  const BASE = V.bases || {};
  const N = new Map(), out = {}, inn = {};
  graph.nodes.forEach(n => { N.set(n.id, n); out[n.id] = []; inn[n.id] = []; });
  const edges = [], E = new Map();
  graph.edges.forEach(e => {
    if (!N.has(e.from) || !N.has(e.to) || !LT[e.type]) return;
    const x = Object.assign({id: e.id || `${e.from}/${e.type}/${e.to}`, status: 'draft'}, e);
    edges.push(x); E.set(x.id, x); out[x.from].push(x); inn[x.to].push(x);
  });
  const landmarks = graph.landmarks || [];
  const title = id => N.has(id) ? N.get(id).title : id;
  const degree = id => (out[id] || []).length + (inn[id] || []).length;

  /* Prerequisites only: the "needs" relation, which is guaranteed to have no loops. */
  const needs = id => out[id].filter(e => e.type === 'needs').map(e => e.to);
  const neededBy = id => inn[id].filter(e => e.type === 'needs').map(e => e.from);
  const memoA = new Map(), memoD = new Map();
  function closure(id, step, memo){
    if (memo.has(id)) return memo.get(id);
    const s = new Set(), stack = [...step(id)];
    while (stack.length){ const x = stack.pop(); if (!s.has(x)){ s.add(x); step(x).forEach(y => stack.push(y)); } }
    memo.set(id, s); return s;
  }
  const ancestors = id => closure(id, needs, memoA);
  const descendants = id => closure(id, neededBy, memoD);
  const importance = id => descendants(id).size;

  /* ---------- Names: every way a node is called, normalised ---------- */
  const alias = new Map();   /* normalised phrase -> [{id, w, term}] */
  const addAlias = (phrase, id, w, term) => {
    const k = norm(phrase); if (!k) return;
    const list = alias.get(k) || []; const cur = list.find(x => x.id === id);
    if (cur){ if (cur.w < w){ cur.w = w; cur.term = term; } } else list.push({id, w, term});
    alias.set(k, list);
  };
  graph.nodes.forEach(n => {
    addAlias(n.title, n.id, 1, null);
    addAlias(n.id.replace(/^[a-z]{2}-(?=.)/, n.type === 'topic' ? '' : '$&').replace(/-/g, ' '), n.id, 0.82, null);
    (n.aka || []).forEach(a => addAlias(a, n.id, 0.92, a));
    if (n.type === 'idea' && /\(([^)]+)\)/.test(n.title)) addAlias(n.title.replace(/\s*\([^)]*\)/, ''), n.id, 0.95, null);
  });
  (graph.schoolTerms || []).forEach(t => t.terms.forEach(term => t.ids.forEach((id, i) => { if (N.has(id)) addAlias(term, id, 0.74 - i * 0.02, term); })));
  Object.values(SUBJ).forEach(s => { [s.name, s.short, ...(SUBJECT_WORDS[s.id] || [])].forEach(nm => addAlias(nm, 'subject:' + s.id, 0.97, null)); });
  landmarks.forEach(l => { if (N.has(l.id)) [l.name, ...(l.aka || [])].forEach(nm => addAlias(nm, l.id, 0.9, nm)); });
  const aliasWords = [...alias.keys()];
  const isSubject = id => id.startsWith('subject:');

  /* ---------- Find: what the search box uses ---------- */
  function find(q, opts = {}){
    const k = norm(q), limit = opts.limit || 9; if (!k) return [];
    const best = new Map();
    const add = (id, score, term) => { const cur = best.get(id); if (!cur || cur.score < score) best.set(id, {id, score, term}); };
    for (const [phrase, list] of alias){
      let sc = 0;
      if (phrase === k) sc = 100;
      else if (phrase.startsWith(k + ' ') || (k.length > 2 && phrase.startsWith(k))) sc = 80;
      else if ((' ' + phrase + ' ').includes(' ' + k + ' ')) sc = 70;
      else if (k.length > 3 && phrase.includes(k)) sc = 54;
      else if (k.length > 4 && phrase.length > 3 && (' ' + k + ' ').includes(' ' + phrase + ' ')) sc = 50;
      else if (k.length >= 5 && !k.includes(' ') && !phrase.includes(' ') && lev(k, phrase, k.length >= 8 ? 2 : 1) <= (k.length >= 8 ? 2 : 1)) sc = 42;
      if (sc) list.forEach(x => add(x.id, sc * x.w + Math.min(3, degree(x.id) / 12 || 0), x.term));
    }
    if (!opts.subjects) for (const id of [...best.keys()]) if (isSubject(id)) best.delete(id);
    return [...best.values()].sort((a, b) => b.score - a.score).slice(0, limit).map(r => Object.assign(r, describe(r.id)));
  }
  function describe(id){
    if (isSubject(id)){ const s = SUBJ[id.slice(8)]; return {type: 'subject', title: s.name, subject: s.id}; }
    const n = N.get(id); if (!n) return {type: 'unknown', title: id};
    return n.type === 'topic' ? {type: 'topic', title: n.title, subject: n.subject, subjectName: (SUBJ[n.subject] || {}).name, years: n.years}
      : {type: 'idea', title: n.title, turn: n.turn, base: n.base, baseName: (BASE[n.base] || {name: n.base}).name};
  }

  /* ---------- Spotting the things a question is about ---------- */
  function spot(text){
    const tokens = norm(text).split(' ').filter(Boolean), used = new Array(tokens.length).fill(false), spans = [];
    for (let len = Math.min(6, tokens.length); len >= 1; len--){
      for (let i = 0; i + len <= tokens.length; i++){
        if (used.slice(i, i + len).some(Boolean)) continue;
        const phrase = tokens.slice(i, i + len).join(' ');
        if (len === 1 && STOP.has(phrase)) continue;
        if (tokens.slice(i, i + len).every(t => STOP.has(t))) continue;
        const hits = alias.get(phrase); if (!hits) continue;
        for (let j = i; j < i + len; j++) used[j] = true;
        spans.push({start: i, len, phrase, hits: hits.slice().sort((a, b) => b.w - a.w || degree(b.id) - degree(a.id))});
      }
    }
    spans.sort((a, b) => a.start - b.start);
    /* Qualifiers: "attention in psychology", "memory in AI". */
    const items = [];
    spans.forEach((s, i) => {
      const prev = items[items.length - 1];
      const joiner = prev && tokens.slice(prev.start + prev.len, s.start).join(' ');
      const subj = s.hits.find(h => isSubject(h.id));
      const qualifies = prev && /(^| )(in|of|from|for)$/.test(joiner) && joiner.split(' ').length <= 3;
      if (qualifies && subj && s.hits.every(h => isSubject(h.id) || h.w < 0.9)){ prev.subject = subj.id.slice(8); return; }
      if (qualifies && !(prev && isSubject(prev.hits[0].id)) && (AI_WORDS.has(s.phrase) || s.hits.some(h => h.id === 'ai'))){ prev.side = 'ai'; return; }
      items.push(Object.assign({}, s));
    });
    /* Unqualified "in AI" after a lone item: "is attention in psychology the same as in AI" */
    const aiTail = /\b(in|for|with) (ai|machine learning|computers?|transformers?|chatgpt)\b/.test(plain(text));
    items.forEach(it => {
      /* A subject name wins only when it is the best reading: "physics", not "theory of knowledge" the topic. */
      let hits = isSubject(it.hits[0].id) ? it.hits : it.hits.filter(h => !isSubject(h.id));
      if (it.subject){ const inS = hits.filter(h => (N.get(h.id) || {}).subject === it.subject); if (inS.length) hits = inS; }
      else if (it.side === 'ai'){ const ideas = hits.filter(h => (N.get(h.id) || {}).type === 'idea'); if (ideas.length) hits = ideas; }
      it.choice = hits[0];
      it.alternatives = hits.filter(h => h !== it.choice && h.w >= it.choice.w - 0.12 && !isSubject(h.id)).slice(0, 4).map(h => h.id);
    });
    return {tokens, items, aiTail, spans};
  }

  /* ---------- Paths ---------- */
  function connect(a, b, opts = {}){
    if (a === b) return {nodes: [a], steps: []};
    const maxCost = opts.maxCost || 14, allow = opts.types;
    const dist = new Map([[a, 0]]), prev = new Map(), done = new Set();
    const frontier = [[0, a]];
    while (frontier.length){
      frontier.sort((x, y) => x[0] - y[0]);
      const [d, x] = frontier.shift();
      if (done.has(x)) continue; done.add(x);
      if (x === b) break;
      if (d > maxCost) break;
      const step = (e, y, forward) => {
        const T = LT[e.type]; if (!T || T.traverse === false || (allow && !allow.includes(e.type))) return;
        if (e.type === 'mentions' && !opts.mentions) return;
        if (y !== b && N.get(y).type === 'topic' && N.get(x).type === 'topic' && e.type !== 'same-idea') return;
        const trust = e.status === 'certified' ? 0.85 : e.status === 'checked' ? 0.92 : 1;
        const hub = Math.max(0, Math.log2(degree(y) + 1) - 3.2) * 0.35;
        const nd = d + (T.weight || 1) * trust + (y === b ? 0 : hub);
        if (nd < (dist.has(y) ? dist.get(y) : Infinity)){ dist.set(y, nd); prev.set(y, {x, e, forward}); frontier.push([nd, y]); }
      };
      out[x].forEach(e => step(e, e.to, true));
      inn[x].forEach(e => step(e, e.from, false));
    }
    if (!prev.has(b)) return null;
    const steps = [];
    for (let y = b; y !== a; y = prev.get(y).x){ const p = prev.get(y); steps.unshift({from: p.x, to: y, edge: p.e.id, type: p.e.type, forward: p.forward}); }
    return {nodes: [a, ...steps.map(s => s.to)], steps, cost: dist.get(b)};
  }
  /* The climb from an idea to a landmark: onto the landmark's spine by the shortest
     prerequisite route, then up the spine. */
  function shortestUp(a, b){
    const allowed = ancestors(b); allowed.add(b);
    const prev = new Map([[a, null]]), q = [a];
    while (q.length){ const x = q.shift(); if (x === b) break; neededBy(x).forEach(y => { if (allowed.has(y) && !prev.has(y)){ prev.set(y, x); q.push(y); } }); }
    allowed.delete(b);
    if (!prev.has(b)) return null;
    const path = []; for (let x = b; x; x = prev.get(x)) path.unshift(x); return path;
  }
  function climb(id, l){
    if (l.id === id) return [id];
    if (!ancestors(l.id).has(id)) return null;
    const spine = l.spine || [l.id], at = spine.indexOf(id);
    if (at >= 0) return spine.slice(at);
    let best = null;
    spine.forEach((s, j) => { if (j === spine.length - 1 || !ancestors(s).has(id)) return; const p = shortestUp(id, s); if (p && (!best || p.length < best.p.length)) best = {p, j}; });
    return best ? [...best.p, ...spine.slice(best.j + 1)] : shortestUp(id, l.id);
  }
  function climbs(id, max = 3){
    return landmarks.map(l => ({landmark: l, path: climb(id, l)})).filter(x => x.path)
      .sort((a, b) => (b.landmark.id === 'rlhf') - (a.landmark.id === 'rlhf') || a.path.length - b.path.length).slice(0, max);
  }
  const needEdge = (a, b) => (out[a].find(e => e.type === 'needs' && e.to === b) || inn[a].find(e => e.type === 'needs' && e.from === b) || {}).id;

  /* ---------- Sentences ---------- */
  const ref = id => `[[${id}]]`;
  const label = (e, forward) => { const T = LT[e.type]; return forward ? T.verb || T.label.toLowerCase() : T.verbInverse || T.inverse.toLowerCase(); };
  /* The tag shown on a step reads in the direction you walk it: "Builds on" or "Opens the way to". */
  const dirLabel = s => { const T = LT[s.type]; return s.forward || T.symmetric ? T.label : T.inverse; };
  function stepText(s){
    const e = E.get(s.edge), T = LT[e.type];
    const base = `${ref(s.from)} ${label(e, s.forward)} ${ref(s.to)}.`;
    return e.why ? `${base} ${e.why}` : base;
  }
  const bridgesOf = id => out[id].filter(e => LT[e.type].family === 'bridge' && N.get(e.to).type === 'idea')
    .sort((a, b) => TYPE_ORDER.indexOf(a.type) - TYPE_ORDER.indexOf(b.type));
  const crossOf = id => [...out[id], ...inn[id]].filter(e => LT[e.type].family === 'bridge' && N.get(e.from).type === 'topic' && N.get(e.to).type === 'topic');
  const rootsOf = id => inn[id].filter(e => LT[e.type].family === 'bridge' && N.get(e.from).type === 'topic')
    .sort((a, b) => TYPE_ORDER.indexOf(a.type) - TYPE_ORDER.indexOf(b.type));
  const yearsText = n => n.years ? (n.years[0] === n.years[1] ? `Year ${n.years[0]}` : `Years ${n.years[0]}–${n.years[1]}`) : '';
  const subjectName = n => (SUBJ[n.subject] || {}).name || n.subject;
  const turnText = n => { const t = TURN[n.turn]; return t ? `Turn ${t.n}, ${t.title}` : ''; };
  const baseText = n => n.base === 'math' ? 'the maths backbone' : n.base === 'comp' ? 'the computing backbone' : `${(BASE[n.base] || {}).name || n.base}`;
  const list = ids => ids.length <= 1 ? ids.map(ref).join('') : ids.slice(0, -1).map(ref).join(', ') + ' and ' + ref(ids[ids.length - 1]);

  function Answer(q, intent){
    const a = {question: q, intent, ok: true, focus: [], blocks: [], path: [], edges: [], alternatives: [], followups: []};
    a.say = (kind, text, edgesUsed = [], extra = {}) => { a.blocks.push(Object.assign({kind, text, edges: edgesUsed.filter(Boolean)}, extra)); edgesUsed.filter(Boolean).forEach(id => { if (!a.edges.includes(id)) a.edges.push(id); }); };
    return a;
  }
  function finish(a){
    delete a.say;
    const t = {draft: 0, checked: 0, certified: 0};
    a.edges.forEach(id => { const e = E.get(id); if (e && t[e.status] !== undefined) t[e.status]++; });
    a.trust = t;
    const n = a.edges.length;
    if (n){
      const good = t.checked + t.certified;
      a.trustNote = good === n ? (t.certified === n ? 'Every link here has been signed off by a teacher.' : 'Every link here has been checked against a source.')
        : good ? `${good} of these ${n} links have been checked; the rest are drafts.`
        : n === 1 ? 'This link is a draft: it has not yet been checked by a teacher.' : `These ${n} links are drafts: not yet checked by a teacher.`;
    }
    a.nodes = [...new Set([...a.focus, ...a.path, ...a.edges.flatMap(id => { const e = E.get(id); return e ? [e.from, e.to] : []; })])];
    /* Two things with the same name in one answer get told apart: Attention in Psychology, Attention in AI. */
    const seenT = {}; a.labels = {};
    a.nodes.forEach(id => { const t = title(id).toLowerCase(); (seenT[t] = seenT[t] || []).push(id); });
    Object.values(seenT).filter(ids => ids.length > 1).forEach(ids => ids.forEach(id => { const n = N.get(id); a.labels[id] = `${n.title} ${n.type === 'topic' ? 'in ' + subjectName(n) : 'in AI'}`; }));
    return a;
  }

  /* ---------- Answers ---------- */
  function fit(id, a){
    const n = N.get(id); a.focus.push(id);
    if (n.type === 'topic'){
      const bs = bridgesOf(id);
      a.say('head', `${ref(id)} is taught in ${subjectName(n)}, ${yearsText(n)}. ${n.sentence}`);
      if (!bs.length){ a.say('note', `glassbox does not yet link ${ref(id)} to any idea in AI.`); return a; }
      a.say('lead', `It connects to ${bs.filter(e => e.type !== 'false-friend').length || 'no'} idea${bs.length === 1 ? '' : 's'} in AI:`);
      bs.forEach(e => a.say('link', `${LT[e.type].label}: ${ref(e.to)}. ${e.why || ''}`.trim(), [e.id], {type: e.type, node: e.to}));
      const x = crossOf(id).slice(0, 3);
      if (x.length) a.say('cross', `You meet the same idea in ${list(x.map(e => e.from === id ? e.to : e.from))}.`, x.map(e => e.id));
      const primary = bs.find(e => e.type !== 'false-friend');
      if (primary){
        const c = climbs(primary.to, 1)[0];
        if (c){ a.path = [id, ...c.path]; a.say('climb', `From ${ref(primary.to)}, the steps up to ${c.landmark.name}: ${c.path.map(ref).join(' → ')}.`, [primary.id, ...c.path.slice(1).map((y, i) => needEdge(c.path[i], y))], {landmark: c.landmark.id}); }
        a.followups.push(`What do I need before ${title(primary.to).toLowerCase()}?`);
        if (c) a.followups.push(`What connects ${n.title.toLowerCase()} to ${c.landmark.name.replace(/^./, x => x.toLowerCase())}?`);
      }
      return a;
    }
    const where = [turnText(n), baseText(n)].filter(Boolean).join(', under ');
    a.say('head', `${ref(id)}${where ? ` sits in ${where}` : ''} of the AI genome. ${n.sentence}`);
    const roots = rootsOf(id).filter(e => e.type !== 'false-friend').slice(0, 4);
    if (roots.length) a.say('roots', `At school you meet it as ${list(roots.map(e => e.from))}.`, roots.map(e => e.id));
    const req = needs(id).sort((x, y) => importance(y) - importance(x)).slice(0, 4);
    if (req.length) a.say('needs', `It builds on ${list(req)}.`, req.map(r => needEdge(id, r)));
    const cs = climbs(id, 2);
    if (cs.length){ a.path = cs[0].path; cs.forEach(c => a.say('climb', `It is a step on the way to ${c.landmark.name}: ${c.path.map(ref).join(' → ')}.`, c.path.slice(1).map((y, i) => needEdge(c.path[i], y)), {landmark: c.landmark.id})); }
    else { const opens = neededBy(id).sort((x, y) => importance(y) - importance(x)).slice(0, 4); if (opens.length) a.say('opens', `It opens the way to ${list(opens)}.`, opens.map(o => needEdge(id, o))); }
    a.followups.push(`What do I need before ${n.title.toLowerCase()}?`, `What does ${n.title.toLowerCase()} lead to?`);
    return a;
  }
  function before(id, a){
    const n = N.get(id); a.focus.push(id);
    if (n.type === 'topic'){ const b = bridgesOf(id).find(e => e.type !== 'false-friend'); if (b){ a.say('note', `${ref(id)} is a school topic; in AI it becomes ${ref(b.to)}.`, [b.id]); return before(b.to, a); } return fit(id, a); }
    const direct = needs(id).sort((x, y) => importance(y) - importance(x));
    if (!direct.length){ a.say('head', `${ref(id)} is a starting point: it does not build on anything else in glassbox.`); return a; }
    a.say('head', `To understand ${ref(id)}, first know ${list(direct)}.`, direct.map(r => needEdge(id, r)));
    /* Say why each one comes first, when the link gives its reason. */
    direct.slice(0, 4).forEach(r => { const e = E.get(needEdge(id, r)); if (e && e.why) a.say('step', `${ref(r)}. ${e.why}`, [e.id], {type: 'needs', node: r}); });
    const second = [...new Set(direct.flatMap(needs))].filter(x => !direct.includes(x) && x !== id).sort((x, y) => importance(y) - importance(x)).slice(0, 5);
    if (second.length) a.say('needs', `Those rest on ${list(second)}.`, second.map(s => { const via = direct.find(d => needs(d).includes(s)); return needEdge(via, s); }));
    const all = [...ancestors(id)];
    const school = [...new Set(all.concat(id).flatMap(x => rootsOf(x).filter(e => ['same-idea', 'same-maths'].includes(e.type)).map(e => e.id)))].slice(0, 4);
    if (school.length) a.say('roots', `From school you may already know ${list(school.map(eid => E.get(eid).from))}.`, school);
    a.say('note', `In all, ${ref(id)} rests on ${all.length} idea${all.length === 1 ? '' : 's'} in glassbox.`);
    a.followups.push(`Where does ${n.title.toLowerCase()} fit?`);
    return a;
  }
  function after(id, a){
    const n = N.get(id); a.focus.push(id);
    if (n.type === 'topic') return fit(id, a);
    const opens = neededBy(id).sort((x, y) => importance(y) - importance(x));
    a.say('head', `${ref(id)}: ${n.sentence}`);
    if (opens.length) a.say('opens', `It opens the way to ${list(opens.slice(0, 5))}${opens.length > 5 ? `, and ${opens.length - 5} more` : ''}.`, opens.slice(0, 5).map(o => needEdge(id, o)));
    const cs = climbs(id, 3);
    if (cs.length){ a.path = cs[0].path; cs.forEach(c => a.say('climb', `On the way to ${c.landmark.name}: ${c.path.map(ref).join(' → ')}.`, c.path.slice(1).map((y, i) => needEdge(c.path[i], y)), {landmark: c.landmark.id})); }
    const d = descendants(id).size;
    if (d) a.say('note', `${d} idea${d === 1 ? '' : 's'} in glassbox depend on it, directly or through others.`);
    else a.say('note', `Nothing else in glassbox builds on ${ref(id)} yet.`);
    return a;
  }
  function between(x, y, a, sameQ){
    a.focus.push(x, y);
    const direct = [...out[x], ...inn[x]].filter(e => (e.from === y || e.to === y));
    const ff = direct.find(e => e.type === 'false-friend');
    if (ff){ a.say('head', `No. ${ref(x)} and ${ref(y)} share a word but not a meaning. ${ff.why || ''}`.trim(), [ff.id], {type: 'false-friend'}); a.path = [x, y]; return a; }
    const L = landmarks.find(l => l.id === y) || landmarks.find(l => l.id === x);
    if (L && !sameQ){
      const from = L.id === y ? x : y, fn = N.get(from);
      let br = null, c = null;
      if (fn.type === 'topic') bridgesOf(from).filter(e => e.type !== 'false-friend').forEach(e => { const p = climb(e.to, L); if (p && (!c || p.length < c.length)){ c = p; br = e; } });
      else c = climb(from, L);
      if (c){
        a.path = br ? [from, ...c] : c;
        a.say('head', `From ${ref(from)} to ${L.name}, in ${a.path.length - 1} steps:`);
        if (br) a.say('step', stepText({from, to: br.to, edge: br.id, type: br.type, forward: true}), [br.id], {type: br.type, from, to: br.to, label: LT[br.type].label});
        c.slice(1).forEach((z, i) => { const eid = needEdge(c[i], z); if (eid){ const s = {from: c[i], to: z, edge: eid, type: 'needs', forward: E.get(eid).from === c[i]}; a.say('step', stepText(s), [eid], {type: 'needs', from: c[i], to: z, label: dirLabel(s)}); } });
        return a;
      }
    }
    const p = connect(x, y);
    if (!p){ a.say('head', `glassbox does not know a link between ${ref(x)} and ${ref(y)} yet.`); a.ok = true; return a; }
    a.path = p.nodes;
    const same = p.steps.length === 1 && ['same-idea', 'same-maths'].includes(p.steps[0].type);
    a.say('head', sameQ ? (same ? `Yes. ${ref(x)} and ${ref(y)} are ${p.steps[0].type === 'same-idea' ? 'the same idea' : 'the same maths'}.` : `Not exactly. They are linked in ${p.steps.length} step${p.steps.length === 1 ? '' : 's'}:`)
      : p.steps.length === 1 ? `${ref(x)} and ${ref(y)} are directly linked:` : `${ref(x)} and ${ref(y)} are linked in ${p.steps.length} steps:`);
    p.steps.forEach(s => a.say('step', stepText(s), [s.edge], {type: s.type, from: s.from, to: s.to, label: dirLabel(s)}));
    return a;
  }
  function subject(sid, a){
    const s = SUBJ[sid], ts = graph.nodes.filter(n => n.type === 'topic' && n.subject === sid);
    const bridged = ts.map(t => ({t, n: bridgesOf(t.id).length})).sort((x, y) => y.n - x.n);
    const ideas = new Set(ts.flatMap(t => bridgesOf(t.id).map(e => e.to)));
    a.say('head', `${s.name} has ${ts.length} topics in glassbox, linking to ${ideas.size} ideas in AI. The most connected:`);
    bridged.slice(0, 5).forEach(({t, n}) => a.say('topic', `${ref(t.id)}, ${yearsText(t)}: ${n} link${n === 1 ? '' : 's'}.`, [], {node: t.id}));
    a.focus.push(...bridged.slice(0, 5).map(x => x.t.id));
    a.subject = sid;
    if (bridged[0]) a.followups.push(`Where does ${bridged[0].t.title.toLowerCase()} fit?`);
    return a;
  }

  /* ---------- Ask: question in, grounded answer out ---------- */
  /* Words glassbox has no name for. A question about "cooling" must not get a confident answer about "space". */
  const QWORDS = new Set(('going take takes would could should about between before after other thing things really using having making leave leaves happen happens '+
    'works working works start starts begin begins change changes become becomes mean means called named different without within where which while '+
    'there their these those people someone something everything anything first second often always usually actually learn learning '+
    'important importance useful matters why how what explain explains explained difference differences similar similarity relate related relation describe simple simply understand understanding show shows tell question answer').split(' '));
  /* Several names, no question linking them: show each nearest idea on its own, plainly, and let the reader choose. Never invent a path. */
  /* Search by meaning: data/meaning.json, built by tools/build-meaning.mjs. */
  let MEAN = null, MEAN_MIN = 0;
  /* Words that ask how ideas link, or what to learn when, rather than what a thing is. */
  const LINKW = new Set('need know before after first next lead leads connect connected connection link linked related relate relation relationship same different difference differ compare compared versus vs fit matter study studying doing learn learning'.split(' '));
  /* Filler that says how to explain, not what about: "in real life", "with a simple example", "for beginners". */
  const FILLER = 'simple simpler simplest simply example examples real life world everyday practice practical beginner beginners please basic basics easy easier quick quickly briefly short overview summary summarise eli5 layman laymans terms exactly actually properly kind sort stuff'.split(' ');
  const TELLSTOP = new Set([...QWORDS, ...LINKW, ...FILLER].map(mstem));
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const useMeaning = M => { MEAN = M && M.post ? M : null; if (MEAN){ MEAN.first = new Map(); Object.keys(MEAN.post).forEach(w => { const f = w[0]; if (!MEAN.first.has(f)) MEAN.first.set(f, []); MEAN.first.get(f).push(w); }); } return !!MEAN; };
  /* A word the index has never seen is most likely a slip ("probabilty", "interferance"): use the commonest indexed word one or two letters away, with the same first letter. */
  function nearWord(t){
    if (t.length < 5 || /\d/.test(t)) return null;
    const max = t.length >= 8 ? 2 : 1; let best = null, bd = max + 1, bn = 0;
    for (const w of MEAN.first.get(t[0]) || []){
      if (Math.abs(w.length - t.length) > max || w.length < 4) continue;
      const d = lev(t, w, max); const n = MEAN.post[w].length;
      if (d < bd || (d === bd && n > bn)){ best = w; bd = d; bn = n; }
    }
    return bd <= max ? best : null;
  }
  function meaningRank(words, k = 4){
    const sc = new Map();
    for (let t of new Set(words)){ if (!own(MEAN.post, t)) t = nearWord(t); const p = t ? MEAN.post[t] : null; if (!p) continue; for (let i = 0; i < p.length; i += 2) sc.set(p[i], (sc.get(p[i]) || 0) + p[i + 1]); }
    return [...sc].sort((x, y) => y[1] - x[1]).slice(0, k).map(([i, v]) => [MEAN.ids[i], v]).filter(([id]) => N.get(id));
  }
  function byMeaning(r, a){
    a.intent = 'meaning'; a.partial = true;
    a.say('note', 'Matched by meaning across glassbox’s pages, not by name. This is the nearest idea, not a certain answer.');
    fit(r[0][0], a);
    const more = r.slice(1, 3).map(x => x[0]);
    if (more.length){ a.say('lead', 'Also close:'); more.forEach(id => a.say('topic', `${ref(id)}: ${(N.get(id) || {}).sentence || ''}`.trim(), [], {node: id})); }
    a.alternatives = r.slice(0, 4).map(([id]) => Object.assign({id}, describe(id)));
    return a;
  }
  function closest(ids, a){
    ids = [...new Set(ids)].slice(0, 4);
    a.focus.push(...ids);
    a.say('lead', a.partial ? 'The nearest ideas, each on its own:' : `glassbox has no single idea for all of that together. The nearest ideas, each on its own:`);
    ids.forEach(id => { const n = N.get(id); a.say('topic', `${ref(id)}: ${n && n.sentence ? n.sentence : ''}`.trim(), [], {node: id}); });
    a.say('note', 'These may not mean what you meant together. Open one, or ask how two of them are linked.');
    if (ids.length >= 2) a.followups.push(`How are ${title(ids[0]).toLowerCase()} and ${title(ids[1]).toLowerCase()} linked?`);
    return a;
  }
  function unknownWords(tokens, items){
    const covered = new Set(); items.forEach(it => { for (let i = it.start; i < it.start + it.len; i++) covered.add(i); });
    return [...new Set(tokens.filter((t, i) => !covered.has(i) && t.length >= 5 && !STOP.has(t) && !QWORDS.has(t) && !/^\d/.test(t) && !alias.has(t)))];
  }
  function ask(q){
    const text = String(q || '').trim(), qn = plain(text);
    const sp = spot(text);
    let items = sp.items.filter(it => it.choice);
    const has = re => re.test(qn);
    let intent;
    const sameQ = has(/\b(same|the same thing|identical|really the same|same as|different|difference)\b/);
    if (items.length === 1 && sp.aiTail && sameQ && N.get(items[0].choice.id) && N.get(items[0].choice.id).type === 'topic'){
      const ph = items[0].phrase, alt = (alias.get(ph) || []).find(h => (N.get(h.id) || {}).type === 'idea');
      if (alt) items.push({phrase: ph, choice: alt, alternatives: []});
    }
    /* "AI" on its own is the whole field, not a node to route to, once something else is named. */
    const PRODUCTS = new Set(['chatgpt', 'claude', 'gemini', 'llm', 'llms', 'chatbot', 'chatbots']);
    const linkQ = /\b(connect|connects|connected|connection|related|relate|link|linked|between|same|different|difference)\b/.test(qn);
    const generic = it => it.choice.id === 'ai' || (!linkQ && PRODUCTS.has(it.phrase));
    if (items.length > 1 && !items.every(generic)) items = items.filter(it => !generic(it));
    const subjects = items.filter(it => isSubject(it.choice.id));
    /* One idea named two ways in a question ("Goodhart", "target") is one thing; the same word twice stays two (Vector in physics and in AI). */
    const things = items.filter((it, i) => !isSubject(it.choice.id) && !items.slice(0, i).some(o => o.choice.id === it.choice.id && o.phrase !== it.phrase));
    /* Two names only make a 'how are these linked' question when the words ask for a link. "Transaction foundation model" is one thing described with several words, not a request for a path. */
    const joinQ = /\b(and|vs|versus|between|link|linked|links|connect|connects|connected|connection|relate|relates|related|relation|relationship|difference|different|differ|compare|compared|same|similar|from|to)\b|&|,/.test(qn);
    if (things.length >= 2) intent = joinQ ? 'connect' : 'closest';
    else if (has(/\b(before|prerequisites?|prereqs?|need to know|do i need|need for|need first|need to learn|learn first|first learn|foundations?(?! models?\b)|ready for|ready to learn|groundwork)\b/)) intent = 'before';
    else if (has(/\b(lead to|leads to|lead on|after|comes next|next step|why (do|should|would|must) (i|we|you|people)|why does|why is|matter|important|used for|use of|good for|what can i do|unlock|opens?|useful|point of|go on to)\b/)) intent = 'after';
    else if (has(/\b(where|fit|fits|bigger picture|relevant|relevance|how does .* relate|real world)\b/) || has(/\b(i am|im|we are|were|i m) (learning|studying|doing|on|covering)\b/)) intent = 'fit';
    else if (has(/^(what is|what are|whats|what s|explain|define|definition|tell me about|meaning of|who)\b/) || has(/\bwhat does .* mean\b/)) intent = 'what';
    else intent = things.length ? 'fit' : subjects.length ? 'subject' : 'unknown';
    if (!things.length && subjects.length && intent !== 'unknown') intent = 'subject';

    const unknown = (things.length || subjects.length) ? unknownWords(sp.tokens, sp.items) : [];
    if (unknown.length && things.length === 1 && generic(things[0]) && !subjects.length) things.length = 0;
    if (things.length === 1 && intent === 'after' && /\bwhy (does|do|is|are)\b/.test(qn) && !/\b(matter|important|used for|useful|point of)\b/.test(qn)) intent = 'what';
    const a = Answer(text, intent);
    /* Search by meaning, across the written pages once that index is loaded, takes a question when the name match cannot place it:
       nothing named at all, or two or more telling words left over. Telling words are what is left once names, question words,
       linking words ("before", "connected") and filler ("in real life", "a simple example") are set aside. Two of them describe a thing
       in the learner's own words, so a name spotted on the way ("mean" in "what does it mean", "music" in "how does a music app...")
       must not decide the answer alone. Measured on the held-out and meaning-bank questions in tools/eval-meaning.mjs. */
    const mw = mtoks(text);
    const named = new Set(sp.spans.flatMap(it => mtoks(it.phrase)));
    const telling = mw.filter(w => !named.has(w) && !TELLSTOP.has(w)).length;
    const longQ = (!things.length && intent !== 'subject' && mw.length >= 1) || telling >= 2;
    if (longQ && !MEAN) a.wantsMeaning = true;
    if (longQ && MEAN){
      const r = meaningRank(mw);
      if (r.length && r[0][1] >= MEAN_MIN) return finish(byMeaning(r, a));
    }
    if (unknown.length && (things.length || subjects.length)){
      a.partial = true;
      a.say('note', `glassbox has no idea named “${unknown.slice(0, 2).join('” or “')}” yet, so this is the nearest it has. Treat it as a hint, not an answer.`);
    }
    /* A name filed under another title says so, so the reader knows why they landed here. */
    things.slice(0, 1).forEach(t => { const n = N.get(t.choice.id); if (!n || !n.title) return; const ph = t.phrase, tt = plain(n.title); if (ph && tt !== ph && !tt.startsWith(ph) && !ph.startsWith(tt) && ph.split(' ').length > 1) a.say('note', `glassbox files “${ph}” under ${ref(n.id)}.`); });
    const firstAlts = things[0] ? things[0].alternatives : [];
    if (firstAlts.length) a.alternatives = [things[0].choice.id, ...firstAlts].map(id => Object.assign({id}, describe(id)));

    if (!things.length && !subjects.length){
      a.ok = false; a.intent = 'unknown';
      const near = find(text.replace(/^(what is|where does|how is|explain)\s+/i, ''), {limit: 3});
      a.say('note', unknown.length ? `glassbox does not have “${unknown[0]}” yet.${near.length ? ` Did you mean ${list(near.map(r => r.id))}?` : ' Try the name of a school topic or an AI idea.'}` : near.length ? `I could not find that in glassbox yet. Did you mean ${list(near.map(r => r.id))}?` : 'I could not find that in glassbox yet. Try the name of a school topic or an AI idea.');
      a.alternatives = near.map(r => Object.assign({id: r.id}, describe(r.id)));
      return finish(a);
    }
    if (intent === 'subject') return finish(subject(subjects[0].choice.id.slice(8), a));
    const id = things[0].choice.id;
    if (intent === 'connect' && /\b(difference|different|differ|versus|vs)\b/.test(qn)){
      things.slice(0, 2).forEach(t => { const n = N.get(t.choice.id); if (n && n.sentence) a.say('head', `${ref(t.choice.id)}: ${n.sentence}`); });
    }
    if (intent === 'closest'){
      /* Broad words (model, function, data) add nothing once something more specific is named. */
      const BROAD = new Set(['model', 'models', 'function', 'functions', 'data', 'system', 'systems', 'method', 'algorithm', 'algorithms', 'network', 'networks']);
      const specific = things.filter(t => !BROAD.has(t.phrase));
      const use = specific.length ? specific : things;
      if (use.length === 1){ a.intent = 'fit'; return finish(fit(use[0].choice.id, a)); }
      /* Two directly linked names ("database transactions") are one thing and its setting: the last word is the thing asked about. */
      if (use.length === 2 && E.size && [...E.values()].some(e => (e.from === use[0].choice.id && e.to === use[1].choice.id) || (e.from === use[1].choice.id && e.to === use[0].choice.id))){ a.intent = 'fit'; return finish(fit(use[1].choice.id, a)); }
      return finish(closest(use.map(t => t.choice.id), a));
    }
    if (intent === 'connect') return finish(between(id, things[1].choice.id, a, sameQ));
    if (intent === 'before') return finish(before(id, a));
    if (intent === 'after') return finish(after(id, a));
    return finish(fit(id, a));
  }

  /* Plain text, for chat and MCP. [[id]] becomes the title. */
  const fill = (t, labels = {}) => t.replace(/\[\[([^\]]+)\]\]/g, (_, id) => { const x = labels[id] || title(id); return / and /.test(x) ? `“${x}”` : x; });
  function toText(a, opts = {}){
    const lines = a.blocks.map(b => (['link', 'step', 'topic'].includes(b.kind) ? '- ' : '') + fill(b.text, a.labels));
    if (a.alternatives.length > 1) lines.push(`(Other meanings: ${a.alternatives.slice(1).map(x => `${x.title}${x.subjectName ? ' in ' + x.subjectName : x.type === 'idea' ? ' in AI' : ''}`).join('; ')}.)`);
    if (a.trustNote) lines.push(a.trustNote);
    if (opts.cite && a.edges.length) lines.push('Links used: ' + a.edges.join(', '));
    return lines.join('\n');
  }

  /* A node with its typed neighbourhood. */
  function neighbourhood(id){
    const n = N.get(id); if (!n) return null;
    const row = (e, other, forward) => ({link: e.id, type: e.type, label: forward ? LT[e.type].label : LT[e.type].inverse, node: other, title: title(other), why: e.why, status: e.status});
    return {node: n, out: out[id].map(e => row(e, e.to, true)), in: inn[id].map(e => row(e, e.from, false)),
      needs: needs(id), neededBy: neededBy(id), ancestors: ancestors(id).size, descendants: descendants(id).size,
      climbs: n.type === 'idea' ? climbs(id, 3).map(c => ({landmark: c.landmark.id, name: c.landmark.name, path: c.path})) : []};
  }

  /* Direct answers by id, for tools that already know what they mean. */
  const explain = {
    connect: (x, y) => finish(between(x, y, Answer(`${title(x)} and ${title(y)}`, 'connect'), false)),
    fit: id => finish(fit(id, Answer(title(id), 'fit'))),
    before: id => finish(before(id, Answer(title(id), 'before'))),
    after: id => finish(after(id, Answer(title(id), 'after')))
  };
  return {version: VERSION, explain, node: id => N.get(id), nodes: () => [...N.values()], edge: id => E.get(id), edges: () => edges.slice(),
    linkType: id => LT[id], title, describe, find, spot, ask, connect, climb, climbs, ancestors, descendants, needs, neededBy, importance,
    neighbourhood, toText, fill, useMeaning, meaningRank: (q, k) => MEAN ? meaningRank(mtoks(q), k) : [], landmarks: () => landmarks.slice(), subjects: () => Object.values(SUBJ)};
}

/* In the browser, build the same graph from the files the site already loads. */
function fromSite(O){
  const M = O.META, W = O.WORLD, SCH = O.SCHOOL || {};
  const byLegacy = {}; M.linkTypes.forEach(t => { byLegacy[(t.family === 'genome' ? 'g:' : 'b:') + t.legacy] = t.id; });
  const status = (from, type, to) => { const r = M.edges[`${from}/${type}/${to}`]; return r ? r.status : M.default; };
  const nodes = [], edges = [];
  O.concepts.forEach(c => {
    nodes.push({id: c.id, type: 'idea', title: c.t, aka: (M.ideaAka || {})[c.id], kind: c.k, sentence: c.s, base: c.b, turn: c.st, gate: c.gate, written: !!c.written});
    Object.keys(O.LINKS).forEach(legacy => (c[legacy] || []).forEach(t => { const type = byLegacy['g:' + legacy], why = c.w && c.w[legacy] && c.w[legacy][t]; if (type) edges.push({from: c.id, type, to: t, ...(why ? {why} : {}), status: status(c.id, type, t)}); }));
  });
  if (W){
    W.concepts.forEach(c => {
      nodes.push({id: c.id, type: 'topic', subject: c.s, title: c.t, years: c.y, sentence: c.k, aka: c.aka});
      [...c.b, ...c.x].forEach(([t, legacy, why]) => { const type = byLegacy['b:' + legacy]; edges.push({from: c.id, type, to: t, why, status: status(c.id, type, t)}); });
    });
  }
  const vocab = {linkTypes: M.linkTypes, subjects: W ? W.SUBJECTS : [], stages: W ? W.STAGES : [], bases: O.BASES,
    turns: O.TURNS.map(t => ({id: t.id, n: t.n, title: t.title}))};
  return create({vocab, nodes, edges, landmarks: SCH.LANDMARKS || [], schoolTerms: SCH.TOPICS || []});
}

/* Words for search by meaning. The index builder (tools/build-meaning.mjs) uses this same function, so the two always agree. */
const MSTOP = new Set('a an the and or of to in on for with by from as at is are was were be been it its this that these those how what why when where who which do does did can could would should will may might your you i we they he she them their our his her not no yes if then than so such also into about over under more most less very just only one two there here all any each some much many get gets got make makes made use used using like way ways thing things my me mine myself us ours yours im ive id dont doesnt didnt cant isnt arent wasnt wont wouldnt shouldnt couldnt whats thats theres hows whys wat'.split(' '));
const mplural = w => w.length > 4 && w.endsWith('ies') ? w.slice(0, -3) + 'y' : w.length > 3 && /(sh|ch|x|ss|z)es$/.test(w) ? w.slice(0, -2) : w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w;
/* British and American spellings fold to one form, so "optimize", "color" and "modeling" find "optimise", "colour" and "modelling". */
const MSPELL = {centre: 'center', metre: 'meter', litre: 'liter', fibre: 'fiber', theatre: 'theater', calibre: 'caliber', manoeuvre: 'maneuver', analogue: 'analog', catalogue: 'catalog', dialogue: 'dialog',
  programme: 'program', defence: 'defense', offence: 'offense', licence: 'license', grey: 'gray', aluminium: 'aluminum', sulphur: 'sulfur', mould: 'mold', maths: 'math', diarrhoea: 'diarrhea'};
const mspell = w => MSPELL[w] || w.replace(/^(.{3,})iz(e|es|ed|ing|ation|ations|er|ers)?$/, '$1is$2').replace(/^(.{2,})yz(e|es|ed|ing|er|ers)?$/, '$1ys$2')
  .replace(/^(.{2,}[^aeo])our(s|ed|ing|ite|ites|able|ful)?$/, '$1or$2').replace(/^(.{3,})ell(ing|ed|er|ers)$/, '$1el$2')
  .replace(/(h|an|leuk|septic)aem/, '$1em').replace(/^paed/, 'ped').replace(/^oe(str|soph)/, 'e$1').replace(/^foet/, 'fet');
/* A light suffix trim, the same on both sides: "computing", "computed" and "compute" all become "comput". */
const mtrim = w => {
  if (w.length < 5 || /\d/.test(w)) return w;
  let t = w;
  if (t.length > 5 && t.endsWith('ing')) t = t.slice(0, -3); else if (t.length > 4 && t.endsWith('ed') && !t.endsWith('eed')) t = t.slice(0, -2);
  if (t !== w && /([^aeioulsz])\1$/.test(t)) t = t.slice(0, -1);
  if (t.length > 4 && t.endsWith('e')) t = t.slice(0, -1);
  return t;
};
const mstem = w => mtrim(mspell(mplural(w)));
const mtoks = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').split(' ').filter(w => w && w.length > 1 && !MSTOP.has(w)).map(mstem);

return {create, fromSite, norm, VERSION, mtoks};
}));
