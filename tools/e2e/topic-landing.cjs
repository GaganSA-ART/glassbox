// A school topic should fly to the AI idea that is named like it, not to whichever linked idea opens the most.
// usage: python3 -m http.server 8766 & node tools/e2e/topic-landing.cjs http://localhost:8766
const {chromium} = require('playwright');
const base = process.argv[2];
const WANT = {                       // school topic -> the idea title Fly should land on
  'ch-periodic-table': 'The periodic table of the elements',
  'ph-radioactivity': 'Radioactive decay and half-life',
  'ch-ph': 'Acids, alkalis and pH',
  'ec-interest': 'Compound interest',
  'ph-speed': 'Speed and velocity',
  'ma-normal': 'The normal distribution',
  'bi-eye': 'The eye',
  'ma-fractions': 'Probability'       // no idea is named like it: the strongest link still wins, as before
};
(async () => {
  const b = await chromium.launch(); const fails = [];
  const ctx = await b.newContext({viewport: {width: 1440, height: 900}}); await ctx.route(u => !u.href.startsWith(base), r => r.abort());
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  for (const [topic, title] of Object.entries(WANT)){
    await p.goto(base + '/#dive/' + topic);
    let got = null; for (let k = 0; k < 40; k++){ await p.waitForTimeout(150); got = await p.evaluate(() => { const e = document.querySelector('.dvlocal .lme b'); return e && e.textContent; }); if (got) break; }
    const ok = got === title; console.log((ok ? 'ok  ' : 'FAIL') + ` ${topic} flies to "${got}"` + (ok ? '' : `, expected "${title}"`)); if (!ok) fails.push(topic);
  }
  if (errs.length){ console.log('FAIL page errors: ' + errs.join(' | ')); fails.push('errors'); }
  await b.close(); console.log(fails.length ? 'FAILED ' + fails.length : 'all pass'); process.exit(fails.length ? 1 : 0);
})();
