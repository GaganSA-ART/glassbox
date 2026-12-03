// Scores search on every idea's own question (left out of the meaning index on purpose): how often is the right idea the answer?
import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const GBE = require('../js/engine.js');
const ROOT = new URL('..', import.meta.url).pathname;
const g = JSON.parse(fs.readFileSync(ROOT + 'api/v1/graph.json', 'utf8'));
const plainE = GBE.create(g), E = GBE.create(g); E.useMeaning(JSON.parse(fs.readFileSync(ROOT + 'data/meaning.json', 'utf8')));
const qs = fs.readFileSync(ROOT + 'ontology/nodes/ideas.jsonl', 'utf8').trim().split('\n').map(JSON.parse).filter(o => o.question);
let before = 0, after = 0, top3 = 0;
for (const o of qs){ if (plainE.ask(o.question).focus[0] === o.id) before++; const a = E.ask(o.question); if (a.focus[0] === o.id) after++; if (a.alternatives.slice(0, 3).some(x => x.id === o.id) || a.focus[0] === o.id) top3++; }
const pc = x => Math.round(100 * x / qs.length) + '%';
console.log(`search · on ${qs.length} questions in learners' own words, right idea first: ${pc(before)} by name only, ${pc(after)} with meaning (${pc(top3)} in the top three)`);
const floor = +(process.argv[2] || 0); if (100 * after / qs.length < floor){ console.error(`search · below the floor of ${floor}%`); process.exit(1); }
