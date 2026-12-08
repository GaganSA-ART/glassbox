#!/usr/bin/env node
/* glassbox · compiler
   ontology/  →  what the site loads (data/core.js, data/world.js, data/school.js, data/trust.js)
             →  the open API (api/v1: graph.json, graph.jsonld, link-types.json, nodes/<id>.json)

   The site's files are generated, so they can never drift from the store. Proposed links
   (status "proposed") never reach the site or the API: only reviewed material ships. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {loadStore, ROOT, edgeId, live} from './store.mjs';
import {nodeIndex} from '../../mcp/nodedoc.mjs';

const S = loadStore();
const V = S.vocab;
const out = (rel, text) => { const p = path.join(ROOT, rel); fs.mkdirSync(path.dirname(p), {recursive: true}); fs.writeFileSync(p, text); };
/* The date comes from the store, not the clock, so the same store always builds byte-identical
   files and the check in CI can tell a real change from a different day. */
const today = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'ontology', 'release.json'), 'utf8')).date; } catch (e) { return new Date().toISOString().slice(0, 10); } })();
const VERSION = today.replace(/-/g, '.');
const SITE = 'https://glassbox.page';
const LICENSE = {content: 'CC BY-SA 4.0', code: 'MIT'};
const GEN = 'Generated from ontology/ by tools/ontology/compile.mjs. Edit the store, not this file.';

const LT = Object.fromEntries(V.linkTypes.map(t => [t.id, t]));
const ideaIds = new Set(S.ideas.map(n => n.id)), topicIds = new Set(S.topics.map(n => n.id));
const edges = S.edges.filter(live);

/* ---------- data/core.js: the genome, in the shape the site has always used ---------- */
const genomeTypes = V.linkTypes.filter(t => t.family === 'genome');
const LINKS = Object.fromEntries(genomeTypes.map(t => [t.legacy, {label: t.label, inverse: t.inverse, color: t.color}]));
const gEdges = {}, gWhy = {};
edges.filter(e => LT[e.type].family === 'genome').forEach(e => { const L = LT[e.type].legacy;
  ((gEdges[e.from] = gEdges[e.from] || {})[L] = gEdges[e.from][L] || []).push(e.to);
  /* Why each link holds, keyed by link and target: c.w.req.chain-rule = "…" */
  if (e.why) ((gWhy[e.from] = gWhy[e.from] || {})[L] = gWhy[e.from][L] || {})[e.to] = e.why; });
const concepts = S.ideas.map(n => {
  const c = {id: n.id, t: n.title, k: n.kind, s: n.sentence, st: n.turn, b: n.base, req: (gEdges[n.id] || {}).req || []};
  genomeTypes.forEach(t => { if (t.legacy !== 'req' && gEdges[n.id] && gEdges[n.id][t.legacy]) c[t.legacy] = gEdges[n.id][t.legacy]; });
  if (gWhy[n.id]) c.w = gWhy[n.id];
  c.gate = V.gates.includes(n.id);
  if (n.question) c.q = n.question;
  if (n.today) c.now = n.today;
  if (n.ahead) c.ahead = n.ahead;
  return c;
});
const CORE = {TURNS: V.turns, BASES: V.bases, SCIENCE: V.layout.science, SYSTEMS: V.layout.systems, READ_ORDER: V.layout.readOrder,
  DEPTHS: V.depths, KINDS: V.kinds, LINKS, GATES: V.gates, concepts};
out('data/core.js', `/* ${GEN}
   glassbox · the AI genome. Eight bases on two strands, two backbones, nine turns, five depths.
   The design is explained in ontology/README.md. Content is CC BY-SA 4.0; code is MIT. */
(() => {
const D = ${JSON.stringify(CORE)};
const {TURNS, BASES, SCIENCE, SYSTEMS, READ_ORDER, DEPTHS, KINDS, LINKS, GATES, concepts} = D;
const byId = {};
concepts.forEach(c => { byId[c.id] = c; });
function write(id, w){ const c = byId[id]; if (!c) throw new Error('Writing for unknown concept ' + id); Object.assign(c, w); c.written = true; }
window.GBO = {TURNS, STAGES: TURNS, BASES, SCIENCE, SYSTEMS, READ_ORDER, DEPTHS, KINDS, LINKS, GATES, concepts, byId, write, GOALS: ${JSON.stringify(S.goals.map(({type, ...g}) => g))},
  stageById: Object.fromEntries(TURNS.map(t => [t.id, t]))};
})();
`);

