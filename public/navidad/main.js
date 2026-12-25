{
const $ = id => document.getElementById(id), body = document.body, TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = t => t * t * (3 - 2 * t), damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---------- Textos por idioma (los de la página están en lib/carta-navidad.ts) ----------
const TX = document.documentElement.lang.startsWith('en') ? {
  regalo: n => n + ', you’ve got a gift', hola: n => 'Dear ' + n + ',', pausar: 'Pause the voice', leer: 'Listen to the letter',
  deseos: ['Health', 'Family', 'Laughter', 'Friendship', 'Love'], ultimo: 'Drop the last one!', otro: n => 'One more! ' + n + ' to go', listo: 'Done!',
  mensaje: ['Today I’m not writing about investments, or floor plans, or numbers.', 'Today I just want to say thank you.'],
} : {
  regalo: n => n + ', te llegó un regalo', hola: n => 'Hola, ' + n + ':', pausar: 'Pausar la voz', leer: 'Escuchar la carta',
  deseos: ['Salud', 'Familia', 'Risas', 'Amistad', 'Amor'], ultimo: '¡Suelta el último!', otro: n => '¡Otro! Faltan ' + n, listo: '¡Listo!',
  mensaje: ['Hoy no te escribo de inversiones, ni de planos, ni de números.', 'Hoy solo quiero darte las gracias.'],
};

// ---------- Nombre de quien recibe: /navidad/alberto (también ?para=Alberto o #Alberto) ----------
const greet = () => { let who = document.body.dataset.para || ''; if (!who) try { who = new URLSearchParams(location.search).get('para') || decodeURIComponent(location.hash.slice(1)); } catch (e) {}
  who = who.replace(/[-_+]+/g, ' ').replace(/[^\p{L}\p{M}\s.'’]/gu, '').trim().slice(0, 40).replace(/(^|\s)\p{Ll}/gu, m => m.toUpperCase());
  if (who) { $('hello').textContent = TX.regalo(who); $('dear').textContent = TX.hola(who); } };
greet(); addEventListener('hashchange', greet);
$('shield').src = SHIELD; $('photo').src = PHOTO;

let muted = false, state = ''; const setState = s => { state = s; body.classList.remove('s-intro', 's-warp', 's-fly', 's-finale', 's-globe'); body.classList.add('s-' + s); };
setState('intro');
// Carta: se abre con transición y la voz la lee, marcando el párrafo que va
let onLetter = () => {}; const lines = [...document.querySelectorAll('#letter article > p')].filter(p => !p.classList.contains('firm'));
const mark = i => lines.forEach((p, j) => p.classList.toggle('va', j === i));
const reading = on => { $('voz').textContent = on ? TX.pausar : TX.leer; $('voz').setAttribute('aria-pressed', on); if (!on) mark(-1); };
const readLetter = desde => { Sound.start(); reading(true); if (!Voz.leer(desde, i => { mark(i); if (i > 2) lines[i].scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); }, () => reading(false))) reading(false); };
$('voz').onclick = () => { if ($('voz').getAttribute('aria-pressed') === 'true') { Voz.stop(); reading(false); } else { if (muted) $('sound').onclick(); readLetter(null); } };
let opened = false, dicho = false;   // la primera vez sigue en "Gracias por tu confianza": lo anterior ya se dijo antes de la esfera
const openLetter = () => { if (body.classList.contains('reading')) return; body.classList.add('reading'); $('letter').inert = false; $('letter').scrollTop = 0; $('close').focus({ preventScroll: true }); Sound.start(); Sound.play('papel'); Sound.music('noche'); Sound.wind(.02); onLetter(); if (!muted && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) readLetter(opened || !dicho ? 0 : 2); opened = true; };
const closeLetter = () => { if (!body.classList.contains('reading')) return; body.classList.remove('reading'); $('letter').inert = true; Voz.stop(); reading(false); Sound.play('papel'); Sound.music('wish'); };
$('read').onclick = openLetter; $('close').onclick = closeLetter;
for (const e of ['touchend', 'click']) addEventListener(e, () => { if (state !== 'intro' || body.classList.contains('opened')) Sound.start(); }, { passive: true });
addEventListener('keydown', e => { if (e.key === 'Escape') closeLetter(); if ((e.key === ' ' || e.key === 'Enter') && e.target === body) tap(innerWidth / 2, innerHeight * .7); });
$('sound').onclick = () => { muted = !muted; Sound.start(); Sound.mute(muted); Voz.mute(muted); $('sound').setAttribute('aria-pressed', muted); };

// ---------- Escena ----------
let R; for (const o of [{ antialias: true, powerPreference: 'high-performance' }, {}]) if (!R) try { R = new THREE.WebGLRenderer({ canvas: $('scene'), ...o }); } catch (e) {}
// Sin gráficos 3D (aceleración apagada en el navegador): la simulación corre igual, con sus clics, música y voz,
// y la imagen sale de clips grabados de esta misma escena.
const peli = R ? null : (() => {
  const v = {}, sigue = { regalo: 'abre', abre: 'suelta1', suelta1: 'suelta2', suelta2: 'suelta3', suelta3: 'suelta4', suelta4: 'suelta5', suelta5: 'esfera', esfera: 'agita' }; let va = null, roto = false;
  const trae = k => { if (!k || v[k]) return v[k]; const e = v[k] = document.createElement('video'); e.muted = e.playsInline = true; e.setAttribute('muted', ''); e.setAttribute('playsinline', ''); e.preload = 'auto'; e.className = 'peli'; e.loop = k === 'regalo' || k === 'esfera'; e.src = '/navidad/video/' + k + '.mp4';
    e.onerror = () => { if (roto) return; roto = true; for (const x of Object.values(v)) x.remove(); setState('globe'); $('shake').textContent = ''; openLetter(); };   // ni 3D ni video: queda la carta
    if (k === 'suelta5' || k === 'agita') e.onended = () => { if (va === e) pon('esfera'); }; $('scene').before(e); return e; };
  const pon = k => { if (roto) return; const e = trae(k), antes = va; va = e; for (const x of Object.values(v)) x.style.zIndex = x === e ? 1 : 0; if (antes && antes !== e) setTimeout(() => { if (va !== antes) { antes.pause(); antes.classList.remove('va'); } }, 450);
    e.currentTime = 0; e.classList.add('va'); e.play().catch(() => {}); trae(sigue[k]); };
  return { pon, get lista() { return !va || va.readyState > 2 || va.ended; }, get roto() { return roto; } };
})();
if (peli) R = { domElement: $('scene'), setPixelRatio() {}, getPixelRatio: () => 1, setSize() {}, info: {} };
{
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.12;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(42, 1, .1, 400);
let W, H, portrait; const resize = () => { W = innerWidth; H = innerHeight; portrait = clamp((1.25 - W / H) / .7); R.setPixelRatio(Math.min(devicePixelRatio, 1.8)); R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); };
addEventListener('resize', resize); resize();

// reflejos para los dorados
{ const s = new THREE.Scene(), b = (c, i, sx, sy, p) => { const m = new THREE.Mesh(G.box(sx, sy, .1), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: 2 })); m.position.set(...p); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new THREE.Mesh(G.ball(20), new THREE.MeshBasicMaterial({ color: 0x26365f, side: 1 }))); b(0xffdf9f, 5, 9, 5, [2, 5, 13]); b(0xffe2b0, 9, 7, 4, [6, 9, 7]); b(0xa8c4ff, 5, 4, 9, [-11, 3, 2]); b(0xffb870, 5, 9, 2, [3, -6, 9]); b(0xffffff, 6, 3, 3, [0, 11, -7]);
  if (!peli) { const p = new THREE.PMREMGenerator(R); scene.environment = p.fromScene(s, .03).texture; p.dispose(); } }
