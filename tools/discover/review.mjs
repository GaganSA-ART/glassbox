#!/usr/bin/env node
/* glassbox · review
   The person in the loop. Proposals from discovery (or anyone) wait in ontology/proposals/
   until a registered reviewer accepts or rejects them. Accepted material goes live as a
   draft, credited to the reviewer; the validator runs straight after, and if anything breaks
   the store is put back exactly as it was.

     node tools/discover/review.mjs list <name>
     node tools/discover/review.mjs edit <name> <n> sentence "One plain sentence."   (also: title, years 7-9, id)
     node tools/discover/review.mjs link <name> <n> <idea-id> <link-type> "Why, in one sentence."
     node tools/discover/review.mjs accept <name> <n,n|all> --by <reviewer-id>
     node tools/discover/review.mjs reject <name> <n,n> --by <reviewer-id>

   Reviewers are listed in ontology/reviewers.json, each with a role: editor, teacher or expert. */
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {ROOT, STORE, loadStore, readJsonl} from '../ontology/store.mjs';

const [cmd, name, ...rest] = process.argv.slice(2);
const opt = k => { const i = rest.indexOf('--' + k); return i >= 0 ? rest[i + 1] : null; };
const S = loadStore();
const die = m => { console.error(m); process.exit(1); };
if (!cmd || !name) die('Usage: review.mjs list|edit|link|accept|reject <name> …  (see the top of this file)');
const pfile = path.join(STORE, 'proposals', name.endsWith('.jsonl') ? name : name + '.jsonl');
if (!fs.existsSync(pfile)) die(`No proposals called ${name}. In ontology/proposals/: ${fs.readdirSync(path.join(STORE, 'proposals')).join(', ') || 'none'}`);
const header = fs.readFileSync(pfile, 'utf8').split('\n').filter(l => l.startsWith('//')).join('\n');
const props = readJsonl(pfile);
const save = () => fs.writeFileSync(pfile, (header ? header + '\n' : '') + props.map(p => JSON.stringify(p)).join('\n') + '\n');
const pick = spec => spec === 'all' ? props.filter(p => p.status === 'proposed') : String(spec || '').split(',').map(Number).map(n => props.find(p => p.n === n) || die(`No proposal ${n}.`));
const LT = Object.fromEntries(S.vocab.linkTypes.map(t => [t.id, t]));
const ideaIds = new Set(S.ideas.map(n => n.id));

if (cmd === 'list'){
  props.forEach(p => {
    console.log(`\n${p.n}. [${p.status}] ${p.kind === 'new-topic' ? 'NEW' : 'KNOWN'} ${p.id} · ${p.title}${p.years ? ` · Years ${p.years.join('–')}` : ''}`);
    if (p.kind === 'known-topic') console.log(`   Syllabus says “${p.wording}”${p.addAka ? `; add “${p.addAka}” as another name` : ''}${p.curriculum ? `; record ${p.curriculum.source}${p.curriculum.code ? ' ' + p.curriculum.code : ''}` : ''}`);
    else {
      console.log(`   Sentence: ${p.sentence || '(none yet: add one with edit)'}${p.sentenceBy ? ' [drafted by model]' : ''}`);
      p.bridges.forEach(b => console.log(`   Link: ${LT[b.type] ? LT[b.type].label : b.type} → ${b.to} · ${b.why}${b.by === 'model' ? ` [model, ${b.confidence}]` : ''}`));
      if (!p.bridges.length) console.log(`   No links yet.${p.candidates && p.candidates.length ? ` Ideas its words point to: ${p.candidates.join(', ')}` : ''}`);
    }
    console.log(`   ${p.note}`);
  });
  process.exit(0);
}

const by = opt('by');
if (['accept', 'reject'].includes(cmd)){
  const r = S.reviewers.find(x => x.id === by);
  if (!r) die(`Name a reviewer with --by. Registered: ${S.reviewers.filter(x => x.id !== 'seed').map(x => x.id).join(', ') || 'none yet: add yourself to ontology/reviewers.json'}`);
  if (r.id === 'seed') die('The seed is not a reviewer.');
}

