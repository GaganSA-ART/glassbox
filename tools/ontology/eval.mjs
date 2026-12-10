#!/usr/bin/env node
/* glassbox · question bank
   Runs every question in ontology/questions/*.jsonl through the same engine the site and
   the MCP server use, and checks the answer. A change that breaks a right answer fails the
   build. Questions that should get "I don't know" check that the engine admits it.

     node tools/ontology/eval.mjs            summary and failures
     node tools/ontology/eval.mjs --verbose  every answer in full */
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {ROOT, readJsonl} from './store.mjs';

const require = createRequire(import.meta.url);
const GBE = require(path.join(ROOT, 'js/engine.js'));
const graph = JSON.parse(fs.readFileSync(path.join(ROOT, 'api/v1/graph.json'), 'utf8'));
const E = GBE.create(graph);
/* Answer the way the site does: with search by meaning when its index has been built. */
const MEANING = new URL('../../data/meaning.json', import.meta.url);
if (fs.existsSync(MEANING)) E.useMeaning(JSON.parse(fs.readFileSync(MEANING, 'utf8')));
const verbose = process.argv.includes('--verbose');
const dir = path.join(ROOT, 'ontology/questions');
/* meaning-bank.jsonl is scored by tools/eval-meaning.mjs, as a percentage with a floor, not as pass-or-fail questions here. */
const qs = fs.readdirSync(dir).filter(f => f.endsWith('.jsonl') && f !== 'meaning-bank.jsonl').flatMap(f => readJsonl(path.join(dir, f)));

let pass = 0; const fails = [], filled = [];
for (const item of qs){
  const a = E.ask(item.q), x = item.expect || {}, why = [];
  const text = E.toText(a);
  if (item.gap && a.ok){ filled.push(item); pass++; continue; }
  if (x.ok !== undefined && a.ok !== x.ok) why.push(x.ok ? 'should have found an answer' : 'should have said it does not know');
  if (x.intent && a.intent !== x.intent) why.push(`understood as "${a.intent}", expected "${x.intent}"`);
  if (x.focus && a.focus[0] !== x.focus) why.push(`about ${a.focus[0] || 'nothing'}, expected ${x.focus}`);
  (x.mentions || []).forEach(id => { if (!a.nodes.includes(id)) why.push(`does not mention ${id}`); });
  (x.not_mentions || []).forEach(id => { if (a.nodes.includes(id)) why.push(`should not mention ${id}`); });
  if (x.path){ const ends = [a.path[0], a.path[a.path.length - 1]];
    const okEnds = (ends[0] === x.path[0] && ends[1] === x.path[1]) || (!x.ordered && ends[0] === x.path[1] && ends[1] === x.path[0]);
    if (!okEnds) why.push(`path runs ${ends.join(' → ')}, expected ${x.path.join(' → ')}`); }
  if (x.max_steps && a.path.length - 1 > x.max_steps) why.push(`${a.path.length - 1} steps, expected at most ${x.max_steps}`);
  if (x.says && !new RegExp(x.says, 'm').test(text)) why.push(`answer does not match /${x.says}/`);
  (x.edge_types || []).forEach(t => { if (!a.edges.some(id => (E.edge(id) || {}).type === t)) why.push(`uses no ${t} link`); });
  /* Every answer must rest on links that exist. */
  a.edges.forEach(id => { if (!E.edge(id)) why.push(`cites a link that does not exist: ${id}`); });
  if (why.length) fails.push({item, why, text}); else pass++;
  if (verbose){ console.log(`\n${why.length ? '✗' : '✓'} ${item.id} [${a.intent}] ${item.q}\n${text.replace(/^/gm, '    ')}`); }
}
console.log(`question bank · ${pass} of ${qs.length} answered correctly`);
filled.forEach(f => console.log(`  ✓ gap filled: “${f.item ? f.item.q : f.q}” now has an answer. Give it real expectations in the bank.`));
fails.forEach(f => console.log(`\n✗ ${f.item.id} (${f.item.who}) “${f.item.q}”\n  ${f.why.join('\n  ')}\n${f.text.replace(/^/gm, '    | ')}`));
process.exit(fails.length ? 1 : 0);
