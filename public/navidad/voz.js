// Voz en off: dos grabaciones en <audio>. La voz del sistema (speechSynthesis) no se oía en iPhone.
const Voz = (() => {
  const CDN = 'https://d8j0ntlcm91z4.cloudfront.net/user_3Dkvkb0bWotqkSX5Kg2auKIuJZy/hf_20261224_';
  const nueva = f => { const a = new Audio(); a.preload = 'auto'; a.setAttribute('playsinline', ''); a.src = CDN + f + '.mp3'; return a; };
  const frases = nueva('205113_53b588ce-1d7c-4346-833f-92b5ea6c16e9'), carta = nueva('205000_29660b63-2bb9-47fe-bd8c-4689e161496b');
  // [inicio, fin] en segundos de cada frase
  const F = { hola: [0, 2.2], Salud: [2.45, 3.4], Familia: [3.8, 5], Risas: [5.25, 6.3], Amistad: [6.45, 7.5], Calma: [7.78, 8.7], 'Sueños': [8.92, 10], Amor: [10.16, 11], final: [11.2, 12.5] };
  // segundo en que empieza cada párrafo de la carta
  const P = [0, 1.4, 10.1, 23.7, 34.6, 41.7];
  let muted = false, fin = 0, onP = null, onEnd = null, last = -1;
  const calla = a => { if (!a.paused) a.pause(); };
  const intenta = (a, falla) => { const p = a.play(); if (p) p.catch(e => { if (e.name !== 'AbortError') { Sound.duck(false); falla && falla(); } }); };
  const stop = () => { calla(frases); calla(carta); Sound.duck(false); };
  setInterval(() => {
    if (!frases.paused && frases.currentTime >= fin) { calla(frases); Sound.duck(false); }
    if (!carta.paused && onP) { let i = 0; while (i + 1 < P.length && carta.currentTime >= P[i + 1]) i++; if (i !== last) onP(last = i); }
  }, 60);
  frases.addEventListener('ended', () => Sound.duck(false));
  carta.addEventListener('ended', () => { Sound.duck(false); carta.currentTime = 0; onEnd && onEnd(); });
  return {
    stop,
    // la primera frase debe salir dentro de un toque: eso autoriza las siguientes
    frase(k) { if (muted) return; stop(); const [a, b] = F[k]; fin = b; frases.currentTime = a; Sound.duck(true); intenta(frases); },
    leer(desdeCero, parrafo, acaba) { if (muted) return false; stop(); onP = parrafo; onEnd = acaba; last = -1; if (desdeCero) carta.currentTime = 0; Sound.duck(true); intenta(carta, acaba); return true; },
    mute(m) { muted = m; if (m) stop(); },
  };
})();