scene.add(new THREE.HemisphereLight(0x7f9cf0, 0x3a3560, .42)); const sun = new THREE.DirectionalLight(0xcfdcff, 1.25); scene.add(sun, sun.target);
const rim = new THREE.DirectionalLight(0x7fa6ff, 1.1); rim.position.set(-8, 6, -10); scene.add(rim);

const sky = new THREE.Mesh(G.ball(180, 40, 30), new THREE.ShaderMaterial({ side: 1, depthWrite: false, uniforms: { t: { value: 0 }, a: { value: 1 } }, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec3 d;uniform float t,a;
  float h(vec3 p){return fract(sin(dot(p,vec3(12.98,78.23,37.71)))*43758.5);}
  void main(){vec3 v=normalize(d);float y=v.y;
    vec3 c=mix(vec3(.13,.20,.38),vec3(.030,.055,.135),smoothstep(-.05,.55,y));
    c=mix(c,vec3(.25,.42,.66),exp(-pow((y-.02)*5.,2.))*.62);
    if(y<0.)c=mix(c,vec3(.035,.065,.16),smoothstep(0.,-.35,y));
    float an=atan(v.z,v.x);float w=sin(an*3.+t*.12)+.6*sin(an*7.-t*.2);
    float b=exp(-pow((y-.42-w*.06)*7.,2.));float f=.6+.4*sin(an*46.+t*.9+w*3.);
    c+=a*b*f*mix(vec3(.05,.34,.30),vec3(.50,.36,.12),.5+.5*sin(an*2.+t*.1))*.85;
    vec3 g=floor(v*92.);float s=h(g);vec3 q=fract(v*92.)-.5;
    c+=step(.9935,s)*smoothstep(.36,.0,length(q))*(.55+.45*sin(t*2.+s*900.))*smoothstep(-.02,.2,y)*vec3(1.,.95,.85);
    gl_FragColor=vec4(c,1.);}` })); sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);

const shield = loadTex(SHIELD);
// ---------- Sobre ----------
const ABRE = 1.3, env = makeCaja(shield); env.g.position.set(0, 60, 0); scene.add(env.g); let envT = -1;

// ---------- Mundo ----------
const world = new THREE.Group(); scene.add(world);
const moon = new THREE.Group(); { const m = new THREE.Mesh(G.ball(5, 32, 24), new THREE.MeshBasicMaterial({ color: 0xfff1cf })); const g = glow(0xffdf9e, 40, .5); moon.add(m, g); moon.position.set(-60, 42, -95); scene.add(moon); }
const sea = new THREE.Mesh(new THREE.CircleGeometry(11.75, 72), new THREE.ShaderMaterial({ uniforms: { t: { value: 0 } }, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 p;uniform float t;void main(){float r=length(p);float w=sin(p.x*3.+t)+sin(p.y*4.1-t*1.3)+sin((p.x+p.y)*5.3+t*.8);vec3 c=mix(vec3(.13,.34,.50),vec3(.04,.11,.26),smoothstep(8.4,11.6,r));c+=smoothstep(1.9,2.9,w)*vec3(.8,.72,.5)*.5;c=mix(c,vec3(.85,.93,1.),smoothstep(.12,.0,abs(r-9.25-.12*sin(t*.9)-.12*w*.4))*.5);gl_FragColor=vec4(c,1.);}` })); sea.rotation.x = -Math.PI / 2; sea.position.y = -.85; world.add(sea);
const height = (x, z) => { const r = Math.hypot(x, z), hill = .62 * Math.exp(-r * r / 5), n = .11 * Math.sin(x * 1.3 + 1) * Math.cos(z * 1.1); return hill + n - (r > 8 ? ((r - 8) ** 2) * .75 : 0); };
{ const g = new THREE.CircleGeometry(9.35, 80, 0, TAU), P = [], I = [], rings = 26, seg = 80; for (let i = 0; i <= rings; i++) for (let j = 0; j < seg; j++) { const a = j / seg * TAU, r = 9.35 * i / rings * (1 + (i / rings) ** 6 * .035 * Math.sin(a * 5)); const x = Math.cos(a) * r, z = Math.sin(a) * r; P.push(x, height(x, z), z); }
  for (let i = 0; i < rings; i++) for (let j = 0; j < seg; j++) { const a = i * seg + j, b = i * seg + (j + 1) % seg; I.push(a, b, a + seg, b, b + seg, a + seg); }
  const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setIndex(I); q.computeVertexNormals(); world.add(new THREE.Mesh(q, new THREE.MeshStandardMaterial({ color: 0x9fb6e6, roughness: .85, side: 2 }))); }
