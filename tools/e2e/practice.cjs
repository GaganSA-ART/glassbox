// Practice, end to end at 390x844 (touch) and 1440x900: add ideas from their pages, answer a day's set,
// come back on later days, remove an idea. The clock is fixed so "tomorrow" can be tested.
// usage: node tools/e2e/practice.cjs [base url]   (with no url it serves the repo itself, then stops)
const {chromium} = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const TYPES = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml'};
const serve = () => new Promise(ok => { const s = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u);
  if (!f.startsWith(ROOT)){ r.writeHead(403); r.end(); return; }
  fs.readFile(f, (e, d) => { if (e){ r.writeHead(404); r.end(); return; } r.writeHead(200, {'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream'}); r.end(d); }); });
  s.listen(0, () => ok(s)); });
const DAY = 864e5, T0 = new Date('2026-12-07T09:30:00');
(async () => {
  const srv = process.argv[2] ? null : await serve();
  const base = process.argv[2] || `http://localhost:${srv.address().port}`;
  const shots = process.argv[3] || null;
  const b = await chromium.launch(); const fails = []; const t = (ok, msg) => { console.log((ok ? 'ok  ' : 'FAIL') + ' ' + msg); if (!ok) fails.push(msg); };
  for (const [label, opts] of [['390', {viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true}], ['1440', {viewport: {width: 1440, height: 900}}]]){
    const ctx = await b.newContext(opts); await ctx.route(u => !u.href.startsWith(base), r => r.abort());
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.clock.setFixedTime(T0);
    const wide = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    const stored = () => p.evaluate(() => (JSON.parse(localStorage.getItem('glassbox.v2') || '{}').practice) || null);
    // a fresh load each time, as on another day
    const go = async (hash, wait = 1800) => { await p.goto('about:blank'); await p.goto(base + '/' + hash); await p.waitForTimeout(wait); };
    const stat = () => p.evaluate(() => [...document.querySelectorAll('.pstats div')].map(d => d.innerText.replace(/\s+/g, ' ').trim()));
    const tap = async sel => { const el = p.locator(sel).first(); await el.scrollIntoViewIfNeeded({timeout: 3000}).catch(() => {}); await el.click({timeout: 3000}); await p.waitForTimeout(250); };

    // 1. Nothing yet
    await go('#practice');
    const e1 = await p.evaluate(() => ({view: document.body.dataset.view, tab: !!document.querySelector('.tabs a.on[data-v=practice]'), empty: !!document.querySelector('.pempty'), title: document.title}));
    t(e1.view === 'practice' && e1.tab && e1.empty, `${label} #practice opens, its tab is lit, and says there is nothing yet ${JSON.stringify(e1)}`);
    t(await wide() <= 0, `${label} empty Practice has no sideways scroll`);

    // 2. Add two ideas from their pages, at depth 2 and at depth 3
    await go('#idea/backprop/2', 2500);
    const bar = await p.evaluate(() => { const b = document.querySelector('.pracbar'); return b && {text: b.textContent.replace(/\s+/g, ' '), vis: b.checkVisibility()}; });
    t(bar && bar.vis && /Practise this idea/.test(bar.text) && /2 check questions, depth 1 to 2/.test(bar.text), `${label} idea page offers Practise for its 2 questions ${bar && bar.text.slice(0, 90)}`);
    await tap('.pracbar [data-p=add]');
    let s = await stored();
    t(s && JSON.stringify(Object.keys(s.cards).sort()) === '["backprop:1","backprop:2"]', `${label} Practise saves backprop:1 and backprop:2 in this browser`);
    const on = await p.evaluate(() => ({bar: (document.querySelector('.pracbar.on') || {}).textContent, dot: document.querySelector('.tabs a[data-v=practice]').classList.contains('due')}));
    t(/In your practice/.test(on.bar || '') && /2 due today/.test(on.bar || '') && on.dot, `${label} the bar turns to "In your practice · 2 due today" and the tab shows a dot`);
    t(await wide() <= 0, `${label} idea page with the practice bar has no sideways scroll`);
    await go('#idea/backprop/4', 2500);
    t(/Add depth 3 to 4/.test(await p.evaluate(() => (document.querySelector('.pracbar') || {}).textContent || '')), `${label} reading deeper offers to add depths 3 to 4`);
    await go('#idea/softmax/3', 2500);
    await tap('.pracbar [data-p=add]');
    s = await stored();
    t(Object.keys(s.cards).length === 5, `${label} a second idea at depth 3 adds 3 more questions (${Object.keys(s.cards).length} in all)`);

    // 3. Today's set
    await go('#practice');
    t(/^5 due today/.test((await stat())[0] || ''), `${label} Practice shows 5 due today ${JSON.stringify(await stat())}`);
    t(await p.evaluate(() => document.querySelectorAll('.plist li').length) === 2, `${label} both ideas are listed`);
    t(await wide() <= 0, `${label} Practice with cards has no sideways scroll`);
    if (shots && label === '1440') await p.screenshot({path: path.join(shots, 'practice-1440.png')});
    await tap('#v-practice [data-go]'); await p.waitForTimeout(1200);
    const answer = async right => p.evaluate(r => { const k = document.querySelector('.pfrom a').getAttribute('href').split('/'); const q = GBO.byId[k[1]].d[+k[2]].check;
      const bs = [...document.querySelectorAll('#v-practice .opt')]; const btn = bs.find(x => (+x.dataset.o === q.a) === r); btn.click();
      return {shown: bs.map(x => +x.dataset.o).join(''), pos: bs.indexOf(bs.find(x => +x.dataset.o === q.a)), move: (document.querySelector('.pmove span:last-child') || {}).textContent}; }, right);
    const seen = [];
    for (let i = 0; i < 5; i++){
      const c = await p.evaluate(() => document.querySelector('.pcount') && document.querySelector('.pcount').textContent);
      if (i === 0) t(c === '1 of 5', `${label} the set starts at 1 of 5 (${c})`);
      if (shots && label === '390' && i === 1){ const r = await answer(false); seen.push(r); await p.waitForTimeout(800); await p.screenshot({path: path.join(shots, 'practice-390-answer.png')}); }
      else if (shots && label === '1440' && i === 0){ seen.push(await answer(true)); await p.waitForTimeout(800); await p.screenshot({path: path.join(shots, 'practice-1440-answer.png')}); }
      else seen.push(await answer(i !== 1));
      await p.waitForTimeout(150);
      if (i === 0) t(/^Up to box 2\. Back on /.test(seen[0].move || ''), `${label} a right answer says where the card goes: "${seen[0].move}"`);
      if (i === 1) t(seen[1].move === 'Stays in box 1. Back tomorrow.', `${label} a wrong answer keeps a new card in box 1 for tomorrow: "${seen[1].move}"`);
      await tap('#v-practice .pnext');
    }
    t(seen.some(x => x.shown !== [...x.shown].sort().join('')), `${label} options are shuffled (${seen.map(x => x.shown).join(' ')})`);
    const sum = await p.evaluate(() => (document.querySelector('.psum h1') || {}).textContent);
    t(sum === '4 of 5 right.', `${label} the summary is honest: "${sum}"`);
    await tap('#v-practice [data-back]');
    const st1 = await stat();
    t(/^0 due today/.test(st1[0]) && /^1 day in a row/.test(st1[2]) && !!(await p.$('.pdone')), `${label} afterwards: nothing due, a 1-day streak ${JSON.stringify(st1)}`);
    t(await p.evaluate(() => !document.querySelector('.tabs a[data-v=practice]').classList.contains('due')), `${label} the tab dot goes once nothing is due`);

    // 4. Tomorrow and the day after
    await p.clock.setFixedTime(new Date(T0.getTime() + DAY)); await go('#practice');
    const st2 = await stat();
    t(/^1 due today/.test(st2[0]) && /^1 day in a row/.test(st2[2]), `${label} tomorrow: the missed one is back and the streak stands ${JSON.stringify(st2)}`);
    await tap('#v-practice [data-go]'); await p.waitForTimeout(1000); await answer(true); await tap('#v-practice .pnext');
    await tap('#v-practice [data-back]');
    t(/^2 days in a row/.test((await stat())[2] || ''), `${label} practising tomorrow makes it 2 days in a row`);
    await p.clock.setFixedTime(new Date(T0.getTime() + 2 * DAY)); await go('#practice');
    t(/^4 due today/.test((await stat())[0] || ''), `${label} two days on, the four answered right on day one are due ${JSON.stringify(await stat())}`);
    await p.clock.setFixedTime(new Date(T0.getTime() + 4 * DAY)); await go('#practice');
    t(/^0 days in a row/.test((await stat())[2] || ''), `${label} missing a day with questions due ends the streak ${JSON.stringify(await stat())}`);

    // 5. Remove an idea
    await tap('#v-practice [data-rm="softmax"]');
    s = await stored();
    t(!Object.keys(s.cards).some(k => k.startsWith('softmax:')) && Object.keys(s.gone).filter(k => k.startsWith('softmax:')).length === 3, `${label} removing an idea drops its questions and notes when`);
    t(await p.evaluate(() => document.querySelectorAll('.plist li').length) === 1, `${label} one idea left in the list`);
    t(!errs.length, `${label} no page errors ${errs.join(' | ')}`);
    await ctx.close();
  }
  await b.close(); if (srv) srv.close();
  console.log(fails.length ? `${fails.length} FAILED` : 'all pass'); process.exit(fails.length ? 1 : 0);
})();
