function startPage(root) {
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const ease = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const out = (t) => 1 - Math.pow(1 - t, 3);
  const $ = (s, r = root) => r.querySelector(s), $$ = (s, r = root) => Array.from(r.querySelectorAll(s));
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const rgb = (c) => 'rgb(' + c.join(',') + ')';

  const show = (el, t, y = 40) => { el.style.opacity = t; el.style.transform = 'translateY(' + (1 - t) * y + 'px)'; el.style.visibility = t < .01 ? 'hidden' : 'visible'; };

  // ---- graph helpers
  const gx = (x) => 320 + x * 112, gy = (y) => 260 - y * 46, f = (x) => x * x * x - 3 * x;
  let d = '';
  for (let x = -2.3; x <= 2.301; x += .05) d += (d ? 'L' : 'M') + gx(x).toFixed(1) + ' ' + gy(f(x)).toFixed(1);
  $('[data-curve]').setAttribute('d', d);
  const grid = $('[data-grid]');
  let gd = ''; for (let i = -2; i <= 2; i++) if (i) gd += 'M' + gx(i) + ' 20V500'; for (let i = -4; i <= 4; i += 2) if (i) gd += 'M24 ' + gy(i) + 'H616';
  const gp = document.createElementNS('http://www.w3.org/2000/svg', 'path'); gp.setAttribute('d', gd); grid.appendChild(gp);
  const num = (v, n) => (v < -.04 ? '−' : '') + Math.abs(v).toFixed(n);
  const small = () => root.clientWidth <= 820;

  const scenes = {
    hero(p, el) {
      const m = seg(p, .06, .74);
      el.style.background = $('.pin', el).style.background = rgb(mix(mix([74, 0, 0], [6, 8, 28], seg(m, .06, .26)), [30, 64, 175], seg(m, .6, .8)));
      show($('.c1', el), 1 - seg(p, .04, .14), -40); show($('.c2', el), out(seg(p, .78, .9)));
    },
    map(p, el) {
      const lv = [seg(p, 0, .05), seg(p, .06, .24), seg(p, .24, .48)];
      const c = {};
      $('.graph', el).setAttribute('viewBox', small() ? '236 24 464 468' : '0 0 700 520'); // phones: drop the root so labels stay readable
      $$('[data-l]', el).forEach((n) => { const l = +n.dataset.l, i = c[l] = (c[l] ?? -1) + 1; n.style.strokeDasharray = 1; n.style.strokeDashoffset = 1 - out(clamp(lv[l] * 1.8 - i * .2)); n.style.opacity = lv[l] > 0 ? 1 : 0; });
      const k = {};
      $$('[data-n]', el).forEach((n) => { const l = +n.dataset.n, i = k[l] = (k[l] ?? -1) + 1; const t = l ? out(clamp(lv[l] * 1.8 - .5 - i * .1)) : 1; n.style.opacity = t; n.style.transform = 'translateX(' + (1 - t) * -18 + 'px)'; });
      const tl = 1 - ease(seg(p, 0, .5)); $('.graph', el).style.transform = 'rotateX(' + tl * 10 + 'deg) rotateY(' + tl * -12 + 'deg)';
      // play buttons light up, one is tapped, and its video opens over the map
      $$('.vid', el).forEach((n, i) => n.setAttribute('r', 15 + Math.sin(seg(p, .46 + i * .03, .54 + i * .03) * Math.PI) * 8));
      const tap = seg(p, .58, .66), tr = $('[data-tap]', el); tr.setAttribute('r', 15 + out(tap) * 34); tr.style.opacity = tap > 0 && tap < 1 ? 1 - tap : 0;
      const w = out(seg(p, .63, .74)), win = $('[data-vwin]', el); win.style.opacity = w; win.style.visibility = w < .01 ? 'hidden' : 'visible';
      win.style.transform = 'translate(' + (1 - w) * 24 + '%,' + (1 - w) * -30 + '%) scale(' + (.25 + .75 * w) + ')'; $('.graph', el).style.opacity = 1 - w * .72;
      const pl = seg(p, .76, 1), sec = Math.round(pl * 927); $('[data-vplay]', el).style.opacity = 1 - seg(p, .75, .79); $('[data-vbar]', el).style.transform = 'scaleX(' + pl + ')';
      $('[data-vt]', el).textContent = Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0') + ' / 15:27';
      $$('[data-vf]', el).forEach((n, i) => { n.style.opacity = seg(p, .77 + i * .06, .81 + i * .06); });
    },
    ans(p, el) {
      const ink = $$('.ink', el), mk = $$('.mk', el), tl = 1 - ease(seg(p, 0, .85)); $('.paper', el).style.transform = 'rotateX(' + tl * 5 + 'deg) rotateY(' + tl * 9 + 'deg)';
      ink.forEach((n, i) => { const t = seg(p, [.04, .3, .56][i], [.24, .4, .68][i]); n.style.clipPath = 'inset(-20% ' + (1 - t) * 100 + '% -20% 0)'; });
      mk.forEach((n, i) => { const t = out(seg(p, [.24, .42, .7][i], [.3, .48, .76][i])); let o = t; if (i === 1) o = t * (1 - seg(p, .6, .68)); n.style.opacity = o; n.style.transform = 'scale(' + (1.5 - .5 * t) + ')'; });
      show($('.verdict', el), out(seg(p, .78, .88)), 20);
    },
    guide(p, el) {
      const cards = $$('.sc', el), sm = small();
      cards.forEach((n, i) => {
        const e = i === 0 ? out(seg(p, -.1, .02)) : ease(seg(p, i * .27, i * .27 + .18));
        n.style.transform = 'translateY(' + (1 - e) * (sm ? 115 : 40) + (sm ? '%)' : 'px)'); if (!sm) n.style.opacity = e;
        n.style.visibility = e < .01 ? 'hidden' : 'visible';
      });
      $$('[data-fill]', el).forEach((n, i) => { n.style.opacity = seg(p, [.42, .49, .76][i], [.46, .53, .84][i]); });
    },
    graph(p, el) {
      const x = -2 + 4 * seg(p, .04, .94), y = f(x), g = 3 * x * x - 3, L = 1 / Math.hypot(1 * 112, g * 46) * 150;
      $('[data-dot]', el).setAttribute('cx', gx(x)); $('[data-dot]', el).setAttribute('cy', gy(y));
      $('[data-tan]', el).setAttribute('d', 'M' + gx(x - L) + ' ' + gy(y - g * L) + 'L' + gx(x + L) + ' ' + gy(y + g * L));
      $('[data-x]', el).textContent = 'x = ' + num(x, 1); $('[data-g]', el).textContent = num(g, 1);
    },
    off(p, el) {
      show($('.st2', el), out(seg(p, .8, .93)), 60); $('.fill', el).style.opacity = 1 - seg(p, .7, .8);
      const m = /(\d{1,2})\s+([A-Za-z]{3})[a-z]*\s+(\d{4})/.exec($('.date', el).textContent), n = $('[data-left]', el);
      const mo = m ? 'janfebmaraprmayjunjulaugsepoctnovdec'.indexOf(m[2].toLowerCase()) / 3 : -1; if (mo < 0) { n.textContent = ''; return; }
      const now = new Date(), d = Math.round((Date.UTC(+m[3], mo, +m[1]) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
      n.textContent = d > 1 ? 'That’s ' + d + ' days from today.' : d === 1 ? 'That’s tomorrow.' : d === 0 ? 'That’s today.' : 'RA10 is now closed.';
    },
    move(p, el) {
      const lane = $('.lane', el), w = lane.clientWidth, h = lane.clientHeight, chips = $$('.chip', lane), e = $('.end', lane).clientWidth;
      chips.forEach((n, i) => {
        const t = ease(seg(p, .06 + i * .1, .06 + i * .1 + .32)), gap = small() ? 14 : 34;
        const x0 = e + gap, x1 = w - e - gap - n.offsetWidth, y = (i + .5) / chips.length * h - n.offsetHeight / 2;
        n.style.transform = 'translate(' + (x0 + (x1 - x0) * t) + 'px,' + (y - Math.sin(Math.PI * t) * 26) + 'px)';
        n.style.background = t > .97 ? '#1E40AF' : '#fff'; n.style.color = t > .97 ? '#fff' : '#0B1437';
      });
      const done = seg(p, .3, .88);
      $('.a', lane).style.opacity = 1 - done * .75; $('.b', lane).style.transform = 'translateY(-50%) scale(' + (.8 + done * .35) + ')';
    },
    units(p, el) {
      const n = Math.round(seg(p, .06, .86) * 100);
      $$('.dots i', el).forEach((q, i) => { q.style.background = i >= n ? '#26325F' : i < 60 ? '#fff' : i < 80 ? '#D946EF' : i < 90 ? '#7C9BFF' : '#FFC24B'; });
    },
    signin(p, el) {
      const s = p * 6.1, n = Math.min(5, Math.floor(s)), u = n === 5 ? clamp(s - 5) : s - n;
      $$('[data-st]', el).forEach((li, i) => { li.classList.toggle('on', i === Math.min(4, n)); li.classList.toggle('done', i < n); });
      $$('[data-sv]', el).forEach((v, i) => {
        const inn = i === 0 ? 1 : ease(seg(s, i - .08, i + .14)), gone = i === 5 ? 0 : ease(seg(s, i + .92, i + 1.14));
        v.style.transform = 'translateX(' + ((1 - inn) * 100 - gone * 100) + '%)'; v.style.visibility = inn < .01 || gone > .99 ? 'hidden' : 'visible';
      });
      $$('[data-rg]', el).forEach((g) => { const t = +g.dataset.rg === n ? seg(u, .55, .9) : 0; g.style.opacity = t > 0 && t < 1 ? 1 - t * .75 : 0; g.style.transform = 'scale(' + (.92 + t * .3) + ')'; });
      $('[data-type]', el).style.clipPath = 'inset(0 ' + (1 - seg(s, 2.16, 2.5)) * 100 + '% 0 0)';
      $('[data-pw]', el).style.clipPath = 'inset(0 ' + (1 - seg(s, 4.16, 4.5)) * 100 + '% 0 0)';
      $('[data-let]', el).style.transform = 'translateY(' + (1 - out(seg(s, 3.14, 3.4))) * 70 + '%)';
      $$('[data-cd]', el).forEach((c, i) => { c.style.opacity = seg(s, 3.42 + i * .07, 3.47 + i * .07); });
      $$('[data-dr]', el).forEach((d, i) => { const t = out(seg(s, 5.14 + i * .14, 5.4 + i * .14)); d.style.opacity = t; d.style.transform = 'translateY(' + (1 - t) * 14 + 'px)'; });
    },
    end() {}
  };
  const list = $$('[data-scene]').map((el) => ({ el, run: scenes[el.dataset.scene], cur: -1 }));
  const bar = $('[data-bar]'), dock = $('[data-dock]'), skip = $('[data-skip]'), heroEl = $('.hero'), endEl = $('.end-cta');
  const ptr = { x: 0, y: 0, on: 0, tx: 0, ty: 0, ton: 0, spin: 0, v: 0 };
  const canvases = {}; $$('[data-gl]').forEach((c) => { canvases[c.dataset.gl] = c; });
  let raf = 0, alive = true, last = 0, gl = null, tries = 0, slow = 0, dpr = Math.min(small() ? 1.6 : 2, devicePixelRatio || 1);
  const dirty = () => list.forEach((s) => { s.dirty = true; });
  const boot = () => {
    if (window.PR3D) { try { gl = window.PR3D.create(dirty); root.classList.remove('nogl'); return dirty(); } catch (e) { tries = 99; } }
    if (++tries > 60) root.classList.add('nogl'); else setTimeout(boot, 80);
  };
  const frame = (now) => {
    if (!alive) return;
    raf = requestAnimationFrame(frame);
    const raw = (now - last) / 1000 || .016, dt = Math.min(.05, raw); last = now;
    const vh = innerHeight, still = mq.matches;
    root.classList.toggle('still', still);
    // Too slow for this device: draw fewer pixels.
    if (raw > .034 && raw < .5) { if (++slow > 40 && dpr > 1) { dpr = Math.max(1, dpr - .35); slow = 0; } } else slow = Math.max(0, slow - 1);
    const q = 1 - Math.exp(-dt * 7); ptr.x += (ptr.tx - ptr.x) * q; ptr.y += (ptr.ty - ptr.y) * q; ptr.on += (ptr.ton - ptr.on) * q;
    ptr.spin += ptr.v * dt; ptr.v *= Math.exp(-dt * 1.6); if (Math.abs(ptr.v) < .5) { const home = Math.round(ptr.spin / 6.2832) * 6.2832; ptr.spin += (home - ptr.spin) * (1 - Math.exp(-dt * 3)); }
    const rr = root.getBoundingClientRect(); bar.style.transform = 'scaleX(' + clamp(-rr.top / (rr.height - vh)) + ')';
    const hb = heroEl.getBoundingClientRect().bottom, eb = endEl.getBoundingClientRect().top; dock.classList.toggle('on', hb < vh * .6 && eb > vh * .75); skip.classList.toggle('gone', eb < vh * .75 || (hb < vh * .6 && small()));
    for (const s of list) {
      const r = s.el.getBoundingClientRect(), name = s.el.dataset.scene;
      if (!still && s.cur >= 0 && (r.bottom < -vh || r.top > 2 * vh)) continue;
      const to = still ? (name === 'graph' ? .3 : 1) : clamp(-r.top / Math.max(1, r.height - vh));
      const nx = s.cur < 0 || still ? to : s.cur + (to - s.cur) * (1 - Math.exp(-dt * 11));
      const v = Math.abs(to - nx) < .0004 ? to : nx, change = v !== s.cur || s.dirty;
      if (change) { s.cur = v; s.dirty = false; s.run(v, s.el); }
      const c = canvases[name];
      if (gl && c) { const b = c.getBoundingClientRect(); if ((still ? change : b.bottom > 0 && b.top < vh)) gl.draw(name, c, v, still ? 0 : now / 1000, still ? { x: 0, y: 0, on: 0, spin: 0 } : ptr, dpr); }
    }
  };
  const onMove = (e) => { ptr.tx = clamp(e.clientX / innerWidth * 2 - 1, -1, 1); ptr.ty = clamp(e.clientY / innerHeight * 2 - 1, -1, 1); ptr.ton = 1; };
  const onUp = (e) => { if (e.pointerType !== 'mouse') onOut(); };
  const onOut = () => { ptr.tx = ptr.ty = ptr.ton = 0; };
  const onTap = (e) => { if (e.target.dataset && e.target.dataset.gl) ptr.v = Math.min(9, Math.abs(ptr.v) + 5); };
  addEventListener('pointermove', onMove, { passive: true }); document.addEventListener('pointerleave', onOut); root.addEventListener('click', onTap); addEventListener('pointerup', onUp); addEventListener('pointercancel', onUp);
  const ro = new ResizeObserver(dirty); ro.observe(root);
  root.classList.add('anim'); const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' }); $$('[data-row]').forEach((n) => io.observe(n));
  boot(); raf = requestAnimationFrame(frame);
  return () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener('pointermove', onMove); removeEventListener('pointerup', onUp); removeEventListener('pointercancel', onUp); document.removeEventListener('pointerleave', onOut); root.removeEventListener('click', onTap); if (gl) gl.dispose(); };
}

/* Inside the RA10 homepage this page runs in a frame: "Continue to RA10" and Escape close it. */
(function () {
  var framed = window.parent !== window;
  function tell(type) { if (framed) window.parent.postMessage({ type: type }, location.origin); }
  function stay(e) { if (e) e.preventDefault(); if (window.RA10Move) RA10Move.seen(); if (framed) tell('ra10mv:close'); else location.href = '/'; }
  document.querySelectorAll('[data-stay]').forEach(function (a) { a.addEventListener('click', stay); });
  document.querySelectorAll('[data-go]').forEach(function (a) { a.addEventListener('click', function () { if (window.RA10Move) RA10Move.seen(); }); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') stay(e); });
  startPage(document.querySelector('[data-root]'));
  tell('ra10mv:ready');
})();
