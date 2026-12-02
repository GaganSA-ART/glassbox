// Checks every explanatory figure: real idea, valid SVG, readable label, still for reduced motion,
// no garbled characters, sensible size. Exit 1 on any failure.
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

// Bundle every figure into one file the site loads only when a page needs a figure.
const out = files.map(f => fs.readFileSync(path.join(root, 'js', f), 'utf8')).join('\n;\n') + '\n;window.GBT.FIGS_READY = true;\n';
fs.writeFileSync(path.join(root, 'data', 'figs.js'), '/* glassbox · every explanatory figure, built by tools/check-figs.mjs from js/figs-ideas*.js. Do not edit by hand. */\n' + out);
console.log(`figures · bundled into data/figs.js (${(out.length / 1048576).toFixed(1)} MB before compression)`);
