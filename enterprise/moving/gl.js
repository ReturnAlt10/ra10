// 3D scenes for the ProRevise announcement page. One WebGL renderer draws every scene and copies it to that scene's canvas.
import {
  WebGLRenderer, Scene, PerspectiveCamera, InstancedMesh, Mesh, Group, BoxGeometry, SphereGeometry, PlaneGeometry,
  MeshStandardMaterial, MeshLambertMaterial, MeshBasicMaterial, DirectionalLight, PointLight, HemisphereLight, Fog, Object3D, Color, Vector3, Texture, CanvasTexture,
  SRGBColorSpace, PMREMGenerator, DoubleSide, Points, PointsMaterial, BufferGeometry, BufferAttribute, AdditiveBlending
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { makeAura, makeOrb } from './aura.js';
import SHIELD from './sw.png';
import PTS from './pts.json';

const BLUE = 0x1E40AF, MAG = 0xD946EF, RED = 0xD20000, INK = 0x0B1437;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const ease = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const out = (t) => 1 - Math.pow(1 - t, 3);
const back = (t) => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2);
const lerp = (a, b, t) => a + (b - a) * t;
const N = 64;
const bits = (hex) => { let s = ''; for (const h of hex) s += parseInt(h, 16).toString(2).padStart(4, '0'); return s; };
const A = bits(PTS.a), B = bits(PTS.b), M = new Set(PTS.m);

