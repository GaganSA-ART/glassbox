/* Tests for tools/apply-review.mjs: an accepted expert review turns a draft link or page into
   "checked", credits the reviewer, and changes nothing else. Each test works on a fresh copy of the
   real store in a temporary folder, then runs the real validator over the result.
     node --test tools/test/apply-review.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {applyReviews} from '../apply-review.mjs';
import {lineStyle, stringify} from '../ontology/reviews.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const LINK = 'line/needs/function';             // genome.jsonl, compact lines
const PAGE = 'gradient-descent';                // ideas.jsonl, spaced lines
const TODAY = '2026-12-08';

function fresh(){
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gb-review-'));
  fs.cpSync(path.join(ROOT, 'ontology'), path.join(dir, 'ontology'), {recursive: true});
  fs.rmSync(path.join(dir, 'ontology', 'reviews'), {recursive: true, force: true});
  fs.mkdirSync(path.join(dir, 'ontology', 'reviews'));
  return dir;
}
const put = (dir, name, review) => fs.writeFileSync(path.join(dir, 'ontology', 'reviews', name), JSON.stringify(review, null, 1));
const read = (dir, rel) => fs.readFileSync(path.join(dir, 'ontology', rel), 'utf8');
const jsonl = (dir, rel) => read(dir, rel).split('\n').filter(Boolean).map(l => JSON.parse(l));
const edge = (dir, id) => fs.readdirSync(path.join(dir, 'ontology', 'edges')).flatMap(f => jsonl(dir, 'edges/' + f)).find(e => `${e.from}/${e.type}/${e.to}` === id);
const idea = (dir, id) => jsonl(dir, 'nodes/ideas.jsonl').find(n => n.id === id);
const snapshot = dir => Object.fromEntries(['edges/genome.jsonl', 'nodes/ideas.jsonl', 'nodes/sources.jsonl', 'reviewers.json'].map(f => [f, read(dir, f)]));
/* Lines added or changed in b compared with a (a changed line counts once). */
const changedLines = (a, b) => { const have = new Map(); a.split('\n').forEach(l => have.set(l, (have.get(l) || 0) + 1));
  let n = 0; b.split('\n').forEach(l => { if (have.get(l)) have.set(l, have.get(l) - 1); else n++; }); return Math.max(n, [...have.values()].reduce((s, k) => s + k, 0)); };
const validate = dir => spawnSync(process.execPath, [path.join(ROOT, 'tools/ontology/validate.mjs'), '--store'], {env: {...process.env, GLASSBOX_ROOT: dir}, encoding: 'utf8'});

const jane = {id: 'jane-smith', name: 'Dr Jane Smith', credentials: 'Lecturer in mathematics education, University of Leeds'};
const book = {kind: 'book', title: 'Deep Learning', publisher: 'MIT Press', year: 2016, url: 'https://www.deeplearningbook.org'};
const linkReview = (extra = {}) => ({issue: 12, target: LINK, reviewer: jane, source: book, accepted: TODAY, ...extra});

test('every line in the store survives a read and rewrite unchanged, so a review changes only the lines it means to', () => {
  const files = ['nodes/ideas.jsonl', 'nodes/sources.jsonl', ...fs.readdirSync(path.join(ROOT, 'ontology/edges')).map(f => 'edges/' + f)];
  files.forEach(f => read(ROOT, f).split('\n').filter(Boolean).forEach(l => assert.equal(stringify(JSON.parse(l), lineStyle(l)), l, f)));
});

test('a link review marks the link checked, cites a new source, and credits the reviewer', () => {
  const dir = fresh(), before = snapshot(dir);
  assert.equal(edge(dir, LINK).status, 'draft');
  put(dir, '12.json', linkReview());
  const res = applyReviews(dir);
  assert.ok(res.ok, res.errors.join('\n'));
  const e = edge(dir, LINK);
  assert.equal(e.status, 'checked');
  assert.equal(e.checked_by, 'jane-smith');
  assert.equal(e.checked_at, TODAY);
  assert.equal(e.by, 'seed', 'who first wrote the link is kept');
  assert.deepEqual(e.sources, ['src-deep-learning-2016']);
  const src = jsonl(dir, 'nodes/sources.jsonl').find(s => s.id === 'src-deep-learning-2016');
  assert.equal(src.title, 'Deep Learning');
  const who = JSON.parse(read(dir, 'reviewers.json')).find(r => r.id === 'jane-smith');
  assert.equal(who.name, 'Dr Jane Smith');
  assert.equal(who.role, 'reviewer', 'a reviewer from an issue cannot certify until the maintainer confirms their credentials');
  assert.equal(who.credentials, jane.credentials);
  assert.deepEqual(who.issues, [12]);
  const after = snapshot(dir);
  assert.equal(changedLines(before['edges/genome.jsonl'], after['edges/genome.jsonl']), 1, 'exactly one link line changes');
  assert.equal(changedLines(before['nodes/ideas.jsonl'], after['nodes/ideas.jsonl']), 0);
  assert.equal(changedLines(before['nodes/sources.jsonl'], after['nodes/sources.jsonl']), 1, 'one source line is added');
  assert.ok(after['edges/genome.jsonl'].endsWith('\n'));
  const v = validate(dir);
  assert.equal(v.status, 0, v.stdout + v.stderr);
  assert.match(v.stdout, /trust\s+0 certified · 1 checked/);
});

