import type { Concept, Pt } from "./types";

/**
 * "Lo que puedes construir": propuestas con renders y modelo 3D.
 * Imágenes en /public/img/terreno/renders (nombre sin .jpg) y modelos en /public/models/terreno.
 * Mientras CONCEPTS esté vacío, la sección muestra las ideas con bloques a escala sobre el lote.
 */
export const CONCEPTS: Concept[] = [];

/** Foto real y la misma toma con la propuesta montada: rutas completas, mismo encuadre y tamaño */
export type BeforeAfterImages = {
  before: string;
  after: string;
  /** object-position del recorte, por ejemplo "50% 60%" */
  position?: string;
};
export const BEFORE_AFTER: BeforeAfterImages | null = null;

/** Volumen a escala sobre el lote: huella en metros locales, altura y si queda para una segunda etapa */
export type Block = { at: Pt; w: number; d: number; h: number; base?: number; tone: "casa" | "terraza" | "despues" };

type Plural = [one: string, many: string];

export type BuildCopy = {
  eyebrow: string;
  title: string;
  body: string;
  /** Etiqueta visible sobre cada render */
  illustrative: string;
  views: { hero: string; terrace: string; top: string };
  stats: { built: string; footprint: string; levels: Plural; units: Plural; bedrooms: Plural; parking: Plural };
  concepts: Record<Concept["id"], { tab: string; title: string; text: string; alt: { hero: string; terrace: string; top: string } }>;
  plan: { title: string; alt: string; sea: string; street: string; north: string; scale: string; lot: string; building: string };
  viewer: {
    open: string;
    close: string;
    alt: string;
    hint: string;
    loading: string;
    error: string;
    zoomIn: string;
    zoomOut: string;
    sea: string;
    ar: string;
  };
  compare: { title: string; body: string; before: string; after: string; control: string; value: string; note: string };
  ideas: { title: string; text: string; blocks: Block[] }[];
  ideasAlt: string;
  ideasNote: string;
  a11y: { concepts: string; views: string; ideas: string };
  note: string;
};

/**
 * Bloques de las ideas. `at` es la esquina sur-poniente en metros a lo largo del lado poniente:
 * [distancia al lindero poniente, distancia desde el vértice sur-poniente hacia el norte].
 */
const BLOCKS = {
  casa: [
    { at: [2, 9], w: 11, d: 13, h: 3.2, tone: "casa" },
    { at: [6, 9], w: 7, d: 13, h: 3.2, base: 3.2, tone: "casa" },
    { at: [2, 9], w: 4, d: 13, h: 0.35, base: 3.2, tone: "terraza" },
  ],
  rentas: [
    { at: [2, 8], w: 9, d: 10, h: 6.2, tone: "casa" },
    { at: [2, 20], w: 8, d: 10, h: 6.2, tone: "casa" },
    { at: [2, 8], w: 9, d: 10, h: 0.35, base: 6.2, tone: "terraza" },
    { at: [2, 20], w: 8, d: 10, h: 0.35, base: 6.2, tone: "terraza" },
  ],
  etapas: [
    { at: [2, 8], w: 9, d: 10, h: 3.2, tone: "casa" },
    { at: [2, 8], w: 9, d: 10, h: 3.2, base: 3.2, tone: "despues" },
    { at: [2, 21], w: 8, d: 9, h: 3.2, tone: "despues" },
  ],
} satisfies Record<string, Block[]>;

const es: BuildCopy = {
  eyebrow: "Ideas sobre el plano",
  title: "Lo que puedes *construir* aquí",
  body: "619 m² dan espacio para una casa con terraza o para un proyecto de rentas. Las propuestas usan las medidas del plano y miran hacia el mar.",
  illustrative: "Render ilustrativo",
  views: { hero: "Exterior", terrace: "Terraza", top: "Planta" },
  stats: {
    built: "m² construidos",
    footprint: "m² de huella",
    levels: ["nivel", "niveles"],
    units: ["unidad", "unidades"],
    bedrooms: ["recámara", "recámaras"],
    parking: ["cajón", "cajones"],
  },
  concepts: {
    casa: {
      tab: "Casa con terraza",
      title: "Una casa que mira al mar",
      text: "La terraza va hacia el poniente, donde está la vista. El resto del lote queda para jardín y estacionamiento.",
      alt: {
        hero: "Render ilustrativo de una casa con terraza sobre el terreno, orientada al mar",
        terrace: "Render ilustrativo de la vista al mar desde la terraza de la casa",
        top: "Planta ilustrativa de la casa sobre el terreno, con el norte arriba",
      },
    },
    departamentos: {
      tab: "Departamentos",
      title: "Departamentos con vista",
      text: "Varias unidades para rentar o vender, con los balcones hacia el mar y el acceso por la calle.",
      alt: {
        hero: "Render ilustrativo de un edificio de departamentos sobre el terreno, orientado al mar",
        terrace: "Render ilustrativo de la vista al mar desde un departamento",
        top: "Planta ilustrativa del edificio sobre el terreno, con el norte arriba",
      },
    },
  },
  plan: {
    title: "Así queda en el lote",
    alt: "Plano a escala del terreno de 619 m² con la huella de la propuesta; el lado más largo mira al mar",
    sea: "Al mar",
    street: "Calle",
    north: "N",
    scale: "10 m",
    lot: "Lote",
    building: "Construcción",
  },
  viewer: {
    open: "Ver en 3D",
    close: "Cerrar el 3D",
    alt: "Modelo 3D ilustrativo sobre el terreno. Se puede girar.",
    hint: "Arrastra para girar",
    loading: "Cargando el modelo",
    error: "Este equipo no pudo mostrar el modelo 3D. Las imágenes muestran la misma propuesta.",
    zoomIn: "Acercar",
    zoomOut: "Alejar",
    sea: "Al mar",
    ar: "Verlo en el terreno",
  },
  compare: {
    title: "Hoy, y lo que *puede ser*.",
    body: "La misma foto del terreno, con la propuesta encima. Desliza para comparar.",
    before: "Hoy",
    after: "Lo que puede ser",
    control: "Comparar la foto de hoy con el render",
    value: "{n}% de la imagen muestra la foto de hoy",
    note: "Render ilustrativo sobre una foto real del lugar.",
  },
  ideas: [
    {
      title: "Casa con terraza al mar",
      text: "Sube la terraza a un segundo nivel y dale a la vista el mejor lugar de la casa.",
      blocks: BLOCKS.casa,
    },
    {
      title: "Departamentos o rentas",
      text: "Proyecta más de una unidad y deja espacio para estacionar dentro del lote.",
      blocks: BLOCKS.rentas,
    },
    {
      title: "Construcción por etapas",
      text: "Empieza con lo que necesitas hoy y reserva el resto del terreno para después.",
      blocks: BLOCKS.etapas,
    },
  ],
  ideasAlt: "Dibujo a escala del terreno de 619 m² con volúmenes de ejemplo: {idea}. El mar queda al fondo.",
  ideasNote: "Volúmenes de ejemplo, a escala con las medidas del plano.",
  a11y: { concepts: "Propuestas", views: "Imágenes de la propuesta", ideas: "Ideas para construir" },
  note: "Son ideas ilustrativas hechas con las medidas del plano, no un proyecto autorizado. Lo que se puede construir depende del uso de suelo, la topografía y los permisos.",
};

