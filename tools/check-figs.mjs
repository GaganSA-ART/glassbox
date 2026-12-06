// Checks every explanatory figure: real idea, valid SVG, readable label, still for reduced motion,
// no garbled characters, sensible size. Exit 1 on any failure. Then splits them into data/figs/ and checks the split.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const ctx = {window: {}}; ctx.window.window = ctx.window; vm.createContext(ctx);
const load = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, {filename: f});
load('data/core.js');
const files = fs.readdirSync(path.join(root, 'js')).filter(f => /^figs-ideas.*\.js$/.test(f))
  .sort((a, b) => a === 'figs-ideas.js' ? -1 : b === 'figs-ideas.js' ? 1 : a.localeCompare(b, 'en', {numeric: true}));
const seen = {};
for (const f of files){
  const before = new Set(Object.keys((ctx.window.GBT && ctx.window.GBT.IDEAFIGS) || {}));
  load('js/' + f);
  Object.keys(ctx.window.GBT.IDEAFIGS).filter(k => !before.has(k)).forEach(k => { seen[k] = f; });
}
const O = ctx.window.GBO, F = ctx.window.GBT.IDEAFIGS, bad = [];
const tags = s => { const st = []; for (const m of s.matchAll(/<\/?([a-zA-Z][\w:-]*)[^>]*?(\/?)>/g)){
  const [t, name, self] = m; if (t.startsWith('</')){ if (st.pop() !== name) return false; } else if (!self) st.push(name); } return st.length === 0; };
for (const [id, fig] of Object.entries(F)){
  const s = fig.svg || '', where = `${id} (${seen[id] || '?'})`;
  if (!O.byId[id]) bad.push(`${where}: not an idea id`);
  if (!/^<svg[^>]*viewBox="0 0 \d+ \d+"/.test(s)) bad.push(`${where}: missing svg viewBox`);
  if (!/aria-label="[^"]{12,}"/.test(s)) bad.push(`${where}: missing a useful aria-label`);
  if (/@keyframes/.test(s) && !/prefers-reduced-motion/.test(s)) bad.push(`${where}: animates but ignores reduced motion`);
  if (/Ã|â€|Â·|â†/.test(s)) bad.push(`${where}: garbled characters`);
  if (s.length > 9000) bad.push(`${where}: ${(s.length / 1024).toFixed(1)} KB, too large`);
  if (!tags(s.replace(/<style[\s\S]*?<\/style>/g, ''))) bad.push(`${where}: tags do not nest`);
  if (!fig.title) bad.push(`${where}: no title`);
}
const n = Object.keys(F).length, of = O.concepts.length;
if (bad.length){ console.log(`figures · ${bad.length} problem${bad.length === 1 ? '' : 's'}:\n  ` + bad.join('\n  ')); process.exit(1); }
console.log(`figures · ${n} of ${of} ideas illustrated, all pass`);

// Each idea page fetches only the part that holds its figure: data/figs/p<N>.json, where N is
// GBG.figPart(id), twenty ideas in reading order. data/figs/map.json (id -> part) is the fallback
// the site uses if a part ever comes back without the figure it expected.
const partsDir = path.join(root, 'data', 'figs');
const part = (() => { // the same scripts, in the same order, as index.html loads up to graph.js
  const g = vm.createContext({}); vm.runInContext('var window = globalThis;', g);
  for (const f of ['data/core.js', 'data/written.js', 'data/school.js', 'data/world.js', 'data/meta.js', 'data/reading.js', 'js/graph.js'])
    vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), g, {filename: f});
  return g.GBG.figPart; })();
fs.rmSync(path.join(root, 'data', 'figs.js'), {force: true});   // the old single bundle
fs.mkdirSync(partsDir, {recursive: true});
fs.readdirSync(partsDir).filter(f => /\.json$/.test(f)).forEach(f => fs.rmSync(path.join(partsDir, f)));
{ const parts = {}, ids = {};
  for (const id of Object.keys(F)){ const n = part(id); if (n < 0) { console.log(`figures · ${id} has no place in the reading order`); process.exit(1); }
    (parts[n] = parts[n] || {})[id] = {title: F[id].title, svg: F[id].svg}; ids[id] = n; }
  for (const [n, P] of Object.entries(parts)) fs.writeFileSync(path.join(partsDir, `p${n}.json`), JSON.stringify(P));
  fs.writeFileSync(path.join(partsDir, 'map.json'), JSON.stringify(ids)); }
// Check what was written: every figure is in exactly one part, the part figPart names, unchanged.
const splitBad = [];
const map = fs.existsSync(path.join(partsDir, 'map.json')) ? JSON.parse(fs.readFileSync(path.join(partsDir, 'map.json'), 'utf8')) : {};
const found = {};
const partFiles = fs.existsSync(partsDir) ? fs.readdirSync(partsDir).filter(f => /^p\d+\.json$/.test(f)) : [];
for (const f of partFiles){
  const n = +f.slice(1, -5), P = JSON.parse(fs.readFileSync(path.join(partsDir, f), 'utf8'));
  for (const [id, fig] of Object.entries(P)){
    if (found[id] !== undefined) splitBad.push(`${id}: in both p${found[id]} and p${n}`);
    found[id] = n;
    if (part(id) !== n) splitBad.push(`${id}: in p${n} but figPart says p${part(id)}`);
    if (map[id] !== n) splitBad.push(`${id}: map.json says p${map[id]} but it is in p${n}`);
    if (!F[id] || fig.svg !== F[id].svg || fig.title !== F[id].title) splitBad.push(`${id}: p${n} differs from its source`);
  }
}
for (const id of Object.keys(F)) if (found[id] === undefined) splitBad.push(`${id}: in no part`);
if (fs.existsSync(path.join(root, 'data', 'figs.js'))) splitBad.push('data/figs.js still exists: the site no longer loads it');
if (splitBad.length){ console.log(`figures · ${splitBad.length} split problem${splitBad.length === 1 ? '' : 's'}:\n  ` + splitBad.slice(0, 20).join('\n  ') + (splitBad.length > 20 ? `\n  … and ${splitBad.length - 20} more` : '')); process.exit(1); }
const sizes = partFiles.map(f => fs.statSync(path.join(partsDir, f)).size);
console.log(`figures · split into ${partFiles.length} parts in data/figs/ (largest ${(Math.max(...sizes) / 1024).toFixed(0)} KB, median ${(sizes.sort((a, b) => a - b)[sizes.length >> 1] / 1024).toFixed(0)} KB before compression)`);
