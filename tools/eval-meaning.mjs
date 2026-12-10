// Scores search on two sets of questions in learners' own words. Each must keep at or above its floor.
//   1. Every idea's own question (left out of the meaning index on purpose): is the right idea the answer?
//   2. ontology/questions/meaning-bank.jsonl: 150 questions written as a Year 7 pupil, an A-level student,
//      a career changer and a PhD student would type them, each with the idea a careful teacher would want.
//      Written by one helper and checked by a second; none of their words were used to build the index.
//   node tools/eval-meaning.mjs [held-out floor %] [--bank-floor N] [--misses]
import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const GBE = require('../js/engine.js');
const ROOT = new URL('..', import.meta.url).pathname;
const args = process.argv.slice(2), flag = k => { const i = args.indexOf(k); return i >= 0 ? +args[i + 1] : 0; };
const g = JSON.parse(fs.readFileSync(ROOT + 'api/v1/graph.json', 'utf8'));
const plainE = GBE.create(g), E = GBE.create(g); E.useMeaning(JSON.parse(fs.readFileSync(ROOT + 'data/meaning.json', 'utf8')));
const score = list => {
  let before = 0, after = 0, top3 = 0; const misses = [];
  for (const o of list){
    if (plainE.ask(o.q).focus[0] === o.want) before++;
    const a = E.ask(o.q), first = a.focus[0] === o.want;
    if (first) after++; else misses.push([o, a.focus[0] || '-']);
    if (first || a.alternatives.slice(0, 3).some(x => x.id === o.want)) top3++;
  }
  const pc = x => Math.round(100 * x / list.length) + '%';
  return {after: 100 * after / list.length, misses, line: `right idea first: ${pc(before)} by name only, ${pc(after)} with meaning (${pc(top3)} in the top three)`};
};
const held = fs.readFileSync(ROOT + 'ontology/nodes/ideas.jsonl', 'utf8').trim().split('\n').map(JSON.parse).filter(o => o.question).map(o => ({q: o.question, want: o.id}));
const bank = fs.readFileSync(ROOT + 'ontology/questions/meaning-bank.jsonl', 'utf8').trim().split('\n').map(JSON.parse);
const A = score(held), B = score(bank);
console.log(`search · on ${held.length} questions in learners' own words, ${A.line}`);
console.log(`search · on ${bank.length} meaning-bank questions (pupil, A-level, career changer, PhD), ${B.line}`);
if (args.includes('--misses')) B.misses.forEach(([o, got]) => console.log(`  ✗ ${o.id} [${o.who}/${o.kind}] want ${o.want}, got ${got}: ${o.q}`));
let bad = 0;
const floor = +(args[0] && !args[0].startsWith('--') ? args[0] : 0), bankFloor = flag('--bank-floor');
if (A.after < floor){ console.error(`search · below the floor of ${floor}% on held-out questions`); bad = 1; }
if (B.after < bankFloor){ console.error(`search · below the floor of ${bankFloor}% on the meaning bank`); bad = 1; }
process.exit(bad);
