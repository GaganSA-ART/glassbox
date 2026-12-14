/* glassbox · the 3D map. One point per idea. Height is depth: how long the chain of ideas
   beneath it is. Stages wind around the tower, from "information" at the base to agents at
   the top. Light flows up every prerequisite link. MIT. */
import * as THREE from '../vendor/three.module.min.js';
import {OrbitControls} from '../vendor/OrbitControls.js';
import {CSS2DRenderer, CSS2DObject} from '../vendor/CSS2DRenderer.js';

const O = window.GBO, G = window.GBG;
const BG = 0xFAFAF7, TURN_H = 78, R = 46;
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const hash = s => { let x = 2166136261; for (const c of s){ x ^= c.charCodeAt(0); x = Math.imul(x, 16777619); } return (x >>> 0) / 4294967295; };
const PAIR_IX = {D:0, R:1, O:2, L:3, P:0, M:1, E:2, C:3};
const TOP = () => O.TURNS.length * TURN_H;

/* The double helix. Each turn of the helix is one turn of the journey. In each quarter-turn sits
   one base pair: Data–Pipelines, Representation–Serving, Objective–Evaluation, Learning–Compute.
   Science ideas ride one strand, systems ideas the other, half a turn apart, so every rung
   crosses the axis. Backbone ideas (maths, computing) sit just outside their strand, beside the
   first idea that needs them. */
