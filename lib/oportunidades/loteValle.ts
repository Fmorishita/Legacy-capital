import { es } from "@/lib/i18n/es";
import { en } from "@/lib/i18n/en";
import type { Opportunity, OppCopy, OppData } from "./types";

/**
 * Lote en San Antonio de las Minas, Valle de Guadalupe (Ensenada).
 * Datos del anuncio (dic. 2026): $85,000 USD, 900 m², a metros de la carretera principal, sobre vialidad
 * principal; acepta INFONAVIT / COFINAVIT. Calle Benito Juárez, junto a Quinta Arratz y Vinos Cruz.
 * Tiempos en auto según Google Maps (la ruta a Ensenada varía mucho con el tráfico de la carretera).
 */

const data: OppData = {
  slug: "lote-valle-de-guadalupe",
  priceUsd: 85_000,
  lotM2: 900,
  /** Pin del anuncio (ubicado con las vinícolas vecinas del mapa) */
  lat: 31.9672,
  lng: -116.6455,
  origin: "lote-valle",
  interes: "inversion",
  pics: { hero: ["aerea-lote", "terreno", "ruta-del-vino"], land: "aerea-valle", location: "aerea-vialidad", visit: "terreno" },
};

const esCopy: OppCopy = {
  meta: {
    title: "Terreno de 900 m² en Valle de Guadalupe · $85,000 USD | Legacy Capital",
    description:
      "Lote de 900 m² en San Antonio de las Minas, la entrada a la Ruta del Vino, sobre vialidad principal y a metros de la carretera. Acepta INFONAVIT y COFINAVIT. Agenda tu visita con Legacy Capital.",
  },
  card: { title: "Terreno en Valle de Guadalupe", place: "San Antonio de las Minas · Ensenada", specs: "900 m² · sobre vialidad principal" },
  a11y: {
    skip: "Saltar al contenido",
    close: "Cerrar",
    prev: "Foto anterior",
    next: "Foto siguiente",
    gallery: "Galería de fotos del terreno",
    quick: "Acciones rápidas",
  },
  langSwitch: { label: "English", href: "/en/opportunities/valle-de-guadalupe-lot" },
  topbar: { badge: "Oportunidad seleccionada", whatsapp: "Pregúntale a Fran" },
  hero: {
    eyebrow: "San Antonio de las Minas · Valle de Guadalupe",
    title: "Tu lugar en el *Valle*.",
    subtitle:
      "Terreno de 900 m² en la entrada de la Ruta del Vino: sobre vialidad principal, a metros de la carretera y rodeado de vinícolas. Para tu casa de campo, cabañas para rentar o tu primer patrimonio.",
    priceLabel: "Precio",
    priceNote: "≈ {mxn} MXN al tipo de cambio de referencia",
    specs: [
      { icon: "lot", label: "900 m² de terreno" },
      { icon: "road", label: "Sobre vialidad principal" },
      { icon: "wine", label: "Junto a vinícolas" },
      { icon: "bank", label: "Acepta INFONAVIT" },
    ],
    ctaPrimary: "Agendar visita",
    ctaSecondary: "WhatsApp",
    photosBadge: "5 fotos",
    placeTag: "San Antonio de las Minas",
    badge: { value: "900 m²", label: "de terreno" },
  },
  facts: [
    { value: 900, suffix: " m²", label: "de terreno" },
    { value: 94, prefix: "$", suffix: " USD", label: "por metro cuadrado" },
    { value: 19, suffix: " min", label: "al corazón del Valle" },
    { value: 2, suffix: " min", label: "a las vinícolas vecinas" },
  ],
  land: {
    eyebrow: "01 · La oportunidad",
    title: "Tierra en el *Valle* a menos de $100 USD el metro.",
    body: [
      "Valle de Guadalupe es la región vinícola más visitada de México, y cada año hay menos terreno disponible a precio accesible. San Antonio de las Minas es la entrada al Valle desde Ensenada: aquí empiezan la Ruta del Vino, los restaurantes campestres y los hoteles boutique.",
      "Este lote de 900 m² está sobre vialidad principal, a metros de la carretera Ensenada–Tecate, así que el acceso es fácil todo el año. Lo puedes pagar con crédito INFONAVIT o COFINAVIT.",
    ],
    ideasTitle: "Ideas para el terreno",
    ideas: [
      { icon: "house", title: "Casa de campo", text: "Tu casa de fin de semana entre viñedos y encinos." },
      { icon: "tent", title: "Cabañas o glamping", text: "Hospedaje para el turismo del vino que llega todo el año." },
      { icon: "plant", title: "Huerto o viñedo pequeño", text: "Tierra de valle para frutales, hortalizas o tus propias vides." },
      { icon: "trend", title: "Inversión a largo plazo", text: "Compra hoy y construye cuando quieras, en una zona que sigue creciendo." },
    ],
    disclaimer: "El uso de suelo y los permisos de construcción dependen de las autoridades municipales; te ayudo a revisarlos antes de comprar.",
    photoTag: "San Antonio de las Minas desde el aire",
  },
  features: {
    title: "Características",
    items: [
      { icon: "lot", label: "900 m² de superficie" },
      { icon: "road", label: "Sobre vialidad principal" },
      { icon: "car", label: "Facilidad para estacionarse" },
      { icon: "bank", label: "INFONAVIT / COFINAVIT" },
      { icon: "wine", label: "Zona de vinícolas" },
      { icon: "tree", label: "Entorno verde con encinos" },
      { icon: "mountain", label: "Vista a los cerros del Valle" },
      { icon: "users", label: "Accesible para adultos mayores" },
    ],
  },
  gallery: {
    eyebrow: "Recorrido",
    title: "El terreno y su *entorno*.",
    hint: "Toca una foto para verla en grande.",
    photos: [
      { name: "aerea-lote", alt: "Vista aérea del terreno con encinos, junto a un viñedo, en San Antonio de las Minas", caption: "Vista aérea" },
      { name: "terreno", alt: "Terreno con pasto verde y encinos bajo el cielo azul", caption: "El terreno" },
      { name: "aerea-vialidad", alt: "Vista aérea de la vialidad principal con lotes y viñedos alrededor", caption: "Sobre vialidad principal" },
      { name: "aerea-valle", alt: "Vista aérea de San Antonio de las Minas con parcelas verdes y casas", caption: "San Antonio de las Minas" },
      {
        name: "ruta-del-vino",
        alt: "Letreros hacia Cava El Laurel, Tres Valles, Quinta Arratz, Temexkal, Vinisterra y Villas Carmadi en la entrada del pueblo",
        caption: "Rodeado de vinícolas",
      },
    ],
  },
  location: {
    eyebrow: "02 · Ubicación",
    title: "Donde empieza la *Ruta del Vino*.",
    body:
      "San Antonio de las Minas es el primer pueblo del Valle de Guadalupe viniendo de Ensenada. El terreno está en la calle Benito Juárez, entre vinícolas y restaurantes como Quinta Arratz y Vinos Cruz, con salida rápida a la carretera Ensenada–Tecate.",
    address: "Calle Benito Juárez, San Antonio de las Minas, Ensenada, B.C.",
    mapTitle: "Mapa de la ubicación del terreno en San Antonio de las Minas, Valle de Guadalupe",
    openMaps: "Abrir en Google Maps",
    nearby: [
      { icon: "wine", place: "Vinícolas del pueblo", time: "2 min", distance: "< 1 km", note: "Quinta Arratz, Vinos Cruz y restaurantes" },
      { icon: "wine", place: "Francisco Zarco", time: "19 min", distance: "20 km", note: "Corazón del Valle de Guadalupe" },
      { icon: "city", place: "Centro de Ensenada", time: "25–40 min", distance: "24 km", note: "Malecón, servicios y escuelas" },
      { icon: "border", place: "Garita de San Ysidro", time: "1 h 50 min", distance: "118 km", note: "Frontera con San Diego" },
    ],
    source: "Tiempos aproximados en auto según Google Maps; varían con el tráfico.",
  },
  audience: {
    eyebrow: "03 · Para quién es",
    title: "Un terreno, *cuatro* maneras de aprovecharlo.",
    items: [
      {
        icon: "bank",
        title: "Tu primer patrimonio",
        text: "Usa tu crédito INFONAVIT o COFINAVIT para comprar tierra en una de las zonas más buscadas de Baja California.",
      },
      {
        icon: "tent",
        title: "Para rentar",
        text: "Cabañas o glamping para los visitantes del Valle, que llegan cada fin de semana y en vendimias.",
      },
      {
        icon: "house",
        title: "Casa de descanso",
        text: "A menos de dos horas de la frontera: tu escapada entre viñedos para la familia de Tijuana o de Estados Unidos.",
      },
      {
        icon: "trend",
        title: "Inversión en tierra",
        text: "El Valle tiene cada vez menos terreno disponible a este precio. Compra hoy y construye cuando quieras.",
      },
    ],
  },
  process: {
    eyebrow: "04 · Cómo comprarlo",
    title: "Te acompaño en *cada paso*.",
    intro:
      "Soy Fran Morishita, de Legacy Capital Real Estate. Te muestro el terreno en persona o por videollamada, resuelvo tus dudas sobre la zona y el uso de suelo, y te acompaño en cada paso de la compra.",
    steps: [
      { title: "Visita", text: "Recorre el terreno y la zona, o te lo muestro en vivo por videollamada." },
      { title: "Revisión", text: "Revisamos juntos la documentación y la forma de pago: contado o crédito INFONAVIT / COFINAVIT." },
      { title: "Cierre", text: "Formalizamos la compra y recibes tu terreno de 900 m² en el Valle." },
    ],
    advisorRole: "CEO, Legacy Capital Real Estate",
  },
  visit: {
    eyebrow: "Agenda tu visita",
    title: "Conócelo *antes* que alguien más.",
    body: "Déjame tus datos y te escribo hoy mismo por WhatsApp para coordinar el día y la hora.",
    bullets: ["Visita presencial o por videollamada", "Respuesta el mismo día", "Sin compromiso"],
  },
  form: {
    ...es.form,
    projects: [
      { value: "preventa", label: "Terreno en Valle de Guadalupe", wa: "el terreno en Valle de Guadalupe" },
      { value: "vinedos", label: "Terreno en Valle de Guadalupe", wa: "el terreno en Valle de Guadalupe" },
      { value: "general", label: "Terreno en Valle de Guadalupe", wa: "el terreno en Valle de Guadalupe" },
    ],
    messagePh: "¿Qué día te gustaría verlo? ¿Pagarías de contado o con crédito?",
    visitMode: "¿Cómo quieres conocerlo?",
    visitModes: [
      { value: "presencial", label: "Visita en el Valle" },
      { value: "videollamada", label: "Videollamada" },
    ],
    submit: "Agendar visita",
    submitVisit: "Agendar visita",
    reassurance: "Te respondo el mismo día.",
    success: {
      ...es.form.success,
      body: "Te escribiré por WhatsApp hoy mismo para coordinar tu visita al terreno en Valle de Guadalupe.",
      fallback: "Si prefieres, escríbeme ahora por WhatsApp con el botón de abajo.",
      whatsapp: "Escribir por WhatsApp",
    },
    waMessage:
      "Hola Fran, soy {name}. Me interesa el terreno de 900 m² en San Antonio de las Minas, Valle de Guadalupe ($85,000 USD). ¿Me compartes más detalles y horarios para visitarlo?",
    waGeneric:
      "Hola Fran, me interesa el terreno de 900 m² en San Antonio de las Minas, Valle de Guadalupe ($85,000 USD). ¿Me das más información?",
  },
  footer: {
    legal:
      "Precio y disponibilidad sujetos a cambio sin previo aviso. Superficie aproximada según la información de la propiedad. El uso de suelo y los permisos de construcción dependen de las autoridades. El crédito está sujeto a la aprobación de la institución. Fotografías de la propiedad y su entorno.",
    privacy: "Aviso de privacidad",
    rights: "Legacy Capital Real Estate · Ensenada, Baja California",
  },
  mobileBar: { visit: "Agendar visita", whatsapp: "WhatsApp" },
};

