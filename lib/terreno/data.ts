import type { Pt } from "./types";

/**
 * Terreno con vista al mar en Ejido Chapultepec, Ensenada (página independiente, solo con link).
 * Precio y servicios: descripción publicada por Fran (dic. 2026). Medidas: plano del 30 de julio de 2025.
 * El repositorio es público: aquí no van nombres de terceros, número de lote ni notas internas.
 */
export const terreno = {
  priceMxn: 1_000_000,
  m2: 619,
  /** 1,000,000 / 619 */
  perM2: 1_616,
  /** Lo que se pide en la zona por m² con escritura y servicios (referencia de Fran) */
  refPerM2: 4_000,
  /** Tipo de cambio redondeado de dic. 2026 (19.96), solo para el equivalente en dólares */
  usdRate: 20,
  lat: 31.8059,
  lng: -116.577,
  mapsUrl: "https://maps.app.goo.gl/snWauRLjVPjjHhyK6",
  /** Prefijo de leads.origen para filtrar estos leads */
  origin: "terreno-chapultepec",
  img: "/img/terreno/fotos",
  video: "/video/terreno-vista-al-mar",
  path: { es: "/terreno-vista-al-mar", en: "/en/ocean-view-lot" },
} as const;

/**
 * Vértices del cuadro de construcción en metros locales [este, norte]. El lado 3-4 es un arco convexo
 * hacia la calle; el lado 4-1, el más largo, mira al poniente (el mar).
 */
export const plot: { points: [Pt, Pt, Pt, Pt]; radius: number; sides: [string, string, string, string] } = {
  points: [
    [0, 42.447],
    [9.379, 45.917],
    [23.099, 8.838],
    [5.798, 0],
  ],
  radius: 22.069,
  sides: ["10.00", "39.54", "20.12", "42.84"],
};

/** Contorno del lote con el arco convertido en puntos (para recortar áreas o extruir en 3D). */
export function plotOutline(steps = 24): Pt[] {
  const [a, b, c, d] = plot.points;
  const r = plot.radius;
  const mx = (c[0] + d[0]) / 2;
  const my = (c[1] + d[1]) / 2;
  const dx = d[0] - c[0];
  const dy = d[1] - c[1];
  const half = Math.hypot(dx, dy) / 2;
  const h = Math.sqrt(r * r - half * half);
  // Centro del arco del lado interior del lote (al norte del lado 3-4)
  const nx = -dy / (half * 2);
  const ny = dx / (half * 2);
  const s = ny > 0 ? 1 : -1;
  const cx = mx + nx * h * s;
  const cy = my + ny * h * s;
  const a0 = Math.atan2(c[1] - cy, c[0] - cx);
  let a1 = Math.atan2(d[1] - cy, d[0] - cx);
  if (a1 > a0) a1 -= Math.PI * 2;
  const arc: Pt[] = [];
  for (let i = 1; i < steps; i++) {
    const t = a0 + ((a1 - a0) * i) / steps;
    arc.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
  }
  return [a, b, c, ...arc, d];
}
