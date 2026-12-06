// Mid-animation audit: for a seeded random sample of figures, step every CSS animation through its
// cycle (reduced motion OFF) and flag parts that leave the canvas, run over text, or flicker.
// usage: node tools/audit/fig-motion.cjs . /tmp/motion [n=60] [seed=20261206] [id,id,... instead of a sample]
// NOSHOTS=1 skips the frame sheets and prints only figures with findings. Not part of npm run check: its
// geometry test is strict and still flags some figures that read fine (see the PR that added it).
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const [repo, outdir, nArg, seedArg, idsArg] = process.argv.slice(2);
const N = +(nArg || 60); let seed = +(seedArg || 20261206);
fs.mkdirSync(outdir, {recursive: true});
const F = {};
for (const f of fs.readdirSync(path.join(repo, 'data/figs')).filter(f => /^p\d+\.json$/.test(f))) Object.assign(F, JSON.parse(fs.readFileSync(path.join(repo, 'data/figs', f), 'utf8')));
const rnd = () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
let ids = Object.keys(F).sort();
if (idsArg) ids = idsArg.split(',');
else { for (let i = ids.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; } ids = ids.slice(0, N); }
const css = ['css/gb.css', 'css/figs-light.css'].map(f => fs.readFileSync(path.join(repo, f), 'utf8')).join('\n');
const FRAMES = 8;
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({viewport: {width: 700, height: 420}, deviceScaleFactor: 1, reducedMotion: 'no-preference'});
  const page = await ctx.newPage();
  await page.route(u => !u.href.startsWith('data:') && !u.href.startsWith('about:'), r => r.abort());
  const report = [];
  for (const id of ids){
    await page.setContent(`<!doctype html><meta charset="utf-8"><style>${css}
      body{background:#fff;margin:0;padding:20px} .figbox{width:640px;margin:0} .figbox svg{min-width:0;width:640px}</style>
      <figure class="figbox lightfig" id="fb"><header><b>${F[id].title.replace(/</g, '&lt;')}</b></header>${F[id].svg}</figure>`);
    await page.evaluate(() => document.fonts.ready);
    const res = await page.evaluate(async (FRAMES) => {
      const svg = document.querySelector('#fb svg'), S = svg.getBoundingClientRect();
      const anims = document.getAnimations();
      const info = anims.map(a => { const t = a.effect.getComputedTiming(), k = a.effect.getKeyframes();
        return {name: a.animationName, el: a.effect.target, dur: t.duration, delay: t.delay, it: t.iterations, ease: a.effect.getTiming().easing, k}; });
      const LEAF = 'path,circle,rect,ellipse,line,polyline,polygon,text,use,image,foreignObject';
      const leaves = [...svg.querySelectorAll(LEAF)].filter(e => !e.closest('defs,clipPath,mask,marker,symbol,pattern'));
      const animated = new Set(info.map(i => i.el));
      const isAnim = e => { for (let x = e; x && x !== svg; x = x.parentElement) if (animated.has(x)) return true; return false; };
      const effOp = e => { let o = 1; for (let x = e; x && x !== svg.parentElement; x = x.parentElement){ const cs = getComputedStyle(x);
        if (cs.display === 'none' || cs.visibility === 'hidden') return 0; o *= +cs.opacity; } return o; };
      const visOp = e => { const cs = getComputedStyle(e); const f = cs.fill !== 'none' ? +cs.fillOpacity : 0, s = cs.stroke !== 'none' ? +cs.strokeOpacity : 0; return effOp(e) * Math.max(f, s, e.tagName === 'image' ? 1 : 0); };
      const box = e => { const r = e.getBoundingClientRect(); return {x: r.left - S.left, y: r.top - S.top, w: r.width, h: r.height}; };
      const snap = () => leaves.map(e => ({b: box(e), o: visOp(e)}));
      // rest = the finished picture reduced motion shows: no animations at all
      anims.forEach(a => a.pause());
      const saved = anims.map(a => a.currentTime);
      svg.querySelectorAll('*').forEach(e => e.style.animation = 'none');
      const rest = snap();
      const restX = crossings('rest-cross'); const restKeys = new Set(restX.map(p => p.el + '|' + p.text));
      svg.querySelectorAll('*').forEach(e => e.style.animation = '');
      const anims2 = document.getAnimations(); anims2.forEach(a => a.pause());
      const period = Math.min(16000, Math.max(1000, ...info.map(i => (i.delay || 0) + (isFinite(i.dur) ? i.dur : 0))));
      const frames = [];
      const W = S.width, H = S.height, scale = W / svg.viewBox.baseVal.width;
      const problems = [];
      const texts = leaves.map((e, i) => i).filter(i => leaves[i].tagName === 'text');
      const inter = (a, c) => Math.max(0, Math.min(a.x + a.w, c.x + c.w) - Math.max(a.x, c.x)) * Math.max(0, Math.min(a.y + a.h, c.y + c.h) - Math.max(a.y, c.y));
      // Geometry, not boxes: sample points inside each label and ask which shapes really paint there.
      function crossings(tag){ const res = [];
        const tx = leaves.filter(e => e.tagName === 'text' && visOp(e) > 0.3 && e.textContent.trim());
        const shapes = leaves.filter(e => e.tagName !== 'text' && e.tagName !== 'image' && e.tagName !== 'foreignObject' && e.isPointInFill && visOp(e) > 0.15);
        for (const t of tx){ const r = t.getBoundingClientRect(); if (r.width < 4 || r.height < 4) continue;
          const pts = []; for (let i = 1; i <= 7; i++) for (let j = 1; j <= 3; j++) pts.push([r.left + r.width * (0.1 + 0.8 * i / 8), r.top + r.height * (0.15 + 0.7 * j / 4)]);
          for (const e of shapes){ if (e.contains(t) || t.contains(e)) continue;
            const er = e.getBoundingClientRect(), cs = getComputedStyle(e);
            const encloses = er.left <= r.left + 1 && er.top <= r.top + 1 && er.right >= r.right - 1 && er.bottom >= r.bottom - 1;
            const M = e.getScreenCTM(); if (!M) continue; let I; try { I = M.inverse(); } catch (err) { continue; }
            let hitS = 0, hitF = 0;
            for (const [x, y] of pts){ const q = new DOMPoint(x, y).matrixTransform(I);
              if (cs.stroke !== 'none' && +cs.strokeOpacity > 0.1 && e.isPointInStroke(q)) hitS++;
              if (cs.fill !== 'none' && +cs.fillOpacity > 0.1 && e.isPointInFill(q)) hitF++; }
            const after = t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING;   // painted on top of the text
            const halo = /^stroke/.test(getComputedStyle(t).paintOrder) && parseFloat(getComputedStyle(t).strokeWidth) >= 3 && !after;   // a paper halo drawn over the shape
            if ((hitS >= 2 && !halo && !(encloses && e.tagName === 'rect')) || (hitF >= 3 && after && +cs.fillOpacity * effOp(e) >= 0.5))
              res.push({kind: tag, el: e.tagName + (e.getAttribute('class') ? '.' + e.getAttribute('class') : ''), text: t.textContent.slice(0, 30), hits: hitS + '/' + hitF});
          }
          for (const u of tx){ if (u === t || u.contains(t) || t.contains(u)) continue; const q = u.getBoundingClientRect();
            const a = Math.max(0, Math.min(r.right, q.right) - Math.max(r.left, q.left)) * Math.max(0, Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top));
            if (a > 0.15 * Math.min(r.width * r.height, q.width * q.height) && t.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_FOLLOWING) res.push({kind: tag, el: 'text ' + u.textContent.slice(0, 20), text: t.textContent.slice(0, 30), hits: 'box'}); }
        }
        return res; };
      for (let f = 1; f <= FRAMES; f++){
        const t = period * f / (FRAMES + 1);
        anims2.forEach(a => { a.currentTime = t; });
        const s = snap(); frames.push(t);
        crossings('anim-cross').forEach(p => { if (!restKeys.has(p.el + '|' + p.text)) problems.push({...p, t: Math.round(t)}); });
        leaves.forEach((e, i) => {
          if (!isAnim(e) || s[i].o < 0.15) return;
          const B = s[i].b, R = rest[i].b, m = 3 * scale;
          const out = B.x < -m || B.y < -m || B.x + B.w > W + m || B.y + B.h > H + m;
          const restOut = R.x < -m || R.y < -m || R.x + R.w > W + m || R.y + R.h > H + m;
          if (out && !restOut && B.w * B.h < W * H * 0.6) problems.push({kind: 'off-canvas', t: Math.round(t), el: e.tagName + (e.getAttribute('class') ? '.' + e.getAttribute('class') : ''), box: [B.x, B.y, B.w, B.h].map(Math.round)});
          if (e.tagName !== 'text' && B.w * B.h < W * H * 0.25){
            for (const ti of texts){ if (ti === i || s[ti].o < 0.3 || leaves[ti].contains(e)) continue;
              const T = s[ti].b, a = inter(B, T), ar = inter(R, rest[ti].b);
              if (T.w * T.h > 0 && a > 0.25 * T.w * T.h && ar < 0.1 * T.w * T.h && rest[i].o > 0.15) problems.push({kind: 'over-text', t: Math.round(t), el: e.tagName + (e.getAttribute('class') ? '.' + e.getAttribute('class') : ''), text: leaves[ti].textContent.slice(0, 30)});
            }
          }
          if (e.tagName === 'text'){
            for (const ti of texts){ if (ti === i || s[ti].o < 0.3) continue; const T = s[ti].b, a = inter(B, T), ar = inter(R, rest[ti].b);
              if (a > 0.3 * Math.min(T.w * T.h, B.w * B.h) && ar < 0.05 * Math.min(T.w * T.h, B.w * B.h)) problems.push({kind: 'text-on-text', t: Math.round(t), el: e.textContent.slice(0, 30), text: leaves[ti].textContent.slice(0, 30)}); }
          }
        });
      }
      // flicker: a fast, repeating swing in opacity (or a stepped one)
      info.forEach(i => {
        if (!isFinite(i.dur)) return;
        const op = i.k.filter(k => k.opacity !== undefined || k.fillOpacity !== undefined || k.strokeOpacity !== undefined).map(k => ({o: +(k.opacity ?? k.fillOpacity ?? k.strokeOpacity), at: k.computedOffset}));
        let rate = 0; for (let j = 1; j < op.length; j++){ const dt = (op[j].at - op[j - 1].at) * i.dur / 1000; if (dt > 0) rate = Math.max(rate, Math.abs(op[j].o - op[j - 1].o) / dt); else if (Math.abs(op[j].o - op[j - 1].o) > 0.4) rate = Infinity; }
        const vis = i.k.some(k => k.visibility !== undefined || k.display !== undefined);
        const stepped = /steps|step-/.test(i.ease) || i.k.some(k => /steps|step-/.test(k.easing || ''));
        if ((rate > 5 && i.it === Infinity) || (stepped && op.length > 1) || (vis && i.it === Infinity) || (i.dur < 500 && i.it === Infinity && op.length > 1))
          problems.push({kind: 'flicker', el: i.name, dur: Math.round(i.dur), rate: rate === Infinity ? 'jump' : +rate.toFixed(1), stepped});
      });
      anims2.forEach(a => { a.currentTime = 0; });
      return {n: info.length, period, frames, problems: [...restX, ...problems]};
    }, FRAMES);
    // de-duplicate
    const seen = new Set(); res.problems = res.problems.filter(p => { const k = p.kind + '|' + p.el + '|' + (p.text || ''); if (seen.has(k)) return false; seen.add(k); return true; });
    report.push({id, ...res});
    if (process.env.NOSHOTS) { if (res.problems.length) console.log(id, JSON.stringify(res.problems).slice(0, 400)); continue; }
    // frames strip: rest + 4 mid frames
    const shots = [];
    await page.evaluate(() => { document.querySelectorAll('#fb svg *').forEach(e => e.style.animation = 'none'); });
    shots.push(await page.locator('#fb svg').screenshot());
    await page.evaluate(() => { document.querySelectorAll('#fb svg *').forEach(e => e.style.animation = ''); });
    for (const fr of [1, 3, 5, 7]){
      await page.evaluate(({fr, FRAMES, period}) => { document.getAnimations().forEach(a => { a.pause(); a.currentTime = period * fr / (FRAMES + 1); }); }, {fr, FRAMES, period: res.period});
      shots.push(await page.locator('#fb svg').screenshot());
    }
    shots.forEach((buf, i) => fs.writeFileSync(path.join(outdir, `${id}__${i}.png`), buf));
    console.log(id, res.n, 'anims', res.problems.length ? JSON.stringify(res.problems) : 'ok');
  }
  fs.writeFileSync(path.join(outdir, 'report.json'), JSON.stringify(report, null, 1));
  if (process.env.NOSHOTS) { await b.close(); return; }
  // contact sheets: 6 figures a sheet, a row each: rest | 4 frames
  const per = 6;
  for (let s = 0; s * per < ids.length; s++){
    const rows = ids.slice(s * per, s * per + per).map(id => `<div class="r"><p>${id}${(report.find(r => r.id === id).problems.length ? ' ⚑' : '')}</p>${[0, 1, 2, 3, 4].map(i => `<img src="data:image/png;base64,${fs.readFileSync(path.join(outdir, `${id}__${i}.png`)).toString('base64')}">`).join('')}</div>`).join('');
    await page.setViewportSize({width: 1650, height: 400});
    await page.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:8px;font:13px sans-serif;background:#ccc}.r{margin-bottom:6px}.r p{margin:2px 0}img{width:320px;margin-right:4px;background:#fff;border:1px solid #999}</style>${rows}`);
    await page.screenshot({path: path.join(outdir, `sheet-${s}.png`), fullPage: true});
  }
  await b.close();
})();
