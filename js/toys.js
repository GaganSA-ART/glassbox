/* glassbox · things to touch. Small interactive pieces and figures that sit inside an idea.
   Each toy is a function (host) => void that builds itself. MIT. */
(() => {
const h = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); if (html) e.innerHTML = html; return e; };
const SVGNS = 'http://www.w3.org/2000/svg';
const fmt = (x, d = 2) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString('en-GB', {maximumFractionDigits: d});

/* ---------- Bits: eight switches make one byte ---------- */
function bits(host){
  const vals = [128, 64, 32, 16, 8, 4, 2, 1];
  let on = [0, 1, 0, 0, 0, 0, 0, 1];
  host.innerHTML = `<div class="switches">${vals.map((v, i) => `<div class="sw"><button aria-pressed="false" aria-label="Switch worth ${v}" data-i="${i}"></button><span>${v}</span></div>`).join('')}</div>
    <div class="readout"><div><small>Bits</small><b data-o="b"></b></div><div><small>Number</small><b data-o="n"></b></div><div><small>Letter</small><b data-o="c"></b></div></div>
    <div class="row"><button class="mini" data-p="65">Make “A”</button><button class="mini" data-p="97">Make “a”</button><button class="mini" data-p="255">All on</button><button class="mini" data-p="0">Clear</button></div>
    <p class="toynote">Each switch is worth double the one to its right. Add up the switches that are on and you get the number. By agreement, numbers 32 to 126 stand for letters and symbols.</p>`;
  const btns = [...host.querySelectorAll('.sw button')];
  const draw = () => {
    btns.forEach((b, i) => { b.classList.toggle('on', !!on[i]); b.setAttribute('aria-pressed', !!on[i]); });
    const n = on.reduce((s, x, i) => s + x * vals[i], 0);
    host.querySelector('[data-o=b]').textContent = on.join('');
    host.querySelector('[data-o=n]').textContent = n;
    host.querySelector('[data-o=c]').textContent = n >= 33 && n <= 126 ? String.fromCharCode(n) : n === 32 ? '␠' : '—';
  };
  btns.forEach((b, i) => b.addEventListener('click', () => { on[i] = 1 - on[i]; draw(); }));
  host.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { const n = +b.dataset.p; on = vals.map(v => (n & v) ? 1 : 0); draw(); }));
  draw();
}

/* ---------- Pixels: paint a picture, watch it become numbers ---------- */
function pixels(host){
  const N = 8, presets = {
    smile: '00111100 01000010 10100101 10000001 10100101 10011001 01000010 00111100',
    plus:  '00011000 00011000 00011000 11111111 11111111 00011000 00011000 00011000',
    clear: '00000000 '.repeat(8).trim()
  };
  let g = presets.smile.split(' ').map(r => [...r].map(Number));
  host.innerHTML = `<div class="pxwrap"><div class="px" role="grid" aria-label="8 by 8 picture. Tap squares to paint."></div><div class="pxnum" aria-live="polite"></div></div>
    <div class="row"><button class="mini" data-p="smile">Face</button><button class="mini" data-p="plus">Plus</button><button class="mini" data-p="clear">Clear</button></div>
    <p class="toynote">Tap or drag to paint. 1 is dark, 0 is light. This picture is 64 numbers. A phone photo is about 36 million: 12 million pixels, each with a red, green and blue value from 0 to 255.</p>`;
  const grid = host.querySelector('.px'), num = host.querySelector('.pxnum');
  grid.innerHTML = Array.from({length: N * N}, (_, i) => `<i data-i="${i}" role="gridcell"></i>`).join('');
  const cells = [...grid.children];
  const draw = () => {
    cells.forEach((c, i) => c.classList.toggle('k', !!g[Math.floor(i / N)][i % N]));
    num.innerHTML = g.map(r => r.map(x => x ? '<b>1</b>' : '0').join(' ')).join('\n');
  };
  let painting = null;
  const at = e => { const t = document.elementFromPoint(e.clientX, e.clientY); return t && t.parentNode === grid ? +t.dataset.i : null; };
  grid.addEventListener('pointerdown', e => { const i = at(e); if (i === null) return; painting = 1 - g[Math.floor(i / N)][i % N]; g[Math.floor(i / N)][i % N] = painting; draw(); grid.setPointerCapture(e.pointerId); });
  grid.addEventListener('pointermove', e => { if (painting === null) return; const i = at(e); if (i === null) return; g[Math.floor(i / N)][i % N] = painting; draw(); });
  ['pointerup', 'pointercancel'].forEach(ev => grid.addEventListener(ev, () => { painting = null; }));
  host.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { g = presets[b.dataset.p].split(' ').map(r => [...r].map(Number)); draw(); }));
  draw();
}

