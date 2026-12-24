import type { Dict } from "@/lib/i18n/es";

/**
 * Oportunidades fuera del portafolio principal: propiedades de otro presupuesto con su propia landing,
 * sin enlaces desde el sitio, sin sitemap y con noindex. Solo las ve quien tiene el link.
 * Cada una es un archivo en esta carpeta (datos + textos en español e inglés) registrado en ./index.ts.
 */

export type IconKey =
  | "bed"
  | "bath"
  | "ruler"
  | "lot"
  | "golf"
  | "waves"
  | "pool"
  | "fire"
  | "house"
  | "van"
  | "plant"
  | "stack"
  | "garage"
  | "cooking"
  | "sun"
  | "car"
  | "city"
  | "border"
  | "key"
  | "users"
  | "trend"
  | "wine"
  | "tree"
  | "road"
  | "bank"
  | "tent"
  | "mountain"
  | "coins";

export type Photo = { name: string; alt: string; caption: string };

export type OppData = {
  /** Carpeta de fotos en /public/img/oportunidades/<slug> */
  slug: string;
  priceUsd: number;
  /** Si el precio se publica en pesos: precio "desde" en MXN (manda sobre priceUsd en pantalla) */
  priceMxn?: number;
  lotM2: number;
  /** Solo si hay construcción: dibuja la barra construido / libre */
  builtM2?: number;
  /** Pin del mapa */
  lat: number;
  lng: number;
  /** Lo que se guarda en leads.origen (máx. 40 caracteres con el sufijo) para filtrar estos leads */
  origin: string;
  /** Valor de leads.interes (restricción de la base: casa, inversion, …) */
  interes: "casa" | "inversion";
  /** Fotos fijas de la página (nombres de archivo sin .jpg) */
  pics: { hero: [string, string, string]; land: string; location?: string; visit: string };
  /** Página independiente: sin bloque "Otras oportunidades" (y sin registrarla en OPORTUNIDADES) */
  standalone?: boolean;
  /** Recorrido en video, sin extensión: <ruta>.mp4 y <ruta>-poster.jpg. Requiere copy.tour */
  video?: string;
  /** Plano a escala: 4 vértices en metros [este, norte]; el lado del 3.º al 4.º es un arco. Requiere copy.plot */
  plot?: { points: [number, number][]; radius: number; sides: [string, string, string, string] };
  /** Modelo 3D (página o visor propio en /public, se muestra en un iframe) junto al plano del lote */
  model3d?: string;
};

export type OppCopy = {
  meta: { title: string; description: string };
  /** Tarjeta en el índice de oportunidades */
  card: { title: string; place: string; specs: string };
  a11y: { skip: string; close: string; prev: string; next: string; gallery: string; quick: string };
  langSwitch: { label: string; href: string };
  topbar: { badge: string; whatsapp: string };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    priceLabel: string;
    priceNote: string;
    specs: { icon: IconKey; label: string }[];
    ctaPrimary: string;
    ctaSecondary: string;
    photosBadge: string;
    /** Etiqueta sobre la foto principal y el número flotante ("400 m²") */
    placeTag: string;
    badge: { value: string; label: string };
  };
  facts: { value: number; decimals?: number; prefix?: string; suffix: string; label: string }[];
  land: {
    eyebrow: string;
    title: string;
    body: string[];
    bar?: { built: string; free: string; total: string; note: string };
    /** Recuadro dorado de plusvalía */
    equity?: { eyebrow: string; value: string; title: string; text: string; note: string };
    ideasTitle: string;
    ideas: { icon: IconKey; title: string; text: string }[];
    disclaimer: string;
    photoTag: string;
  };
  /** Solo propiedades con construcción */
  house?: {
    eyebrow: string;
    title: string;
    body: string;
    features: { icon: IconKey; label: string }[];
    tiles: Photo[];
  };
  /** Plano de lotes con tabla de precios por zona */
  lots?: {
    eyebrow: string;
    title: string;
    body: string;
    planAlt: string;
    planHint: string;
    head: { type: string; m2: string; price: string; down: string; p12: string; p24: string };
    zones: { name: string; rows: { type: string; color: string; m2: string; price: string; down: string; p12: string; p24: string }[] }[];
    footnote: string;
  };
  tour?: { eyebrow: string; title: string; body: string; play: string; pause: string };
  plot?: {
    eyebrow: string;
    title: string;
    body: string;
    alt: string;
    north: string;
    scale: string;
    caption: string;
    model: { title: string; note: string };
  };
  /** Ventajas y advertencias, lado a lado */
  clear?: {
    eyebrow: string;
    title: string;
    body: string;
    good: { title: string; items: string[] };
    know: { title: string; items: string[] };
    note: string;
  };
  /** Lista de características cuando no hay sección de casa */
  features?: { title: string; items: { icon: IconKey; label: string }[] };
  gallery: { eyebrow: string; title: string; hint: string; photos: Photo[] };
  location: {
    eyebrow: string;
    title: string;
    body: string;
    address: string;
    mapTitle: string;
    openMaps: string;
    nearby: { icon: IconKey; place: string; time: string; distance: string; note: string }[];
    source: string;
  };
  audience: { eyebrow: string; title: string; items: { icon: IconKey; title: string; text: string }[] };
  process: {
    eyebrow: string;
    title: string;
    intro: string;
    steps: { title: string; text: string }[];
    advisorRole: string;
  };
  visit: { eyebrow: string; title: string; body: string; bullets: string[] };
  form: Dict["form"];
  footer: { legal: string; privacy: string; rights: string };
  mobileBar: { visit: string; whatsapp: string };
};

export type Opportunity = {
  data: OppData;
  copy: { es: OppCopy; en: OppCopy };
  path: { es: string; en: string };
  /** Link corto (redirección en next.config.ts) */
  short: { es: string; en: string };
};
