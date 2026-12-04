import { es, type Dict } from "@/lib/i18n/es";
import { en } from "@/lib/i18n/en";
import type { Lang } from "@/lib/site";

/**
 * Oportunidad fuera del portafolio principal: casa en San Carlos (Privada Monarca), Ensenada.
 * Página sin enlaces desde el sitio, sin sitemap y con noindex: solo la ve quien tiene el link.
 * No se menciona al listado de origen ni a otra inmobiliaria; las fotos viven en /public.
 * Datos del anuncio (dic. 2026): $170,000 USD, 3 recámaras, 2 baños, 121.16 m² de construcción,
 * 400 m² de terreno, una planta, condición excelente, C.P. 22798. Tiempos en auto según Google Maps.
 */

export const CASA_SC = {
  priceUsd: 170_000,
  lotM2: 400,
  builtM2: 121.16,
  beds: 3,
  baths: 2,
  /** Pin del anuncio (ubicado con los negocios vecinos del mapa) */
  lat: 31.7623,
  lng: -116.5624,
  img: (name: string) => `/img/oportunidades/casa-san-carlos/${name}.jpg`,
  /** Lo que se guarda en leads.origen (máx. 40 caracteres) para filtrar estos leads en Supabase */
  origin: "casa-san-carlos",
} as const;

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
  | "trend";

type Photo = { name: string; alt: string; caption: string };

export type CasaCopy = {
  meta: { title: string; description: string };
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
  };
  facts: { value: number; decimals?: number; suffix: string; label: string }[];
  land: {
    eyebrow: string;
    title: string;
    body: string[];
    bar: { built: string; free: string; total: string; note: string };
    ideasTitle: string;
    ideas: { icon: IconKey; title: string; text: string }[];
    disclaimer: string;
    photoTag: string;
  };
  house: {
    eyebrow: string;
    title: string;
    body: string;
    features: { icon: IconKey; label: string }[];
    tiles: Photo[];
  };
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

const IMG_ALT_ES = {
  aerea: "Vista aérea de la casa de una planta con techo de teja asfáltica en Privada Monarca, San Carlos",
};

