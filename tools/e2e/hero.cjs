// The frosted idea hero, end to end at 390x844 (touch) and 1440x900.
// usage: python3 -m http.server 8766 & node tools/e2e/hero.cjs http://localhost:8766   (uses the Playwright on the machine; opens all 1,560 idea pages, a few minutes)
const {chromium} = require('playwright');
const base = process.argv[2];
(async () => {
  const b = await chromium.launch(); const fails = []; const t = (ok, msg) => { console.log((ok ? 'ok  ' : 'FAIL') + ' ' + msg); if (!ok) fails.push(msg); };
  for (const [label, opts] of [['390', {viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true}], ['1440', {viewport: {width: 1440, height: 900}}]]){
    const ctx = await b.newContext(opts); await ctx.route(u => !u.href.startsWith(base), r => r.abort());
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    const reqs = []; p.on('request', q => reqs.push(q.url()));
    await p.goto(base + '/#idea/attention'); await p.waitForTimeout(2500);
    const h = await p.evaluate(() => {
      const hero = document.querySelector('.chero'), f = hero && hero.querySelector('svg.hfield'), h1 = hero && hero.querySelector('h1');
      const turn = hero && hero.querySelector('a.htag[href^="#genome/"]');
      return {hero: !!hero, dots: f ? f.querySelectorAll('circle.hn').length : 0, hidden: f && f.getAttribute('aria-hidden'),
        h1: h1 && h1.textContent, size: h1 && parseFloat(getComputedStyle(h1).fontSize), sentence: !!(hero && hero.querySelector('.hsay')),
        draft: !!(hero && hero.querySelector('.hdraft')), question: !!(hero && hero.querySelector('.chook')), turn: turn && turn.getAttribute('href'),
        anim: f && getComputedStyle(f).animationName, step: hero && (hero.querySelector('.hstep') || {}).textContent};
    });
    t(h.hero && h.dots === 10 && h.hidden === 'true', `${label} hero with a field of Attention's 4 + 6 neighbours (${h.dots} dots, aria-hidden ${h.hidden})`);
    t(h.h1 === 'Attention' && h.size >= (label === '390' ? 64 : 90), `${label} large title (${h.size}px)`);
    t(h.sentence && h.draft && h.question, `${label} sentence, draft label and question all in the hero`);
    t(h.turn === '#genome/t5' && /420/.test(h.step || ''), `${label} turn tag links to its turn (${h.turn}), place in reading order shown (${h.step})`);
    t(h.anim === 'gb-drift', `${label} the field drifts when motion is allowed (${h.anim})`);
    // tap targets for the tags
    const tap = await p.evaluate(() => [...document.querySelectorAll('.chero a')].map(a => { const r = a.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const hit = (x, y) => { const e = document.elementFromPoint(x, y); return e && (e === a || a.contains(e)); };
      let up = 0, dn = 0; while (up < 30 && hit(cx, cy - up - 1)) up++; while (dn < 30 && hit(cx, cy + dn + 1)) dn++; return up + dn + 1; }));
    if (label === '390') t(tap.length && tap.every(x => x >= 44), `390 hero links are at least 44px tall to tap (${tap.join(', ')})`);
    // the field pauses once the hero has scrolled away, and the depth bar still sticks
    await p.evaluate(() => scrollTo({top: 1400, behavior: 'instant'})); await p.waitForTimeout(600);
    const off = await p.evaluate(() => { const f = document.querySelector('svg.hfield'), l = document.querySelector('#rdhead'); return {paused: f ? getComputedStyle(f).animationPlayState : 'missing', stuck: !!l && Math.abs(l.getBoundingClientRect().top) < 2 && document.body.classList.contains('rdstuck')}; });   // the depth bar is now #rdhead, stuck at the top while the site bar steps aside (was .lens.stuck)
    t(off.paused === 'paused' && off.stuck, `${label} field pauses off screen (${off.paused}); depth bar still sticks (${off.stuck})`);
    t(!reqs.some(u => /hero|field/i.test(u)), `${label} no extra files fetched for the hero`);
    t(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, `${label} no sideways scroll`);
    // every title fits: open every idea page the way a reader would, and measure the title
    const fit = await p.evaluate(async () => { const bad = []; let min = 1e9, n = 0;
      for (const c of GBO.concepts){ location.hash = '#idea/' + c.id;
        let h1 = null; for (let k = 0; k < 200; k++){ h1 = document.querySelector('.view.on .chero h1'); if (h1 && h1.textContent === c.t) break; await new Promise(r => setTimeout(r, 10)); }
        if (!h1 || h1.textContent !== c.t){ bad.push(c.id + ' did not render'); continue; }
        n++; const r = h1.getBoundingClientRect(), s = parseFloat(getComputedStyle(h1).fontSize); min = Math.min(min, s);
        if (h1.scrollWidth > h1.clientWidth + 1 || r.right > innerWidth) bad.push(c.t + ' ' + Math.round(s) + 'px'); }
      return {bad: bad.slice(0, 8), n: bad.length, seen: n, all: GBO.concepts.length, min: Math.round(min)}; });
    t(!fit.n && fit.seen === fit.all, `${label} all ${fit.seen} idea titles fit without overflow (smallest ${fit.min}px) ${fit.n ? JSON.stringify(fit.bad) : ''}`);
    // a starting point (nothing before it) and an idea from another field still render
    for (const id of ['information', 'entropy-physics']){
      await p.goto(base + '/#idea/' + id); await p.waitForTimeout(1500);
      const ok = await p.evaluate(() => !!document.querySelector('.chero h1') && document.documentElement.scrollWidth <= innerWidth);
      t(ok, `${label} ${id} renders its hero`);
    }
    t(!errs.length, `${label} no page errors ${errs.join(' | ')}`);
    await ctx.close();
  }
  // reduced motion: the field is still there, and still
  { const ctx = await b.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true, reducedMotion: 'reduce'}); await ctx.route(u => !u.href.startsWith(base), r => r.abort());
    const p = await ctx.newPage(); await p.goto(base + '/#idea/attention'); await p.waitForTimeout(2000);
    const a = await p.evaluate(() => { const f = document.querySelector('svg.hfield'); return f ? getComputedStyle(f).animationName : 'missing'; });
    t(a === 'none', `reduced motion: field present and still (${a})`); await ctx.close(); }
  await b.close(); console.log(fails.length ? `${fails.length} FAILED` : 'all pass'); process.exit(fails.length ? 1 : 0);
})();
