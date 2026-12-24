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
  /** Archivos .jpg, sin extensión, en /public/img/terreno/renders. Los `Tall` son 4:5, para celular */
  images: {
    hero: string;
    heroTall?: string;
    terrace?: string;
    terraceTall?: string;
    /** Foto real con el mismo encuadre que `terrace`: con ella la terraza se compara deslizando */
    today?: string;
    todayTall?: string;
    /** Vista desde arriba: con el mar arriba en `top` y con el norte arriba en `topTall` */
    top?: string;
    topTall?: string;
  };
  /** GLB en /public/models/terreno */
  model?: string;
};

export type FormCopy = Dict["form"];
