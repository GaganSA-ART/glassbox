#!/usr/bin/env node
/* glassbox · apply accepted expert reviews

     node tools/apply-review.mjs                          every review in ontology/reviews/
     node tools/apply-review.mjs ontology/reviews/42.json one review
     node tools/apply-review.mjs --dry-run                say what would change, change nothing

   For each accepted review it marks the link or page "checked", cites the source the reviewer
   checked it against (adding the source to nodes/sources.jsonl if it is new), takes the corrected
   reason if the review gives one, and credits the reviewer in reviewers.json. It is safe to run
   again: a review that is already applied changes nothing. If any review has a problem, nothing
   is changed at all. Then run `npm run check` and commit the store with the regenerated data/ and api/.

   How a review gets here: see ontology/reviews/README.md. */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {problems, resolveSources, applyToRecord, reviewerEntry, lineStyle, stringify, isLink} from './ontology/reviews.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const edgeKey = e => `${e.from}/${e.type}/${e.to}`;

/* A JSON-lines file kept as its lines, so a change rewrites one line and nothing else. */
function readLines(file){
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split('\n');
  const rows = [];
  lines.forEach((l, i) => { const t = l.trim(); if (t && !t.startsWith('//')) rows.push({i, rec: JSON.parse(t), style: lineStyle(t)}); });
  return {file, lines, rows, dirty: false};
}
const writeLines = f => fs.writeFileSync(f.file, f.lines.join('\n'));

export function applyReviews(root, files = null, {dryRun = false, log = () => {}} = {}){
  const O = path.join(root, 'ontology');
  const dir = path.join(O, 'reviews');
  const list = files && files.length ? files.map(f => path.resolve(f))
    : fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort().map(f => path.join(dir, f)) : [];
  const reviews = list.map(f => { try { return {file: f, review: JSON.parse(fs.readFileSync(f, 'utf8'))}; } catch (e) { return {file: f, error: e.message}; } });

  const edgeFiles = fs.readdirSync(path.join(O, 'edges')).filter(f => f.endsWith('.jsonl')).sort().map(f => readLines(path.join(O, 'edges', f)));
  const ideas = readLines(path.join(O, 'nodes', 'ideas.jsonl'));
  const sourcesFile = readLines(path.join(O, 'nodes', 'sources.jsonl'));
  const reviewersPath = path.join(O, 'reviewers.json');
  const reviewers = JSON.parse(fs.readFileSync(reviewersPath, 'utf8'));
  const sources = sourcesFile.rows.map(r => r.rec);

  const edgeAt = new Map(); edgeFiles.forEach(f => f.rows.forEach(r => edgeAt.set(edgeKey(r.rec), {f, r})));
  const ideaAt = new Map(ideas.rows.map(r => [r.rec.id, {f: ideas, r}]));
  const ctx = {nodeIds: new Set(ideaAt.keys()), edgeIds: new Set(edgeAt.keys()), sourceIds: new Set(sources.map(s => s.id)), reviewers};

  /* Check every review before changing anything. */
  const bad = [];
  reviews.forEach(({file, review, error}) => {
    const name = path.relative(root, file);
    if (error) return bad.push(`${name}: not valid JSON (${error})`);
    problems(review, ctx).forEach(p => bad.push(`${name}: ${p}`));
  });
  if (bad.length) return {ok: false, errors: bad, changed: []};

  const changed = [], errors = [];
  reviews.sort((a, b) => a.review.issue - b.review.issue).forEach(({file, review}) => {
    const at = isLink(review.target) ? edgeAt.get(review.target) : ideaAt.get(review.target);
    const {ids, added} = resolveSources(review, sources);
    let next;
    try { next = applyToRecord(at.r.rec, review, ids); } catch (e) { errors.push(`${path.relative(root, file)}: ${e.message}`); return; }
    const who = reviewerEntry(review, reviewers);
    if (!next && !who) { log(`· #${review.issue} ${review.target}: already applied`); return; }
    if (next){
      at.f.lines[at.r.i] = stringify(next, at.r.style); at.r.rec = next; at.f.dirty = true;
      added.forEach(s => { sources.push(s); const style = sourcesFile.rows.length ? sourcesFile.rows[sourcesFile.rows.length - 1].style : 'compact';
        const last = sourcesFile.lines.length && sourcesFile.lines[sourcesFile.lines.length - 1] === '' ? sourcesFile.lines.length - 1 : sourcesFile.lines.length;
        sourcesFile.lines.splice(last, 0, stringify(s, style)); sourcesFile.rows.push({i: last, rec: s, style}); sourcesFile.dirty = true; });
    }
    if (who){ const k = reviewers.findIndex(x => x.id === who.id); if (k < 0) reviewers.push(who); else reviewers[k] = who; }
    const kind = isLink(review.target) ? 'link' : 'page';
    changed.push({issue: review.issue, target: review.target, kind, reviewer: review.reviewer.id, sourcesAdded: added.map(s => s.id), why: review.why !== undefined});
    log(`✓ #${review.issue} the ${kind} ${review.target} is checked, credited to ${review.reviewer.name}${added.length ? ` (new source ${added.map(s => s.id).join(', ')})` : ''}`);
  });
  if (errors.length) return {ok: false, errors, changed: []};

  if (!dryRun && changed.length){
    [...edgeFiles, ideas, sourcesFile].filter(f => f.dirty).forEach(writeLines);
    fs.writeFileSync(reviewersPath, JSON.stringify(reviewers, null, 1) + '\n');
  }
  return {ok: true, errors: [], changed, reviewed: reviews.length};
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)){
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const rootArg = args.indexOf('--root');
  const root = rootArg >= 0 ? path.resolve(args[rootArg + 1]) : path.resolve(HERE, '..');
  const files = args.filter((a, i) => !a.startsWith('--') && !(rootArg >= 0 && i === rootArg + 1));
  const res = applyReviews(root, files, {dryRun, log: s => console.log(s)});
  if (!res.ok){ console.error(`No changes made. ${res.errors.length} problem${res.errors.length === 1 ? '' : 's'}:`); res.errors.forEach(e => console.error('  ✗ ' + e)); process.exit(1); }
  if (!res.reviewed) console.log('No reviews in ontology/reviews/ yet.');
  else console.log(`${res.changed.length} change${res.changed.length === 1 ? '' : 's'} from ${res.reviewed} review${res.reviewed === 1 ? '' : 's'}${dryRun ? ' (dry run: nothing written)' : ''}.${res.changed.length && !dryRun ? ' Now run npm run check and commit ontology/, data/ and api/.' : ''}`);
}