test('a page review marks the idea page checked, keeping the file\'s own line style', () => {
  const dir = fresh(), before = snapshot(dir);
  put(dir, '13.json', {issue: 13, target: PAGE, reviewer: jane, source: 'src-nc-england', accepted: TODAY});
  const res = applyReviews(dir);
  assert.ok(res.ok, res.errors.join('\n'));
  const n = idea(dir, PAGE);
  assert.equal(n.status, 'checked');
  assert.equal(n.checked_by, 'jane-smith');
  assert.ok(n.sources.includes('src-nc-england'));
  const after = snapshot(dir);
  assert.equal(changedLines(before['nodes/ideas.jsonl'], after['nodes/ideas.jsonl']), 1);
  const line = after['nodes/ideas.jsonl'].split('\n').find(l => l.includes(`"id": "${PAGE}"`));
  assert.equal(lineStyle(line), 'spaced');
  assert.equal(before['nodes/sources.jsonl'], after['nodes/sources.jsonl'], 'a known source is not added twice');
  const v = validate(dir);
  assert.equal(v.status, 0, v.stdout + v.stderr);
  assert.match(v.stdout, /pages\s+0 certified · 1 checked/);
});

test('running it again changes nothing', () => {
  const dir = fresh();
  put(dir, '12.json', linkReview());
  assert.ok(applyReviews(dir).ok);
  const once = snapshot(dir);
  const res = applyReviews(dir);
  assert.ok(res.ok);
  assert.equal(res.changed.length, 0);
  assert.deepEqual(snapshot(dir), once);
});

test('a corrected reason replaces the old one', () => {
  const dir = fresh();
  const why = 'A straight line is the simplest function: each input x gives exactly one output, mx + c.';
  put(dir, '12.json', linkReview({why}));
  assert.ok(applyReviews(dir).ok);
  assert.equal(edge(dir, LINK).why, why);
});

test('one bad review stops the whole run, and nothing is written', () => {
  const dir = fresh(), before = snapshot(dir);
  put(dir, '12.json', linkReview());
  put(dir, '14.json', {issue: 14, target: 'no-such-idea', reviewer: {id: 'x', name: 'X'}, accepted: 'today'});
  const res = applyReviews(dir);
  assert.equal(res.ok, false);
  const text = res.errors.join('\n');
  assert.match(text, /no idea called no-such-idea/);
  assert.match(text, /credentials are missing/);
  assert.match(text, /must cite the source/);
  assert.match(text, /"accepted" must be the date/);
  assert.deepEqual(snapshot(dir), before);
});

test('it refuses reviews that would mislead about who checked what', () => {
  const cases = [
    [{reviewer: {...jane, name: 'Someone Else', id: 'seed'}}, /drafting batch|already belongs/],
    [{target: PAGE, why: 'A page is not corrected through its reason field at all.'}, /corrected in content/],
    [{source: 'src-made-up'}, /unknown source src-made-up/],
    [{source: {kind: 'book', title: 'A book with no way to find it'}}, /say where to find/],
    [{why: 'short'}, /10 to 400 characters/]
  ];
  cases.forEach(([extra, re]) => {
    const dir = fresh(), before = snapshot(dir);
    put(dir, 'r.json', linkReview(extra));
    const res = applyReviews(dir);
    assert.equal(res.ok, false, JSON.stringify(extra));
    assert.match(res.errors.join('\n'), re);
    assert.deepEqual(snapshot(dir), before);
  });
});

test('a second reviewer cannot overwrite the first one\'s check', () => {
  const dir = fresh();
  put(dir, '12.json', linkReview());
  assert.ok(applyReviews(dir).ok);
  const once = snapshot(dir);
  put(dir, '15.json', {issue: 15, target: LINK, reviewer: {id: 'sam-lee', name: 'Sam Lee', credentials: 'Head of maths, a secondary school'}, source: 'src-nc-england', accepted: TODAY});
  const res = applyReviews(dir);
  assert.equal(res.ok, false);
  assert.match(res.errors.join('\n'), /already checked by jane-smith/);
  assert.deepEqual(snapshot(dir), once);
});

test('the validator fails while an accepted review has not been applied', () => {
  const dir = fresh();
  put(dir, '12.json', linkReview());
  const before = validate(dir);
  assert.notEqual(before.status, 0);
  assert.match(before.stdout, /run node tools\/apply-review\.mjs/);
  assert.ok(applyReviews(dir).ok);
  assert.equal(validate(dir).status, 0);
});

test('the command line applies reviews and reports what it did', () => {
  const dir = fresh();
  put(dir, '12.json', linkReview());
  const dry = execFileSync(process.execPath, [path.join(ROOT, 'tools/apply-review.mjs'), '--root', dir, '--dry-run'], {encoding: 'utf8'});
  assert.match(dry, /dry run: nothing written/);
  assert.equal(edge(dir, LINK).status, 'draft');
  const out = execFileSync(process.execPath, [path.join(ROOT, 'tools/apply-review.mjs'), '--root', dir], {encoding: 'utf8'});
  assert.match(out, /✓ #12 the link line\/needs\/function is checked, credited to Dr Jane Smith/);
  assert.equal(edge(dir, LINK).status, 'checked');
});
