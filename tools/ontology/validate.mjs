#!/usr/bin/env node
/* glassbox · validator
   Nothing reaches the site unless this passes. It checks the store against its schemas and
   vocabularies, then (unless --store) checks the compiled graph the site will actually use.
   Errors fail the build. Warnings are printed so editors can see what needs attention.

     node tools/ontology/validate.mjs            store + compiled graph
     node tools/ontology/validate.mjs --store    the store alone (run before compiling)
     node tools/ontology/validate.mjs --json     machine-readable report */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import Ajv2020 from 'ajv/dist/2020.js';
import {loadStore, ROOT, STORE, STATUSES, edgeId} from './store.mjs';
import {ID, isLink, applied} from './reviews.mjs';

const args = new Set(process.argv.slice(2));
const S = loadStore(), V = S.vocab;
const errors = [], warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

/* ---------- 1. Schemas ---------- */
const ajv = new Ajv2020({allErrors: true, strict: false});
ajv.addFormat('date', /^\d{4}-\d{2}-\d{2}$/);
ajv.addFormat('uri', /^https?:\/\/\S+$/);
const schema = name => ajv.compile(JSON.parse(fs.readFileSync(path.join(STORE, 'schema', name + '.schema.json'), 'utf8')));
const check = (fn, rows, label) => rows.forEach((r, i) => { const {_file, ...row} = r; if (!fn(row)) fn.errors.forEach(e => err(`${label} ${r.id || edgeId(r) || '#' + (i + 1)}`, `${e.instancePath || '(record)'} ${e.message}`)); });
check(schema('idea'), S.ideas, 'idea');
check(schema('topic'), S.topics, 'topic');
check(schema('source'), S.sources, 'source');
check(schema('goal'), S.goals, 'goal');
{ const ideaIds = new Set(S.ideas.map(i => i.id)), seen = new Set();
  S.goals.forEach(g => { if (seen.has(g.id)) err('goal ' + g.id, 'goal id is used twice'); seen.add(g.id); g.targets.forEach(t => { if (!ideaIds.has(t)) err('goal ' + g.id, `target ${t} is not an idea`); }); }); }
check(schema('edge'), S.edges, 'link');

/* ---------- 2. Identity ---------- */
const nodeType = {};
[...S.ideas, ...S.topics].forEach(n => { if (nodeType[n.id]) err(n.id, 'id is used twice'); nodeType[n.id] = n.type; });
const sourceIds = new Set();
S.sources.forEach(s => { if (sourceIds.has(s.id)) err(s.id, 'source id is used twice'); sourceIds.add(s.id); });
const reviewers = Object.fromEntries(S.reviewers.map(r => [r.id, r]));

/* ---------- 3. Vocabularies ---------- */
const turnIds = new Set(V.turns.map(t => t.id)), subjectIds = new Set(V.subjects.map(s => s.id));
S.ideas.forEach(n => {
  if (n.turn && !turnIds.has(n.turn)) err(n.id, `unknown turn ${n.turn}`);
  if (!n.turn && !(V.bases[n.base] && V.bases[n.base].backbone)) err(n.id, 'only backbone ideas may leave turn empty');
  if (n.turn && V.bases[n.base] && V.bases[n.base].backbone) err(n.id, 'backbone ideas have no turn');
  if (!V.kinds[n.kind]) err(n.id, `unknown kind ${n.kind}`);
});
S.topics.forEach(n => {
  if (!subjectIds.has(n.subject)) err(n.id, `unknown subject ${n.subject}`);
  if (!n.id.startsWith(n.subject + '-')) err(n.id, `id should start with its subject, ${n.subject}-`);
  if (n.years && n.years[0] > n.years[1]) err(n.id, `years run backwards: ${n.years.join('–')}`);
});
[...S.ideas, ...S.topics].forEach(n => (n.sources || []).forEach(s => { if (!sourceIds.has(s)) err(n.id, `unknown source ${s}`); }));
V.subjects.forEach(s => (s.sources || []).forEach(x => { if (!sourceIds.has(x)) err('subject ' + s.id, `unknown source ${x}`); }));
V.gates.forEach(g => { if (nodeType[g] !== 'idea') err('gates', `${g} is not an idea`); });
V.landmarks.forEach(l => { if (nodeType[l.id] !== 'idea') err('landmark ' + l.id, 'is not an idea'); l.spine.forEach(s => { if (nodeType[s] !== 'idea') err('landmark ' + l.id, `spine step ${s} is not an idea`); }); });
V.schoolTerms.forEach(t => t.ids.forEach(id => { if (nodeType[id] !== 'idea') err('school term ' + t.terms[0], `${id} is not an idea`); }));

