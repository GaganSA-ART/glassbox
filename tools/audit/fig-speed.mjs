// Transferred bytes and time-to-figure on idea pages, on a phone profile, fresh cache each run.
// usage: node tools/audit/serve-gzip.mjs . 8767 & node tools/audit/fig-speed.mjs http://localhost:8767 <label> [runs=3]
// Fonts and other outside requests are blocked so runs compare like with like.
import {createRequire} from 'node:module'; const {chromium} = createRequire(import.meta.url)('playwright');
const base = process.argv[2], label = process.argv[3] || 'run', runs = +(process.argv[4] || 3);
const IDEAS = ['gradient-descent', 'attention', 'overfitting'];
const PROFILES = {
  'slow 4G (1.6 Mbps, 150 ms)': {offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8},
  'unthrottled (local)': null,
};
const browser = await chromium.launch();
const out = [];
for (const [pname, cond] of Object.entries(PROFILES)){
  for (const id of IDEAS){
    const rows = [];
    for (let r = 0; r < runs; r++){
      const ctx = await browser.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true, deviceScaleFactor: 1});
      await ctx.route(u => !u.href.startsWith(base), route => route.abort());   // no outside fonts: keeps runs comparable
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.setCacheDisabled', {cacheDisabled: true});
      if (cond) await cdp.send('Network.emulateNetworkConditions', cond);
      const reqs = new Map(); let total = 0, figBytes = 0, figRaw = 0, figFiles = [];
      cdp.on('Network.responseReceived', e => reqs.set(e.requestId, e.response.url));
      cdp.on('Network.dataReceived', e => { const u = reqs.get(e.requestId); if (u && /\/data\/figs/.test(u)) figRaw += e.dataLength; });
      cdp.on('Network.loadingFinished', e => { const u = reqs.get(e.requestId) || ''; total += e.encodedDataLength; if (/\/data\/figs/.test(u)){ figBytes += e.encodedDataLength; figFiles.push(u.replace(base, '')); } });
      await page.addInitScript(() => {
        new MutationObserver((m, o) => { if (document.querySelector('figure.figbox svg')){ window.__fig = performance.now(); o.disconnect(); } }).observe(document, {childList: true, subtree: true});
      });
      await page.goto(`${base}/#idea/${id}`);
      await page.waitForFunction(() => window.__fig, null, {timeout: 120000});
      const t = await page.evaluate(() => window.__fig);
      await page.waitForTimeout(300);
      rows.push({t, total, figBytes, figRaw, figFiles: [...new Set(figFiles)]});
      await ctx.close();
    }
    rows.sort((a, b) => a.t - b.t);
    const m = rows[Math.floor(rows.length / 2)];
    out.push({profile: pname, id, timeToFigureMs: Math.round(m.t), allRunsMs: rows.map(x => Math.round(x.t)), pageKB: +(m.total / 1024).toFixed(1), figKB: +(m.figBytes / 1024).toFixed(1), figRawKB: +(m.figRaw / 1024).toFixed(1), figFiles: m.figFiles});
    console.log(JSON.stringify(out.at(-1)));
  }
}
await browser.close();
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const file = path.join(os.tmpdir(), `fig-speed-${label}.json`); fs.writeFileSync(file, JSON.stringify(out, null, 2)); console.log('written to', file);
