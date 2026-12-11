#!/usr/bin/env node
/* glassbox · check new-field proposals
   Checks ontology/proposals/fields-*.json files (plans for whole new fields) before anyone
   reviews them. Nothing here writes to the store.

     node tools/discover/check-fields.mjs                      every fields-*.json in proposals/
     node tools/discover/check-fields.mjs <file.json> [...]     just these files

   A file passes when:
   - it has 30 to 50 new ideas, each with id, title, kind, sentence, question and a review note
     (a draft piece marked "fragment": true may be smaller and skips the count, sources and summary checks);
   - its ideas share the file's proposed base, or, when the proposed base id is "mixed", each sits in a base that already exists;
   - no id or title clashes with an idea or school topic already in glassbox, or with another file;
   - every link uses a link type from ontology/vocab/link-types.json, is not a derived type,
     and points at something that exists (an idea in the store, or a new idea in the same file);
   - idea-to-idea types join ideas; school-bridge types start from a real school topic;
   - every new idea links to at least one idea already in glassbox, and builds on something;
   - "builds on" links start from a new idea and, added to the store's, make no loop;
   - each link says why, in a plain sentence, with no em dashes or banned words;
   - every idea has an honest AI rating (strong, some or none), with a reason unless none. */
import fs from 'node:fs';
import path from 'node:path';
import {STORE, loadStore} from '../ontology/store.mjs';

const S = loadStore();
const LT = Object.fromEntries(S.vocab.linkTypes.map(t => [t.id, t]));
const storeIdeas = new Map(S.ideas.map(n => [n.id, n]));
const storeTopics = new Map(S.topics.map(n => [n.id, n]));
const KINDS = Object.keys(S.vocab.kinds);
const BASES = (Array.isArray(S.vocab.bases) ? S.vocab.bases.map(b => b.id) : Object.keys(S.vocab.bases));
const BAN = /\b(crucial|essential|fundamental|leverage[sd]?|underpin\w*|delve\w*|robust\w*|seamless\w*|pivotal|vital|cornerstone|game-changing|revolutioni[sz]\w*|tapestry|realm)\b|it's worth noting|in today's world|\bunlock\w*/i;
const norm = s => String(s || '').toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();

const args = process.argv.slice(2);
const dir = path.join(STORE, 'proposals');
const files = args.length ? args : fs.readdirSync(dir).filter(f => /^fields-.*\.json$/.test(f)).sort().map(f => path.join(dir, f));
if (!files.length) { console.error('No fields-*.json proposals found.'); process.exit(1); }

const storeTitles = new Map([...S.ideas, ...S.topics].map(n => [norm(n.title), n.id]));
const seenIds = new Map(), seenTitles = new Map();
let failed = 0;