/* ---------- data/world.js: school topics and their bridges ---------- */
const bridgeTypes = V.linkTypes.filter(t => t.family === 'bridge');
const TYPES = Object.fromEntries(bridgeTypes.map(t => [t.legacy, {name: t.label, short: t.short, color: t.color, dash: t.dash, blurb: t.blurb}]));
const wB = {}, wX = {};
edges.filter(e => LT[e.type].family === 'bridge').forEach(e => {
  const row = [e.to, LT[e.type].legacy, e.why];
  if (ideaIds.has(e.to)) (wB[e.from] = wB[e.from] || []).push(row); else (wX[e.from] = wX[e.from] || []).push(row);
});
const WORLD = {FIELDS: V.fields, TYPES, STAGES: V.stages,
  SUBJECTS: V.subjects.map(({sources, ...s}) => s),
  concepts: S.topics.map(n => ({id: n.id, s: n.subject, t: n.title, y: n.years, k: n.sentence, b: wB[n.id] || [], aka: n.aka || [], x: wX[n.id] || []}))};
out('data/world.js', `/* ${GEN}
   glassbox · the world layer. Everything a pupil learns at school, mapped to the AI genome.
   Version one follows the pathway at The British International School Abu Dhabi. Every bridge
   says what kind of link it is. Writing CC BY-SA 4.0. */
(() => {
const D = ${JSON.stringify(WORLD)};
const {FIELDS, TYPES, STAGES, SUBJECTS} = D, C = D.concepts;
const byId = Object.fromEntries(C.map(c => [c.id, c]));
const subjectById = Object.fromEntries(SUBJECTS.map(s => [s.id, s]));
const toGenome = {};
C.forEach(c => c.b.forEach(([g, type, why]) => { (toGenome[g] = toGenome[g] || []).push({w: c.id, type, why}); }));
const cross = {};
C.forEach(c => c.x.forEach(([w, type, why]) => { (cross[c.id] = cross[c.id] || []).push({w, type, why}); (cross[w] = cross[w] || []).push({w: c.id, type, why}); }));
window.GBO.WORLD = {FIELDS, TYPES, STAGES, SUBJECTS, subjectById, concepts: C, byId, toGenome, cross};
})();
`);

/* ---------- data/school.js: landmarks to climb towards, and the words school uses ---------- */
out('data/school.js', `/* ${GEN}
   glassbox · from the classroom to the genome: the AI everyone has heard of, as landmarks to
   climb towards, and the words school uses. Writing CC BY-SA 4.0. */
(() => {
const TOPICS = ${JSON.stringify(V.schoolTerms)};
const LANDMARKS = ${JSON.stringify(V.landmarks)};
const ROLES = ${JSON.stringify(V.roles)};
const byWord = [];
TOPICS.forEach(t => t.terms.forEach(term => byWord.push({term, subject: t.subject, ids: t.ids})));
window.GBO.SCHOOL = {TOPICS, LANDMARKS, ROLES, byWord};
})();
`);

/* ---------- Derived facts: run the site's own graph engine over the compiled genome ---------- */
const sb = {console}; sb.window = sb; vm.createContext(sb);
for (const f of ['data/core.js', ...fs.readdirSync(path.join(ROOT, 'data')).filter(f => /^w\d+\.js$|^written\.js$/.test(f)).sort().map(f => 'data/' + f), 'js/graph.js'])
  if (fs.existsSync(path.join(ROOT, f))) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), sb, {filename: f});
const GO = sb.GBO, GG = sb.GBG;
const mentions = GG.edges.filter(e => e.type === 'ref').map(e => ({from: e.s, type: 'mentions', to: e.t, status: 'derived'}));