/* ---------- 4. Links ---------- */
const LT = Object.fromEntries(V.linkTypes.map(t => [t.id, t]));
const seen = new Set();
S.edges.forEach(e => {
  const id = edgeId(e), T = LT[e.type];
  if (!T) return err(id, `unknown link type ${e.type}`);
  if (T.derived) err(id, `${e.type} links are worked out automatically and must not be stored`);
  if (seen.has(id)) err(id, 'link appears twice'); seen.add(id);
  if (e.from === e.to) err(id, 'links an idea to itself');
  if (!nodeType[e.from]) err(id, `unknown node ${e.from}`);
  if (!nodeType[e.to]) err(id, `unknown node ${e.to}`);
  if (nodeType[e.from] && !T.from.includes(nodeType[e.from])) err(id, `${e.type} cannot start at ${nodeType[e.from] === 'idea' ? 'an' : 'a'} ${nodeType[e.from]}`);
  if (nodeType[e.to] && !T.to.includes(nodeType[e.to])) err(id, `${e.type} cannot end at ${nodeType[e.to] === 'idea' ? 'an' : 'a'} ${nodeType[e.to]}`);
  if (!T.derived && !e.why) err(id, T.family === 'bridge' ? 'a school bridge must say why' : 'a link must say why it holds, in one sentence a pupil can follow');
  if (!STATUSES.includes(e.status)) err(id, `unknown status ${e.status}`);
  if (!reviewers[e.by]) err(id, `unknown author ${e.by}: add them to ontology/reviewers.json`);
  (e.sources || []).forEach(s => { if (!sourceIds.has(s)) err(id, `unknown source ${s}`); });
  if (['checked', 'certified'].includes(e.status)){
    if (!(e.sources || []).length) err(id, `a ${e.status} link must cite at least one source`);
    if (!e.checked_by || !reviewers[e.checked_by]) err(id, 'a checked link must name who checked it (checked_by)');
  }
  if (e.status === 'certified'){
    const r = reviewers[e.certified_by];
    if (!r) err(id, 'a certified link must name who certified it (certified_by)');
    else if (!['teacher', 'expert'].includes(r.role)) err(id, `${r.name} is not registered as a teacher or subject expert`);
  }
  if (e.status === 'proposed') err(id, 'proposals belong in ontology/proposals/ until a person accepts them');
});

/* An idea's page earns trust the same way a link does. Missing status means draft. */
S.ideas.filter(n => n.status && n.status !== 'draft').forEach(n => {
  const id = 'page ' + n.id;
  if (!(n.sources || []).length) err(id, `a ${n.status} page must cite at least one source`);
  if (!n.checked_by || !reviewers[n.checked_by]) err(id, 'a checked page must name who checked it (checked_by)');
  if (n.status === 'certified'){
    const r = reviewers[n.certified_by];
    if (!r) err(id, 'a certified page must name who certified it (certified_by)');
    else if (!['teacher', 'expert'].includes(r.role)) err(id, `${r.name} is not registered as a teacher or subject expert`);
  }
});
S.ideas.filter(n => !n.status || n.status === 'draft').forEach(n => { if (n.checked_by || n.certified_by) err('page ' + n.id, 'a draft page cannot name a checker: set its status'); });

/* Reviewers: people are credited by name, so a person must say what makes them able to judge. */
S.reviewers.forEach(r => {
  if (!ID.test(r.id || '')) err('reviewer ' + r.id, 'id must be lower case letters, digits and hyphens');
  if (!['seed', 'editor', 'reviewer', 'teacher', 'expert'].includes(r.role)) err('reviewer ' + r.id, `unknown role ${r.role}`);
  if (r.role !== 'seed' && !(r.credentials || r.note)) err('reviewer ' + r.id, 'a person must have their credentials stated');
});

