#!/usr/bin/env node
/* glassbox · discovery
   Reads a syllabus or scheme of work and works out, line by line, what glassbox already knows
   and what is missing. Nothing it finds goes live: it writes proposals for a person to review
   with tools/discover/review.mjs.

     node tools/discover/discover.mjs <file.txt> --subject bi --years 7-9 --source src-nc-england [--name ks3-biology] [--llm]

   For each learning objective it:
     1. matches it to an existing school topic (and suggests the syllabus wording as another name),
     2. or, if it is new, proposes a topic, with the AI ideas its words point to as candidates.
   With --llm (and ANTHROPIC_API_KEY set) a model drafts the pupil-friendly sentence and typed
   links, chosen only from ideas that already exist, each with a reason. Every model suggestion
   is checked against the graph and marked as the model's, for a person to accept or reject.
   A PDF can be turned into text first with: pdftotext -layout syllabus.pdf syllabus.txt */
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {ROOT, loadStore} from '../ontology/store.mjs';

const require = createRequire(import.meta.url);
const GBE = require(path.join(ROOT, 'js/engine.js'));
const graph = JSON.parse(fs.readFileSync(path.join(ROOT, 'api/v1/graph.json'), 'utf8'));
const E = GBE.create(graph);
const S = loadStore();

const argv = process.argv.slice(2);
const opt = k => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : null; };
const file = argv.find(a => !a.startsWith('--') && !argv[argv.indexOf(a) - 1]?.startsWith('--'));
if (!file){ console.log('Usage: node tools/discover/discover.mjs <file.txt> --subject <id> --years <a-b> --source <src-id> [--name <name>] [--llm]'); process.exit(1); }
const subject = opt('subject'), years = (opt('years') || '').split('-').map(Number), source = opt('source');
if (!S.vocab.subjects.some(s => s.id === subject)) { console.error(`Unknown subject ${subject}. Subjects: ${S.vocab.subjects.map(s => s.id).join(', ')}`); process.exit(1); }
if (years.length !== 2 || years.some(y => !(y >= 1 && y <= 13))) { console.error('Give --years as a range such as 7-9.'); process.exit(1); }
if (source && !S.sources.some(s => s.id === source)) { console.error(`Unknown source ${source}. Add it to ontology/nodes/sources.jsonl first.`); process.exit(1); }
const name = opt('name') || path.basename(file).replace(/\.[^.]+$/, '');
const useLLM = argv.includes('--llm');

/* ---------- 1. Learning objectives out of plain text ---------- */
const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
const items = [];
lines.forEach((raw, i) => {
  const line = raw.trim(); if (!line || line.startsWith('#')) return;
  const m = line.match(/^(?:([A-Z]{0,3}\d+(?:\.\d+)*[a-z]?)[).:]?|[-•*]|\(?[a-z]\))\s+(.+)$/);
  if (!m) return;
  const code = m[1] || null, body = m[2].trim();
  const [head, ...rest] = body.split(/:\s+|\s+[–—-]\s+/);
  items.push({line: i + 1, code, title: head.replace(/[.;,]+$/, '').trim(), detail: rest.join(': ').trim(), text: body});
});

/* ---------- 2. Match each to the graph ---------- */
const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
const topicIds = new Set(S.topics.map(t => t.id));
const ideaHints = text => { const sp = E.spot(text); return [...new Set(sp.items.flatMap(it => [it.choice.id, ...it.alternatives]).filter(id => E.node(id) && E.node(id).type === 'idea'))]; };
const proposals = [];
for (const it of items){
  const hits = E.find(it.title, {limit: 8});
  /* A topic in the same subject counts as a match on a strong name match, or when its own name
     appears inside the syllabus title ("Variation and natural selection" holds "natural selection"). */
  const inTitle = E.spot(it.title).items.flatMap(x => [x.choice.id, ...x.alternatives]).filter(id => (E.node(id) || {}).subject === subject);
  const same = hits.find(h => h.type === 'topic' && h.subject === subject && h.score >= 75) || (inTitle[0] && {id: inTitle[0]});
  const mentioned = [...new Set(E.spot(it.text).items.flatMap(x => [x.choice.id, ...x.alternatives]).filter(id => (E.node(id) || {}).subject === subject && (!same || id !== same.id)))];
  if (same){
    const t = S.topics.find(x => x.id === same.id);
    const known = [t.title, ...(t.aka || [])].map(x => GBE.norm(x));
    proposals.push({kind: 'known-topic', status: 'proposed', id: same.id, title: t.title, wording: it.title, addAka: known.includes(GBE.norm(it.title)) ? null : it.title.toLowerCase(),
      curriculum: source ? {source, code: it.code || undefined, years} : undefined, line: it.line,
      note: `Matches ${t.title} (${(t.years || []).join('–')}).${mentioned.length ? ` The wording also touches ${mentioned.map(id => E.node(id).title).join(', ')}.` : ''}`});
    continue;
  }
  const elsewhere = hits.find(h => h.score >= 95);
  let id = `${subject}-${slug(it.title)}`; while (topicIds.has(id)) id += '-2';
  proposals.push({kind: 'new-topic', status: 'proposed', id, subject, title: it.title.charAt(0).toUpperCase() + it.title.slice(1), years, sentence: it.detail ? it.detail.charAt(0).toUpperCase() + it.detail.slice(1).replace(/\.?$/, '.') : '',
    aka: [it.title.toLowerCase()], curriculum: source ? {source, code: it.code || undefined, years} : undefined, candidates: ideaHints(it.text).slice(0, 6), bridges: [],
    line: it.line, note: elsewhere ? `Close to ${elsewhere.title} (${elsewhere.type === 'topic' ? elsewhere.subjectName : 'AI genome'}): check it is not the same thing.` : 'Not in glassbox yet.'});
}