/* ---------- A small plotting helper ---------- */
function plot(svg, {xmin, xmax, ymin, ymax, w = 600, h = 340, pad = [24, 18, 36, 44]}){
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const [pt, pr, pb, pl] = pad;
  const X = x => pl + (x - xmin) / (xmax - xmin) * (w - pl - pr);
  const Y = y => h - pb - (y - ymin) / (ymax - ymin) * (h - pt - pb);
  return {X, Y, w, h, pt, pr, pb, pl};
}
const axis = (P, xt, yt, xl, yl) => {
  let s = '';
  yt.forEach(v => { s += `<line x1="${P.pl}" x2="${P.w - P.pr}" y1="${P.Y(v)}" y2="${P.Y(v)}" stroke="rgba(255,255,255,.06)"/><text x="${P.pl - 8}" y="${P.Y(v) + 4}" text-anchor="end" font-size="11" fill="#71878f" font-family="JetBrains Mono">${v}</text>`; });
  xt.forEach(v => { s += `<text x="${P.X(v)}" y="${P.h - P.pb + 18}" text-anchor="middle" font-size="11" fill="#71878f" font-family="JetBrains Mono">${v}</text>`; });
  s += `<text x="${P.w - P.pr}" y="${P.h - 4}" text-anchor="end" font-size="11.5" fill="#a9bcc5" font-family="Inter">${xl}</text>`;
  s += `<text x="${P.pl - 34}" y="${P.pt - 8}" font-size="11.5" fill="#a9bcc5" font-family="Inter">${yl}</text>`;
  return s;
};
const slider = (id, label, min, max, step, val) => `<div class="sl"><label for="${id}">${label} <b data-v="${id}">${val}</b></label><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></div>`;
let uid = 0;

/* ---------- Line: slope and intercept, with the taxi fare ---------- */
function line(host){
  const k = 'ln' + (++uid);
  host.innerHTML = `<svg class="plot" role="img" aria-label="A line and four taxi fares"></svg>
    <p class="eq" aria-live="polite"></p>
    <div class="sliders">${slider(k + 'm', 'Slope', -2, 5, 0.5, 1)}${slider(k + 'c', 'Intercept', -4, 10, 0.5, 6)}</div>
    <p class="toynote">The dots are taxi fares: 3 to start, then 2 per kilometre. Find the line that runs through all four.</p>`;
  const svg = host.querySelector('svg'), P = plot(svg, {xmin: 0, xmax: 5, ymin: 0, ymax: 16});
  const pts = [[1, 5], [2, 7], [3, 9], [4, 11]];
  const m = host.querySelector('#' + k + 'm'), c = host.querySelector('#' + k + 'c');
  const draw = () => {
    const M = +m.value, Cc = +c.value, hit = M === 2 && Cc === 3;
    host.querySelector(`[data-v=${k}m]`).textContent = M; host.querySelector(`[data-v=${k}c]`).textContent = Cc;
    const y0 = Cc, y1 = M * 5 + Cc;
    svg.innerHTML = axis(P, [0, 1, 2, 3, 4, 5], [0, 4, 8, 12, 16], 'kilometres', 'cost') +
      `<line x1="${P.X(0)}" y1="${P.Y(y0)}" x2="${P.X(5)}" y2="${P.Y(y1)}" stroke="${hit ? '#34d399' : '#e9f0f3'}" stroke-width="2.5" stroke-linecap="round" clip-path="inset(0)"/>` +
      `<line x1="${P.X(1)}" y1="${P.Y(M + Cc)}" x2="${P.X(2)}" y2="${P.Y(M + Cc)}" stroke="#a5b4fc" stroke-dasharray="4 4"/><line x1="${P.X(2)}" y1="${P.Y(M + Cc)}" x2="${P.X(2)}" y2="${P.Y(2 * M + Cc)}" stroke="#a5b4fc" stroke-dasharray="4 4"/>` +
      `<text x="${P.X(2) + 6}" y="${P.Y(1.5 * M + Cc) + 4}" font-size="11.5" fill="#a5b4fc" font-family="JetBrains Mono">rise ${M}</text>` +
      pts.map(([x, y]) => `<circle cx="${P.X(x)}" cy="${P.Y(y)}" r="6.5" fill="#9fd9ec" stroke="#041119" stroke-width="2"/>`).join('') +
      `<circle cx="${P.X(0)}" cy="${P.Y(Cc)}" r="4" fill="#e9f0f3"/>`;
    host.querySelector('.eq').innerHTML = `cost = ${M} × km ${Cc < 0 ? '−' : '+'} ${Math.abs(Cc)}${hit ? ' &nbsp;<span style="color:#34d399">✓ that is the taxi fare</span>' : ''}`;
  };
  [m, c].forEach(s => s.addEventListener('input', draw)); draw();
}

/* ---------- Loss: move the guesses, watch the two losses ---------- */
function loss(host){
  const k = 'ls' + (++uid), actual = [27, 29, 18], names = ['Mon', 'Tue', 'Wed'];
  host.innerHTML = `<svg class="plot" role="img" aria-label="Predicted and actual temperatures"></svg>
    <div class="sliders" style="grid-template-columns:repeat(3,1fr)">${actual.map((_, i) => slider(k + i, names[i] + ' guess', 10, 40, 1, [24, 30, 18][i])).join('')}</div>
    <div class="stat"><div><small>Mean absolute error</small><b data-o="mae"></b></div><div><small>Mean squared error</small><b data-o="mse"></b></div></div>
    <p class="toynote">The dots are what really happened; the rings are the model's guesses. Make one guess very wrong and see how much harder the squared error punishes it.</p>`;
  const svg = host.querySelector('svg'), P = plot(svg, {xmin: 0, xmax: 4, ymin: 10, ymax: 40, h: 300});
  const S = actual.map((_, i) => host.querySelector('#' + k + i));
  const draw = () => {
    const g = S.map(s => +s.value), e = g.map((x, i) => x - actual[i]);
    S.forEach((s, i) => { host.querySelector(`[data-v=${k}${i}]`).textContent = s.value; });
    svg.innerHTML = axis(P, [], [10, 20, 30, 40], '', '°C') + actual.map((a, i) => {
      const x = P.X(i + 1);
      return `<line x1="${x}" x2="${x}" y1="${P.Y(a)}" y2="${P.Y(g[i])}" stroke="${Math.abs(e[i]) > 5 ? '#f87171' : '#fcd34d'}" stroke-width="3" stroke-linecap="round"/>
        <circle cx="${x}" cy="${P.Y(a)}" r="7" fill="#9fd9ec"/><circle cx="${x}" cy="${P.Y(g[i])}" r="8" fill="none" stroke="#e9f0f3" stroke-width="2.5"/>
        <text x="${x}" y="${P.h - 14}" text-anchor="middle" font-size="12" fill="#a9bcc5" font-family="Inter">${names[i]} · error ${e[i] > 0 ? '+' : ''}${e[i]}</text>`;
    }).join('');
    host.querySelector('[data-o=mae]').textContent = fmt(e.reduce((s, x) => s + Math.abs(x), 0) / 3);
    host.querySelector('[data-o=mse]').textContent = fmt(e.reduce((s, x) => s + x * x, 0) / 3);
  };
  S.forEach(s => s.addEventListener('input', draw)); draw();
}

