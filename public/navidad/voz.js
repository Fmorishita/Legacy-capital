// Voz en off: una sola grabación en <audio> con todas las frases, para que el primer toque autorice todo en iPhone.
const Voz = (() => {
  const a = new Audio(); a.preload = 'auto'; a.setAttribute('playsinline', '');
  const CDN = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3Dkvkb0bWotqkSX5Kg2auKIuJZy/';
  // F: [inicio, fin] en segundos de cada frase suelta. P: segundo en que empieza cada párrafo de la carta.
  // corte: segundos desde "gracias" hasta su segunda oración.
  const ES = { mp3: '2d0c8b1c-eda7-4818-b0ae-50f7d2e36e97.mp3', corte: 3.95, fin: 49.1, P: [15.6, 16.44, 22.7, 32.5, 40.9, 46.65],
    F: { hola: [0, 1.95], toca: [2.5, 4.45], ultimo: [5, 5.95], Salud: [6.48, 7.4], Familia: [7.9, 9], Risas: [9.5, 10.6], Amistad: [11.08, 12.1], Amor: [12.6, 13.45], final: [13.95, 15.1], gracias: [16.44, 22.5] } };
  const EN = { mp3: '3db0d26d-5d31-4172-96af-bbebea760343.mp3', corte: 4.1, fin: 56.8, P: [19.75, 19.75, 26.55, 38.35, 48.05, 54.65],
    F: { hola: [0, 1.95], toca: [5.6, 7.6], ultimo: [7.92, 9], Salud: [9.32, 10.35], Familia: [10.65, 11.7], Risas: [12.05, 13.1], Amistad: [13.45, 14.6], Amor: [14.95, 15.95], final: [16.25, 17.6], gracias: [19.75, 26.2] } };
  // segunda voz en inglés, más grave: se oye agregando ?voz=2 a la liga
  const EN2 = { mp3: 'be993da7-82c4-4efe-9847-9e6f1913236b.mp3', corte: 3.85, fin: 53.9, P: [19.48, 19.48, 25.93, 36.58, 45.35, 51.57],
    F: { hola: [0, 2], toca: [5.24, 7.35], ultimo: [7.65, 8.85], Salud: [9.13, 10.1], Familia: [10.38, 11.45], Risas: [11.73, 12.85], Amistad: [13.15, 14.2], Amor: [14.48, 15.55], final: [15.83, 17.35], gracias: [19.48, 25.6] } };
  // en inglés la voz sí dice el nombre de Alejandro
  if (/^alejandro\b/i.test(document.body.dataset.para || '')) { EN.F.hola = [2.27, 5.3]; EN.P[0] = 17.9; EN2.F.hola = [2.29, 4.95]; EN2.P[0] = 17.64; }
  const ingles = new URLSearchParams(location.search).get('voz') === '2' ? EN2 : EN;
  const { mp3, corte, fin: FIN, P, F } = document.documentElement.lang.startsWith('en') ? ingles : ES;
  a.src = CDN + mp3;
  let muted = false, fin = 0, carta = null, last = -1, pos = 0;
  const calla = () => { if (!a.paused) a.pause(); if (carta) { pos = a.currentTime; carta = null; } Sound.duck(false); };
  const suena = (t, falla) => { a.currentTime = t; Sound.duck(true); const p = a.play(); if (p) p.catch(e => { if (e.name !== 'AbortError') { calla(); falla && falla(); } }); };
  setInterval(() => {
    if (a.paused) return; const t = a.currentTime;
    if (carta) { let i = 0; while (i + 1 < P.length && t >= P[i + 1]) i++; if (i !== last) carta.parrafo(last = i); }
    if (t >= fin) { const c = carta; calla(); if (c) { pos = 0; c.acaba(); } }
  }, 50);
  return {
    corte, stop: calla,
    frase(k) { if (muted) return; calla(); fin = F[k][1]; suena(F[k][0]); },
    // desde: número de párrafo, o null para seguir donde se pausó
    leer(desde, parrafo, acaba) { if (muted) return false; calla(); last = -1; carta = { parrafo, acaba }; fin = FIN; suena(desde === null ? pos || P[0] : P[desde], acaba); return true; },
    mute(m) { muted = m; if (m) calla(); },
  };
})();
