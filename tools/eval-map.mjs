#!/usr/bin/env node
// Checks a map of an outside course onto glassbox (ontology/maps/*.json): every mapped idea exists, and a
// search for each concept, in the words the course uses, lands on that idea first. Run on every change by npm run check.
import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const GBE = require('../js/engine.js');
const ROOT = new URL('..', import.meta.url).pathname;
const E = GBE.create(JSON.parse(fs.readFileSync(ROOT + 'api/v1/graph.json', 'utf8')));
E.useMeaning(JSON.parse(fs.readFileSync(ROOT + 'data/meaning.json', 'utf8')));
const ids = new Set(JSON.parse(fs.readFileSync(ROOT + 'api/v1/graph.json', 'utf8')).nodes.map(n => n.id));
const dir = ROOT + 'ontology/maps/';
let bad = 0;
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort()){
  const m = JSON.parse(fs.readFileSync(dir + f, 'utf8'));
  let n = 0, searched = 0, found = 0; const miss = [];
  for (const s of m.sections) for (const c of s.concepts){
    n++;
    c.ids.forEach(id => { if (!ids.has(id)){ bad++; console.error(`  ✗ ${f}: “${c.term}” maps to ${id}, which is not in glassbox`); } });
    if (c.search === false) continue;
    searched++;
    const a = E.ask(c.term);
    if (c.ids.includes(a.focus[0])) found++; else miss.push(`“${c.term}” → ${a.focus[0] || 'nothing'} (wanted ${c.ids.join(' or ')})`);
  }
  console.log(`map · ${m.title}: ${n} concepts mapped, ${found} of ${searched} found first by search`);
  miss.forEach(x => console.error('  ✗ ' + x)); bad += miss.length;
}
if (bad) process.exit(1);