/* ---------- Fit: fit a line by hand, then watch gradient descent do it ---------- */
function fit(host){
  const k = 'ft' + (++uid);
  // Twelve houses: size in m², price in thousands. Fixed, so everyone sees the same thing.
  const X = [52, 61, 70, 78, 85, 93, 101, 110, 118, 129, 142, 155];
  const Yv = [168, 205, 196, 232, 238, 262, 251, 292, 300, 318, 351, 380];
  const n = X.length, mx = X.reduce((a, b) => a + b) / n, my = Yv.reduce((a, b) => a + b) / n;
  const sx = Math.sqrt(X.reduce((s, x) => s + (x - mx) ** 2, 0) / n), sy = Math.sqrt(Yv.reduce((s, y) => s + (y - my) ** 2, 0) / n);
  const bestA = X.reduce((s, x, i) => s + (x - mx) * (Yv[i] - my), 0) / X.reduce((s, x) => s + (x - mx) ** 2, 0), bestB = my - bestA * mx;
  const mse = (a, b) => X.reduce((s, x, i) => s + (a * x + b - Yv[i]) ** 2, 0) / n;
  const best = mse(bestA, bestB);
  host.innerHTML = `<svg class="plot" role="img" aria-label="House sizes and prices with a line through them"></svg>
    <div class="sliders">${slider(k + 'a', 'Slope (price per m²)', 0, 4, 0.05, 0.6)}${slider(k + 'b', 'Intercept', -100, 300, 1, 230)}</div>
    <div class="stat"><div><small>Your mean squared error</small><b data-o="l"></b></div><div><small>Best possible</small><b>${fmt(best, 0)}</b></div><div><small>Steps taken</small><b data-o="s">0</b></div></div>
    <div class="row"><button class="mini p" data-a="learn">Let the machine learn</button><button class="mini" data-a="reset">Start again</button></div>
    <p class="toynote">Each grey stick is one error: the gap between a house's real price and the line. The machine repeats one move: work out which way to tilt and shift the line to shrink the squared errors, then move a little that way.</p>`;
  const svg = host.querySelector('svg'), P = plot(svg, {xmin: 40, xmax: 165, ymin: 100, ymax: 420});
  const A = host.querySelector('#' + k + 'a'), B = host.querySelector('#' + k + 'b');
  let a = +A.value, b = +B.value, steps = 0, run = null, trail = [];
  const draw = () => {
    host.querySelector(`[data-v=${k}a]`).textContent = fmt(a); host.querySelector(`[data-v=${k}b]`).textContent = fmt(b, 0);
    const L = mse(a, b), close = L < best * 1.02;
    const yl = x => a * x + b;
    svg.innerHTML = axis(P, [50, 75, 100, 125, 150], [100, 200, 300, 400], 'size (m²)', 'price (k)') +
      X.map((x, i) => `<line x1="${P.X(x)}" x2="${P.X(x)}" y1="${P.Y(Yv[i])}" y2="${P.Y(Math.max(60, Math.min(460, yl(x))))}" stroke="rgba(233,240,243,.28)" stroke-width="2"/>`).join('') +
      `<clipPath id="${k}c"><rect x="${P.pl}" y="${P.pt}" width="${P.w - P.pl - P.pr}" height="${P.h - P.pt - P.pb}"/></clipPath>` +
      trail.map((t, i) => `<line clip-path="url(#${k}c)" x1="${P.X(40)}" y1="${P.Y(t[0] * 40 + t[1])}" x2="${P.X(165)}" y2="${P.Y(t[0] * 165 + t[1])}" stroke="#6ee7b7" stroke-opacity="${0.04 + 0.25 * i / trail.length}" stroke-width="1.5"/>`).join('') +
      `<line clip-path="url(#${k}c)" x1="${P.X(40)}" y1="${P.Y(yl(40))}" x2="${P.X(165)}" y2="${P.Y(yl(165))}" stroke="${close ? '#34d399' : '#e9f0f3'}" stroke-width="2.6" stroke-linecap="round"/>` +
      X.map((x, i) => `<circle cx="${P.X(x)}" cy="${P.Y(Yv[i])}" r="6" fill="#6ee7b7" stroke="#041119" stroke-width="2"/>`).join('');
    const l = host.querySelector('[data-o=l]'); l.textContent = fmt(L, 0); l.classList.toggle('good', close);
    host.querySelector('[data-o=s]').textContent = steps;
    A.value = a; B.value = b;
  };
  const stop = () => { if (run){ cancelAnimationFrame(run); run = null; host.querySelector('[data-a=learn]').textContent = 'Let the machine learn'; } };
  A.addEventListener('input', () => { stop(); a = +A.value; trail = []; steps = 0; draw(); });
  B.addEventListener('input', () => { stop(); b = +B.value; trail = []; steps = 0; draw(); });
  host.querySelector('[data-a=reset]').addEventListener('click', () => { stop(); a = 0.6; b = 230; steps = 0; trail = []; draw(); });
  host.querySelector('[data-a=learn]').addEventListener('click', e => {
    if (run){ stop(); return; }
    e.target.textContent = 'Pause';
    // Gradient descent on standardised data, so one learning rate suits both dials
    let w = a * sx / sy, c = (a * mx + b - my) / sy;
    const lr = 0.06;
    const tick = () => {
      for (let s = 0; s < 2; s++){
        let gw = 0, gc = 0;
        X.forEach((x, i) => { const xs = (x - mx) / sx, ys = (Yv[i] - my) / sy, err = w * xs + c - ys; gw += 2 * err * xs / n; gc += 2 * err / n; });
        w -= lr * gw; c -= lr * gc; steps++;
      }
      a = w * sy / sx; b = my + c * sy - a * mx;
      if (steps % 4 === 0) trail.push([a, b]); if (trail.length > 40) trail.shift();
      draw();
      if (mse(a, b) > best * 1.0005 && steps < 600) run = requestAnimationFrame(tick); else stop();
    };
    run = requestAnimationFrame(tick);
  });
  draw();
}

