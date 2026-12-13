/* The hosted engine (worker/src/app.mjs) answers /api/ask the way the site does: with search by
   meaning, loaded once from the site's own data/meaning.json. Run: node worker/test/api.test.mjs */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {makeHandler} from '../src/app.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const require = createRequire(import.meta.url);
const GBE = require(path.join(ROOT, 'js/engine.js'));
const graph = JSON.parse(fs.readFileSync(path.join(ROOT, 'api/v1/graph.json'), 'utf8'));
const handle = makeHandler({E: GBE.create(graph), graph});
let served = 0;
const ASSETS = {fetch: async req => { const u = new URL(req.url || req); const f = path.join(ROOT, u.pathname);
  if (!fs.existsSync(f)) return new Response('missing', {status: 404}); served++; return new Response(fs.readFileSync(f), {headers: {'Content-Type': 'application/json'}}); }};
const fails = [];
const ask = async q => (await (await handle(new Request('https://glassbox.page/api/ask?q=' + encodeURIComponent(q)), {ASSETS})).json());
const a = await ask('Is the ten percent of the brain myth true?');
if (!(a.answer.focus || []).includes('ten-percent-brain')) fails.push(`ten percent myth: focus ${JSON.stringify(a.answer.focus)}, wanted ten-percent-brain`);
const b = await ask('What is the best way to study for an exam?');
if (!(b.answer.focus || []).includes('study-methods-that-work')) fails.push(`study methods: focus ${JSON.stringify(b.answer.focus)}`);
if (served !== 1) fails.push(`meaning.json should be fetched once per worker, was fetched ${served} times`);
const none = await (await handle(new Request('https://glassbox.page/api/ask?q=' + encodeURIComponent('Where does the periodic table fit?')), {})).json();
if (!none.text) fails.push('without the site files the engine should still answer by name');
/* Sent questions: scrubbed, counted per day, nothing else kept. Runs on node:sqlite, as D1 does on SQLite. */
const {DatabaseSync} = await import('node:sqlite');
const db = new DatabaseSync(':memory:');
const DB = {prepare: sql => { const st = (...args) => ({run: async () => { db.prepare(sql).run(...args); return {success: true}; }}); const o = st(); o.bind = (...a) => st(...a); return o; }};
const post = async (body, env) => { const r = await handle(new Request('https://glassbox.page/api/gap', {method: 'POST', body: JSON.stringify(body)}), env); return {status: r.status, body: await r.json()}; };
const g1 = await post({q: 'What is a Zorbulon? email me sam@example.com', near: 'cells'}, {DB});
await post({q: 'what is a zorbulon? email me sam@example.com', near: 'cells'}, {DB});
const rows = db.prepare('SELECT * FROM gaps').all();
if (!(g1.body.stored && rows.length === 1 && rows[0].n === 2 && !/@|example/.test(rows[0].q) && rows[0].q === rows[0].q.toLowerCase() && Object.keys(rows[0]).sort().join() === 'day,n,near,q'))
  fails.push(`gap stored scrubbed and counted, nothing else: ${JSON.stringify(rows)}`);
if ((await post({q: 'hi'}, {DB})).status !== 400) fails.push('a question of one word is refused');
if ((await post({q: 'what is a zorbulon', near: 'not an id!'}, {DB})).status !== 200 || db.prepare("SELECT COUNT(*) c FROM gaps WHERE near = 'not an id!'").get().c) fails.push('a bad nearest id is dropped, not stored');
if ((await post({q: 'what is a zorbulon'}, {})).body.stored !== false) fails.push('without a database it says nothing was stored');
if (fails.length){ console.error(`api: ${fails.length} failed\n  ` + fails.join('\n  ')); process.exit(1); }
console.log('api: answers by meaning, as the site does; sent questions are scrubbed and counted (8 checks pass)');
