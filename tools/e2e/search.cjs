// Search boxes: a name inside a longer search must not win on one word ("unity" is not "roots of unity").
// usage: python3 -m http.server 8766 & node tools/e2e/search.cjs http://localhost:8766   (uses the Playwright on the machine)
const {chromium} = require('playwright');
const base = process.argv[2];
/* [what is typed, an id that must come first (or null for none), ids that must not appear anywhere] */
const CASES = [
  ['roots of unity', 'ma-complex', ['ar-composition']],
  ['cell phone', null, ['bi-cells']],
  ['eye of a storm', null, ['bi-eye']],
  ['energy in physics', 'ph-energy', []],
  ['cells in biology', 'bi-cells', []],
  ['laws of indices', 'ma-exponentials', ['tk-rules']],
  ['power of a test', 'power', ['ph-power']],
  ['vectors', null, []],
];
(async () => {
  const b = await chromium.launch(); const fails = []; const t = (ok, msg) => { console.log((ok ? 'ok  ' : 'FAIL') + ' ' + msg); if (!ok) fails.push(msg); };
  const ctx = await b.newContext({viewport: {width: 1440, height: 900}}); await ctx.route(u => !u.href.startsWith(base), r => r.abort());
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  for (const [box, url, input, rows] of [['Fly', '/', '.dvsearch input', '#dvRes li'], ['Subjects', '/#atlas', '.afind input', '#afindRes li:not(.ask)']]){
    await p.goto(base + url); await p.waitForTimeout(2000);
    for (const [q, first, never] of CASES){
      await p.fill(input, ''); await p.fill(input, q); await p.waitForTimeout(400);
      /* Read each suggestion's id from its button, in the order shown. */
      const ids = box === 'Fly'
        ? await p.$$eval(rows, ls => ls.map(l => { const b = l.querySelector('[data-dive]'); return b ? b.dataset.dive : null; }).filter(Boolean))
        : await p.$$eval(rows, ls => ls.map(l => { const b = l.querySelector('[data-id]'); return b ? b.dataset.id : null; }).filter(Boolean));
      if (first) t(ids[0] === first, `${box}: “${q}” puts ${first} first (${ids.slice(0, 3).join(', ') || 'nothing'})`);
      never.forEach(n => t(!ids.includes(n), `${box}: “${q}” does not offer ${n} (${ids.slice(0, 3).join(', ') || 'nothing'})`));
    }
  }
  t(!errs.length, `no page errors ${errs.join(' | ')}`);
  await b.close(); console.log(fails.length ? `${fails.length} FAILED` : 'all pass'); process.exit(fails.length ? 1 : 0);
})();
