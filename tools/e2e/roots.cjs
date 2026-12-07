// Down to the roots and the Neighbourhood map, end to end at 390x844 (touch) and 1440x900.
// usage: python3 -m http.server 8766 & node tools/e2e/roots.cjs http://localhost:8766   (uses the Playwright on the machine)
const {chromium} = require('playwright');
const base = process.argv[2];
(async () => {
  const b = await chromium.launch(); const fails = []; const t = (ok, msg) => { console.log((ok ? 'ok  ' : 'FAIL') + ' ' + msg); if (!ok) fails.push(msg); };
  for (const [label, opts] of [['390', {viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true}], ['1440', {viewport: {width: 1440, height: 900}}]]){
    const ctx = await b.newContext(opts); await ctx.route(u => !u.href.startsWith(base), r => r.abort());
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    const wide = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    // 1. the roots page
    await p.goto(base + '/#roots/attention'); await p.waitForTimeout(2500);
    const r = await p.evaluate(() => ({hash: location.hash, view: document.body.dataset.view, top: !!document.querySelector('.rn.top'), layers: document.querySelectorAll('.rlayer').length,
      nodes: document.querySelectorAll('.rn').length, lines: document.querySelectorAll('.rlines path').length, school: document.querySelectorAll('.rsch').length, title: document.title}));
    t(r.hash === '#roots/attention' && r.view === 'roots', `${label} #roots/attention stays on the roots page (${r.hash}, ${r.view})`);
    t(r.top && r.layers >= 3 && r.nodes >= 10, `${label} trench drawn: ${r.layers} layers, ${r.nodes} ideas`);
    t(r.nodes > 0 && r.lines >= r.nodes - 1, `${label} every idea is joined by lines (${r.lines})`);
    t(r.school >= 1, `${label} school layer at the bottom (${r.school} topics)`);
    t(await wide() <= 0, `${label} roots page has no sideways scroll`);
    // 2. tap an idea in the trench
    const n = p.locator('.rn:not(.top)').first(); await n.scrollIntoViewIfNeeded({timeout: 3000}).catch(() => {}); await n.click({timeout: 3000}).catch(() => {}); await p.waitForTimeout(400);
    const s = await p.evaluate(() => { const sh = document.querySelector('#rSheet'); return {open: !!sh && !sh.hidden, read: !!sh && !!sh.querySelector('a[href^="#idea/"]'), lit: document.querySelectorAll('.rn.lit').length}; });
    t(s.open && s.read && s.lit >= 1, `${label} tapping an idea opens its sheet and lights its roots (${s.lit} lit)`);
    // 3. the walk
    await p.goto(base + '/#roots/attention/walk'); await p.waitForTimeout(2000);
    const w1 = await p.evaluate(() => ({step: (document.querySelector('.rwalkv header span') || {}).textContent, mini: !!document.querySelector('.rmini svg circle.now')}));
    t(/^1 of \d+$/.test(w1.step || '') && w1.mini, `${label} walk starts at the bottom with its mini map (${w1.step})`);
    await p.click('.rwalkv footer [data-w="1"]', {timeout: 3000}).catch(() => {}); await p.waitForTimeout(400);
    const w2 = await p.evaluate(() => (document.querySelector('.rwalkv header span') || {}).textContent);
    t(/^2 of /.test(w2 || ''), `${label} Next climbs one step (${w2})`);
    await p.waitForSelector('.rfig svg', {timeout: 8000}).then(() => t(true, `${label} walk shows the step's figure`)).catch(() => t(false, `${label} walk shows the step's figure`));
    t(await wide() <= 0, `${label} walk has no sideways scroll`);
    // 4. the way in from an idea page, and back
    await p.goto(base + '/#idea/attention'); await p.waitForTimeout(2500);
    t(await p.$('a[href="#roots/attention"]') !== null, `${label} idea page links down to the roots`);
    // 5. the neighbourhood map on the idea page
    // the map now lives in "Where it sits" (.sits .sdia), with its names as links beside the drawing (was .nbh svg with links inside it)
    const nb = await p.evaluate(() => { const s = [...document.querySelectorAll('.sits .sdia')].find(x => x.checkVisibility()); if (!s) return null; const r = s.getBoundingClientRect(); return {h: Math.round(r.height), w: Math.round(r.width), vis: s.checkVisibility(), links: s.querySelectorAll('a').length}; });
    t(nb && nb.vis && nb.h > 80 && nb.w <= (label === '390' ? 390 : 1440) && nb.links >= 2, `${label} Neighbourhood map shows on the idea page ${JSON.stringify(nb)}`);
    t(await wide() <= 0, `${label} idea page has no sideways scroll`);
    // 5b. reading idea pages must not change how many ideas one rests on (the roots page counts them)
    const anc = await p.evaluate(async () => { const ids = ['attention', 'gradient-descent', 'transformer', 'softmax'], before = ids.map(i => GBG.ancestors(i).size);
      for (const i of ids){ location.hash = '#idea/' + i; await new Promise(r => setTimeout(r, 700)); }
      return {before, after: ids.map(i => GBG.ancestors(i).size), self: ids.filter(i => GBG.ancestors(i).has(i))}; });
    t(JSON.stringify(anc.before) === JSON.stringify(anc.after) && !anc.self.length, `${label} ancestor counts stay put after reading idea pages ${JSON.stringify(anc)}`);
    // 6. an unknown idea still lands somewhere sensible
    await p.goto(base + '/#roots/no-such-idea'); await p.waitForTimeout(1500);
    t(await p.evaluate(() => location.hash) !== '#roots/no-such-idea' || await p.evaluate(() => document.body.dataset.view) !== 'roots', `${label} unknown idea leaves the roots page`);
    t(!errs.length, `${label} no page errors ${errs.join(' | ')}`);
    await ctx.close();
  }
  await b.close(); console.log(fails.length ? `${fails.length} FAILED` : 'all pass'); process.exit(fails.length ? 1 : 0);
})();