const esCopy: CasaCopy = {
  meta: {
    title: "Casa en San Carlos, Ensenada · 400 m² de terreno · $170,000 USD | Legacy Capital",
    description:
      "Casa estilo americano de 3 recámaras y 2 baños en una planta, sobre 400 m² de terreno en Privada Monarca, San Carlos. A 11 minutos del Baja Country Club. Agenda tu visita con Legacy Capital.",
  },
  a11y: {
    skip: "Saltar al contenido",
    close: "Cerrar",
    prev: "Foto anterior",
    next: "Foto siguiente",
    gallery: "Galería de fotos de la casa",
    quick: "Acciones rápidas",
  },
  langSwitch: { label: "English", href: "/en/opportunities/san-carlos-home" },
  topbar: { badge: "Oportunidad seleccionada", whatsapp: "Pregúntale a Fran" },
  hero: {
    eyebrow: "San Carlos · Ensenada, B.C.",
    title: "Vive hoy. *Construye* después.",
    subtitle:
      "Casa estilo americano de una sola planta en Privada Monarca: 121 m² construidos sobre un terreno de 400 m², lista para habitar y con espacio de sobra para crecer. A 11 minutos del Baja Country Club.",
    priceLabel: "Precio",
    priceNote: "≈ {mxn} MXN al tipo de cambio de referencia",
    specs: [
      { icon: "bed", label: "3 recámaras" },
      { icon: "bath", label: "2 baños" },
      { icon: "ruler", label: "121 m² de construcción" },
      { icon: "lot", label: "400 m² de terreno" },
    ],
    ctaPrimary: "Agendar visita",
    ctaSecondary: "WhatsApp",
    photosBadge: "20 fotos",
  },
  facts: [
    { value: 400, suffix: " m²", label: "de terreno" },
    { value: 121.16, decimals: 2, suffix: " m²", label: "construidos en una planta" },
    { value: 3, suffix: "", label: "recámaras y 2 baños" },
    { value: 11, suffix: " min", label: "al Baja Country Club" },
  ],
  land: {
    eyebrow: "01 · La oportunidad",
    title: "El valor está en el *terreno*.",
    body: [
      "Casi nunca se encuentra una casa terminada y en excelente estado sobre 400 m² de terreno a este precio. Aquí la casa ocupa una sola planta y la mayor parte del terreno sigue libre.",
      "Puedes mudarte desde el primer día y crecer a tu ritmo: ampliar, construir una suite independiente para rentar o hacer el patio que siempre quisiste. Sin vender ni volver a comprar.",
    ],
    bar: {
      built: "Construido",
      free: "Espacio para crecer",
      total: "Terreno total: 400 m²",
      note: "Terreno (400 m²) menos construcción (121.16 m²) en una planta. Incluye patio, cochera y áreas exteriores.",
    },
    ideasTitle: "Ideas para el terreno",
    ideas: [
      { icon: "house", title: "Ampliar la casa", text: "Una recámara más, un estudio o un cuarto de juegos." },
      { icon: "key", title: "Suite para rentar", text: "Una casita independiente que genere ingresos." },
      { icon: "pool", title: "Alberca o jacuzzi", text: "El clima de Ensenada lo pide casi todo el año." },
      { icon: "fire", title: "Asador y palapa", text: "Carne asada con familia y amigos en tu propio patio." },
      { icon: "van", title: "Cochera para RV o lancha", text: "Espacio para el motorhome, el remolque o la lancha." },
      { icon: "plant", title: "Huerto y jardín", text: "Tierra de valle: árboles frutales y hortalizas." },
    ],
    disclaimer: "Toda ampliación está sujeta a los permisos municipales y a una revisión estructural.",
    photoTag: "El terreno visto desde el aire",
  },
  house: {
    eyebrow: "02 · La casa",
    title: "Estilo americano, *una sola planta*.",
    body:
      "Techos altos en la sala y las recámaras, pisos de porcelanato tipo madera, cocina equipada con gabinetes de madera y un porche techado para la sombra de la tarde. Todo en un nivel: cómoda para niños, para el retiro y para quien no quiere escaleras.",
    features: [
      { icon: "bed", label: "3 recámaras" },
      { icon: "bath", label: "2 baños completos" },
      { icon: "cooking", label: "Cocina equipada" },
      { icon: "stack", label: "Una sola planta" },
      { icon: "garage", label: "Estacionamiento techado" },
      { icon: "sun", label: "Patio y porche techado" },
      { icon: "car", label: "Facilidad para estacionarse" },
      { icon: "house", label: "Condición: excelente" },
    ],
    tiles: [
      { name: "sala", alt: "Sala con techos altos, sofá y ventanales con cortinas", caption: "Sala con techos altos" },
      { name: "cocina", alt: "Cocina con gabinetes de madera, estufa y tarja bajo la ventana", caption: "Cocina equipada" },
      { name: "porche", alt: "Porche techado con plafón de madera frente a la puerta principal", caption: "Porche techado" },
      { name: "recamara-principal", alt: "Recámara con cama matrimonial, ventana y piso de porcelanato", caption: "3 recámaras" },
      { name: "bano-2", alt: "Baño completo con regadera, lavabo y sanitario", caption: "2 baños completos" },
    ],
  },
  gallery: {
    eyebrow: "Recorrido",
    title: "Recorre la casa *foto por foto*.",
    hint: "Toca una foto para verla en grande.",
    photos: [
      { name: "aerea-casa", alt: IMG_ALT_ES.aerea, caption: "Vista aérea" },
      { name: "fachada", alt: "Fachada de la casa con cochera techada y reflector", caption: "Fachada" },
      { name: "porche", alt: "Porche techado con plafón de madera", caption: "Porche techado" },
      { name: "sala", alt: "Sala con techos altos y sofá", caption: "Sala" },
      { name: "sala-comedor", alt: "Sala y comedor integrados con lámpara colgante", caption: "Sala y comedor" },
      { name: "comedor", alt: "Comedor de madera junto a la ventana", caption: "Comedor" },
      { name: "cocina", alt: "Cocina con gabinetes de madera y estufa", caption: "Cocina" },
      { name: "recamara-principal", alt: "Recámara con cama matrimonial", caption: "Recámara" },
      { name: "recamara", alt: "Recámara con techo alto y dos ventanas", caption: "Recámara" },
      { name: "bano-1", alt: "Baño con regadera y lavabo flotante", caption: "Baño" },
      { name: "bano-2", alt: "Baño con regadera, lavabo y sanitario", caption: "Baño" },
      { name: "fachada-cochera", alt: "Frente de la casa con estacionamiento techado", caption: "Estacionamiento techado" },
      { name: "aerea-terreno", alt: "Vista aérea del terreno detrás de la casa", caption: "El terreno desde el aire" },
      { name: "terreno-patio", alt: "Patio amplio de tierra visto desde el porche", caption: "Patio" },
      { name: "terreno-trasero", alt: "Parte trasera del terreno con malla perimetral", caption: "Terreno trasero" },
      { name: "pasillo-lateral", alt: "Pasillo lateral con piso de concreto, barda y tinaco", caption: "Pasillo lateral" },
      { name: "entrada-privada", alt: "Letrero de Privada Monarca en la entrada bardeada", caption: "Entrada a Privada Monarca" },
      { name: "acceso-privada", alt: "Acceso a Privada Monarca desde la calle pavimentada", caption: "Acceso desde la vialidad principal" },
      { name: "calle-privada", alt: "Calle interior de la privada con bardas a los lados", caption: "Calle interior" },
      { name: "aerea-zona", alt: "Vista aérea de la avenida de San Carlos hacia la bahía", caption: "San Carlos desde el aire" },
    ],
  },
  location: {
    eyebrow: "03 · Ubicación",
    title: "Entre el *golf* y el mar.",
    body:
      "San Carlos es una de las zonas con mayor proyección de Ensenada: nuevas privadas, casas de descanso y el Baja Country Club a la vuelta. La privada tiene salida directa a la vialidad principal, así que llegas en minutos al campo de golf, a la playa y a la ciudad.",
    address: "Privada Monarca, San Carlos (Ejido Nacionalista), Ensenada, B.C. 22798",
    mapTitle: "Mapa de la ubicación de la casa en San Carlos, Ensenada",
    openMaps: "Abrir en Google Maps",
    nearby: [
      { icon: "golf", place: "Baja Country Club", time: "11 min", distance: "5 km", note: "Campo de golf y casa club" },
      { icon: "waves", place: "Estero Beach", time: "17 min", distance: "7.7 km", note: "Playa, estero y resort" },
      { icon: "city", place: "Centro de Ensenada", time: "25 min", distance: "13 km", note: "Malecón, servicios y escuelas" },
      { icon: "border", place: "Garita de San Ysidro", time: "2 h 30 min", distance: "131 km", note: "Frontera con San Diego" },
    ],
    source: "Tiempos aproximados en auto según Google Maps; varían con el tráfico.",
  },
  audience: {
    eyebrow: "04 · Para quién es",
    title: "Una casa, *cuatro* maneras de aprovecharla.",
    items: [
      {
        icon: "house",
        title: "Tu primera casa en Ensenada",
        text: "Lista para habitar, en una planta y con patio para los niños y las mascotas. Te mudas sin remodelar.",
      },
      {
        icon: "golf",
        title: "Si te gusta el golf",
        text: "El Baja Country Club queda a 11 minutos. Una casa de descanso para jugar los fines de semana.",
      },
      {
        icon: "users",
        title: "Para rentar",
        text: "Mexicoamericanos que visitan a su familia y golfistas o turistas de Estados Unidos que vienen al campo y a Estero Beach. También hay demanda de renta a largo plazo.",
      },
      {
        icon: "trend",
        title: "Patrimonio que crece",
        text: "Compras casa y terreno juntos y construyes por etapas, al ritmo de tu bolsillo, en una zona que se sigue desarrollando.",
      },
    ],
  },
  process: {
    eyebrow: "05 · Cómo comprarla",
    title: "Te acompaño de la visita a la *escritura*.",
    intro:
      "Soy Fran Morishita, de Legacy Capital Real Estate. Te muestro la casa en persona o por videollamada, resuelvo tus dudas sobre el terreno y la zona, y te acompaño en cada paso de la compra.",
    steps: [
      { title: "Visita", text: "Recorre la casa y el terreno en San Carlos, o te la muestro en vivo por videollamada." },
      { title: "Revisión", text: "Revisamos juntos la documentación de la propiedad y la forma de pago que más te conviene." },
      { title: "Escritura", text: "Firmas ante notario en Ensenada y recibes tu casa con su terreno de 400 m²." },
    ],
    advisorRole: "CEO, Legacy Capital Real Estate",
  },
  visit: {
    eyebrow: "Agenda tu visita",
    title: "Conócela *antes* que alguien más.",
    body: "Déjame tus datos y te escribo hoy mismo por WhatsApp para coordinar el día y la hora.",
    bullets: ["Visita presencial o por videollamada", "Respuesta el mismo día", "Sin compromiso"],
  },
  form: {
    ...es.form,
    projects: [
      { value: "preventa", label: "Casa en San Carlos", wa: "la casa en San Carlos" },
      { value: "vinedos", label: "Casa en San Carlos", wa: "la casa en San Carlos" },
      { value: "general", label: "Casa en San Carlos", wa: "la casa en San Carlos" },
    ],
    messagePh: "¿Qué día te gustaría verla? ¿Alguna duda sobre el terreno?",
    visitMode: "¿Cómo quieres conocerla?",
    visitModes: [
      { value: "presencial", label: "Visita en San Carlos" },
      { value: "videollamada", label: "Videollamada" },
    ],
    submit: "Agendar visita",
    submitVisit: "Agendar visita",
    reassurance: "Te respondo el mismo día.",
    success: {
      ...es.form.success,
      body: "Te escribiré por WhatsApp hoy mismo para coordinar tu visita a la casa en San Carlos.",
      fallback: "Si prefieres, escríbeme ahora por WhatsApp con el botón de abajo.",
      whatsapp: "Escribir por WhatsApp",
    },
    waMessage:
      "Hola Fran, soy {name}. Me interesa la casa en San Carlos, Privada Monarca ($170,000 USD, 400 m² de terreno). ¿Me compartes más detalles y horarios para visitarla?",
    waGeneric:
      "Hola Fran, me interesa la casa en San Carlos, Privada Monarca ($170,000 USD, 400 m² de terreno). ¿Me das más información?",
  },
  footer: {
    legal:
      "Precio y disponibilidad sujetos a cambio sin previo aviso. Superficies aproximadas según la información de la propiedad. Las ampliaciones requieren permisos municipales. Fotografías de la propiedad.",
    privacy: "Aviso de privacidad",
    rights: "Legacy Capital Real Estate · Ensenada, Baja California",
  },
  mobileBar: { visit: "Agendar visita", whatsapp: "WhatsApp" },
};

