// Every visible link or button at 390x844 (touch), with its real tap area: from the centre, how far
// left/right and up/down a tap still lands on it (elementFromPoint), so invisible hit-area
// extensions count and neighbours that steal taps count against it.
// usage: serve the repo, then node tools/audit/taps.cjs http://localhost:8766 <label>  (writes the full list to the temp folder)
// ask, map and roots are the old addresses; they now open Subjects, the map flown to an idea, and an idea page.
const {chromium, devices} = require('playwright');
const fs = require('fs');
const [base, label] = process.argv.slice(2);
const VIEWS = {home: '#', idea: '#idea/attention', ask: '#ask', map: '#map/attention', roots: '#roots/gradient-descent'};
(async () => {
  const b = await chromium.launch();
  const all = {};
  for (const [name, hash] of Object.entries(VIEWS)){
    const ctx = await b.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true, deviceScaleFactor: 1, reducedMotion: 'reduce'});   // no reveal transitions mid-measure
    await ctx.route(u => !u.href.startsWith(base), r => r.abort());
    const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(e.message));
    await page.goto(base + '/' + hash); await page.waitForTimeout(2500);
    const landed = await page.evaluate(() => location.hash);
    const res = await page.evaluate(async () => {
      const SEL = 'a[href], button, [role="button"], [role="tab"], input:not([type="hidden"]), select, textarea, summary, [onclick], [tabindex]:not([tabindex="-1"])';
      const els = [...document.querySelectorAll(SEL)].filter(e => {
        const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false;   // visually hidden (skip link) is not a visible target
        if (e.checkVisibility && !e.checkVisibility({checkOpacity: true, checkVisibilityCSS: true, contentVisibilityAuto: true})) return false;   // e.g. inside a closed <details>
        for (let x = e; x; x = x.parentElement){ const cs = getComputedStyle(x); if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0) return false; }
        return !e.closest('[aria-hidden="true"]') && !(e.parentElement && e.parentElement.closest(SEL));   // the outermost target only
      });
      const out = [];
      const desc = e => { const t = (e.getAttribute('aria-label') || e.textContent || e.getAttribute('placeholder') || e.value || '').replace(/\s+/g, ' ').trim().slice(0, 40);
        return `${e.tagName.toLowerCase()}${e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).join('.') : ''} "${t}"`; };
      const hits = (e, x, y) => { if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) return false; const h = document.elementFromPoint(x, y); return !!h && (h === e || e.contains(h)); };
      for (const e of els){
        e.scrollIntoView({block: 'center', inline: 'center', behavior: 'instant'});
        for (let k = 0; k < 4; k++){ await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
          const q = e.getBoundingClientRect(), my = q.top + q.height / 2; if (my > 60 && my < innerHeight - 60) break; scrollBy({top: my - innerHeight / 2, behavior: 'instant'}); }
        const rs = [...e.getClientRects()].filter(r => r.width && r.height);
        const r = rs.sort((a, b) => b.width * b.height - a.width * a.height)[0] || e.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        if (!hits(e, cx, cy)){ out.push({d: desc(e), box: [Math.round(r.width), Math.round(r.height)], w: 0, h: 0, covered: true, inline: false}); continue; }
        const reach = (dx, dy) => { let n = 0; while (n < 40 && hits(e, cx + dx * (n + 1), cy + dy * (n + 1))) n++; return n; };
        const w = reach(-1, 0) + reach(1, 0) + 1, h = reach(0, -1) + reach(0, 1) + 1;
        const inline = getComputedStyle(e).display === 'inline' && !!e.closest('p, li, .prose');
        out.push({d: desc(e), box: [Math.round(r.width), Math.round(r.height)], w, h, inline});
      }
      scrollTo(0, 0);
      return out;
    });
    const small = res.filter(x => x.w < 44 || x.h < 44);
    all[name] = {hash, landed, total: res.length, small: small.length, smallInline: small.filter(x => x.inline).length, boxSmall: res.filter(x => x.box[0] < 44 || x.box[1] < 44).length, errors: errs, list: small};
    console.log(`${name} (${hash} → ${landed}): ${res.length} targets, ${small.length} under 44×44 by tap area (${all[name].smallInline} inline in text), ${all[name].boxSmall} by box; errors ${errs.length}`);
    await ctx.close();
  }
  const f = require('path').join(require('os').tmpdir(), `tap-${label}.json`); fs.writeFileSync(f, JSON.stringify(all, null, 1)); console.log('list written to', f);
  await b.close();
})();
