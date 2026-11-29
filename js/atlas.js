/* glassbox · the Atlas. Every subject at school, laid out by year, around the AI genome.
   Bridges join the two, each drawn in the colour of what kind of link it is. MIT. */
(() => {
const O = window.GBO, G = window.GBG, W = O.WORLD;
if (!W) return;
const PAIR_IX = {D: 0, R: 1, O: 2, L: 3, P: 0, M: 1, E: 2, C: 3};
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const hash = s => { let x = 2166136261; for (const c of s){ x ^= c.charCodeAt(0); x = Math.imul(x, 16777619); } return (x >>> 0) / 4294967295; };
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
const SHORT_STAGE = ['Primary', 'KS3', 'IGCSE', 'IB'];
const TURNS = O.TURNS.length;

/* Where each genome idea sits along the helix: u counts turns from the left. */
const GU = {};
(() => {
  const cells = {};
  G.ids.forEach(id => { const c = O.byId[id]; if (G.backbone(id)) return; (cells[c.st + c.b] = cells[c.st + c.b] || []).push(id); });
  Object.values(cells).forEach(list => {
    list.sort((a, b) => G.step[a] - G.step[b]);
    list.forEach((id, j) => { const c = O.byId[id]; GU[id] = {u: G.turnIx[c.st] + (PAIR_IX[c.b] + (j + 0.7) / (list.length + 0.4)) / 4, side: O.BASES[c.b].strand === 'science' ? 0 : 1, out: 0}; });
  });
  G.ids.filter(G.backbone).forEach(id => {
    const c = O.byId[id], user = G.firstUse[id] && GU[G.firstUse[id]] ? G.firstUse[id] : null;
    GU[id] = {u: user ? Math.max(0.02, GU[user].u - 0.03 - 0.03 * hash(id)) : G.turnIx[c.st] + 0.05, side: c.b === 'math' ? 0 : 1, out: 0.3 + 0.35 * hash(id + 'r')};
  });
})();
const baseColor = id => O.BASES[O.byId[id].b].color;

function createAtlas(host, {onSelect = () => {}, ambient = false} = {}){
  const wrap = document.createElement('div'); wrap.className = 'atlas';
  const cv = document.createElement('canvas'); cv.setAttribute('role', 'img');
  cv.setAttribute('aria-label', `The Atlas: ${W.SUBJECTS.length} school subjects, each a lane running from Year 1 to Year 13, above and below the double helix of the AI genome. Lines join school topics to the AI ideas they become. The list below the picture gives the same links in words.`);
  const tip = document.createElement('div'); tip.className = 'atip';
  wrap.append(cv, tip); host.appendChild(wrap);
  const ctx = cv.getContext('2d');
  let L = null, dpr = 1;
  const st = {sel: null, year: null, hover: null, t0: 0, pulses: [], lastPulse: 0, threads: [], litW: new Set(), litG: new Set(), cross: [], schoolG: new Set(), learned: new Set(), trace: null};

  /* ---------- Layout ---------- */
  function layout(){
    const w = Math.max(320, wrap.clientWidth || host.clientWidth || 360), wide = w >= 860;
    const pad = wide ? 24 : 12, LW = wide ? 118 : 74, step = wide ? 5 : 3.6, ch = wide ? 3 : 2.4, HH = 36, gapC = 30;
    const cols = wide ? 2 : 1, colW = (w - 2 * pad - (cols - 1) * gapC) / cols;
    const minLH = wide ? 30 : 24, HX = wide ? 156 : 124, gap = wide ? 30 : 24, gapLabels = wide ? 52 : 34;
    const rowOf = {}, rowsOf = {};
    W.SUBJECTS.forEach(s => {
      const cs = W.concepts.filter(c => c.s === s.id).sort((a, b) => a.y[0] - b.y[0] || (b.y[1] - b.y[0]) - (a.y[1] - a.y[0]));
      const ends = [];
      cs.forEach(c => { let r = ends.findIndex(e => e < c.y[0]); if (r < 0){ r = ends.length; ends.push(0); } ends[r] = c.y[1]; rowOf[c.id] = r; });
      rowsOf[s.id] = ends.length;
    });
    const laneH = sid => Math.max(minLH, (wide ? 14 : 10) + rowsOf[sid] * step);
    const lanes = {}, caps = {}, headers = [];
    let y = pad;
    const band = (subs, label) => {
      headers.push({y, label});
      y += HH;
      for (let i = 0; i < subs.length; i += cols){
        const row = subs.slice(i, i + cols), h = Math.max(...row.map(s => laneH(s.id)));
        row.forEach((s, k) => { const x0 = pad + k * (colW + gapC); lanes[s.id] = {x0, y, h, w: colW, ax0: x0 + LW, ax1: x0 + colW - 6}; });
        y += h;
      }
    };
    const sci = W.SUBJECTS.filter(s => s.band === 'sci'), hum = W.SUBJECTS.filter(s => s.band === 'hum');
    band(sci, 'Sciences, maths and technology');
    const topEnd = y; y += gap;
    const hy = y + HX / 2, A = HX * 0.3; y += HX + gapLabels;
    const botStart = y;
    band(hum, 'People, society, language and the arts');
    const H = y + pad;
    const yr = (lane, yv) => lane.ax0 + (yv - 1) / 13 * (lane.ax1 - lane.ax0);
    W.concepts.forEach(c => {
      const ln = lanes[c.s], rows = rowsOf[c.s], off = (ln.h - rows * step) / 2;
      caps[c.id] = {x0: yr(ln, c.y[0]) + 1.5, x1: yr(ln, c.y[1] + 1) - 1.5, cy: ln.y + off + rowOf[c.id] * step + step / 2, band: W.subjectById[c.s].band};
    });
    const hx0 = pad + (wide ? 30 : 6), hx1 = w - pad - (wide ? 30 : 6);
    L = {w, H, wide, pad, LW, ch, cols, colW, gapC, lanes, caps, headers, topEnd, botStart, hy, A, HX, hx0, hx1, yr, wpt: wide ? 1 : 0.5};
    dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(w * dpr); cv.height = Math.round(H * dpr);
    cv.style.width = w + 'px'; cv.style.height = H + 'px';
  }

  /* ---------- Geometry at a moment in time ---------- */
  let phase = 0;
  const gpos = id => {
    const g = GU[id]; if (!g) return null;
    const a = 2 * Math.PI * g.u * L.wpt + phase + g.side * Math.PI;
    return {x: L.hx0 + g.u / TURNS * (L.hx1 - L.hx0), y: L.hy + L.A * (1 + g.out) * Math.sin(a), z: Math.cos(a)};
  };
  const capStart = id => { const c = L.caps[id]; return {x: Math.min(c.x0 + 4, (c.x0 + c.x1) / 2), y: c.cy}; };
  const capMin = id => L.lanes[W.byId[id].s].ax0;
  const curve = (p, q) => {
    const my = p.y < L.hy ? (L.topEnd + L.hy) / 2 + (p.y - L.topEnd) * 0.15 : (L.botStart + L.hy) / 2 + (p.y - L.botStart) * 0.15;
    const c1 = {x: p.x, y: p.y < q.y ? Math.max(p.y + 20, my) : Math.min(p.y - 20, my)}, c2 = {x: q.x, y: my};
    return t => { const u = 1 - t; return {x: u*u*u*p.x + 3*u*u*t*c1.x + 3*u*t*t*c2.x + t*t*t*q.x, y: u*u*u*p.y + 3*u*u*t*c1.y + 3*u*t*t*c2.y + t*t*t*q.y}; };
  };

  /* ---------- Selection ---------- */
  function computeSel(){
    st.threads = []; st.litW = new Set(); st.litG = new Set(); st.cross = [];
    const s = st.sel; if (!s) return;
    if (s.kind === 'w'){
      const c = W.byId[s.id]; st.litW.add(c.id);
      c.b.forEach(([g, type]) => { st.threads.push({w: c.id, g, type}); st.litG.add(g); });
      (W.cross[c.id] || []).forEach(x => { st.cross.push({a: c.id, b: x.w, type: x.type}); st.litW.add(x.w); });
    } else if (s.kind === 'g'){
      st.litG.add(s.id);
      (W.toGenome[s.id] || []).forEach(x => { st.threads.push({w: x.w, g: s.id, type: x.type}); st.litW.add(x.w); });
    } else if (s.kind === 's'){
      W.concepts.filter(c => c.s === s.id).forEach(c => { st.litW.add(c.id); c.b.forEach(([g, type]) => { st.threads.push({w: c.id, g, type, thin: true}); st.litG.add(g); }); });
    }
  }
  function computeYear(){
    st.learned = new Set(); st.schoolG = new Set();
    if (!st.year) return;
    W.concepts.forEach(c => { if (c.y[0] <= st.year){ st.learned.add(c.id); c.b.forEach(([g, type]) => { if (type !== 'false') st.schoolG.add(g); }); } });
  }

  /* ---------- Drawing ---------- */
  const labelPill = (text, x, y, color, placed, dir = -1, strong = false, minX = 4) => {
    ctx.font = `${strong ? 600 : 500} ${L.wide ? 12 : 11}px Inter, system-ui, sans-serif`;
    const maxW = L.w - 16;
    if (ctx.measureText(text).width + 14 > maxW){ while (text.length > 4 && ctx.measureText(text + '…').width + 14 > maxW) text = text.slice(0, -1); text = text.trimEnd() + '…'; }
    const tw = ctx.measureText(text).width, w = tw + 14, h = 20;
    let lx = Math.max(minX, Math.min(L.w - w - 4, x - w / 2)), ly = y + (dir < 0 ? -h - 8 : 8);
    for (let k = 0; k < 6 && placed.some(r => lx < r.x + r.w && lx + w > r.x && ly < r.y + r.h && ly + h > r.y); k++) ly += dir * (h + 3);
    placed.push({x: lx, y: ly, w, h});
    ctx.fillStyle = 'rgba(4,17,25,.92)'; ctx.strokeStyle = rgba(color, 0.55); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(lx, ly, w, h, 6) : ctx.rect(lx, ly, w, h); ctx.fill(); ctx.stroke();
    ctx.fillStyle = strong ? '#f4f7f8' : '#d5e0e5'; ctx.textBaseline = 'middle'; ctx.fillText(text, lx + 7, ly + h / 2 + 0.5);
  };
  function draw(now){
    const ctxW = L.w; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, ctxW, L.H);
    const sel = st.sel, any = !!sel || !!st.trace, focus = any ? st.litW : null;
    ctx.textBaseline = 'middle';

    // Band headers: the school stages along the year axis
    L.headers.forEach((h, bi) => {
      for (let k = 0; k < L.cols; k++){
        const x0 = L.pad + k * (L.colW + L.gapC), ax0 = x0 + L.LW, ax1 = x0 + L.colW - 6, yr = v => ax0 + (v - 1) / 13 * (ax1 - ax0);
        ctx.font = `600 10px "JetBrains Mono", ui-monospace, monospace`; ctx.fillStyle = '#71878f';
        if (k === 0) ctx.fillText(h.label.toUpperCase(), x0, h.y + 6);
        W.STAGES.forEach((s, i) => {
          const a = yr(s.from), b = yr(s.to + 1);
          ctx.fillStyle = `rgba(255,255,255,${i % 2 ? 0.05 : 0.09})`; ctx.fillRect(a + 1, h.y + 28, b - a - 2, 3);
          if (bi === 0 || !L.wide){
            ctx.font = `500 ${L.wide ? 10.5 : 9.5}px Inter, system-ui, sans-serif`; ctx.fillStyle = '#71878f';
            const t = L.wide && b - a > 70 ? s.name : SHORT_STAGE[i];
            if (ctx.measureText(t).width < b - a - 4) ctx.fillText(t, a + 2, h.y + 20);
          }
        });
      }
    });
    // Lanes: subject name and its year axis
    W.SUBJECTS.forEach(s => {
      const ln = L.lanes[s.id], F = W.FIELDS[s.field], on = !any || [...st.litW].some(id => W.byId[id].s === s.id) || (sel && sel.kind === 's' && sel.id === s.id);
      const hov = st.hover && st.hover.kind === 's' && st.hover.id === s.id;
      ctx.globalAlpha = on ? 1 : 0.35;
      ctx.fillStyle = F.color; ctx.beginPath(); ctx.arc(ln.x0 + 4, ln.y + ln.h / 2, 3, 0, 7); ctx.fill();
      ctx.font = `${hov || (sel && sel.kind === 's' && sel.id === s.id) ? 600 : 500} ${L.wide ? 12.5 : 11}px Inter, system-ui, sans-serif`;
      ctx.fillStyle = hov ? '#ffffff' : '#c9d6dc'; ctx.fillText(L.wide ? s.name : s.short, ln.x0 + 12, ln.y + ln.h / 2 + 0.5);
      ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(ln.ax0, ln.y + ln.h - 0.5); ctx.lineTo(ln.ax1, ln.y + ln.h - 0.5); ctx.stroke();
      ctx.globalAlpha = 1;
    });
    // The year you are in
    if (st.year){
      for (let k = 0; k < L.cols; k++){
        const x0 = L.pad + k * (L.colW + L.gapC), ax0 = x0 + L.LW, ax1 = x0 + L.colW - 6, x = ax0 + st.year / 13 * (ax1 - ax0);
        [[L.headers[0].y + 32, L.topEnd], [L.headers[1].y + 32, L.H - L.pad]].forEach(([a, b]) => {
          ctx.strokeStyle = 'rgba(252,211,77,.55)'; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(x, a); ctx.lineTo(x, b); ctx.stroke(); ctx.setLineDash([]);
        });
        ctx.font = `600 ${L.wide ? 10.5 : 9.5}px "JetBrains Mono", ui-monospace, monospace`; ctx.fillStyle = '#fcd34d';
        const lab = `YOU · Y${st.year}`, lw = ctx.measureText(lab).width;
        ctx.fillText(lab, Math.min(x + 6, x0 + L.colW - lw - 4), L.topEnd + 10);
      }
    }
    // Capsules: each school topic, from the year it starts to the year it ends
    W.concepts.forEach(c => {
      const p = L.caps[c.id], F = W.FIELDS[W.subjectById[c.s].field];
      const lit = focus ? focus.has(c.id) : true, hov = st.hover && st.hover.kind === 'w' && st.hover.id === c.id;
      const learned = st.year ? st.learned.has(c.id) : true;
      let a = lit ? (learned ? 0.9 : 0.4) : 0.1; if (hov) a = 1;
      ctx.fillStyle = rgba(F.color, a);
      const h = hov || (sel && sel.kind === 'w' && sel.id === c.id) ? 5 : L.ch;
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(p.x0, p.cy - h / 2, Math.max(4, p.x1 - p.x0), h, h / 2) : ctx.rect(p.x0, p.cy - h / 2, p.x1 - p.x0, h); ctx.fill();
    });

    // The helix: two strands, rungs, and every idea in the genome
    if (!reduce() && !ambientStill) phase = now * 0.00018;
    const strand = side => {
      for (let u = -0.08; u < TURNS + 0.08; u += 0.025){
        const a1 = 2 * Math.PI * u * L.wpt + phase + side * Math.PI, a2 = 2 * Math.PI * (u + 0.025) * L.wpt + phase + side * Math.PI;
        const z = Math.cos(a1); ctx.strokeStyle = side ? `rgba(94,200,230,${0.1 + 0.22 * (z + 1) / 2})` : `rgba(233,226,208,${0.1 + 0.22 * (z + 1) / 2})`;
        ctx.lineWidth = 1 + (z + 1) / 2; ctx.beginPath();
        ctx.moveTo(L.hx0 + u / TURNS * (L.hx1 - L.hx0), L.hy + L.A * Math.sin(a1)); ctx.lineTo(L.hx0 + (u + 0.025) / TURNS * (L.hx1 - L.hx0), L.hy + L.A * Math.sin(a2)); ctx.stroke();
      }
    };
    for (let u = 0.0625; u < TURNS; u += 0.125){
      const a = 2 * Math.PI * u * L.wpt + phase, x = L.hx0 + u / TURNS * (L.hx1 - L.hx0);
      ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, L.hy + L.A * Math.sin(a)); ctx.lineTo(x, L.hy + L.A * Math.sin(a + Math.PI)); ctx.stroke();
    }
    strand(0); strand(1);
    // Turn labels
    O.TURNS.forEach((t, i) => {
      const x = L.hx0 + (i + 0.5) / TURNS * (L.hx1 - L.hx0), lit = st.litG.size && [...st.litG].some(g => O.byId[g].st === t.id);
      ctx.font = `600 ${L.wide ? 10.5 : 9.5}px "JetBrains Mono", ui-monospace, monospace`; ctx.textAlign = 'center';
      ctx.fillStyle = rgba(t.color, lit ? 1 : 0.55);
      ctx.fillText(L.wide ? `TURN ${t.n}` : `${t.n}`, x, L.hy + L.HX / 2 + 8);
      const turnW = (L.hx1 - L.hx0) / TURNS;
      if (L.wide && turnW > 120 && (lit || (!any && turnW > 150))){ ctx.font = `500 10px Inter, system-ui, sans-serif`; ctx.fillStyle = lit ? '#c9d6dc' : '#5f747c'; ctx.fillText(t.title, x, L.hy + L.HX / 2 + 22); }
      ctx.textAlign = 'left';
    });
    const pos = {};
    G.ids.forEach(id => { const p = gpos(id); if (p) pos[id] = p; });
    L.pos = pos;
    G.ids.forEach(id => {
      const p = pos[id]; if (!p) return;
      const lit = st.litG.has(id), school = st.schoolG.has(id), hov = st.hover && st.hover.kind === 'g' && st.hover.id === id;
      const depth = 0.55 + 0.45 * (p.z + 1) / 2;
      let r = 1.3 * depth, a = 0.35 * depth;
      if (school){ r = 2.2 * depth; a = 0.85; }
      if (W.toGenome[id] && !any && !st.year){ r = Math.max(r, 1.8 * depth); a = Math.max(a, 0.6); }
      if (any && !lit){ a *= 0.4; }
      if (lit){ r = 4; a = 1; }
      if (hov){ r = 5; a = 1; }
      const col = baseColor(id);
      if (lit || hov){ ctx.fillStyle = rgba(col, 0.18); ctx.beginPath(); ctx.arc(p.x, p.y, r * 3, 0, 7); ctx.fill(); }
      ctx.fillStyle = rgba(col, a); ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fill();
    });

    // Bridges for the current selection
    const placed = [];
    const since = now - st.t0, k0 = reduce() ? 1 : Math.min(1, since / 900);
    st.threads.forEach((th, i) => {
      const T = W.TYPES[th.type], p = capStart(th.w), q = pos[th.g]; if (!q) return;
      const f = curve(p, q), n = 48, upto = Math.max(1, Math.round(n * Math.min(1, k0 * (1 + i * 0.04))));
      ctx.strokeStyle = rgba(T.color, th.thin ? 0.4 : 0.85); ctx.lineWidth = th.thin ? 1 : 1.7; ctx.setLineDash(T.dash);
      ctx.beginPath(); for (let j = 0; j <= upto; j++){ const pt = f(j / n); j ? ctx.lineTo(pt.x, pt.y) : ctx.moveTo(pt.x, pt.y); } ctx.stroke(); ctx.setLineDash([]);
      if (!reduce() && k0 >= 1 && !th.thin){
        const t = ((now / 1700) + i * 0.23) % 1, pt = f(t);
        ctx.fillStyle = rgba(T.color, 0.25); ctx.beginPath(); ctx.arc(pt.x, pt.y, 6, 0, 7); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(pt.x, pt.y, 2, 0, 7); ctx.fill();
      }
    });
    st.cross.forEach(cr => {
      const a = capStart(cr.a), b = capStart(cr.b), T = W.TYPES[cr.type];
      const mx = (a.x + b.x) / 2, my = Math.min(a.y, b.y) - 26 - Math.abs(a.x - b.x) * 0.08;
      const sameBand = L.caps[cr.a].band === L.caps[cr.b].band;
      ctx.strokeStyle = rgba(T.color, 0.6); ctx.lineWidth = 1.3; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(a.x, a.y);
      if (sameBand) ctx.quadraticCurveTo(mx, my, b.x, b.y); else ctx.bezierCurveTo(a.x - 40, L.hy, b.x - 40, L.hy, b.x, b.y);
      ctx.stroke(); ctx.setLineDash([]);
    });
    // A traced route: an answer's path, segment by segment, with a light running along it
    if (st.trace){
      const tr = st.trace, pt = id => W.byId[id] ? capStart(id) : pos[id];
      const pts = tr.steps.map(s => pt(s.id));
      const segs = [];
      for (let i = 1; i < pts.length; i++){
        const p = pts[i - 1], q = pts[i]; if (!p || !q) continue;
        const aTopic = !!W.byId[tr.steps[i - 1].id], bTopic = !!W.byId[tr.steps[i].id];
        let f;
        if (aTopic !== bTopic) f = aTopic ? curve(p, q) : (t => curve(q, p)(1 - t));
        else { const mx = (p.x + q.x) / 2, lift = aTopic ? -26 : (Math.abs(q.x - p.x) * 0.18 + 18) * (i % 2 ? -1 : 1), my = (p.y + q.y) / 2 + lift;
          f = t => { const u = 1 - t; return {x: u*u*p.x + 2*u*t*mx + t*t*q.x, y: u*u*p.y + 2*u*t*my + t*t*q.y}; }; }
        segs.push({f, color: tr.steps[i].color || '#9fd9ec', dash: tr.steps[i].dash || []});
      }
      const since = now - tr.t0, per = reduce() ? 0 : 420;
      segs.forEach((sg, i) => {
        const k = per ? Math.max(0, Math.min(1, (since - i * per) / per)) : 1; if (!k) return;
        const n = 40; ctx.strokeStyle = rgba(sg.color, 0.95); ctx.lineWidth = 2.2; ctx.setLineDash(sg.dash);
        ctx.beginPath(); for (let j = 0; j <= Math.round(n * k); j++){ const q = sg.f(j / n); j ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); } ctx.stroke(); ctx.setLineDash([]);
      });
      pts.forEach((p, i) => { if (!p) return; const on = !per || since > (i - 0.5) * per; if (!on) return;
        ctx.fillStyle = 'rgba(159,217,236,.22)'; ctx.beginPath(); ctx.arc(p.x, p.y, 10, 0, 7); ctx.fill();
        ctx.fillStyle = '#f4f7f8'; ctx.beginPath(); ctx.arc(p.x, p.y, i === 0 || i === pts.length - 1 ? 4.5 : 3.2, 0, 7); ctx.fill(); });
      if (per && since > segs.length * per && segs.length){
        const total = segs.length, t = ((now - tr.t0) / (900 * Math.max(2, total))) % 1, at = t * total, si = Math.min(total - 1, Math.floor(at)), q = segs[si].f(at - si);
        ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.beginPath(); ctx.arc(q.x, q.y, 7, 0, 7); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(q.x, q.y, 2.4, 0, 7); ctx.fill();
      }
      const many = pts.length > 7;
      tr.steps.forEach((s, i) => { const p = pts[i]; if (!p) return; if (many && i && i < pts.length - 1 && i % 2) return;
        const isT = !!W.byId[s.id], name = isT ? W.byId[s.id].t : O.byId[s.id].t;
        labelPill(name, isT ? p.x + 20 : p.x, p.y, s.color || '#9fd9ec', placed, p.y < L.hy ? -1 : 1, i === 0 || i === pts.length - 1, isT ? capMin(s.id) : 4); });
    }
    // Labels for what is lit
    if (sel){
      if (sel.kind === 'w'){
        const c = W.byId[sel.id], p = capStart(c.id);
        labelPill(c.t, p.x + 20, p.y, W.FIELDS[W.subjectById[c.s].field].color, placed, p.y < L.hy ? -1 : 1, true, capMin(c.id));
        (W.cross[c.id] || []).forEach(x => { const q = capStart(x.w); labelPill(W.byId[x.w].t, q.x + 20, q.y, W.FIELDS[W.subjectById[W.byId[x.w].s].field].color, placed, q.y < L.hy ? -1 : 1, false, capMin(x.w)); });
        c.b.forEach(([g, type]) => { const q = pos[g]; if (q) labelPill(O.byId[g].t, q.x, q.y, W.TYPES[type].color, placed, q.y < L.hy ? -1 : 1); });
      } else if (sel.kind === 'g'){
        const q = pos[sel.id]; if (q) labelPill(O.byId[sel.id].t, q.x, q.y, baseColor(sel.id), placed, 1, true);
        (W.toGenome[sel.id] || []).slice(0, 8).forEach(x => { const p = capStart(x.w); labelPill(W.byId[x.w].t, p.x + 20, p.y, W.TYPES[x.type].color, placed, p.y < L.hy ? -1 : 1, false, capMin(x.w)); });
      }
    }

    // While nobody is choosing, bridges light up one by one
    if (!any && !reduce() && !st.hover){
      if (now - st.lastPulse > 2300){ st.lastPulse = now; const c = W.concepts[Math.floor(Math.random() * W.concepts.length)], b = c.b[Math.floor(Math.random() * c.b.length)]; st.pulses.push({w: c.id, g: b[0], type: b[1], t0: now}); }
      st.pulses = st.pulses.filter(pu => now - pu.t0 < 3200);
      st.pulses.forEach(pu => {
        const T = W.TYPES[pu.type], p = capStart(pu.w), q = pos[pu.g]; if (!q) return;
        const age = (now - pu.t0) / 3200, f = curve(p, q), alpha = age < 0.75 ? 1 : 1 - (age - 0.75) / 0.25, k = Math.min(1, age / 0.35), n = 40;
        ctx.globalAlpha = alpha; ctx.strokeStyle = rgba(T.color, 0.75); ctx.lineWidth = 1.5; ctx.setLineDash(T.dash);
        ctx.beginPath(); for (let j = 0; j <= Math.round(n * k); j++){ const pt = f(j / n); j ? ctx.lineTo(pt.x, pt.y) : ctx.moveTo(pt.x, pt.y); } ctx.stroke(); ctx.setLineDash([]);
        const head = f(k); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(head.x, head.y, 2.2, 0, 7); ctx.fill();
        if (k >= 1){
          ctx.fillStyle = rgba(baseColor(pu.g), 0.3); ctx.beginPath(); ctx.arc(q.x, q.y, 9, 0, 7); ctx.fill();
          labelPill(L.wide ? `${W.byId[pu.w].t}  →  ${O.byId[pu.g].t}` : `${W.subjectById[W.byId[pu.w].s].short}  →  ${O.byId[pu.g].t}`, q.x, q.y, T.color, placed, q.y < L.hy ? 1 : -1);
        }
        ctx.globalAlpha = 1;
      });
    }
  }

  /* ---------- Pointer ---------- */
  function pick(x, y){
    let best = null, bd = 9;
    if (L.pos) G.ids.forEach(id => { const p = L.pos[id]; if (!p) return; const d = Math.hypot(p.x - x, p.y - y); if (d < bd && (W.toGenome[id] || d < 5)){ bd = d; best = {kind: 'g', id}; } });
    if (best) return best;
    let wb = null, wd = 6;
    W.concepts.forEach(c => { const p = L.caps[c.id]; const dx = x < p.x0 ? p.x0 - x : x > p.x1 ? x - p.x1 : 0, d = Math.hypot(dx, y - p.cy); if (d < wd){ wd = d; wb = {kind: 'w', id: c.id}; } });
    if (wb) return wb;
    for (const s of W.SUBJECTS){ const ln = L.lanes[s.id]; if (x >= ln.x0 && x < ln.ax0 && y >= ln.y && y < ln.y + ln.h) return {kind: 's', id: s.id}; }
    return null;
  }
  const yearsLabel = c => c.y[0] === c.y[1] ? `Year ${c.y[0]}` : `Years ${c.y[0]}–${c.y[1]}`;
  function showTip(h, x, y){
    if (!h){ tip.classList.remove('on'); return; }
    let html = '';
    if (h.kind === 'w'){ const c = W.byId[h.id], s = W.subjectById[c.s]; html = `<small style="color:${W.FIELDS[s.field].color}">${s.name} · ${yearsLabel(c)}</small><b>${c.t}</b><span>${c.b.length} link${c.b.length === 1 ? '' : 's'} into AI</span>`; }
    else if (h.kind === 'g'){ const c = O.byId[h.id], t = O.stageById[c.st]; html = `<small style="color:${t.color}">AI genome · Turn ${t.n}</small><b>${c.t}</b><span>${(W.toGenome[h.id] || []).length} school topic${(W.toGenome[h.id] || []).length === 1 ? '' : 's'} lead here</span>`; }
    else { const s = W.subjectById[h.id]; html = `<small style="color:${W.FIELDS[s.field].color}">${W.FIELDS[s.field].name}</small><b>${s.name}</b><span>${W.concepts.filter(c => c.s === s.id).length} topics</span>`; }
    tip.innerHTML = html; tip.classList.add('on');
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    tip.style.transform = `translate(${Math.max(4, Math.min(L.w - tw - 4, x - tw / 2))}px, ${y - th - 14 < 0 ? y + 16 : y - th - 14}px)`;
  }
  const local = ev => { const r = cv.getBoundingClientRect(); return {x: ev.clientX - r.left, y: ev.clientY - r.top}; };
  let down = null;
  cv.addEventListener('pointermove', ev => {
    if (ev.pointerType === 'touch') return;
    const {x, y} = local(ev), h = pick(x, y);
    st.hover = h; cv.style.cursor = h ? 'pointer' : 'default'; showTip(h, x, y);
  });
  cv.addEventListener('pointerleave', () => { st.hover = null; showTip(null); });
  cv.addEventListener('pointerdown', ev => { down = local(ev); });
  cv.addEventListener('pointerup', ev => {
    const p = local(ev); if (!down || Math.hypot(p.x - down.x, p.y - down.y) > 8) return;
    const h = pick(p.x, p.y); down = null;
    if (ev.pointerType === 'touch' && h){ showTip(h, p.x, p.y); setTimeout(() => showTip(null), 1600); }
    if (h) onSelect(h);
  });

  /* ---------- Loop ---------- */
  let raf = 0, visible = true, ambientStill = false;
  const tick = now => { raf = requestAnimationFrame(tick); if (!visible || document.hidden || !L) return; draw(now); };
  const ro = new ResizeObserver(() => { layout(); if (reduce()) draw(performance.now()); });
  ro.observe(wrap);
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; }); io.observe(wrap);
  layout(); raf = requestAnimationFrame(tick);

  return {
    el: wrap,
    select(s){ st.trace = null; st.sel = s && (s.kind === 'w' ? W.byId[s.id] : s.kind === 'g' ? O.byId[s.id] : W.subjectById[s.id]) ? s : null; st.t0 = performance.now(); st.pulses = []; computeSel(); },
    /* Light a route: steps are [{id, color, dash}], topics and ideas in order. */
    trace(steps){
      st.sel = null; st.pulses = []; st.threads = []; st.cross = [];
      st.trace = steps && steps.length ? {steps: steps.filter(s => W.byId[s.id] || O.byId[s.id]), t0: performance.now()} : null;
      st.litW = new Set((st.trace ? st.trace.steps : []).filter(s => W.byId[s.id]).map(s => s.id));
      st.litG = new Set((st.trace ? st.trace.steps : []).filter(s => O.byId[s.id]).map(s => s.id));
    },
    setYear(y){ st.year = y || null; computeYear(); },
    stats(){ return {learned: st.learned.size, schoolG: st.schoolG.size}; },
    destroy(){ cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); wrap.remove(); }
  };
}
window.GBA = {createAtlas};
})();
