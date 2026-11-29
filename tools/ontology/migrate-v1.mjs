#!/usr/bin/env node
/* One-off migration: the first edition kept the ontology inside JavaScript
   (data/genome.src.js, data/world.js, data/school.js). This writes it out as the
   plain-text store in ontology/, which is the source of truth from now on.
   Run once. Kept in the repository as a record of where the data came from. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const O_DIR = path.join(ROOT, 'ontology');
/* Already migrated: the store is the source now, and running this again would overwrite it. */
if (fs.existsSync(path.join(O_DIR, 'nodes/ideas.jsonl')) && !process.argv.includes('--force')){
  console.log('ontology/ already exists and is the source of truth. This one-off migration ran on 28 November 2026; it will not run again.');
  process.exit(0);
}

/* Load the first-edition scripts exactly as the browser would. */
const sandbox = {console};
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const f of ['data/core.js', 'data/trails.js', 'data/school.js', 'data/world.js'])
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), sandbox, {filename: f});
const O = sandbox.GBO, W = O.WORLD, SCH = O.SCHOOL, TR = O.TRAILS;

const json = v => JSON.stringify(v, null, 2) + '\n';
const jsonl = rows => rows.map(r => JSON.stringify(r)).join('\n') + '\n';
const write = (rel, text) => { const p = path.join(O_DIR, rel); fs.mkdirSync(path.dirname(p), {recursive: true}); fs.writeFileSync(p, text); };
const plain = v => JSON.parse(JSON.stringify(v));

/* ---------- Link types: one vocabulary for the genome and the school layer ---------- */
const GENOME_TYPES = [
  ['needs', 'req', {from: ['idea'], to: ['idea'], acyclic: true}],
  ['made-real-by', 'pair', {from: ['idea'], to: ['idea']}],
  ['part-of', 'part', {from: ['idea'], to: ['idea']}],
  ['kind-of', 'isa', {from: ['idea'], to: ['idea']}],
  ['uses', 'uses', {from: ['idea'], to: ['idea']}],
  ['confused-with', 'vs', {from: ['idea'], to: ['idea'], symmetric: true}],
  ['protects-against', 'guards', {from: ['idea'], to: ['idea']}],
  ['mentions', 'ref', {from: ['idea'], to: ['idea'], derived: true}]
];
const BRIDGE_TYPES = [
  ['same-idea', 'same', 'Same idea as'],
  ['same-maths', 'maths', 'Same maths as'],
  ['works-like', 'like', 'Works like'],
  ['origin', 'inspired', 'Gave AI the idea for'],
  ['built-from', 'built', 'Is built from'],
  ['ai-at-work', 'used', 'Where AI is used in'],
  ['false-friend', 'false', 'A false friend of']
];
const linkTypes = [];
GENOME_TYPES.forEach(([id, legacy, extra]) => {
  const L = O.LINKS[legacy];
  linkTypes.push({id, family: 'genome', legacy, label: L.label, inverse: L.inverse, color: L.color, ...extra});
});
BRIDGE_TYPES.forEach(([id, legacy, inverse]) => {
  const T = W.TYPES[legacy];
  linkTypes.push({id, family: 'bridge', legacy, label: T.name, inverse, short: T.short, color: T.color, dash: T.dash, blurb: T.blurb,
    from: ['topic'], to: ['idea', 'topic'], ...(legacy === 'false' ? {traverse: false} : {}), ...(['same', 'maths', 'like', 'false'].includes(legacy) ? {symmetric: true} : {})});
});
const byLegacyG = Object.fromEntries(GENOME_TYPES.map(([id, legacy]) => [legacy, id]));
const byLegacyB = Object.fromEntries(BRIDGE_TYPES.map(([id, legacy]) => [legacy, id]));

/* ---------- Vocabulary ---------- */
write('vocab/link-types.json', json(linkTypes));
write('vocab/turns.json', json(plain(O.TURNS)));
write('vocab/bases.json', json(plain(O.BASES)));
write('vocab/layout.json', json({science: plain(O.SCIENCE), systems: plain(O.SYSTEMS), readOrder: plain(O.READ_ORDER)}));
write('vocab/depths.json', json(plain(O.DEPTHS)));
write('vocab/kinds.json', json(plain(O.KINDS)));
write('vocab/gates.json', json(plain(O.GATES)));
write('vocab/fields.json', json(plain(W.FIELDS)));
write('vocab/stages.json', json(plain(W.STAGES)));
write('vocab/landmarks.json', json(plain(SCH.LANDMARKS)));
write('vocab/roles.json', json(plain(SCH.ROLES)));
write('vocab/school-terms.json', json(plain(SCH.TOPICS)));

