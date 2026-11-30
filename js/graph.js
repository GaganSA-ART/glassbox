/* glassbox · graph engine
   Builds the knowledge graph from the ontology and reasons over it: levels, prerequisite
   closures, the journey order, goal paths and the adaptive "find my place" check.

   Journey order. Ideas are taken in stage order, but maths is never taught in a block.
   Each maths idea is pulled in at the moment the first idea that needs it arrives, so a
   beginner never meets a formula without a reason. Formally: a depth-first post-order
   over prerequisites, rooted at the non-maths concepts in reading order.

   The check follows Knowledge Space Theory (Doignon and Falmagne, 1985): prerequisites
   form a surmise relation, so knowing an idea implies knowing what it rests on. Answers
   are scored with slip and guess rates; evidence spreads up the graph when you are right
   and down it when you are wrong; each next question is the one expected to settle the
   most uncertainty. MIT licence. */
(() => {
const O = window.GBO;
const C = O.byId, L = O.concepts;
const ids = L.map(c => c.id);
const TYPES = Object.keys(O.LINKS);

/* ---------- Typed edges ---------- */
const edges = [], out = {}, inc = {};
ids.forEach(id => { out[id] = {}; inc[id] = {}; });
function addEdge(s, type, t){
  if (!C[s] || !C[t]) throw new Error(`Unknown concept in link: ${s} -${type}-> ${t}`);
  /* A rung always reads science → systems: "attention is made real by the KV cache". */
  if (type === 'pair' && O.BASES[C[s].b].strand === 'systems' && O.BASES[C[t].b].strand === 'science') [s, t] = [t, s];
  if (s === t) throw new Error('Self link ' + s);
  out[s][type] = out[s][type] || [];
  if (out[s][type].includes(t)) return;
  out[s][type].push(t); (inc[t][type] = inc[t][type] || []).push(s);
  edges.push({s, t, type});
}
L.forEach(c => TYPES.forEach(type => (c[type] || []).forEach(t => addEdge(c.id, type, t))));
(O.EXTRA || []).forEach(([s, type, ts]) => ts.forEach(t => addEdge(s, type, t)));
/* Mentions: every [[id]] in the writing becomes a light link, unless a stronger one exists */
const linked = (a, b) => TYPES.some(t => t !== 'ref' && ((out[a][t] || []).includes(b) || (out[b][t] || []).includes(a)));
L.forEach(c => {
  if (!c.d && !c.refs) return;
  const txt = Object.values(c.d || {}).map(x => (x.body || '') + ' ' + JSON.stringify(x.check || '')).join(' ') + (c.say || '') + (c.mixup || '') + (c.refs || []).map(r => ` [[${r}]]`).join('');
  const seen = new Set();
  for (const m of txt.matchAll(/\[\[([a-z0-9-]+)(?:\|[^\]]*)?\]\]/g)){
    const t = m[1];
    if (!C[t]) throw new Error(`Unknown reference [[${t}]] in ${c.id}`);
    if (t !== c.id && !seen.has(t) && !linked(c.id, t)){ seen.add(t); addEdge(c.id, 'ref', t); }
  }
});
const req = id => out[id].req || [];
const leadsTo = id => inc[id].req || [];

/* Backbone ideas (maths, computing) belong to the turn where something first needs them. */
const backbone = id => C[id].b === 'math' || C[id].b === 'comp';
const turnIx = Object.fromEntries(O.TURNS.map((t, i) => [t.id, i]));
const placed = {};
function placeTurn(id, seen = new Set()){
  if (C[id].st) return turnIx[C[id].st];
  if (placed[id] !== undefined) return placed[id];
  if (seen.has(id)) return O.TURNS.length - 1; seen.add(id);
  const users = leadsTo(id);
  const t = users.length ? Math.min(...users.map(u => placeTurn(u, seen))) : O.TURNS.length - 1;
  return (placed[id] = t);
}
ids.forEach(id => { if (!C[id].st) placed[id] = placeTurn(id); });
ids.forEach(id => { if (!C[id].st) C[id].st = O.TURNS[placed[id]].id; });

/* ---------- Prerequisites must form a DAG ---------- */
const topoAll = [];
(() => {
  const state = {};
  const visit = (id, path) => {
    if (state[id] === 2) return;
    if (state[id] === 1) throw new Error('Prerequisite cycle: ' + [...path, id].join(' -> '));
    state[id] = 1; req(id).forEach(r => visit(r, [...path, id])); state[id] = 2; topoAll.push(id);
  };
  ids.forEach(id => visit(id, []));
})();

/* ---------- Levels, closures, importance ---------- */
const level = {};
topoAll.forEach(id => { level[id] = req(id).length ? 1 + Math.max(...req(id).map(r => level[r])) : 0; });
const maxLevel = Math.max(...Object.values(level));
function closure(start, next){
  const seen = new Set(), stack = [...start];
  while (stack.length){ const x = stack.pop(); next(x).forEach(y => { if (!seen.has(y)){ seen.add(y); stack.push(y); } }); }
  return seen;
}
const ancCache = {}, descCache = {};
const ancestors = id => ancCache[id] || (ancCache[id] = closure([id], req));
const descendants = id => descCache[id] || (descCache[id] = closure([id], leadsTo));
const importance = {};
ids.forEach(id => { importance[id] = descendants(id).size; });

/* ---------- Journey: maths arrives just in time ---------- */
const spineIndex = Object.fromEntries(ids.map((id, i) => [id, i]));
function journeyOver(roots){
  const seen = new Set(), res = [];
  const visit = id => {
    if (seen.has(id)) return; seen.add(id);
    [...req(id)].sort((a, b) => spineIndex[a] - spineIndex[b]).forEach(visit);
    res.push(id);
  };
  roots.forEach(visit);
  return res;
}
const baseIx = Object.fromEntries(O.READ_ORDER.map((b, i) => [b, i]));
const readRank = id => turnIx[C[id].st] * 1000 + (baseIx[C[id].b] ?? 9) * 100 + spineIndex[id] / 1000;
const journey = (() => {
  const main = ids.filter(id => !backbone(id)).sort((a, b) => readRank(a) - readRank(b));
  const j = journeyOver(main);
  ids.forEach(id => { if (!j.includes(id)) j.push(id); });   // maths nobody needs yet
  return j;
})();
const step = Object.fromEntries(journey.map((id, i) => [id, i + 1]));
const nextOf = id => journey[step[id]] || null;
const prevOf = id => journey[step[id] - 2] || null;

/* Where each maths idea is first used: shown on maths pages ("You need this for…") */
const firstUse = {};
journey.forEach(id => req(id).forEach(r => { if (backbone(r) && !firstUse[r]) firstUse[r] = id; }));

/* ---------- Goals: a destination, and the shortest honest path to it ---------- */
const GOALS = [
  {id:'reasoning', title:'Understand classical AI', blurb:'Search, logic, probability and planning: how machines reason without learning, and where it still runs today.', targets:['astar', 'sat', 'approx-inference', 'value-iteration', 'hierarchical-planning', 'alpha-beta', 'solvers']},
  {id:'basics', title:'Understand what AI is', blurb:'The whole game at its smallest: data, a model, a loss and a loop that learns.', targets:['ai', 'model', 'generalisation', 'test-set', 'inference']},
  {id:'chatgpt', title:'Understand how ChatGPT works', blurb:'Tokens, embeddings, attention, the transformer, post-training and how answers are served.', targets:['transformer', 'sampling', 'hallucination', 'rlhf', 'reasoning', 'kv-cache']},
  {id:'production', title:'Run AI in production', blurb:'Pipelines, containers, Kubernetes, CI/CD, monitoring and serving engines.', targets:['kubernetes', 'ci-cd', 'retraining', 'canary', 'model-risk', 'serving-engines', 'tracing', 'autoscaling', 'fsdp']},
  {id:'build', title:'Build an assistant on your data', blurb:'Retrieval, vector databases, prompts, evals in CI and the cost of every answer.', targets:['rag', 'vector-db', 'structured-output', 'eval-ci', 'unit-economics', 'gateway']},
  {id:'agents', title:'Build safe AI agents', blurb:'Tools, the agent loop, memory, MCP, runtimes and sandboxes, and how to keep agents safe.', targets:['agent-loop', 'mcp', 'memory', 'workflows', 'sandbox', 'guardrails', 'autonomy']},
  {id:'quantum', title:'Understand quantum computing', blurb:'Qubits, entanglement and interference; Grover, Shor and hybrid algorithms; and the hardware, noise and error correction behind them.', targets:['grover', 'shor', 'vqe', 'qml', 'logical-qubits', 'pqc', 'quantum-advantage']},
  {id:'trust', title:'Make AI trustworthy', blurb:'Alignment, fairness, privacy, red-teaming and governance.', targets:['alignment', 'fairness', 'privacy', 'red-teaming', 'governance', 'interpretability']}
];
function path(targets, knownFn = () => false){
  const need = new Set();
  targets.forEach(t => { need.add(t); ancestors(t).forEach(a => need.add(a)); });
  const all = journey.filter(id => need.has(id));
  const todo = all.filter(id => !knownFn(id));
  const minutes = todo.reduce((s, id) => s + (C[id].min || 8), 0);
  return {all, todo, minutes};
}

/* ---------- Find my place: adaptive check ---------- */
const SLIP = 0.1, GUESS = 0.15, IDK = 0.03, TAU = 0.09;
/* Abilities are estimated per stage: people often know the maths but not the AI, or the reverse. */
const strand = id => backbone(id) ? C[id].b : C[id].st;
const STRANDS = [...O.TURNS.map(t => t.id), 'math', 'comp'];
const span = {};
STRANDS.forEach(s => { const lv = ids.filter(id => strand(id) === s).map(id => level[id]); span[s] = [Math.min(...lv), Math.max(...lv)]; });
const difficulty = {};
ids.forEach(id => { const [a, b] = span[strand(id)]; difficulty[id] = b > a ? (level[id] - a) / (b - a) : 0.5; });
const GRID = []; for (let t = -0.15; t <= 1.151; t += 0.1) GRID.push(+t.toFixed(2));
const sig = x => 1 / (1 + Math.exp(-x));
const pKnow = (theta, id) => sig((theta - difficulty[id]) / TAU);
const pAns = (know, o) => o === true ? (know ? 1 - SLIP : GUESS) : o === 'idk' ? (know ? IDK : 0.4) : (know ? SLIP - IDK : 0.45);
const H = p => (p <= 1e-4 || p >= 1 - 1e-4) ? 0 : -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
const reachCache = {up:{}, down:{}};
function reach(id, dir){
  const cache = reachCache[dir]; if (cache[id]) return cache[id];
  const next = dir === 'up' ? req : leadsTo, seen = new Set([id]), q = [id], r = [];
  while (q.length){ const x = q.shift(); next(x).forEach(y => { if (!seen.has(y)){ seen.add(y); q.push(y); r.push(y); } }); }
  return (cache[id] = r);
}
const askable = id => !!(C[id].ask || (C[id].d && C[id].d[2] && C[id].d[2].check));

class Assessment {
  constructor({scope = null, max = 12} = {}){
    this.scope = new Set(scope || ids); this.max = max; this.asked = []; this.answers = {};
    this.post = {}; STRANDS.forEach(s => { this.post[s] = GRID.map(() => 1 / GRID.length); });
    this.p = this.beliefs(this.post, this.answers);
  }
  beliefs(post, answers){
    const p = {};
    ids.forEach(id => { const P = post[strand(id)]; let s = 0; GRID.forEach((th, i) => { s += P[i] * pKnow(th, id); }); p[id] = s; });
    Object.entries(answers).forEach(([id, o]) => { const q = p[id], a = q * pAns(true, o), b = (1 - q) * pAns(false, o); p[id] = a / (a + b); });
    Object.keys(answers).forEach(id => {
      const v = p[id];
      if (v >= 0.5) reach(id, 'up').forEach(a => { if (answers[a] === undefined && p[a] < v) p[a] = v; });
      else reach(id, 'down').forEach(e => { if (answers[e] === undefined && p[e] > v) p[e] = v; });
    });
    return p;
  }
  updated(post, id, o){
    const s = strand(id), P = post[s].map((w, i) => { const k = pKnow(GRID[i], id); return w * (k * pAns(true, o) + (1 - k) * pAns(false, o)); });
    const z = P.reduce((x, y) => x + y, 0);
    return {...post, [s]: P.map(x => x / z)};
  }
  uncertainty(p = this.p){ let u = 0; this.scope.forEach(id => { u += H(p[id]); }); return u; }
  next(){
    if (this.asked.length >= this.max) return null;
    const base = this.uncertainty();
    let best = null, bestGain = 0;
    this.scope.forEach(id => {
      if (this.answers[id] !== undefined || !askable(id)) return;
      const q = this.p[id], pRight = q * (1 - SLIP) + (1 - q) * GUESS;
      const after = o => this.uncertainty(this.beliefs(this.updated(this.post, id, o), {...this.answers, [id]: o}));
      const gain = base - (pRight * after(true) + (1 - pRight) * after(false));
      if (gain > bestGain){ bestGain = gain; best = id; }
    });
    return bestGain > 0.04 ? best : null;
  }
  answer(id, o){
    this.post = this.updated(this.post, id, o);
    this.answers[id] = o; this.asked.push(id);
    this.p = this.beliefs(this.post, this.answers);
  }
  result(){
    const p = this.p, known = ids.filter(id => p[id] >= 0.7);
    const start = journey.find(id => p[id] < 0.6) || journey[0];
    return {p, known, start};
  }
}

window.GBG = {ids, edges, out, inc, req, leadsTo, level, maxLevel, importance, ancestors, descendants,
  journey, step, nextOf, prevOf, firstUse, backbone, turnIx, GOALS, path, Assessment, askable, journeyOver};
})();