/* ---------- data/meta.js: link vocabulary and how far each link is trusted, for the site ---------- */
const counts = {};
const trustRows = {};
edges.forEach(e => {
  counts[e.status] = (counts[e.status] || 0) + 1;
  if (e.status !== 'draft' || (e.sources && e.sources.length)) trustRows[edgeId(e)] = {status: e.status, by: e.by, sources: e.sources || [], checked: e.checked_by, certified: e.certified_by};
});
const sourcesById = Object.fromEntries(S.sources.map(s => [s.id, s]));
const TRUST = {version: VERSION, linkTypes: V.linkTypes, ideaAka: Object.fromEntries(S.ideas.filter(n => n.aka).map(n => [n.id, n.aka])), default: 'draft', counts, total: edges.length, edges: trustRows,
  nodeSources: Object.fromEntries([...S.ideas, ...S.topics].filter(n => n.sources && n.sources.length).map(n => [n.id, n.sources])),
  subjectSources: Object.fromEntries(V.subjects.map(s => [s.id, s.sources || []])),
  /* Pages earn trust like links: only the ones past draft are listed. */
  ideas: S.ideas.length,
  pages: Object.fromEntries(S.ideas.filter(n => n.status && n.status !== 'draft').map(n => [n.id, {status: n.status, sources: n.sources || [], checked: n.checked_by, ...(n.certified_by ? {certified: n.certified_by} : {})}])),
  sources: sourcesById, reviewers: S.reviewers.map(({id, name, role, credentials, profile}) => ({id, name, role, ...(credentials ? {credentials} : {}), ...(profile ? {profile} : {})}))};
out('data/meta.js', `/* ${GEN}
   How far each link is trusted. draft: written, not yet checked against a source.
   checked: a named reviewer checked it against the cited source, in a review accepted in public.
   certified: a teacher or subject expert whose credentials are confirmed signed it off.
   Only exceptions to the default are listed, for links (edges) and for idea pages (pages). */
window.GBO.META = ${JSON.stringify(TRUST)};
`);

/* ---------- The open graph: api/v1 ---------- */
const nodes = [
  ...S.ideas.map(n => ({id: n.id, type: 'idea', title: n.title, ...(n.aka ? {aka: n.aka} : {}), kind: n.kind, sentence: n.sentence, base: n.base, turn: GO.byId[n.id].st,
    ...(V.gates.includes(n.id) ? {gate: true} : {}), ...(n.question ? {question: n.question} : {}), ...(n.today ? {today: n.today} : {}), ...(n.ahead ? {ahead: n.ahead} : {}), ...(GO.byId[n.id].written ? {written: true} : {}),
    ...(n.sources ? {sources: n.sources} : {}), ...(n.status && n.status !== 'draft' ? {status: n.status, checked_by: n.checked_by, checked_at: n.checked_at, ...(n.certified_by ? {certified_by: n.certified_by, certified_at: n.certified_at} : {})} : {}), url: `${SITE}/#idea/${n.id}`})),
  ...S.topics.map(n => ({id: n.id, type: 'topic', subject: n.subject, title: n.title, years: n.years, sentence: n.sentence, aka: n.aka || [],
    ...(n.sources ? {sources: n.sources} : {}), url: `${SITE}/#atlas/${n.id}`}))
];
const apiEdges = [
  ...edges.map(({_file, ...e}) => ({id: edgeId(e), ...e})),
  ...mentions.map(e => ({id: edgeId(e), ...e}))
];
const linkTypes = V.linkTypes.map(({legacy, ...t}) => t);
const vocab = {linkTypes,
  kinds: V.kinds,
  bases: Object.fromEntries(Object.entries(V.bases).map(([k, b]) => [k, {name: b.name, strand: b.strand, question: b.q, color: b.color}])),
  backbones: {math: 'Maths', comp: 'Computing'},
  turns: V.turns.map(t => ({id: t.id, n: t.n, title: t.title, question: t.q})),
  subjects: V.subjects.map(s => ({id: s.id, name: s.name, short: s.short, field: s.field, curricula: s.from, sources: s.sources})),
  stages: V.stages, fields: V.fields,
  statuses: {proposed: 'Suggested, waiting for review. Never published.', draft: 'Written, not yet checked against a source.',
    checked: 'Checked against the cited source by a named reviewer, in a review accepted in public.', certified: 'Signed off by a named teacher or subject expert.', derived: 'Worked out automatically from the writing.'}};