const enCopy: CasaCopy = {
  meta: {
    title: "Home in San Carlos, Ensenada · 4,306 sq ft lot · $170,000 USD | Legacy Capital",
    description:
      "Single-story, American-style 3-bed, 2-bath home on a 4,306 sq ft (400 m²) lot in Privada Monarca, San Carlos. 11 minutes from Baja Country Club. Book a tour with Legacy Capital.",
  },
  a11y: {
    skip: "Skip to content",
    close: "Close",
    prev: "Previous photo",
    next: "Next photo",
    gallery: "Photo gallery of the home",
    quick: "Quick actions",
  },
  langSwitch: { label: "Español", href: "/oportunidades/casa-san-carlos" },
  topbar: { badge: "Hand-picked opportunity", whatsapp: "Ask Fran" },
  hero: {
    eyebrow: "San Carlos · Ensenada, Baja California",
    title: "Live in it now. *Build* later.",
    subtitle:
      "A single-story, American-style home in Privada Monarca: 1,304 sq ft built on a 4,306 sq ft lot. Move-in ready, with plenty of room to grow. 11 minutes from Baja Country Club.",
    priceLabel: "Price",
    priceNote: "Listed in US dollars",
    specs: [
      { icon: "bed", label: "3 bedrooms" },
      { icon: "bath", label: "2 bathrooms" },
      { icon: "ruler", label: "1,304 sq ft (121 m²)" },
      { icon: "lot", label: "4,306 sq ft lot (400 m²)" },
    ],
    ctaPrimary: "Book a tour",
    ctaSecondary: "WhatsApp",
    photosBadge: "20 photos",
  },
  facts: [
    { value: 4306, suffix: " sq ft", label: "lot (400 m²)" },
    { value: 1304, suffix: " sq ft", label: "single story (121 m²)" },
    { value: 3, suffix: "", label: "bedrooms and 2 baths" },
    { value: 11, suffix: " min", label: "to Baja Country Club" },
  ],
  land: {
    eyebrow: "01 · The opportunity",
    title: "The value is in the *land*.",
    body: [
      "It's rare to find a finished home in excellent condition on a 4,306 sq ft lot at this price. The house is all on one level, so most of the lot is still open.",
      "Move in on day one and grow at your own pace: add on, build a separate rental suite or create the backyard you always wanted. No need to sell and buy again.",
    ],
    bar: {
      built: "Built",
      free: "Room to grow",
      total: "Total lot: 400 m² (4,306 sq ft)",
      note: "Lot (400 m²) minus the single-story home (121.16 m²). Includes yard, carport and outdoor areas.",
    },
    ideasTitle: "Ideas for the lot",
    ideas: [
      { icon: "house", title: "Add on", text: "One more bedroom, a home office or a game room." },
      { icon: "key", title: "Rental suite", text: "A separate casita that brings in income." },
      { icon: "pool", title: "Pool or hot tub", text: "Ensenada's mild climate makes it a year-round treat." },
      { icon: "fire", title: "Grill and palapa", text: "Carne asada with family and friends in your own yard." },
      { icon: "van", title: "RV or boat parking", text: "Room for the motorhome, the trailer or the boat." },
      { icon: "plant", title: "Garden and orchard", text: "Valley soil: fruit trees and a vegetable garden." },
    ],
    disclaimer: "Any addition is subject to municipal permits and a structural review.",
    photoTag: "The lot from above",
  },
  house: {
    eyebrow: "02 · The home",
    title: "American style, *all on one level*.",
    body:
      "High ceilings in the living room and bedrooms, wood-look porcelain floors, an equipped kitchen with wood cabinets and a covered porch for afternoon shade. Everything on one floor: easy for kids, for retirement and for anyone who'd rather skip the stairs.",
    features: [
      { icon: "bed", label: "3 bedrooms" },
      { icon: "bath", label: "2 full bathrooms" },
      { icon: "cooking", label: "Equipped kitchen" },
      { icon: "stack", label: "Single story" },
      { icon: "garage", label: "Covered parking" },
      { icon: "sun", label: "Yard and covered porch" },
      { icon: "car", label: "Easy parking" },
      { icon: "house", label: "Condition: excellent" },
    ],
    tiles: [
      { name: "sala", alt: "Living room with high ceilings, sofa and curtained windows", caption: "High-ceiling living room" },
      { name: "cocina", alt: "Kitchen with wood cabinets, range and sink under the window", caption: "Equipped kitchen" },
      { name: "porche", alt: "Covered porch with wood ceiling in front of the main door", caption: "Covered porch" },
      { name: "recamara-principal", alt: "Bedroom with queen bed, window and porcelain floor", caption: "3 bedrooms" },
      { name: "bano-2", alt: "Full bathroom with shower, sink and toilet", caption: "2 full bathrooms" },
    ],
  },
  gallery: {
    eyebrow: "Tour",
    title: "Walk through the home *photo by photo*.",
    hint: "Tap a photo to see it full size.",
    photos: [
      { name: "aerea-casa", alt: "Aerial view of the single-story home with shingle roof in Privada Monarca, San Carlos", caption: "Aerial view" },
      { name: "fachada", alt: "Front of the home with covered carport and floodlight", caption: "Front" },
      { name: "porche", alt: "Covered porch with wood ceiling", caption: "Covered porch" },
      { name: "sala", alt: "Living room with high ceilings and sofa", caption: "Living room" },
      { name: "sala-comedor", alt: "Open living and dining area with pendant lamp", caption: "Living and dining" },
      { name: "comedor", alt: "Wood dining table by the window", caption: "Dining room" },
      { name: "cocina", alt: "Kitchen with wood cabinets and range", caption: "Kitchen" },
      { name: "recamara-principal", alt: "Bedroom with queen bed", caption: "Bedroom" },
      { name: "recamara", alt: "Bedroom with high ceiling and two windows", caption: "Bedroom" },
      { name: "bano-1", alt: "Bathroom with shower and floating sink", caption: "Bathroom" },
      { name: "bano-2", alt: "Bathroom with shower, sink and toilet", caption: "Bathroom" },
      { name: "fachada-cochera", alt: "Front of the home with covered parking", caption: "Covered parking" },
      { name: "aerea-terreno", alt: "Aerial view of the lot behind the home", caption: "The lot from above" },
      { name: "terreno-patio", alt: "Wide yard seen from the porch", caption: "Yard" },
      { name: "terreno-trasero", alt: "Back of the lot with perimeter fence", caption: "Back of the lot" },
      { name: "pasillo-lateral", alt: "Side walkway with concrete floor, block wall and water tank", caption: "Side walkway" },
      { name: "entrada-privada", alt: "Privada Monarca sign at the walled entrance", caption: "Privada Monarca entrance" },
      { name: "acceso-privada", alt: "Entrance to Privada Monarca from the paved road", caption: "Access from the main road" },
      { name: "calle-privada", alt: "Inner street of the community with walls on both sides", caption: "Inner street" },
      { name: "aerea-zona", alt: "Aerial view of the San Carlos avenue toward the bay", caption: "San Carlos from above" },
    ],
  },
  location: {
    eyebrow: "03 · Location",
    title: "Between the *golf course* and the ocean.",
    body:
      "San Carlos is one of Ensenada's fastest-growing areas: new gated communities, weekend homes and Baja Country Club around the corner. The community opens straight onto the main road, so the golf course, the beach and the city are minutes away.",
    address: "Privada Monarca, San Carlos (Ejido Nacionalista), Ensenada, B.C. 22798, Mexico",
    mapTitle: "Map of the home's location in San Carlos, Ensenada",
    openMaps: "Open in Google Maps",
    nearby: [
      { icon: "golf", place: "Baja Country Club", time: "11 min", distance: "3.1 mi", note: "Golf course and clubhouse" },
      { icon: "waves", place: "Estero Beach", time: "17 min", distance: "4.8 mi", note: "Beach, estuary and resort" },
      { icon: "city", place: "Downtown Ensenada", time: "25 min", distance: "8 mi", note: "Malecón, services and schools" },
      { icon: "border", place: "San Ysidro border crossing", time: "2 h 30 min", distance: "81 mi", note: "Border with San Diego" },
    ],
    source: "Approximate drive times from Google Maps; they vary with traffic.",
  },
  audience: {
    eyebrow: "04 · Who it's for",
    title: "One home, *four* ways to make the most of it.",
    items: [
      {
        icon: "house",
        title: "Your first home in Ensenada",
        text: "Move-in ready, single story, with a yard for kids and pets. No remodeling needed.",
      },
      {
        icon: "golf",
        title: "If you love golf",
        text: "Baja Country Club is 11 minutes away. A weekend home to play every time you come down.",
      },
      {
        icon: "users",
        title: "To rent out",
        text: "Mexican-American families visiting relatives, and US golfers and travelers coming for the course and Estero Beach. There's long-term rental demand too.",
      },
      {
        icon: "trend",
        title: "Wealth that grows",
        text: "Buy the home and the land together and build in stages, at your own pace, in an area that keeps developing.",
      },
    ],
  },
  process: {
    eyebrow: "05 · How to buy it",
    title: "With you from the tour to the *deed*.",
    intro:
      "I'm Fran Morishita, with Legacy Capital Real Estate. I'll show you the home in person or on a video call, answer your questions about the lot and the area, and walk you through every step of the purchase, in English or Spanish.",
    steps: [
      { title: "Tour", text: "Walk the home and the lot in San Carlos, or I'll show it to you live on a video call." },
      { title: "Review", text: "We go over the property documents together and the payment option that suits you best." },
      { title: "Closing", text: "You sign before a notary in Ensenada and receive your home with its 4,306 sq ft lot." },
    ],
    advisorRole: "CEO, Legacy Capital Real Estate",
  },
  visit: {
    eyebrow: "Book your tour",
    title: "See it *before* someone else does.",
    body: "Leave your details and I'll message you on WhatsApp today to set a day and time.",
    bullets: ["In person or by video call", "Same-day reply", "No obligation"],
  },
  form: {
    ...en.form,
    projects: [
      { value: "preventa", label: "Home in San Carlos", wa: "the home in San Carlos" },
      { value: "vinedos", label: "Home in San Carlos", wa: "the home in San Carlos" },
      { value: "general", label: "Home in San Carlos", wa: "the home in San Carlos" },
    ],
    messagePh: "Which day works for you? Any questions about the lot?",
    visitMode: "How would you like to see it?",
    visitModes: [
      { value: "presencial", label: "In-person tour" },
      { value: "videollamada", label: "Video call" },
    ],
    submit: "Book a tour",
    submitVisit: "Book a tour",
    reassurance: "Same-day reply.",
    success: {
      ...en.form.success,
      body: "I'll message you on WhatsApp today to set up your tour of the home in San Carlos.",
      fallback: "If you prefer, message me now on WhatsApp with the button below.",
      whatsapp: "Message on WhatsApp",
    },
    waMessage:
      "Hi Fran, I'm {name}. I'm interested in the home in San Carlos, Privada Monarca ($170,000 USD, 400 m² lot). Could you share more details and times to see it?",
    waGeneric:
      "Hi Fran, I'm interested in the home in San Carlos, Privada Monarca ($170,000 USD, 400 m² lot). Could you send me more information?",
  },
  footer: {
    legal:
      "Price and availability subject to change without notice. Areas are approximate, based on the property information. Additions require municipal permits. Photos of the actual property.",
    privacy: "Privacy notice",
    rights: "Legacy Capital Real Estate · Ensenada, Baja California",
  },
  mobileBar: { visit: "Book a tour", whatsapp: "WhatsApp" },
};

export const casaSanCarlos: Record<Lang, CasaCopy> = { es: esCopy, en: enCopy };