const HR = 5.1, houses = Array.from({ length: 7 }, (_, i) => { const a = i / 7 * TAU + .2, h = makeHouse(i), r = HR + (i % 2 ? .35 : -.15), x = Math.cos(a) * r, z = Math.sin(a) * r; h.g.position.set(x, height(x, z) - .04, z); h.g.rotation.y = Math.PI / 2 - a + .12 * (i % 3 - 1); h.g.scale.setScalar(1.12); h.a = a; h.on = 0; h.taken = h.lit = false; world.add(h.g); return h; });
{ const sp = []; let g = 0; while (sp.length < 74 && g++ < 4000) { const a = rnd(TAU), r = rnd(2.6, 8.7), x = Math.cos(a) * r, z = Math.sin(a) * r; if (houses.some(h => { const dx = x - h.g.position.x, dz = z - h.g.position.z, da = Math.abs(Math.atan2(Math.sin(a - h.a), Math.cos(a - h.a))); return Math.hypot(dx, dz) < 1.35 || (r > HR && da < .2); }) || sp.some(s => Math.hypot(s[0] - x, s[2] - z) < .72)) continue; sp.push([x, height(x, z) - .05, z, r > 6.5 ? rnd(.55, .95) : rnd(.4, .68)]); } world.add(makePines(sp)); }
for (const [a, r, s] of [[.65, 6.9, .8], [3.3, 7.1, .95], [5.2, 6.8, .7]]) { const m = makeSnowman(); m.position.set(Math.cos(a) * r, height(Math.cos(a) * r, Math.sin(a) * r), Math.sin(a) * r); m.rotation.y = Math.PI / 2 - a; m.scale.setScalar(s); world.add(m); }
const oak = makeOak(); oak.g.position.y = height(0, 0) - .05; oak.g.scale.setScalar(.34); world.add(oak.g); let grow = 0, growTo = 0, blossom = 0;
const base = makeBase(); base.position.y = -.95; base.visible = false; world.add(base);
const glass = new THREE.Mesh(G.ball(12.5, 64, 48), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { o: { value: 0 } }, vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: `varying vec3 n,v;uniform float o;void main(){float f=pow(1.-abs(dot(n,v)),3.2);vec3 r=reflect(-v,n);float s=smoothstep(.988,.996,dot(r,normalize(vec3(-.75,.62,.2))))*.8;float arc=smoothstep(.02,.0,abs(length(n.xy-vec2(.05,.02))-.86))*smoothstep(.2,.9,-n.x+n.y*.4);gl_FragColor=vec4((vec3(.62,.78,1.)*f*.85+vec3(1.,.96,.88)*(s*.55+arc*.4))*o,1.);}` })); glass.position.y = 3.2; glass.visible = false; glass.renderOrder = 5; world.add(glass);

// ---------- Trineo ----------
const RAD = 8.1, ALT = 4.7, sleigh = new THREE.Group(), sl = makeSleigh(shield), santa = makeSanta(), fran = makeFran();
santa.g.position.set(0, .62, .3); fran.g.position.set(.06, .98, -.36); fran.g.scale.setScalar(.97); fran.g.rotation.y = .75; santa.g.rotation.y = .35; santa.head.rotation.y = .45; santa.g.scale.setScalar(1.02);
sleigh.add(sl, santa.g, fran.g); world.add(sleigh); const lamp = new THREE.PointLight(0xffcf96, 26, 9, 1.7); lamp.position.set(3, 2.4, 1.9); sleigh.add(lamp);
const deer = [[2.35, -.46], [2.35, .46], [3.85, -.46], [3.85, .46], [5.3, 0]].map(([z, x], i) => { const d = makeReindeer(i === 4); d.z = z; d.x = x; d.ph = i * 1.3; world.add(d.g); return d; });
const reinG = new THREE.BufferGeometry(); reinG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(48 * 3), 3)); const reins = new THREE.LineSegments(reinG, new THREE.LineBasicMaterial({ color: 0xe8bd62 })); reins.frustumCulled = false; world.add(reins);
let th = 2.5, omega = .16, roll = 0, rollT = -9, toss = -9;
const onPath = (a, lat, up, o) => { const r = RAD + lat; o.position.set(Math.cos(a) * r, ALT + up, Math.sin(a) * r); o.rotation.set(0, -a, 0, 'YXZ'); };

