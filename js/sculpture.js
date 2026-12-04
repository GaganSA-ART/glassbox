/* glassbox · the living sculpture behind the home hero.
   Every idea in the genome is one point of light, strung in reading order along a knotted tube,
   so the form is the course itself and its colours are the turns. It gathers itself when the page
   opens, turns slowly, leans towards the pointer and turns a little further as you scroll.
   It also answers back:
   - when the live route card plays a route, the same ideas light up on the sculpture one by one,
     in step with the card's rows, so you see where that route sits in the whole;
   - point at an idea (on a device with a mouse) and its name appears; click to open it;
   - point at a row in the route card and its idea is ringed on the sculpture.
   With reduced motion it is a still picture that still lights routes. It stops drawing whenever
   it cannot be seen. The canvas is aria-hidden: everything it offers is also a plain link. */
(function(){
  const TAU = Math.PI * 2, GOLD = Math.PI * (3 - Math.sqrt(5));
  const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const clamp = x => x < 0 ? 0 : x > 1 ? 1 : x;
  const ease = x => 1 - Math.pow(1 - clamp(x), 3);

  /* A (2,3) torus knot: one unbroken tube that passes over and under itself. */
  const P = 2, Q = 3, R0 = 1, R1 = 0.42;
  const knot = t => { const r = R0 + R1 * Math.cos(Q * t); return [r * Math.cos(P * t), r * Math.sin(P * t), -R1 * Math.sin(Q * t)]; };
  function frame(t){
    const e = 1e-3, a = knot(t), b = knot(t + e), c = knot(t - e);
    let T = [b[0] - c[0], b[1] - c[1], b[2] - c[2]]; const tl = Math.hypot(...T); T = T.map(x => x / tl);
    let N = [b[0] + c[0] - 2 * a[0], b[1] + c[1] - 2 * a[1], b[2] + c[2] - 2 * a[2]];
    const d = N[0] * T[0] + N[1] * T[1] + N[2] * T[2]; N = [N[0] - d * T[0], N[1] - d * T[1], N[2] - d * T[2]];
    const nl = Math.hypot(...N) || 1; N = N.map(x => x / nl);
    const B = [T[1] * N[2] - T[2] * N[1], T[2] * N[0] - T[0] * N[2], T[0] * N[1] - T[1] * N[0]];
    return {a, N, B};
  }
  /* A repeatable scatter, so the opening gather looks the same every visit. */
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  function mount(host, opts){
    const nothing = {stop(){}, light(){}, focus(){}};
    const ids = opts.ids, colour = opts.colour;
    if (!host || !ids || !ids.length) return nothing;
    const hero = host.parentElement;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const cv = document.createElement('canvas'); cv.className = 'sculpt-cv'; cv.setAttribute('aria-hidden', 'true');
    host.appendChild(cv);
    const tip = document.createElement('div'); tip.className = 'sculpt-tip'; tip.setAttribute('aria-hidden', 'true');
    hero.appendChild(tip);
    const ctx = cv.getContext('2d');

    /* Each idea sits at its place in the reading order along the knot, scattered inside the tube. */
    const n = ids.length, index = new Map(ids.map((id, i) => [id, i]));
    const place = (t, ang, rad) => {
      const f = frame(t), ca = Math.cos(ang), sa = Math.sin(ang);
      const nx = f.N[0] * ca + f.B[0] * sa, ny = f.N[1] * ca + f.B[1] * sa, nz = f.N[2] * ca + f.B[2] * sa;
      return {x: f.a[0] + nx * rad, y: f.a[1] + ny * rad, z: f.a[2] + nz * rad, nx, ny, nz};
    };
    const scatter = (o, s) => { const th = rnd(s) * TAU, ph = Math.acos(2 * rnd(s + 1) - 1), r = 1.7 + rnd(s + 2) * 1.1;
      o.sx = r * Math.sin(ph) * Math.cos(th); o.sy = r * Math.sin(ph) * Math.sin(th); o.sz = r * Math.cos(ph); o.delay = rnd(s + 3) * 0.35; return o; };
    const pts = ids.map((id, i) => scatter(Object.assign(place(TAU * (i + 0.5) / n, i * GOLD, 0.15 * Math.sqrt(0.2 + 0.8 * ((i * 0.618034) % 1))),
      {u: i / n, rgb: hex(colour(id)), id}), i));
    /* Fine dust on the tube's skin gives the form a body; the ideas stay the brighter points. */
    const DUST = Math.round(n * 4);
    for (let j = 0; j < DUST; j++){
      const t = TAU * ((j * 0.7548777) % 1);
      pts.push(scatter(Object.assign(place(t, j * 2.39996 + t * 7, 0.17), {u: t / TAU, dust: true}), n + j));
    }
    const spine = []; for (let i = 0; i <= 360; i++) spine.push(knot(TAU * i / 360));

    let W = 0, H = 0, dpr = 1, raf = 0, alive = true, visible = true, dirty = true;
    const size = () => {
      const r = host.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1);
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();

    /* Pointer: the form leans a little towards it, and the nearest idea can be named and opened. */
    let tx = 0, ty = 0, lx = 0, ly = 0, px = -1, py = -1, over = false, hover = -1, focused = -1;
    const onSculpture = el => el === hero || (el && el.classList && el.classList.contains('hgrid'));
    const onMove = e => {
      const r = host.getBoundingClientRect();
      if (!still){ tx = ((e.clientX - r.left) / r.width - 0.5) * 0.5; ty = ((e.clientY - r.top) / r.height - 0.5) * 0.35; }
      over = canHover && onSculpture(e.target); px = e.clientX - r.left; py = e.clientY - r.top; dirty = true;
      if (still) draw(performance.now()); else kick();
    };
    const onClick = e => { if (hover >= 0 && onSculpture(e.target) && opts.open) opts.open(ids[hover]); };
    window.addEventListener('pointermove', onMove, {passive: true});
    hero.addEventListener('click', onClick);

    /* A route lit in step with the card: indices into pts, the second each one lights, and when it began. */
    let route = null, old = null, aim = null;
    function light(list, times){
      const now = performance.now();
      if (route) old = {r: route, t: now};
      const idx = [], at = [];
      (list || []).forEach((id, k) => { if (index.has(id)){ idx.push(index.get(id)); at.push(still ? 0 : times[k] || 0); } });
      route = idx.length ? {idx, at, t0: now, set: new Set(idx)} : null;
      /* Turn the form so the route's destination swings into the open space beside the card:
         try every angle and keep the one that puts it nearest the spot asked for, in view and towards us. */
      if (route && opts.aim){
        const d = pts[idx[idx.length - 1]], want = opts.aim(W, H), rx = 0.95 + ly, cx = Math.cos(rx), sx = Math.sin(rx);
        const scale = Math.min(W, H) * 0.42, scroll = still ? 0 : Math.min(window.scrollY || 0, 1200) * 0.0011;
        let best = Infinity;
        for (let a = 0; a < 144; a++){
          const ry = a * TAU / 144, cy = Math.cos(ry), sy = Math.sin(ry);
          const x1 = d.x * cy + d.z * sy, z1 = -d.x * sy + d.z * cy, y2 = d.y * cx - z1 * sx, z2 = d.y * sx + z1 * cx, kk = 6 / (6 - z2);
          const X = W / 2 + x1 * scale * kk, Y = H / 2 + y2 * scale * kk;
          const cost = Math.abs(X - want.x) + Math.max(0, want.y0 - Y, Y - want.y1) * 3 + (z2 < 0 ? 60 : 0);
          if (cost < best){ best = cost; aim = ry; }   /* the whole turn, lean and scroll included */
        }
      }
      dirty = true; if (still) draw(now); else kick();
    }
    function focus(id){ focused = id != null && index.has(id) ? index.get(id) : -1; dirty = true; if (still) draw(performance.now()); else kick(); }

    const L = (() => { const v = [-0.45, -0.6, 0.66], l = Math.hypot(...v); return v.map(x => x / l); })();
    const M = pts.length, order = pts.slice(0, n).map((_, i) => i), proj = new Float32Array(M * 4);
    const PULSE = 16, GATHER = 2.4;     /* seconds: the light's trip round the course; the opening gather */
    const born = performance.now(); let last = 0, spd = 1, spin = 0;

    /* A lit idea: a soft halo, and one ring that widens and fades as it lights, like a ripple. */
    function halo(i, on, since){
      const x = proj[i * 4], y = proj[i * 4 + 1], c = pts[i].rgb, k = Math.max(0.75, Math.min(W, H) / 560);
      const gr = ctx.createRadialGradient(x, y, 0, x, y, 16 * k);
      gr.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${(0.34 * on).toFixed(3)})`); gr.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, 16 * k, 0, TAU); ctx.fill();
      if (since >= 0 && since < 1.2){
        const e = ease(since / 1.2);
        ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${(0.7 * (1 - e) * on).toFixed(3)})`; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(x, y, (4 + 20 * e) * k, 0, TAU); ctx.stroke();
      }
    }

    function draw(time){
      dirty = false;
      const s = time / 1000, k = Math.max(0.75, Math.min(W, H) / 560);
      const g = still ? 1 : ease((time - born) / 1000 / GATHER);
      lx += (tx - lx) * 0.04; ly += (ty - ly) * 0.04;
      const scroll = still ? 0 : Math.min(window.scrollY || 0, 1200) * 0.0011;
      const dt = last ? Math.min(0.1, (time - last) / 1000) : 0; last = time;
      spd += ((hover >= 0 ? 0.08 : 1) - spd) * 0.06;   /* slows almost to a stop while you point at an idea */
      if (aim != null){
        /* Glide to the chosen turn, whatever the lean and scroll add, then drift on very slowly. */
        let d = (aim - (spin + lx + scroll)) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU;
        spin += d * Math.min(1, dt * 1.6); aim += dt * spd * TAU / 900;
      } else spin += dt * spd * TAU / 90;
      const ry = (still ? (aim != null ? aim : 0.6) : spin) + lx + scroll, rx = 0.95 + ly + (still ? 0 : Math.sin(s * TAU / 37) * 0.06);
      const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
      const rot = (x, y, z) => { const x1 = x * cy + z * sy, z1 = -x * sy + z * cy; return [x1, y * cx - z1 * sx, y * sx + z1 * cx]; };
      const scale = Math.min(W, H) * 0.42, ox = W * 0.5, oy = H * 0.5, cam = 6;
      ctx.clearRect(0, 0, W, H);

      /* The route, if one is lit: how far into it we are, and how strongly it shows. */
      const el = route ? (time - route.t0) / 1000 : 0;
      const ramt = route ? (still ? 1 : ease(el / 0.5)) : 0;
      const oamt = old && !still ? 1 - ease((time - old.t) / 450) : 0; if (old && oamt <= 0) old = null;
      const dim = 1 - 0.5 * ramt;

      /* The spine: a hairline that gives the light a body. */
      ctx.lineWidth = 1; ctx.strokeStyle = `rgba(21,24,29,${(0.07 * g).toFixed(3)})`; ctx.beginPath();
      spine.forEach((p, i) => { const r = rot(p[0], p[1], p[2]), kk = cam / (cam - r[2]), qx = ox + r[0] * scale * kk, qy = oy + r[1] * scale * kk; i ? ctx.lineTo(qx, qy) : ctx.moveTo(qx, qy); });
      ctx.stroke();

      const head = still ? -1 : (s / PULSE) % 1, thin = W < 600;
      for (let i = 0; i < M; i++){
        const p = pts[i], gi = still ? 1 : ease(((time - born) / 1000 - p.delay) / (GATHER - 0.35));
        const x = p.x + (p.sx - p.x) * (1 - gi), y = p.y + (p.sy - p.y) * (1 - gi), z = p.z + (p.sz - p.z) * (1 - gi);
        const r = rot(x, y, z), kk = cam / (cam - r[2]);
        const nr = rot(p.nx, p.ny, p.nz), lit = Math.max(0, nr[0] * L[0] + nr[1] * L[1] + nr[2] * L[2]);
        proj[i * 4] = ox + r[0] * scale * kk; proj[i * 4 + 1] = oy + r[1] * scale * kk; proj[i * 4 + 2] = r[2]; proj[i * 4 + 3] = 0.28 + 0.72 * lit;
      }

      /* Dust first, as tiny squares in one colour: cheap, and it only has to read as a surface. */
      ctx.fillStyle = 'rgb(120,128,140)';
      const pulseOn = head >= 0 ? 1 - ramt : 0;
      for (let i = n; i < M; i++){
        if (thin && i % 2) continue;
        const z = proj[i * 4 + 2], lum = proj[i * 4 + 3], near = clamp((z + 1.45) / 2.9);
        let d = pulseOn ? Math.abs(pts[i].u - head) : 1; d = Math.min(d, 1 - d);
        ctx.globalAlpha = ((0.04 + 0.42 * lum * lum) * (0.4 + 0.6 * near) * dim + (pulseOn ? clamp(1 - d / 0.035) * 0.2 * pulseOn : 0)) * g;
        const w = (0.9 + 1.2 * near) * k; ctx.fillRect(proj[i * 4] - w / 2, proj[i * 4 + 1] - w / 2, w, w);
      }
      ctx.globalAlpha = 1;

      /* Then the ideas, far to near, so nearer points sit on top. */
      order.sort((a, b) => proj[a * 4 + 2] - proj[b * 4 + 2]);
      for (const i of order){
        const p = pts[i], z = proj[i * 4 + 2], lum = proj[i * 4 + 3], near = clamp((z + 1.45) / 2.9);
        let d = pulseOn ? Math.abs(p.u - head) : 1; d = Math.min(d, 1 - d);
        const glow = pulseOn ? clamp(1 - d / 0.035) * pulseOn : 0;
        let on = 0;
        if (route && route.set.has(i)){ const kx = route.idx.indexOf(i); on = still ? 1 : clamp((el - route.at[kx]) / 0.3) * ramt; }
        if (old && old.r.set.has(i)) on = Math.max(on, oamt);
        const rad = (0.9 + 1.6 * near) * (1 + glow * 0.9 + on * 1.6) * k;
        const a = Math.min(1, ((0.18 + 0.7 * lum) * (0.45 + 0.55 * near) * (on ? 1 : dim) + glow * 0.5 + on * 0.6) * g);
        const c = p.rgb, m = 0.35 * (1 - lum) * (1 - on);   /* shadowed side drifts towards paper */
        ctx.fillStyle = `rgba(${Math.round(c[0] + (250 - c[0]) * m)},${Math.round(c[1] + (250 - c[1]) * m)},${Math.round(c[2] + (247 - c[2]) * m)},${a.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(proj[i * 4], proj[i * 4 + 1], rad, 0, TAU); ctx.fill();
      }

      /* The lit ideas of the route, each in step with its row in the card. */
      if (old && oamt > 0) old.r.idx.forEach(i => halo(i, oamt, -1));
      if (route) route.idx.forEach((i, kx) => { const since = still ? -1 : el - route.at[kx]; if (still || since >= 0) halo(i, ramt * (still ? 1 : clamp(since / 0.3)), since); });

      /* The idea under the pointer, or the one pointed at in the card: a ring and its name. */
      const prev = hover; hover = -1;
      if (over && px >= 0 && g >= 1){
        let best = 13 * 13;
        if (prev >= 0){ const dx = proj[prev * 4] - px, dy = proj[prev * 4 + 1] - py; if (dx * dx + dy * dy < 20 * 20){ hover = prev; best = -1; } }   /* stay with the idea you are on */
        for (let i = 0; i < n; i++){
          if (proj[i * 4] < W * 0.3) continue;              /* the faded edge next to the text is not for pointing at */
          const dx = proj[i * 4] - px, dy = proj[i * 4 + 1] - py, dd = dx * dx + dy * dy;
          if (dd < best){ best = dd; hover = i; }
        }
      }
      const ring = hover >= 0 ? hover : focused;
      hero.style.cursor = hover >= 0 ? 'pointer' : '';
      if (ring >= 0){
        const x = proj[ring * 4], y = proj[ring * 4 + 1], c = pts[ring].rgb;
        ctx.strokeStyle = `rgb(${c[0]},${c[1]},${c[2]})`; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(x, y, 7 * k, 0, TAU); ctx.stroke();
        if (hover >= 0){
          const hr = host.getBoundingClientRect(), er = hero.getBoundingClientRect();
          if (tip.dataset.id !== ids[ring]){ tip.dataset.id = ids[ring]; tip.innerHTML = opts.label ? opts.label(ids[ring]) : ids[ring]; }
          const ax = hr.left - er.left + x, ay = hr.top - er.top + y, flip = ax + 14 + tip.offsetWidth > er.width - 8;
          tip.style.transform = `translate(${Math.round(flip ? ax - 14 - tip.offsetWidth : ax + 14)}px,${Math.round(ay - 14)}px)`;
          tip.classList.add('on');
        } else tip.classList.remove('on');
      } else tip.classList.remove('on');
    }

    /* Keep drawing only while something can be seen. */
    const busy = () => !still || dirty;
    const loop = t => { raf = 0; if (!alive) return; if (!cv.isConnected){ stop(); return; } draw(t); if (visible && !document.hidden && !still) raf = requestAnimationFrame(loop); };
    const kick = () => { if (!raf && alive && visible && !document.hidden && busy()) raf = requestAnimationFrame(loop); };
    const ro = 'ResizeObserver' in window ? new ResizeObserver(() => { size(); dirty = true; still ? draw(performance.now()) : kick(); }) : null;
    if (ro) ro.observe(host);
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(([en]) => { visible = en.isIntersecting; kick(); }) : null;
    if (io) io.observe(host);
    const onVis = () => kick();
    document.addEventListener('visibilitychange', onVis);
    function stop(){
      alive = false; if (raf) cancelAnimationFrame(raf); raf = 0;
      window.removeEventListener('pointermove', onMove); hero.removeEventListener('click', onClick); document.removeEventListener('visibilitychange', onVis);
      if (ro) ro.disconnect(); if (io) io.disconnect(); tip.remove(); hero.style.cursor = '';
    }
    if (still) draw(performance.now()); else kick();
    requestAnimationFrame(() => host.classList.add('on'));
    /* Where an idea is drawn right now, in page coordinates (used by the checks). */
    const where = id => { if (!index.has(id)) return null; const i = index.get(id), r = host.getBoundingClientRect(); return {x: r.left + proj[i * 4], y: r.top + proj[i * 4 + 1], z: proj[i * 4 + 2]}; };
    return {stop, light, focus, where};
  }
  window.GBSculpture = {mount};
})();
