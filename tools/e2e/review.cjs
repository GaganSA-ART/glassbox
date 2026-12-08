// "Review this" and the How glassbox is checked page, end to end at 390x844 (touch) and 1440x900.
// usage: node tools/e2e/review.cjs [base url]   With no url it serves the repository itself on a free port.
// Screenshots go to the folder in $SHOTS, if set.
const {chromium} = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const TYPES = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2'};
function serve(){ return new Promise(res => { const s = http.createServer((q, r) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()){ r.writeHead(404); return r.end(); }
  r.writeHead(200, {'content-type': TYPES[path.extname(p)] || 'application/octet-stream'}); fs.createReadStream(p).pipe(r);
}).listen(0, () => res(s)); }); }

(async () => {
  let server = null, base = process.argv[2];
  if (!base){ server = await serve(); base = `http://localhost:${server.address().port}`; }
  const shots = process.env.SHOTS;
  const b = await chromium.launch(); const fails = []; const t = (ok, msg) => { console.log((ok ? 'ok  ' : 'FAIL') + ' ' + msg); if (!ok) fails.push(msg); };
  const tall = (p, sel) => p.evaluate(sel => [...document.querySelectorAll(sel)].filter(a => a.offsetParent).map(a => { const r = a.getBoundingClientRect(), cx = r.left + Math.min(r.width / 2, 20), cy = r.top + r.height / 2;
    const hit = (x, y) => { const e = document.elementFromPoint(x, y); return e && (e === a || a.contains(e)); };
    let up = 0, dn = 0; while (up < 30 && hit(cx, cy - up - 1)) up++; while (dn < 30 && hit(cx, cy + dn + 1)) dn++; return up + dn + 1; }), sel);
  for (const [label, opts] of [['390', {viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true, deviceScaleFactor: 2}], ['1440', {viewport: {width: 1440, height: 900}, deviceScaleFactor: 2}]]){
    const ctx = await b.newContext(opts); await ctx.route(u => !u.href.startsWith(base), r => r.abort());
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));

    // 1. An idea page: the label, the link to how checking works, and Review this, filled in for the depth being read
    await p.goto(base + '/#idea/gradient-descent/2'); await p.waitForSelector('.chero .hrev'); await p.waitForTimeout(1200);
    const h = await p.evaluate(() => { const d = document.querySelector('.chero .hdraft'), a = d.querySelector('.hrev'), u = new URL(a.href);
      return {label: d.querySelector('span').textContent, how: d.querySelector('.hhow').getAttribute('href'), host: u.host, path: u.pathname, q: Object.fromEntries(u.searchParams), len: a.href.length, target: a.target}; });
    t(h.label === 'AI-assisted draft' && h.how === 'checked.html', `${label} idea page says it is a draft and links to how checking works (${h.label}, ${h.how})`);
    t(h.host === 'github.com' && h.path === '/GaganSA-ART/glassbox/issues/new' && h.q.template === 'review.yml' && h.target === '_blank', `${label} Review this opens the review form on GitHub in a new tab`);
    t(h.q.target === 'gradient-descent' && h.q.title === 'Review: Gradient descent', `${label} the form is filled in with the page id and a title (${h.q.target})`);
    t(/depth 2 of 5/.test(h.q.current) && /#idea\/gradient-descent\/2/.test(h.q.current) && /Depth 2:/.test(h.q.current), `${label} the form carries the text being read now (depth 2)`);
    t(h.len < 8000, `${label} the review address is short enough for GitHub (${h.len} characters)`);
    await p.click('.lstep[data-d="4"]'); await p.waitForTimeout(400);
    const q4 = await p.evaluate(() => new URL(document.querySelector('.chero .hrev').href).searchParams.get('current'));
    t(/depth 4 of 5/.test(q4) && /Depth 4:/.test(q4), `${label} changing depth changes what the review is about`);
    if (label === '390'){ const tp = await tall(p, '.chero a'); t(tp.length && tp.every(x => x >= 44), `390 hero links are at least 44px tall to tap (${tp.join(', ')})`); }
    t(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, `${label} idea page: no sideways scroll`);
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300);
    if (shots) await p.screenshot({path: path.join(shots, `idea-${label}.png`), clip: label === '390' ? {x: 0, y: 0, width: 390, height: 844} : {x: 0, y: 0, width: 1440, height: 900}});

    // 2. An answer: every link it rests on has its label and its own Review this
    await p.goto(base + '/#atlas/route/' + encodeURIComponent('What do I need before backprop?')); await p.waitForSelector('.aused', {timeout: 15000}); await p.waitForTimeout(800);
    await p.evaluate(() => { const d = document.querySelector('.aused'); d.open = true; d.scrollIntoView({block: 'start'}); scrollBy(0, -70); }); await p.waitForTimeout(400);
    const a = await p.evaluate(() => { const lis = [...document.querySelectorAll('.aused li')];
      return {n: lis.length, st: lis.map(li => (li.querySelector('.st') || {}).textContent), rev: lis.map(li => { const x = li.querySelector('.lrev'); return x ? Object.fromEntries(new URL(x.href).searchParams) : null; }),
        codes: lis.map(li => [...li.querySelectorAll('code')].map(c => c.textContent)), note: (document.querySelector('.aused p') || {}).textContent || ''}; });
    t(a.n > 0 && a.st.every(s => s === 'Draft'), `${label} answer: ${a.n} links, each labelled (${[...new Set(a.st)].join(', ')})`);
    t(a.rev.every((r, i) => r && r.template === 'review.yml' && r.target === `${a.codes[i][0]}/${r.target.split('/')[1]}/${a.codes[i][1]}` && /Why it holds/.test(r.current)), `${label} answer: each link's Review this names that link and carries its reason`);
    t(/drafts?/.test(a.note) && /How glassbox is checked/.test(a.note), `${label} answer: the trust note and a link to how checking works`);
    if (label === '390'){ const tp = await tall(p, '.aused .lrev'); t(tp.length && tp.every(x => x >= 44), `390 answer Review this links are at least 44px tall (${tp.slice(0, 6).join(', ')}…)`); }
    t(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, `${label} answer: no sideways scroll`);
    if (shots) await p.screenshot({path: path.join(shots, `answer-${label}.png`)});

    // 3. How glassbox is checked: counts from the site's own data
    await p.goto(base + '/checked.html'); await p.waitForTimeout(800);
    const c = await p.evaluate(() => { const g = k => document.querySelector(`[data-n="${k}"]`).textContent;
      return {lt: g('links.total'), ld: g('links.draft'), lk: g('links.checked'), pt: g('pages.total'), pd: g('pages.draft'), meta: window.GBO.META && {total: GBO.META.total, ideas: GBO.META.ideas, draft: GBO.META.counts.draft},
        people: document.querySelector('#people').textContent.trim(), bar: getComputedStyle(document.querySelector('#links .bar .d')).flexGrow}; });
    const nf = n => n.toLocaleString('en-GB');
    t(c.meta && c.lt === nf(c.meta.total) && c.ld === nf(c.meta.draft) && c.lk === '0', `${label} checked page counts links from the data (${c.lt} in all, ${c.ld} draft)`);
    t(c.meta && c.pt === nf(c.meta.ideas) && c.pd === nf(c.meta.ideas), `${label} checked page counts pages (${c.pt} in all, ${c.pd} draft)`);
    t(/No one yet/.test(c.people) && +c.bar > 0, `${label} checked page: no reviewers yet, and the bar is drawn`);
    t(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, `${label} checked page: no sideways scroll`);
    if (shots) await p.screenshot({path: path.join(shots, `checked-${label}.png`), fullPage: label === '390' ? false : true});
    t(!errs.length, `${label} no page errors${errs.length ? ': ' + errs.join(' | ') : ''}`);
    await ctx.close();
  }
  await b.close(); if (server) server.close();
  console.log(fails.length ? `\n${fails.length} FAILED` : '\nall pass'); process.exit(fails.length ? 1 : 0);
})();
