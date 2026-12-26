import type { Concept, View } from "./types";

/**
 * "Lo que puedes construir": propuestas con renders y modelo 3D.
 * Imágenes en /public/img/terreno/renders (nombre sin .jpg) y modelos en /public/models/terreno.
 */
export const CONCEPTS: Concept[] = [
  {
    id: "casa",
    builtM2: 175,
    footprintM2: 82,
    levels: 2,
    bedrooms: 3,
    parking: 2,
    footprints: [
      [
        [10.65, 13.28],
        [16.69, 14.1],
        [14.86, 27.48],
        [8.82, 26.65],
      ],
    ],
    images: {
      terrace: { wide: "casa-terraza-b2088b", tall: "casa-terraza-vertical-6b9699" },
      sea: { wide: "casa-mar-c02552", tall: "casa-mar-vertical-fbecc2" },
      hero: { wide: "casa-exterior-cb4ae9", tall: "casa-exterior-vertical-e5035c" },
      top: { wide: "casa-planta-1b1a81", tall: "casa-planta-vertical-69322b" },
    },
    today: { wide: "hoy-terraza-287988", tall: "hoy-terraza-vertical-12635f" },
    model: "casa-14007c",
  },
  {
    id: "departamentos",
    builtM2: 437,
    footprintM2: 146,
    levels: 3,
    units: 6,
    parking: 6,
    footprints: [
      [
        [7.38, 13.54],
        [14.32, 14.49],
        [11.5, 35.09],
        [4.57, 34.15],
      ],
    ],
    images: {
      terrace: { wide: "departamentos-balcon-1d37b9", tall: "departamentos-balcon-vertical-edb037" },
      sea: { wide: "departamentos-mar-484b18", tall: "departamentos-mar-vertical-17d416" },
      hero: { wide: "departamentos-exterior-9871e1", tall: "departamentos-exterior-vertical-c64b6d" },
      top: { wide: "departamentos-planta-e93135", tall: "departamentos-planta-vertical-9efb57" },
    },
    today: { wide: "hoy-balcon-e806ad", tall: "hoy-balcon-vertical-64e50c" },
    model: "departamentos-2f0e41",
  },
];

type Plural = [one: string, many: string];

export type BuildCopy = {
  eyebrow: string;
  title: string;
  body: string;
  /** Etiqueta visible sobre cada render; la segunda es para los que van montados en una foto real */
  illustrative: string;
  illustrativeOnPhoto: string;
  stats: { built: string; footprint: string; levels: Plural; units: Plural; bedrooms: Plural; parking: Plural };
  concepts: Record<Concept["id"], { tab: string; title: string; text: string; views: Record<View, string>; alt: Record<View, string> }>;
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
  compare: { before: string; after: string; control: string; value: string };
  a11y: { concepts: string; views: string };
  note: string;
};

