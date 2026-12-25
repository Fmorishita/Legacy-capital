import type { NextRequest } from "next/server";

/**
 * Carta de Navidad interactiva en 3D para inversionistas.
 * Español: /navidad y /navidad/<nombre>. Inglés: /en/christmas y /en/christmas/<nombre>.
 * El nombre viaja en la ruta (y no en #) para que también salga en la vista previa de WhatsApp.
 * El código de la escena, y los textos que cambian durante el recorrido, viven en public/navidad.
 */
type Idioma = "es" | "en";

const TEXTOS = {
  es: {
    lang: "es-MX",
    locale: "es_MX",
    titulo: (n: string) => (n ? `${n}, te tengo una sorpresa 🎁` : "Te tengo una sorpresa 🎁"),
    descripcion: "Ábrela con sonido. Te la manda Fran Morishita.",
    imagen: "/navidad/vista-previa.jpg?v=2",
    imagenAlt: "Un regalo rojo con moño dorado en una noche nevada",
    escena: "Escena navideña en 3D. Toca para soltar regalos.",
    silenciar: "Silenciar música",
    regalo: "Te llegó un regalo",
    volumen: "Sube el volumen y ábrelo",
    jojo: "¡Jo, jo, jo!",
    suelta: "Toca y suelta un regalo",
    feliz: ["¡Feliz", "Navidad!"],
    agita: "Toca la esfera para agitarla",
    leer: "Leer la carta",
    carta: "Carta de Fran Morishita",
    foto: "Fran Morishita sonriendo frente al mar al atardecer",
    saludo: "Hola:",
    parrafos: [
      "Hoy no te escribo de inversiones, ni de planos, ni de números. Hoy solo quiero darte las gracias.",
      "Gracias por tu confianza. Sé que detrás de cada decisión que has tomado conmigo hay años de trabajo, gente que quieres y planes que te importan. Me lo tomo muy en serio.",
      "Más allá de los negocios, me da mucho gusto conocerte. Ojalá estos días te encuentren con tu gente, con buena comida y con razones de sobra para reírte.",
      "Te deseo lo mejor para el año que viene. Y si un día necesitas algo, lo que sea, aquí me tienes.",
      "Un abrazo fuerte y feliz Navidad,",
    ],
    posdata: "P. D. Sí, quien iba en el trineo aventando regalos era yo.",
    volver: "Volver a la esfera",
    escuchar: "Escuchar la carta",
    otro: { ruta: "/en/christmas", lang: "en", texto: "English" },
  },
  en: {
    lang: "en-US",
    locale: "en_US",
    titulo: (n: string) => (n ? `${n}, I have a surprise for you 🎁` : "I have a surprise for you 🎁"),
    descripcion: "Open it with the sound on. From Fran Morishita.",
    imagen: "/navidad/vista-previa-en.jpg?v=1",
    imagenAlt: "A red gift with a golden bow on a snowy night",
    escena: "3D Christmas scene. Tap to drop gifts.",
    silenciar: "Mute the music",
    regalo: "You’ve got a gift",
    volumen: "Turn up the volume and open it",
    jojo: "Ho, ho, ho!",
    suelta: "Tap to drop a gift",
    feliz: ["Merry", "Christmas!"],
    agita: "Tap the globe to shake it",
    leer: "Read the letter",
    carta: "Letter from Fran Morishita",
    foto: "Fran Morishita smiling by the sea at sunset",
    saludo: "Dear friend,",
    parrafos: [
      "Today I’m not writing about investments, or floor plans, or numbers. Today I just want to say thank you.",
      "Thank you for your trust. I know that behind every decision you’ve made with me there are years of work, people you love, and plans that matter to you. I take that very seriously.",
      "Beyond business, I’m truly glad to know you. I hope these days find you surrounded by your people, with good food and plenty of reasons to laugh.",
      "I wish you the very best for the year ahead. And if you ever need anything, anything at all, I’m here.",
      "A big hug, and Merry Christmas,",
    ],
    posdata: "P.S. Yes, that was me on the sleigh, tossing the gifts.",
    volver: "Back to the globe",
    escuchar: "Listen to the letter",
    otro: { ruta: "/navidad", lang: "es", texto: "Español" },
  },
} as const;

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