const graph = {name: 'glassbox', description: 'An open map of how school subjects and AI ideas connect.', version: VERSION, generated: today,
  license: LICENSE, homepage: SITE, vocab, landmarks: V.landmarks, schoolTerms: V.schoolTerms, sources: S.sources, nodes, edges: apiEdges};
fs.rmSync(path.join(ROOT, 'api/v1'), {recursive: true, force: true});
out('api/v1/graph.json', JSON.stringify(graph));
out('api/v1/link-types.json', JSON.stringify(linkTypes, null, 1));

/* One small file per node, so anything can fetch a single idea with its neighbourhood. */
const nodeDoc = nodeIndex(graph);
const byNode = {};
apiEdges.forEach(e => { (byNode[e.from] = byNode[e.from] || {out: [], in: []}).out.push(e); (byNode[e.to] = byNode[e.to] || {out: [], in: []}).in.push(e); });
nodes.forEach(n => out(`api/v1/nodes/${n.id}.json`, JSON.stringify(nodeDoc(n.id))));

/* JSON-LD with SKOS, so the graph can be read by any linked-data tool. */
const NS = `${SITE}/id/`;
const props = Object.fromEntries(linkTypes.map(t => [t.id, {'@id': `gb:${t.id}`, '@type': '@id'}]));
const ld = {
  '@context': {skos: 'http://www.w3.org/2004/02/skos/core#', rdf: 'http://www.w3.org/1999/02/22-rdf-syntax-ns#', rdfs: 'http://www.w3.org/2000/01/rdf-schema#', gb: `${SITE}/ns#`, schema: 'https://schema.org/',
    prefLabel: {'@id': 'skos:prefLabel', '@language': 'en-GB'}, altLabel: {'@id': 'skos:altLabel', '@language': 'en-GB'},
    definition: {'@id': 'skos:definition', '@language': 'en-GB'}, inScheme: {'@id': 'skos:inScheme', '@type': '@id'},
    broader: {'@id': 'skos:broader', '@type': '@id'}, closeMatch: {'@id': 'skos:closeMatch', '@type': '@id'}, url: {'@id': 'schema:url', '@type': '@id'}, ...props},
  '@graph': [
    {'@id': NS, '@type': 'skos:ConceptScheme', prefLabel: 'glassbox', definition: graph.description, 'schema:version': VERSION, 'schema:license': 'https://creativecommons.org/licenses/by-sa/4.0/'},
    ...linkTypes.map(t => ({'@id': `gb:${t.id}`, '@type': 'rdf:Property', 'rdfs:label': t.label, 'rdfs:subPropertyOf': {'@id': t.id === 'kind-of' ? 'skos:broader' : t.id === 'same-idea' ? 'skos:closeMatch' : 'skos:related'}})),
    ...nodes.map(n => {
      const o = {'@id': NS + n.id, '@type': 'skos:Concept', inScheme: NS, prefLabel: n.title, definition: n.sentence, url: n.url};
      if (n.aka && n.aka.length) o.altLabel = n.aka;
      (byNode[n.id] || {out: []}).out.forEach(e => { (o[e.type] = o[e.type] || []).push(NS + e.to); });
      return o;
    })
  ]
};
out('api/v1/graph.jsonld', JSON.stringify(ld));

const index = {name: 'glassbox open graph', version: VERSION, generated: today, license: LICENSE, homepage: SITE,
  counts: {ideas: S.ideas.length, topics: S.topics.length, subjects: V.subjects.length, links: edges.length, derivedMentions: mentions.length, sources: S.sources.length, byStatus: counts},
  endpoints: {graph: '/api/v1/graph.json', jsonld: '/api/v1/graph.jsonld', linkTypes: '/api/v1/link-types.json', node: '/api/v1/nodes/{id}.json', mcp: '/mcp'},
  docs: 'https://glassbox.page/#about'};
out('api/v1/index.json', JSON.stringify(index, null, 1));

console.log(`compiled ${VERSION}: ${S.ideas.length} ideas, ${S.topics.length} topics, ${edges.length} links (${Object.entries(counts).map(([k, v]) => k + ' ' + v).join(', ')}), ${mentions.length} derived mentions, ${nodes.length} node files`);