// ---------- Partículas ----------
const PN = 1500, pp = { p: new Float32Array(PN * 3), c: new Float32Array(PN * 3), s: new Float32Array(PN) }, ps = Array.from({ length: PN }, () => ({ l: 0 })); let pi = 0;
const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp.p, 3)); pg.setAttribute('color', new THREE.BufferAttribute(pp.c, 3)); pg.setAttribute('size', new THREE.BufferAttribute(pp.s, 1));
const ptMat = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { h: { value: 1 }, m: { value: glowTex } }, vertexShader: 'attribute float size;attribute vec3 color;varying vec3 c;uniform float h;void main(){vec4 p=modelViewMatrix*vec4(position,1.);c=color*smoothstep(.6,5.,-p.z);gl_PointSize=min(size*h/-p.z,h*.05);gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec3 c;uniform sampler2D m;void main(){gl_FragColor=vec4(c*pow(texture2D(m,gl_PointCoord).a,1.1)*2.,1.);}' });
const pts = new THREE.Points(pg, ptMat()); pts.frustumCulled = false; scene.add(pts);
const spark = (x, y, z, vx, vy, vz, col, size, life, grav = 1, drag = 1) => { const q = ps[pi = (pi + 1) % PN]; Object.assign(q, { x, y, z, vx, vy, vz, r: col.r, g: col.g, b: col.b, s: size, l: life, L: life, gr: grav, d: drag }); };
const PAL = [0xffcf6b, 0xffe9b8, 0xff5348, 0x6fe0b0, 0x8ab8ff].map(c => new THREE.Color(c));
const burst = (v, n, sp, size, life, pal = PAL, grav = 1.5, drag = 1.6) => { const one = pal[Math.floor(rnd(pal.length))]; for (let i = 0; i < n; i++) { const u = rnd(-1, 1), a = rnd(TAU), s = Math.sqrt(1 - u * u), k = sp * rnd(.75, 1.05); spark(v.x, v.y, v.z, Math.cos(a) * s * k, u * k, Math.sin(a) * s * k, i % 4 ? one : pal[i % pal.length], size * rnd(.6, 1.2), life * rnd(.6, 1.1), grav, drag); } };
// nieve
const SN = 620, sp0 = new Float32Array(SN * 3), sv = [], sg = new THREE.BufferGeometry(), GC = V(0, 3.2, 0), GR = 12.1;
for (let i = 0; i < SN; i++) { let v; do v = V(rnd(-GR, GR), rnd(-GR, GR), rnd(-GR, GR)); while (v.length() > GR || v.y < -4); sp0.set([v.x, v.y + 3.2, v.z], i * 3); sv.push({ x: 0, y: 0, z: 0, f: rnd(.35, .8), p: rnd(TAU) }); }
sg.setAttribute('position', new THREE.BufferAttribute(sp0, 3)); sg.setAttribute('color', new THREE.BufferAttribute(new Float32Array(SN * 3).fill(.72), 3)); sg.setAttribute('size', new THREE.BufferAttribute(new Float32Array(SN).map(() => rnd(.2, .42)), 1));
const snow = new THREE.Points(sg, ptMat()); snow.frustumCulled = false; world.add(snow); let swirl = 0;

