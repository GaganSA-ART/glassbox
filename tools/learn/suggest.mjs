#!/usr/bin/env node
/* glassbox · learning from use
   Reads the anonymous learning signals (counts per idea of "understood", "stuck" and "asked")
   and suggests where the map may be wrong. It never changes the map: it writes proposals for a
   person to look at, like discovery does.

     npx wrangler d1 execute glassbox-signals --remote --json \
       --command "SELECT node, kind, SUM(n) AS n FROM signals GROUP BY node, kind" > signals.json
     node tools/learn/suggest.mjs signals.json [--min 20]

   Two patterns are reported:
     · a missing step: many readers get an idea's checks wrong although they understand
       everything it is said to need. The ideas it mentions but does not list as needs are
       the first places to look.
     · a missing bridge: an idea people ask about often that no school topic leads into. */
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {ROOT} from '../ontology/store.mjs';

const require = createRequire(import.meta.url);
const GBE = require(path.join(ROOT, 'js/engine.js'));
const graph = JSON.parse(fs.readFileSync(path.join(ROOT, 'api/v1/graph.json'), 'utf8'));
const E = GBE.create(graph);
const argv = process.argv.slice(2), file = argv.find(a => !a.startsWith('--'));
const min = Number((argv[argv.indexOf('--min') + 1]) || 20);
if (!file) { console.log('Usage: node tools/learn/suggest.mjs signals.json [--min 20]'); process.exit(1); }
const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
const rows = Array.isArray(raw) && raw[0] && raw[0].results ? raw[0].results : raw;   /* wrangler wraps results */
const c = {};
rows.forEach(r => { if (!E.node(r.node)) return; (c[r.node] = c[r.node] || {understood: 0, stuck: 0, asked: 0})[r.kind] += Number(r.n) || 0; });
const rate = id => { const x = c[id]; return x && x.stuck + x.understood ? x.stuck / (x.stuck + x.understood) : null; };

const out = [];
Object.entries(c).forEach(([id, x]) => {
  const n = E.node(id); if (n.type !== 'idea' || x.stuck + x.understood < min) return;
  const r = rate(id); if (r < 0.5) return;
  const needs = E.needs(id), needRates = needs.map(rate).filter(v => v !== null);
  const groundworkFine = !needRates.length || Math.max(...needRates) < 0.3;
  if (!groundworkFine) return;
  const nb = E.neighbourhood(id);
  const mentioned = nb.out.filter(l => l.type === 'mentions' && !needs.includes(l.node)).map(l => l.node);
  out.push({kind: 'missing-step', status: 'proposed', node: id, title: n.title, evidence: {stuck: x.stuck, understood: x.understood, stuckRate: Math.round(r * 100) / 100, groundwork: needs.map(r2 => ({id: r2, stuckRate: rate(r2)}))},
    look_at: mentioned.slice(0, 6), note: `${Math.round(r * 100)}% of ${x.stuck + x.understood} readers got stuck on ${n.title} although its groundwork looks understood. A step may be missing before it.`});
});
Object.entries(c).filter(([id, x]) => E.node(id).type === 'idea' && x.asked >= min).forEach(([id, x]) => {
  const nb = E.neighbourhood(id);
  if (!nb.in.some(l => E.node(l.node).type === 'topic')) out.push({kind: 'missing-bridge', status: 'proposed', node: id, title: E.node(id).title, evidence: {asked: x.asked},
    note: `Asked about ${x.asked} times, but no school topic leads into ${E.node(id).title} yet.`});
});
const name = `signals-${new Date().toISOString().slice(0, 10)}`;
const dest = path.join(ROOT, 'ontology/proposals', name + '.jsonl');
fs.writeFileSync(dest, `// Suggestions from learning signals (${file}). For people to look at; nothing here changes the map.\n` + out.map((p, i) => JSON.stringify({n: i + 1, ...p})).join('\n') + (out.length ? '\n' : ''));
const count = (k, one, many) => { const n = out.filter(p => p.kind === k).length; return `${n} ${n === 1 ? one : many}`; };
console.log(`${Object.keys(c).length} ideas with signals · ${count('missing-step', 'possible missing step', 'possible missing steps')} · ${count('missing-bridge', 'possible missing bridge', 'possible missing bridges')}`);
out.forEach(p => console.log(`  · ${p.note}${p.look_at && p.look_at.length ? ` Look at: ${p.look_at.join(', ')}.` : ''}`));
console.log(`Written to ${path.relative(ROOT, dest)}.`);
