import type { Dict } from "@/lib/i18n/es";

/** Punto del plano en metros locales: [este, norte] */
export type Pt = [number, number];

/** Terreno anunciado en la misma zona, para comparar el precio por m² */
export type Comp = {
  id: string;
  zone: string;
  m2: number;
  /** MXN por m² */
  perM2: number;
  /** "ejidal": posesión, cesión o título parcelario. "servicios": con servicios y/o listo para escriturar */
  kind: "ejidal" | "servicios";
  view?: boolean;
};

/** Imagen con su encuadre 4:5 (`tall`) para celular */
export type Shot = { wide: string; tall?: string };

/** Desde la terraza o el balcón, exterior con el mar de fondo, exterior con el acceso y desde arriba */
export type View = "terrace" | "sea" | "hero" | "top";

/** Propuesta de construcción: lo que muestran los renders y el modelo 3D */
export type Concept = {
  id: "casa" | "departamentos";
  builtM2?: number;
  footprintM2?: number;
  levels?: number;
  units?: number;
  bedrooms?: number;
  parking?: number;
  /** Huellas sobre el plano, en metros locales */
  footprints?: Pt[][];
  /** Archivos .jpg, sin extensión, en /public/img/terreno/renders */
  images: Partial<Record<View, Shot>> & { hero: Shot };
  /** Foto real con el mismo encuadre que `terrace`: con ella se compara deslizando */
  today?: Shot;
  /** Archivo .glb, sin extensión, en /public/models/terreno. En metros, con Y hacia arriba y el norte en -Z */
  model?: string;
};

export type FormCopy = Dict["form"];