/* ---------- 3. Optional: a model drafts sentences and typed links, from existing ideas only ---------- */
const BRIDGE_TYPES = S.vocab.linkTypes.filter(t => t.family === 'bridge');
async function draftWithModel(p){
  const shortlist = [...new Set([...p.candidates, ...E.find(p.title, {limit: 12}).filter(r => r.type === 'idea').map(r => r.id),
    ...p.title.split(/\s+/).filter(w => w.length > 4).flatMap(w => E.find(w, {limit: 6}).filter(r => r.type === 'idea').map(r => r.id))])].slice(0, 25);
  if (!shortlist.length) return;
  const ideas = shortlist.map(id => `${id}: ${E.node(id).title}. ${E.node(id).sentence}`).join('\n');
  const prompt = `School topic: "${p.title}" (${S.vocab.subjects.find(s => s.id === p.subject).name}, Years ${p.years.join('–')}). Syllabus wording: "${items.find(i => i.line === p.line).text}".
Write one plain sentence a twelve-year-old would understand, saying what this topic is. Then propose up to three links from this topic to AI ideas, choosing ONLY from this list:
${ideas}
Link types: ${BRIDGE_TYPES.map(t => `${t.id} (${t.blurb})`).join('; ')}.
Only propose a link if it is genuinely true and useful for a pupil; it is fine to propose none. Each link needs a one-sentence reason a pupil can follow.
Reply with JSON only: {"sentence": "...", "links": [{"to": "idea-id", "type": "link-type", "why": "...", "confidence": 0.0}]}`;
  const r = await fetch('https://api.anthropic.com/v1/messages', {method: 'POST', headers: {'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01'},
    body: JSON.stringify({model: process.env.GLASSBOX_MODEL || 'claude-sonnet-5-5', max_tokens: 800, messages: [{role: 'user', content: prompt}]})});
  if (!r.ok) throw new Error(`model error ${r.status}`);
  const data = await r.json(), txt = data.content.filter(c => c.type === 'text').map(c => c.text).join('');
  const out = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1));
  if (!p.sentence && typeof out.sentence === 'string' && out.sentence.length >= 20) { p.sentence = out.sentence.trim(); p.sentenceBy = 'model'; }
  (out.links || []).forEach(l => {
    if (!shortlist.includes(l.to) || !BRIDGE_TYPES.some(t => t.id === l.type) || typeof l.why !== 'string' || l.why.length < 10) return;
    p.bridges.push({to: l.to, type: l.type, why: l.why.trim(), by: 'model', confidence: Math.max(0, Math.min(1, Number(l.confidence) || 0.5))});
  });
}
if (useLLM){
  if (!process.env.ANTHROPIC_API_KEY) console.log('--llm needs ANTHROPIC_API_KEY; skipping the model step.');
  else for (const p of proposals.filter(x => x.kind === 'new-topic')){ try { await draftWithModel(p); } catch (e) { p.note += ` Model step failed: ${e.message}.`; } }
}

/* ---------- 4. Write proposals ---------- */
const outFile = path.join(ROOT, 'ontology/proposals', `${name}.jsonl`);
fs.writeFileSync(outFile, `// Proposals from ${path.basename(file)}, ${new Date().toISOString().slice(0, 10)}. Review with: node tools/discover/review.mjs list ${name}\n` +
  proposals.map((p, i) => JSON.stringify({n: i + 1, ...p})).join('\n') + '\n');
const known = proposals.filter(p => p.kind === 'known-topic'), fresh = proposals.filter(p => p.kind === 'new-topic');
console.log(`${items.length} learning objectives read from ${path.basename(file)}`);
console.log(`  ${known.length} already in glassbox${known.filter(p => p.addAka).length ? `, ${known.filter(p => p.addAka).length} with new wording to add as another name` : ''}`);
console.log(`  ${fresh.length} new: ${fresh.map(p => p.title).join(', ') || 'none'}`);
console.log(`Proposals written to ${path.relative(ROOT, outFile)}. Nothing is live until a person accepts it.`);
