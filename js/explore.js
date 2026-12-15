/* glassbox · step-through figures. A page's "How it works" depth can mark a run of steps
   (::: steps ... ### title ... :::). Where a figure is registered for the idea, the steps
   become a scroll-driven explanation: the figure stays in view and moves on as each step is
   read, with a progress bar, a readout in real units and a credit line. Without a figure,
   or without this file, the steps read as plain headed paragraphs. MIT. */
(() => {
const NS = 'http://www.w3.org/2000/svg';
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const INK = '#15181D', GREY = '#C3C8CF', FAINT = '#E6E8EB', ACC = '#D9952B';
const el = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
const txt = (parent, x, y, s, attrs = {}) => { const t = el('text', {x, y, ...attrs}, parent); t.textContent = s; return t; };
const MONO = {'font-family': 'JetBrains Mono, ui-monospace, monospace', 'font-size': 10.5, 'letter-spacing': '.08em', fill: '#7B828C'};
const SANS = {'font-family': 'Inter, system-ui, sans-serif', 'font-size': 12, fill: INK};
/* A small, repeatable shuffle, so the same page always tells the same story */
const rng = seed => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const choose = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };

/* ---------- Entropy in physics: four coins, a hundred coins, a pack of cards, heat ---------- */
const entropy = {
  credit: 'Every count is worked out exactly. The heat example follows Clausius (1865); the moving energy is illustrative.',
  build(svg){
    const S = [0, 1, 2, 3].map(k => el('g', {class: 'xs', 'data-k': k}, svg));

    // 1 · Four coins: all sixteen sequences, stacked by how many heads they show
    {
      const g = S[0], seqs = [];
      for (let m = 0; m < 16; m++) seqs.push([3, 2, 1, 0].map(b => (m >> b) & 1));
      [0, 1, 2, 3, 4].forEach(h => {
        const cx = 120 + h * 100, list = seqs.filter(s => s.reduce((a, b) => a + b, 0) === h), hot = h === 2;
        list.forEach((s, r) => {
          const row = el('g', {class: 'xin', style: `--d:${(h * 4 + r) * 45}ms`}, g);
          s.forEach((c, j) => el('circle', {cx: cx - 20 + j * 13.5, cy: 238 - r * 19, r: 5.2, fill: c ? (hot ? ACC : INK) : '#fff', stroke: hot ? ACC : INK, 'stroke-width': 1.3}, row));
        });
        txt(g, cx, 266, `${h} head${h === 1 ? '' : 's'}`, {...MONO, 'text-anchor': 'middle'});
        txt(g, cx, 238 - list.length * 19 - 4, hot ? `${list.length} ways` : String(list.length), {...SANS, 'text-anchor': 'middle', 'font-weight': 600, fill: hot ? ACC : INK});
      });
      el('line', {x1: 70, x2: 570, y1: 251, y2: 251, stroke: FAINT}, g);
    }

    // 2 · A hundred coins: how many sequences give each number of heads
    {
      const g = S[1], top = choose(100, 50);
      for (let k = 0; k <= 100; k++){
        const h = 180 * choose(100, k) / top, hot = k >= 40 && k <= 60;
        if (h < 0.4) continue;
        el('rect', {class: 'xbar', x: 69 + k * 5, y: 250 - h, width: 3.6, height: h, fill: hot ? ACC : GREY, style: `--d:${Math.abs(k - 50) * 18}ms`}, g);
      }
      el('line', {x1: 66, x2: 576, y1: 251, y2: 251, stroke: FAINT}, g);
      [[0, '0 heads'], [50, '50'], [100, '100']].forEach(([k, s]) => txt(g, 71 + k * 5, 266, s, {...MONO, 'text-anchor': 'middle'}));
      el('path', {d: 'M269 58v-6h100v6', fill: 'none', stroke: ACC, 'stroke-width': 1.2, class: 'xin', style: '--d:900ms'}, g);
      txt(g, 319, 44, '40 to 60 heads: 96% of all sequences', {...SANS, 'text-anchor': 'middle', fill: ACC, 'font-weight': 600, class: 'xin', style: '--d:900ms'});
    }

    // 3 · A pack of cards: new order, then shuffled
    {
      const g = S[2], ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], suits = ['♠', '♥', '♦', '♣'];
      const W = 27, H = 37, GX = 33, GY = 43, X0 = 320 - (13 * GX - 6) / 2, Y0 = 70;
      const cards = [];
      for (let i = 0; i < 52; i++){
        const c = el('g', {class: 'xcard'}, g);
        el('rect', {width: W, height: H, rx: 4, fill: '#fff', stroke: INK, 'stroke-width': 1.1}, c);
        txt(c, W / 2, 16, ranks[i % 13], {...SANS, 'font-size': 10.5, 'font-weight': 600, 'text-anchor': 'middle'});
        txt(c, W / 2, 29, suits[Math.floor(i / 13)], {...SANS, 'font-size': 10, 'text-anchor': 'middle', fill: '#5B626C'});
        cards.push(c);
      }
      const place = order => order.forEach((card, slot) => { cards[card].style.transform = `translate(${X0 + (slot % 13) * GX}px,${Y0 + Math.floor(slot / 13) * GY}px)`; });
      const label = txt(g, 320, 44, '', {...SANS, 'text-anchor': 'middle', 'font-weight': 600});
      const sorted = [...Array(52).keys()];
      g._reset = () => { place(sorted); label.textContent = 'New order: exactly one way'; label.setAttribute('fill', INK); g.classList.remove('mixed'); };
      g._shuffle = r => { const o = [...sorted]; for (let i = 51; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } place(o); label.textContent = 'Shuffled: one of 8.07 × 10⁶⁷ orders'; label.setAttribute('fill', ACC); g.classList.add('mixed'); };
      g._reset();
    }

    // 4 · Heat: energy wanders from the hot block into the cold one, and stays spread
    {
      const g = S[3];
      el('rect', {x: 90, y: 70, width: 230, height: 170, fill: '#FBF1E4', stroke: INK, 'stroke-width': 1.1}, g);
      el('rect', {x: 320, y: 70, width: 230, height: 170, fill: '#F3F5F8', stroke: INK, 'stroke-width': 1.1}, g);
      txt(g, 205, 58, 'Hot block · 400 K', {...SANS, 'text-anchor': 'middle', 'font-weight': 600});
      txt(g, 435, 58, 'Cold block · 300 K', {...SANS, 'text-anchor': 'middle', 'font-weight': 600});
      txt(g, 320, 266, 'Dots are packets of energy moving at random', {...MONO, 'text-anchor': 'middle'});
      const r = rng(7), dots = [];
      for (let i = 0; i < 48; i++){
        const hot = i < 36, d = {x: hot ? 98 + r() * 214 : 328 + r() * 214, y: 78 + r() * 154};
        const a = r() * Math.PI * 2, v = 38 + r() * 34;   // each packet drifts in a straight line and bounces, turning a little as it goes
        d.x0 = d.x; d.y0 = d.y; d.vx0 = Math.cos(a) * v; d.vy0 = Math.sin(a) * v; d.e = el('circle', {r: 3.4, fill: ACC}, g); dots.push(d);
      }
      const count = txt(g, 320, 290, '', {...MONO, 'text-anchor': 'middle', fill: ACC});
      const draw = () => { let left = 0; dots.forEach(d => { d.e.setAttribute('cx', d.x.toFixed(1)); d.e.setAttribute('cy', d.y.toFixed(1)); if (d.x < 320) left++; }); count.textContent = `${left} packets in the hot block, ${48 - left} in the cold`; };
      g._reset = () => { dots.forEach(d => { d.x = d.x0; d.y = d.y0; d.vx = d.vx0; d.vy = d.vy0; }); draw(); };
      g._step = (rr, dt) => { dots.forEach(d => {
        const t = (rr() - 0.5) * 2.4 * dt, c = Math.cos(t), sn = Math.sin(t), vx = d.vx * c - d.vy * sn; d.vy = d.vx * sn + d.vy * c; d.vx = vx;
        d.x += d.vx * dt; d.y += d.vy * dt;
        if (d.x < 94 || d.x > 546){ d.vx = -d.vx; d.x = Math.min(546, Math.max(94, d.x)); }
        if (d.y < 74 || d.y > 236){ d.vy = -d.vy; d.y = Math.min(236, Math.max(74, d.y)); }
      }); draw(); };
      g._settle = () => { dots.forEach((d, i) => { d.x = i % 2 ? 98 + (i * 37 % 214) : 328 + (i * 53 % 214); d.y = 78 + (i * 29 % 154); }); draw(); };
      g._reset();
    }
    return S;
  },
  readouts: [
    '16 sequences in all. Two heads: <b>W = 6</b>, so <b>S = k<sub>B</sub> ln 6 ≈ 1.79 k<sub>B</sub></b>; all heads: W = 1, S = 0.',
    '2<sup>100</sup> ≈ <b>1.27 × 10<sup>30</sup></b> sequences. Exactly 50 heads: <b>8%</b> of them. All heads: 1 in 1.27 × 10<sup>30</sup>.',
    '52! ≈ <b>8.07 × 10<sup>67</sup></b> orders, against about 10<sup>50</sup> atoms in the Earth. A fair shuffle holds log<sub>2</sub> 52! ≈ <b>225.6 bits</b>.',
    '1000 J from 400 K to 300 K: ΔS = −1000/400 + 1000/300 = −2.50 + 3.33 = <b>+0.83 J/K</b>. Backwards it would be −0.83 J/K, so it never runs that way on its own.'
  ],
  enter(S, k, ctx){
    const g = S[k];
    if (k === 2){ g._reset(); if (!reduce()){ const r = rng(11); ctx.wait(700, () => { g._shuffle(r); ctx.every(2600, () => g._shuffle(r)); }); } else g._shuffle(rng(11)); }
    if (k === 3){ g._reset(); if (reduce()) g._settle(); else { const r = rng(3); ctx.loop(dt => g._step(r, dt)); } }
  }
};

