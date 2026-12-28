// The AI glow: one full-screen pass (backdrop, halo, rays, screen-edge light) and the AI Helper's own orb.
import { ShaderMaterial, Mesh, PlaneGeometry, Vector2, Vector3, CanvasTexture } from 'three';
import { createOrb } from '../../refresh/vendor/prism-orb/vanilla.js';
const LIB = `
float h21(vec2 p){ p = fract(p * vec2(234.34, 435.35)); p += dot(p, p + 34.23); return fract(p.x * p.y); }
float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
vec3 pal(float t){ t = fract(t) * 4.; vec3 a = vec3(.36,.78,1.), b = vec3(.25,.42,1.), c = vec3(.52,.28,1.), d = vec3(.85,.27,.94);
  return t < 1. ? mix(a,b,t) : t < 2. ? mix(b,c,t-1.) : t < 3. ? mix(c,d,t-2.) : mix(d,a,t-3.); }`;
export function makeAura() {
  const m = new ShaderMaterial({
    depthTest: false, depthWrite: false,
    uniforms: { uBg: { value: new Vector3() }, uC: { value: new Vector2() }, uAsp: { value: 1 }, uR: { value: .5 }, uT: { value: 0 }, uGlow: { value: 0 }, uHole: { value: 0 }, uRays: { value: 0 }, uEdge: { value: 0 }, uFlash: { value: 0 }, uWave: { value: new Vector2() } },
    vertexShader: 'varying vec2 v; void main(){ v = position.xy; gl_Position = vec4(position.xy, 1., 1.); }',
    fragmentShader: LIB + `
varying vec2 v; uniform vec3 uBg; uniform vec2 uC, uWave; uniform float uAsp, uR, uT, uGlow, uHole, uRays, uEdge, uFlash;
void main(){
  vec2 q = (v - uC) * vec2(uAsp, 1.) / uR; float r = length(q); vec2 dir = q / max(r, .001); float a = atan(q.y, q.x) / 6.28318;
  float n = ns(dir * 1.7 + vec2(uT * .22, -uT * .17)), n2 = ns(dir * 6. + vec2(-uT * .3, uT * .24));
  float halo = exp(-max(r - .85, 0.) * 1.25 / (.55 + n)) * uGlow * mix(1., smoothstep(.35, 1.15, r), uHole);
  float rays = pow(n2, 3.) * exp(-max(r - 1., 0.) * .42) * smoothstep(.6, 1.1, r) * uRays;
  vec3 c = pal(a + uT * .05 + n * .25) * (halo + rays);
  vec2 ed = (1. - abs(v)) * vec2(uAsp, 1.); float en = ns(v * 2.2 + uT * .35);
  c += pal(atan(v.y, v.x) / 6.28318 + uT * .11) * (1. - (1. - exp(-ed.x * mix(16., 6., en))) * (1. - exp(-ed.y * mix(16., 6., en)))) * uEdge;
  float w = (r - uWave.x) * 4.; c += mix(vec3(.75,.9,1.), pal(a + uT * .1), .5) * exp(-w * w) * uWave.y;
  c += vec3(.78,.88,1.) * uFlash * exp(-r * .55);
  vec3 o = 1. - (1. - uBg) * (1. - clamp(c, 0., 1.));
  gl_FragColor = vec4(o + (h21(gl_FragCoord.xy * .37) - .5) / 128., 1.);
}` });
  const mesh = new Mesh(new PlaneGeometry(2, 2), m); mesh.frustumCulled = false; mesh.renderOrder = -10; return { mesh, u: m.uniforms };
}
/*! Orb: prism-orb, MIT License, Copyright (c) 2026 Tanmay Makode. Full notice: /refresh/vendor/prism-orb/LICENSE */
// The same orb as RA10's AI Helper and ProRevise's Ask AI (from ORB_PALETTES.chat and ORB_PARAMS in refresh/ra10-ai.js).
// The library draws it on its own small canvas; the scene shows that canvas on a card, so cubes can pass in front and behind.
const PALETTE = [{ l: .86, c: .11, h: 215 }, { l: .66, c: .19, h: 255 }, { l: .52, c: .24, h: 292 }];
// The AI Helper uses dispersion .55, whiteSpread .35 and grain .12: right for a small button, but grey and hazy at this size.
const PARAMS = { dispersion: .2, rim: .6, whiteSpread: 0, grain: .05, softness: .85, toneMap: .7 };
export function makeOrb(R) {
  const cv = document.createElement('canvas'), away = 'translateX(-9999px)';
  cv.style.cssText = 'position:fixed;left:0;top:0;width:360px;height:360px;opacity:0;pointer-events:none;z-index:-1;transform:' + away;
  document.body.appendChild(cv);
  const orb = createOrb(cv, { state: 'idle', palette: PALETTE, params: PARAMS, audio: 'simulated', field: 'noise', noise: 'simplex', motion: { thinking: 'orbit', speaking: 'bloom', listening: 'inflow' }, seed: 3 });
  cv.removeAttribute('role'); cv.removeAttribute('aria-label'); cv.setAttribute('aria-hidden', 'true');
  const tex = new CanvasTexture(cv); tex.premultiplyAlpha = true; tex.generateMipmaps = false; tex.minFilter = tex.magFilter;
  const m = new ShaderMaterial({
    transparent: true, depthWrite: false, premultipliedAlpha: true, uniforms: { uMap: { value: tex }, uA: { value: 0 } },
    vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'varying vec2 v; uniform sampler2D uMap; uniform float uA; void main(){ gl_FragColor = texture2D(uMap, v) * uA; }' });
  const mesh = new Mesh(new PlaneGeometry(R * 2 / .86, R * 2 / .86), m); mesh.renderOrder = 5; // the ball fills .86 of its canvas
  let state = 'idle', px = 0, rest = 0; const park = () => { cv.style.transform = away; };
  // Off screen the library stops drawing, so the orb costs nothing outside the opening.
  const run = (on, want) => {
    clearTimeout(rest); if (!on) return park();
    rest = setTimeout(park, 600); if (cv.style.transform) cv.style.transform = '';
    if (want !== state) { orb.set({ state: state = want }); cv.removeAttribute('aria-label'); }
    if (cv.width !== px) { px = cv.width; tex.dispose(); }
    tex.needsUpdate = true;
  };
  return { mesh, u: m.uniforms, run };
}
