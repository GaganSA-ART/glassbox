// The front door's pathways, end to end at 390x844 (touch) and 1440x900.
// usage: python3 -m http.server 8766 & node tools/e2e/pathways.cjs http://localhost:8766   (uses the Playwright on the machine; opens every school topic's pathways, a minute or two)
const {chromium} = require('playwright');
const base = process.argv[2];
(async () => {
  const b = await chromium.launch(); const fails = []; const t = (ok, msg) => { console.log((ok ? 'ok  ' : 'FAIL') + ' ' + msg); if (!ok) fails.push(msg); };
  for (const [label, opts] of [['390', {viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true}], ['1440', {viewport: {width: 1440, height: 900}}]]){
    const ctx = await b.newContext(opts); await ctx.route(u => !u.href.startsWith(base), r => r.abort());
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(base + '/'); await p.waitForTimeout(2200);
    const home = await p.evaluate(() => ({h1: document.querySelector('.dvhero h1').textContent, example: !!document.querySelector('.pwhost.example .pw'),
      tab: [...document.querySelectorAll('.tabs a.on')].map(a => a.textContent).join(), sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth}));
    t(home.h1 === 'Bring your curiosity.' && home.example && home.tab === 'Fly', `${label} front door asks for curiosity and opens an example (${home.tab})`);
    t(home.sw <= home.cw + 1, `${label} no sideways scroll on the front door`);
    // typing a topic opens its pathways right there
    await p.fill('.dvsearch input', 'photosynthesis'); await p.press('.dvsearch input', 'Enter'); await p.waitForTimeout(1200);
    const ph = await p.evaluate(() => ({hash: location.hash, h2: document.querySelector('.pwsrc h2').textContent, example: !!document.querySelector('.pwhost.example'),
      groups: [...document.querySelectorAll('.pwg')].map(g => g.dataset.g).join(), rows: [...document.querySelectorAll('.pwrow')].filter(x => x.offsetParent).length, paths: document.querySelectorAll('.pwfan path').length}));
    t(ph.hash === '#from/photosynthesis' && ph.h2 === 'Photosynthesis' && !ph.example, `${label} search opens the pathways in place (${ph.hash})`);
    t(ph.groups === 'ai,subj,world', `${label} into AI, across subjects and out into the world (${ph.groups})`);
    t(ph.rows >= 8 && ph.paths === ph.rows, `${label} a curve for every pathway (${ph.paths} of ${ph.rows})`);
    // one tap opens a whole pathway, with the reason for every link
    await p.click('.pwg[data-g=ai] .pwrow:first-child .pwr'); await p.waitForTimeout(400);
    const st = await p.evaluate(() => { const li = document.querySelector('.pwg[data-g=ai] .pwrow'), r = li.querySelector('.pwsteps').getBoundingClientRect();
      return {open: li.classList.contains('open'), stops: li.querySelectorAll('.pwstop').length, links: li.querySelectorAll('.pwlink').length, whys: li.querySelectorAll('.pwlink p').length, h: r.height,
        paths: document.querySelectorAll('.pwfan path').length}; });
    t(st.open && st.stops >= 2 && st.links === st.stops - 1 && st.whys === st.links && st.h > 100, `${label} a pathway opens in place, every link with its reason ${JSON.stringify(st)}`);
    await p.click('.pwmore'); await p.waitForTimeout(300);
    t(await p.evaluate(() => [...document.querySelectorAll('.pwrow')].filter(x => x.offsetParent).length) > ph.rows, `${label} more pathways on request`);
    // a step leads on to its own pathways
    await p.click('.pwtry[href="#from/ma-fractions"]'); await p.waitForTimeout(1000);
    await p.click('.pwg[data-g=subj] .pwrow:first-child .pwr'); await p.waitForTimeout(300);
    await p.click('.pwg[data-g=subj] .pwrow:first-child .pwact .btn.p'); await p.waitForTimeout(1000);
    const hop = await p.evaluate(() => ({hash: location.hash, h2: document.querySelector('.pwsrc h2').textContent}));
    t(hop.hash === '#from/mu-notation' && hop.h2 === 'Musical notation', `${label} pathways from a step (${hop.hash})`);
    await p.goBack(); await p.waitForTimeout(800);
    t(await p.evaluate(() => location.hash === '#from/ma-fractions' && document.querySelector('.pwsrc h2').textContent === 'Fractions'), `${label} back returns to the last pathways`);
    await p.goto(base + '/#from/nothing-here'); await p.waitForTimeout(1200);
    t(await p.evaluate(() => location.hash === ''), `${label} an unknown topic lands on the front door`);
    t(!errs.length, `${label} no page errors ${errs.join(' | ')}`);
    await ctx.close();
  }
  // every school topic, and every landmark idea, has somewhere to go (without the 3D map behind, which only slows this down)
  const b2 = await chromium.launch({args: ['--disable-3d-apis']});
  const ctx = await b2.newContext({viewport: {width: 1440, height: 900}}); await ctx.route(u => !u.href.startsWith(base), r => r.abort());
  const p = await ctx.newPage(); await p.goto(base + '/'); await p.waitForTimeout(1500);
  const keys = await p.evaluate(() => [...window.GBO.WORLD.concepts.map(c => c.id), ...window.GBO.SCHOOL.LANDMARKS.map(l => l.id)]);
  const thin = [];
  for (const k of keys){
    await p.evaluate(k => { location.hash = '#from/' + k; }, k); await p.waitForTimeout(60);
    const r = await p.evaluate(() => ({g: [...document.querySelectorAll('.pwg')].map(g => g.dataset.g)}));
    if (r.g.length < 2) thin.push(k + ':' + r.g.join('+'));
  }
  await b2.close();
  t(thin.length <= 3, `${keys.length} topics and landmarks open at least two kinds of pathway (${thin.length} thin: ${thin.join(', ')})`);
  await b.close();
  console.log(fails.length ? `${fails.length} failed` : 'all pass'); process.exit(fails.length ? 1 : 0);
})();