const FIGS = {'entropy-physics': entropy};

function mount(box, id){
  const F = FIGS[id]; if (!F || box.dataset.x) return;
  /* Group the rendered steps: each h3 starts one */
  const steps = []; [...box.children].forEach(n => { if (n.tagName === 'H3') steps.push([n]); else if (steps.length) steps[steps.length - 1].push(n); });
  if (!steps.length) return;
  box.dataset.x = '1';
  const svg = el('svg', {viewBox: '0 0 640 300', role: 'img', 'aria-label': 'A figure that changes with each step below'});
  const S = F.build(svg);
  const n = steps.length;
  box.innerHTML = '';
  box.classList.add('xp');
  const fig = document.createElement('div'); fig.className = 'xfig';
  fig.innerHTML = `<div class="xtop"><span class="xk"></span><b class="xt"></b></div><div class="xbars" role="tablist" aria-label="Steps">${steps.map((s, k) => `<button role="tab" aria-label="Step ${k + 1}: ${s[0].textContent.replace(/"/g, '')}"><i></i></button>`).join('')}</div>`;
  const stage = document.createElement('div'); stage.className = 'xstage'; stage.appendChild(svg); fig.appendChild(stage);
  const read = document.createElement('p'); read.className = 'xread'; read.setAttribute('aria-live', 'polite'); fig.appendChild(read);
  const credit = document.createElement('p'); credit.className = 'xcredit'; credit.textContent = F.credit; fig.appendChild(credit);
  box.appendChild(fig);
  const secs = steps.map((nodes, k) => { const s = document.createElement('section'); s.className = 'xstep'; s.innerHTML = `<span class="xn">Step ${String(k + 1).padStart(2, '0')} of ${String(n).padStart(2, '0')}</span>`; nodes.forEach(x => s.appendChild(x)); box.appendChild(s); return s; });
  const bars = [...fig.querySelectorAll('.xbars button')];
  /* Timers and loops belong to one step; leaving it stops them */
  let at = -1, timers = [], raf = 0;
  const ctx = {
    wait(ms, f){ timers.push(setTimeout(f, ms)); },
    every(ms, f){ timers.push(setInterval(f, ms)); },
    loop(f){ let last = performance.now(); const t = now => { if (!box.isConnected) return; f(Math.min(0.05, (now - last) / 1000)); last = now; raf = requestAnimationFrame(t); }; raf = requestAnimationFrame(t); }
  };
  const stop = () => { timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers = []; cancelAnimationFrame(raf); };
  const show = k => {
    if (k === at) return; at = k; stop();
    S.forEach((g, j) => g.classList.toggle('on', j === k));
    bars.forEach((b, j) => { b.setAttribute('aria-selected', j === k); b.classList.toggle('past', j < k); });
    secs.forEach((s, j) => s.classList.toggle('on', j === k));
    fig.querySelector('.xk').textContent = `${String(k + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
    fig.querySelector('.xt').textContent = steps[k][0].textContent;
    read.innerHTML = F.readouts[k] || '';
    F.enter(S, k, ctx);
  };
  /* The step being read is the last one whose top has passed a line just below the figure */
  const pick = () => {
    if (!box.isConnected){ removeEventListener('scroll', onScroll); return; }
    const line = fig.getBoundingClientRect().bottom + Math.min(innerHeight * 0.18, 140);
    let k = 0; secs.forEach((s, j) => { if (s.getBoundingClientRect().top < line) k = j; });
    show(k);
  };
  let pending = false; const onScroll = () => { if (!pending){ pending = true; requestAnimationFrame(() => { pending = false; pick(); }); } };
  addEventListener('scroll', onScroll, {passive: true});
  bars.forEach((b, k) => b.addEventListener('click', () => {
    const y = secs[k].getBoundingClientRect().top + scrollY - fig.getBoundingClientRect().height - 90;
    scrollTo({top: y, behavior: reduce() ? 'auto' : 'smooth'}); show(k);
  }));
  /* Sit the figure just under whatever is pinned at the top of the page */
  const pinned = document.querySelector('.view.on .lens'), top = pinned ? Math.max(57, pinned.getBoundingClientRect().height + 57) : 64;
  box.style.setProperty('--xtop', `${Math.round(top + 8)}px`);
  show(0); pick();
}

window.GBX = {mount, FIGS};
})();