if (cmd === 'edit'){
  const [n, field, value] = rest; const p = pick(n)[0];
  if (field === 'sentence' || field === 'title') { p[field] = value; if (field === 'sentence') delete p.sentenceBy; }
  else if (field === 'years') p.years = value.split('-').map(Number);
  else if (field === 'id') p.id = value;
  else die('Edit sentence, title, years or id.');
  save(); console.log(`Proposal ${p.n} updated.`); process.exit(0);
}
if (cmd === 'link'){
  const [n, to, type, why] = rest; const p = pick(n)[0];
  if (p.kind !== 'new-topic') die('Links are added to new topics; known topics already have theirs.');
  if (!ideaIds.has(to)) die(`${to} is not an idea in glassbox.`);
  if (!LT[type] || LT[type].family !== 'bridge') die(`Link types for school topics: ${S.vocab.linkTypes.filter(t => t.family === 'bridge').map(t => t.id).join(', ')}`);
  if (!why || why.length < 10) die('Say why, in one sentence a pupil can follow.');
  p.bridges.push({to, type, why}); save(); console.log(`Link added to proposal ${p.n}.`); process.exit(0);
}
if (cmd === 'reject'){
  pick(rest[0]).forEach(p => { p.status = 'rejected'; p.reviewed_by = by; p.reviewed_at = new Date().toISOString().slice(0, 10); });
  save(); console.log('Rejected. They stay in the file as a record.'); process.exit(0);
}
if (cmd !== 'accept') die(`Unknown command ${cmd}.`);

/* ---------- Accept: write into the store, validate, roll back on failure ---------- */
const chosen = pick(rest[0]).filter(p => p.status === 'proposed');
if (!chosen.length) die('Nothing to accept.');
for (const p of chosen) if (p.kind === 'new-topic' && (!p.sentence || p.sentence.length < 10)) die(`Proposal ${p.n} (${p.title}) needs a sentence first: review.mjs edit ${name} ${p.n} sentence "…"`);
const files = ['nodes/topics.jsonl', 'edges/school.jsonl'].map(f => path.join(STORE, f));
const backup = files.map(f => fs.readFileSync(f, 'utf8'));
const today = new Date().toISOString().slice(0, 10);
const topicsFile = files[0], schoolFile = files[1];
const topics = readJsonl(topicsFile);
const newEdges = [];
for (const p of chosen){
  if (p.kind === 'known-topic'){
    const t = topics.find(x => x.id === p.id); if (!t) die(`Topic ${p.id} has gone.`);
    if (p.addAka){ t.aka = t.aka || []; if (!t.aka.includes(p.addAka)) t.aka.push(p.addAka); }
    if (p.curriculum){ t.curricula = t.curricula || []; if (!t.curricula.some(c => c.source === p.curriculum.source && c.code === p.curriculum.code)) t.curricula.push(Object.fromEntries(Object.entries(p.curriculum).filter(([, v]) => v !== undefined))); }
  } else {
    topics.push({id: p.id, type: 'topic', subject: p.subject, title: p.title, years: p.years, sentence: p.sentence, aka: p.aka || [],
      ...(p.curriculum ? {curricula: [Object.fromEntries(Object.entries(p.curriculum).filter(([, v]) => v !== undefined))]} : {})});
    p.bridges.forEach(b => newEdges.push({from: p.id, type: b.type, to: b.to, why: b.why, status: 'draft', by, ...(b.by === 'model' ? {note: `Suggested by a model (confidence ${b.confidence}); accepted by ${by}.`} : {})}));
  }
}
fs.writeFileSync(topicsFile, topics.map(t => JSON.stringify(t)).join('\n') + '\n');
if (newEdges.length) fs.appendFileSync(schoolFile, newEdges.map(e => JSON.stringify(e)).join('\n') + '\n');
try {
  execFileSync(process.execPath, [path.join(ROOT, 'tools/ontology/validate.mjs'), '--store'], {stdio: 'pipe'});
} catch (e) {
  files.forEach((f, i) => fs.writeFileSync(f, backup[i]));
  die('The store would no longer be valid, so nothing was changed:\n' + String(e.stdout || e.message).split('\n').filter(l => l.includes('✗')).join('\n'));
}
chosen.forEach(p => { p.status = 'accepted'; p.reviewed_by = by; p.reviewed_at = today; });
save();
console.log(`Accepted ${chosen.length}: ${chosen.map(p => p.title).join(', ')}. ${newEdges.length} new link${newEdges.length === 1 ? '' : 's'} live as drafts.`);
console.log('Next: npm run check (compile, validate, question bank), then commit.');
