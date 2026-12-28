import type { Comp } from "./types";

/**
 * Terrenos anunciados en la zona, consultados en diciembre de 2026 (precio de anuncio, no de cierre).
 * Para agregar o quitar uno, edita esta lista: la gráfica, el eje y la tabla se acomodan solos.
 * `perM2` va en pesos; los anuncios en dólares se convirtieron a 19.96 pesos.
 */
export const COMPS: Comp[] = [
  { id: "domingo-luna", zone: "Domingo Luna", m2: 461, perM2: 1_202, kind: "ejidal" },
  { id: "andarez", zone: "Chapultepec, atrás de Andárez", m2: 268, perM2: 1_415, kind: "ejidal" },
  { id: "chapultepec-5000", zone: "Ejido Chapultepec", m2: 5_000, perM2: 1_700, kind: "ejidal", view: true },
  { id: "lomas-san-jose", zone: "Lomas de San José", m2: 264, perM2: 1_782, kind: "ejidal" },
  { id: "praderas-cipres", zone: "San Salvador, Praderas del Ciprés", m2: 160, perM2: 2_000, kind: "ejidal" },
  { id: "san-fernando", zone: "Real de San Fernando", m2: 250, perM2: 2_700, kind: "ejidal" },
  { id: "todos-santos", zone: "Todos Santos II", m2: 495, perM2: 2_020, kind: "servicios" },
  { id: "chapultepec-del-mar", zone: "Chapultepec del Mar", m2: 250, perM2: 3_194, kind: "servicios", view: true },
  { id: "conjunto-artesanal", zone: "Conjunto Artesanal", m2: 200, perM2: 3_750, kind: "servicios" },
  { id: "playas-580", zone: "Playas de Chapultepec", m2: 580, perM2: 5_089, kind: "servicios" },
  { id: "valle-dorado", zone: "Lomas de Valle Dorado", m2: 356, perM2: 6_176, kind: "servicios", view: true },
  { id: "playas-238", zone: "Playas de Chapultepec", m2: 238, perM2: 6_723, kind: "servicios" },
  { id: "playas-252", zone: "Playas de Chapultepec", m2: 252, perM2: 6_745, kind: "servicios" },
  { id: "porto-bello", zone: "Porto Bello", m2: 180, perM2: 7_333, kind: "servicios" },
  { id: "residencial-chapultepec", zone: "Residencial Chapultepec", m2: 447, perM2: 7_814, kind: "servicios" },
];

/** Entre llaves van las cifras que cambian: {p} precio por m², {a} m², {f} pies cuadrados, {pct}, {gap}. */
export type PriceGapCopy = {
  gap: string;
  less: string;
  /** Va antes del porcentaje cuando se redondea hacia arriba (59.6% se lee "casi 60%") */
  almost: string;
  slider: { label: string; hint: string; reset: string; aria: string };
  bars: { zone: string; own: string };
  lot: { title: string; bought: string; boughtText: string; extra: string; extraText: string; alt: string };
  ads: { title: string; ejidal: string; servicios: string; count: string; own: string; point: string; view: string };
  table: { open: string; caption: string; zone: string; area: string; price: string };
  note: string;
};

const es: PriceGapCopy = {
  gap: "Diferencia, en pesos",
  less: "Es lo que te ahorras por los mismos 619\u00a0m².",
  almost: "casi ",
  slider: {
    label: "Precio por\u00a0m² en la zona",
    hint: "Mueve el control y compara.",
    reset: "Volver a {p}",
    aria: "{p} por\u00a0m². Diferencia: {gap}",
  },
  bars: { zone: "619 m² a {p} por\u00a0m²", own: "Este terreno, 619 m²" },
  lot: {
    title: "Lo que compra un millón de pesos",
    bought: "{a} m²",
    boughtText: "si los pagas a {p} por\u00a0m²",
    extra: "{a} m² más",
    extraText: "en este terreno, por el mismo dinero",
    alt: "Plano del lote a escala. Con un millón de pesos, a {p} por\u00a0m² comprarías {a} m²; aquí son 619 m².",
  },
  ads: {
    title: "Precio por\u00a0m² en anuncios de la zona, dic. 2026",
    ejidal: "Ejidales",
    servicios: "Con escritura o servicios",
    count: "{n} de {total} piden más de {p} por\u00a0m²",
    own: "Este terreno",
    point: "{p} por\u00a0m²",
    view: "vista al mar",
  },
  table: {
    open: "Ver los anuncios comparados",
    caption: "Terrenos anunciados en la zona, de menor a mayor precio por\u00a0m²",
    zone: "Zona",
    area: "Superficie",
    price: "Precio por\u00a0m²",
  },
  note: "Son precios de anuncios publicados, consultados en diciembre de 2026. No son un avalúo ni una ganancia asegurada. El régimen, los servicios, la ubicación y la pendiente cambian el valor de cada terreno; este es ejidal y no tiene agua ni drenaje. Los anuncios en dólares se convirtieron a 19.96 pesos.",
};

const en: PriceGapCopy = {
  gap: "Difference, approx. in dollars",
  less: "That is what you save on the same 619\u00a0m².",
  almost: "almost ",
  slider: {
    label: "Price per\u00a0m² in the area",
    hint: "Move the slider to compare.",
    reset: "Back to {p}",
    aria: "{p} per\u00a0m². Difference: {gap}",
  },
  bars: { zone: "619 m² at {p} per\u00a0m²", own: "This lot, 619 m² (6,663 sq ft)" },
  lot: {
    title: "What one million pesos buys",
    bought: "{a} m²",
    boughtText: "({f} sq ft) at {p} per\u00a0m²",
    extra: "+{a} m²",
    extraText: "({f} sq ft) more on this lot, for the same money",
    alt: "Scale drawing of the lot. One million pesos at {p} per\u00a0m² would buy {a} m²; here you get 619 m².",
  },
  ads: {
    title: "Price per\u00a0m² in area listings, Dec. 2026",
    ejidal: "Ejido land",
    servicios: "With a deed or utilities",
    count: "{n} of {total} ask more than {p} per\u00a0m²",
    own: "This lot",
    point: "{p} per\u00a0m² ({f} per sq ft)",
    view: "ocean view",
  },
  table: {
    open: "See the listings compared",
    caption: "Lots listed in the area, from lowest to highest price per\u00a0m²",
    zone: "Area",
    area: "Size",
    price: "Price per\u00a0m²",
  },
  note: "The price is set in Mexican pesos; dollar amounts are approximate, at 20 pesos per dollar. These are asking prices from listings checked in December 2026, not an appraisal or a guaranteed gain. Land tenure, utilities, location and slope change what each lot is worth; this one is ejido land with no water or sewer service.",
};

export const precio: { es: PriceGapCopy; en: PriceGapCopy } = { es, en };