/* ---------- Sources ---------- */
const CURRICULA = [
  {id: 'src-nc-england', kind: 'curriculum', title: 'The national curriculum in England (Key Stages 1 to 4)', publisher: 'Department for Education', year: 2014},
  {id: 'src-cambridge-igcse', kind: 'curriculum', title: 'Cambridge IGCSE syllabuses', publisher: 'Cambridge International Education'},
  {id: 'src-edexcel-igcse', kind: 'curriculum', title: 'Pearson Edexcel International GCSE specifications', publisher: 'Pearson'},
  {id: 'src-edexcel-gcse', kind: 'curriculum', title: 'Pearson Edexcel GCSE specifications', publisher: 'Pearson'},
  {id: 'src-igcse', kind: 'curriculum', title: 'IGCSE specifications', publisher: 'The exam board the school uses', note: 'Board not yet confirmed'},
  {id: 'src-gcse', kind: 'curriculum', title: 'GCSE specifications', publisher: 'The exam board the school uses', note: 'Board not yet confirmed'},
  {id: 'src-ib-dp', kind: 'curriculum', title: 'IB Diploma Programme subject guides', publisher: 'International Baccalaureate Organization'},
  {id: 'src-btec', kind: 'curriculum', title: 'BTEC qualifications', publisher: 'Pearson'},
  {id: 'src-bisad', kind: 'school', title: 'BISAD curriculum pages and IGCSE options booklet', publisher: 'The British International School Abu Dhabi'}
];
const subjectSources = s => {
  const out = [];
  if (/National Curriculum|Key Stage|Primary|PE in every year|PSHE/i.test(s.from)) out.push('src-nc-england');
  if (/Cambridge/i.test(s.from)) out.push('src-cambridge-igcse');
  if (/Edexcel (IGCSE|International GCSE)/i.test(s.from)) out.push('src-edexcel-igcse');
  if (/IGCSE/.test(s.from) && !out.some(x => x.includes('igcse'))) out.push('src-igcse');
  if (/Edexcel GCSE/.test(s.from)) out.push('src-edexcel-gcse');
  else if (/(^|[^I])GCSE/.test(s.from.replace(/International GCSE/g, ''))) out.push('src-gcse');
  if (/IB /.test(s.from)) out.push('src-ib-dp');
  if (/BTEC/.test(s.from)) out.push('src-btec');
  out.push('src-bisad');
  return [...new Set(out)];
};
const subjects = W.SUBJECTS.map(s => ({...plain(s), sources: subjectSources(s)}));
write('vocab/subjects.json', json(subjects));

/* Papers named on the memory-to-attention trail become sources on the ideas they introduced. */
const papers = [], nodeSources = {};
TR.list.forEach(trail => trail.steps.forEach(st => {
  if (!st.paper) return;
  const id = 'src-' + st.id + '-paper';
  papers.push({id, kind: 'paper', title: st.paper, year: st.year ? Number(String(st.year).slice(0, 4)) || undefined : undefined, note: `Named on the ${trail.title} trail`});
  (nodeSources[st.id] = nodeSources[st.id] || []).push(id);
}));
write('nodes/sources.jsonl', jsonl([...CURRICULA, ...papers].map(s => Object.fromEntries(Object.entries(s).filter(([, v]) => v !== undefined)))));

/* ---------- Ideas (the genome) ---------- */
const ideas = [], genomeEdges = [];
O.concepts.forEach(c => {
  const n = {id: c.id, type: 'idea', title: c.t, kind: c.k, sentence: c.s, turn: c.st, base: c.b};
  if (c.q) n.question = c.q;
  if (nodeSources[c.id]) n.sources = nodeSources[c.id];
  ideas.push(n);
  Object.keys(O.LINKS).forEach(legacy => (c[legacy] || []).forEach(t =>
    genomeEdges.push({from: c.id, type: byLegacyG[legacy], to: t, status: 'draft', by: 'seed'})));
});
write('nodes/ideas.jsonl', jsonl(ideas));
write('edges/genome.jsonl', jsonl(genomeEdges));

/* ---------- School topics (the world layer) ---------- */
const topics = [], bridges = [], cross = [];
W.concepts.forEach(c => {
  topics.push({id: c.id, type: 'topic', subject: c.s, title: c.t, years: c.y, sentence: c.k, aka: c.aka});
  c.b.forEach(([g, legacy, why]) => bridges.push({from: c.id, type: byLegacyB[legacy], to: g, why, status: 'draft', by: 'seed'}));
  c.x.forEach(([w, legacy, why]) => cross.push({from: c.id, type: byLegacyB[legacy], to: w, why, status: 'draft', by: 'seed'}));
});
write('nodes/topics.jsonl', jsonl(topics));
write('edges/school.jsonl', jsonl(bridges));
write('edges/cross.jsonl', jsonl(cross));

write('reviewers.json', json([
  {id: 'seed', name: 'First edition', role: 'seed', note: 'Drafted for the first edition with AI assistance. Not yet reviewed by a teacher or subject expert.'}
]));

console.log(`ideas ${ideas.length}, topics ${topics.length}, genome links ${genomeEdges.length}, school bridges ${bridges.length}, cross links ${cross.length}, sources ${CURRICULA.length + papers.length}`);
