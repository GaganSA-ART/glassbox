// One reading view: the walk up an idea's roots reads each idea in full, in place, end to end at
// 390x844 (touch) and 1440x900. usage: python3 -m http.server 8766 & node tools/e2e/reading.cjs http://localhost:8766
const {chromium} = require('playwright');
const base = process.argv[2];
(async () => {
  const b = await chromium.launch(); const fails = []; const t = (ok, msg) => { console.log((ok ? 'ok  ' : 'FAIL') + ' ' + msg); if (!ok) fails.push(msg); };
  for (const [label, opts] of [['390', {viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true}], ['1440', {viewport: {width: 1440, height: 900}}]]){
    const ctx = await b.newContext(opts); await ctx.route(u => !u.href.startsWith(base), r => r.abort());
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    const H = opts.viewport.height;
    await p.goto(base + '/#roots/attention/walk'); await p.waitForTimeout(2200);
    const s1 = await p.evaluate(() => ({count: (document.querySelector('.rcount') || {}).textContent, lens: !!document.querySelector('.rwalkv .lens .lstep'), text: (document.querySelector('.rwalkv .depth .prose') || {}).textContent || '',
      readFull: [...document.querySelectorAll('.rwalkv a')].some(a => /Read it in full/.test(a.textContent)), next: (document.querySelector('.rwbar a.btn.p') || {}).getAttribute?.('href')}));
    t(/^1 of \d+$/.test(s1.count || ''), `${label} the walk opens at step 1 (${s1.count})`);
    t(s1.lens && s1.text.length > 200, `${label} the step reads the idea in full, in place (${s1.text.length} characters, depth bar ${s1.lens})`);
    t(!s1.readFull, `${label} there is no "Read it in full" to leave the walk for`);
    t(s1.next === '#roots/attention/walk/2', `${label} Next goes to step 2 by address (${s1.next})`);
    // the bar stays in reach while reading
    await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight / 2)); await p.waitForTimeout(400);
    const bar = await p.evaluate(() => { const r = document.querySelector('.rwbar').getBoundingClientRect(), nx = document.querySelector('.rwbar a.btn.p').getBoundingClientRect(); return {top: Math.round(r.top), bottom: Math.round(r.bottom), h: Math.round(r.height), btn: Math.round(nx.height)}; });
    t(bar.bottom <= H + 1 && bar.bottom >= H - 2 && bar.h >= 60 && bar.btn >= 44, `${label} Back and Next stay pinned at the bottom while reading ${JSON.stringify(bar)}`);
    const lens = await p.evaluate(() => { const l = document.querySelector('.rwalkv .lens'); const r = l.getBoundingClientRect(); return {top: Math.round(r.top), strip: !!l.querySelector('.rstrp i.now')}; });
    t(lens.top >= 50 && lens.top <= 60 && lens.strip, `${label} the depth bar, with the walk's progress, stays pinned at the top ${JSON.stringify(lens)}`);
    // change depth, then step: the depth carries on, the new step starts at the top
    await p.click('.rwalkv .lstep[data-d="3"]'); await p.waitForTimeout(400);
    await p.click('.rwbar a.btn.p'); await p.waitForTimeout(1500);
    const s2 = await p.evaluate(() => ({hash: location.hash, count: document.querySelector('.rcount').textContent, on: (document.querySelector('.rwalkv .lstep.on') || {dataset: {}}).dataset.d, y: Math.round(scrollY)}));
    t(s2.hash === '#roots/attention/walk/2' && /^2 of/.test(s2.count), `${label} Next climbs one step (${s2.hash}, ${s2.count})`);
    t(s2.on === '3', `${label} the depth you chose carries on to the next step (depth ${s2.on})`);
    t(s2.y === 0, `${label} the next step starts at its top (scrollY ${s2.y})`);
    await p.goBack(); await p.waitForTimeout(1200);
    t(await p.evaluate(() => /^1 of/.test(document.querySelector('.rcount').textContent)), `${label} the browser's Back goes back one step`);
    // a step opened straight from its address, and the last step
    const n = await p.evaluate(() => +document.querySelector('.rcount').textContent.split(' of ')[1]);
    await p.goto(base + `/#roots/attention/walk/${n}`); await p.waitForTimeout(2200);
    const last = await p.evaluate(() => ({h1: document.querySelector('.rwhead h1').textContent.trim(), done: (document.querySelector('.rwbar a.btn.p') || {}).getAttribute?.('href')}));
    t(last.h1 === 'Attention' && last.done === '#idea/attention', `${label} the last step is the idea itself, and Done opens its page ${JSON.stringify(last)}`);
    if (label === '1440'){ await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(1200); t(await p.evaluate(() => location.hash) === `#roots/attention/walk/${n - 1}`, `${label} the left arrow key steps back`); }
    t(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, `${label} no sideways scroll`);
    t(!errs.length, `${label} no page errors ${errs.join(' | ')}`);
    await ctx.close();
  }
  await b.close(); console.log(fails.length ? `${fails.length} FAILED` : 'all pass'); process.exit(fails.length ? 1 : 0);
})();
