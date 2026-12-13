// "Send this question" under an answer that missed, end to end at 390x844 (touch) and 1440x900.
// The send is intercepted, so nothing reaches a real database.
// usage: python3 -m http.server 8766 & node tools/e2e/questions.cjs http://localhost:8766
const {chromium} = require('playwright');
const base = process.argv[2];
(async () => {
  const b = await chromium.launch(); const fails = []; const t = (ok, msg) => { console.log((ok ? 'ok  ' : 'FAIL') + ' ' + msg); if (!ok) fails.push(msg); };
  for (const [label, opts] of [['390', {viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true}], ['1440', {viewport: {width: 1440, height: 900}}]]){
    const ctx = await b.newContext(opts); await ctx.route(u => !u.href.startsWith(base), r => r.abort());
    const sent = []; let fail = true;
    await ctx.route(base + '/api/gap', r => { sent.push(r.request().postDataJSON()); return fail ? r.fulfill({status: 500, body: '{}'}) : r.fulfill({status: 200, contentType: 'application/json', body: '{"stored":true}'}); });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    const go = async q => { await p.goto(base + '/#atlas/route/' + encodeURIComponent(q)); await p.waitForTimeout(2200); };
    await go('Where does the periodic table fit?');
    t(await p.$('.gapask') === null, `${label} a good answer offers nothing to send`);
    await go('what is a blorptangle');
    t(await p.$('.gapask .gsend') !== null, `${label} an answer that missed offers "Send this question"`);
    t(!sent.length, `${label} nothing is sent before the tap (${sent.length})`);
    const tap = await p.evaluate(() => Math.round(document.querySelector('.gsend').getBoundingClientRect().height));
    t(tap >= 44, `${label} the button is a full-size tap target (${tap}px)`);
    await p.click('.gsend'); await p.waitForTimeout(500);
    t(/could not be sent/.test(await p.textContent('.gapask .gt')) && await p.isEnabled('.gsend'), `${label} a failed send says so and can be tried again`);
    fail = false; await p.click('.gsend'); await p.waitForTimeout(500);
    const last = sent[sent.length - 1] || {};
    t(last.q === 'what is a blorptangle' && Object.keys(last).sort().join() === 'near,q', `${label} only the question and the nearest idea are sent ${JSON.stringify(last)}`);
    t(/^Sent\./.test(await p.textContent('.gapask .gt')) && await p.$('.gsend') === null, `${label} after sending it thanks the reader and the button goes`);
    await go('what is a blorptangle');
    t(await p.$('.gapask.sent') !== null && await p.$('.gsend') === null, `${label} asking again in the same visit shows it was already sent`);
    t(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, `${label} no sideways scroll`);
    t(!errs.length, `${label} no page errors ${errs.join(' | ')}`);
    await ctx.close();
  }
  await b.close(); console.log(fails.length ? `${fails.length} FAILED` : 'all pass'); process.exit(fails.length ? 1 : 0);
})();