/* ---------- Figures ---------- */
const box = (x, y, w, h, t, col, sub = '') => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${col}1a" stroke="${col}" stroke-opacity=".55"/><text x="${x + w / 2}" y="${y + h / 2 + (sub ? -2 : 5)}" text-anchor="middle" font-family="Inter" font-size="15" font-weight="600" fill="#e9f0f3">${t}</text>${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 16}" text-anchor="middle" font-family="Inter" font-size="11.5" fill="#a9bcc5">${sub}</text>` : ''}</g>`;
const arrow = (x1, y1, x2, y2, col = '#71878f') => `<line x1="${x1}" y1="${y1}" x2="${x2 - 6}" y2="${y2}" stroke="${col}" stroke-width="1.6"/><path d="M${x2 - 8} ${y2 - 5} L${x2} ${y2} L${x2 - 8} ${y2 + 5}" fill="none" stroke="${col}" stroke-width="1.6"/>`;

/* ---------- Descent: one valley, one learning rate ---------- */
function descent(host){
  const k = 'gd' + (++uid);
  host.innerHTML = `<svg class="plot" role="img" aria-label="A valley-shaped loss curve with gradient descent steps"></svg>
    <div class="sliders">${slider(k + 'r', 'Learning rate', 0.02, 1.1, 0.02, 0.1)}${slider(k + 's', 'Start at w =', -3, 7, 0.5, -2)}</div>
    <div class="row"><button class="mini p" data-a="step">Take a step</button><button class="mini" data-a="run">Take 20 steps</button><button class="mini" data-a="reset">Start again</button></div>
    <div class="stat"><div><small>Steps</small><b data-o="n">0</b></div><div><small>w now</small><b data-o="w"></b></div><div><small>Loss</small><b data-o="l"></b></div></div>
    <p class="eq" data-o="msg" aria-live="polite"></p>
    <p class="toynote">The loss here is (w − 2)², so the best w is 2. Each step moves w by the learning rate times the slope. Try 0.1, then 0.9, then 1.04: the same rule creeps, bounces, or flies off.</p>`;
  const svg = host.querySelector('svg'), P = plot(svg, {xmin: -3, xmax: 7, ymin: 0, ymax: 25, h: 300});
  const r = host.querySelector('#' + k + 'r'), st = host.querySelector('#' + k + 's');
  const L = w => (w - 2) ** 2, dL = w => 2 * (w - 2);
  let path = [], timer = null;
  const reset = () => { clearInterval(timer); timer = null; path = [+st.value]; draw(); };
  const step = () => { const w = path[path.length - 1]; if (Math.abs(w) > 1e6) return; path.push(w - +r.value * dL(w)); draw(); };
  const curve = () => { let d = ''; for (let i = 0; i <= 120; i++){ const w = -3 + i / 12; d += (i ? 'L' : 'M') + P.X(w).toFixed(1) + ' ' + P.Y(Math.min(L(w), 26)).toFixed(1); } return d; };
  const draw = () => {
    host.querySelector(`[data-v=${k}r]`).textContent = (+r.value).toFixed(2);
    host.querySelector(`[data-v=${k}s]`).textContent = st.value;
    const vis = path.filter(w => w >= -3 && w <= 7 && L(w) <= 25);
    let s = axis(P, [-2, 0, 2, 4, 6], [0, 5, 10, 15, 20, 25], 'w', 'loss') + `<path d="${curve()}" fill="none" stroke="#a9bcc5" stroke-width="2"/>`;
    s += `<line x1="${P.X(2)}" x2="${P.X(2)}" y1="${P.Y(0)}" y2="${P.Y(25)}" stroke="rgba(52,211,153,.35)" stroke-dasharray="3 5"/>`;
    for (let i = 1; i < path.length; i++){
      const a = path[i - 1], b = path[i];
      if ([a, b].every(w => w >= -3 && w <= 7 && L(w) <= 25)) s += `<line x1="${P.X(a)}" y1="${P.Y(L(a))}" x2="${P.X(b)}" y2="${P.Y(L(b))}" stroke="#fcd34d" stroke-width="1.6" opacity="${0.35 + 0.65 * i / path.length}"/>`;
    }
    s += vis.map((w, i) => `<circle cx="${P.X(w)}" cy="${P.Y(L(w))}" r="${i === vis.length - 1 ? 6.5 : 3.5}" fill="${i === vis.length - 1 ? '#fcd34d' : 'rgba(252,211,77,.55)'}" stroke="#041119" stroke-width="1.5"/>`).join('');
    svg.innerHTML = s;
    const w = path[path.length - 1], n = path.length - 1, rate = +r.value, m = Math.abs(1 - 2 * rate);
    host.querySelector('[data-o=n]').textContent = n;
    host.querySelector('[data-o=w]').textContent = Math.abs(w) > 1e5 ? '∞' : fmt(w);
    host.querySelector('[data-o=l]').textContent = Math.abs(w) > 1e5 ? '∞' : fmt(L(w));
    const msg = rate >= 1 ? (rate === 1 ? 'Bouncing forever: every step lands exactly as far away on the other side.' : 'Diverging: each step overshoots further than the last.')
      : rate > 0.5 ? 'Overshooting: it bounces from side to side, but each bounce is smaller.'
      : rate === 0.5 ? 'One perfect step: for this valley, 0.5 lands right at the bottom.'
      : m > 0.9 ? 'Creeping: safe, but painfully slow.' : 'Converging smoothly.';
    host.querySelector('[data-o=msg]').innerHTML = n ? `<span style="color:${rate >= 1 ? '#f87171' : rate > 0.5 ? '#fcd34d' : '#34d399'}">${msg}</span>` : 'Press “Take a step”.';
  };
  host.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {
    const a = b.dataset.a;
    if (a === 'reset') return reset();
    if (a === 'step') return step();
    clearInterval(timer); let i = 0; timer = setInterval(() => { step(); if (++i >= 20){ clearInterval(timer); timer = null; } }, 90);
  }));
  r.addEventListener('input', reset); st.addEventListener('input', reset);
  reset();
}

