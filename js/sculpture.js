/* glassbox · the living sculpture behind the home hero.
   Every idea in the genome is one point of light. The ideas are strung in reading order along a
   knotted tube, so the form is the course itself: a slow pulse of light travels along it the way a
   learner does, and the colours are the turns. It turns slowly, leans towards the pointer, and
   rests as a still picture when the reader prefers less motion. Decorative only: aria-hidden. */
(function(){
  const TAU = Math.PI * 2, GOLD = Math.PI * (3 - Math.sqrt(5));
  const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];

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

  function mount(host, opts){
    const ids = opts.ids, colour = opts.colour;
    if (!host || !ids || !ids.length) return () => {};
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cv = document.createElement('canvas'); cv.className = 'sculpt-cv'; cv.setAttribute('aria-hidden', 'true');
    host.appendChild(cv);
    const ctx = cv.getContext('2d');

    /* Each idea sits at its place in the reading order along the knot, scattered inside the tube. */
    const n = ids.length;
    const pts = ids.map((id, i) => {
      const t = TAU * (i + 0.5) / n, f = frame(t);
      const ang = i * GOLD, rad = 0.15 * Math.sqrt(0.2 + 0.8 * ((i * 0.618034) % 1));
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const nx = f.N[0] * ca + f.B[0] * sa, ny = f.N[1] * ca + f.B[1] * sa, nz = f.N[2] * ca + f.B[2] * sa;
      return {x: f.a[0] + nx * rad, y: f.a[1] + ny * rad, z: f.a[2] + nz * rad, nx, ny, nz, u: i / n, rgb: hex(colour(id))};
    });
    /* Fine dust on the tube's skin gives the form a body; the ideas stay the brighter points. */
    const DUST = Math.round(n * 4);
    for (let j = 0; j < DUST; j++){
      const t = TAU * ((j * 0.7548777) % 1), f = frame(t), ang = j * 2.39996 + t * 7, rad = 0.17;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const nx = f.N[0] * ca + f.B[0] * sa, ny = f.N[1] * ca + f.B[1] * sa, nz = f.N[2] * ca + f.B[2] * sa;
      pts.push({x: f.a[0] + nx * rad, y: f.a[1] + ny * rad, z: f.a[2] + nz * rad, nx, ny, nz, u: t / TAU, rgb: [120, 128, 140], dust: true});
    }
    const spine = []; for (let i = 0; i <= 360; i++) spine.push(knot(TAU * i / 360));

    let W = 0, H = 0, dpr = 1, raf = 0, alive = true, visible = true;
    const size = () => {
      const r = host.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1);
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();

    /* Pointer: the form leans a little towards it. Eased, never jumpy. */
    let tx = 0, ty = 0, lx = 0, ly = 0;
    const onMove = e => { const r = host.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - 0.5) * 0.5; ty = ((e.clientY - r.top) / r.height - 0.5) * 0.35; };
    if (!still) window.addEventListener('pointermove', onMove, {passive: true});

    const L = (() => { const v = [-0.45, -0.6, 0.66], l = Math.hypot(...v); return v.map(x => x / l); })();
    const M = pts.length, order = pts.slice(0, n).map((_, i) => i), proj = new Float32Array(M * 4);
    const PULSE = 16;   /* seconds for the light to travel the whole course */

    function draw(time){
      const s = time / 1000;
      lx += (tx - lx) * 0.04; ly += (ty - ly) * 0.04;
      const ry = (still ? 0.6 : s * TAU / 90) + lx, rx = 0.95 + ly + (still ? 0 : Math.sin(s * TAU / 37) * 0.06);
      const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
      const rot = (x, y, z) => { const x1 = x * cy + z * sy, z1 = -x * sy + z * cy; return [x1, y * cx - z1 * sx, y * sx + z1 * cx]; };
      const scale = Math.min(W, H) * 0.42, ox = W * 0.5, oy = H * 0.5, cam = 6;
      const pp = (x, y, z) => { const k = cam / (cam - z); return [ox + x * scale * k, oy + y * scale * k, k]; };
      ctx.clearRect(0, 0, W, H);

      /* The spine: a hairline that gives the light a body. */
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(21,24,29,.07)'; ctx.beginPath();
      spine.forEach((p, i) => { const r = rot(p[0], p[1], p[2]), q = pp(r[0], r[1], r[2]); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); });
      ctx.stroke();

      const head = still ? -1 : (s / PULSE) % 1, thin = W < 600;
      for (let i = 0; i < M; i++){
        const p = pts[i], r = rot(p.x, p.y, p.z), q = pp(r[0], r[1], r[2]);
        const nr = rot(p.nx, p.ny, p.nz), lit = Math.max(0, nr[0] * L[0] + nr[1] * L[1] + nr[2] * L[2]);
        proj[i * 4] = q[0]; proj[i * 4 + 1] = q[1]; proj[i * 4 + 2] = r[2]; proj[i * 4 + 3] = 0.28 + 0.72 * lit;
      }
      const k = Math.max(0.75, Math.min(W, H) / 560);
      /* Dust first, as tiny squares in one colour: cheap, and it only has to read as a surface. */
      ctx.fillStyle = 'rgb(120,128,140)';
      for (let i = n; i < M; i++){
        if (thin && i % 2) continue;
        const z = proj[i * 4 + 2], lum = proj[i * 4 + 3], near = Math.max(0, Math.min(1, (z + 1.45) / 2.9));
        let d = head < 0 ? 1 : Math.abs(pts[i].u - head); d = Math.min(d, 1 - d);
        ctx.globalAlpha = (0.04 + 0.42 * lum * lum) * (0.4 + 0.6 * near) + (head < 0 ? 0 : Math.max(0, 1 - d / 0.035) * 0.2);
        const w = (0.9 + 1.2 * near) * k; ctx.fillRect(proj[i * 4] - w / 2, proj[i * 4 + 1] - w / 2, w, w);
      }
      ctx.globalAlpha = 1;
      /* Then the ideas, far to near, so nearer points sit on top. */
      order.sort((a, b) => proj[a * 4 + 2] - proj[b * 4 + 2]);
      for (const i of order){
        const p = pts[i], z = proj[i * 4 + 2], lum = proj[i * 4 + 3];
        const near = Math.max(0, Math.min(1, (z + 1.45) / 2.9));                      /* 0 far … 1 near */
        let d = head < 0 ? 1 : Math.abs(p.u - head); d = Math.min(d, 1 - d);
        const glow = head < 0 ? 0 : Math.max(0, 1 - d / 0.035);
        const rad = (0.9 + 1.6 * near) * (1 + glow * 0.9) * k;
        const a = Math.min(1, (0.18 + 0.7 * lum) * (0.45 + 0.55 * near) + glow * 0.5);
        const c = p.rgb, m = 0.35 * (1 - lum);           /* shadowed side drifts towards paper */
        ctx.fillStyle = `rgba(${Math.round(c[0] + (250 - c[0]) * m)},${Math.round(c[1] + (250 - c[1]) * m)},${Math.round(c[2] + (247 - c[2]) * m)},${a.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(proj[i * 4], proj[i * 4 + 1], rad, 0, TAU); ctx.fill();
      }
    }

    const loop = t => { raf = 0; if (!alive) return; if (!cv.isConnected){ stop(); return; } draw(t); if (visible && !document.hidden) raf = requestAnimationFrame(loop); };
    const kick = () => { if (!raf && alive && visible && !document.hidden) raf = requestAnimationFrame(loop); };
    const ro = 'ResizeObserver' in window ? new ResizeObserver(() => { size(); still ? draw(0) : kick(); }) : null;
    if (ro) ro.observe(host);
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (!still) kick(); }) : null;
    if (io) io.observe(host);
    const onVis = () => { if (!still) kick(); };
    document.addEventListener('visibilitychange', onVis);
    function stop(){
      alive = false; if (raf) cancelAnimationFrame(raf); raf = 0;
      window.removeEventListener('pointermove', onMove); document.removeEventListener('visibilitychange', onVis);
      if (ro) ro.disconnect(); if (io) io.disconnect();
    }
    if (still) draw(0); else kick();
    requestAnimationFrame(() => host.classList.add('on'));
    return stop;
  }
  window.GBSculpture = {mount};
})();
