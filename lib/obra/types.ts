// Tipos y cálculos del portal de obra (compartidos entre servidor y cliente).

export type Etapa = { orden: number; nombre: string; peso: number; fecha_plan: string };
export type Media = { tipo: "foto" | "video"; ruta: string };
export type Avance = {
  id: string;
  etapa: number;
  titulo: string;
  texto: string;
  fecha: string;
  publicado: boolean;
  autor: string;
  media: Media[];
};
export type Proyecto = {
  id: string;
  nombre: string;
  zona: string;
  modelo: string;
  entrega: string;
  etapa_actual: number;
  pct_etapa: number;
  actualizado_en: string;
};
export type DatosObra = { proyecto: Proyecto; etapas: Etapa[]; avances: Avance[]; programa?: "legacy" | "dic" };
export type Acceso = { token: string; programa: "legacy" | "dic"; etiqueta: string };

/** Avance total (0-100): etapas terminadas más la parte hecha de la etapa en curso, por peso. */
export function avanceTotal(p: Proyecto, etapas: Etapa[]) {
  const total = etapas.reduce((s, e) => s + e.peso, 0) || 1;
  const hecho = etapas.reduce((s, e) => {
    if (e.orden < p.etapa_actual) return s + e.peso;
    if (e.orden === p.etapa_actual) return s + (e.peso * p.pct_etapa) / 100;
    return s;
  }, 0);
  return Math.round((hecho / total) * 100);
}

export type EstadoEtapa = "hecha" | "en_curso" | "pendiente";
export function estadoEtapa(p: Proyecto, e: Etapa): EstadoEtapa {
  if (e.orden < p.etapa_actual || (e.orden === p.etapa_actual && p.pct_etapa >= 100)) return "hecha";
  if (e.orden === p.etapa_actual) return "en_curso";
  return "pendiente";
}

export function mediaUrl(ruta: string) {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  return `${base}/storage/v1/object/public/obra/${ruta.split("/").map(encodeURIComponent).join("/")}`;
}

const MESES = ["ene.", "feb.", "mar.", "abr.", "may.", "jun.", "jul.", "ago.", "sep.", "oct.", "nov.", "dic."];
/** "2026-12-02" → "2 dic. 2026" (sin pasar por UTC) */
export function fechaCorta(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${MESES[m - 1]} ${y}`;
}
