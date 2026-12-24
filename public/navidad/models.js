// Modelos 3D armados con formas simples. Cada pieza estática se une en una sola malla con color por vértice.
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
let seed = 7; const rnd = (a = 1, b) => { seed = (seed * 16807) % 2147483647; const r = (seed - 1) / 2147483646; return b === undefined ? r * a : a + r * (b - a); };
const C = { navy: 0x1d3260, deep: 0x0f1d3d, gold: 0xd9ab4e, cream: 0xf5ecd9, red: 0xc3202c, white: 0xffffff, snow: 0xf1f6ff, skin: 0xe2a57e, black: 0x15151a, hair: 0x1c1512, brown: 0x8a5732, dark: 0x4a2c1a, green: 0x1f5a45 };
const MAT = {
  matte: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .62, metalness: 0 }),
  gold: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .24, metalness: 1 }),
};
const G = {
  ball: (r, w = 20, h = 14) => new THREE.SphereGeometry(r, w, h),
  cap: (r, a, w = 22) => new THREE.SphereGeometry(r, w, 12, 0, 6.2832, 0, a),
  cyl: (a, b, h, n = 16) => new THREE.CylinderGeometry(a, b, h, n),
  box: (x, y, z) => new THREE.BoxGeometry(x, y, z),
  pill: (r, l) => new THREE.CapsuleGeometry(r, l, 6, 14),
  ring: (R, r, a = 6.2832) => new THREE.TorusGeometry(R, r, 8, 28, a),
  tube: (pts, r, n = 16) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(...p))), n, r, 7),
  slab(pts, d, bevel = .03) { const s = new THREE.Shape(pts.map(p => new THREE.Vector2(...p))); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2 }); g.translate(0, 0, -d / 2); return g; },
};
class Kit {
  constructor() { this.parts = { matte: [], gold: [] }; }
  add(geo, color, p = [0, 0, 0], r = [0, 0, 0], s = 1, mat = 'matte') {
    const m = new THREE.Matrix4().compose(V(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), Array.isArray(s) ? V(...s) : V(s, s, s));
    this.parts[mat].push([geo, m, new THREE.Color(color)]); return this;
  }
  metal(geo, p, r, s) { return this.add(geo, C.gold, p, r, s, 'gold'); }
  geo(list) {
    const P = [], N = [], K = [];
    for (const [g0, m, c] of list) {
      const g = (g0.index ? g0.toNonIndexed() : g0.clone()).applyMatrix4(m), a = g.attributes.position.array, n = g.attributes.normal.array;
      const flip = m.determinant() < 0;
      for (let i = 0; i < a.length; i += 9) for (const j of flip ? [0, 6, 3] : [0, 3, 6]) { P.push(a[i + j], a[i + j + 1], a[i + j + 2]); N.push(n[i + j], n[i + j + 1], n[i + j + 2]); K.push(c.r, c.g, c.b); }
    }
    const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); o.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); return o;
  }
  build() { const g = new THREE.Group(); for (const k in this.parts) if (this.parts[k].length) g.add(new THREE.Mesh(this.geo(this.parts[k]), MAT[k])); return g; }
}
const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.18, 'rgba(255,255,255,.55)'); g.addColorStop(.5, 'rgba(255,255,255,.13)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
const glow = (color, size, op = 1) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: op })); s.scale.setScalar(size); return s; };
const loadTex = src => { const t = new THREE.TextureLoader().load(src); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

function makeReindeer(lead) {
  const k = new Kit(), b = C.brown;
  k.add(G.pill(.25, .5), b, [0, .78, 0], [Math.PI / 2, 0, 0]).add(G.ball(.2), 0xe0bd93, [0, .68, .16], [0, 0, 0], [1, .9, 1.7]);
  k.add(G.cyl(.11, .17, .5), b, [0, 1.08, .43], [.5, 0, 0]).add(G.ball(.21), b, [0, 1.38, .6], [0, 0, 0], [.92, 1, 1.05]);
  k.add(G.pill(.115, .13), 0xc89468, [0, 1.31, .82], [Math.PI / 2, 0, 0]);
  k.add(G.ball(lead ? .1 : .062), lead ? 0xff2a2a : C.black, [0, 1.36, 1.0]);
  k.add(G.ball(.09), 0xf4e6cf, [0, .92, -.52], [0, 0, 0], [1, 1.2, .8]);
  for (const s of [-1, 1]) {
    k.add(G.ball(.05), C.white, [s * .125, 1.45, .74]).add(G.ball(.034), C.black, [s * .14, 1.455, .775]);
    k.add(G.ball(.1), b, [s * .27, 1.47, .5], [0, 0, s * .5], [1.2, .5, .5]);
    k.metal(G.tube([[s * .08, 1.55, .55], [s * .2, 1.78, .48], [s * .3, 1.95, .5], [s * .26, 2.14, .56]], .026));
    k.metal(G.tube([[s * .19, 1.76, .49], [s * .22, 1.86, .62], [s * .2, 1.98, .7]], .02, 8)).metal(G.tube([[s * .28, 1.92, .5], [s * .4, 2, .46], [s * .46, 2.12, .48]], .02, 8));
  }
  k.add(G.ring(.18, .045), C.red, [0, 1.05, .43], [Math.PI / 2 + .5, 0, 0]).metal(G.ball(.06), [0, .9, .62]);
  k.add(G.ring(.275, .035), C.red, [0, .78, -.05]);
  const g = k.build(), legs = [];
  const lk = new Kit().add(G.pill(.065, .26), b, [0, -.18, 0]).add(G.pill(.048, .24), 0x9b663d, [0, -.46, .02]).add(G.cyl(.05, .065, .09), C.black, [0, -.63, .02]), lg = lk.geo(lk.parts.matte);
  for (const [x, z] of [[-.13, .32], [.13, .32], [-.13, -.32], [.13, -.32]]) { const m = new THREE.Mesh(lg, MAT.matte); m.position.set(x, .66, z); g.add(m); legs.push(m); }
  if (lead) { const s = glow(0xff3b30, 1.1, .8); s.position.set(0, 1.36, 1.03); g.add(s); }
  return { g, legs };
}
const face = (k, y, skin) => { for (const s of [-1, 1]) k.add(G.ball(.05), C.white, [s * .125, y + .05, .3], [0, 0, 0], [1, 1.15, .6]).add(G.ball(.034), C.black, [s * .122, y + .05, .327], [0, 0, 0], [1, 1.2, .6]).add(G.ball(.012), C.white, [s * .122 + .012, y + .066, .349]).add(G.ball(.07), skin, [s * .335, y, 0], [0, 0, 0], [.6, 1, .8]); };
function makeSanta() {
  const g = new THREE.Group(), k = new Kit();
  k.add(G.ball(.44), C.red, [0, .42, 0], [0, 0, 0], [1, 1.05, .95]).add(G.ring(.425, .055), C.black, [0, .36, 0], [Math.PI / 2, 0, 0]).metal(G.box(.16, .13, .05), [0, .36, .45]);
  k.add(G.ring(.25, .085), C.white, [0, .79, .02], [Math.PI / 2, 0, 0]);
  const h = new Kit(); h.add(G.ball(.34), 0xf0bb98, [0, 0, 0]); face(h, 0, 0xf0bb98);
  h.add(G.ball(.066), 0xe58b72, [0, -.02, .35]);
  for (const s of [-1, 1]) h.add(G.ball(.06), 0xf09a86, [s * .2, -.05, .27], [0, 0, 0], [1, .8, .5]).add(G.ball(.1), C.white, [s * .085, -.1, .33], [0, 0, s * -.35], [1.25, .55, .6]).add(G.pill(.018, .06), C.white, [s * .125, .15, .315], [0, 0, 1.57 + s * .2]);
  for (const [x, y, z, r] of [[0, -.3, .2, .2], [-.17, -.22, .18, .16], [.17, -.22, .18, .16], [-.28, -.07, .1, .12], [.28, -.07, .1, .12], [0, -.45, .22, .13], [-.12, -.4, .2, .13], [.12, -.4, .2, .13]]) h.add(G.ball(r, 14, 10), C.white, [x, y, z]);
  h.add(G.ring(.31, .075), C.white, [0, .17, -.02], [Math.PI / 2 - .14, 0, 0]).add(G.cyl(.17, .315, .32), C.red, [0, .34, -.03], [-.14, 0, 0]).add(G.cyl(.05, .17, .28), C.red, [.06, .58, -.11], [-.35, 0, -.45]).add(G.ball(.09), C.white, [.17, .68, -.17]);
  const head = h.build(); head.position.set(0, 1.08, .04);
  const arm = s => { const a = new Kit().add(G.pill(.115, .26), C.red, [0, -.2, 0]).add(G.ring(.1, .045), C.white, [0, -.4, 0], [Math.PI / 2, 0, 0]).add(G.ball(.105), C.black, [0, -.5, 0]).build(); a.position.set(s * .38, .68, .04); return a; };
  const l = arm(-1), r = arm(1); g.add(k.build(), head, l, r); return { g, head, l, r };
}
function makeFran() {
  const g = new THREE.Group(), k = new Kit(), N = 0x22336b;
  for (const s of [-1, 1]) k.add(G.pill(.105, .3), N, [s * .13, .28, 0]).add(G.ball(.13), C.white, [s * .13, .05, .05], [0, 0, 0], [.85, .6, 1.4]).add(G.box(.03, .05, .1), 0x1d7a4c, [s * .235, .07, .04]);
  k.add(G.cyl(.2, .2, .56), 0x101014, [0, .78, .015], [0, 0, 0], [1.15, 1, .85]).add(G.ball(.21), 0x101014, [0, 1.05, .015], [0, 0, 0], [1.15, .6, .85]);
  // saco abierto
  const coat = new THREE.CylinderGeometry(.27, .29, .62, 24, 1, true, .42, 6.2832 - .84), inner = coat.clone(); inner.scale(-.97, 1, .97);
  k.add(coat, N, [0, .76, 0], [0, 0, 0], [1.1, 1, .86]).add(inner, 0x1a2850, [0, .76, 0], [0, 0, 0], [1.1, 1, .86]).add(G.cap(.285, 1.35), N, [0, 1.0, -.03], [-.32, 0, 0], [1.13, .62, .84]);
  for (const s of [-1, 1]) k.add(G.slab([[0, .2], [.075, .1], [.05, .02], [.01, -.26], [-.01, -.26]], .012, .008), 0x2c4182, [s * .135, .92, .222], [-.1, s * .42, 0], [s, 1, 1]);
  k.metal(G.box(.1, .07, .03), [0, .54, .2]).add(G.cyl(.1, .11, .14), C.skin, [0, 1.17, 0]);
  const h = new Kit(); h.add(G.ball(.33, 26, 18), C.skin, [0, 0, 0], [0, 0, 0], [.95, 1.06, .97]); face(h, .02, C.skin);
  h.add(G.ball(.05), 0xd8946c, [0, -.045, .34], [0, 0, 0], [.85, 1, .9]);
  // cabello peinado hacia atrás
  h.add(G.cap(.365, 1.42, 26), C.hair, [0, .045, -.05], [-.66, 0, 0], [.97, 1.08, 1]);
  for (let i = -3; i <= 3; i++) h.add(G.tube([[i * .07, .285 - i * i * .009, .195 - i * i * .007], [i * .08, .358 - i * i * .012, .09 - i * i * .004], [i * .088, .372 - i * i * .012, -.08], [i * .092, .27 - i * i * .008, -.29], [i * .085, .0, -.375]], .04, 16), i % 2 ? 0x33261f : C.hair);
  for (const [x, y, z] of [[-.23, -.12, -.24], [0, -.14, -.33], [.23, -.12, -.24], [-.12, -.2, -.3], [.12, -.2, -.3]]) h.add(G.ball(.12, 12, 9), C.hair, [x, y, z], [0, 0, 0], [1, 1.35, .8]);
  // barba y sonrisa
  const beard = new THREE.SphereGeometry(.338, 26, 12, -.25, 3.64, 1.86, .95);
  h.add(beard, C.hair, [0, .0, .012], [0, 0, 0], [.97, 1.12, 1.0]);
  for (const s of [-1, 1]) h.add(G.pill(.026, .085), C.hair, [s * .055, -.105, .335], [0, s * .2, 1.57 - s * .24]).add(G.box(.035, .16, .1), C.hair, [s * .312, -.04, .07], [0, 0, s * .06]).add(G.pill(.02, .085), C.hair, [s * .125, .155, .3], [0, s * .35, 1.57 - s * .12]);
  h.add(G.cap(.078, 1.57), C.white, [0, -.142, .318], [Math.PI, 0, 0], [1.2, .75, .5]);
  for (const s of [-1, 1]) h.add(G.ring(.092, .014), 0xaab4c4, [s * .125, .065, .348], [0, s * .22, 0], [1.08, .9, 1]).add(G.cyl(.011, .011, .3, 6), 0xaab4c4, [s * .28, .08, .2], [1.57, 0, s * -.28]);
  h.add(G.cyl(.012, .012, .06, 6), 0xaab4c4, [0, .08, .362], [0, 0, 1.57]);
  const head = h.build(); head.position.set(0, 1.46, .02); head.scale.setScalar(1.08);
  const arm = s => { const a = new Kit().add(G.pill(.085, .34), N, [0, -.2, 0]).add(G.ball(.085), C.skin, [0, -.47, 0]); if (s > 0) a.metal(G.ring(.075, .024), [0, -.4, 0], [Math.PI / 2, 0, 0]); const o = a.build(); o.position.set(s * .33, 1.0, 0); return o; };
  const l = arm(-1), r = arm(1); g.add(k.build(), head, l, r); return { g, head, l, r };
}
const GIFT = [[C.red, C.gold], [C.navy, C.gold], [C.cream, C.red], [0x1f6b4d, C.gold]];
function makeGift(i, s = .4) {
  const [a, b] = GIFT[i % 4], k = new Kit(), m = b === C.gold ? 'gold' : 'matte';
  k.add(G.box(s, s * .85, s), a).add(G.box(s * .2, s * .88, s * 1.03), b, [0, 0, 0], [0, 0, 0], 1, m).add(G.box(s * 1.03, s * .88, s * .2), b, [0, 0, 0], [0, 0, 0], 1, m);
  for (const q of [-1, 1]) k.add(G.ring(s * .16, s * .05), b, [q * s * .15, s * .54, 0], [0, .5, q * .5], 1, m); return k.build();
}
function makeSleigh(shield) {
  const g = new THREE.Group(), k = new Kit();
  const side = [[-1.15, .35], [-1.28, 1.3], [-1.1, 1.36], [-.92, 1.05], [-.5, .84], [.35, .78], [.8, .98], [1.08, 1.4], [1.25, 1.36], [1.2, .85], [.95, .4], [.6, .22], [-.8, .22]];
  const sm = p => new THREE.CatmullRomCurve3(p.map(q => V(q[0], q[1], 0)), true, 'centripetal').getPoints(70).map(v => [v.x, v.y]);
  const S = sm(side);
  for (const s of [-1, 1]) {
    k.add(G.slab(S, .07, .02), C.red, [s * .56, 0, 0], [0, -Math.PI / 2, 0]);
    k.metal(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(S.map(p => V(0, p[1], p[0])), true), 90, .035, 7, true), [s * .6, 0, 0]);
    k.metal(G.tube([[s * .5, 0, -1.35], [s * .5, -.03, -.5], [s * .5, -.03, .8], [s * .5, .08, 1.4], [s * .5, .42, 1.62], [s * .5, .62, 1.42], [s * .5, .5, 1.27]], .042, 50));
    for (const z of [-.75, .55]) k.metal(G.cyl(.028, .028, .32), [s * .5, .12, z]);
    const e = new THREE.Mesh(new THREE.PlaneGeometry(.44, .57), new THREE.MeshStandardMaterial({ map: shield, transparent: true, roughness: .4 })); e.position.set(s * .628, .55, .02); e.rotation.y = s * Math.PI / 2; g.add(e);
  }
  k.add(G.box(1.08, .1, 2), C.deep, [0, .3, -.05]).add(G.box(1.08, .75, .1), C.red, [0, .75, -1.13], [-.1, 0, 0]).add(G.box(1.08, .5, .1), C.red, [0, .62, .98], [.42, 0, 0]);
  k.add(G.box(1.0, .3, .5), 0x7a1220, [0, .5, .25]).add(G.ball(.5), 0x6e4a2c, [0, .85, -.62], [0, 0, 0], [1, .95, .8]);
  g.add(k.build());
  [[-.3, 1.36, -.72, .3], [.28, 1.34, -.86, .27], [0, 1.42, -.92, .24]].forEach(([x, y, z, s], i) => { const p = makeGift(i + 1, s); p.position.set(x, y, z); p.rotation.set(.3 * i, i, .2); g.add(p); });
  return g;
}
function makeHouse(i) {
  const g = new THREE.Group(), k = new Kit(), w = 1.3, d = 1.15, h = [.95, 1.2, .9, 1.3, 1, 1.15, .95][i], wall = [C.cream, 0xe9d9bd, 0xd9e2ee, C.cream, 0xecd2c0, C.cream, 0xe3e9f2][i], roof = [C.navy, 0x8e2430, C.navy, 0x274b45, C.navy, 0x8e2430, C.navy][i];
  k.add(G.box(w, h, d), wall, [0, h / 2, 0]).add(G.slab([[-w / 2, 0], [w / 2, 0], [0, .72]], d, 0), wall, [0, h, 0]);
  for (const s of [-1, 1]) k.add(G.box(1.08, .08, d + .28), roof, [s * .37, h + .33, 0], [0, 0, -s * .83]).add(G.box(1.0, .12, d + .34), C.snow, [s * .375, h + .42, 0], [0, 0, -s * .83]);
  k.add(G.ball(.12), C.snow, [0, h + .78, 0], [0, 0, 0], [1.2, .7, 5.9]).add(G.box(.2, .5, .2), 0x9c5a48, [.36, h + .66, -.25]).add(G.box(.26, .09, .26), C.snow, [.36, h + .94, -.25]);
  k.add(G.box(.34, .6, .06), i % 2 ? C.red : 0x2c5046, [0, .3, d / 2 + .01]).add(G.ring(.1, .035), C.green, [0, .42, d / 2 + .06]).metal(G.ball(.025), [.11, .27, d / 2 + .06]).add(G.box(.5, .07, .24), C.snow, [0, .03, d / 2 + .12]);
  k.add(G.ball(.4), C.snow, [-.7, -.03, .3], [0, 0, 0], [1, .45, 1.2]).add(G.ball(.4), C.snow, [.72, -.03, -.1], [0, 0, 0], [1, .5, 1.3]);
  const win = new Kit(), P = [[-.42, .5, d / 2 + .012, 0], [.42, .5, d / 2 + .012, 0], [w / 2 + .012, .52, -.2, 1], [w / 2 + .012, .52, .25, 1], [-w / 2 - .012, .52, -.2, 1], [-w / 2 - .012, .52, .25, 1]];
  for (const [x, y, z, r] of P) { win.add(G.box(.24, .3, .02), C.white, [x, y, z], [0, r * Math.PI / 2, 0]); for (const [a, b] of [[.3, .035], [.03, .34]]) for (const o of a > b ? [-.17, .17, 0] : [-.135, .135, 0]) k.add(G.box(a, b, .035), C.white, a > b ? [x, y + o, z] : (r ? [x, y, z + o] : [x + o, y, z]), [0, r * Math.PI / 2, 0]); }
  win.add(G.cyl(.13, .13, .02, 20), C.white, [0, h + .27, d / 2 + .012], [Math.PI / 2, 0, 0]);
  const wm = new THREE.MeshStandardMaterial({ color: 0x23304f, roughness: .3, emissive: 0xffa02e, emissiveIntensity: 0 });
  g.add(k.build(), new THREE.Mesh(win.geo(win.parts.matte), wm));
  // luces en el techo
  const bulbs = new THREE.InstancedMesh(G.ball(.045, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), 22), col = [0xff4438, 0xffc94d, 0x5fd6a2, 0x6db4ff].map(c => new THREE.Color(c)), M = new THREE.Matrix4();
  for (let n = 0; n < 22; n++) { const s = n < 11 ? -1 : 1, f = (n % 11) / 10; M.setPosition(s * (.76 - .74 * f), h - .06 + .76 * f, d / 2 + .19); bulbs.setMatrixAt(n, M); bulbs.setColorAt(n, col[n % 4]); }
  bulbs.visible = false; g.add(bulbs);
  const gl = glow(0xffb347, 4.6, 0); gl.position.set(0, .7, .7); g.add(gl);
  return { g, wm, bulbs, gl, h };
}
function makeOak() {                    // el roble dorado del escudo
  const g = new THREE.Group(), k = new Kit(), tips = [], bark = 0x4a5a86;
  const grow = (p, dir, len, r, n) => {
    const mid = p.clone().addScaledVector(dir, len * .5).add(V(rnd(-.08, .08), rnd(-.02, .06), rnd(-.08, .08)).multiplyScalar(len)), e = p.clone().addScaledVector(dir, len);
    k.add(G.tube([p.toArray(), mid.toArray(), e.toArray()], r, 5), bark);
    if (n < 3) for (let i = 0; i < 3; i++) tips.push(e.clone().add(V(rnd(-.3, .3), rnd(-.2, .3), rnd(-.3, .3))));
    if (!n) return; const c = n === 4 ? 5 : 3, o = rnd(6);
    for (let i = 0; i < c; i++) { const a = o + i / c * 6.283, s = n === 4 ? .95 : .75; grow(e, dir.clone().multiplyScalar(.72).add(V(Math.cos(a) * s, .22, Math.sin(a) * s)).normalize(), len * (n === 4 ? .62 : .72), r * .62, n - 1); }
  };
  grow(V(0, -.1, 0), V(0, 1, 0), 1.7, .24, 4);
  for (let i = 0; i < 9; i++) { const a = i * .698 + rnd(.3); k.add(G.tube([[Math.cos(a) * .12, .5, Math.sin(a) * .12], [Math.cos(a) * .4, .1, Math.sin(a) * .4], [Math.cos(a + .2) * .9, .05, Math.sin(a + .2) * .9], [Math.cos(a) * 1.35, -.1, Math.sin(a) * 1.35]], .085, 10), bark); }
  g.add(k.build());
  const sh = new THREE.Shape(); sh.moveTo(0, 0); const lobes = [[.09, .06], [.07, .12], [.15, .19], [.09, .25], [.14, .33], [.07, .38], [0, .5]];
  for (const [x, y] of lobes) sh.lineTo(x, y); for (const [x, y] of lobes.slice(0, -1).reverse()) sh.lineTo(-x, y);
  const lg = new THREE.ShapeGeometry(sh), p = lg.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, -Math.abs(p.getX(i)) * .5); lg.computeVertexNormals();
  const n = Math.min(tips.length * 2, 760), leaves = new THREE.InstancedMesh(lg, new THREE.MeshStandardMaterial({ color: 0xf0bd58, metalness: .75, roughness: .32, side: THREE.DoubleSide, emissive: 0xb36f12, emissiveIntensity: .35 }), n), L = [];
  for (let i = 0; i < n; i++) { const t = tips[(i * 7919) % tips.length].clone().add(V(rnd(-.22, .22), rnd(-.2, .22), rnd(-.22, .22))); L.push({ p: t, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd(-1.2, 1.2), rnd(6.28), rnd(-1.2, 1.2))), s: rnd(.65, 1.15), at: rnd(1), k: -1 }); }
  leaves.frustumCulled = false; g.add(leaves);
  const lights = []; for (let i = 0; i < 26; i++) { const s = glow([0xffe2a0, 0xff5a48, 0xffd36b, 0x8fd0ff][i % 4], .55, 0); s.position.copy(tips[(i * 37) % tips.length]); g.add(s); lights.push(s); }
  const st = []; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? .22 : .52; st.push([Math.cos(a) * r, Math.sin(a) * r]); }
  const star = new Kit().metal(G.slab(st, .08, .06)).build(); star.children[0].material = new THREE.MeshStandardMaterial({ color: 0xffd672, metalness: .6, roughness: .2, emissive: 0xffa928, emissiveIntensity: .8 });
  const sg = glow(0xffd27a, 4.5, .9); star.add(sg); star.position.y = 5.1; star.visible = false; g.add(star);
  const M = new THREE.Matrix4(), S = V();
  const setLeaves = f => { let ch = false; L.forEach((l, i) => { const v = Math.max(0, Math.min(1, (f * 1.12 - l.at) * 9)); if (v !== l.k) { l.k = v; ch = true; const e = v * (1 + Math.sin(v * 3.14) * .5) * l.s; leaves.setMatrixAt(i, M.compose(l.p, l.q, S.set(e, e, e))); } }); if (ch) leaves.instanceMatrix.needsUpdate = true; };
  setLeaves(0); return { g, setLeaves, lights, star };
}
function makePines(spots) {
  const k = new Kit(); k.add(G.cyl(.09, .12, .35, 8), C.dark, [0, .15, 0]);
  [[.62, .75, .62], [.5, .68, 1.02], [.36, .6, 1.42]].forEach(([r, h, y]) => k.add(new THREE.ConeGeometry(r, h, 11), 0x24604e, [0, y, 0]).add(new THREE.ConeGeometry(r * .72, h * .62, 11), C.snow, [0, y + h * .215, 0]));
  const im = new THREE.InstancedMesh(k.geo(k.parts.matte), MAT.matte, spots.length), M = new THREE.Matrix4(), q = new THREE.Quaternion();
  spots.forEach(([x, y, z, s], i) => im.setMatrixAt(i, M.compose(V(x, y, z), q.setFromEuler(new THREE.Euler(0, rnd(6), 0)), V(s, s * rnd(.9, 1.25), s)))); im.frustumCulled = false; return im;
}
function makeSnowman() {
  const k = new Kit(); k.add(G.ball(.36), C.snow, [0, .3, 0]).add(G.ball(.26), C.snow, [0, .78, 0]).add(G.ball(.2), C.snow, [0, 1.14, 0]).add(new THREE.ConeGeometry(.045, .22, 8), 0xf07c28, [0, 1.14, .28], [1.57, 0, 0]);
  for (const s of [-1, 1]) k.add(G.ball(.025), C.black, [s * .07, 1.2, .18]).add(G.tube([[s * .22, .85, 0], [s * .42, 1, 0], [s * .55, 1.15, .02]], .02, 6), C.dark);
  k.add(G.ring(.19, .055), C.red, [0, .98, 0], [1.57, 0, 0]).add(G.cyl(.24, .24, .03), C.deep, [0, 1.31, 0]).add(G.cyl(.15, .15, .24), C.deep, [0, 1.43, 0]).metal(G.cyl(.155, .155, .05), [0, 1.36, 0]); return k.build();
}
// Caja de regalo del inicio: la tapa va en su propio grupo para poder abrirse
function makeCaja(shield) {
  const g = new THREE.Group(), S = 2.3, H = 1.65, t = .07, k = new Kit(), R = 0xc3202c;
  for (const q of [-1, 1]) { k.add(G.box(S, H, t), R, [0, 0, q * (S - t) / 2]).add(G.box(t, H, S), R, [q * (S - t) / 2, 0, 0]);
    k.add(G.box(.42, H + .01, .03), 0xf0c566, [0, 0, q * (S / 2 + .005)]).add(G.box(.03, H + .01, .42), 0xf0c566, [q * (S / 2 + .005), 0, 0]); }
  k.add(G.box(S, t, S), R, [0, -H / 2, 0]);
  // copitos blancos en el papel
  for (const [f, q] of [[0, 1], [1, 1], [0, -1], [1, -1]]) for (let i = 0; i < 9; i++) { const a = (i % 3 - 1) * .68 + (i > 5 ? .1 : -.08), u = Math.abs(a) < .3 ? .42 : a, v = (Math.floor(i / 3) - 1) * .5; k.add(G.ball(.05, 8, 6), 0xffe9d2, f ? [q * S / 2, v, u] : [u, v, q * S / 2], [0, 0, 0], f ? [.25, 1, 1] : [1, 1, .25]); }
  g.add(k.build());
  const lid = new THREE.Group(), L = new Kit(), T = S + .2; L.add(G.box(T, .4, T), 0xd62a35).add(G.box(.44, .42, T + .03), 0xf0c566).add(G.box(T + .03, .42, .44), 0xf0c566);
  for (const [a, b] of [[.3, .55], [Math.PI - .3, .55], [Math.PI / 2, .5], [-Math.PI / 2, .5]]) L.metal(G.ring(.36, .085), [Math.cos(a) * .42, .5, Math.sin(a) * .42], [0, -a, b], [1.15, .8, 1.7]);
  L.metal(G.ball(.2), [0, .4, 0]).metal(G.tube([[.1, .3, .1], [.5, .3, .6], [.62, .24, 1.05]], .06)).metal(G.tube([[-.1, .3, .1], [-.55, .32, .5], [-.8, .24, .98]], .06));
  lid.add(L.build()); lid.position.y = H / 2 + .12; g.add(lid);
  const seal = new THREE.Group(), pts = []; for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283, r = .47 + Math.sin(a * 5) * .018 + Math.sin(a * 9 + 1) * .014; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
  seal.add(new Kit().add(G.slab(pts, .07, .04), C.cream).metal(G.ring(.42, .03), [0, 0, .06]).build());
  const im = new THREE.Mesh(new THREE.PlaneGeometry(.52, .68), new THREE.MeshStandardMaterial({ map: shield, transparent: true, roughness: .5 })); im.position.z = .09; seal.add(im); seal.position.set(0, -.12, S / 2 + .06); g.add(seal);
  const luz = new THREE.Mesh(new THREE.PlaneGeometry(S - .1, S - .1), new THREE.MeshBasicMaterial({ color: 0xffe3a0, transparent: true, opacity: 0 })); luz.rotation.x = -Math.PI / 2; luz.position.y = H / 2 - .25; g.add(luz);
  const rayo = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 1.05, 5, 28, 1, true), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { o: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform float o;void main(){float f=pow(1.-u.y,1.6)*(.65+.35*sin(u.x*75.));gl_FragColor=vec4(vec3(1.,.82,.45)*f*o,1.);}' })); rayo.position.y = H / 2 + 2.3; rayo.visible = false; g.add(rayo);
  return { g, lid, y0: lid.position.y, seal, luz, rayo };
}
function makeBase() {
  const g = new THREE.Group(), pr = [[0, 0], [11.4, 0], [11.9, -.5], [11.7, -1.1], [12.3, -1.7], [13.2, -4.2], [13.5, -5], [13.5, -5.7], [0, -5.7]].map(p => new THREE.Vector2(...p));
  g.add(new THREE.Mesh(new THREE.LatheGeometry(pr, 72), new THREE.MeshStandardMaterial({ color: 0x1b2f5c, roughness: .28, metalness: .15, side: THREE.DoubleSide })));
  const k = new Kit(); k.metal(new THREE.TorusGeometry(11.8, .28, 12, 90), [0, -.75, 0], [Math.PI / 2, 0, 0]).metal(new THREE.TorusGeometry(13.55, .3, 12, 90), [0, -5.35, 0], [Math.PI / 2, 0, 0]); g.add(k.build());
  const c = document.createElement('canvas'); c.width = 1024; c.height = 200; const x = c.getContext('2d');
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const draw = () => { x.clearRect(0, 0, 1024, 200); x.fillStyle = '#f0cd85'; x.textAlign = 'center'; x.font = "600 118px 'Crimson Pro',Georgia,serif"; x.fillText('Fran Morishita', 512, 100); x.font = "500 60px 'Crimson Pro',Georgia,serif"; x.fillText('Legacy Capital', 512, 172); t.needsUpdate = true; };
  draw(); document.fonts && document.fonts.load("600 118px 'Crimson Pro'").then(draw).catch(() => {});
  const cy = new THREE.Mesh(new THREE.CylinderGeometry(12.55, 13.3, 2.7, 40, 1, true, -.52, 1.04), new THREE.MeshBasicMaterial({ map: t, transparent: true })); cy.position.y = -3.1; g.add(cy);
  return g;
}