export function cartaNavidad(req: NextRequest, partes: string[] | undefined, idioma: Idioma): Response {
  const t = TEXTOS[idioma];
  const nombre = limpiarNombre(partes);
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? req.nextUrl.host;
  const origen = /^[\w.-]+(:\d+)?$/.test(host) ? `${host.startsWith("localhost") ? "http" : "https"}://${host}` : "https://legacycapitalmx.com";
  const titulo = t.titulo(nombre);
  const imagen = `${origen}${t.imagen}`;
  const otra = t.otro.ruta + (nombre ? `/${encodeURIComponent(nombre.toLowerCase().replace(/\s+/g, "-"))}` : "");

  const html = `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<title>${titulo}</title>
<meta name="description" content="${t.descripcion}">
<meta name="robots" content="noindex">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Legacy Capital">
<meta property="og:locale" content="${t.locale}">
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="${t.descripcion}">
<meta property="og:image" content="${imagen}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${t.imagenAlt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0b1530">
<link rel="icon" href="/icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,400;0,500;0,600;0,700;1,500&family=Herr+Von+Muellerhoff&display=swap">
<link rel="stylesheet" href="/navidad/style.css?v=7">
</head>
<body data-para="${nombre}">
<canvas id="scene" aria-label="${t.escena}"></canvas>
<div id="flash"></div>

<div id="ui">
  <button id="sound" type="button" aria-label="${t.silenciar}" aria-pressed="false">
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path class="on" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="off" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>
  </button>
  <a id="idioma" href="${otra}" hreflang="${t.otro.lang}" lang="${t.otro.lang}">${t.otro.texto}</a>
  <header id="intro"><h1 id="hello">${t.regalo}</h1><p>${t.volumen}</p></header>
  <div id="wish" aria-live="polite"></div>
  <p id="mensaje" aria-live="polite"></p>
  <div id="bubble">${t.jojo}</div>
  <div id="play"><button id="hint" type="button"><svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true"><path d="M5 14h22v14H5z" fill="#c3202c"/><path d="M3 9h26v6H3z" fill="#e0434b"/><path d="M13.5 9h5v19h-5z" fill="#fff3d6"/><path d="M16 9C9 9 7 3 11 3s5 6 5 6 1-6 5-6 2 6-5 6z" fill="none" stroke="#fff3d6" stroke-width="2.4" stroke-linejoin="round"/></svg><span id="hintT">${t.suelta}</span></button><div id="dots"></div></div>
  <div id="end"><h2><span>${t.feliz[0]}</span> <span>${t.feliz[1]}</span></h2><p id="shake">${t.agita}</p><button id="read" type="button">${t.leer}</button></div>
</div>

<section id="letter" aria-label="${t.carta}" inert>
  <article>
    <div class="top"><img id="shield" alt="Legacy Capital"><figure><b id="acebo" aria-hidden="true"></b><img id="photo" alt="${t.foto}"></figure></div>
    <p id="dear">${t.saludo}</p>
${t.parrafos.map((p) => `    <p>${p}</p>`).join("\n")}
    <p class="sign">Fran Morishita</p>
    <p class="firm">Legacy Capital</p>
    <p class="ps">${t.posdata}</p>
    <button id="close" type="button">${t.volver}</button>
    <div id="barra"><button id="voz" type="button" aria-pressed="false">${t.escuchar}</button></div>
  </article>
</section>
<div id="deco" aria-hidden="true"></div>

<script src="/navidad/assets.js?v=7"></script>
<script src="/navidad/three.min.js?v=7"></script>
<script src="/navidad/audio.js?v=7"></script>
<script src="/navidad/voz.js?v=7"></script>
<script src="/navidad/deco.js?v=7"></script>
<script src="/navidad/models.js?v=7"></script>
<script src="/navidad/main.js?v=7"></script>
</body>
</html>`;

  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
