// Builds data/meaning.json: a search-by-meaning index over every idea's names, one-line sentence and written pages.
// Mix-ups count double a page's body: they name the confusion a learner is likely to type.
// Each idea keeps its 300 most telling words, scored with BM25. The idea's own `question` is left out on purpose,
// so tools/eval-meaning.mjs can use those questions as a fair test.
import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { mtoks } = require('../js/engine.js');
const ROOT = new URL('..', import.meta.url).pathname;
const ideas = fs.readFileSync(ROOT + 'ontology/nodes/ideas.jsonl', 'utf8').trim().split('\n').map(JSON.parse);
const W = {title: 6, aka: 4, sentence: 3, today: 1, page: 0.4, mixup: 0.8}, TOP = 300, K = 1.2, B = 0.6;
const docs = ideas.map(n => {
  let page = {};
  try { page = JSON.parse(fs.readFileSync(`${ROOT}data/d/${n.id}.json`, 'utf8')); } catch {}
  const body = Object.values(page.d || {}).map(x => x.body || '').join(' ') + ' ' + (page.real || '');
  const tf = new Map(), add = (s, w) => mtoks(s).forEach(t => tf.set(t, (tf.get(t) || 0) + w));
  add(n.title, W.title); (n.aka || []).forEach(a => add(a, W.aka)); add(n.sentence, W.sentence); add(n.today, W.today); add(body, W.page); add(page.mixup, W.mixup);
  return {id: n.id, tf};
});
const df = new Map(); docs.forEach(d => d.tf.forEach((_, t) => df.set(t, (df.get(t) || 0) + 1)));
const N = docs.length, lens = docs.map(d => [...d.tf.values()].reduce((a, b) => a + b, 0)), avg = lens.reduce((a, b) => a + b) / N;
const post = Object.create(null);
docs.forEach((d, i) => {
  [...d.tf].map(([t, f]) => [t, Math.log(1 + (N - df.get(t) + 0.5) / (df.get(t) + 0.5)) * f * (K + 1) / (f + K * (1 - B + B * lens[i] / avg))])
    .sort((a, b) => b[1] - a[1]).slice(0, TOP).forEach(([t, s]) => (post[t] = post[t] || []).push(i, Math.round(s * 100)));
});
const missing = docs.filter(d => !fs.existsSync(`${ROOT}data/d/${d.id}.json`)).length;
if (missing) { console.error(`meaning · ${missing} ideas have no written pages; run tools/build-content.py first`); process.exit(1); }
fs.writeFileSync(ROOT + 'data/meaning.json', JSON.stringify({v: 1, ids: docs.map(d => d.id), post}));
console.log(`meaning · ${N} ideas indexed, ${Object.keys(post).length} words, ${(fs.statSync(ROOT + 'data/meaning.json').size / 1e6).toFixed(1)} MB before compression`);
