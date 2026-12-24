// Voz en off: una sola grabación en <audio> con todas las frases, para que el primer toque autorice todo en iPhone.
const Voz = (() => {
  const a = new Audio(); a.preload = 'auto'; a.setAttribute('playsinline', '');
  a.src = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3Dkvkb0bWotqkSX5Kg2auKIuJZy/2d0c8b1c-eda7-4818-b0ae-50f7d2e36e97.mp3';
  // [inicio, fin] en segundos de cada frase suelta
  const F = { hola: [0, 1.95], toca: [2.5, 4.45], ultimo: [5, 5.95], Salud: [6.48, 7.4], Familia: [7.9, 9], Risas: [9.5, 10.6], Amistad: [11.08, 12.1], Amor: [12.6, 13.45], final: [13.95, 15.1], gracias: [16.44, 22.5] };
  // segundo en que empieza cada párrafo de la carta
  const P = [15.6, 16.44, 22.7, 32.5, 40.9, 46.65], FIN = 49.1;
  let muted = false, fin = 0, carta = null, last = -1, pos = 0;
  const calla = () => { if (!a.paused) a.pause(); if (carta) { pos = a.currentTime; carta = null; } Sound.duck(false); };
  const suena = (t, falla) => { a.currentTime = t; Sound.duck(true); const p = a.play(); if (p) p.catch(e => { if (e.name !== 'AbortError') { calla(); falla && falla(); } }); };
  setInterval(() => {
    if (a.paused) return; const t = a.currentTime;
    if (carta) { let i = 0; while (i + 1 < P.length && t >= P[i + 1]) i++; if (i !== last) carta.parrafo(last = i); }
    if (t >= fin) { const c = carta; calla(); if (c) { pos = 0; c.acaba(); } }
  }, 50);
  return {
    stop: calla,
    frase(k) { if (muted) return; calla(); fin = F[k][1]; suena(F[k][0]); },
    // desde: número de párrafo, o null para seguir donde se pausó
    leer(desde, parrafo, acaba) { if (muted) return false; calla(); last = -1; carta = { parrafo, acaba }; fin = FIN; suena(desde === null ? pos || P[0] : P[desde], acaba); return true; },
    mute(m) { muted = m; if (m) calla(); },
  };
})();
