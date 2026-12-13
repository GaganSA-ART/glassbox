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
if (fails.length){ console.error(`api: ${fails.length} failed\n  ` + fails.join('\n  ')); process.exit(1); }
console.log('api: answers by meaning, as the site does (4 checks pass)');