const strandPoint = (u, side) => {           // u: turns from the bottom (0..7); side 0 science, 1 systems
  const a = u * Math.PI * 2 + side * Math.PI;
  return new THREE.Vector3(Math.cos(a) * R, u * TURN_H, Math.sin(a) * R);
};
function layout(){
  const pos = {}, cells = {};
  G.ids.forEach(id => { const c = O.byId[id]; if (G.backbone(id)) return; (cells[c.st + c.b] = cells[c.st + c.b] || []).push(id); });
  Object.values(cells).forEach(list => {
    list.sort((a, b) => G.step[a] - G.step[b]);
    list.forEach((id, j) => {
      const c = O.byId[id], side = O.BASES[c.b].strand === 'science' ? 0 : 1;
      const u = G.turnIx[c.st] + (PAIR_IX[c.b] + (j + 0.7) / (list.length + 0.4)) / 4;
      pos[id] = strandPoint(u, side);
      pos[id].u = u; pos[id].side = side;
    });
  });
  G.ids.filter(G.backbone).forEach(id => {
    const user = G.firstUse[id] && pos[G.firstUse[id]] ? G.firstUse[id] : null;
    const side = O.BASES[O.byId[id].b].strand === 'science' ? 0 : 1;
    const u = user ? pos[user].u - 0.035 - 0.03 * hash(id) : G.turnIx[O.byId[id].st] + 0.05;
    const p = strandPoint(u, side), out = new THREE.Vector3(p.x, 0, p.z).normalize().multiplyScalar(16 + 10 * hash(id + 'r'));
    pos[id] = p.add(out); pos[id].u = u; pos[id].side = side;
  });
  return pos;
}
function glow(){
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.22, 'rgba(255,255,255,.42)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function createMap({onSelect = () => {}, ambient = false} = {}){
  let selectCb = onSelect; const tickCbs = new Set();
  const wrap = document.createElement('div'); wrap.className = 'map3d';
  const renderer = new THREE.WebGLRenderer({antialias: true, powerPreference: 'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setClearColor(BG, 1);
  renderer.domElement.setAttribute('role', 'img');
  renderer.domElement.setAttribute('aria-label', `A 3D double helix of all ${G.ids.length} ideas. Science ideas ride one strand and systems ideas the other; rungs join each idea to the engineering that makes it real. Each turn of the helix is one turn of the journey, from the first idea at the bottom to trust at the top. The genome table lists the same ideas.`);
  wrap.appendChild(renderer.domElement);
  const labels = new CSS2DRenderer(); labels.domElement.className = 'map3d-labels'; wrap.appendChild(labels.domElement);

  const scene = new THREE.Scene(); scene.fog = new THREE.Fog(BG, 420, 1100);
  const camera = new THREE.PerspectiveCamera(40, 1, 1, 3000);
  const controls = new OrbitControls(camera, renderer.domElement);
  Object.assign(controls, {enableDamping: true, dampingFactor: 0.08, rotateSpeed: 0.55, minDistance: 50, maxDistance: 1500, enablePan: false, maxPolarAngle: Math.PI * 0.85});
  const centre = new THREE.Vector3(0, 0, 0); controls.target.copy(centre);
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const key = new THREE.DirectionalLight(0xffffff, 1.1); key.position.set(120, 300, 160); scene.add(key);

  const pos = layout(), tex = glow(), sphere = new THREE.SphereGeometry(1, 24, 16);
  const colorOf = id => new THREE.Color(O.BASES[O.byId[id].b].color);
  const maxImp = Math.max(...Object.values(G.importance));
  const nodes = {};
  G.ids.forEach(id => {
    const col = colorOf(id), c = O.byId[id];
    const r = (G.backbone(id) ? 1.2 : 1.7) + 2.2 * Math.sqrt(G.importance[id] / maxImp) + (c.gate ? 0.9 : 0);
    const mat = new THREE.MeshStandardMaterial({color: col, emissive: col, emissiveIntensity: 0.55, roughness: 0.35, transparent: true});
    const mesh = new THREE.Mesh(sphere, mat); mesh.scale.setScalar(r); mesh.position.copy(pos[id]); mesh.userData.id = id;
    const g = new THREE.Sprite(new THREE.SpriteMaterial({map: tex, color: col, transparent: true, opacity: 0.5, blending: THREE.NormalBlending, depthWrite: false}));
    g.scale.setScalar(7); mesh.add(g);
    const el = document.createElement('div'); el.className = 'n3l' + (c.written ? '' : ' soon'); el.textContent = c.t;
    const label = new CSS2DObject(el); label.position.set(0, 1.9, 0); mesh.add(label);
    scene.add(mesh); nodes[id] = {mesh, mat, g, label, el, r, base: col};
  });
  // The two strands, drawn as continuous ribbons of light
  [0, 1].forEach(side => {
    const pts = []; for (let u = -0.08; u <= O.TURNS.length + 0.04; u += 0.01) pts.push(strandPoint(u, side));
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 900, 0.55, 8, false),
      new THREE.MeshBasicMaterial({color: side ? 0x3E8EC2 : 0x9aa1a8, transparent: true, opacity: 0.28, depthWrite: false}));
    tube.renderOrder = -3; scene.add(tube);
  });
  // A label at the start of each turn
  const stageLabels = O.TURNS.map(t => {
    const el = document.createElement('div'); el.className = 'n3st'; el.style.setProperty('--c', t.color);
    el.innerHTML = `Turn ${t.n}<span>${t.title}</span>`;
    const obj = new CSS2DObject(el); obj.position.set(R + 34, (G.turnIx[t.id] + 0.5) * TURN_H, 0); obj.userData.fixed = true; scene.add(obj); return obj;
  });

  const reqE = G.edges.filter(e => e.type === 'req'), pairE = G.edges.filter(e => e.type === 'pair'), otherE = G.edges.filter(e => e.type !== 'req' && e.type !== 'pair');
  const lineSet = list => {
    const g = new THREE.BufferGeometry(), p = new Float32Array(list.length * 6), c = new Float32Array(list.length * 6);
    list.forEach((e, i) => { const a = pos[e.t], b = pos[e.s]; p.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6); });
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({vertexColors: true, transparent: true, blending: THREE.NormalBlending, depthWrite: false}));
    l.renderOrder = -3;   // links are drawn first, so their pale tints never paint over an idea
    scene.add(l); return {l, c, list};
  };
  const reqL = lineSet(reqE), othL = lineSet(otherE), pairL = lineSet(pairE);
  const bg = new THREE.BufferGeometry(), bp = new Float32Array(reqE.length * 3), bc = new Float32Array(reqE.length * 3);
  bg.setAttribute('position', new THREE.BufferAttribute(bp, 3)); bg.setAttribute('color', new THREE.BufferAttribute(bc, 3));
  const flow = new THREE.Points(bg, new THREE.PointsMaterial({size: 2.6, map: tex, vertexColors: true, transparent: true, blending: THREE.NormalBlending, depthWrite: false}));
  flow.renderOrder = -2; scene.add(flow);
  const phase = reqE.map(e => hash(e.s + e.t)), speed = reqE.map(e => 0.12 + 0.18 * hash(e.t + e.s));

  /* Everything hangs in two groups: "spin" turns the molecule about its own axis, "pivot" lays
     it on its side on wide screens so the journey reads left to right. */
  const spin = new THREE.Group(), pivot = new THREE.Group(), lift = new THREE.Group();
  scene.children.filter(o => !o.isLight).forEach(o => (o.userData.fixed ? lift : spin).add(o));
  lift.position.y = -TOP() / 2; lift.add(spin); pivot.add(lift); scene.add(pivot);
  spin.position.set(0, 0, 0);
  const wide = () => (wrap.clientWidth || 1) > (wrap.clientHeight || 1) * 1.05;
  const orient = () => { const w = wide(); pivot.rotation.z = w ? -Math.PI / 2 : 0; wrap.classList.toggle('tall', !w); stageLabels.forEach((l, i) => { l.position.x = w ? (i % 2 ? -1 : 1) * (R + 34) : R + 6; }); };
  const worldOf = id => nodes[id].mesh.getWorldPosition(new THREE.Vector3());

  const st = {selected: null, nb: new Set(), hovered: null, done: null, path: null, light: null, focus: null, tags: null, ripple: null};
  const DIM = new THREE.Color(0xd3d7d1), DARK = new THREE.Color(0xeceee9), PAPER = new THREE.Color(BG);
  /* On paper, a line's strength is how far its colour travels from the page towards its own hue. */
  const toward = (c, k) => PAPER.clone().lerp(c, Math.min(1, k * 1.15));
  const neighbours = id => new Set(G.edges.filter(e => e.s === id || e.t === id).map(e => e.s === id ? e.t : e.s));
  function look(id){
    const n = nodes[id], c = O.byId[id];
    let col = n.base, gl = c.written ? 0.5 : 0.18, op = c.written ? 1 : 0.7, sc = 1;
    if (st.done){ if (st.done.has(id)){ gl = 0.85; } else { col = n.base.clone().lerp(DIM, 0.6); gl = 0.08; } }
    if (st.light){
      const L = st.light;
      if (L.known.has(id)){ col = n.base; gl = 0.95; op = 1; sc = 1.08; }
      else { const k = L.clarity[id] || 0; col = n.base.clone().lerp(DARK, 0.92 - 0.55 * k); gl = 0.02 + 0.28 * k * k; op = 0.3 + 0.55 * k; sc = 0.75 + 0.25 * k;
        if (L.reach.has(id)){ gl = Math.max(gl, 0.42); op = Math.max(op, 0.85); sc = Math.max(sc, 1); } }
    }
    if (st.focus === id){ gl = Math.max(gl, 1.2); sc *= 1.7; op = 1; }
    if (st.path){ if (st.path.has(id)){ gl = Math.max(gl, 0.75); sc = 1.15; } else { col = DIM; gl = 0.03; op = 0.5; sc = 0.8; } }
    if (st.selected){ if (id === st.selected){ gl = 1.15; sc = 1.6; } else if (st.nb.has(id)) gl = Math.max(gl, 0.6); else { op = Math.min(op, 0.35); gl = 0.05; } }
    if (id === st.hovered) sc *= 1.35;
    n.mat.color.copy(col); n.mat.emissive.copy(col); n.mat.opacity = op;
    n.g.material.color.copy(col); n.g.material.opacity = Math.min(1, gl); n.mesh.scale.setScalar(n.r * sc);
    n.gBase = gl; n.sBase = n.r * sc;
  }
  const known = id => st.light && st.light.known.has(id);
  function edges(){
    const paint = (set, base, colOf) => {
      set.list.forEach((e, i) => {
        let k = base; const c = colOf(e);
        if (st.path) k *= st.path.has(e.s) && st.path.has(e.t) ? 2.4 : 0.12;
        if (st.done) k *= st.done.has(e.s) && st.done.has(e.t) ? 2 : 0.4;
        if (st.light) k *= known(e.s) && known(e.t) ? 1.6 : known(e.t) ? 0.9 : 0.08;
        if (st.selected) k = (e.s === st.selected || e.t === st.selected) ? 1 : k * 0.03;
        const q = toward(c, k); set.c.set([q.r, q.g, q.b, q.r, q.g, q.b], i * 6);
      });
      set.l.geometry.attributes.color.needsUpdate = true;
    };
    paint(reqL, st.selected ? 0.9 : (st.path ? 0.2 : st.light ? 0.09 : 0.03), e => nodes[e.s].base.clone().lerp(nodes[e.t].base, 0.5));
    paint(othL, st.selected ? 0.8 : 0, e => new THREE.Color(O.LINKS[e.type].color));
    paint(pairL, st.selected ? 1.2 : 0.9, e => nodes[e.s].base.clone().lerp(nodes[e.t].base, 0.5));
  }
  function labelsLook(){
    const close = camera.position.distanceTo(controls.target) < 230;
    G.ids.forEach(id => {
      let show = close, strong = false;
      if (st.selected && !st.tags){ show = id === st.selected || st.nb.has(id); strong = id === st.selected; }
      else if (st.tags) show = st.tags.has(id);
      else if (st.path) show = st.path.has(id) && (close || G.req(id).length === 0 || id === st.pathEnd);
      if (st.focus === id || id === st.selected) strong = true;
      if (ambient) show = false;
      if (id === st.hovered){ show = true; strong = true; }
      nodes[id].label.visible = show; nodes[id].el.classList.toggle('on', strong);
    });
    stageLabels.forEach(l => { l.visible = !ambient && !st.selected && !close && !st.path; });
  }
  const refresh = () => { G.ids.forEach(look); edges(); labelsLook(); };

  /* The fog sits just beyond whatever is being looked at, so a wide shot never fades to nothing. */
  const FOG = {near: 420, far: 1100};
  const fogFor = d => { scene.fog.near = Math.max(FOG.near, d * 0.55); scene.fog.far = Math.max(FOG.far, d * 1.9); };
  let fly = null;
  const flyTo = (t, p) => { if (reduce()){ controls.target.copy(t); camera.position.copy(p); return; } fly = {t0: performance.now(), from: {t: controls.target.clone(), p: camera.position.clone()}, to: {t, p}, ms: 950}; };
  function home(){
    orient(); scene.fog.near = FOG.near; scene.fog.far = FOG.far;
    const asp = Math.max(0.3, (wrap.clientWidth || 1) / (wrap.clientHeight || 1)), half = TOP() / 2, t = Math.tan(20 * Math.PI / 180);
    const d = Math.max(260, Math.min(1100, wide() ? (half * 1.14) / (t * asp) : half / t * 0.62));
    const p = new THREE.Vector3(0, d * 0.16, d);
    if (!camera.position.lengthSq()){ controls.target.copy(centre); camera.position.copy(p); } else flyTo(centre.clone(), p);
  }
  function focus(id, far = 1){
    const asp = (wrap.clientWidth || 1) / (wrap.clientHeight || 1), dist = far * 170 / Math.min(1, asp * 1.4);
    const dir = camera.position.clone().sub(controls.target).normalize();
    // On tall screens the details sheet covers the lower half, so lift the idea into the upper half
    const t = worldOf(id); if (asp < 0.8) t.y -= dist * 0.22; fogFor(dist);
    flyTo(t, t.clone().add(dir.multiplyScalar(dist)));
  }

  /* ---------- The constellation: what the chosen idea is made of, drawn in space ----------
     Curved threads arc out from the idea to everything it builds on (and, fainter, one layer
     further down); points of light travel up them into the idea, and out along the threads to
     what it opens. A gyroscope of rings turns slowly round it, a pulse spreads when you arrive,
     and the camera drifts so the depth reads. All of it is still under reduced motion. */
  const KIN = {in: 0, deep: 1, out: 2};
  const cons = {group: null, arcs: [], comets: null, cpos: null, ccol: null, halo: null, pulse: null, t0: 0, id: null};
  const TRAIL = 7;
  const arcCurve = (a, b, lift) => {
    const mid = a.clone().add(b).multiplyScalar(0.5), d = a.distanceTo(b);
    let out = new THREE.Vector3(mid.x, 0, mid.z); if (out.lengthSq() < 1) out.set(1, 0, 0); out.normalize();
    return new THREE.QuadraticBezierCurve3(a, mid.add(out.multiplyScalar(14 + d * lift)).add(new THREE.Vector3(0, d * 0.08, 0)), b);
  };
  function consClear(){
    if (!cons.group) return;
    spin.remove(cons.group);
    cons.group.traverse(o => { if (o.geometry && o.geometry !== sphere) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    Object.assign(cons, {group: null, arcs: [], comets: null, halo: null, pulse: null, id: null});
  }
  function consBuild(id){
    consClear(); if (!id || !nodes[id] || ambient) return;
    const g = new THREE.Group(), me = pos[id], col = nodes[id].base;
    const direct = G.req(id).filter(x => pos[x]).slice(0, 10);
    const deep = [...new Set(direct.flatMap(x => G.req(x)))].filter(x => pos[x] && x !== id && !direct.includes(x)).slice(0, 14);
    const opens = G.leadsTo(id).filter(x => pos[x]).slice(0, 6);
    const add = (from, to, kind, who) => {
      const curve = arcCurve(pos[from], pos[to], kind === KIN.deep ? 0.22 : 0.32);
      const c = nodes[who].base.clone().lerp(col, kind === KIN.deep ? 0.15 : 0.35);
      const mat = new THREE.MeshBasicMaterial({color: toward(c, kind === KIN.deep ? 0.45 : 0.85), transparent: true, opacity: 0, depthWrite: false});
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, kind === KIN.deep ? 0.16 : 0.3, 6, false), mat);
      tube.renderOrder = -1; g.add(tube);
      cons.arcs.push({curve, mat, kind, c, target: kind === KIN.deep ? 0.5 : 0.85, ph: hash(from + to), sp: 0.22 + 0.12 * hash(to + from)});
    };
    direct.forEach(x => add(x, id, KIN.in, x));
    deep.forEach(x => { const via = direct.find(d => G.req(d).includes(x)); if (via) add(x, via, KIN.deep, x); });
    opens.forEach(x => add(id, x, KIN.out, x));
    // Points of light travelling each thread, each with a short fading trail
    const n = cons.arcs.length * TRAIL;
    cons.cpos = new Float32Array(n * 3); cons.ccol = new Float32Array(n * 3);
    const cg = new THREE.BufferGeometry();
    cg.setAttribute('position', new THREE.BufferAttribute(cons.cpos, 3)); cg.setAttribute('color', new THREE.BufferAttribute(cons.ccol, 3));
    cons.comets = new THREE.Points(cg, new THREE.PointsMaterial({size: 4.6, map: tex, vertexColors: true, transparent: true, depthWrite: false}));
    cons.comets.renderOrder = 2; g.add(cons.comets);
    // The gyroscope: three thin rings at different tilts, each with a small moon
    const halo = new THREE.Group(); halo.position.copy(me);
    const r0 = nodes[id].r * 1.7;
    [[r0 * 2.6, 0.5, [1.1, 0, 0.2]], [r0 * 3.5, 0.32, [0.3, 0.9, 0]], [r0 * 4.6, 0.18, [-0.6, 0.2, 0.8]]].forEach(([rad, op, rot], k) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.13 + 0.03 * (2 - k), 8, 128), new THREE.MeshBasicMaterial({color: toward(col, 0.9), transparent: true, opacity: 0, depthWrite: false}));
      ring.rotation.set(...rot); ring.userData = {op, w: (k % 2 ? -1 : 1) * (0.22 - k * 0.05)};
      const moon = new THREE.Mesh(sphere, new THREE.MeshBasicMaterial({color: col, transparent: true, opacity: 0}));
      moon.scale.setScalar(0.9 - k * 0.15); moon.position.set(rad, 0, 0); moon.userData = {op: 0.9}; ring.add(moon);
      halo.add(ring);
    });
    halo.traverse(o => { o.renderOrder = 1; }); g.add(halo); cons.halo = halo;
    // The arrival pulse: a flat ring that turns to face you and spreads out
    const pulse = new THREE.Mesh(new THREE.RingGeometry(0.92, 1, 96), new THREE.MeshBasicMaterial({color: col, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false}));
    pulse.position.copy(me); g.add(pulse); cons.pulse = pulse;
    cons.group = g; cons.id = id; cons.t0 = performance.now();
    spin.add(g);
    if (reduce()) consTick(cons.t0 + 4000, 0);
  }
  const ctmp = new THREE.Vector3();
  function consTick(now, dt){
    if (!cons.group) return;
    const t = (now - cons.t0) / 1000, still = reduce(), grow = still ? 1 : Math.min(1, t / 1.1);
    cons.arcs.forEach((a, i) => {
      a.mat.opacity = a.target * Math.min(1, Math.max(0, (still ? 1 : t - 0.15 - a.kind * 0.25) / 0.7));
      if (!still) a.ph = (a.ph + a.sp * dt) % 1;
      for (let j = 0; j < TRAIL; j++){
        const u = still ? 0.5 : Math.max(0, a.ph - j * 0.018), k = i * TRAIL + j;
        a.curve.getPoint(u, ctmp); cons.cpos.set([ctmp.x, ctmp.y, ctmp.z], k * 3);
        const fade = still ? (j ? 0 : 0.9) : (1 - j / TRAIL) * Math.min(1, a.mat.opacity / a.target) * Math.sin(Math.PI * Math.min(1, u * 1.08));
        const q = toward(a.c.clone().lerp(new THREE.Color(0xffffff), j ? 0 : 0.25), (a.kind === KIN.deep ? 0.9 : 1.5) * fade); cons.ccol.set([q.r, q.g, q.b], k * 3);
      }
    });
    if (cons.comets){ cons.comets.geometry.attributes.position.needsUpdate = true; cons.comets.geometry.attributes.color.needsUpdate = true; }
    cons.halo.children.forEach((ring, k) => {
      ring.material.opacity = ring.userData.op * grow; ring.children[0].material.opacity = 0.9 * grow;
      if (!still){ ring.rotation.z += ring.userData.w * dt; ring.rotation.x += ring.userData.w * 0.35 * dt; }
    });
    cons.halo.scale.setScalar(0.6 + 0.4 * (1 - (1 - grow) ** 3));
    if (cons.pulse){
      const p = still ? 1 : (t % 3.2) / 1.6, on = !still && p < 1;
      cons.pulse.visible = on;
      if (on){ cons.pulse.quaternion.copy(camera.quaternion); cons.pulse.scale.setScalar(nodes[cons.id].r * (2 + 22 * p)); cons.pulse.material.opacity = 0.45 * (1 - p) ** 2; }
    }
  }
  /* Dust: a faint field of motes round the helix, so moving the camera shows real depth */
  const dust = (() => {
    const n = 1400, p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++){ const a = hash('a' + i) * Math.PI * 2, r = 70 + 260 * Math.sqrt(hash('r' + i)); p.set([Math.cos(a) * r, (hash('y' + i) - 0.5) * TOP() * 1.3, Math.sin(a) * r], i * 3); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({size: 1.5, map: tex, color: 0xb8bec7, transparent: true, opacity: ambient ? 0.35 : 0.6, depthWrite: false}));
    pts.position.y = TOP() / 2; pts.renderOrder = -4; lift.add(pts); return pts;
  })();
  let driftHold = 0;
  const up = new THREE.Vector3(0, 1, 0);

  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), meshes = G.ids.map(id => nodes[id].mesh);
  const pick = ev => {
    const r = renderer.domElement.getBoundingClientRect();
    ptr.set((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const hit = ray.intersectObjects(meshes, false).find(x => x.object.material.opacity > 0.3);
    return hit ? hit.object.userData.id : null;
  };
  let down = null;
  if (!ambient){
    renderer.domElement.addEventListener('pointermove', ev => {
      if (ev.pointerType === 'touch') return;
      const id = pick(ev);
      if (id !== st.hovered){ const p = st.hovered; st.hovered = id; [p, id].forEach(x => x && look(x)); labelsLook(); renderer.domElement.style.cursor = id ? 'pointer' : 'grab'; }
    });
    renderer.domElement.addEventListener('pointerdown', ev => { down = {x: ev.clientX, y: ev.clientY}; pauseSpin(); driftHold = performance.now() + 9000; });
    renderer.domElement.addEventListener('wheel', () => { driftHold = performance.now() + 9000; }, {passive: true});
    renderer.domElement.addEventListener('pointerup', ev => { if (down && Math.hypot(ev.clientX - down.x, ev.clientY - down.y) < 6) selectCb(pick(ev)); });
  } else { controls.enabled = false; }

  let spinT = null;
  let spinning = !reduce();
  const pauseSpin = () => { spinning = false; clearTimeout(spinT); if (!reduce()) spinT = setTimeout(() => { if (!st.selected) spinning = true; }, 9000); };
  controls.autoRotate = false;
  controls.addEventListener('change', labelsLook);
  let raf = 0, last = performance.now(), visible = true;
  const tmp = new THREE.Vector3();
  function tick(now){
    raf = requestAnimationFrame(tick);
    if (!visible || document.hidden) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (fly){ const k = Math.min(1, (now - fly.t0) / fly.ms), e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2; controls.target.lerpVectors(fly.from.t, fly.to.t, e); camera.position.lerpVectors(fly.from.p, fly.to.p, e); if (k >= 1) fly = null; }
    if (spinning && !fly) spin.rotation.y += dt * (ambient ? 0.16 : 0.1);
    if (!reduce()){
      dust.rotation.y += dt * 0.012;
      // A slow orbit round the chosen idea, so its threads and rings show their depth
      if (st.selected && !fly && now > driftHold){ ctmp.copy(camera.position).sub(controls.target).applyAxisAngle(up, dt * 0.07); camera.position.copy(controls.target).add(ctmp); }
    }
    controls.update();
    consTick(now, dt);
    const moving = !reduce();
    reqE.forEach((e, i) => {
      if (moving) phase[i] = (phase[i] + speed[i] * dt) % 1;
      tmp.lerpVectors(pos[e.t], pos[e.s], phase[i]); bp.set([tmp.x, tmp.y, tmp.z], i * 3);
      let k = 0.16;
      if (st.selected) k = (e.s === st.selected || e.t === st.selected) ? 1.4 : 0;
      else if (st.path) k = st.path.has(e.s) && st.path.has(e.t) ? 1.3 : 0;
      else if (st.done) k = st.done.has(e.t) ? 1 : 0.06;
      else if (st.light) k = known(e.t) ? (known(e.s) ? 0.55 : 1.5) : 0.02;
      const q = toward(nodes[e.t].base, k); bc.set([q.r, q.g, q.b], i * 3);
    });
    bg.attributes.position.needsUpdate = true; bg.attributes.color.needsUpdate = true;
    if (moving && st.selected) nodes[st.selected].g.material.opacity = Math.min(1, 1.1 * (0.75 + 0.25 * Math.sin(now / 420)));   // above 1 is undefined, and some GPUs paint it as a blank disc
    if (moving && st.light && !st.selected) st.light.reach.forEach(id => { const n = nodes[id]; if (n) n.g.material.opacity = n.gBase * (0.7 + 0.45 * Math.sin(now / 480 + n.r * 7)); });
    if (st.ripple){
      const R0 = st.ripple, t = (now - R0.t0) / 1000;
      R0.hops.forEach((h, id) => {
        const n = nodes[id], d = t - h * 0.3, b = d > 0 && d < 0.9 ? Math.sin(Math.PI * d / 0.9) : 0;
        n.g.material.opacity = Math.min(1, n.gBase + 1.3 * b); n.mesh.scale.setScalar(n.sBase * (1 + 0.7 * b));
      });
      if (t > R0.end){ st.ripple = null; refresh(); }
    }
    renderer.render(scene, camera); labels.render(scene, camera);
    tickCbs.forEach(f => { try { f(now); } catch (e) {} });
  }
  let needHome = false;
  function resize(){
    const w = wrap.clientWidth, h = wrap.clientHeight; if (!w || !h){ needHome = true; return; }
    orient(); renderer.setSize(w, h, false); renderer.domElement.style.width = w + 'px'; renderer.domElement.style.height = h + 'px';
    labels.setSize(w, h); camera.aspect = w / h;
    if (offset && w > 760) camera.setViewOffset(w, h, offset * w, 0, w, h); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    if (needHome){ needHome = false; camera.position.set(0, 0, 0); home(); }
  }
  let offset = 0;
  new ResizeObserver(resize).observe(wrap);
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(wrap);

  return {
    el: wrap,
    mount(host, {shift = 0} = {}){ host.appendChild(wrap); offset = shift; resize(); if (!raf){ if (wrap.clientHeight > 10) home(); else needHome = true; raf = requestAnimationFrame(tick); } refresh(); },
    select(id){ st.selected = id && nodes[id] ? id : null; st.nb = st.selected ? neighbours(id) : new Set(); if (st.selected){ spinning = false; clearTimeout(spinT); focus(id); } if (st.selected !== cons.id) consBuild(st.selected); refresh(); },
    home(){ st.selected = null; consClear(); refresh(); home(); pauseSpin(); },
    /* The map draws its own rings round a chosen idea, so an overlay need not */
    halo: true,
    setDone(set){ st.done = set; refresh(); },
    setLight(light){ st.light = light; refresh(); },
    focusOn(id, tags, fly){ st.focus = id && nodes[id] ? id : null; st.tags = tags ? new Set(tags) : null; if (st.focus && fly){ spinning = false; clearTimeout(spinT); focus(id, fly); } refresh(); },
    ripple(src, hops){ if (reduce() || !nodes[src]) return; const m = new Map([[src, 0]]); hops.forEach((h, id) => { if (nodes[id] && id !== src) m.set(id, h); });
      st.ripple = {t0: performance.now(), hops: m, end: Math.max(...m.values()) * 0.3 + 1}; },
    setPath(ids, end){ st.path = ids ? new Set(ids) : null; st.pathEnd = end; refresh(); },
    /* For guided views (Dive) that direct the camera and draw their own overlay. */
    setOnSelect(fn){ selectCb = fn || (() => {}); },
    onTick(fn){ tickCbs.add(fn); return () => tickCbs.delete(fn); },
    spin(on){ clearTimeout(spinT); spinning = !!on && !reduce(); },
    clear(){ st.selected = null; st.nb = new Set(); st.path = null; st.focus = null; st.tags = null; st.light = null; st.done = null; refresh(); },
    /* Keep the constellation while a guided view moves between beats of the same idea */
    constellation(id){ if ((id || null) !== cons.id) consBuild(id || null); },
    screenOf(id){
      if (!nodes[id]) return null;
      const p = worldOf(id), d = p.distanceTo(camera.position); p.project(camera);
      return {x: (p.x + 1) / 2 * wrap.clientWidth, y: (1 - p.y) / 2 * wrap.clientHeight, on: p.z < 1 && Math.abs(p.x) < 1.2 && Math.abs(p.y) < 1.2, px: nodes[id].r * 2.2 * (wrap.clientHeight / 2) / (d * Math.tan(20 * Math.PI / 180))};
    },
    frame(ids, pad = 1.25){
      const pts = ids.filter(id => nodes[id]).map(worldOf); if (!pts.length) return;
      const c = pts.reduce((a, p) => a.add(p), new THREE.Vector3()).multiplyScalar(1 / pts.length);
      const r = Math.max(40, ...pts.map(p => p.distanceTo(c)));
      const asp = Math.max(0.45, (wrap.clientWidth || 1) / (wrap.clientHeight || 1));
      const dist = Math.min(1500, r * pad / Math.sin(20 * Math.PI / 180) / Math.min(1, asp));
      const dir = camera.position.clone().sub(controls.target).normalize();
      spinning = false; clearTimeout(spinT);
      fogFor(dist); flyTo(c, c.clone().add(dir.multiplyScalar(dist)));
    },
    resize
  };
}
