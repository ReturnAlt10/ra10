/* RA10 — BTEC Applied Science (AAQ): shared science figure library for the Unit 1–3 guides and RA10 papers.
   window.SciDraw (alias D) returns SVG strings.
   Two looks:
     • guide  – outlines use currentColor (follows light/dark theme), soft coloured fills;
     • paper  – BTEC exam-paper look: black line art on white, Arial, greyscale fills (D.paper(fn) builds in this mode).
   Every figure is drawn from data, so values in graphs match the questions and mark schemes exactly. */
(function () {
  'use strict';
  const D = {};
  let PAPER = false;
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const f1 = (n) => (Math.round(n * 10) / 10).toString();
  const C = { blue: '#2563eb', sky: '#0284c7', teal: '#0d9488', green: '#16a34a', lime: '#65a30d', amber: '#d97706', orange: '#ea580c', red: '#dc2626', pink: '#db2777', violet: '#7c3aed', slate: '#64748b', navy: '#1e3a8a' };
  D.C = C;
  // fill colour: soft tint in the guide, light grey (or white) on paper
  const fill = (col, op, paperGrey) => PAPER ? (paperGrey || '#ffffff') : col;
  const fop = (op) => PAPER ? 1 : (op == null ? 0.16 : op);
  const ink = () => 'currentColor';
  const sc = (col) => PAPER ? '#111' : (col || 'currentColor');            // stroke: coloured in guide, black on paper

  D.paper = function (fn) { const was = PAPER; PAPER = true; try { return fn(); } finally { PAPER = was; } };
  D.isPaper = () => PAPER;

  /* o.px = extra horizontal room each side (for leader-line labels) */
  D.svg = function (w, h, label, inner, o) {
    const px = (o && o.px) || 0, vw = w + 2 * px;
    if (PAPER) return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-px} 0 ${vw} ${h}" width="${vw}" height="${h}" role="img" aria-label="${esc(label)}" style="color:#111;background:#fff;font-family:Arial,Helvetica,sans-serif" fill="currentColor"><rect x="${-px}" width="${vw}" height="${h}" fill="#fff"/>${inner}</svg>`;
    // wide labelled figures keep a readable minimum width on phones and scroll sideways inside their own box
    const minW = vw >= 640 ? Math.round(Math.min(680, vw * 0.78)) : 0;
    const svgEl = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-px} 0 ${vw} ${h}" role="img" aria-label="${esc(label)}" style="width:100%;max-width:${vw}px;${minW ? `min-width:${minW}px;` : ''}height:auto;font-family:inherit" fill="currentColor">${inner}</svg>`;
    return minW ? `<div class="sci-scroll" style="overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%">${svgEl}</div>` : svgEl;
  };
  /* text: o = {fs, a:'start|middle|end', b:bold, i:italic, col}; markup: _2 or _{ab} = subscript, ^2, ^+, ^{2−} = superscript */
  function rich(s) {
    return esc(s).replace(/_\{([^}]*)\}|_(\d+)/g, (m, a, b) => `<tspan baseline-shift="sub" font-size="75%">${a || b}</tspan>`)
      .replace(/\^\{([^}]*)\}|\^(\d*[+\-−]|\d+)/g, (m, a, b) => `<tspan baseline-shift="super" font-size="70%">${a || b}</tspan>`);
  }
  D.t = function (x, y, s, o) {
    o = o || {};
    const lines = String(s).split('\n'), fs = o.fs || 13, lh = fs * 1.2;
    const y0 = y - (lines.length - 1) * lh / 2;
    const col = o.col && !PAPER ? ` fill="${o.col}"` : '';
    return lines.map((l, i) => `<text x="${f1(x)}" y="${f1(y0 + i * lh + fs * 0.35)}" font-size="${fs}" text-anchor="${o.a || 'middle'}"${o.b ? ' font-weight="700"' : ''}${o.i ? ' font-style="italic"' : ''}${col}>${rich(l)}</text>`).join('');
  };
  D.line = (x1, y1, x2, y2, o) => { o = o || {}; return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${o.col ? sc(o.col) : ink()}" stroke-width="${o.w || 1.6}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} stroke-linecap="round"/>`; };
  D.arrow = function (x1, y1, x2, y2, o) {
    o = o || {}; const col = o.col ? sc(o.col) : ink(), w = o.w || 1.8, s = o.head || 8;
    const a = Math.atan2(y2 - y1, x2 - x1);
    const head = (x, y, ang) => `<path d="M${f1(x)} ${f1(y)} L${f1(x - Math.cos(ang - 0.42) * s)} ${f1(y - Math.sin(ang - 0.42) * s)} L${f1(x - Math.cos(ang + 0.42) * s)} ${f1(y - Math.sin(ang + 0.42) * s)} z" fill="${col}"/>`;
    const bx = o.both ? x1 + Math.cos(a) * s * 0.8 : x1, by = o.both ? y1 + Math.sin(a) * s * 0.8 : y1;
    return `<line x1="${f1(bx)}" y1="${f1(by)}" x2="${f1(x2 - Math.cos(a) * s * 0.8)}" y2="${f1(y2 - Math.sin(a) * s * 0.8)}" stroke="${col}" stroke-width="${w}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>` + head(x2, y2, a) + (o.both ? head(x1, y1, a + Math.PI) : '');
  };
  /* label with a leader line from the structure (x,y) to the text position (tx,ty) — the BTEC labelling style */
  D.lab = function (x, y, tx, ty, s, o) {
    o = o || {};
    const anchor = o.a || (tx < x ? 'end' : 'start');
    const gx = anchor === 'end' ? tx + 4 : anchor === 'start' ? tx - 4 : tx;
    return D.line(x, y, gx, ty, { w: 1.1 }) + `<circle cx="${f1(x)}" cy="${f1(y)}" r="1.8"/>` + D.t(tx + (anchor === 'end' ? -2 : anchor === 'start' ? 2 : 0), ty, s, { fs: o.fs || 12.5, a: anchor, b: o.b });
  };
  const shape = (tag, attrs, col, op, grey) => `<${tag} ${attrs} fill="${fill(col, op, grey)}" fill-opacity="${fop(op)}" stroke="${sc(col)}" stroke-width="1.6"/>`;
  D.circle = (cx, cy, r, col, op, grey) => shape('circle', `cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}"`, col, op, grey);
  D.ellipse = (cx, cy, rx, ry, col, op, grey, rot) => shape('ellipse', `cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}"${rot ? ` transform="rotate(${rot} ${f1(cx)} ${f1(cy)})"` : ''}`, col, op, grey);
  D.rect = (x, y, w, h, col, op, grey, r) => shape('rect', `x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r == null ? 6 : r}"`, col, op, grey);
  D.path = (d, col, op, grey, o) => `<path d="${d}" fill="${o && o.nofill ? 'none' : fill(col, op, grey)}" fill-opacity="${fop(op)}" stroke="${sc(col)}" stroke-width="${(o && o.w) || 1.6}"${o && o.dash ? ` stroke-dasharray="${o.dash}"` : ''} stroke-linejoin="round"/>`;
  D.poly = (pts, col, op, grey, o) => D.path('M' + pts.map(p => f1(p[0]) + ' ' + f1(p[1])).join(' L') + (o && o.open ? '' : ' Z'), col, op, grey, Object.assign({}, o, o && o.open ? { nofill: true } : {}));
  // smooth curve through points (Catmull–Rom → cubic Bézier)
  D.smooth = function (pts, k) {
    k = k == null ? 0.18 : k;
    let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += ` C${f1(p1[0] + (p2[0] - p0[0]) * k)} ${f1(p1[1] + (p2[1] - p0[1]) * k)} ${f1(p2[0] - (p3[0] - p1[0]) * k)} ${f1(p2[1] - (p3[1] - p1[1]) * k)} ${f1(p2[0])} ${f1(p2[1])}`;
    }
    return d;
  };

  /* ───────────────────────── graphs ─────────────────────────
     D.graph({ w, h, x:[min,max,step], y:[min,max,step], xl, yl, series:[{pts, col, dash, smooth, name, dots, bars}],
               grid:'fine'|'major'|false, notes:[[x,y,'text',dx,dy]], xticks:['label',…] (category axis), vlines:[[x,'label']], hlines:[[y,'label']], legend:true,
               xfmt, yfmt, noNums }) */
  D.graph = function (o) {
    const w = o.w || 560, h = o.h || 340, L = o.left || 64, R = o.right || 20, T = o.top || 16, B = o.bottom || 52;
    const pw = w - L - R, ph = h - T - B;
    const [x0, x1, xs] = o.x, [y0, y1, ys] = o.y;
    const X = (v) => L + (v - x0) / (x1 - x0) * pw, Y = (v) => T + ph - (v - y0) / (y1 - y0) * ph;
    const fmt = (v, f) => f ? f(v) : (Math.abs(v) < 1e-9 ? '0' : String(+v.toFixed(6)).replace('-', '−'));
    let s = '';
    const gcol = PAPER ? '#b9c3cc' : 'currentColor', gop = PAPER ? 1 : 0.13;
    if (o.grid !== false) {
      const fine = o.grid === 'fine' ? 5 : 1;
      for (let v = x0; v <= x1 + 1e-9; v += xs / fine) s += `<line x1="${f1(X(v))}" y1="${T}" x2="${f1(X(v))}" y2="${T + ph}" stroke="${gcol}" stroke-opacity="${gop}" stroke-width="${Math.abs(((v - x0) / xs) % 1) < 1e-6 ? 0.9 : 0.4}"/>`;
      for (let v = y0; v <= y1 + 1e-9; v += ys / fine) s += `<line x1="${L}" y1="${f1(Y(v))}" x2="${L + pw}" y2="${f1(Y(v))}" stroke="${gcol}" stroke-opacity="${gop}" stroke-width="${Math.abs(((v - y0) / ys) % 1) < 1e-6 ? 0.9 : 0.4}"/>`;
    }
    // axes
    s += D.line(L, T + ph, L + pw + 6, T + ph, { w: 1.6 }) + D.line(L, T + ph, L, T - 6, { w: 1.6 });
    if (!o.noNums) {
      if (o.xticks) o.xticks.forEach((t, i) => { const v = x0 + xs * (i + (o.xcat ? 0.5 : 0)); s += D.t(X(v), T + ph + 16, t, { fs: 12 }); });
      else for (let v = x0; v <= x1 + 1e-9; v += xs) s += D.line(X(v), T + ph, X(v), T + ph + 5, { w: 1.2 }) + D.t(X(v), T + ph + 17, fmt(v, o.xfmt), { fs: 12 });
      for (let v = y0; v <= y1 + 1e-9; v += ys) s += D.line(L - 5, Y(v), L, Y(v), { w: 1.2 }) + D.t(L - 9, Y(v), fmt(v, o.yfmt), { fs: 12, a: 'end' });
    }
    if (o.xl) s += D.t(L + pw / 2, h - 12, o.xl, { fs: 13 });
    if (o.yl) s += o.ylh ? D.t(14, T + ph / 2, o.yl, { fs: 13, a: 'start' }) : `<text x="16" y="${f1(T + ph / 2)}" font-size="13" text-anchor="middle" transform="rotate(-90 16 ${f1(T + ph / 2)})">${rich(o.yl)}</text>`;
    const cols = [C.blue, C.red, C.green, C.amber, C.violet];
    const dashes = ['', '7 5', '2 4', '10 4 2 4'];
    (o.series || []).forEach((sr, i) => {
      const col = PAPER ? '#111' : (sr.col || cols[i % cols.length]);
      const dash = sr.dash != null ? sr.dash : (PAPER ? dashes[i % dashes.length] : '');
      if (sr.bars) {
        const bw = (sr.bw || 0.6) * xs / (x1 - x0) * pw;
        sr.pts.forEach(p => { const x = X(p[0]) - bw / 2; s += `<rect x="${f1(x)}" y="${f1(Y(p[1]))}" width="${f1(bw)}" height="${f1(Y(y0) - Y(p[1]))}" fill="${PAPER ? '#d9d9d9' : col}" fill-opacity="${PAPER ? 1 : 0.55}" stroke="${PAPER ? '#111' : col}" stroke-width="1.2"/>`; });
      } else {
        const P = sr.pts.map(p => [X(p[0]), Y(p[1])]);
        const d = sr.smooth ? D.smooth(P, sr.k) : 'M' + P.map(p => f1(p[0]) + ' ' + f1(p[1])).join(' L');
        s += `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sr.w || 2.2}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linejoin="round" stroke-linecap="round"/>`;
        if (sr.dots) P.forEach(p => { s += sr.dots === 'x' ? D.line(p[0] - 4, p[1] - 4, p[0] + 4, p[1] + 4, { col, w: 1.6 }) + D.line(p[0] - 4, p[1] + 4, p[0] + 4, p[1] - 4, { col, w: 1.6 }) : `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="3.2" fill="${col}"/>`; });
      }
      if (sr.name && sr.at) s += D.t(X(sr.at[0]), Y(sr.at[1]), sr.name, { fs: 12.5, a: sr.at[2] || 'start', col });
    });
    (o.vlines || []).forEach(v => { s += D.line(X(v[0]), T, X(v[0]), T + ph, { dash: '5 4', w: 1.3 }) + (v[1] ? D.t(X(v[0]) + 6 + (v[2] || 0), T + 8, v[1], { fs: 12.5, a: 'start' }) : ''); });
    (o.hlines || []).forEach(v => { s += D.line(L, Y(v[0]), L + pw, Y(v[0]), { dash: '5 4', w: 1.3 }) + (v[1] ? D.t(L + pw - 4, Y(v[0]) - 9, v[1], { fs: 12, a: 'end' }) : ''); });
    (o.notes || []).forEach(n => { s += D.t(X(n[0]) + (n[3] || 0), Y(n[1]) + (n[4] || 0), n[2], { fs: n[5] || 12.5, a: n[6] || 'middle', b: n[7] }); });
    if (o.legend && (o.series || []).some(x => x.name && !x.at)) {
      let ly = o.legendY != null ? o.legendY : T + 6;
      const lx = o.legendX != null ? o.legendX : L + pw - 190;
      s += `<rect x="${lx - 8}" y="${ly - 8}" width="196" height="${(o.series.filter(x => x.name && !x.at).length) * 20 + 18}" fill="${PAPER ? '#fff' : 'none'}" stroke="${ink()}" stroke-opacity="${PAPER ? 1 : 0.35}" stroke-width="1"/>` + D.t(lx, ly + 2, 'Key', { fs: 12, a: 'start', b: true });
      o.series.forEach((sr, i) => {
        if (!sr.name || sr.at) return; ly += 20;
        const col = PAPER ? '#111' : (sr.col || cols[i % cols.length]); const dash = sr.dash != null ? sr.dash : (PAPER ? dashes[i % dashes.length] : '');
        s += `<line x1="${lx}" y1="${ly}" x2="${lx + 30}" y2="${ly}" stroke="${col}" stroke-width="2.4"${dash ? ` stroke-dasharray="${dash}"` : ''}/>` + D.t(lx + 38, ly, sr.name, { fs: 12, a: 'start' });
      });
    }
    if (o.extra) s += o.extra(X, Y);
    return D.svg(w, h, o.label || 'Graph', s);
  };

  /* ───────────────────────── biology ───────────────────────── */
  const cellNucleus = (cx, cy, r) => D.circle(cx, cy, r, C.violet, 0.18, '#f2f2f2') + `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r - 4)}" fill="none" stroke="${sc(C.violet)}" stroke-width="0.9" stroke-dasharray="3 3"/>` + D.circle(cx + r * 0.25, cy - r * 0.1, r * 0.32, C.violet, 0.45, '#bdbdbd');
  const mito = (cx, cy, rx, ry, rot) => {
    let inner = '';
    for (let i = -2; i <= 2; i++) inner += `<path d="M${f1(cx + i * rx * 0.34)} ${f1(cy - ry * 0.75)} q${f1(rx * 0.12)} ${f1(ry * 0.75)} 0 ${f1(ry * 1.5)}" fill="none" stroke="${sc(C.orange)}" stroke-width="1.1"/>`;
    return `<g transform="rotate(${rot || 0} ${f1(cx)} ${f1(cy)})">` + D.ellipse(cx, cy, rx, ry, C.orange, 0.2, '#ececec') + inner + '</g>';
  };
  const ribos = (pts, col) => pts.map(p => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="2.4" fill="${PAPER ? '#111' : (col || C.slate)}"/>`).join('');
  const rer = (x, y, w) => { let s = ''; for (let i = 0; i < 3; i++) { const yy = y + i * 11; s += `<path d="M${x} ${yy} q${w / 4} -8 ${w / 2} 0 t${w / 2} 0" fill="none" stroke="${sc(C.teal)}" stroke-width="2"/>`; for (let j = 0; j < 6; j++) s += ribos([[x + 4 + j * w / 6, yy - 4 + (j % 2) * 2]]); } return s; };
  const golgi = (x, y) => { let s = ''; for (let i = 0; i < 4; i++) s += `<path d="M${x} ${y + i * 8} q30 -12 60 0" fill="none" stroke="${sc(C.pink)}" stroke-width="2.6" stroke-linecap="round"/>`; s += D.circle(x + 70, y + 4, 4, C.pink, 0.3, '#ddd') + D.circle(x + 72, y + 22, 3.5, C.pink, 0.3, '#ddd'); return s; };

  /* labels: true = names, 'letters' = A, B, C …; o.only = [keys] to show; o.mark = {key:'X'} to swap a name for a letter */
  function labelSet(defs, o) {
    o = o || {}; let s = '', k = 0;
    defs.forEach(d => {
      if (o.only && o.only.indexOf(d[0]) < 0) return;
      let text = d[1];
      if (o.labels === 'letters') text = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[k++];
      if (o.mark && o.mark[d[0]]) text = o.mark[d[0]];
      if (o.labels === false && !(o.mark && o.mark[d[0]])) return;
      const letter = o.labels === 'letters' || (o.mark && o.mark[d[0]]);
      s += D.lab(d[2], d[3], d[4], d[5], text, { fs: o.fs || (letter ? 18 : 12.5), b: !!letter });
    });
    return s;
  }

  D.animalCell = function (o) {
    o = o || {}; const w = 640, h = 380;
    let s = D.path('M150 70 C240 20 420 30 480 80 C545 135 545 260 470 310 C390 360 230 355 165 305 C95 250 90 120 150 70 Z', C.blue, 0.06, '#ffffff', { w: 2.2 });
    s += cellNucleus(300, 190, 58);
    s += mito(420, 130, 30, 14, 25) + mito(205, 280, 28, 13, -15) + mito(430, 260, 26, 12, 70);
    s += rer(175, 140, 70) + golgi(370, 200) + ribos([[250, 110], [262, 118], [380, 300], [340, 310], [230, 230], [225, 245]]);
    s += D.circle(240, 300, 9, C.red, 0.25, '#cfcfcf') + D.circle(258, 290, 6, C.red, 0.25, '#cfcfcf');           // lysosomes
    s += D.circle(455, 205, 6, C.pink, 0.3, '#e5e5e5');                                                                 // vesicle
    s += `<g stroke="${sc(C.navy)}" stroke-width="2"><line x1="200" y1="95" x2="220" y2="105"/><line x1="203" y1="102" x2="223" y2="112"/><line x1="206" y1="109" x2="226" y2="119"/></g>`; // centrioles (pair)
    s += `<g stroke="${sc(C.navy)}" stroke-width="2"><line x1="235" y1="88" x2="241" y2="110"/><line x1="243" y1="86" x2="249" y2="108"/></g>`;
    s += labelSet([
      ['membrane', 'plasma membrane', 520, 180, 575, 175], ['nucleus', 'nucleus', 280, 225, 70, 205], ['nucleolus', 'nucleolus', 316, 184, 575, 225],
      ['mito', 'mitochondrion', 432, 125, 575, 115], ['rer', 'rough endoplasmic reticulum', 185, 150, 70, 120], ['golgi', 'Golgi apparatus', 395, 212, 575, 270],
      ['ribosome', '80S ribosome', 380, 300, 575, 320], ['lysosome', 'lysosome', 240, 300, 70, 330], ['centriole', 'centrioles', 238, 98, 260, 40],
      ['vesicle', 'vesicle', 455, 205, 575, 205 + 0.1], ['cytoplasm', 'cytoplasm', 330, 300, 360, 365]], o);
    return D.svg(w, h, 'Animal (eukaryotic) cell', s, { px: 125 });
  };

  D.plantCell = function (o) {
    o = o || {}; const w = 640, h = 400;
    let s = D.rect(150, 40, 340, 320, C.green, 0.14, '#ececec', 10);              // cell wall
    s += D.rect(160, 50, 320, 300, C.blue, 0.04, '#ffffff', 6);                  // membrane + cytoplasm
    s += D.rect(215, 95, 170, 170, C.sky, 0.14, '#f7f7f7', 40);                  // vacuole
    s += `<rect x="211" y="91" width="178" height="178" rx="44" fill="none" stroke="${sc(C.sky)}" stroke-width="1.2" stroke-dasharray="4 3"/>`; // tonoplast emphasised
    s += cellNucleus(430, 300, 32);
    const chl = (cx, cy, rot) => `<g transform="rotate(${rot} ${cx} ${cy})">` + D.ellipse(cx, cy, 22, 11, C.green, 0.35, '#d6d6d6') + [-10, -3, 4, 11].map(dx => `<line x1="${cx + dx}" y1="${cy - 5}" x2="${cx + dx}" y2="${cy + 5}" stroke="${sc(C.green)}" stroke-width="2"/>`).join('') + '</g>';
    s += chl(190, 80, 30) + chl(445, 90, -20) + chl(190, 300, -30) + chl(330, 320, 10) + chl(455, 190, 80);
    s += mito(290, 300, 20, 10, 10) + D.ellipse(195, 190, 13, 9, C.amber, 0.35, '#c9c9c9');                     // amyloplast
    for (let i = 0; i < 3; i++) s += `<rect x="146" y="${150 + i * 14}" width="18" height="4" fill="${PAPER ? '#111' : C.green}"/>`;   // plasmodesmata through wall
    s += `<rect x="300" y="36" width="40" height="8" fill="${PAPER ? '#fff' : 'var(--bg,#fff)'}" stroke="none"/>` + D.line(300, 40, 300, 44, {}) + D.line(340, 40, 340, 44, {}); // pit
    s += labelSet([
      ['wall', 'cellulose cell wall', 150, 250, 70, 250], ['membrane', 'plasma membrane', 480, 140, 575, 140], ['vacuole', 'vacuole', 300, 180, 300, 180 + 0.01],
      ['tonoplast', 'tonoplast', 385, 120, 575, 100], ['chloroplast', 'chloroplast', 455, 190, 575, 190], ['nucleus', 'nucleus', 430, 300, 575, 300],
      ['mito', 'mitochondrion', 290, 300, 300, 385], ['amyloplast', 'amyloplast', 195, 190, 70, 170], ['plasmodesmata', 'plasmodesmata', 152, 165, 70, 210],
      ['pit', 'pit', 320, 40, 320, 18]], o);
    return D.svg(w, h, 'Plant cell', s, { px: 125 });
  };

  D.bacterium = function (o) {
    o = o || {}; const w = 640, h = 330;
    let s = D.path('M150 110 C150 60 200 55 250 55 L390 55 C440 55 490 60 490 110 L490 200 C490 250 440 255 390 255 L250 255 C200 255 150 250 150 200 Z', C.amber, 0.1, '#f2f2f2', { w: 2 }); // capsule
    s += D.path('M162 115 C162 72 205 68 250 68 L390 68 C435 68 478 72 478 115 L478 195 C478 238 435 242 390 242 L250 242 C205 242 162 238 162 195 Z', C.green, 0.12, '#e3e3e3', { w: 2.4 }); // wall
    s += D.path('M172 118 C172 80 210 78 250 78 L390 78 C430 78 468 80 468 118 L468 192 C468 230 430 232 390 232 L250 232 C210 232 172 230 172 192 Z', C.blue, 0.05, '#ffffff', { w: 1.4 }); // membrane
    s += `<path d="M260 140 c20 -30 40 20 60 -5 s40 30 55 0 s25 20 10 35 s-40 -10 -60 10 s-50 -5 -65 -40" fill="none" stroke="${sc(C.violet)}" stroke-width="2.2"/>`; // nucleoid
    s += D.circle(410, 120, 12, C.red, 0.15, '#fff') + D.circle(230, 200, 9, C.red, 0.15, '#fff');                                 // plasmids
    s += ribos([[220, 120], [235, 110], [300, 210], [320, 200], [400, 200], [420, 185], [440, 150], [205, 165]]);
    s += `<path d="M172 160 c-10 -10 -10 10 0 6" fill="none" stroke="${sc(C.blue)}" stroke-width="1.6"/>`;                          // mesosome (infolding)
    s += `<path d="M490 155 c30 -30 50 30 80 0 s40 30 60 5" fill="none" stroke="${sc(C.slate)}" stroke-width="2.4"/>`;                // flagellum
    for (let i = 0; i < 7; i++) { const x = 200 + i * 42; s += D.line(x, 55, x - 4, 38, { w: 1.4 }) + D.line(x, 255, x + 4, 272, { w: 1.4 }); } // pili
    s += labelSet([
      ['capsule', 'capsule', 160, 85, 70, 60], ['wall', 'cell wall', 163, 200, 70, 230], ['membrane', 'plasma membrane', 172, 205, 70, 270],
      ['nucleoid', 'nucleoid (circular DNA)', 330, 150, 330, 300], ['plasmid', 'plasmid', 410, 120, 575, 80], ['ribosome', '70S ribosomes', 420, 185, 575, 230],
      ['flagellum', 'flagellum', 560, 160, 575, 120 + 0.01], ['pili', 'pili', 368, 40, 420, 22], ['mesosome', 'mesosome', 170, 160, 70, 145], ['cytoplasm', 'cytoplasm', 360, 220, 575, 280]], o);
    return D.svg(w, h, 'Prokaryotic (bacterial) cell', s, { px: 125 });
  };

  /* electron-micrograph style: grainy grey cell with letters (for "name structure X" questions) */
  D.micrograph = function (kind, o) {
    o = o || {}; const w = 520, h = 340;
    let s = `<defs><filter id="grain${kind}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .45  0 0 0 0 .45  0 0 0 .55 0"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>`;
    s += `<rect x="10" y="10" width="${w - 20}" height="${h - 20}" fill="#cfcfcf" stroke="#111"/>`;
    const blob = (d, g) => `<path d="${d}" fill="${g}" stroke="#333" stroke-width="2"/>`;
    if (kind === 'plant') {
      s += blob('M40 40 H480 V300 H40 Z', '#bdbdbd') + blob('M55 55 H465 V285 H55 Z', '#d9d9d9');
      s += blob('M150 90 C220 70 330 75 360 110 C395 150 380 230 330 250 C270 270 180 262 150 225 C120 190 120 110 150 90 Z', '#efefef');
      s += `<ellipse cx="420" cy="110" rx="34" ry="16" transform="rotate(-25 420 110)" fill="#7d7d7d" stroke="#222" stroke-width="2"/><ellipse cx="95" cy="240" rx="32" ry="15" transform="rotate(30 95 240)" fill="#7d7d7d" stroke="#222" stroke-width="2"/>`;
      s += `<circle cx="420" cy="230" r="34" fill="#9a9a9a" stroke="#222" stroke-width="2"/><circle cx="428" cy="225" r="11" fill="#555"/>`;
    } else {
      s += blob('M70 60 C170 25 360 30 440 70 C495 110 490 240 430 280 C330 320 160 315 90 270 C40 230 30 110 70 60 Z', '#d6d6d6');
      s += `<circle cx="250" cy="170" r="62" fill="#9a9a9a" stroke="#222" stroke-width="2"/><circle cx="265" cy="160" r="20" fill="#555"/>`;
      s += `<ellipse cx="385" cy="110" rx="34" ry="15" transform="rotate(20 385 110)" fill="#808080" stroke="#222" stroke-width="2"/><ellipse cx="140" cy="240" rx="30" ry="14" transform="rotate(-20 140 240)" fill="#808080" stroke="#222" stroke-width="2"/>`;
      for (let i = 0; i < 3; i++) s += `<path d="M120 ${100 + i * 12} q40 -10 80 0" fill="none" stroke="#333" stroke-width="3"/>`;
    }
    s += `<rect x="10" y="10" width="${w - 20}" height="${h - 20}" fill="#888" filter="url(#grain${kind})" opacity=".6"/>`;
    (o.labels || []).forEach(l => { s += `<line x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}" stroke="#000" stroke-width="1.6"/><rect x="${l[2] - 12}" y="${l[3] - 12}" width="${l[4].length * 8 + 16}" height="22" fill="#fff" stroke="#000"/><text x="${l[2] - 4}" y="${l[3] + 4}" font-size="13" font-weight="700" fill="#000">${esc(l[4])}</text>`; });
    if (o.scale) s += `<line x1="${w - 150}" y1="${h - 30}" x2="${w - 150 + o.scale[0]}" y2="${h - 30}" stroke="#000" stroke-width="4"/><text x="${w - 150 + o.scale[0] / 2}" y="${h - 38}" font-size="13" text-anchor="middle" font-weight="700" fill="#000">${esc(o.scale[1])}</text>`;
    const was = PAPER; PAPER = true; const out = D.svg(w, h, 'Electron micrograph', s); PAPER = was; return out;
  };

  D.nucleotide = function (o) {
    o = o || {}; const w = 420, h = 200;
    let s = D.circle(80, 100, 26, C.amber, 0.25, '#ffffff') + D.t(80, 100, o.pLabel || 'P', { fs: 18, b: true });
    s += D.line(106, 100, 150, 100, { w: 2 });
    s += D.poly([[190, 60], [232, 88], [217, 138], [163, 138], [148, 88]], C.green, 0.2, '#ffffff') + D.t(190, 104, o.sugar || '', { fs: 13 });
    s += D.line(232, 100, 280, 100, { w: 2 });
    s += D.rect(280, 75, 110, 50, C.violet, 0.2, '#ffffff', 4) + D.t(335, 100, o.base || 'base', { fs: 15 });
    if (o.letters) s += D.lab(190, 138, 190, 175, o.letters[1] || 'X', { a: 'middle', b: true });
    if (o.names) s += D.t(80, 150, 'phosphate', { fs: 12.5 }) + D.t(190, 175, 'pentose sugar', { fs: 12.5 }) + D.t(335, 145, 'nitrogenous base', { fs: 12.5 });
    return D.svg(w, h, 'Nucleotide', s);
  };

  /* DNA double strand section: bases list e.g. 'ATGC' (template shown on the right) */
  D.dna = function (bases, o) {
    o = o || {}; const pair = { A: 'T', T: 'A', G: 'C', C: 'G', U: 'A' }; const n = bases.length, w = 460, h = 60 + n * 42;
    let s = D.t(110, 22, o.left || 'strand 1', { fs: 12.5, b: true }) + D.t(350, 22, o.right || 'strand 2', { fs: 12.5, b: true });
    for (let i = 0; i < n; i++) {
      const y = 50 + i * 42, b = bases[i], c = o.rna ? (b === 'A' ? 'U' : pair[b]) : pair[b];
      s += D.circle(60, y, 12, C.amber, 0.25, '#fff') + D.line(72, y, 98, y) + D.rect(98, y - 14, 30, 28, C.green, 0.2, '#fff', 3) + D.rect(128, y - 12, 70, 24, C.violet, 0.16, '#fff', 3) + D.t(163, y, b, { fs: 14, b: true });
      s += D.rect(262, y - 12, 70, 24, C.violet, 0.16, '#fff', 3) + D.t(297, y, o.blank && o.blank.indexOf(i) >= 0 ? (o.blankLabel || '?') : c, { fs: 14, b: true }) + D.rect(332, y - 14, 30, 28, C.green, 0.2, '#fff', 3) + D.line(362, y, 388, y) + D.circle(400, y, 12, C.amber, 0.25, '#fff');
      s += `<line x1="198" y1="${y}" x2="262" y2="${y}" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 4"/>`;
      if (i < n - 1) s += D.line(60, y + 12, 60, y + 30) + D.line(400, y + 12, 400, y + 30);
    }
    s += D.t(230, h - 10, o.note || '- - - hydrogen bonds between complementary bases', { fs: 12 });
    return D.svg(w, h, 'DNA base pairing', s);
  };

  /* α / β glucose ring (Haworth projection) */
  D.glucose = function (o) {
    o = o || {}; const beta = !!o.beta, w = 380, h = 270;
    // Haworth projection: ring O top-right; C1 right; C2 bottom-right; C3 bottom-left; C4 left; C5 top-left (carries C6 = CH2OH)
    const C5 = [150, 85], O = [222, 85], C1 = [255, 132], C2 = [222, 178], C3 = [150, 178], C4 = [117, 132];
    const ringPts = [C5, O, C1, C2, C3, C4];
    let s = `<path d="M${ringPts.map(p => p.join(' ')).join(' L')} Z" fill="${PAPER ? 'none' : C.green}" fill-opacity="${PAPER ? 0 : 0.08}" stroke="none"/>`;
    const edge = (a, b, ta, tb, wd) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy); return D.line(a[0] + dx / d * ta, a[1] + dy / d * ta, b[0] - dx / d * tb, b[1] - dy / d * tb, { w: wd || 2 }); };
    s += edge(C5, O, 0, 11) + edge(O, C1, 11, 0) + edge(C1, C2, 0, 0) + edge(C2, C3, 0, 0, 4.2) + edge(C3, C4, 0, 0) + edge(C4, C5, 0, 0) + D.t(O[0], O[1], 'O', { fs: 15, b: true });
    const sub = (p, up, t, len) => { const dy = (up ? -1 : 1) * (len || 30); return D.line(p[0], p[1], p[0], p[1] + dy) + D.t(p[0], p[1] + dy + (up ? -9 : 10), t, { fs: 13.5 }); };
    // α-glucose: C1 OH down · C2 OH down · C3 OH up · C4 OH down · C5 CH2OH up. β differs only at C1 (OH up).
    s += sub(C1, beta, 'OH') + sub(C1, !beta, 'H');
    s += sub(C2, false, 'OH') + sub(C2, true, 'H', 20);
    s += sub(C3, true, 'OH', 20) + sub(C3, false, 'H');
    s += sub(C4, false, 'OH') + sub(C4, true, 'H');
    s += sub(C5, true, 'CH_2OH') + sub(C5, false, 'H', 16);
    if (o.numbers !== false) s += D.t(C1[0] + 10, C1[1] + 2, '1', { fs: 11, a: 'start', i: true }) + D.t(C4[0] - 10, C4[1] + 2, '4', { fs: 11, a: 'end', i: true });
    s += D.t(190, 258, beta ? 'β-glucose: OH on carbon 1 above the ring' : 'α-glucose: OH on carbon 1 below the ring', { fs: 12.5, b: true });
    return D.svg(w, h, beta ? 'beta glucose' : 'alpha glucose', s);
  };

  /* general amino acid; o.R = side chain text; o.circle = true draws a ring around the common part */
  D.aminoAcid = function (o) {
    o = o || {}; const w = 380, h = 200;
    let s = D.t(80, 100, 'H_2N', { fs: 16 }) + D.line(102, 100, 170, 100, { w: 2 }) + D.t(185, 100, 'C', { fs: 18, b: true }) + D.line(200, 100, 262, 100, { w: 2 }) + D.t(290, 100, 'COOH', { fs: 16 });
    s += D.line(185, 88, 185, 52, { w: 2 }) + D.t(185, 40, o.R || 'R', { fs: 16, b: true }) + D.line(185, 112, 185, 148, { w: 2 }) + D.t(185, 162, 'H', { fs: 16 });
    if (o.labels) s += D.t(80, 128, 'amine group', { fs: 12 }) + D.t(300, 128, 'carboxyl group', { fs: 12 }) + D.t(250, 40, '← side chain (R)', { fs: 12, a: 'start' });
    if (o.circle) s += `<ellipse cx="185" cy="118" rx="140" ry="36" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="6 4"/>`;
    return D.svg(w, h, 'Amino acid', s);
  };

  /* fluid mosaic membrane: o.channel, o.carrier, o.glyco, o.chol, o.arrows:[{x, dir:'in'|'out', text}] */
  D.membrane = function (o) {
    o = o || {}; const w = 640, h = 270, top = 95, n = 26;
    let s = '';
    const head = (x, y) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="7.5" fill="${PAPER ? '#fff' : C.amber}" fill-opacity="${PAPER ? 1 : 0.45}" stroke="${sc(C.amber)}" stroke-width="1.3"/>`;
    const tails = (x, y, d) => `<path d="M${f1(x - 2.5)} ${f1(y)} q-3 ${f1(d * 12)} 0 ${f1(d * 30)} M${f1(x + 2.5)} ${f1(y)} q3 ${f1(d * 12)} 0 ${f1(d * 30)}" fill="none" stroke="${sc(C.amber)}" stroke-width="1.3"/>`;
    const skip = (x) => (o.channel && Math.abs(x - 250) < 34) || (o.carrier && Math.abs(x - 430) < 40);
    for (let i = 0; i < n; i++) {
      const x = 40 + i * 22; if (skip(x)) continue;
      s += tails(x, top + 7, 1) + head(x, top) + tails(x, top + 85, -1) + head(x, top + 92);
    }
    if (o.channel) s += D.rect(222, top - 22, 22, 136, C.blue, 0.3, '#d9d9d9', 9) + D.rect(256, top - 22, 22, 136, C.blue, 0.3, '#d9d9d9', 9);
    if (o.carrier) s += D.path(`M396 ${top - 18} C396 ${top - 40} 466 ${top - 40} 466 ${top - 18} L466 ${top + 110} C466 ${top + 128} 396 ${top + 128} 396 ${top + 110} Z`, C.violet, 0.3, '#d9d9d9') + `<path d="M420 ${top + 46} a12 12 0 0 1 22 0" fill="none" stroke="${sc(C.violet)}" stroke-width="2"/>`;
    if (o.glyco) s += D.ellipse(120, top + 46, 20, 56, C.teal, 0.3, '#e6e6e6') + `<path d="M120 ${top - 10} l-8 -14 m8 14 l9 -16 m-9 2 l0 -18" stroke="${sc(C.green)}" stroke-width="2" fill="none"/>`;
    if (o.chol) s += D.rect(560, top + 14, 9, 30, C.red, 0.4, '#bdbdbd', 3);
    s += D.t(14, top - 34, o.outside || 'outside cell', { fs: 12.5, a: 'start', i: true }) + D.t(14, top + 132, o.inside || 'cytoplasm', { fs: 12.5, a: 'start', i: true });
    (o.arrows || []).forEach(a => { s += a.dir === 'in' ? D.arrow(a.x, top - 50, a.x, top + 140, { w: 2.2 }) : D.arrow(a.x, top + 140, a.x, top - 50, { w: 2.2 }); if (a.text) s += D.t(a.x + 8, top - 58, a.text, { fs: 12.5, a: 'start', b: true }); });
    if (o.labels) s += labelSet([['glyco', 'glycoprotein', 124, top - 22, 150, 22], ['head', 'hydrophilic phosphate head', 326, top - 7, 340, 40], ['chol', 'cholesterol', 564, top + 30, 600, 40],
      ['tail', 'hydrophobic fatty-acid tails', 106, top + 45, 60, 255], ['channel', 'channel protein', 250, top + 110, 262, 255], ['carrier', 'carrier protein', 440, top + 110, 480, 255]], o);
    return D.svg(w, h, 'Fluid mosaic model of the cell membrane', s, { px: 120 });
  };

  /* myelinated neurone (motor) */
  D.neurone = function (o) {
    o = o || {}; const w = 680, h = 220, y = 110;
    let s = D.circle(90, y, 34, C.violet, 0.15, '#ffffff') + cellNucleus(90, y, 13).replace(/r="13"/, 'r="13"');
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; s += D.line(90 + Math.cos(a) * 34, y + Math.sin(a) * 34, 90 + Math.cos(a) * 62, y + Math.sin(a) * 58, { w: 2 }) + D.line(90 + Math.cos(a) * 52, y + Math.sin(a) * 49, 90 + Math.cos(a + 0.3) * 66, y + Math.sin(a + 0.3) * 62, { w: 1.4 }); }
    s += D.line(124, y, 600, y, { w: 3 });
    if (o.myelin !== false) for (let i = 0; i < 6; i++) s += D.rect(150 + i * 74, y - 13, 60, 26, C.amber, 0.35, '#e0e0e0', 12);
    for (let i = 0; i < 5; i++) { const a = -0.6 + i * 0.3; s += D.line(600, y, 600 + Math.cos(a) * 50, y + Math.sin(a) * 50, { w: 2 }) + D.circle(600 + Math.cos(a) * 54, y + Math.sin(a) * 54, 5, C.pink, 0.4, '#bdbdbd'); }
    s += D.arrow(200, 38, 400, 38, { w: 1.6 }) + D.t(300, 24, 'direction of impulse', { fs: 12 });
    if (o.labels !== false) s += labelSet([['dendrite', 'dendrites', 50, y - 40, 40, 30], ['body', 'cell body', 100, y + 30, 70, 195], ['axon', 'axon', 575, y, 575, 62],
      ['myelin', 'myelin sheath (Schwann cell)', 330, y + 13, 360, 195], ['node', 'node of Ranvier', 291, y, 250, 195], ['terminal', 'axon terminals', 645, y + 35, 650, 195]], o);
    return D.svg(w, h, 'Myelinated motor neurone', s, { px: 90 });
  };

  D.synapse = function (o) {
    o = o || {}; const w = 560, h = 330;
    let s = D.path('M90 20 L250 20 C320 20 360 60 360 120 C360 165 330 190 290 190 L130 190 C90 190 90 150 90 120 Z', C.blue, 0.1, '#f7f7f7');   // presynaptic knob
    s += D.path('M60 240 L380 240 L380 320 L60 320 Z', C.violet, 0.1, '#f7f7f7');
    for (let i = 0; i < 9; i++) s += D.circle(150 + (i % 3) * 50 + (i > 5 ? 20 : 0), 70 + Math.floor(i / 3) * 34, 12, C.pink, 0.28, '#ffffff') + `<circle cx="${150 + (i % 3) * 50 + (i > 5 ? 20 : 0)}" cy="${70 + Math.floor(i / 3) * 34}" r="2" />`.repeat(1);
    s += mito(310, 80, 22, 10, 60);
    for (let i = 0; i < 6; i++) s += `<circle cx="${160 + i * 26}" cy="${215 + (i % 2) * 8}" r="3" fill="${PAPER ? '#111' : C.pink}"/>`;   // neurotransmitter in cleft
    for (let i = 0; i < 5; i++) s += D.rect(150 + i * 40, 234, 16, 14, C.green, 0.45, '#9a9a9a', 3);        // receptors
    s += `<path d="M210 192 q8 12 18 0" fill="none" stroke="${sc(C.pink)}" stroke-width="2"/>`;              // exocytosis
    if (o.labels !== false) s += labelSet([['knob', 'presynaptic neurone', 90, 60, 20, 40], ['vesicle', 'synaptic vesicle (neurotransmitter)', 250, 104, 420, 60], ['mito', 'mitochondrion', 310, 80, 420, 110],
      ['cleft', 'synaptic cleft', 290, 215, 420, 215], ['receptor', 'receptor protein', 270, 240, 420, 260], ['post', 'postsynaptic neurone', 200, 290, 420, 300], ['ca', 'Ca²⁺ channels open → exocytosis', 219, 195, 30, 215]], o);
    return D.svg(w, h, 'Synapse', s, { px: 150 });
  };

  /* sarcomere: o.contracted */
  D.sarcomere = function (o) {
    o = o || {}; const w = 640, h = 230, c = !!o.contracted, half = c ? 150 : 200, mid = 320;
    let s = '';
    const zl = mid - half, zr = mid + half;
    s += D.line(zl, 40, zl, 170, { w: 3 }) + D.line(zr, 40, zr, 170, { w: 3 }) + D.line(mid, 50, mid, 160, { w: 1.4, dash: '4 3' });
    for (let r = 0; r < 4; r++) {
      const y = 60 + r * 30;
      s += D.line(zl, y, zl + (c ? 135 : 120), y, { col: C.blue, w: 2.5 }) + D.line(zr, y, zr - (c ? 135 : 120), y, { col: C.blue, w: 2.5 });
      if (r < 3) { const yy = y + 15; s += `<rect x="${mid - 90}" y="${yy - 4}" width="180" height="8" rx="3" fill="${PAPER ? '#555' : C.red}" fill-opacity="${PAPER ? 1 : 0.7}"/>`; for (let k = 0; k < 8; k++) s += D.line(mid - 84 + k * 12, yy - 4, mid - 88 + k * 12, yy - 9, { w: 1.1 }) + D.line(mid + 6 + k * 10, yy + 4, mid + 10 + k * 10, yy + 9, { w: 1.1 }); }
    }
    s += D.arrow(zl, 195, zr, 195, { both: true, w: 1.4 }) + D.t(mid, 212, 'sarcomere (Z line to Z line)' + (c ? ' – shorter when contracted' : ''), { fs: 12.5 });
    s += D.t(zl, 28, 'Z line', { fs: 12 }) + D.t(zr, 28, 'Z line', { fs: 12 }) + D.t(mid, 38, 'M line', { fs: 11.5 });
    if (o.letters) s += D.lab(zl + 40, 60, zl - 30, 60, o.letters[0] || 'P', { b: true, fs: 14 }) + D.lab(mid + 60, 75, mid + 60, 180, o.letters[1] || 'Q', { a: 'middle', b: true, fs: 14 });
    else s += D.t(c ? 120 : 70, 100, 'actin\n(thin)', { fs: 12, col: C.blue }) + D.t(mid, 175, 'myosin (thick) with heads', { fs: 12, col: C.red });
    return D.svg(w, h, c ? 'Contracted sarcomere' : 'Relaxed sarcomere', s);
  };

  /* lock-and-key enzyme sequence */
  D.lockKey = function () {
    const w = 660, h = 210;
    const enz = (x) => D.path(`M${x} 150 L${x} 80 C${x} 50 ${x + 30} 40 ${x + 50} 40 L${x + 60} 40 L${x + 60} 70 L${x + 90} 70 L${x + 90} 40 L${x + 100} 40 C${x + 120} 40 ${x + 150} 50 ${x + 150} 80 L${x + 150} 150 Z`, C.blue, 0.18, '#e6e6e6');
    let s = enz(20) + D.rect(80, 4, 30, 30, C.amber, 0.4, '#bdbdbd', 3) + D.arrow(95, 36, 95, 64, { w: 1.6 });
    s += D.t(95, 175, 'enzyme + substrate', { fs: 12.5 }) + D.arrow(180, 100, 225, 100, { w: 2 });
    s += enz(240) + D.rect(300, 40, 30, 30, C.amber, 0.4, '#bdbdbd', 3) + D.t(315, 175, 'enzyme–substrate complex', { fs: 12.5 }) + D.arrow(400, 100, 445, 100, { w: 2 });
    s += enz(460) + D.path('M512 8 L528 8 L528 30 L512 30 Z', C.amber, 0.4, '#bdbdbd') + D.path('M545 0 L560 0 L560 22 L545 22 Z', C.amber, 0.4, '#bdbdbd');
    s += D.t(535, 175, 'enzyme (unchanged) + products', { fs: 12.5 }) + D.t(95, 125, 'active site', { fs: 11.5 });
    return D.svg(w, h, 'Lock and key model', s);
  };

  /* ───────────────────────── chemistry ─────────────────────────
     D.mol({atoms:[[x,y,'C'],…], bonds:[[i,j,order|'w'|'h'|'d'],…], w, h, fs, hideC, lone:[[i, angleDeg],…], charges:[[i,'δ+']], label})
     order: 1,2,3; 'w' = wedge (towards viewer), 'h' = hashed (away), 'd' = dative arrow i→j.  Atoms with '' are skeletal vertices. */
  D.mol = function (m) {
    const w = m.w || 400, h = m.h || 220, fs = m.fs || 17;
    let s = '';
    const A = m.atoms;
    const shown = (a) => a[2] && !(m.hideC && a[2] === 'C');
    const trim = (a, d) => shown(a) ? Math.min(d * 0.45, fs * 0.62 + (a[2].replace(/_.|\^./g, '').length - 1) * fs * 0.28) : 0;
    (m.bonds || []).forEach(b => {
      const a = A[b[0]], c = A[b[1]];
      const dx = c[0] - a[0], dy = c[1] - a[1], d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d;
      const ta = trim(a, d), tc = trim(c, d);
      const x1 = a[0] + ux * ta, y1 = a[1] + uy * ta, x2 = c[0] - ux * tc, y2 = c[1] - uy * tc;
      const nx = -uy, ny = ux;
      if (b[2] === 'w') s += `<path d="M${f1(x1)} ${f1(y1)} L${f1(x2 + nx * 5)} ${f1(y2 + ny * 5)} L${f1(x2 - nx * 5)} ${f1(y2 - ny * 5)} Z" fill="currentColor"/>`;
      else if (b[2] === 'h') { for (let k = 1; k <= 6; k++) { const t = k / 6.5, hx = x1 + (x2 - x1) * t, hy = y1 + (y2 - y1) * t, ww = 5 * t; s += D.line(hx + nx * ww, hy + ny * ww, hx - nx * ww, hy - ny * ww, { w: 1.4 }); } }
      else if (b[2] === 'd') s += D.arrow(x1, y1, x2, y2, { w: 1.8 });
      else {
        const k = b[2] || 1;
        if (k === 1) s += D.line(x1, y1, x2, y2, { w: 1.9 });
        if (k === 2) s += D.line(x1 + nx * 3.4, y1 + ny * 3.4, x2 + nx * 3.4, y2 + ny * 3.4, { w: 1.8 }) + D.line(x1 - nx * 3.4, y1 - ny * 3.4, x2 - nx * 3.4, y2 - ny * 3.4, { w: 1.8 });
        if (k === 3) s += D.line(x1, y1, x2, y2, { w: 1.7 }) + D.line(x1 + nx * 5, y1 + ny * 5, x2 + nx * 5, y2 + ny * 5, { w: 1.7 }) + D.line(x1 - nx * 5, y1 - ny * 5, x2 - nx * 5, y2 - ny * 5, { w: 1.7 });
      }
    });
    A.forEach(a => { if (shown(a)) s += D.t(a[0], a[1], a[2], { fs }); });
    (m.lone || []).forEach(l => { const a = A[l[0]], ang = l[1] * Math.PI / 180, r = fs * 0.95, px = a[0] + Math.cos(ang) * r, py = a[1] + Math.sin(ang) * r, qx = -Math.sin(ang) * 4, qy = Math.cos(ang) * 4; s += `<circle cx="${f1(px + qx)}" cy="${f1(py + qy)}" r="2.1"/><circle cx="${f1(px - qx)}" cy="${f1(py - qy)}" r="2.1"/>`; });
    (m.charges || []).forEach(c => { const a = A[c[0]]; s += D.t(a[0] + (c[2] || 14), a[1] - (c[3] || 14), c[1], { fs: 12.5, i: true }); });
    (m.notes || []).forEach(n => { s += D.t(n[0], n[1], n[2], { fs: n[3] || 12.5, a: n[4] || 'middle', b: n[5] }); });
    if (m.extra) s += m.extra;
    return D.svg(w, h, m.label || 'Molecule', s);
  };
  /* straight-chain displayed formula helper: chain of n carbons, subs = {index: [up, down]} replacing H; double = carbon index with C=C to next */
  D.chain = function (n, o) {
    o = o || {}; const dx = 62, x0 = 70, y = (o.h || 190) / 2, atoms = [], bonds = [];
    for (let i = 0; i < n; i++) atoms.push([x0 + i * dx, y, 'C']);
    for (let i = 0; i < n - 1; i++) bonds.push([i, i + 1, (o.double === i) ? 2 : (o.triple === i ? 3 : 1)]);
    const add = (i, x, yy, el) => { atoms.push([x, yy, el]); bonds.push([i, atoms.length - 1, 1]); };
    /* subs[i] = [up, down, end] — a string replaces H in that slot; '' leaves the slot empty. Remaining valence is filled with H
       in the order end → up → down, so every carbon makes exactly four bonds. */
    const subs = o.subs || {};
    for (let i = 0; i < n; i++) {
      const sb = subs[i] || [];
      const order = (j) => (o.double === j ? 2 : o.triple === j ? 3 : 1);
      let free = 4 - (i > 0 ? order(i - 1) : 0) - (i < n - 1 ? order(i) : 0);
      const terminal = i === 0 || i === n - 1;
      const slots = terminal ? ['end', 'up', 'down'] : ['up', 'down'];
      const pos = { up: [x0 + i * dx, y - 52], down: [x0 + i * dx, y + 52], end: [i === 0 ? x0 - 56 : x0 + i * dx + 56, y] };
      const idx = { up: 0, down: 1, end: 2 };
      slots.forEach(k => {
        const v = sb[idx[k]];
        if (free <= 0) return;
        if (v === '') return;
        add(i, pos[k][0], pos[k][1], v !== undefined ? v : 'H'); free--;
      });
    }
    return D.mol({ atoms, bonds, w: o.w || (x0 * 2 + (n - 1) * dx + 30), h: o.h || 190, fs: o.fs || 16, label: o.label });
  };

  /* electrons in boxes: rows [['1s',2],['2s',2],['2p',4]] — fills by Hund's rule */
  D.boxes = function (rows, o) {
    o = o || {}; const bw = 34, w = o.w || 300, h = 40 + rows.length * 46;
    let s = '';
    rows.slice().reverse().forEach((r, i) => {
      const y = 22 + i * 46, sub = r[0], e = r[1], nb = { s: 1, p: 3, d: 5 }[sub.slice(-1)];
      s += D.t(40, y + 17, sub, { fs: 15, b: true, a: 'end' });
      const fillArr = new Array(nb).fill(0);
      for (let k = 0; k < e; k++) fillArr[k % nb]++;
      for (let b = 0; b < nb; b++) {
        const x = 56 + b * bw; s += `<rect x="${x}" y="${y}" width="${bw}" height="34" fill="${PAPER ? '#fff' : 'none'}" stroke="currentColor" stroke-width="1.6"/>`;
        if (fillArr[b] >= 1) s += D.arrow(x + (fillArr[b] === 2 ? 11 : 17), y + 29, x + (fillArr[b] === 2 ? 11 : 17), y + 5, { w: 1.8, head: 7 });
        if (fillArr[b] === 2) s += D.arrow(x + 23, y + 5, x + 23, y + 29, { w: 1.8, head: 7 });
      }
    });
    if (o.energy) s += D.arrow(w - 30, h - 16, w - 30, 14, { w: 1.6 }) + `<text x="${w - 14}" y="${h / 2}" font-size="12.5" text-anchor="middle" transform="rotate(-90 ${w - 14} ${h / 2})">energy</text>`;
    return D.svg(w, h, 'Electrons in boxes', s);
  };

  /* Maxwell–Boltzmann: curves [{T:1, name}], Ea position (in energy units 0..10) */
  D.maxwell = function (o) {
    // f(E) ∝ √E·e^(−E/T)/T^1.5 — same area under every curve; higher T → lower, broader peak shifted right
    o = o || {}; const curve = (T) => { const pts = []; for (let E = 0; E <= 10.001; E += 0.05) pts.push([E, 3.2 * Math.sqrt(E) * Math.exp(-E / T) / Math.pow(T, 1.5)]); return pts; };
    const series = (o.curves || [{ T: 1.4, name: '' }]).map((c, i) => ({ pts: curve(c.T), name: c.name, at: c.at, col: [C.blue, C.red][i] }));
    const vl = (o.Ea || []).map(e => [e[0], e[1] || '']);
    return D.graph({ w: o.w || 560, h: o.h || 320, x: [0, 10, 2], y: [0, 1.2, 0.3], noNums: true, grid: false, xl: 'energy', yl: 'number of molecules', series, vlines: vl, legend: o.legend, label: 'Maxwell–Boltzmann distribution', extra: o.extra });
  };

  /* reaction profile: o.exo (bool), o.cat (adds dashed lower hump), o.labels */
  D.profile = function (o) {
    o = o || {}; const exo = o.exo !== false;
    const r = exo ? 6 : 3, p = exo ? 3 : 6, peak = 10, pc = 8;
    const pts = [[0, r], [2, r], [3.2, r + 0.6], [5, peak], [6.8, p + 0.6], [8, p], [10, p]];
    const cat = [[0, r], [2, r], [3.3, r + 0.4], [5, pc], [6.7, p + 0.4], [8, p], [10, p]];
    const series = [{ pts, smooth: true, k: 0.16 }];
    if (o.cat) series.push({ pts: cat, smooth: true, k: 0.16, dash: '7 5', name: 'with catalyst', at: [4.15, 9.2, 'end'] });
    const extra = (X, Y) => {
      let s = D.t(X(1), Y(r) + (exo ? -12 : 14), o.rl || 'reactants', { fs: 12.5 }) + D.t(X(9), Y(p) + (exo ? 14 : -12), o.pl || 'products', { fs: 12.5 });
      if (o.labels !== false) {
        s += D.arrow(X(2.3), Y(r), X(2.3), Y(peak), { both: true, w: 1.4 }) + D.t(X(2.2), Y((r + peak) / 2), 'E_{a}', { fs: 13, a: 'end', i: true });
        s += D.line(X(2.3), Y(peak), X(5), Y(peak), { dash: '3 3', w: 1 });
        s += D.line(X(2), Y(r), X(9.7), Y(r), { dash: '3 3', w: 1 }) + D.arrow(X(9.6), Y(r), X(9.6), Y(p), { w: 1.4 }) + D.t(X(9.45), Y((r + p) / 2), exo ? 'ΔH (negative)' : 'ΔH (positive)', { fs: 12.5, a: 'end' });
      }
      return s;
    };
    return D.graph({ w: o.w || 560, h: o.h || 320, x: [0, 10, 2], y: [0, 12, 2], noNums: true, grid: false, xl: 'progress of reaction', yl: 'enthalpy', series, extra, label: exo ? 'Exothermic reaction profile' : 'Endothermic reaction profile' });
  };

  /* dot-and-cross: atoms [{x,y,sym, outer:n electrons not bonding (as lone pairs), cross:bool}], bonds [[i,j,order]] — outer shells only */
  D.dotCross = function (o) {
    const w = o.w || 420, h = o.h || 240, R = o.r || 46;
    let s = '';
    const A = o.atoms;
    A.forEach(a => { s += `<circle cx="${a.x}" cy="${a.y}" r="${a.r || R}" fill="${PAPER ? '#fff' : (a.col || C.blue)}" fill-opacity="${PAPER ? 0 : 0.08}" stroke="currentColor" stroke-width="1.5"/>` + D.t(a.x, a.y, a.sym, { fs: 18, b: true }); });
    const mark = (x, y, cross) => cross ? D.line(x - 4, y - 4, x + 4, y + 4, { w: 1.8 }) + D.line(x - 4, y + 4, x + 4, y - 4, { w: 1.8 }) : `<circle cx="${f1(x)}" cy="${f1(y)}" r="3.6"/>`;
    const used = A.map(() => []);
    (o.bonds || []).forEach(b => {
      const a = A[b[0]], c = A[b[1]], dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, nx = -uy, ny = ux;
      const mx = (a.x + c.x) / 2, my = (a.y + c.y) / 2, k = b[2] || 1;
      used[b[0]].push(Math.atan2(dy, dx)); used[b[1]].push(Math.atan2(-dy, -dx));
      for (let i = 0; i < k; i++) {
        const off = (i - (k - 1) / 2) * 13;
        s += mark(mx + nx * off - ux * 0, my + ny * off + 0, false).replace(/cx="([\d.]+)"/, (m0, v) => `cx="${f1(+v - nx * 0 - ux * 5)}"`).replace(/cy="([\d.]+)"/, (m0, v) => `cy="${f1(+v - uy * 5)}"`);
        s += mark(mx + nx * off + ux * 5, my + ny * off + uy * 5, true);
      }
    });
    A.forEach((a, i) => {
      const pairs = Math.floor((a.lone || 0) / 2), single = (a.lone || 0) % 2; const free = [];
      for (let k = 0; k < 8; k++) { const ang = -Math.PI / 2 + k * Math.PI / 4; if (used[i].every(u => Math.abs(Math.atan2(Math.sin(ang - u), Math.cos(ang - u))) > 0.7)) free.push(ang); }
      const pick = []; const step = free.length / Math.max(1, pairs + single);
      for (let k = 0; k < pairs + single; k++) pick.push(free[Math.floor(k * step)] != null ? free[Math.floor(k * step)] : -Math.PI / 2 + k);
      pick.forEach((ang, k) => {
        const rr = (a.r || R) - 1, px = a.x + Math.cos(ang) * rr, py = a.y + Math.sin(ang) * rr, qx = -Math.sin(ang) * 6, qy = Math.cos(ang) * 6;
        s += mark(px + qx, py + qy, !!a.cross) + (k < pairs ? mark(px - qx, py - qy, !!a.cross) : '');
      });
    });
    (o.notes || []).forEach(n => { s += D.t(n[0], n[1], n[2], { fs: n[3] || 12.5 }); });
    return D.svg(w, h, o.label || 'Dot-and-cross diagram', s);
  };
  /* ionic dot-and-cross: ions [{x,y,sym,charge,shells:n outer electrons, cross}] with square brackets */
  D.ionic = function (o) {
    const w = o.w || 460, h = o.h || 220, R = 44;
    let s = '';
    o.ions.forEach(io => {
      s += `<circle cx="${io.x}" cy="${io.y}" r="${R}" fill="none" stroke="currentColor" stroke-width="1.5"/>` + D.t(io.x, io.y, io.sym, { fs: 18, b: true });
      for (let k = 0; k < io.e; k++) { const ang = -Math.PI / 2 + Math.floor(k / 2) * Math.PI / 2 + (k % 2 ? 0.22 : -0.22); const x = io.x + Math.cos(ang) * R, y = io.y + Math.sin(ang) * R; s += (io.cross && !(io.gained && k >= io.e - io.gained)) || (!io.cross && io.gained && k >= io.e - io.gained) ? D.line(x - 4, y - 4, x + 4, y + 4, { w: 1.8 }) + D.line(x - 4, y + 4, x + 4, y - 4, { w: 1.8 }) : `<circle cx="${f1(x)}" cy="${f1(y)}" r="3.6"/>`; }
      s += `<path d="M${io.x - R - 8} ${io.y - R - 8} h-8 v${2 * R + 16} h8 M${io.x + R + 8} ${io.y - R - 8} h8 v${2 * R + 16} h-8" fill="none" stroke="currentColor" stroke-width="1.8"/>` + D.t(io.x + R + 26, io.y - R - 6, io.charge, { fs: 16, b: true });
    });
    return D.svg(w, h, o.label || 'Ionic bonding', s);
  };

  /* lattices: 'ionic' | 'metallic' | 'giant' (diamond-like) | 'simple' */
  D.lattice = function (kind, o) {
    o = o || {}; const w = 360, h = 260; let s = '';
    if (kind === 'ionic') { for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { const plus = (r + c) % 2 === 0; s += D.circle(50 + c * 52, 40 + r * 46, plus ? 14 : 20, plus ? C.blue : C.green, 0.3, plus ? '#ffffff' : '#cfcfcf') + D.t(50 + c * 52, 40 + r * 46, plus ? (o.plus || '+') : (o.minus || '−'), { fs: 13, b: true }); } }
    if (kind === 'metallic') { for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) s += D.circle(45 + c * 54, 45 + r * 56, 20, C.amber, 0.28, '#ffffff') + D.t(45 + c * 54, 45 + r * 56, o.ion || '+', { fs: 13, b: true }); for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) s += D.t(72 + c * 54, 73 + r * 56, 'e⁻', { fs: 11, i: true }); s += D.t(w / 2, h - 8, 'positive ions in a sea of delocalised electrons', { fs: 12 }); }
    if (kind === 'giant') { const pts = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) pts.push([45 + c * 54 + (r % 2) * 27, 40 + r * 54]); pts.forEach((p, i) => pts.forEach((q, j) => { if (j > i && Math.hypot(p[0] - q[0], p[1] - q[1]) < 62) s += D.line(p[0], p[1], q[0], q[1], { w: 1.8 }); })); pts.forEach(p => { s += D.circle(p[0], p[1], 10, C.slate, 0.4, '#bdbdbd'); }); s += D.t(w / 2, h - 8, 'every atom joined by strong covalent bonds', { fs: 12 }); }
    if (kind === 'simple') { for (let k = 0; k < 7; k++) { const x = 55 + (k % 4) * 80 + (k > 3 ? 40 : 0), y = 60 + Math.floor(k / 4) * 100, a = (k * 37) % 90; s += `<g transform="rotate(${a} ${x} ${y})">` + D.circle(x - 13, y, 14, C.blue, 0.25, '#fff') + D.circle(x + 13, y, 14, C.blue, 0.25, '#fff') + '</g>'; } s += D.t(w / 2, h - 8, 'strong bonds inside molecules, weak forces between', { fs: 12 }); }
    return D.svg(w, h, kind + ' structure', s);
  };

  /* sigma and pi orbitals of C=C */
  D.sigmaPi = function () {
    const w = 520, h = 230; let s = '';
    s += D.ellipse(230, 115, 70, 22, C.blue, 0.18, '#e6e6e6') + D.t(230, 115, 'σ', { fs: 18, b: true });
    s += D.ellipse(230, 58, 78, 22, C.red, 0.15, '#f2f2f2') + D.ellipse(230, 172, 78, 22, C.red, 0.15, '#f2f2f2') + D.t(230, 58, 'π', { fs: 18, b: true }) + D.t(230, 172, 'π', { fs: 18, b: true });
    s += D.t(150, 115, 'C', { fs: 20, b: true }) + D.t(310, 115, 'C', { fs: 20, b: true });
    s += D.t(340, 115, 'σ: head-on overlap\non the bond axis', { fs: 12, a: 'start' }) + D.t(320, 40, 'π: sideways overlap of\np orbitals, above and below', { fs: 12, a: 'start' });
    return D.svg(w, h, 'Sigma and pi bonds in C=C', s);
  };

  /* VSEPR shape cards: name → drawing */
  D.shape = function (name) {
    const T = (atoms, bonds, lone, note) => D.mol({ atoms, bonds, lone, w: 220, h: 190, fs: 15, notes: [[110, 178, note, 12]], label: name });
    switch (name) {
      case 'linear': return T([[110, 90, 'C'], [45, 90, 'O'], [175, 90, 'O']], [[0, 1, 2], [0, 2, 2]], [], 'linear · 180° (CO_2)');
      case 'trigonal planar': return T([[110, 95, 'B'], [110, 35, 'F'], [55, 128, 'F'], [165, 128, 'F']], [[0, 1], [0, 2], [0, 3]], [], 'trigonal planar · 120° (BF_3)');
      case 'tetrahedral': return T([[110, 95, 'C'], [110, 32, 'H'], [50, 125, 'H'], [160, 145, 'H'], [170, 105, 'H']], [[0, 1], [0, 2], [0, 3, 'w'], [0, 4, 'h']], [], 'tetrahedral · 109.5° (CH_4)');
      case 'pyramidal': return T([[110, 95, 'N'], [50, 125, 'H'], [160, 145, 'H'], [170, 105, 'H']], [[0, 1], [0, 2, 'w'], [0, 3, 'h']], [[0, -90]], 'pyramidal · 107° (NH_3)');
      case 'non-linear': return T([[110, 90, 'O'], [55, 135, 'H'], [165, 135, 'H']], [[0, 1], [0, 2]], [[0, -45], [0, -135]], 'non-linear (bent) · 104.5° (H_2O)');
      case 'trigonal bipyramidal': return T([[110, 95, 'P'], [110, 25, 'Cl'], [110, 160, 'Cl'], [45, 100, 'Cl'], [165, 120, 'Cl'], [160, 70, 'Cl']], [[0, 1], [0, 2], [0, 3], [0, 4, 'w'], [0, 5, 'h']], [], 'trigonal bipyramidal · 90°, 120° (PCl_5)');
      case 'octahedral': return T([[110, 95, 'S'], [110, 25, 'F'], [110, 160, 'F'], [45, 95, 'F'], [175, 95, 'F'], [65, 130, 'F'], [155, 60, 'F']], [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5, 'w'], [0, 6, 'h']], [], 'octahedral · 90° (SF_6)');
    }
    return '';
  };

  /* ───────────────────────── physics ───────────────────────── */
  /* transverse wave with labels: o.lambda, o.amp, o.n (cycles), o.labels */
  D.wave = function (o) {
    o = o || {}; const w = o.w || 620, h = o.h || 250, mid = h / 2 + 10, A = o.A || 60, cyc = o.n || 2.5, x0 = 40, x1 = w - 120, L = (x1 - x0) / cyc;
    const pts = []; for (let x = x0; x <= x1 + 0.1; x += 2) pts.push([x, mid - A * Math.sin((x - x0) / L * 2 * Math.PI)]);
    let s = D.line(x0 - 10, mid, x1 + 10, mid, { dash: '4 4', w: 1.1 }) + `<path d="M${pts.map(p => f1(p[0]) + ' ' + f1(p[1])).join(' L')}" fill="none" stroke="${sc(C.blue)}" stroke-width="2.6"/>`;
    if (o.labels !== false) {
      const pk = x0 + L / 4, pk2 = pk + L, last = x0 + (cyc - 0.25) * L, ax = x1 + 30;
      s += D.arrow(pk, mid - A - 14, pk2, mid - A - 14, { both: true, w: 1.4 }) + D.t((pk + pk2) / 2, mid - A - 27, o.lt || 'wavelength λ', { fs: 13 });
      s += D.line(last, mid - A, ax + 8, mid - A, { dash: '3 3', w: 1 }) + D.arrow(ax, mid, ax, mid - A, { both: true, w: 1.4 }) + D.t(ax + 8, mid - A / 2, o.at || 'amplitude', { fs: 13, a: 'start' });
      s += D.t(x0 + L * 0.75, mid + A + 18, 'trough', { fs: 12 }) + D.t(pk - 4, mid - A - 46, 'crest (peak)', { fs: 12, a: 'end' });
    }
    if (o.axis) s += D.t(x1 + 8, mid + 16, o.axis, { fs: 12, a: 'end' });
    return D.svg(w, h, o.label || 'Transverse wave', s);
  };
  D.longWave = function (o) {
    // coil positions x = 30 + 8i + 10 sin(8πi/70): compressions where spacing is smallest (x ≈ 100, 240, 380, 520), rarefactions between (x ≈ 30, 170, 310, 450)
    o = o || {}; const w = 600, h = 190; let s = '';
    for (let i = 0; i < 70; i++) { const x = 30 + i * 8 + 10 * Math.sin(i / 70 * 2 * Math.PI * 4); s += D.line(x, 45, x, 115, { w: 1.3 }); }
    s += D.lab(100, 115, 100, 134, 'compression', { a: 'middle', fs: 12 }) + D.lab(170, 45, 170, 26, 'rarefaction', { a: 'middle', fs: 12 });
    if (o.labels !== false) s += D.line(240, 115, 240, 160, { dash: '3 3', w: 1 }) + D.line(380, 115, 380, 160, { dash: '3 3', w: 1 }) + D.arrow(240, 156, 380, 156, { both: true, w: 1.3 }) + D.t(310, 172, 'wavelength λ', { fs: 12 });
    s += D.arrow(430, 22, 570, 22, { w: 1.4 }) + D.t(500, 10, 'direction of wave travel', { fs: 11.5 }) + D.arrow(470, 150, 540, 150, { w: 1.4, both: true }) + D.t(505, 172, 'particles oscillate parallel', { fs: 11.5 });
    return D.svg(w, h, 'Longitudinal wave', s);
  };
  /* standing wave: kind 'string' | 'closed' | 'open'; m = harmonic number (string/open: 1,2,3; closed: 1,3,5) */
  D.standing = function (kind, m, o) {
    o = o || {}; const w = o.w || 560, h = o.h || 170, x0 = 50, x1 = w - 50, mid = h / 2, A = 42;
    let s = '';
    if (kind === 'string') s += D.line(x0, mid, x1, mid, { w: 0.8, dash: '3 4' }) + `<rect x="${x0 - 10}" y="${mid - 30}" width="10" height="60" fill="currentColor"/><rect x="${x1}" y="${mid - 30}" width="10" height="60" fill="currentColor"/>`;
    else s += D.line(x0, mid - A - 12, x1, mid - A - 12, { w: 2.4 }) + D.line(x0, mid + A + 12, x1, mid + A + 12, { w: 2.4 }) + (kind === 'closed' ? D.line(x1, mid - A - 12, x1, mid + A + 12, { w: 4 }) : '');
    if (o.blank) return D.svg(w, h, 'Pipe', s + (o.len ? D.arrow(x0, h - 10, x1, h - 10, { both: true, w: 1.2 }) + D.t((x0 + x1) / 2, h - 18, o.len, { fs: 12 }) : ''));
    const k = kind === 'closed' ? (m * Math.PI / 2) : (m * Math.PI);
    const env = (sign) => { const pts = []; for (let x = x0; x <= x1; x += 3) { const u = (x - x0) / (x1 - x0); const yv = kind === 'open' ? Math.cos(k * u) : kind === 'closed' ? Math.cos(k * u) : Math.sin(k * u); pts.push([x, mid - sign * A * yv]); } return 'M' + pts.map(p => f1(p[0]) + ' ' + f1(p[1])).join(' L'); };
    s += `<path d="${env(1)}" fill="none" stroke="${sc(C.blue)}" stroke-width="2.4"/><path d="${env(-1)}" fill="none" stroke="${sc(C.blue)}" stroke-width="2.4" stroke-dasharray="${PAPER ? '6 4' : ''}"/>`;
    if (o.nodes) { const N = [], AN = []; for (let x = x0; x <= x1 + 0.1; x += 1) { const u = (x - x0) / (x1 - x0); const yv = kind === 'string' ? Math.sin(k * u) : Math.cos(k * u); if (Math.abs(yv) < 0.012) N.push(x); if (Math.abs(Math.abs(yv) - 1) < 0.0004) AN.push(x); } const dd = (arr) => arr.filter((x, i) => i === 0 || x - arr[i - 1] > 6); dd(N).forEach(x => { s += D.t(x, mid + A + 30, 'N', { fs: 12, b: true }); }); dd(AN).forEach(x => { s += D.t(x, mid - A - 28, 'A', { fs: 12, b: true }); }); }
    if (o.len) s += D.arrow(x0, h - 6, x1, h - 6, { both: true, w: 1.2 }) + D.t((x0 + x1) / 2, h - 14, o.len, { fs: 12 });
    return D.svg(w, h, 'Standing wave', s);
  };

  /* optical fibre: o.cladding, o.rays, o.blank (only first ray for "complete" questions), o.markX */
  D.fibre = function (o) {
    o = o || {}; const w = 620, h = 230, t = 70, b = 160;
    let s = '';
    if (o.cladding !== false) s += D.rect(20, t - 22, 580, b - t + 44, C.slate, 0.1, '#e9e9e9', 0);
    s += D.rect(20, t, 580, b - t, C.sky, 0.15, '#ffffff', 0);
    const ray = [[30, 140], [100, t], [190, b], [280, t], [370, b], [460, t], [550, b]];
    if (o.blank) s += D.arrow(30, 140, 100, t, { w: 2.2 }) + D.t(100, t + 16, o.markX || 'X', { fs: 13, b: true });
    else { for (let k = 0; k < ray.length - 1; k++) s += D.arrow(ray[k][0], ray[k][1], ray[k + 1][0], ray[k + 1][1], { col: C.red, w: 2.2, head: k === ray.length - 2 || k === 0 ? 9 : 0.01 }); }
    if (o.labels !== false) {
      if (o.cladding !== false) s += D.t(310, 20, 'cladding (lower refractive index)', { fs: 12.5 }) + D.line(310, 28, 310, t - 11, { w: 1.1 });
      s += D.t(310, h - 14, o.core || 'core (higher refractive index)', { fs: 12.5 }) + D.line(310, h - 24, 325, b - 30, { w: 1.1 });
    }
    return D.svg(w, h, 'Optical fibre', s);
  };
  /* refraction at a boundary: n1 top medium name, n2 bottom; angles in degrees; o.tir draws total internal reflection */
  D.refraction = function (o) {
    o = o || {}; const w = 460, h = 320, cx = 230, cy = 160, r = 130;
    let s = D.rect(20, cy, 420, 140, C.sky, 0.14, '#efefef', 0) + D.line(20, cy, 440, cy, { w: 1.8 }) + D.line(cx, 20, cx, 300, { dash: '5 4', w: 1.2 }) + D.t(cx + 6, 28, 'normal', { fs: 12, a: 'start' });
    s += D.t(36, cy - 14, o.top || 'air', { fs: 13, a: 'start' }) + D.t(36, cy + 22, o.bottom || 'glass', { fs: 13, a: 'start' });
    const i = (o.i || 40) * Math.PI / 180, rr = (o.r || 25) * Math.PI / 180;
    if (o.fromBelow) {
      const ix = cx - Math.sin(i) * r, iy = cy + Math.cos(i) * r; s += D.arrow(ix, iy, cx, cy, { col: C.red, w: 2.2 });
      if (o.tir) s += D.arrow(cx, cy, cx + Math.sin(i) * r, cy + Math.cos(i) * r, { col: C.red, w: 2.2 });
      else s += D.arrow(cx, cy, cx + Math.sin(rr) * r, cy - Math.cos(rr) * r, { col: C.red, w: 2.2 });
    } else {
      const ix = cx - Math.sin(i) * r, iy = cy - Math.cos(i) * r; s += D.arrow(ix, iy, cx, cy, { col: C.red, w: 2.2 }) + D.arrow(cx, cy, cx + Math.sin(rr) * r, cy + Math.cos(rr) * r, { col: C.red, w: 2.2 });
    }
    if (o.angleLabels !== false) s += D.t(cx - 30, o.fromBelow ? cy + 50 : cy - 50, 'i', { fs: 14, i: true }) + D.t(cx + 26, o.fromBelow ? cy - 50 : cy + 54, o.tir ? '' : 'r', { fs: 14, i: true });
    return D.svg(w, h, 'Refraction at a boundary', s);
  };
  /* diffraction grating: source → grating → orders */
  D.grating = function () {
    const w = 640, h = 300, cy = 150; let s = '';
    s += D.rect(20, cy - 20, 60, 40, C.amber, 0.25, '#e6e6e6', 4) + D.t(50, cy + 36, 'gas lamp', { fs: 12 }) + D.line(80, cy, 230, cy, { w: 2 }) + D.line(230, 40, 230, 260, { w: 3, dash: '2 3' }) + D.t(230, 282, 'diffraction grating', { fs: 12 });
    s += D.line(520, 20, 520, 280, { w: 1.8 }) + D.t(520, 294, 'screen', { fs: 12 });
    [[0, 'zero order (n = 0)'], [-62, 'first order (n = 1)'], [62, 'first order (n = 1)'], [-124, 'second order (n = 2)'], [124, 'second order (n = 2)']].forEach(p => { s += D.line(230, cy, 520, cy + p[0], { w: 1.3 }) + `<circle cx="520" cy="${cy + p[0]}" r="3.5"/>` + D.t(530, cy + p[0], p[1], { fs: 11.5, a: 'start' }); });
    s += `<path d="M330 ${cy} A100 100 0 0 0 327.8 ${f1(cy - 20.9)}" fill="none" stroke="currentColor" stroke-width="1.3"/>` + D.t(345, cy - 11, 'θ', { fs: 14, i: true, a: 'start' });
    return D.svg(w, h, 'Diffraction grating', s);
  };
  /* line emission spectrum: lines [[nm, label]] from 400–700 nm */
  D.spectrum = function (lines, o) {
    o = o || {}; const w = 600, h = o.h || 120, x0 = 30, x1 = 570, X = (nm) => x0 + (nm - 400) / 300 * (x1 - x0);
    let s = `<rect x="${x0}" y="20" width="${x1 - x0}" height="50" fill="${PAPER ? '#fff' : '#0b1020'}" stroke="currentColor"/>`;
    const col = (nm) => nm < 450 ? '#7c3aed' : nm < 495 ? '#2563eb' : nm < 570 ? '#16a34a' : nm < 590 ? '#eab308' : nm < 620 ? '#f97316' : '#dc2626';
    lines.forEach(l => { s += `<rect x="${f1(X(l[0]) - 1.6)}" y="20" width="3.2" height="50" fill="${PAPER ? '#111' : col(l[0])}"/>` + (o.nums !== false ? D.t(X(l[0]), 84, String(l[0]), { fs: 10.5 }) : ''); });
    for (let nm = 400; nm <= 700; nm += 50) s += D.line(X(nm), 70, X(nm), 92 + (o.nums !== false ? 6 : 0), { w: 0.8 }) + D.t(X(nm), 106, nm + '', { fs: 10.5 });
    if (o.title) s += D.t(x0, 12, o.title, { fs: 12, a: 'start', b: true });
    return D.svg(w, h + 10, 'Line emission spectrum', s);
  };
  /* atomic energy levels with downward transitions */
  D.levels = function (o) {
    o = o || {}; const w = 460, h = 280, ys = [240, 150, 105, 80, 66], names = ['n = 1 (ground state)', 'n = 2', 'n = 3', 'n = 4', 'n = 5'];
    let s = '';
    ys.forEach((y, i) => { s += D.line(60, y, 330, y, { w: 2 }) + D.t(340, y, names[i], { fs: 12, a: 'start' }); });
    (o.jumps || [[2, 1], [3, 1], [1, 0]]).forEach((j, k) => { const x = 110 + k * 60; s += D.arrow(x, ys[j[0]], x, ys[j[1]], { col: [C.red, C.green, C.violet][k % 3], w: 2 }) + `<path d="M${x + 6} ${(ys[j[0]] + ys[j[1]]) / 2} q5 -6 10 0 t10 0 t10 0" fill="none" stroke="currentColor" stroke-width="1.4"/>`; });
    s += D.t(195, 268, 'electron drops a level → emits a photon, E = hf', { fs: 12 });
    return D.svg(w, h, 'Energy levels', s);
  };
  /* electromagnetic spectrum strip with communication uses */
  D.emSpectrum = function () {
    const w = 680, h = 150, names = ['radio', 'microwave', 'infrared', 'visible', 'UV', 'X-ray', 'gamma']; let s = '';
    names.forEach((n, i) => { s += D.rect(20 + i * 92, 42, 92, 40, [C.slate, C.blue, C.red, C.green, C.violet, C.sky, C.navy][i], 0.18, '#ffffff', 0) + D.t(66 + i * 92, 62, n, { fs: 12.5, b: true }); });
    s += D.arrow(20, 96, 664, 96, { w: 1.4 }) + D.t(342, 109, 'frequency and photon energy increase →', { fs: 11.5 }) + D.arrow(664, 122, 20, 122, { w: 1.4 }) + D.t(342, 136, '← wavelength increases · all travel at 3.00 × 10^8 m s^{−1} in a vacuum', { fs: 11.5 });
    s += D.t(66, 20, 'radio,\nTV', { fs: 11 }) + D.t(158, 20, 'mobile, Wi-Fi,\nBluetooth, GPS', { fs: 11 }) + D.t(250, 20, 'remotes,\noptical fibre', { fs: 11 });
    return D.svg(w, h, 'Electromagnetic spectrum', s);
  };

  /* circuit symbols at (x,y) horizontal; returns {s, w} occupying width 60 */
  function sym(name, x, y, o) {
    o = o || {}; const L = (a, b, c, d, wd) => D.line(x + a, y + b, x + c, y + d, { w: wd || 1.8 });
    const circ = (t) => `<circle cx="${x + 30}" cy="${y}" r="15" fill="${PAPER ? '#fff' : 'none'}" stroke="currentColor" stroke-width="1.8"/>` + (t ? D.t(x + 30, y, t, { fs: 14, b: true }) : '');
    switch (name) {
      case 'wire': return L(0, 0, 60, 0);
      case 'cell': return L(0, 0, 26, 0) + L(26, -16, 26, 16, 2.2) + L(34, -9, 34, 9, 4) + L(34, 0, 60, 0);
      case 'battery': return L(0, 0, 16, 0) + L(16, -16, 16, 16, 2.2) + L(24, -9, 24, 9, 4) + `<line x1="${x + 26}" y1="${y}" x2="${x + 34}" y2="${y}" stroke="currentColor" stroke-dasharray="2 2"/>` + L(36, -16, 36, 16, 2.2) + L(44, -9, 44, 9, 4) + L(44, 0, 60, 0);
      case 'supply': return L(0, 0, 18, 0) + `<circle cx="${x + 22}" cy="${y}" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="${x + 38}" cy="${y}" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/>` + L(42, 0, 60, 0) + (o.variable ? D.arrow(x + 16, y + 14, x + 44, y - 14, { w: 1.4, head: 6 }) : '');
      case 'lamp': return L(0, 0, 15, 0) + circ() + L(19.4, -10.6, 40.6, 10.6) + L(19.4, 10.6, 40.6, -10.6) + L(45, 0, 60, 0);
      case 'resistor': return L(0, 0, 14, 0) + `<rect x="${x + 14}" y="${y - 8}" width="32" height="16" fill="${PAPER ? '#fff' : 'none'}" stroke="currentColor" stroke-width="1.8"/>` + L(46, 0, 60, 0);
      case 'varres': return sym('resistor', x, y) + D.arrow(x + 10, y + 16, x + 52, y - 16, { w: 1.4, head: 6 });
      case 'thermistor': return sym('resistor', x, y) + `<path d="M${x + 8} ${y + 16} l10 0 l26 -32" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
      case 'ldr': return sym('resistor', x, y) + `<circle cx="${x + 30}" cy="${y}" r="21" fill="none" stroke="currentColor" stroke-width="1.5"/>` + D.arrow(x + 4, y - 34, x + 18, y - 20, { w: 1.3, head: 6 }) + D.arrow(x + 16, y - 38, x + 28, y - 24, { w: 1.3, head: 6 });
      case 'diode': return L(0, 0, 20, 0) + `<path d="M${x + 20} ${y - 11} L${x + 38} ${y} L${x + 20} ${y + 11} Z" fill="${PAPER ? '#fff' : 'none'}" stroke="currentColor" stroke-width="1.8"/>` + L(38, -11, 38, 11, 2.2) + L(38, 0, 60, 0);
      case 'led': return sym('diode', x, y) + D.arrow(x + 30, y - 14, x + 40, y - 28, { w: 1.3, head: 6 }) + D.arrow(x + 38, y - 12, x + 48, y - 26, { w: 1.3, head: 6 });
      case 'photodiode': return sym('diode', x, y) + D.arrow(x + 12, y - 28, x + 22, y - 14, { w: 1.3, head: 6 }) + D.arrow(x + 22, y - 30, x + 32, y - 16, { w: 1.3, head: 6 });
      case 'switch': return L(0, 0, 18, 0) + `<circle cx="${x + 20}" cy="${y}" r="2.6"/><circle cx="${x + 42}" cy="${y}" r="2.6"/>` + L(20, 0, 40, -13) + L(42, 0, 60, 0);
      case 'ammeter': return L(0, 0, 15, 0) + circ('A') + L(45, 0, 60, 0);
      case 'voltmeter': return L(0, 0, 15, 0) + circ('V') + L(45, 0, 60, 0);
      case 'ohmmeter': return L(0, 0, 15, 0) + circ('Ω') + L(45, 0, 60, 0);
      case 'fuse': return L(0, 0, 14, 0) + `<rect x="${x + 14}" y="${y - 7}" width="32" height="14" fill="${PAPER ? '#fff' : 'none'}" stroke="currentColor" stroke-width="1.8"/>` + L(14, 0, 46, 0, 1.2) + L(46, 0, 60, 0);
    }
    return L(0, 0, 60, 0);
  }
  D.sym = sym;
  const rot90 = (svgStr, x, y) => `<g transform="rotate(90 ${x} ${y})">${svgStr}</g>`;
  /* series loop: top / bottom component lists (left→right), o.across = {name, over:index of top component} adds a parallel meter above it,
     o.leftSide / o.rightSide component on the vertical edges */
  D.circuit = function (o) {
    const w = o.w || 520, h = o.h || 300, x0 = 60, x1 = w - 60, yt = o.across ? 140 : 70, yb = h - 40;
    let s = '';
    const lay = (list, y) => { const n = list.length || 1, seg = (x1 - x0) / n; let out = ''; (list || []).forEach((c, i) => { const cx = x0 + seg * i + seg / 2 - 30; out += D.line(x0 + seg * i, y, cx, y) + sym(c, cx, y, o.opts && o.opts[c]) + D.line(cx + 60, y, x0 + seg * (i + 1), y); if (o.names && o.names[c]) out += D.t(cx + 30, y + 30, o.names[c], { fs: 12 }); }); if (!list.length) out += D.line(x0, y, x1, y); return { out, seg }; };
    const T = lay(o.top || [], yt), B = lay(o.bottom || [], yb);
    s += T.out + B.out;
    const vert = (x, c) => { if (!c) return D.line(x, yt, x, yb); const my = (yt + yb) / 2; return D.line(x, yt, x, my - 30) + rot90(sym(c, x - 30, my), x, my) + D.line(x, my + 30, x, yb); };
    s += vert(x0, o.leftSide) + vert(x1, o.rightSide);
    if (o.across) { const i = o.across.over, cx = x0 + T.seg * i + T.seg / 2; s += D.line(cx - 40, yt, cx - 40, yt - 70) + D.line(cx + 40, yt, cx + 40, yt - 70) + D.line(cx - 40, yt - 70, cx - 30, yt - 70) + sym(o.across.name, cx - 30, yt - 70) + D.line(cx + 30, yt - 70, cx + 40, yt - 70) + `<circle cx="${cx - 40}" cy="${yt}" r="3.4"/><circle cx="${cx + 40}" cy="${yt}" r="3.4"/>`; }
    return D.svg(w, h, o.label || 'Circuit', s);
  };
  /* table of circuit symbols with letters (for "which symbol" MCQs) */
  D.symbolRow = function (names, o) {
    o = o || {}; const w = names.length * 130 + 20, h = 90; let s = '';
    names.forEach((n, i) => { s += sym(n, 30 + i * 130 + 6, 40) + D.t(66 + i * 130, 80, o.letters === false ? ((o.names && o.names[i]) || n) : 'ABCD'[i], { fs: 14, b: true }); });
    return D.svg(w, h, 'Circuit symbols', s);
  };

  /* trolley on a ramp */
  D.ramp = function (o) {
    // runway from (40,80) down to (530,200): slope angle = atan(120/490) ≈ 13.8°
    o = o || {}; const w = 580, h = 240, xa = 40, ya = 80, xb = 530, yb = 200, ang = Math.atan2(yb - ya, xb - xa), deg = ang * 180 / Math.PI;
    const onRamp = (x) => ya + (x - xa) * Math.tan(ang);
    let s = D.line(10, yb, 570, yb, { w: 1.8 }) + D.line(xa, ya, xb, yb, { w: 3 }) + D.rect(10, ya, xa - 10, yb - ya, C.amber, 0.2, '#d9d9d9', 2) + D.t(25, yb + 16, o.box || 'block', { fs: 11.5 });
    const tx = 110, ty = onRamp(tx);
    s += `<g transform="translate(${f1(tx)} ${f1(ty)}) rotate(${f1(deg)})">` + D.rect(-34, -40, 72, 26, C.blue, 0.25, '#e6e6e6', 4) + `<circle cx="-20" cy="-8" r="7" fill="${PAPER ? '#fff' : 'none'}" stroke="currentColor" stroke-width="1.8"/><circle cx="24" cy="-8" r="7" fill="${PAPER ? '#fff' : 'none'}" stroke="currentColor" stroke-width="1.8"/>` + (o.card ? `<rect x="-6" y="-62" width="14" height="22" fill="${PAPER ? '#fff' : 'none'}" stroke="currentColor" stroke-width="1.5"/>` : '') + '</g>';
    s += D.t(tx - 4, ty - 70, o.t || (o.card ? 'trolley with card' : 'trolley'), { fs: 12.5 }) + D.t(330, yb + 18, 'runway', { fs: 12.5 });
    if (o.gates) [[250, 'light gate 1'], [420, 'light gate 2']].forEach(g => { const gy = onRamp(g[0]); s += D.line(g[0] - 14, onRamp(g[0] - 14), g[0] - 14, gy - 70, { w: 2.4 }) + D.line(g[0] + 14, onRamp(g[0] + 14), g[0] + 14, gy - 70, { w: 2.4 }) + D.line(g[0] - 14, gy - 70, g[0] + 14, gy - 70, { w: 2.4 }) + D.line(g[0] - 14, gy - 50, g[0] + 14, gy - 50, { dash: '3 2', w: 1, col: C.red }) + D.t(g[0], gy - 82, g[1], { fs: 11.5 }); });
    return D.svg(w, h, 'Trolley on a runway', s);
  };
  /* free-body: box with force arrows [[dir:'up|down|left|right', len, label]] */
  D.forces = function (arr, o) {
    o = o || {}; const w = 440, h = 300, cx = 220, cy = 150; let s = D.rect(cx - 50, cy - 35, 100, 70, C.blue, 0.18, '#e6e6e6', 6) + D.t(cx, cy, o.label || 'object', { fs: 13 });
    if (o.ground) s += D.line(40, cy + 35, 400, cy + 35, { w: 2 });
    arr.forEach(a => { const L = a[1]; const d = { up: [0, -1, 0, -35], down: [0, 1, 0, 35], left: [-1, 0, -50, 0], right: [1, 0, 50, 0] }[a[0]]; const sx = cx + d[2], sy = cy + d[3]; s += D.arrow(sx, sy, sx + d[0] * L, sy + d[1] * L, { col: C.red, w: 2.4 }) + D.t(sx + d[0] * (L + 16) + (d[0] ? 0 : 8), sy + d[1] * (L + 14), a[2], { fs: 12.5, a: d[0] ? (d[0] > 0 ? 'start' : 'end') : 'start' }); });
    return D.svg(w, h, 'Forces', s);
  };

  window.SciDraw = D;
})();