const es: BuildCopy = {
  eyebrow: "Ideas sobre el plano",
  title: "Lo que puedes *construir* aquí",
  body: "619 m² dan espacio para una casa con terraza o para un proyecto de rentas. Las propuestas usan las medidas del plano y miran hacia el mar.",
  illustrative: "Render ilustrativo",
  illustrativeOnPhoto: "Render ilustrativo sobre la foto real de la vista",
  stats: {
    built: "m² construidos",
    footprint: "m² de huella",
    levels: ["nivel", "niveles"],
    units: ["departamento", "departamentos"],
    bedrooms: ["recámara", "recámaras"],
    parking: ["lugar para auto", "lugares para auto"],
  },
  concepts: {
    casa: {
      tab: "Casa con terraza",
      title: "Una casa que mira al mar",
      text: "Dos niveles, terraza en la azotea y alberca del lado poniente, donde está la vista. Queda espacio para jardín y estacionamiento.",
      views: { terrace: "Terraza", sea: "Hacia el mar", hero: "Exterior", top: "Desde arriba" },
      alt: {
        terrace: "Render ilustrativo de la vista al mar desde la terraza de la casa",
        sea: "Render ilustrativo de la casa montado en una foto real, con la ciudad y el mar de fondo",
        hero: "Render ilustrativo de la casa sobre el terreno, con alberca, jardín y entrada de autos desde la calle",
        top: "Vista ilustrativa desde arriba de la casa sobre el terreno, con alberca del lado del mar y jardín al fondo",
      },
    },
    departamentos: {
      tab: "Departamentos",
      title: "Departamentos con vista",
      text: "Seis departamentos de dos recámaras para rentar, con balcones hacia el mar, terraza común en la azotea y estacionamiento del lado de la calle.",
      views: { terrace: "Balcón", sea: "Hacia el mar", hero: "Exterior", top: "Desde arriba" },
      alt: {
        terrace: "Render ilustrativo de la vista al mar desde un balcón del tercer nivel",
        sea: "Render ilustrativo del edificio montado en una foto real, con la ciudad y el mar de fondo",
        hero: "Render ilustrativo de un edificio de tres niveles sobre el terreno, con balcones y estacionamiento",
        top: "Vista ilustrativa desde arriba del edificio sobre el terreno, con terraza en la azotea y seis lugares para auto",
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
    before: "Hoy",
    after: "Lo que puede ser",
    control: "Comparar la foto de hoy con el render",
    value: "{n}% de la imagen muestra la foto de hoy",
  },
  a11y: { concepts: "Propuestas", views: "Imágenes de la propuesta" },
  note: "Son ideas ilustrativas hechas con las medidas del plano, no un proyecto autorizado. Lo que se puede construir depende del uso de suelo, la topografía, los permisos y la solución de agua y drenaje.",
};

const en: BuildCopy = {
  eyebrow: "Ideas on the survey",
  title: "What you could *build* here",
  body: "6,663 sq ft (619 m²) leaves room for a home with a terrace or a rental project. These ideas use the measurements in the survey and face the ocean.",
  illustrative: "Illustrative render",
  illustrativeOnPhoto: "Illustrative render over a real photo of the view",
  stats: {
    built: "m² built",
    footprint: "m² footprint",
    levels: ["level", "levels"],
    units: ["apartment", "apartments"],
    bedrooms: ["bedroom", "bedrooms"],
    parking: ["parking spot", "parking spots"],
  },
  concepts: {
    casa: {
      tab: "Home with terrace",
      title: "A home that faces the ocean",
      text: "Two floors, a rooftop terrace and a pool on the west side, where the view is. There is still room for a garden and parking.",
      views: { terrace: "Terrace", sea: "Ocean view", hero: "Exterior", top: "From above" },
      alt: {
        terrace: "Illustrative render of the ocean view from the home's terrace",
        sea: "Illustrative render of the home over a real photo, with the city and the ocean behind it",
        hero: "Illustrative render of the home on the lot, with a pool, a garden and a driveway from the street",
        top: "Illustrative view from above of the home on the lot, with the pool on the ocean side and the garden at the back",
      },
    },
    departamentos: {
      tab: "Apartments",
      title: "Apartments with a view",
      text: "Six two-bedroom apartments to rent out, with balconies toward the ocean, a shared rooftop terrace and parking on the street side.",
      views: { terrace: "Balcony", sea: "Ocean view", hero: "Exterior", top: "From above" },
      alt: {
        terrace: "Illustrative render of the ocean view from a third-floor balcony",
        sea: "Illustrative render of the building over a real photo, with the city and the ocean behind it",
        hero: "Illustrative render of a three-story building on the lot, with balconies and parking",
        top: "Illustrative view from above of the building on the lot, with a rooftop terrace and six parking spots",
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
    before: "Today",
    after: "What it could be",
    control: "Compare today's photo with the render",
    value: "{n}% of the image shows today's photo",
  },
  a11y: { concepts: "Ideas", views: "Images of the idea" },
  note: "These are illustrative ideas based on the survey, not an approved project. What can be built depends on zoning, topography, permits and how water and sewage are handled.",
};

export const renders: { es: BuildCopy; en: BuildCopy } = { es, en };
