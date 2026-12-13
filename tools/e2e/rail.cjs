// The left-hand reading list on an idea page, end to end at 1440x900 (the list is hidden on narrower screens).
// An AI idea lists its turn; an idea from another field lists its own field, never "Turn 9".
// usage: python3 -m http.server 8766 & node tools/e2e/rail.cjs http://localhost:8766
const {chromium} = require('playwright');
const base = process.argv[2];
(async () => {
  const b = await chromium.launch(); const fails = []; const t = (ok, msg) => { console.log((ok ? 'ok  ' : 'FAIL') + ' ' + msg); if (!ok) fails.push(msg); };
  const ctx = await b.newContext({viewport: {width: 1440, height: 900}}); await ctx.route(u => !u.href.startsWith(base), r => r.abort());
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  const rail = async id => { await p.goto(base + '/#idea/' + id); await p.waitForTimeout(1500);
    return p.evaluate(id => { const r = document.querySelector('.view.on .crail'); if (!r) return null; const ids = [...r.querySelectorAll(':scope > a')].map(a => a.getAttribute('href').slice(6));
      const on = r.querySelector('a.on'), rr = r.getBoundingClientRect(), orr = on && on.getBoundingClientRect();
      return {k: r.querySelector('.k').textContent, h: r.querySelector('h4').textContent, ids, bases: [...new Set(ids.map(x => GBO.byId[x].b))], on: on && on.getAttribute('href'),
        onVisible: !!orr && orr.top >= rr.top - 1 && orr.bottom <= rr.bottom + 1}; }, id); };
  const a = await rail('attention');
  t(a && /^TURN \d$/.test(a.k) && a.on === '#idea/attention', `AI idea lists its turn (${a && a.k}: ${a && a.h})`);
  for (const id of ['sepsis', 'learning-styles', 'trusses', 'photosynthesis']){
    const r = await rail(id); if (!r){ t(false, `${id}: no reading list`); continue; }
    t(!/TURN/.test(r.k), `${id}: list is not headed by a turn (${r.k}: ${r.h})`);
    t(r.bases.length === 1 && r.bases[0] === (await p.evaluate(id => GBO.byId[id].b, id)), `${id}: every idea in the list is from its own field (${r.bases.join(',')})`);
    t(r.on === '#idea/' + id && r.onVisible, `${id}: the idea itself is marked and scrolled into view in the list`);
  }
  t(!errs.length, `no page errors ${errs.join(' | ')}`);
  await b.close(); console.log(fails.length ? `${fails.length} FAILED` : 'all pass'); process.exit(fails.length ? 1 : 0);
})();
