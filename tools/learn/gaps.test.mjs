/* Checks tools/learn/gaps.mjs and the worker's scrubber on a fixed set of sent questions.
   Run: node tools/learn/gaps.test.mjs */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {scrub} from '../../worker/src/app.mjs';

const here = path.dirname(fileURLToPath(import.meta.url)), fails = [];
const t = (ok, msg) => { if (!ok) fails.push(msg); };
// The scrubber, used by the worker before anything is stored
t(scrub('email me at sam@example.com about cells') === 'email me at about cells', `scrub email: "${scrub('email me at sam@example.com about cells')}"`);
t(!/\d{5}/.test(scrub('call 07700 900123 or +44 20 7946 0958 about atoms')), `scrub phone: "${scrub('call 07700 900123 or +44 20 7946 0958 about atoms')}"`);
t(!/http|www/.test(scrub('see https://example.com/x and www.example.org for maths')), 'scrub links');
t(!/SW1A/i.test(scrub('I live at SW1A 1AA what is gravity')), 'scrub UK postcodes');
t(!/@sam/.test(scrub('ask @sam_99 about vectors')), 'scrub handles');
t(scrub('When did the Battle of Hastings happen in 1066?').includes('1066'), 'years stay');
t(scrub('  lots   of   space  ') === 'lots of space', 'whitespace collapses');
t(scrub('x'.repeat(400)).length <= 200, 'capped at 200 characters');
// The weekly triage
const out = path.join(os.tmpdir(), 'gaps-test-' + process.pid + '.json');
execFileSync(process.execPath, [path.join(here, 'gaps.mjs'), path.join(here, 'fixtures/gaps.json'), '--out', out, '--date', '2026-12-06'], {stdio: 'pipe'});
const r = JSON.parse(fs.readFileSync(out, 'utf8')); fs.rmSync(out);
const text = JSON.stringify(r);
t(r.received === 15, `counts every send (${r.received})`);
t(!/sam|marys|teacher|example\.com/i.test(text), 'nothing personal or sent only once is published');
t(!/compound interest/.test(text), 'a question the map now answers well is dropped');
t(r.answeredNow >= 1, `reports how many are answered now (${r.answeredNow})`);
const mito = r.groups.find(g => /mitochondri/.test(g.question));
t(mito && mito.sends === 4 && mito.days === 2, `similar wordings are grouped and counted (${JSON.stringify(mito)})`);
t(!r.groups.some(g => /blorptangle/.test(g.question)), 'a question sent several times on one day only is held back');
t(r.heldBack >= 2, `reports how many were held back (${r.heldBack})`);
t(r.groups.every(g => g.engine && 'focus' in g.engine), 'each group says what glassbox answers today');
if (fails.length){ console.error(`gaps: ${fails.length} failed\n  ` + fails.join('\n  ')); process.exit(1); }
console.log('gaps: scrubbing and weekly triage pass (16 checks)');