for (const file of files){
  const name = path.basename(file);
  const P = [];
  const bad = m => P.push(m);
  let d;
  try { d = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e){ console.log(`✗ ${name}: not valid JSON (${e.message})`); failed++; continue; }
  const nodes = Array.isArray(d.nodes) ? d.nodes : [], edges = Array.isArray(d.edges) ? d.edges : [], review = Array.isArray(d.review) ? d.review : [];
  if (!d.field) bad('no "field"');
  if (!d.proposedBase || !d.proposedBase.id) bad('no "proposedBase" with an id');
  const frag = d.fragment === true;
  if (!frag && (!Array.isArray(d.sources) || d.sources.length < 2)) bad('needs at least two research sources in "sources"');
  if (!frag && (nodes.length < 30 || nodes.length > 50)) bad(`has ${nodes.length} ideas; want 30 to 50`);

  const newIds = new Set(), admittedIds = new Set();
  for (const n of nodes){
    const at = n.id || '(no id)';
    if (!/^[a-z0-9][a-z0-9-]*$/.test(n.id || '') || n.id.length > 48) bad(`${at}: id must be lower-case words joined by hyphens, at most 48 characters`);
    if (newIds.has(n.id)) bad(`${at}: repeated in this file`);
    newIds.add(n.id);
    /* An idea already admitted from this plan (same id and title in the store) is not a clash. */
    const admitted = storeIdeas.has(n.id) && norm(storeIdeas.get(n.id).title) === norm(n.title);
    if (admitted) admittedIds.add(n.id);
    else if (storeIdeas.has(n.id) || storeTopics.has(n.id)) bad(`${at}: id already used in glassbox`);
    if (seenIds.has(n.id)) bad(`${at}: id also proposed in ${seenIds.get(n.id)}`);
    seenIds.set(n.id, name);
    if (n.type !== 'idea') bad(`${at}: type must be "idea"`);
    if (!n.title || n.title.length < 2 || n.title.length > 80) bad(`${at}: title must be 2 to 80 characters`);
    const t = norm(n.title);
    if (storeTitles.has(t) && !admittedIds.has(n.id)) bad(`${at}: title "${n.title}" already used by ${storeTitles.get(t)}`);
    if (seenTitles.has(t)) bad(`${at}: title "${n.title}" also used in ${seenTitles.get(t)}`);
    seenTitles.set(t, name);
    if (!KINDS.includes(n.kind)) bad(`${at}: kind "${n.kind}" is not one of ${KINDS.join(', ')}`);
    if (!n.sentence || n.sentence.length < 20 || n.sentence.length > 300) bad(`${at}: sentence must be 20 to 300 characters`);
    if (!n.question || !n.question.trim().endsWith('?')) bad(`${at}: needs a learner's question ending in "?"`);
    if (n.turn !== null) bad(`${at}: turn must be null`);
    if (d.proposedBase && d.proposedBase.id === 'mixed'){
      if (!BASES.includes(n.base)) bad(`${at}: base "${n.base}" is not a base in bases.json`);
    } else if (d.proposedBase && n.base !== d.proposedBase.id) bad(`${at}: base "${n.base}" differs from the file's proposed base "${d.proposedBase.id}"`);
    for (const k of ['title', 'sentence', 'question']){
      if (String(n[k] || '').includes('—')) bad(`${at}: em dash in ${k}`);
      const m = String(n[k] || '').match(BAN); if (m) bad(`${at}: banned word "${m[0]}" in ${k}`);
    }
  }

  const exists = id => storeIdeas.has(id) || newIds.has(id);
  const storeLinks = new Map([...newIds].map(id => [id, 0])), needsOut = new Map([...newIds].map(id => [id, 0]));
  const seenEdge = new Set();
  for (const e of edges){
    const at = `${e.from} -${e.type}-> ${e.to}`;
    const t = LT[e.type];
    if (!t) { bad(`${at}: "${e.type}" is not a link type in link-types.json`); continue; }
    if (t.derived) bad(`${at}: "${e.type}" is derived from page text, not proposed by hand`);
    if (!newIds.has(e.from) && !newIds.has(e.to)) bad(`${at}: touches no new idea from this file`);
    if (t.family === 'genome'){
      if (!exists(e.from)) bad(`${at}: ${e.from} does not exist`);
      if (!exists(e.to)) bad(`${at}: ${e.to} does not exist`);
      if (storeTopics.has(e.from) || storeTopics.has(e.to)) bad(`${at}: idea links join ideas, not school topics`);
    } else {
      if (!storeTopics.has(e.from)) bad(`${at}: school-bridge links start from a school topic; ${e.from} is not one`);
      if (!newIds.has(e.to)) bad(`${at}: a bridge here should end at a new idea from this file`);
    }
    if (e.type === 'needs' && !newIds.has(e.from)) bad(`${at}: only new ideas may gain "builds on" links here, so existing pages keep their order`);
    if (e.from === e.to) bad(`${at}: links to itself`);
    const key = t.symmetric ? [e.type, ...[e.from, e.to].sort()].join('|') : [e.from, e.type, e.to].join('|');
    if (seenEdge.has(key)) bad(`${at}: repeated`);
    seenEdge.add(key);
    if (!e.why || e.why.length < 20 || e.why.length > 240) bad(`${at}: "why" must be a sentence of 20 to 240 characters`);
    if (String(e.why || '').includes('—')) bad(`${at}: em dash in why`);
    const m = String(e.why || '').match(BAN); if (m) bad(`${at}: banned word "${m[0]}" in why`);
    if (e.status !== 'draft') bad(`${at}: status must be "draft"`);
    if (!e.by) bad(`${at}: no "by"`);
    if (t.family === 'genome'){
      if (newIds.has(e.from) && storeIdeas.has(e.to)) storeLinks.set(e.from, storeLinks.get(e.from) + 1);
      if (newIds.has(e.to) && storeIdeas.has(e.from)) storeLinks.set(e.to, storeLinks.get(e.to) + 1);
    }
    if (e.type === 'needs' && newIds.has(e.from)) needsOut.set(e.from, needsOut.get(e.from) + 1);
  }
  for (const id of newIds){
    if (!storeLinks.get(id)) bad(`${id}: no link to any idea already in glassbox`);
    if (!needsOut.get(id)) bad(`${id}: builds on nothing, so it has no place in the reading order`);
  }

  /* No loops in "builds on", counting the store's own links. */
  const adj = new Map();
  const add = (a, b) => { if (!adj.has(a)) adj.set(a, []); adj.get(a).push(b); };
  S.edges.filter(e => e.type === 'needs').forEach(e => add(e.from, e.to));
  edges.filter(e => e.type === 'needs').forEach(e => add(e.from, e.to));
  const state = new Map();
  const loop = [];
  const visit = (v, trail) => {
    state.set(v, 1);
    for (const w of adj.get(v) || []){
      if (state.get(w) === 1) { loop.push([...trail, v, w].join(' → ')); continue; }
      if (!state.get(w)) visit(w, [...trail, v]);
    }
    state.set(v, 2);
  };
  for (const id of newIds) if (!state.get(id)) visit(id, []);
  loop.slice(0, 5).forEach(l => bad(`"builds on" loop: ${l}`));

  const rev = new Map(review.map(r => [r.id, r]));
  for (const id of newIds){
    const r = rev.get(id);
    if (!r) { bad(`${id}: no review note`); continue; }
    if (!['school', 'degree'].includes(r.level)) bad(`${id}: review level must be "school" or "degree"`);
    if (!['strong', 'some', 'none'].includes(r.ai)) bad(`${id}: review ai must be "strong", "some" or "none"`);
    if (r.ai !== 'none' && (!r.aiHow || r.aiHow.length < 20)) bad(`${id}: say how it meets AI in aiHow`);
    if (String(r.aiHow || '').includes('—')) bad(`${id}: em dash in aiHow`);
  }
  for (const r of review) if (!newIds.has(r.id)) bad(`review note for ${r.id}, which is not a new idea here`);
  const sum = d.aiSummary || {};
  const noneRated = review.filter(r => r.ai === 'none').map(r => r.id).sort();
  const noneListed = [...(sum.none || [])].sort();
  if (noneRated.join() !== noneListed.join()) bad(`aiSummary.none should list exactly the ideas rated none (${noneRated.length}), not ${noneListed.length}`);
  if (!frag && (!Array.isArray(sum.strongest) || !sum.strongest.length)) bad('aiSummary.strongest is empty');
  for (const id of sum.strongest || []){
    if (!newIds.has(id)) bad(`aiSummary.strongest names ${id}, which is not a new idea here`);
    else if (rev.get(id) && rev.get(id).ai === 'none') bad(`aiSummary.strongest names ${id}, which is rated none`);
  }

  if (P.length){ failed++; console.log(`✗ ${name}: ${P.length} problem${P.length > 1 ? 's' : ''}`); P.forEach(p => console.log('   ' + p)); }
  else {
    const c = k => review.filter(r => r.ai === k).length;
    console.log(`✓ ${name}: ${nodes.length} ideas, ${edges.length} links, AI strong ${c('strong')} · some ${c('some')} · none ${c('none')}${admittedIds.size ? ` · ${admittedIds.size} already admitted` : ''}`);
  }
}
process.exit(failed ? 1 : 0);