const en: BuildCopy = {
  eyebrow: "Ideas on the survey",
  title: "What you could *build* here",
  body: "6,663 sq ft (619 m²) leaves room for a home with a terrace or a rental project. These ideas use the measurements in the survey and face the ocean.",
  illustrative: "Illustrative render",
  views: { hero: "Exterior", terrace: "Terrace", top: "Site plan" },
  stats: {
    built: "m² built",
    footprint: "m² footprint",
    levels: ["level", "levels"],
    units: ["unit", "units"],
    bedrooms: ["bedroom", "bedrooms"],
    parking: ["parking spot", "parking spots"],
  },
  concepts: {
    casa: {
      tab: "Home with terrace",
      title: "A home that faces the ocean",
      text: "The terrace looks west, where the view is. The rest of the lot stays open for a garden and parking.",
      alt: {
        hero: "Illustrative render of a home with a terrace on the lot, facing the ocean",
        terrace: "Illustrative render of the ocean view from the home's terrace",
        top: "Illustrative site plan of the home on the lot, north up",
      },
    },
    departamentos: {
      tab: "Apartments",
      title: "Apartments with a view",
      text: "Several units to rent or sell, with balconies toward the ocean and access from the street.",
      alt: {
        hero: "Illustrative render of an apartment building on the lot, facing the ocean",
        terrace: "Illustrative render of the ocean view from an apartment",
        top: "Illustrative site plan of the building on the lot, north up",
      },
    },
  },
  plan: {
    title: "How it sits on the lot",
    alt: "Scale drawing of the 619 m² lot with the footprint of the idea; the longest side faces the ocean",
    sea: "To the ocean",
    street: "Street",
    north: "N",
    scale: "10 m",
    lot: "Lot",
    building: "Building",
  },
  viewer: {
    open: "View in 3D",
    close: "Close 3D",
    alt: "Illustrative 3D model on the lot. You can rotate it.",
    hint: "Drag to rotate",
    loading: "Loading the model",
    error: "This device could not show the 3D model. The images show the same idea.",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    sea: "To the ocean",
    ar: "See it on the lot",
  },
  compare: {
    title: "Today, and what it *could be*.",
    body: "The same photo of the lot, with the idea on top. Slide to compare.",
    before: "Today",
    after: "What it could be",
    control: "Compare today's photo with the render",
    value: "{n}% of the image shows today's photo",
    note: "Illustrative render over a real photo of the place.",
  },
  ideas: [
    {
      title: "Home with an ocean terrace",
      text: "Put the terrace on the second floor and give the view the best spot in the house.",
      blocks: BLOCKS.casa,
    },
    {
      title: "Apartments or rentals",
      text: "Plan more than one unit and leave room to park inside the lot.",
      blocks: BLOCKS.rentas,
    },
    {
      title: "Build in stages",
      text: "Start with what you need today and keep the rest of the lot for later.",
      blocks: BLOCKS.etapas,
    },
  ],
  ideasAlt: "Scale drawing of the 619 m² lot with sample volumes: {idea}. The ocean is in the background.",
  ideasNote: "Sample volumes, to scale with the survey.",
  a11y: { concepts: "Ideas", views: "Images of the idea", ideas: "Ideas for building" },
  note: "These are illustrative ideas based on the survey, not an approved project. What can be built depends on zoning, topography and permits.",
};

export const renders: { es: BuildCopy; en: BuildCopy } = { es, en };
