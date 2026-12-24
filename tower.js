// The 3D stack. Tower.mount(el, {n, progress, onPick, onHover}) returns {focus, set, anchors, dive, stop}.
const Tower = (() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const dark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };

  // Small furniture for each floor, in the order of TOPICS. add(geometry, x, y, z, materialName)
  const props = (T, add) => {
    const box = (w, h, d) => new T.BoxGeometry(w, h, d), cyl = (r, h, s = 24) => new T.CylinderGeometry(r, r, h, s), ball = r => new T.SphereGeometry(r, 20, 14);
    return [
      () => [[1.2, .9], [.4, 1.35], [1.35, -.3], [-.6, 1.1], [-1.2, .4], [.1, .1], [-.8, -.9]].forEach(([x, z], i) => { add(cyl(.13, .3), x, .15, z, i % 3 ? 'white' : 'black'); add(ball(.12), x, .4, z, i % 3 ? 'white' : 'black'); }),
      () => { add(box(3.2, .1, .5), 0, .05, -1.2, 'black'); add(box(.9, .2, 2), -1.15, .1, .4, 'white'); [[.1, 0], [1.2, 0], [.1, 1.1], [1.2, 1.1]].forEach(([x, z], i) => add(box(.9, .16 + i * .06, .9), x, .1, z, i == 3 ? 'black' : 'white')); },
      () => { const t = new T.TorusGeometry(1.1, .1, 12, 60); t.rotateX(Math.PI / 2); add(t, 0, .18, 0, 'black'); for (let i = 0; i < 6; i++) add(ball(.17), 1.1 * Math.cos(i * 1.047), .18, 1.1 * Math.sin(i * 1.047), 'white'); },
      () => { for (let x = -1; x < 2; x++) for (let z = -1; z < 2; z++) add(box(.62, .3, .62), x * .95, .15, z * .95, (x + z) % 2 ? 'black' : 'white'); },
      () => { add(box(1.5, .36, 1.5), -.7, .18, -.5, 'black'); [[1.1, 1.2], [.1, 1.2], [1.1, .2], [1.1, -.8], [-.9, 1.2]].forEach(([x, z]) => add(box(.6, .24, .6), x, .12, z, 'white')); },
      () => { for (let i = 0; i < 3; i++) { const t = new T.TorusGeometry(1.25, .05, 10, 70); t.scale(1, .42, 1); t.rotateX(Math.PI / 2); t.rotateY(i * Math.PI / 3); add(t, 0, .2, 0, 'black'); } add(ball(.24), 0, .22, 0, 'white'); },
      () => [[-1.3, 1.2], [0, 1.3], [1.3, .9], [1.3, -.6], [-.5, -.2], [-1.3, -1.2]].forEach(([x, z], i, a) => { add(cyl(.22, .28), x, .14, z, i % 2 ? 'black' : 'white'); const n = a[(i + 1) % a.length], d = Math.hypot(n[0] - x, n[1] - z), g = box(d, .05, .05); g.rotateY(-Math.atan2(n[1] - z, n[0] - x)); add(g, (x + n[0]) / 2, .1, (z + n[1]) / 2, 'black'); }),
      () => [[0, 0], [.95, .55], [.95, -.55], [0, 1.1], [0, -1.1], [-.95, .55], [-.95, -.55]].forEach(([x, z], i) => add(cyl(.5, .18 + (i % 3) * .08, 6), x, .13, z, i % 3 == 1 ? 'black' : 'white')),
      () => [[-1, 1], [.1, 1], [1.2, 1], [1.2, -.2], [0, -.4]].forEach(([x, z]) => { for (let k = 0; k < 3; k++) add(cyl(.42, .1), x, .06 + k * .13, z, k == 1 ? 'black' : 'white'); }),
      () => { add(box(1.3, .34, .9), .5, .17, .7, 'black'); const t = new T.TorusGeometry(.4, .09, 12, 40, Math.PI); add(t, .5, .1, .15, 'white'); for (let i = 0; i < 6; i++) add(box(.1, .38, .1), -1.4, .19, -1.3 + i * .52, 'white'); },
      () => { for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) add(box(.95, .3, .5), -1.05 + i * 1.05, .15, 1.2 - k * .7, (i * 2 + k) % 3 ? 'white' : 'black'); },
      () => { [[-1.2, 1], [0, 1], [1.2, 1], [1.2, -.4], [0, -.4]].forEach(([x, z], i) => add(box(.7, .34, .7), x, .17, z, i == 1 ? 'black' : 'white')); add(box(2.4, .06, .08), 0, .1, 1, 'black'); add(box(.08, .06, 1.4), 1.2, .1, .3, 'black'); add(box(.08, .06, 1.4), 0, .1, .3, 'black'); },
      () => { const c = [[-1.3, -.6, .3, 1.2], [-1, -.3, .3, .9], [-1.1, .1, 1.2]]; c.forEach((zs, k) => zs.forEach((z, j) => { add(ball(.19), -1.2 + k * 1.2, .2, z, k == 1 ? 'black' : 'white'); (c[k + 1] || []).forEach(z2 => { const d = Math.hypot(1.2, z2 - z), g = box(d, .035, .035); g.rotateY(-Math.atan2(z2 - z, 1.2)); add(g, -.6 + k * 1.2, .2, (z + z2) / 2, 'black'); }); })); },
      () => { add(ball(.34), 0, .3, 0, 'black'); for (let i = 0; i < 5; i++) { const a = i * 1.2566, x = 1.25 * Math.cos(a), z = 1.25 * Math.sin(a), g = box(1.25, .05, .05); g.rotateY(-a); add(g, x / 2, .14, z / 2, 'black'); add(box(.42, .3, .42), x, .15, z, 'white'); } },
      () => { for (let i = 0; i < 8; i++) add(box(.32, .06 + i * .045, .8), -1.45 + i * .42, .03 + i * .0225, 1, i % 2 ? 'white' : 'black'); for (let i = 0; i < 8; i++) add(box(.32, .38 - i * .045, .6), -1.45 + i * .42, .19 - i * .0225, -.4, 'white'); }
    ];
  };

  function mount(el, { n, progress, onPick, onHover }) {
    const T = window.THREE; let gl;
    try { gl = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch { return null; }
    gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap; gl.outputEncoding = T.sRGBEncoding;
    el.prepend(gl.domElement); gl.domElement.setAttribute('aria-hidden', 'true');
    const scene = new T.Scene(), cam = new T.OrthographicCamera(-5, 5, 5, -5, .1, 100), world = new T.Group(); scene.add(world);
    const amb = new T.HemisphereLight(0xffffff, 0x999990, .62), sun = new T.DirectionalLight(0xffffff, .75);
    sun.position.set(-5, 13, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 9, bottom: -9 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; scene.add(amb, sun);
    const M = {}; for (const k of ['slab', 'white', 'black', 'edge']) M[k] = new T.MeshLambertMaterial(); M.y = new T.MeshLambertMaterial({ color: 0xffe600, emissive: 0x2a2600 });
    const paint = () => { const d = dark(); M.slab.color.set(d ? 0x8d8d87 : 0xf6f6f3); M.white.color.set(d ? 0xc9c9c2 : 0xffffff); M.black.color.set(d ? 0x111110 : 0x1c1c1b); M.edge.color.set(d ? 0x55554f : 0xb9b9b3); amb.intensity = d ? .4 : .62; };
    paint();
    const W = 4, H = .16, GAP = Math.min(.62, 8.68 / n), floors = [], hits = [];
    for (let i = 0; i < n; i++) {
      const g = new T.Group(); world.add(g);
      const mesh = (geo, x, y, z, m) => { const o = new T.Mesh(geo, M[m]); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
      const s = mesh(new T.BoxGeometry(W, H, W), 0, -H / 2, 0, 'slab'); s.userData.i = i; hits.push(s);
      props(T, mesh)[i]?.();
      // yellow inlay on both front edges, scaled by mastery
      const a = mesh(new T.BoxGeometry(1, H * .8, .05), 0, -H / 2, W / 2 + .012, 'y'), b = mesh(new T.BoxGeometry(.05, H * .8, 1), W / 2 + .012, -H / 2, 0, 'y');
      floors.push({ g, a, b, y: 0, x: 0, p: 0, drop: 9 + i * .9 });
    }
    const rail = new T.Mesh(new T.BoxGeometry(.06, 1, .06), M.black); rail.position.set(W / 2 + .3, 0, W / 2 + .3); world.add(rail);
    const packet = new T.Mesh(new T.BoxGeometry(.34, .34, .34), M.y); packet.castShadow = true; world.add(packet);
    const pad = new T.Mesh(new T.BoxGeometry(5.6, .2, 5.6), M.edge); pad.receiveShadow = true; world.add(pad);
    let target = progress, hot = -1, dive = -1, spin = Math.PI / 4, spinTo = spin, running = true, seen = true, t0 = performance.now(), last = t0, w = 0, h = 0, raf = 0, needs = true;
    const size = () => { w = el.clientWidth; h = el.clientHeight; if (!w || !h) return; gl.setSize(w, h, false); const tall = Math.max(7.3, 4.15 * h / w); cam.top = tall; cam.bottom = -tall; cam.right = tall * w / h; cam.left = -cam.right; cam.updateProjectionMatrix(); wake(); };
    const v = new T.Vector3();
    const project = (x, y, z) => { v.set(x, y, z).project(cam); return [(v.x + 1) / 2 * w, (1 - v.y) / 2 * h]; };
    function frame(now) {
      raf = 0; if (!running) return;
      const dt = Math.min(.05, (now - last) / 1000); last = now; const calm = still.matches, k = calm ? 1 : 1 - Math.exp(-dt * 7), time = (now - t0) / 1000;
      let moving = false; spin += (spinTo - spin) * k; const open = hot < 0 ? 0 : 1.25;
      const top = (n - 1) * GAP + open, cy = top / 2;
      const trip = (Math.max(0, time - 2) % 9) / 9, down = trip < .5 ? trip * 2 : 2 - trip * 2, py = calm ? top + .4 : top + .4 - (top + .6) * (down * down * (3 - 2 * down));
      floors.forEach((f, i) => {
        const base = (n - 1 - i) * GAP + (hot >= 0 && i < hot ? open : 0);
        f.drop = calm ? 0 : Math.max(0, f.drop - dt * (5 + f.drop * 3.4)); 
        const near = calm ? 0 : Math.max(0, 1 - Math.abs(py - base) / .5) * .1;
        f.y += (base - f.y) * k; f.x += ((i === dive ? 3.2 : i === hot ? .55 : 0) - f.x) * k; f.p += (target[i] - f.p) * k;
        f.g.position.set(f.x, f.y + near + (n - 1 - i) * .0 + f.drop, f.x);
        const L = Math.max(.0001, f.p * W); f.a.visible = f.b.visible = f.p > .004; f.a.scale.x = L; f.a.position.x = -W / 2 + L / 2; f.b.scale.z = L; f.b.position.z = W / 2 - L / 2;
        if (Math.abs(base - f.y) > .002 || f.drop > 0 || Math.abs(target[i] - f.p) > .002) moving = true;
      });
      rail.scale.y = top + 1; rail.position.y = top / 2; packet.position.set(W / 2 + .3, py, W / 2 + .3); pad.position.y = -.42;
      cam.position.set(Math.sin(spin) * 14, cy + 9.2, Math.cos(spin) * 14); cam.lookAt(0, cy, 0);
      gl.render(scene, cam);
      api.onFrame?.(floors.map((f, i) => { let best = null; for (const [x, z] of [[2, -2], [2, 2], [-2, 2], [-2, -2]]) { const p = project(x + f.x, f.g.position.y - H / 2, z + f.x); if (!best || p[0] > best[0]) best = p; } return best; }));
      if (seen && !document.hidden && (!calm || moving || needs)) { needs = false; raf = requestAnimationFrame(frame); }
    }
    function wake() { needs = true; if (!raf && running) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    const ray = new T.Raycaster(), m = new T.Vector2();
    const pick = e => { const r = gl.domElement.getBoundingClientRect(); m.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(m, cam); return ray.intersectObjects(hits)[0]?.object.userData.i ?? -1; };
    let drag = null; const cv = gl.domElement;
    cv.onpointerdown = e => { drag = { x: e.clientX, s: spinTo, far: 0 }; };
    const mv = e => { if (drag) { const d = e.clientX - drag.x; drag.far = Math.max(drag.far, Math.abs(d)); spinTo = drag.s - d * .008; wake(); } else if (e.pointerType === 'mouse' && e.target === cv) onHover(pick(e)); };
    const up = e => { if (drag && drag.far < 6 && e.target === cv) { const i = pick(e); if (i >= 0) onPick(i); } drag = null; };
    addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', () => { drag = null; }); cv.onpointerleave = () => { if (!drag) onHover(-1); };
    const ro = new ResizeObserver(size); ro.observe(el);
    const io = new IntersectionObserver(([x]) => { seen = x.isIntersecting; if (seen) wake(); }); io.observe(el);
    const vis = () => { if (!document.hidden) wake(); }; document.addEventListener('visibilitychange', vis);
    const th = () => { paint(); wake(); }, mo = new MutationObserver(th); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); const mq = matchMedia('(prefers-color-scheme: dark)'); mq.addEventListener('change', th);
    const api = {
      focus(i) { if (hot !== i) { hot = i; wake(); } }, set(p) { target = p; wake(); }, dive(i) { hot = dive = i; wake(); }, redraw: wake,
      stop() { running = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); mo.disconnect(); mq.removeEventListener('change', th); document.removeEventListener('visibilitychange', vis); removeEventListener('pointermove', mv); removeEventListener('pointerup', up); scene.traverse(o => o.geometry?.dispose()); gl.dispose(); gl.forceContextLoss(); }
    };
    size(); return api;
  }
  return { mount };
})();