/* ---------- Lookup: attention as a soft lookup over four memories ---------- */
function lookup(host){
  const k = 'lk' + (++uid);
  const mem = [{name: 'weather', a: 20, c: [56, 189, 248]}, {name: 'food', a: 110, c: [251, 191, 36]},
               {name: 'money', a: 200, c: [52, 211, 153]}, {name: 'music', a: 290, c: [244, 114, 182]}];
  host.innerHTML = `<div class="lkwrap"><svg class="plot lk" viewBox="-20 0 340 300" role="img" aria-label="Four stored keys and one query"></svg>
    <div class="lkside"><div class="lkbars"></div><div class="lkblend"><i></i><span>What comes back: a blend of the values</span></div></div></div>
    <div class="sliders">${slider(k + 'q', 'Query points at', 0, 359, 1, 60)}${slider(k + 's', 'Sharpness', 0.5, 20, 0.5, 4)}</div>
    <p class="toynote">Each memory has a key (its arrow) and a value (its colour). The query is compared with every key; softmax turns the matches into weights that add up to 100%, and the answer is the weighted blend. Turn sharpness up and it behaves like an old, exact lookup that picks one memory; turn it down and it blends them all. In a transformer, dividing by √d keeps sharpness in a useful range.</p>`;
  const svg = host.querySelector('svg'), q = host.querySelector('#' + k + 'q'), sh = host.querySelector('#' + k + 's');
  const R = 112, cx = 150, cy = 150, rad = d => d * Math.PI / 180;
  const draw = () => {
    host.querySelector(`[data-v=${k}q]`).textContent = q.value + '°';
    host.querySelector(`[data-v=${k}s]`).textContent = sh.value;
    const qa = +q.value, s = +sh.value;
    const scores = mem.map(m => s * Math.cos(rad(qa - m.a)));
    const mx = Math.max(...scores), ex = scores.map(x => Math.exp(x - mx)), Z = ex.reduce((a, b) => a + b, 0), w = ex.map(x => x / Z);
    const arrow = (ang, len, col, width, dash) => { const x = cx + len * Math.cos(rad(ang)), y = cy - len * Math.sin(rad(ang));
      return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${col}" stroke-width="${width}" stroke-linecap="round" ${dash ? 'stroke-dasharray="5 5"' : ''}/>`; };
    let out = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(255,255,255,.07)"/>`;
    mem.forEach((m, i) => {
      const col = `rgb(${m.c})`, ca = Math.cos(rad(m.a)), x = cx + (R + 14) * ca, y = cy - (R + 16) * Math.sin(rad(m.a)), anc = ca > 0.3 ? 'start' : ca < -0.3 ? 'end' : 'middle';
      out += `<g opacity="${0.3 + 0.7 * w[i]}">${arrow(m.a, R, col, 2 + 6 * w[i])}<circle cx="${cx + R * Math.cos(rad(m.a))}" cy="${cy - R * Math.sin(rad(m.a))}" r="6" fill="${col}"/></g>
        <text x="${x}" y="${y + 4}" text-anchor="${anc}" font-size="12" fill="#a9bcc5" font-family="Inter">${m.name}</text>`;
    });
    out += arrow(qa, R * 0.78, '#e9f0f3', 3, true) + `<circle cx="${cx}" cy="${cy}" r="4" fill="#e9f0f3"/>` +
      `<text x="${cx + R * 0.9 * Math.cos(rad(qa))}" y="${cy - R * 0.9 * Math.sin(rad(qa)) + 4}" text-anchor="middle" font-size="11.5" fill="#e9f0f3" font-family="JetBrains Mono">query</text>`;
    svg.innerHTML = out;
    host.querySelector('.lkbars').innerHTML = mem.map((m, i) => `<div class="lkbar"><span>${m.name}</span><div><i style="width:${(100 * w[i]).toFixed(1)}%;background:rgb(${m.c})"></i></div><b>${Math.round(100 * w[i])}%</b></div>`).join('');
    const blend = [0, 1, 2].map(j => Math.round(mem.reduce((a, m, i) => a + w[i] * m.c[j], 0)));
    host.querySelector('.lkblend i').style.background = `rgb(${blend})`;
  };
  [q, sh].forEach(x => x.addEventListener('input', draw)); draw();
}

/* A single artificial neuron: inputs, weights, a total, and the bend. */
function neuron(host){
  const k = 'nr' + (++uid);
  const ins = [{name: 'Sunny', on: 1}, {name: 'Weekend', on: 1}, {name: 'Homework due', on: 0}];
  const w0 = [1.5, 1, -2.5];
  host.innerHTML = `<div class="nrwrap"><svg class="plot nr" viewBox="0 0 540 240" role="img" aria-label="Three inputs, each with a weight, feeding one neuron"></svg>
    <div class="nrside"><div class="nrtoggles">${ins.map((x, i) => `<button type="button" class="nrt" data-i="${i}" aria-pressed="${!!x.on}">${x.name}</button>`).join('')}</div>
    <p class="nrsum"></p></div></div>
    <div class="sliders">${ins.map((x, i) => slider(`${k}w${i}`, `Weight on “${x.name}”`, -3, 3, 0.1, w0[i])).join('')}${slider(k + 'b', 'Bias (how keen it is anyway)', -3, 3, 0.1, -0.5)}</div>
    <p class="toynote">The neuron's question: go to the park? Each input is 1 (yes) or 0 (no). It multiplies each input by its weight, adds them up with the bias, and bends the total into a number between 0 and 1 with the sigmoid. Training is nothing more than finding good weights automatically, from examples.</p>`;
  const svg = host.querySelector('svg'), sl = i => host.querySelector('#' + k + 'w' + i), bs = host.querySelector('#' + k + 'b');
  const draw = () => {
    const w = ins.map((_, i) => +sl(i).value), b = +bs.value;
    ins.forEach((_, i) => { host.querySelector(`[data-v=${k}w${i}]`).textContent = fmt(w[i], 1); });
    host.querySelector(`[data-v=${k}b]`).textContent = fmt(b, 1);
    const z = ins.reduce((a, x, i) => a + x.on * w[i], b), p = 1 / (1 + Math.exp(-z));
    const ny = i => 48 + i * 72, NX = 372, NY = 120, CX = 136;
    let o = '';
    ins.forEach((x, i) => {
      const c = w[i] >= 0 ? '#34d399' : '#f87171', on = x.on;
      o += `<text x="4" y="${ny(i) + 5}" font-family="Inter" font-size="15" fill="${on ? '#e9f0f3' : '#71878f'}">${x.name.replace(' due', '')}</text>`;
      o += `<line x1="${CX + 22}" y1="${ny(i)}" x2="${NX - 36}" y2="${NY}" stroke="${c}" stroke-opacity="${on ? 0.9 : 0.18}" stroke-width="${1 + 2.4 * Math.abs(w[i])}" stroke-linecap="round"/>`;
      o += `<circle cx="${CX}" cy="${ny(i)}" r="20" fill="${on ? '#9fd9ec' : 'transparent'}" fill-opacity=".9" stroke="#9fd9ec" stroke-opacity=".6"/>
        <text x="${CX}" y="${ny(i) + 6}" text-anchor="middle" font-family="JetBrains Mono" font-size="17" fill="${on ? '#050f15' : '#a9bcc5'}">${on}</text>
        <text x="${(CX + NX) / 2 - 6}" y="${(ny(i) + NY) / 2 - 9}" text-anchor="middle" font-family="JetBrains Mono" font-size="15" fill="${c}">×${fmt(w[i], 1)}</text>`;
    });
    o += `<circle cx="${NX}" cy="${NY}" r="36" fill="rgba(251,191,36,${0.12 + 0.75 * p})" stroke="#fbbf24" stroke-opacity=".7"/>
      <text x="${NX}" y="${NY - 3}" text-anchor="middle" font-family="Inter" font-size="13" fill="#e9f0f3">Σ, bend</text>
      <text x="${NX}" y="${NY + 17}" text-anchor="middle" font-family="JetBrains Mono" font-size="16" font-weight="600" fill="#e9f0f3">${Math.round(100 * p)}%</text>
      <line x1="${NX + 38}" y1="${NY}" x2="${NX + 70}" y2="${NY}" stroke="#fbbf24" stroke-width="2"/>
      <text x="${NX + 76}" y="${NY + 6}" font-family="Inter" font-size="17" font-weight="600" fill="#e9f0f3">${p >= 0.5 ? 'Park!' : 'Stay in'}</text>`;
    svg.innerHTML = o;
    host.querySelector('.nrsum').innerHTML = `Total = ${ins.map((x, i) => `${x.on}×${fmt(w[i], 1)}`).join(' + ')} + ${fmt(b, 1)} = <b>${fmt(z, 2)}</b><br>After the bend: <b>${fmt(p, 2)}</b>`;
  };
  host.querySelectorAll('.nrt').forEach(btn => btn.addEventListener('click', () => { const x = ins[+btn.dataset.i]; x.on = 1 - x.on; btn.setAttribute('aria-pressed', !!x.on); draw(); }));
  [0, 1, 2].forEach(i => sl(i).addEventListener('input', draw)); bs.addEventListener('input', draw); draw();
}

/* Predicting the next word: scores become probabilities, and temperature reshapes them. */
function nexttoken(host){
  const k = 'nt' + (++uid);
  const ctx = [
    {text: 'The cat sat on the', next: [['mat', 3.1], ['sofa', 2.5], ['floor', 2.2], ['roof', 1.3], ['keyboard', 1.1], ['moon', -0.6]]},
    {text: 'Twinkle, twinkle, little', next: [['star', 6.0], ['light', 1.6], ['bat', 1.2], ['one', 0.6], ['car', -0.2], ['spoon', -1.5]]},
    {text: 'My favourite subject at school is', next: [['maths', 2.0], ['art', 1.9], ['science', 1.9], ['history', 1.6], ['music', 1.5], ['lunch', 1.0]]}
  ];
  let c = 0, tally = {};
  host.innerHTML = `<div class="ntctx" role="group" aria-label="Choose a start">${ctx.map((x, i) => `<button type="button" data-c="${i}" aria-pressed="${i === 0}">${x.text} …</button>`).join('')}</div>
    <div class="ntline"><span class="ntp"></span> <span class="ntw" aria-live="polite">…</span></div>
    <div class="lkbars ntbars"></div>
    <div class="sliders">${slider(k + 't', 'Temperature', 0.1, 2.5, 0.05, 1)}</div>
    <div class="ntbtns"><button type="button" class="btn s ntone">Pick one word</button><button type="button" class="btn s ntmany">Pick 50 times</button></div>
    <p class="toynote">The scores are invented for this toy, but the machinery is real. The model gives every possible next word a score; softmax turns the scores into probabilities; then one word is picked at random, in proportion. Temperature divides the scores before softmax: low temperature makes the favourite win almost every time, high temperature lets surprising words through. A real model does this over a vocabulary of around a hundred thousand tokens, once for every token it writes.</p>`;
  const t = host.querySelector('#' + k + 't');
  const probs = () => { const T = +t.value, s = ctx[c].next.map(([, v]) => v / T), m = Math.max(...s), e = s.map(x => Math.exp(x - m)), Z = e.reduce((a, b) => a + b, 0); return e.map(x => x / Z); };
  const pick = p => { let r = Math.random(), i = 0; while (i < p.length - 1 && (r -= p[i]) > 0) i++; return i; };
  const draw = () => {
    host.querySelector(`[data-v=${k}t]`).textContent = fmt(+t.value, 2);
    host.querySelector('.ntp').textContent = ctx[c].text;
    const p = probs(), n = Object.values(tally).reduce((a, b) => a + b, 0);
    host.querySelector('.ntbars').innerHTML = ctx[c].next.map(([w], i) => `<div class="lkbar"><span>${w}</span><div><i style="width:${(100 * p[i]).toFixed(1)}%;background:#9fd9ec"></i></div><b>${Math.round(100 * p[i])}%${n ? `<small> · picked ${tally[w] || 0}</small>` : ''}</b></div>`).join('');
  };
  host.querySelectorAll('.ntctx button').forEach(b => b.addEventListener('click', () => { c = +b.dataset.c; tally = {}; host.querySelectorAll('.ntctx button').forEach(x => x.setAttribute('aria-pressed', x === b)); host.querySelector('.ntw').textContent = '…'; draw(); }));
  host.querySelector('.ntone').addEventListener('click', () => { const w = ctx[c].next[pick(probs())][0]; tally[w] = (tally[w] || 0) + 1; const el = host.querySelector('.ntw'); el.textContent = w; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); draw(); });
  host.querySelector('.ntmany').addEventListener('click', () => { const p = probs(); for (let i = 0; i < 50; i++){ const w = ctx[c].next[pick(p)][0]; tally[w] = (tally[w] || 0) + 1; } draw(); });
  t.addEventListener('input', () => { tally = {}; draw(); }); draw();
}

