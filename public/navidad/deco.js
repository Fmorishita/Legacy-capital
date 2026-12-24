// Guirnalda de pino con luces, esferas y moños alrededor de la pantalla. Se dibuja una vez en canvas; solo parpadean los focos.
const Deco = (() => {
  const TAU = Math.PI * 2, VERDE = ['#0c3b2a', '#14553c', '#1f7050', '#2f8d64'], FOCO = ['#ffd36b', '#ff5a4d', '#7fe3b4', '#8fc0ff'];
  let s = 11; const r = (a, b) => { s = s * 16807 % 2147483647; return a + s / 2147483647 * (b - a); };
  const lienzo = (w, h) => { const c = document.createElement('canvas'), d = Math.min(3, devicePixelRatio || 1); c.width = w * d; c.height = h * d; c.style.cssText = `width:${w}px;height:${h}px`; const x = c.getContext('2d'); x.scale(d, d); x.lineCap = 'round'; return [c, x]; };
  const rama = (x, pts, largo) => VERDE.forEach((col, k) => { x.strokeStyle = col; x.lineWidth = 1.7; x.beginPath(); for (let i = 1; i < pts.length; i++) { const [px, py] = pts[i], a = Math.atan2(py - pts[i - 1][1], px - pts[i - 1][0]); for (let j = 0; j < 3; j++) { const q = a + (j % 2 ? 1 : -1) * r(.45, 1.45), l = largo * r(.55, 1.05) * (1 - k * .1); x.moveTo(px, py); x.lineTo(px + Math.cos(q) * l, py + Math.sin(q) * l); } } x.stroke(); });
  const nieve = (x, pts, n) => { x.fillStyle = '#f4f8ff'; for (let i = 0; i < n; i++) { const p = pts[Math.floor(r(0, pts.length))]; x.beginPath(); x.arc(p[0] + r(-9, 9), p[1] - r(2, 11), r(.8, 2.2), 0, TAU); x.fill(); } };
  const bola = (x, px, py, R, c1, c2, hilo = 0) => { if (hilo) { x.strokeStyle = '#e6c581'; x.lineWidth = 1; x.beginPath(); x.moveTo(px, py - R - hilo); x.lineTo(px, py - R); x.stroke(); }
    const g = x.createRadialGradient(px - R * .35, py - R * .4, R * .08, px, py, R); g.addColorStop(0, '#fff'); g.addColorStop(.22, c1); g.addColorStop(1, c2); x.fillStyle = g; x.beginPath(); x.arc(px, py, R, 0, TAU); x.fill(); x.fillStyle = '#e6c581'; x.fillRect(px - R * .22, py - R - 3, R * .44, 4.5); };
  const hoja = (x, px, py, a, l) => { x.save(); x.translate(px, py); x.rotate(a); x.fillStyle = '#1b6a48'; x.beginPath(); x.moveTo(0, 0); for (const m of [1, -1]) { const p = m > 0 ? [.25, .5, .75, 1] : [.75, .5, .25, 0]; for (const t of p) { const w = Math.sin(t * Math.PI) * l * .3; x.quadraticCurveTo(l * (t - m * .12), m * w * .45, l * t, m * (t === 1 || t === 0 ? 0 : w + 2)); } } x.fill(); x.strokeStyle = '#6fbf95'; x.lineWidth = .9; x.beginPath(); x.moveTo(0, 0); x.lineTo(l * .9, 0); x.stroke(); x.restore(); };
  const bayas = (x, px, py, R) => [[0, -R], [R, R * .7], [-R, R * .7]].forEach(([a, b]) => { const g = x.createRadialGradient(px + a - R * .3, py + b - R * .4, .5, px + a, py + b, R); g.addColorStop(0, '#ffb3a8'); g.addColorStop(.35, '#d92f36'); g.addColorStop(1, '#8c1018'); x.fillStyle = g; x.beginPath(); x.arc(px + a, py + b, R, 0, TAU); x.fill(); });
  const mono = (x, px, py, k) => { x.save(); x.translate(px, py); x.scale(k, k); const g = x.createLinearGradient(0, -14, 0, 34); g.addColorStop(0, '#ee4a4d'); g.addColorStop(1, '#9c1220'); x.fillStyle = g; x.strokeStyle = '#7a0d18'; x.lineWidth = .8;
    for (const m of [1, -1]) { x.beginPath(); x.moveTo(0, 0); x.lineTo(m * 15, 34); x.lineTo(m * 9, 31); x.lineTo(m * 4, 36); x.closePath(); x.fill(); x.stroke(); x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(m * 10, -20, m * 32, -16, m * 27, 0); x.bezierCurveTo(m * 32, 14, m * 10, 14, 0, 0); x.fill(); x.stroke(); }
    x.beginPath(); x.arc(0, 0, 6, 0, TAU); x.fill(); x.stroke(); x.restore(); };
  const focos = (cont, lista) => lista.forEach(([px, py], i) => { const e = document.createElement('i'); e.style.cssText = `left:${px}px;top:${py}px;--c:${FOCO[i % 4]};animation-delay:${-(i * .37) % 1.6}s`; cont.append(e); });
  const arma = () => {
    const caja = document.getElementById('deco'), W = innerWidth, esc = Math.min(1.25, Math.max(.85, W / 440)); s = 11; caja.textContent = '';
    // arriba: ondas de guirnalda
    const alto = 120 * esc, arr = document.createElement('div'); arr.className = 'arriba'; const [c, x] = lienzo(W, alto); arr.append(c);
    const n = Math.max(2, Math.round(W / 230)), lz = [];
    for (let i = 0; i < n; i++) { const x0 = i * W / n, x1 = (i + 1) * W / n, pts = []; for (let t = 0; t <= 1.001; t += .022) pts.push([x0 + (x1 - x0) * t, 8 + Math.sin(t * Math.PI) * 30 * esc]); rama(x, pts, 17 * esc); nieve(x, pts, 26);
      for (const t of [.14, .32, .68, .86]) lz.push([x0 + (x1 - x0) * t, 12 + Math.sin(t * Math.PI) * 30 * esc]);
      const mx = (x0 + x1) / 2, my = 38 * esc; bola(x, mx, my + 30 * esc, 12 * esc, i % 2 ? '#f2cf7d' : '#e8434a', i % 2 ? '#8f6a1f' : '#7d0f1a', 14 * esc); bola(x, mx - 25 * esc, my + 13 * esc, 7.5 * esc, '#7fa2e6', '#142a5a', 5); bola(x, mx + 25 * esc, my + 13 * esc, 7.5 * esc, i % 2 ? '#e8434a' : '#f2cf7d', i % 2 ? '#7d0f1a' : '#8f6a1f', 5); }
    for (let i = 1; i < n; i++) mono(x, i * W / n, 15 * esc, .95 * esc);
    focos(arr, lz); caja.append(arr);
    // abajo: ramo en cada esquina
    for (const lado of ['izq', 'der']) { const S = 104 * esc, d = document.createElement('div'); d.className = 'esq ' + lado; const [k, y] = lienzo(S, S); d.append(k); const L = [];
      for (const [a, l] of [[-.12, .9], [-.5, .82], [-.95, .8], [-1.42, .9]]) { const pts = []; for (let t = 0; t <= 1.001; t += .045) pts.push([4 + Math.cos(a) * S * l * t, S - 6 + Math.sin(a) * S * l * t]); rama(y, pts, 14 * esc); nieve(y, pts, 9); L.push(pts[14]); }
      hoja(y, 22 * esc, S - 24 * esc, -.35, 34 * esc); hoja(y, 22 * esc, S - 24 * esc, -1.25, 34 * esc); bayas(y, 23 * esc, S - 25 * esc, 5 * esc); bola(y, 58 * esc, S - 17 * esc, 10 * esc, '#f2cf7d', '#8f6a1f'); bola(y, 17 * esc, S - 60 * esc, 9 * esc, '#e8434a', '#7d0f1a'); focos(d, L); caja.append(d); }
    // acebo para la esquina de la foto
    const ac = document.getElementById('acebo'); if (ac) { ac.textContent = ''; const [k, y] = lienzo(64, 52); hoja(y, 32, 28, -.25, 30); hoja(y, 32, 28, Math.PI + .25, 30); hoja(y, 32, 28, -1.57, 25); bayas(y, 32, 29, 5.2); ac.append(k); }
  };
  arma(); let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; arma(); } });
})();