export function create(onReady) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0, 0);
  const pm = new PMREMGenerator(renderer), env = pm.fromScene(new RoomEnvironment(), .04).texture;
  const std = (color, rough = .38, metal = 0, more) => new MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...more });
  const stage = (fov = 32) => {
    const scene = new Scene(); scene.environment = env; scene.environmentIntensity = .42;
    scene.add(new HemisphereLight(0xffffff, 0x8090c0, .55));
    const sun = new DirectionalLight(0xffffff, 1.75); sun.position.set(-5, 9, 10); scene.add(sun);
    return { scene, sun, cam: new PerspectiveCamera(fov, 1, .1, 400) };
  };
  const mesh = (g, m, x = 0, y = 0, z = 0, cast) => { const o = new Mesh(g, m); o.position.set(x, y, z); if (cast) { o.castShadow = true; o.receiveShadow = true; } return o; };
  // Fit needW x needH units into the share (rw, rh) of the view, then slide the picture by (sx, sy) of the view.
  const frame = (cam, w, h, needW, needH, rw, rh, sx, sy, dir, look) => {
    cam.aspect = w / h; const t = Math.tan(cam.fov * Math.PI / 360);
    const d = Math.max(needH / (2 * t * rh), needW / (2 * t * cam.aspect * rw));
    cam.position.copy(look).addScaledVector(dir.clone().normalize(), d); cam.lookAt(look);
    cam.setViewOffset(w, h, -sx * w, -sy * h, w, h); cam.updateProjectionMatrix();
  };

  // ---- the shield: many cut-out layers stacked into one thick badge
  const shieldTex = new Texture(); shieldTex.colorSpace = SRGBColorSpace; shieldTex.anisotropy = 4;
  let shieldReady = false; const im = new Image(); im.onload = () => { shieldTex.image = im; shieldTex.needsUpdate = true; shieldReady = true; onReady(); }; im.src = SHIELD;
  const makeShield = (size, side = 0x8FA8F5, tint = 0xffffff) => {
    const g = new Group(), geo = new PlaneGeometry(size, size), L = 14, D = size * .075;
    const mid = new MeshBasicMaterial({ map: shieldTex, alphaTest: .5, color: side, side: DoubleSide });
    const face = new MeshBasicMaterial({ map: shieldTex, alphaTest: .4, color: tint, side: DoubleSide });
    for (let i = 0; i < L; i++) g.add(mesh(geo, i === 0 || i === L - 1 ? face : mid, 0, 0, (i / (L - 1) - .5) * D));
    return g;
  };

  // ---- 1. hero
  const hero = stage(30); hero.sun.intensity = 2.7; hero.scene.children[0].intensity = 1.2; {
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const targets = []; for (let i = 0; i < N * N; i++) if (B[i] === '1') targets.push(i);
    const order = Array.from({ length: N * N }, (_, i) => i);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    const c1 = new Color(0x6a0000), c2 = new Color(0xd80000), W = new Color(0xffffff), Mg = new Color(MAG), glow = [0x5CC8FF, 0x4F7BFF, 0x8B5CFF, 0xD946EF].map((h) => new Color(h));
    hero.parts = order.map((s, k) => {
      const x = s % N, y = Math.floor(s / N), hit = k < targets.length, t = hit ? targets[k] : 0, on = A[s] === '1', a = rnd() * 6.283, g = rnd() * 3, gi = Math.floor(g);
      return { ax: x - 31.5, ay: 31.5 - y, az: on ? 3 : 0, hit, bx: hit ? t % N - 31.5 : 0, by: hit ? 31.5 - Math.floor(t / N) : 0, bz: hit && M.has(t) ? 3 : 0,
        ca: on ? W : c1.clone().lerp(c2, (x + y) / 126), cg: glow[gi].clone().lerp(glow[gi + 1], g - gi).multiplyScalar(1.15), cb: hit && M.has(t) ? Mg : W,
        d: (1 - y / N) * .12 + rnd() * .14, a, r: 31 + Math.pow(rnd(), 1.6) * 34, yy: (rnd() + rnd() - 1) * 20, w: .7 + rnd() * .7, rx: (rnd() - .5) * 14, ry: (rnd() - .5) * 14 };
    });
    hero.inst = new InstancedMesh(new BoxGeometry(1, 1, 1), new MeshLambertMaterial({ color: 0xffffff }), N * N); hero.inst.frustumCulled = false;
    // A soft light around every second cube while it flies.
    const dot = document.createElement('canvas'); dot.width = dot.height = 64; const dc = dot.getContext('2d'), gr = dc.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.25, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); dc.fillStyle = gr; dc.fillRect(0, 0, 64, 64);
    const pg = new BufferGeometry(); hero.pp = new Float32Array(N * N / 2 * 3); hero.pc = new Float32Array(N * N / 2 * 3); pg.setAttribute('position', new BufferAttribute(hero.pp, 3)); pg.setAttribute('color', new BufferAttribute(hero.pc, 3));
    hero.pts = new Points(pg, new PointsMaterial({ size: 9, map: new CanvasTexture(dot), vertexColors: true, transparent: true, depthWrite: false, blending: AdditiveBlending })); hero.pts.frustumCulled = false;
    hero.aura = makeAura(); hero.orb = makeOrb(22); hero.scene.add(hero.aura.mesh, hero.orb.mesh);
    hero.g = new Group(); hero.g.add(hero.inst, hero.pts); hero.shield = makeShield(64); hero.g.add(hero.shield); hero.scene.add(hero.g);
  }
  const o = new Object3D(), col = new Color(), look0 = new Vector3(), front = new Vector3(0, 0, 1), v3 = new Vector3();
  const BG = [[74, 0, 0], [6, 8, 28], [30, 64, 175]].map((c) => c.map((v) => v / 255));
  hero.draw = (p, t, ptr, w, h) => {
    const m = seg(p, .06, .74), swap = shieldReady ? seg(p, .74, .8) : 0, tall = h > w, bell = (c, s) => Math.exp(-(((m - c) / s) ** 2));
    frame(hero.cam, w, h, 66, 66, tall ? .74 : .9, tall ? .5 : .56, 0, -.12, front, look0);
    const px = ptr.x * 60 * (tall ? .6 : 1.7), py = -ptr.y * 60 * (tall ? 1.4 : 1);
    // red tile -> cubes gather round the orb -> it pulls them in and flares -> they fly out as the badge
    const orbIn = ease(seg(m, .16, .42)), pull = ease(seg(m, .46, .62)), gone = seg(m, .62, .76), flash = bell(.64, .045), air = seg(m, .05, .3) * (1 - seg(m, .7, .95));
    if (swap < 1) {
      let n = 0;
      hero.parts.forEach((q, i) => {
        const e1 = ease(clamp((m - q.d) / .3)), k2 = clamp((m - .6 - q.d * .55) / .26), e2 = out(k2), fly = e1 * (1 - e2);
        const calm = 1 - Math.min(1, e1 * 4), near = Math.exp(-((q.ax - px) ** 2 + (q.ay - py) ** 2) / 90) * ptr.on;
        const th = q.a + t * .5 * q.w + m * 9 * q.w, R = q.r * (tall ? .82 : 1.12) * (1 - pull * .72), sx = Math.cos(th) * R, sz = Math.sin(th) * R, sy = q.yy * (1 - pull * .6) + sx * .22;
        o.position.set(lerp(lerp(q.ax, sx, e1), q.bx, e2), lerp(lerp(q.ay, sy, e1), q.by, e2), lerp(lerp(q.az, sz, e1), q.bz, e2) + calm * (Math.sin(q.ax * .16 + q.ay * .1 + t * 1.7) * .9 + near * 11));
        o.rotation.set((q.rx + t) * fly, (q.ry + t * .8) * fly, 0);
        const s = (q.hit ? 1 : 1 - pull) * (1 - swap) * (1 - fly * .12 - fly * pull * .3); o.scale.set(s, s, s * lerp(lerp(5, 6, e2), 1, fly)); o.updateMatrix(); hero.inst.setMatrixAt(i, o.matrix);
        hero.inst.setColorAt(i, col.copy(q.ca).lerp(q.cg, e1).lerp(q.cb, e2));
        if (i % 2 === 0) { const j = n++ * 3, g = fly * s * .3; hero.pp[j] = o.position.x; hero.pp[j + 1] = o.position.y; hero.pp[j + 2] = o.position.z; hero.pc[j] = q.cg.r * g; hero.pc[j + 1] = q.cg.g * g; hero.pc[j + 2] = q.cg.b * g; }
      });
      hero.inst.instanceMatrix.needsUpdate = true; hero.inst.instanceColor.needsUpdate = true;
      hero.pts.geometry.attributes.position.needsUpdate = true; hero.pts.geometry.attributes.color.needsUpdate = true;
    }
    hero.inst.visible = swap < 1; hero.pts.visible = air > 0; hero.shield.visible = swap > 0;
    const s = swap > 0 ? .94 + .06 * back(swap) : 1; hero.shield.scale.setScalar(s);
    hero.g.rotation.set(ptr.y * .22 + Math.sin(t * .7) * .03 + air * .12, ptr.x * .45 + Math.sin(t * .5) * .16 + ptr.spin, 0);
    hero.orb.mesh.visible = orbIn > 0 && gone < 1; hero.orb.u.uA.value = orbIn * (1 - gone);
    hero.orb.run(m > .08 && gone < 1, m < .3 ? 'idle' : m < .5 ? 'thinking' : 'speaking'); // the AI Helper's own states
    hero.orb.mesh.scale.setScalar((.3 + .7 * orbIn) * (1 + Math.sin(t * 2.2) * .025 + pull * .16 + out(gone) * .9)); hero.orb.mesh.position.set(ptr.x * 2, -ptr.y * 2, 0);
    const u = hero.aura.u, k1 = seg(m, .06, .26), kb = seg(m, .6, .8), rest = seg(m, .72, 1); hero.cam.updateMatrixWorld(); v3.set(0, 0, 0).project(hero.cam);
    u.uBg.value.set(...BG[0].map((v, i) => lerp(lerp(v, BG[1][i], k1), BG[2][i], kb))); u.uC.value.set(v3.x, v3.y); u.uAsp.value = w / h;
    const cy = v3.y; v3.set(0, 24, 0).project(hero.cam); u.uR.value = (v3.y - cy) * lerp(1, 1.34, rest); u.uT.value = t + m * 5;
    u.uGlow.value = orbIn * (.62 + pull * .3) * (1 - rest * .28); u.uHole.value = rest; u.uRays.value = orbIn * (1.1 - rest * .5); u.uFlash.value = flash * .95;
    u.uEdge.value = .22 + .7 * air + flash * .5 - rest * .02; u.uWave.value.set(out(seg(m, .62, .92)) * 5.5, Math.sin(Math.PI * Math.sqrt(seg(m, .62, .92))) * .55);
  };

  // ---- 3. the old television
  const tv = stage(30); {
    const c = tv.cv = document.createElement('canvas'); c.width = 512; c.height = 400; tv.tex = new CanvasTexture(c); tv.tex.colorSpace = SRGBColorSpace;
    const logo = tv.logo = document.createElement('canvas'); logo.width = logo.height = N; const l = logo.getContext('2d');
    for (let i = 0; i < N * N; i++) { const x = i % N, y = i / N | 0, k = (x + y) / 126; l.fillStyle = A[i] === '1' ? '#fff' : 'rgb(' + Math.round(128 + 98 * k) + ',0,0)'; l.fillRect(x, y, 1, 1); }
    const g = tv.g = new Group(), body = std(0x1a1d27, .38, .35), dark = std(0x07080d, .5), metal = std(0xb9c0d4, .22, .9);
    g.add(mesh(new RoundedBoxGeometry(7.6, 6, 3.4, 8, .42), body), mesh(new RoundedBoxGeometry(6.7, 5.1, .3, 6, .3), dark, 0, .18, 1.66));
    const sg = new PlaneGeometry(6, 4.5, 28, 22), pos = sg.attributes.position; for (let i = 0; i < pos.count; i++) pos.setZ(i, .26 * (1 - (pos.getX(i) / 3) ** 2 * .5 - (pos.getY(i) / 2.25) ** 2 * .5));
    g.add(mesh(sg, new MeshBasicMaterial({ map: tv.tex, fog: false }), 0, .18, 1.83));
    g.add(mesh(new BoxGeometry(6.9, .035, .05), metal, 0, -2.52, 1.7));
    tv.led = new MeshBasicMaterial({ color: RED, fog: false }); g.add(mesh(new SphereGeometry(.055, 16, 12), tv.led, 3.2, -2.74, 1.7));
    g.add(mesh(new RoundedBoxGeometry(4.6, .28, 2.4, 4, .1), dark, 0, -3.12, 0));
    const floor = mesh(new PlaneGeometry(160, 160), std(0x080b1a, .85, 0, { envMapIntensity: .25 }), 0, -3.26, 0); floor.rotation.x = -Math.PI / 2; tv.scene.add(floor);
    tv.scene.fog = new Fog(0x050816, 17, 46); tv.scene.add(g);
    tv.glow = new PointLight(0xffffff, 0, 26, 1.4); tv.glow.position.set(0, .2, 4.6); tv.scene.add(tv.glow);
    tv.hemi = tv.scene.children.find((c) => c.isHemisphereLight);
  }
  const tvLook = new Vector3(0, 0, 0), tvDir = new Vector3(), glowC = new Color();
  tv.draw = (p, t, ptr, w, h, info) => {
    const c = tv.cv.getContext('2d'), W = 512, H = 400; c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#04060f'; c.fillRect(0, 0, W, H);
    const shut = seg(p, .56, .66), sq = 1 - ease(seg(shut, 0, .5)) * .985, nx = 1 - ease(seg(shut, .5, 1));
    if (shut < 1) {
      c.save(); c.translate(W / 2, H / 2); c.scale(nx, sq); c.translate(-W / 2, -H / 2); c.textAlign = 'center'; c.fillStyle = '#fff';
      if (p < .15) { c.fillStyle = '#7a0000'; c.fillRect(0, 0, W, H); c.imageSmoothingEnabled = false; c.drawImage(tv.logo, 90, 34, 332, 332); }
      else if (p < .32) { c.fillStyle = '#0B1437'; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; c.font = '700 44px Sora,sans-serif'; c.fillText('AI features', W / 2, 150); c.font = '800 122px Sora,sans-serif'; c.fillStyle = '#FF6B6B'; c.fillText('OFF', W / 2, 282); }
      else { const d = Math.round(30 * (1 - seg(p, .34, .54))); c.fillStyle = '#0B1437'; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; c.font = '800 196px Sora,sans-serif'; c.fillText(d, W / 2, 246); c.font = '700 40px Sora,sans-serif'; c.fillText(d === 1 ? 'day left' : 'days left', W / 2, 318); }
      // static on each channel change
      const st = Math.max(0, 1 - Math.abs(p - .15) / .018, 1 - Math.abs(p - .32) / .018);
      if (st > 0) for (let i = 0; i < 1500; i++) { const g = Math.random() * 255 | 0; c.fillStyle = 'rgba(' + g + ',' + g + ',' + g + ',' + st + ')'; c.fillRect(Math.random() * W, Math.random() * H, 9, 5); }
      c.fillStyle = 'rgba(0,0,0,.16)'; for (let y = (t * 20) % 6; y < H; y += 6) c.fillRect(0, y, W, 2);
      if (shut > 0) { c.fillStyle = 'rgba(255,255,255,' + Math.min(1, shut * 3) + ')'; c.fillRect(0, 0, W, H); }
      c.restore();
    }
    tv.tex.needsUpdate = true;
    // The screen lights the room; when it goes, the room goes too.
    const flash = Math.sin(Math.PI * seg(p, .55, .66)), dark = seg(p, .62, .76), push = ease(seg(p, .2, .6));
    glowC.set(p < .15 ? 0xff2a1a : p < .32 ? 0x6f86ff : 0x7f9bff).lerp(col.set(0xffffff), flash);
    tv.glow.color.copy(glowC); tv.glow.intensity = shut >= 1 ? 0 : (p < .15 ? 26 : 18) + flash * 26 + Math.sin(t * 9) * .8;
    tv.scene.environmentIntensity = .32 * (1 - dark); tv.sun.intensity = .55 * (1 - dark); tv.hemi.intensity = .12 * (1 - dark); tv.led.color.set(shut >= 1 ? 0x1a0000 : RED);
    const tall = h > w; tvDir.set(-.42 * (1 - push) + ptr.x * .1, .16 - push * .1 - ptr.y * .04, 1);
    frame(tv.cam, w, h, lerp(9.4, 7.7, push), lerp(8.4, 6.6, push), tall ? .94 : .8, tall ? .62 : .78, 0, 0, tvDir, tvLook);
    const away = tv.cam.position.length(); tv.scene.fog.near = away; tv.scene.fog.far = away + 24;
  };

  // ---- 6. the badge again, to play with
  const end = stage(30); end.g = makeShield(6); end.scene.add(end.g);
  end.draw = (p, t, ptr, w, h) => { end.g.rotation.set(ptr.y * .3, Math.sin(t * .6) * .35 + ptr.x * .5 + ptr.spin, 0); frame(end.cam, w, h, 6.8, 6.8, .96, .96, 0, 0, front, look0); };

  const all = { hero, off: tv, end };
  const cvs = renderer.domElement; let cw = 0, ch = 0;
  if (document.fonts) document.fonts.load('700 40px Sora').then(onReady).catch(() => {});
  return {
    draw(name, canvas, p, t, ptr, dpr) {
      const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
      const W = Math.round(w * dpr), H = Math.round(h * dpr);
      if (W > cw || H > ch) { cw = Math.max(cw, W); ch = Math.max(ch, H); renderer.setPixelRatio(1); renderer.setSize(cw, ch, false); }
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
      const s = all[name]; s.draw(p, t, ptr, w, h);
      renderer.setViewport(0, 0, W, H); renderer.setScissor(0, 0, W, H); renderer.setScissorTest(true); renderer.render(s.scene, s.cam);
      const c = canvas.getContext('2d'); c.clearRect(0, 0, W, H); c.drawImage(cvs, 0, ch - H, W, H, 0, 0, W, H);
    },
    dispose() { renderer.dispose(); }
  };
}