const FIGS = {
  'rules-flip': {title: 'Figure · two ways to make software', svg: `<svg viewBox="0 0 640 300" role="img" aria-label="Programming: rules and data go in, answers come out. Machine learning: data and answers go in, rules come out.">
    <text x="24" y="38" font-family="JetBrains Mono" font-size="11" letter-spacing="1.2" fill="#71878f">ORDINARY PROGRAMMING</text>
    ${box(24, 52, 110, 52, 'Rules', '#a5b4fc', 'written by people')}<text x="148" y="84" font-family="Inter" font-size="18" fill="#71878f">+</text>${box(166, 52, 110, 52, 'Data', '#9fd9ec')}
    ${arrow(286, 78, 340, 78)}${box(344, 52, 130, 52, 'Program', '#71878f')}${arrow(484, 78, 506, 78)}${box(510, 52, 106, 52, 'Answers', '#6ee7b7')}
    <text x="24" y="178" font-family="JetBrains Mono" font-size="11" letter-spacing="1.2" fill="#71878f">MACHINE LEARNING</text>
    ${box(24, 192, 110, 52, 'Data', '#9fd9ec')}<text x="148" y="224" font-family="Inter" font-size="18" fill="#71878f">+</text>${box(166, 192, 110, 52, 'Answers', '#6ee7b7', 'examples')}
    ${arrow(286, 218, 340, 218, '#ff2e7e')}${box(344, 192, 130, 52, 'Learning', '#ff2e7e')}${arrow(484, 218, 506, 218, '#ff2e7e')}${box(510, 192, 106, 52, 'Rules', '#fcd34d', 'as a model')}
    <text x="320" y="284" text-anchor="middle" font-family="Source Serif 4" font-style="italic" font-size="15" fill="#a9bcc5">The same pieces, turned around.</text></svg>`},
  'learn-loop': {title: 'Figure · the loop inside all machine learning', svg: `<svg viewBox="0 0 640 330" role="img" aria-label="A loop: guess, compare with the right answer, adjust a little, next example, and back to guess.">
    <defs><marker id="lh" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto"><path d="M1 1 L8 5 L1 9" fill="none" stroke="#6ee7b7" stroke-width="1.6"/></marker></defs>
    <ellipse cx="320" cy="165" rx="190" ry="118" fill="none" stroke="#6ee7b7" stroke-opacity=".25" stroke-dasharray="3 7"/>
    <path d="M412 72 A190 118 0 0 1 508 150" fill="none" stroke="#6ee7b7" stroke-width="1.8" marker-end="url(#lh)"/>
    <path d="M492 222 A190 118 0 0 1 380 278" fill="none" stroke="#6ee7b7" stroke-width="1.8" marker-end="url(#lh)"/>
    <path d="M250 280 A190 118 0 0 1 134 200" fill="none" stroke="#6ee7b7" stroke-width="1.8" marker-end="url(#lh)"/>
    <path d="M140 118 A190 118 0 0 1 234 56" fill="none" stroke="#6ee7b7" stroke-width="1.8" marker-end="url(#lh)"/>
    ${box(250, 22, 140, 56, '1 · Guess', '#9fd9ec', 'make a prediction')}${box(460, 140, 160, 56, '2 · Compare', '#fcd34d', 'with the right answer')}
    ${box(250, 252, 140, 56, '3 · Adjust', '#ff2e7e', 'turn the dials a little')}${box(20, 140, 150, 56, '4 · Next', '#a5b4fc', 'take another example')}
    <text x="320" y="160" text-anchor="middle" font-family="Source Serif 4" font-size="20" font-weight="600" fill="#e9f0f3">repeat</text>
    <text x="320" y="182" text-anchor="middle" font-family="Inter" font-size="12" fill="#a9bcc5">thousands to trillions of times</text></svg>`},
  'ai-circles': {title: 'Figure · circles inside circles', svg: `<svg viewBox="0 0 640 360" role="img" aria-label="Nested circles: artificial intelligence contains machine learning, which contains deep learning, which contains language models.">
    <circle cx="320" cy="190" r="160" fill="#9fd9ec0d" stroke="#9fd9ec" stroke-opacity=".5"/>
    <circle cx="320" cy="222" r="122" fill="#6ee7b70f" stroke="#6ee7b7" stroke-opacity=".55"/>
    <circle cx="320" cy="254" r="86" fill="#fcd34d12" stroke="#fcd34d" stroke-opacity=".6"/>
    <circle cx="320" cy="284" r="52" fill="#fb923c1c" stroke="#fb923c" stroke-opacity=".7"/>
    <text x="320" y="60" text-anchor="middle" font-family="Inter" font-size="15" font-weight="600" fill="#e9f0f3">Artificial intelligence</text>
    <text x="320" y="78" text-anchor="middle" font-family="Inter" font-size="11.5" fill="#a9bcc5">machines doing things that seem to need intelligence</text>
    <text x="320" y="128" text-anchor="middle" font-family="Inter" font-size="14.5" font-weight="600" fill="#e9f0f3">Machine learning</text>
    <text x="320" y="145" text-anchor="middle" font-family="Inter" font-size="11.5" fill="#a9bcc5">learning from examples</text>
    <text x="320" y="196" text-anchor="middle" font-family="Inter" font-size="14" font-weight="600" fill="#e9f0f3">Deep learning</text>
    <text x="320" y="212" text-anchor="middle" font-family="Inter" font-size="11.5" fill="#a9bcc5">large neural networks</text>
    <text x="320" y="282" text-anchor="middle" font-family="Inter" font-size="13" font-weight="600" fill="#e9f0f3">Language</text>
    <text x="320" y="298" text-anchor="middle" font-family="Inter" font-size="13" font-weight="600" fill="#e9f0f3">models</text>
    <text x="72" y="300" font-family="Inter" font-size="11.5" fill="#71878f">rules, search,</text><text x="72" y="315" font-family="Inter" font-size="11.5" fill="#71878f">expert systems</text>
    <text x="520" y="250" font-family="Inter" font-size="11.5" fill="#71878f">spam filters,</text><text x="520" y="265" font-family="Inter" font-size="11.5" fill="#71878f">credit scores</text></svg>`}
};

const TOYS = {bits: {title: 'Try it · one byte', fn: bits}, pixels: {title: 'Try it · a picture is numbers', fn: pixels}, line: {title: 'Try it · slope and intercept', fn: line},
  loss: {title: 'Try it · measuring wrongness', fn: loss}, fit: {title: 'Try it · fit a line, then let the machine', fn: fit},
  descent: {title: 'Try it · walk down the valley', fn: descent}, lookup: {title: 'Try it · a soft lookup', fn: lookup},
  neuron: {title: 'Try it · one neuron decides', fn: neuron}, nexttoken: {title: 'Try it · predict the next word', fn: nexttoken}};

window.GBT = {TOYS, FIGS};
})();