// ---------- Túnel caleidoscópico ----------
const warp = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { t: { value: 0 }, a: { value: 0 }, r: { value: 1 } }, vertexShader: 'varying vec2 u;void main(){u=position.xy;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `varying vec2 u;uniform float t,a,r;
  float sd(vec2 p,float k){p=abs(p);return min(max(p.x*k,p.y),max(p.x,p.y*k));}
  void main(){vec2 p=u*vec2(min(r,1.),min(1./r,1.));float R=length(p)+1e-3,an=atan(p.y,p.x)+.5*sin(t*1.3+R*2.4);
    float s=6.28318/12.;an=abs(mod(an+t*.35,s)-s*.5);
    float z=.42/R+t*2.6;vec2 q=vec2(an*4.,z);
    float id=floor(z*1.5);float f=fract(z*1.5);
    float br=smoothstep(.075,.0,abs(an-.02-.2*abs(f-.5)))+smoothstep(.06,.0,abs(f-.5-.9*an))*.8;
    float dots=smoothstep(.16,.02,length(vec2((an-.17)*5.,f-.5)));
    vec3 pal[4];pal[0]=vec3(1.,.72,.28);pal[1]=vec3(.85,.12,.15);pal[2]=vec3(1.,.92,.74);pal[3]=vec3(.12,.62,.5);
    int k=int(mod(id,4.));vec3 A=k==0?pal[0]:k==1?pal[1]:k==2?pal[2]:pal[3];int m=int(mod(id+1.,4.));vec3 B=m==0?pal[0]:m==1?pal[1]:m==2?pal[2]:pal[3];
    vec3 bg=mix(vec3(.03,.07,.20),vec3(.09,.17,.40),.5+.5*sin(z*4.7+an*6.));
    vec3 c=bg+A*br*.95+B*dots*1.1;c*=smoothstep(.0,.34,R)*1.25;c+=vec3(1.,.86,.55)*exp(-R*7.)*1.7;
    gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.7)),a);}` })); warp.frustumCulled = false; warp.renderOrder = 50; warp.visible = false; scene.add(warp);

// ---------- Regalos ----------
const WISH = ['Salud', 'Familia', 'Risas', 'Amistad', 'Amor'], N = WISH.length, gifts = []; let lit = 0, taps = 0, idle = 0;
$('dots').innerHTML = WISH.map(() => '<i></i>').join('');
const flash = (o, ms = 700) => { const f = $('flash'); f.style.transition = 'none'; f.style.opacity = o; f.offsetWidth; f.style.transition = `opacity ${ms}ms`; f.style.opacity = 0; };
const say = w => { const e = $('wish'); e.textContent = w; e.className = ''; e.offsetWidth; e.className = 'pop'; };
const adiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
const libres = () => { const f = houses.filter(h => !h.taken); return f.length > houses.length - N ? f : []; };   // casas que faltan por encender
const drop = () => {
  toss = T; idle = 0; const free = libres(), h = free.sort((a, b) => Math.abs(adiff(a.a, th + .1)) - Math.abs(adiff(b.a, th + .1)))[0];
  if (peli && taps < N) peli.pon('suelta' + (taps + 1)); const m = makeGift(taps++, .52), from = fran.g.localToWorld(V(.3, 1.6, .2)); world.worldToLocal(from);
  let to; if (h) { h.taken = true; to = h.g.position.clone().add(V(0, h.h + .55, 0)); } else { const a = th + rnd(-.3, .2), r = rnd(2.5, 6.8); to = V(Math.cos(a) * r, .3, Math.sin(a) * r); }
  gifts.push({ m, from, to, t: 0, h, d: h ? .95 + from.distanceTo(to) * .035 : 1.1 }); m.position.copy(from); world.add(m); Sound.play('drop'); buzz(8);
};
const buzz = n => { try { navigator.vibrate && navigator.vibrate(n); } catch (e) {} };
const land = g => {
  const p = world.localToWorld(g.to.clone());
  if (!g.h) { burst(p, 46, 3.2, .3, 1.1); Sound.play('lit', Math.floor(rnd(7))); return; }
  g.h.lit = true; g.h.hit = T; burst(p, 110, 4.4, .36, 1.5); for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; spark(p.x, p.y, p.z, Math.cos(a) * 5, .4, Math.sin(a) * 5, PAL[1], .28, .8, 0, 2.4); }
  say(TX.deseos[lit]); $('dots').children[lit].className = 'lit'; Sound.play('lit', lit); Voz.frase(WISH[lit]); buzz([18, 30, 40]); lit++; Sound.layers(Math.ceil(lit * 7 / N)); growTo = lit / N; kick = .22;
  $('hintT').textContent = lit < N ? (lit === N - 1 ? TX.ultimo : TX.otro(N - lit)) : TX.listo; if (lit === N) $('hint').classList.add('ya');
  if (lit === N - 1) setTimeout2(() => { if (lit === N - 1 && !gifts.length) Voz.frase('ultimo'); }, 1.1);
  // con el último regalo se encienden también las casas que sobran
  if (lit === N) { houses.filter(h => !h.lit).forEach((h, i) => setTimeout2(() => { h.taken = h.lit = true; h.hit = T; burst(world.localToWorld(h.g.position.clone().add(V(0, h.h + .5, 0))), 70, 4, .34, 1.4); Sound.play('boom'); }, .35 + i * .3)); setTimeout2(startFinale, 1.6); }
};
const later = []; const setTimeout2 = (f, s) => later.push([T + s, f]);
let kick = 0, pulse = -1, fin = -1, nextFw = 0;
const startFinale = () => { setState('finale'); fin = 0; growTo = 1; base.visible = glass.visible = true; Sound.play('grow'); Sound.music('wish'); Sound.wind(.04); if (!calm) pulse = 0; flash(.5, 900); sph0(); $('wish').className = '';
  const m = (t, s) => setTimeout2(() => { $('mensaje').textContent = s; $('mensaje').className = s ? 'va' : ''; }, t);
  setTimeout2(() => { Voz.frase('gracias'); dicho = true; }, .8); m(.8, TX.mensaje[0]); m(.8 + Voz.corte - .15, ''); m(.8 + Voz.corte, TX.mensaje[1]); m(7, ''); };

// ---------- Cámara ----------
let T = 0, yaw = 0, yawV = 0, pitch = 0, yawT = 0; const cp = V(0, 60, 9), ct = V(0, 60, 0), a1 = V(), a2 = V(), tmp = V();
let S0 = { r: 10, a: 0, e: 0, t: V() }; const sph0 = () => { const d = cp.clone().sub(ct); S0 = { r: d.length(), a: Math.atan2(d.x, d.z), e: Math.asin(d.y / d.length()), t: ct.clone() }; S0.a = Math.atan2(Math.sin(S0.a), Math.cos(S0.a)); yaw = yawT = 0; pitch = 0; };
const flyCam = () => { const k = lerp(1, 1.38, portrait), Tn = a1.set(-Math.sin(th), 0, Math.cos(th)), Nn = a2.set(Math.cos(th), 0, Math.sin(th)), c = RAD * k; 
  ct.set(Math.cos(th) * RAD, ALT + 1.0 - portrait * 1.2, Math.sin(th) * RAD).addScaledVector(Tn, lerp(1.7, .5, portrait)).addScaledVector(Nn, -.9);
  const ang = lerp(.55, .78, portrait) + yaw * .5, dist = lerp(9.4, 13.2, portrait); cp.copy(ct).addScaledVector(Nn, Math.cos(ang) * dist).addScaledVector(Tn, Math.sin(ang) * dist); cp.y += 2.5 + pitch * 3; };

// ---------- Toques ----------
const start = () => { if (state !== 'intro' || envT >= 0) return; envT = 0; if (peli) peli.pon('abre'); Sound.start(); Sound.wind(.05); Sound.play('crack'); Voz.frase('hola'); buzz([25, 20, 60]); body.classList.add('opened'); setTimeout2(() => { const p = env.g.localToWorld(V(0, 1.1, 0)); for (let i = 0; i < 3; i++) burst(p, 110, 3 + i * 1.6, .17, 1.7, i === 1 ? PAL : [PAL[0], PAL[1], PAL[0]], 2.2, 1.1); flash(.45, 500); buzz([40, 20, 80]); }, .34); setTimeout2(() => { setState('warp'); Sound.play('warp'); }, ABRE); };
let tocada = false; const shake = () => { if (peli) peli.pon('agita'); tocada = true; swirl = 1; kick = .8; for (const v of sv) { v.x += rnd(-7, 7); v.y += rnd(1, 9); v.z += rnd(-7, 7); } Sound.play('swirl'); buzz([30, 20, 30, 20, 30]); for (let i = 0; i < 3; i++) setTimeout2(firework, .25 + i * .22); if (T - rollT > 2) rollT = T; };
const firework = () => { const a = rnd(TAU), r = rnd(1, 6); burst(world.localToWorld(V(Math.cos(a) * r, rnd(8.2, 11.6), Math.sin(a) * r)), 74, 4.3, fin > 3 ? .5 : .34, 1.7, PAL, 1.1, 1.5); Sound.play('boom'); };
$('hint').onclick = () => { if (state === 'fly') drop(); };
function tap(x, y) {
  if (state === 'intro') return start();
  if (state === 'globe') return shake();
  if (state !== 'fly') return;
  sleigh.getWorldPosition(tmp); tmp.y += 1; tmp.project(cam); const sx = (tmp.x * .5 + .5) * W, sy = (-tmp.y * .5 + .5) * H;
  if (Math.hypot(x - sx, y - sy) < Math.min(W, H) * .15 && T - rollT > 2.4) { rollT = T; bubble = T; Sound.play('ho'); }
  drop();
}
let bubble = -9, dn = null; const cv = $('scene');
cv.addEventListener('pointerdown', e => { dn = { x: e.clientX, y: e.clientY, m: 0 }; Sound.pause(false); });
addEventListener('pointermove', e => { if (!dn) return; const dx = e.clientX - dn.x, dy = e.clientY - dn.y; dn.m += Math.abs(dx) + Math.abs(dy); dn.x = e.clientX; dn.y = e.clientY; if (dn.m > 9) { yawT -= dx * .007; pitch = clamp(pitch + dy * .003, -.5, .6); } });
addEventListener('pointerup', e => { if (dn && dn.m < 12) tap(e.clientX, e.clientY); dn = null; }); addEventListener('pointercancel', () => dn = null);
document.addEventListener('visibilitychange', () => { if (document.hidden) { Voz.stop(); reading(false); } Sound.pause(document.hidden); });
onLetter = () => { flash(.55, 900); swirl = Math.max(swirl, .7); for (let i = 0; i < 2; i++) firework(); };

// ---------- Un paso de la simulación ----------
function step(dt) {
  T += dt; for (let i = later.length; i--;) if (later[i][0] <= T) later.splice(i, 1)[0][1]();
  sky.material.uniforms.t.value = sea.material.uniforms.t.value = T; yaw = damp(yaw, yawT, 8, dt); kick = Math.max(0, kick - dt * 1.1);
  if (state === 'fly') { yawT = damp(yawT, 0, .5, dt); pitch = damp(pitch, 0, .5, dt); }
  // sobre
  if (state === 'intro' || state === 'warp') {
    if (envT >= 0) envT += dt; const o = envT < 0 ? 0 : envT, fit = lerp(11.2, 13.2, portrait), pop = clamp((o - .32) / .75), dive = ease(clamp((o - ABRE + .25) / 1.1));
    // espera dando brinquitos; al tocarlo tiembla, se comprime y la tapa sale volando
    const c = T % 2.1, hop = envT < 0 ? Math.max(0, Math.sin(clamp(c / .5) * Math.PI)) : 0, tiembla = envT < 0 ? (c > .5 && c < .9 ? Math.sin(c * 60) * .035 * (.9 - c) * 2.5 : 0) : o < .34 ? Math.sin(o * 75) * .07 : 0, sq = envT < 0 ? 1 - .07 * Math.sin(clamp((c - .5) / .25) * Math.PI) : o < .34 ? 1 - o * .5 : 1 + .16 * Math.exp(-(o - .34) * 6) * Math.cos((o - .34) * 22);
    env.g.position.y = 60 - .5 + hop * .32; env.g.rotation.set(.34, .55 + Math.sin(T * .7) * .16 + yaw * .6, tiembla); env.g.scale.set(2 - sq, sq, 2 - sq);
    env.lid.position.set(0, env.y0 + pop * (5.2 - 2.4 * pop) + (envT < 0 ? hop * .07 : 0), -pop * 2.4); env.lid.rotation.set(-pop * 3.4, pop * 1.2, pop * .9);
    env.luz.material.opacity = clamp((o - .3) / .2); env.rayo.visible = o > .3; env.rayo.material.uniforms.o.value = clamp((o - .3) / .35) * .75;
    cp.set(0, 60 + dive * 3.6, lerp(fit, 1.5, dive)); ct.set(0, 60 + lerp(1.05, .1, portrait) * (1 - dive) - dive * .3, 0);
    if (o > .34 && o < ABRE + .4) for (let i = 0; i < 3; i++) { const a = rnd(TAU); spark(Math.cos(a) * .7, 60.3, Math.sin(a) * .7, rnd(-.9, .9), rnd(2.5, 5), rnd(-.9, .9), PAL[i], rnd(.1, .24), 1.2, 1, .6); }
    if (envT < 0 && Math.random() < dt * 14) { const a = rnd(TAU), r = rnd(1.5, 3); spark(Math.cos(a) * r, 60 + Math.sin(a) * r * .8, rnd(-1, 1), 0, .22, 0, PAL[i2++ % 2], .09, 2.2, 0, 0); }
    if (state === 'warp') { const w = o - ABRE, D = calm && !peli ? .9 : 2.9; warp.visible = true; warp.material.uniforms.a.value = clamp(w / .7); warp.material.uniforms.t.value = calm ? .4 : w * w * .24 + w * .35; warp.material.uniforms.r.value = W / H;
      if (w > D) { warp.visible = false; env.g.visible = false; flash(.95, 1300); setState('fly'); swirl = .5; Sound.play('vuela'); Sound.layers(0); Sound.music('jingle'); Sound.wind(.11); setTimeout2(() => { if (!taps) Voz.frase('toca'); }, .9); idle = 0; } }
  }
  // el caleidoscopio regresa un instante al pasar del vuelo a la esfera
  if (pulse >= 0) { pulse += dt; const q = pulse / 1.7; warp.visible = q < 1; warp.material.uniforms.a.value = Math.sin(Math.min(1, q) * Math.PI) * .9; warp.material.uniforms.t.value = 3 + pulse * 1.1; warp.material.uniforms.r.value = W / H; if (q >= 1) pulse = -1; }
  // trineo y renos
  const near = libres().some(h => Math.abs(adiff(h.a, th + .1)) < .6), goal = state === 'fly' ? (near || lit >= N ? .15 : .42) : .2; omega = damp(omega, goal, 1.6, dt); th += omega * dt;
  { const rp = clamp((T - rollT) / 1.15); roll = ease(rp) * TAU; onPath(th, 0, Math.sin(T * 1.7) * .12 + Math.sin(rp * Math.PI) * .9, sleigh); sleigh.rotation.z = roll + Math.sin(T * 1.1) * .05; sleigh.rotation.x = Math.sin(T * 1.7 + 1) * .05; }
  for (const d of deer) { const g = T * 8.5 + d.ph; onPath(th + d.z / RAD, d.x, .12 + Math.sin(T * 1.7 - d.z * .35) * .12 + Math.abs(Math.sin(g * .5)) * .13, d.g); d.g.rotation.x = Math.sin(g) * .06; d.legs.forEach((l, i) => l.rotation.x = Math.sin(g + (i < 2 ? 0 : 2.5) + (i % 2) * .5) * .75); }
  { const A = reinG.attributes.position; let n = 0; const seg = (a, b, sag) => { for (let i = 0; i < 4; i++) for (const f of [i / 4, (i + 1) / 4]) { A.setXYZ(n++, lerp(a.x, b.x, f), lerp(a.y, b.y, f) - Math.sin(f * 3.1416) * sag, lerp(a.z, b.z, f)); } }; sleigh.updateMatrix(); const P = (o, x, y, z) => { o.updateMatrix(); return V(x, y, z).applyMatrix4(o.matrix); };
    seg(P(sleigh, -.3, 1.2, .8), P(deer[0].g, 0, .95, .1), .12); seg(P(sleigh, .3, 1.2, .8), P(deer[1].g, 0, .95, .1), .12); seg(P(deer[0].g, 0, .95, .1), P(deer[2].g, 0, .95, .1), .08); seg(P(deer[1].g, 0, .95, .1), P(deer[3].g, 0, .95, .1), .08); seg(P(deer[2].g, 0, .95, .1), P(deer[4].g, 0, .9, 0), .08); seg(P(deer[3].g, 0, .95, .1), P(deer[4].g, 0, .9, 0), .08); A.needsUpdate = true; }
  santa.r.rotation.set(-2.5, 0, .5 + Math.sin(T * 6) * .32); santa.l.rotation.set(-1.1 + Math.sin(T * 4) * .08, 0, -.12); santa.head.rotation.z = Math.sin(T * 2.1) * .07;
  { const q = clamp((T - toss) / .55), s = Math.sin(q * Math.PI); fran.r.rotation.set(-.5 - s * 2.3, 0, .55 + s * .5); fran.l.rotation.set(-.3 + Math.sin(T * 3) * .12, 0, -.75 - s * 1.3); fran.g.position.y = .98 + s * .16 + Math.abs(Math.sin(T * 3.3)) * .03; fran.head.rotation.set(-.04, Math.sin(T * .8) * .14, Math.sin(T * 1.7) * .06); }
  if (state === 'fly' || state === 'finale' || state === 'globe') { const n = calm ? 1 : 2; for (let i = 0; i < n; i++) { const p = V(rnd(-.5, .5), .05, -1.4).applyMatrix4(sleigh.matrix); world.localToWorld(p); spark(p.x, p.y, p.z, rnd(-.25, .25), rnd(-.3, .1), rnd(-.25, .25), PAL[i % 2], rnd(.13, .3), rnd(.8, 1.9), .25, .6); } }
  // regalos
  if (state === 'fly') { idle += dt; if (idle > 7 && libres().length) drop(); }
  for (let i = gifts.length; i--;) { const g = gifts[i]; g.t += dt; const f = clamp(g.t / g.d); g.m.position.lerpVectors(g.from, g.to, f); g.m.position.y += Math.sin(f * Math.PI) * 1.25 - f * f * 0; g.m.rotation.set(g.t * 5, g.t * 4, 0); const p = world.localToWorld(g.m.position.clone()); spark(p.x, p.y, p.z, 0, .1, 0, PAL[i % 3], .3, .7, .2, .5); if (f >= 1) { world.remove(g.m); gifts.splice(i, 1); land(g); } }
  houses.forEach((h, i) => { if (h.lit) { h.on = damp(h.on, 1, 5, dt); const j = clamp((T - h.hit) / .7), e = 1 + Math.sin(j * Math.PI * 3) * (1 - j) * .16; h.g.scale.set(1.12 * (2 - e), 1.12 * e, 1.12 * (2 - e)); h.bulbs.visible = true; h.wm.color.setRGB(.9, .4, .08); } h.wm.emissiveIntensity = h.on * (1.5 + Math.sin(T * 3 + i) * .12); h.gl.material.opacity = h.on * .5; });
  // roble
  { grow = damp(grow, growTo, 2.6, dt); const s = lerp(.34, 1.0, grow) * (1 + kick * .05 * Math.sin(T * 24)); if (fin >= 0) blossom = clamp(blossom + dt / 2.4); oak.g.scale.setScalar(s * (1 + blossom * .06)); oak.setLeaves(Math.min(1, grow * .62 + blossom * .4)); oak.lights.forEach((l, i) => l.material.opacity = clamp(grow * 1.4 - i / 40) * (.55 + .45 * Math.sin(T * 3.2 + i * 1.7))); if (blossom > .55) { const k = clamp((blossom - .55) / .35); if (!oak.star.visible) { oak.star.visible = true; Sound.play('lit', 6); } oak.star.scale.setScalar(k * (1 + Math.sin(k * 3.14) * .7)); oak.star.position.y = 5.05 + (1 - k) * 3; oak.star.rotation.y = T * .9; } }
  // nieve
  swirl = Math.max(0, swirl - dt * .3); for (let i = 0; i < SN; i++) { const v = sv[i], j = i * 3; let x = sp0[j], y = sp0[j + 1], z = sp0[j + 2]; const w = swirl * 5; v.x = damp(v.x, -z * w * .12 + Math.sin(T + v.p) * .25, 1.4, dt); v.z = damp(v.z, x * w * .12 + Math.cos(T * .8 + v.p) * .25, 1.4, dt); v.y = damp(v.y, -v.f + swirl * 1.6 * Math.sin(v.p * 3), 1.2, dt); x += v.x * dt; y += v.y * dt; z += v.z * dt;
    let r = Math.hypot(x, y - 3.2, z); if (r > GR) { x *= GR / r; z *= GR / r; y = 3.2 + (y - 3.2) * GR / r; v.y *= -.3; } if (y < height(x, z) - .1 || y < -.8) { const a = rnd(TAU), q = Math.sqrt(rnd(1)) * 9; x = Math.cos(a) * q; z = Math.sin(a) * q; y = 3.2 + Math.sqrt(GR * GR - q * q) * .98; } sp0[j] = x; sp0[j + 1] = y; sp0[j + 2] = z; } sg.attributes.position.needsUpdate = true;
  for (let i = 0; i < PN; i++) { const q = ps[i]; if (q.l > 0) { q.l -= dt; const k = Math.exp(-q.d * dt); q.vx *= k; q.vy = q.vy * k - q.gr * dt; q.vz *= k; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; const f = clamp(q.l / q.L), b = f * f * (3 - 2 * f) * (.8 + .2 * Math.sin(T * 30 + i)); pp.p.set([q.x, q.y, q.z], i * 3); pp.c.set([q.r * b, q.g * b, q.b * b], i * 3); pp.s[i] = q.s * (.5 + .5 * f); } else pp.s[i] = 0; } for (const k in pg.attributes) pg.attributes[k].needsUpdate = true;
  // final
  if (fin >= 0) { fin += dt; const u = ease(clamp((fin - 1.1) / 4.6)), th2 = Math.tan(cam.fov * Math.PI / 360), D = Math.max(15.4 / (th2 * W / H), 25 / th2) * 1.02, sway = Math.sin(T * .22) * .14;
    const r = lerp(S0.r, D, u * u * .5 + u * .5), a = S0.a * (1 - u) + (yaw + sway) * u, e = lerp(S0.e, .15 + pitch * .5, u); ct.lerpVectors(S0.t, tmp.set(0, 3.6 + portrait * 1.2, 0), ease(clamp((fin - .4) / 3.4))); cp.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(r).add(ct); glass.material.uniforms.o.value = clamp((fin - 2.4) / 2); base.position.y = -.95 - (1 - ease(clamp((fin - .9) / 2.2))) * 9;
    if (fin > 2 && T > nextFw && !body.classList.contains('reading')) { firework(); nextFw = T + (fin < 9 ? rnd(.35, .75) : rnd(1.6, 3.4)); } if (fin > 7.1 && state === 'finale') { setState('globe'); setTimeout2(() => { if (!opened && !tocada) openLetter(); }, 5.5); $('wish').className = ''; if (!body.classList.contains('reading')) Voz.frase('final'); }; if (fin > 5) pitch = clamp(pitch, -.2, .6); }
  else if (state === 'fly') flyCam();
  const kk = calm ? 0 : kick; world.rotation.z = fin > 4 ? Math.sin(T * 26) * kk * .07 : 0; world.position.x = fin > 4 ? Math.sin(T * 31) * kk * .5 : 0;
  cam.position.copy(cp); if (fin < 0 && state === 'fly') cam.position.y += Math.sin(T * 40) * kk * .16; cam.lookAt(ct); sky.position.copy(cam.position); moon.position.set(cam.position.x * .9 - 60, cam.position.y * .8 + 34, cam.position.z * .9 - 95); moon.visible = state !== 'intro' && state !== 'warp'; world.visible = state !== 'intro' && state !== 'warp'; sun.target.position.copy(ct); sun.position.copy(ct).add(tmp.copy(cp).sub(ct).normalize().multiplyScalar(8)).add(V(4, 9, 3));
  { const b = clamp((T - bubble) / 1.5), e = $('bubble'); e.style.opacity = b > 0 && b < .9 ? 1 : 0; if (b < 1) { sleigh.getWorldPosition(tmp); tmp.y += 2.6; tmp.project(cam); e.style.transform = `translate(${clamp((tmp.x * .5 + .5) * W, 10, W - 150)}px,${clamp((-tmp.y * .5 + .5) * H - 50, 60, H)}px) scale(${Math.min(1, b * 9)})`; } }
}
let i2 = 0;
const render = () => { if (peli) return; cam.updateMatrixWorld(); const h = R.domElement.height * 1.3; pts.material.uniforms.h.value = snow.material.uniforms.h.value = h; R.render(scene, cam); };
Sound.now = () => T;
// calidad adaptable: si el teléfono va lento, baja la resolución
let last = 0, slow = 0, dpr = 0, film = false;
const loop = t => { if (film) return; requestAnimationFrame(loop); const raw = (t - last) / 1000; last = t; if (raw > .5 || peli && (peli.roto || !peli.lista)) return; const dt = Math.min(.05, raw); step(dt); if (!body.classList.contains('reading') || Math.floor(t / 33) % 2) render();
  if (peli) return; slow = damp(slow, raw > .026 ? 1 : 0, 1, dt); if (slow > .75 && T > 3 && dpr < 2) { dpr++; slow = 0; R.setPixelRatio(Math.max(.8, R.getPixelRatio() * .75)); R.setSize(W, H, false); } };
window.card = { step, render, tap, film() { film = true; }, get state() { return state; }, get lit() { return lit; }, get T() { return T; }, info: () => R.info.render };
if (peli) peli.pon('regalo');
step(.001); requestAnimationFrame(t => { last = t; loop(t); });
}
}
