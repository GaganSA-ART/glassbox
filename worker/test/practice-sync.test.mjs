/* Practice inside the saved progress record: the server keeps it and merges two devices' copies
   card by card, using the same merge as the site (js/practice.js). Run with: npm run test:accounts */
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {accounts, mergeProgress} from '../src/accounts.mjs';
import GBP from '../../js/practice.js';

function fakeD1(){
  const db = new DatabaseSync(':memory:');
  const stmt = (sql, args = []) => ({
    bind: (...a) => stmt(sql, a),
    run: async () => { db.prepare(sql).run(...args); return {success: true}; },
    first: async () => db.prepare(sql).get(...args) || null,
    all: async () => ({results: db.prepare(sql).all(...args)})
  });
  return {prepare: sql => stmt(sql), batch: async list => { for (const s of list) await s.run(); return []; }, raw: db};
}
const env = {DB: fakeD1()};
const ORIGIN = 'https://glassbox.page';
const call = (path, {method = 'GET', cookie = '', body} = {}) => { const r = new Request(ORIGIN + path, {method, body, headers: {...(cookie ? {Cookie: cookie} : {}), Origin: ORIGIN}}); return accounts(r, new URL(r.url), env); };

let ok = 0; const t = async (name, fn) => { await fn(); ok++; console.log('  ✓', name); };
const D = 20430, NOW = 1_765_000_000_000;

await t('a record without practice stays exactly as before', async () => {
  assert.deepEqual(mergeProgress({t: 1, done: {a: 1}}, {t: 2, checks: {'a:2': 1}}), {t: 2, done: {a: 1}, gone: {}, checks: {'a:2': 1}});
  assert.equal('practice' in mergeProgress(null, null), false);
});

await t('practice from both devices is merged card by card, whichever record is newer', async () => {
  const base = GBP.add(GBP.empty(), ['backprop:1', 'backprop:2', 'softmax:1'], D, NOW);
  const phone = GBP.answer(GBP.remove(base, ['softmax:1'], NOW + 10), 'backprop:1', true, D, NOW + 20);
  const laptop = GBP.answer(base, 'backprop:2', false, D, NOW + 30);
  const m = mergeProgress({t: 500, practice: phone}, {t: 100, practice: laptop});
  assert.deepEqual(m.practice, GBP.merge(phone, laptop));
  assert.equal(m.practice.cards['backprop:1'][0], 2, 'the phone’s right answer is kept although its record is older overall');
  assert.equal(m.practice.cards['softmax:1'], undefined, 'the removal holds');
  assert.deepEqual(mergeProgress({t: 9}, {t: 1, practice: laptop}).practice, GBP.merge(null, laptop), 'kept when only the older record has it');
  assert.deepEqual(mergeProgress({t: 1, practice: 'junk'}, {t: 2}).practice, GBP.empty(), 'a damaged copy is cleaned, not trusted');
});

await t('end to end: two devices save practice under one save code', async () => {
  const made = await call('/auth/code/new', {method: 'POST'});
  const first = made.headers.getSetCookie()[0].split(';')[0];
  const {code} = await made.json();
  const other = await call('/auth/code', {method: 'POST', body: JSON.stringify({code})});
  const second = other.headers.getSetCookie()[0].split(';')[0];
  const put = (cookie, state) => call('/api/progress', {method: 'PUT', cookie, body: JSON.stringify({state})});
  const a = GBP.answer(GBP.add(GBP.empty(), ['attention:1'], D, NOW), 'attention:1', true, D, NOW + 1);
  const b = GBP.add(GBP.empty(), ['entropy:1', 'entropy:2'], D, NOW + 2);
  assert.equal((await put(first, {t: 10, practice: a, depth: 2})).status, 200);
  assert.equal((await put(second, {t: 20, practice: b})).status, 200);
  const saved = (await (await call('/api/progress', {cookie: first})).json()).state;
  assert.deepEqual(Object.keys(saved.practice.cards).sort(), ['attention:1', 'entropy:1', 'entropy:2']);
  assert.equal(saved.practice.cards['attention:1'][0], 2);
  assert.equal(saved.depth, 2, 'other settings still merge as before');
});

console.log(`practice sync: ${ok} checks pass`);
