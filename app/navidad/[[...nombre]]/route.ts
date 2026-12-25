import type { NextRequest } from "next/server";

/**
 * Carta de Navidad interactiva en 3D para inversionistas: /navidad y /navidad/<nombre>.
 * El nombre viaja en la ruta (y no en #) para que también salga en la vista previa de WhatsApp.
 * El código de la escena vive en public/navidad.
 */
function limpiarNombre(partes: string[] | undefined): string {
  let crudo = partes?.[0] ?? "";
  try {
    crudo = decodeURIComponent(crudo);
  } catch {
    // ruta mal codificada: se usa tal cual y el filtro de abajo quita lo que no sea letra
  }
  return crudo
    .normalize("NFC")
    .replace(/[-_+]+/g, " ")
    .replace(/[^\p{L}\p{M}\s.]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 40)
    .replace(/(^|\s)\p{Ll}/gu, (m) => m.toUpperCase());
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ nombre?: string[] }> }) {
  const nombre = limpiarNombre((await params).nombre);
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? req.nextUrl.host;
  const origen = /^[\w.-]+(:\d+)?$/.test(host) ? `${host.startsWith("localhost") ? "http" : "https"}://${host}` : "https://legacycapitalmx.com";
  const titulo = nombre ? `${nombre}, te tengo una sorpresa 🎁` : "Te tengo una sorpresa 🎁";
  const descripcion = "Ábrela con sonido. Te la manda Fran Morishita.";
  const imagen = `${origen}/navidad/vista-previa.jpg?v=2`;

  const html = `<!DOCTYPE html>
<html lang="es-MX">
<head>
<meta charset="utf-8">
<title>${titulo}</title>
<meta name="description" content="${descripcion}">
<meta name="robots" content="noindex">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Legacy Capital">
<meta property="og:locale" content="es_MX">
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="${descripcion}">
<meta property="og:image" content="${imagen}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Un regalo rojo con moño dorado en una noche nevada">
<meta name="twitter:card" content="summary_large_image">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0b1530">
<link rel="icon" href="/icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,400;0,500;0,600;0,700;1,500&family=Herr+Von+Muellerhoff&display=swap">
<link rel="stylesheet" href="/navidad/style.css?v=6">
</head>
<body data-para="${nombre}">
<canvas id="scene" aria-label="Escena navideña en 3D. Toca para soltar regalos."></canvas>
<div id="flash"></div>

<div id="ui">
  <button id="sound" type="button" aria-label="Silenciar música" aria-pressed="false">
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path class="on" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="off" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>
  </button>
  <header id="intro"><h1 id="hello">Te llegó un regalo</h1><p>Sube el volumen y ábrelo</p></header>
  <div id="wish" aria-live="polite"></div>
  <p id="mensaje" aria-live="polite"></p>
  <div id="bubble">¡Jo, jo, jo!</div>
  <div id="play"><button id="hint" type="button"><svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true"><path d="M5 14h22v14H5z" fill="#c3202c"/><path d="M3 9h26v6H3z" fill="#e0434b"/><path d="M13.5 9h5v19h-5z" fill="#fff3d6"/><path d="M16 9C9 9 7 3 11 3s5 6 5 6 1-6 5-6 2 6-5 6z" fill="none" stroke="#fff3d6" stroke-width="2.4" stroke-linejoin="round"/></svg><span id="hintT">Toca y suelta un regalo</span></button><div id="dots"></div></div>
  <div id="end"><h2><span>¡Feliz</span> <span>Navidad!</span></h2><p id="shake">Toca la esfera para agitarla</p><button id="read" type="button">Leer la carta</button></div>
</div>

<section id="letter" aria-label="Carta de Fran Morishita" inert>
  <article>
    <div class="top"><img id="shield" alt="Legacy Capital"><figure><b id="acebo" aria-hidden="true"></b><img id="photo" alt="Fran Morishita sonriendo frente al mar al atardecer"></figure></div>
    <p id="dear">Hola:</p>
    <p>Hoy no te escribo de inversiones, ni de planos, ni de números. Hoy solo quiero darte las gracias.</p>
    <p>Gracias por tu confianza. Sé que detrás de cada decisión que has tomado conmigo hay años de trabajo, gente que quieres y planes que te importan. Me lo tomo muy en serio.</p>
    <p>Más allá de los negocios, me da mucho gusto conocerte. Ojalá estos días te encuentren con tu gente, con buena comida y con razones de sobra para reírte.</p>
    <p>Te deseo lo mejor para el año que viene. Y si un día necesitas algo, lo que sea, aquí me tienes.</p>
    <p>Un abrazo fuerte y feliz Navidad,</p>
    <p class="sign">Fran Morishita</p>
    <p class="firm">Legacy Capital</p>
    <p class="ps">P. D. Sí, quien iba en el trineo aventando regalos era yo.</p>
    <button id="close" type="button">Volver a la esfera</button>
    <div id="barra"><button id="voz" type="button" aria-pressed="false">Escuchar la carta</button></div>
  </article>
</section>
<div id="deco" aria-hidden="true"></div>

<script src="/navidad/assets.js?v=6"></script>
<script src="/navidad/three.min.js?v=6"></script>
<script src="/navidad/audio.js?v=6"></script>
<script src="/navidad/voz.js?v=6"></script>
<script src="/navidad/deco.js?v=6"></script>
<script src="/navidad/models.js?v=6"></script>
<script src="/navidad/main.js?v=6"></script>
</body>
</html>`;

  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