const enCopy: OppCopy = {
  meta: {
    title: "9,688 sq ft lot in Valle de Guadalupe · $85,000 USD | Legacy Capital",
    description:
      "A 900 m² (9,688 sq ft) lot in San Antonio de las Minas, the gateway to Baja's wine route, on the main road and steps from the highway. Book a tour with Legacy Capital.",
  },
  card: { title: "Lot in Valle de Guadalupe", place: "San Antonio de las Minas · Ensenada", specs: "9,688 sq ft · on the main road" },
  a11y: {
    skip: "Skip to content",
    close: "Close",
    prev: "Previous photo",
    next: "Next photo",
    gallery: "Photo gallery of the lot",
    quick: "Quick actions",
  },
  langSwitch: { label: "Español", href: "/oportunidades/lote-valle-de-guadalupe" },
  topbar: { badge: "Hand-picked opportunity", whatsapp: "Ask Fran" },
  hero: {
    eyebrow: "San Antonio de las Minas · Valle de Guadalupe",
    title: "Your place in *wine country*.",
    subtitle:
      "A 9,688 sq ft (900 m²) lot at the entrance to Baja's wine route: on the main road, steps from the highway and surrounded by wineries. For a country home, rental cabins or your first piece of land in Baja.",
    priceLabel: "Price",
    priceNote: "Listed in US dollars",
    specs: [
      { icon: "lot", label: "9,688 sq ft (900 m²)" },
      { icon: "road", label: "On the main road" },
      { icon: "wine", label: "Next to wineries" },
      { icon: "border", label: "1 h 50 min to the border" },
    ],
    ctaPrimary: "Book a tour",
    ctaSecondary: "WhatsApp",
    photosBadge: "5 photos",
    placeTag: "San Antonio de las Minas",
    badge: { value: "900 m²", label: "lot (9,688 sq ft)" },
  },
  facts: [
    { value: 9688, suffix: " sq ft", label: "lot (900 m²)" },
    { value: 8.77, decimals: 2, prefix: "$", suffix: " USD", label: "per sq ft" },
    { value: 19, suffix: " min", label: "to the heart of the valley" },
    { value: 2, suffix: " min", label: "to the nearest wineries" },
  ],
  land: {
    eyebrow: "01 · The opportunity",
    title: "Land in the *valley* for under $9 a square foot.",
    body: [
      "Valle de Guadalupe is Mexico's most visited wine region, and affordable land there gets scarcer every year. San Antonio de las Minas is the valley's gateway from Ensenada: this is where the wine route, the farm-to-table restaurants and the boutique hotels begin.",
      "This 9,688 sq ft lot sits on the main road, steps from the Ensenada–Tecate highway, so it's easy to reach all year round.",
    ],
    ideasTitle: "Ideas for the lot",
    ideas: [
      { icon: "house", title: "Country home", text: "Your weekend home among vineyards and oak trees." },
      { icon: "tent", title: "Cabins or glamping", text: "Lodging for the wine tourists who come all year." },
      { icon: "plant", title: "Garden or small vineyard", text: "Valley soil for fruit trees, vegetables or your own vines." },
      { icon: "trend", title: "Long-term investment", text: "Buy now and build whenever you're ready, in an area that keeps growing." },
    ],
    disclaimer: "Land use and building permits depend on the municipal authorities; I'll help you review them before you buy.",
    photoTag: "San Antonio de las Minas from above",
  },
  features: {
    title: "Features",
    items: [
      { icon: "lot", label: "9,688 sq ft (900 m²)" },
      { icon: "road", label: "On the main road" },
      { icon: "car", label: "Easy parking" },
      { icon: "bank", label: "Mexican mortgage credit accepted" },
      { icon: "wine", label: "Wine country" },
      { icon: "tree", label: "Green setting with oak trees" },
      { icon: "mountain", label: "Views of the valley hills" },
      { icon: "users", label: "Accessible for older adults" },
    ],
  },
  gallery: {
    eyebrow: "Tour",
    title: "The lot and its *surroundings*.",
    hint: "Tap a photo to see it full size.",
    photos: [
      { name: "aerea-lote", alt: "Aerial view of the lot with oak trees, next to a vineyard, in San Antonio de las Minas", caption: "Aerial view" },
      { name: "terreno", alt: "Lot with green grass and oak trees under a blue sky", caption: "The lot" },
      { name: "aerea-vialidad", alt: "Aerial view of the main road with lots and vineyards around it", caption: "On the main road" },
      { name: "aerea-valle", alt: "Aerial view of San Antonio de las Minas with green plots and homes", caption: "San Antonio de las Minas" },
      {
        name: "ruta-del-vino",
        alt: "Signs to Cava El Laurel, Tres Valles, Quinta Arratz, Temexkal, Vinisterra and Villas Carmadi at the village entrance",
        caption: "Surrounded by wineries",
      },
    ],
  },
  location: {
    eyebrow: "02 · Location",
    title: "Where the *wine route* begins.",
    body:
      "San Antonio de las Minas is the first village in Valle de Guadalupe coming from Ensenada. The lot is on Benito Juárez street, among wineries and restaurants like Quinta Arratz and Vinos Cruz, with quick access to the Ensenada–Tecate highway.",
    address: "Benito Juárez street, San Antonio de las Minas, Ensenada, B.C., Mexico",
    mapTitle: "Map of the lot's location in San Antonio de las Minas, Valle de Guadalupe",
    openMaps: "Open in Google Maps",
    nearby: [
      { icon: "wine", place: "Village wineries", time: "2 min", distance: "< 0.6 mi", note: "Quinta Arratz, Vinos Cruz and restaurants" },
      { icon: "wine", place: "Francisco Zarco", time: "19 min", distance: "12.5 mi", note: "Heart of Valle de Guadalupe" },
      { icon: "city", place: "Downtown Ensenada", time: "25–40 min", distance: "15 mi", note: "Malecón, services and schools" },
      { icon: "border", place: "San Ysidro border crossing", time: "1 h 50 min", distance: "73 mi", note: "Border with San Diego" },
    ],
    source: "Approximate drive times from Google Maps; they vary with traffic.",
  },
  audience: {
    eyebrow: "03 · Who it's for",
    title: "One lot, *four* ways to make the most of it.",
    items: [
      {
        icon: "house",
        title: "A weekend getaway",
        text: "Under two hours from the border: your escape among the vineyards, close enough to come down every weekend.",
      },
      {
        icon: "tent",
        title: "To rent out",
        text: "Cabins or glamping for valley visitors, who come every weekend and for the harvest festivals.",
      },
      {
        icon: "bank",
        title: "Your first land in Baja",
        text: "An accessible entry point into one of Baja California's most sought-after areas.",
      },
      {
        icon: "trend",
        title: "Land as an investment",
        text: "The valley has less and less land available at this price. Buy now and build when you're ready.",
      },
    ],
  },
  process: {
    eyebrow: "04 · How to buy it",
    title: "With you at *every step*.",
    intro:
      "I'm Fran Morishita, with Legacy Capital Real Estate. I'll show you the lot in person or on a video call, answer your questions about the area and land use, and walk you through every step of the purchase, in English or Spanish.",
    steps: [
      { title: "Tour", text: "Walk the lot and the area, or I'll show it to you live on a video call." },
      { title: "Review", text: "We go over the documents together, along with the payment option and the buying options for foreign buyers." },
      { title: "Closing", text: "We formalize the purchase and you receive your 9,688 sq ft lot in the valley." },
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
      { value: "preventa", label: "Lot in Valle de Guadalupe", wa: "the lot in Valle de Guadalupe" },
      { value: "vinedos", label: "Lot in Valle de Guadalupe", wa: "the lot in Valle de Guadalupe" },
      { value: "general", label: "Lot in Valle de Guadalupe", wa: "the lot in Valle de Guadalupe" },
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
      body: "I'll message you on WhatsApp today to set up your tour of the lot in Valle de Guadalupe.",
      fallback: "If you prefer, message me now on WhatsApp with the button below.",
      whatsapp: "Message on WhatsApp",
    },
    waMessage:
      "Hi Fran, I'm {name}. I'm interested in the 900 m² lot in San Antonio de las Minas, Valle de Guadalupe ($85,000 USD). Could you share more details and times to see it?",
    waGeneric:
      "Hi Fran, I'm interested in the 900 m² lot in San Antonio de las Minas, Valle de Guadalupe ($85,000 USD). Could you send me more information?",
  },
  footer: {
    legal:
      "Price and availability subject to change without notice. Area is approximate, based on the property information. Land use and building permits depend on the authorities. Photos of the property and its surroundings.",
    privacy: "Privacy notice",
    rights: "Legacy Capital Real Estate · Ensenada, Baja California",
  },
  mobileBar: { visit: "Book a tour", whatsapp: "WhatsApp" },
};

export const loteValle: Opportunity = {
  data,
  copy: { es: esCopy, en: enCopy },
  path: { es: "/oportunidades/lote-valle-de-guadalupe", en: "/en/opportunities/valle-de-guadalupe-lot" },
  short: { es: "/valle", en: "/en/valle" },
};