/* Every accepted review in ontology/reviews/ must already be applied to the store. */
{ const dir = path.join(STORE, 'reviews');
  const edgeById = new Map(S.edges.map(e => [edgeId(e), e])), ideaById = new Map(S.ideas.map(n => [n.id, n]));
  if (fs.existsSync(dir)) fs.readdirSync(dir).filter(f => f.endsWith('.json')).forEach(f => {
    let rv; try { rv = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch (e) { return err('review ' + f, 'not valid JSON: ' + e.message); }
    const rec = rv && (isLink(rv.target) ? edgeById.get(rv.target) : ideaById.get(rv.target));
    if (!rec) return err('review ' + f, `its target ${rv && rv.target} is not in the store`);
    if (!rv.reviewer || !reviewers[rv.reviewer.id]) return err('review ' + f, 'its reviewer is not in reviewers.json: run node tools/apply-review.mjs');
    if (!applied(rv, rec)) err('review ' + f, 'accepted but not applied: run node tools/apply-review.mjs');
  }); }

/* Prerequisites must never loop. */
const needs = {};
S.edges.filter(e => e.type === 'needs' && e.status !== 'proposed').forEach(e => (needs[e.from] = needs[e.from] || []).push(e.to));
(() => {
  const state = {};
  const visit = (id, trail) => {
    if (state[id] === 2) return;
    if (state[id] === 1) { err('needs', 'prerequisites go round in a circle: ' + [...trail.slice(trail.indexOf(id)), id].join(' → ')); return; }
    state[id] = 1; (needs[id] || []).forEach(r => visit(r, [...trail, id])); state[id] = 2;
  };
  Object.keys(needs).forEach(id => visit(id, []));
})();

/* ---------- 5. Things an editor should look at ---------- */
const linked = new Set(S.edges.flatMap(e => [e.from, e.to]));
S.topics.forEach(n => { if (!S.edges.some(e => e.from === n.id && nodeType[e.to] === 'idea')) warn(n.id, 'school topic with no bridge into AI'); });
S.ideas.forEach(n => { if (!linked.has(n.id)) warn(n.id, 'idea with no links at all'); });
const akaOwners = {};
S.topics.forEach(n => (n.aka || []).forEach(a => { const k = a.toLowerCase(); (akaOwners[k] = akaOwners[k] || []).push(n.id); }));
Object.entries(akaOwners).filter(([, ids]) => ids.length > 1).forEach(([a, ids]) => warn(`alias “${a}”`, `shared by ${ids.join(', ')}; a search for it is ambiguous`));

/* ---------- 6. The compiled graph the site will use ---------- */
let graphReport = null;
if (!args.has('--store')){
  const sb = {console}; sb.window = sb; vm.createContext(sb);
  try {
    for (const f of ['data/core.js', ...fs.readdirSync(path.join(ROOT, 'data')).filter(f => /^w\d+\.js$/.test(f)).sort().map(f => 'data/' + f), 'data/school.js', 'data/world.js', 'data/meta.js', 'js/graph.js'])
      if (fs.existsSync(path.join(ROOT, f))) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), sb, {filename: f});
    const O = sb.GBO, G = sb.GBG;
    const live = S.edges.filter(e => e.status !== 'proposed');
    if (O.concepts.length !== S.ideas.length) err('compiled', `site has ${O.concepts.length} ideas, store has ${S.ideas.length}: run the compiler`);
    if (O.WORLD.concepts.length !== S.topics.length) err('compiled', `site has ${O.WORLD.concepts.length} topics, store has ${S.topics.length}: run the compiler`);
    if (O.META.total !== live.length) err('compiled', `site has ${O.META.total} links, store has ${live.length}: run the compiler`);
    let order = 0; G.journey.forEach((id, i) => G.req(id).forEach(r => { if (G.step[r] > i + 1) order++; }));
    if (order) err('journey', `${order} ideas come before something they need`);
    /* Backbone ideas that no AI idea needs (spare maths and the other fields) sit after the AI journey as an appendix, so the turn-order rule covers the AI journey only. */
    const needed = new Set(); S.ideas.filter(n => n.turn).forEach(n => { needed.add(n.id); G.ancestors(n.id).forEach(x => needed.add(x)); });
    const appendix = id => !needed.has(id);
    const main = G.journey.filter(id => !appendix(id));
    const regress = main.filter((id, i) => i && G.turnIx[O.byId[id].st] < G.turnIx[O.byId[main[i - 1]].st]);
    if (regress.length) err('journey', `the reading order steps back a turn at ${regress.join(', ')}`);
    graphReport = {edges: G.edges.length, maxLevel: G.maxLevel, journey: G.journey.length};
  } catch (e) { err('compiled', e.message); }
}

/* ---------- Report ---------- */
const live = S.edges.filter(e => e.status !== 'proposed');
const byStatus = Object.fromEntries(STATUSES.map(s => [s, S.edges.filter(e => e.status === s).length]));
const withSource = live.filter(e => (e.sources || []).length).length;
const report = {ok: !errors.length, counts: {ideas: S.ideas.length, topics: S.topics.length, links: live.length, proposed: byStatus.proposed, sources: S.sources.length},
  trust: {...byStatus, withSource, percentChecked: Math.round(100 * (byStatus.checked + byStatus.certified) / Math.max(1, live.length))},
  graph: graphReport, errors, warnings};

if (args.has('--json')) { console.log(JSON.stringify(report, null, 2)); process.exit(errors.length ? 1 : 0); }
const line = s => console.log(s);
line(`glassbox ontology · ${report.counts.ideas} ideas · ${report.counts.topics} school topics · ${report.counts.links} links · ${report.counts.sources} sources`);
line(`trust      ${byStatus.certified} certified · ${byStatus.checked} checked · ${byStatus.draft} draft · ${byStatus.proposed} waiting for review · ${withSource} links cite a source`);
{ const ps = st => S.ideas.filter(n => (n.status || 'draft') === st).length;
  line(`pages      ${ps('certified')} certified · ${ps('checked')} checked · ${ps('draft')} draft · ${S.reviewers.filter(r => r.role !== 'seed').length} people credited in reviewers.json`); }
if (graphReport) line(`graph      ${graphReport.edges} edges in the site graph · ${graphReport.journey} ideas in reading order · deepest level ${graphReport.maxLevel}`);
if (warnings.length){ line(`\n${warnings.length} things to look at:`); warnings.slice(0, args.has('--all') ? 1e9 : 12).forEach(w => line('  · ' + w)); if (warnings.length > 12 && !args.has('--all')) line(`  … and ${warnings.length - 12} more (--all to list them)`); }
if (errors.length){ line(`\n${errors.length} errors:`); errors.forEach(e => line('  ✗ ' + e)); process.exit(1); }
line('\n✓ valid');
