import { es } from "@/lib/i18n/es";
import { en } from "@/lib/i18n/en";
import type { Opportunity, OppCopy, OppData } from "./types";

/**
 * Terreno con vista al mar en Ejido Chapultepec, Ensenada. Página independiente (`standalone`): no aparece
 * en el índice de oportunidades ni enlaza a las demás.
 *
 * - Precio y tiempos en auto: anuncio de Fran (dic. 2026). Medidas y servicios: plano del 30 de julio de 2025.
 * - Régimen ejidal: no afirmar que hay escritura, título ni plusvalía garantizada.
 * - El pin del mapa es aproximado a propósito; la ubicación exacta, el número de lote y los nombres que
 *   aparecen en los papeles no se publican (el repositorio es público).
 */

const data: OppData = {
  slug: "terreno-ejido-chapultepec",
  /** Equivalente al tipo de cambio de referencia (para el aviso en dólares) */
  priceUsd: 54_000,
  priceMxn: 1_000_000,
  lotM2: 619,
  lat: 31.81,
  lng: -116.58,
  origin: "terreno-chapultepec",
  interes: "inversion",
  pics: { hero: ["vista-mar", "terreno", "ladera"], land: "panorama", visit: "vista-tejado" },
  standalone: true,
  video: "/video/terreno-ejido-chapultepec",
  plot: {
    // Vértices del cuadro de construcción (UTM), en metros desde una esquina local; el último lado es curvo
    points: [
      [0, 42.447],
      [9.379, 45.917],
      [23.099, 8.838],
      [5.798, 0],
    ],
    radius: 22.069,
    sides: ["10.00 m", "39.54 m", "20.12 m", "42.84 m"],
  },
};

const esCopy: OppCopy = {
  meta: {
    title: "Terreno con vista al mar en Ensenada · 619 m² por $1,000,000 MXN | Legacy Capital",
    description:
      "619 m² con vista al Pacífico en Ejido Chapultepec, Ensenada. $1,000,000 MXN de contado, $1,616 por m². Agua, luz y drenaje en la zona. Régimen ejidal. Agenda tu visita con Fran Morishita.",
  },
  card: { title: "Terreno con vista al mar", place: "Ejido Chapultepec · Ensenada", specs: "619 m² · pago de contado" },
  a11y: {
    skip: "Saltar al contenido",
    close: "Cerrar",
    prev: "Foto anterior",
    next: "Foto siguiente",
    gallery: "Galería de fotos del terreno",
    quick: "Acciones rápidas",
  },
  langSwitch: { label: "English", href: "/en/ocean-view-lot" },
  topbar: { badge: "Un solo terreno", whatsapp: "Pregúntale a Fran" },
  hero: {
    eyebrow: "Ejido Chapultepec · Ensenada, B.C.",
    title: "Despierta viendo *el mar*.",
    subtitle:
      "619 m² en la parte alta de Ejido Chapultepec, con el Pacífico en el horizonte. Espacio para tu casa con terraza, para unidades de renta o para guardar tu dinero en tierra, por un millón de pesos.",
    priceLabel: "Precio de contado",
    priceNote: "≈ {usd} USD al tipo de cambio de referencia",
    specs: [
      { icon: "lot", label: "619 m² de terreno" },
      { icon: "waves", label: "Vista al Pacífico" },
      { icon: "coins", label: "$1,616 MXN por m²" },
      { icon: "bank", label: "Régimen ejidal" },
    ],
    ctaPrimary: "Agendar visita",
    ctaSecondary: "WhatsApp",
    photosBadge: "9 fotos",
    placeTag: "La vista, sin filtros",
    badge: { value: "619 m²", label: "con vista al mar" },
  },
  facts: [
    { value: 619, suffix: " m²", label: "de terreno, según plano de 2025" },
    { value: 1616, prefix: "$", suffix: " MXN", label: "por metro cuadrado" },
    { value: 10, prefix: "< ", suffix: " min", label: "a Costco y Soriana Híper" },
    { value: 20, suffix: " m", label: "en su lado más ancho" },
  ],
  land: {
    eyebrow: "01 · La oportunidad",
    title: "La vista ya está. Falta *lo que tú construyas*.",
    body: [
      "Una casa se remodela y una cocina se cambia. La vista no se le puede agregar a un terreno que no la tiene. Desde aquí ves la ciudad, la línea de playa y el mar, y al fondo las islas de Todos Santos.",
      "El precio es claro: $1,000,000 MXN de contado por 619 m². Son $1,616 por metro cuadrado, con tiendas, escuelas y oficinas públicas a pocos minutos en auto.",
    ],
    ideasTitle: "Lo que podrías hacer aquí",
    ideas: [
      { icon: "house", title: "Casa con terraza al mar", text: "Sube la sala o la terraza a un segundo nivel y dale a la vista el mejor lugar de la casa." },
      { icon: "key", title: "Unidades para renta", text: "Con 619 m² puedes proyectar más de una unidad y dejar espacio para estacionamiento." },
      { icon: "stack", title: "Construcción por etapas", text: "Empieza con lo que necesitas hoy y reserva el resto del terreno para después." },
      { icon: "coins", title: "Patrimonio en tierra", text: "Compra de contado, sin mensualidades, y decide más adelante cuándo construir." },
    ],
    disclaimer:
      "Son ideas, no proyectos autorizados. Lo que se puede construir depende del uso de suelo, la topografía y los permisos municipales; te ayudo a revisarlo antes de comprar.",
    photoTag: "El Pacífico en el horizonte",
  },
  tour: {
    eyebrow: "02 · Recorrido",
    title: "Así se ve *en persona*.",
    body: "Video grabado en el lugar, sin efectos: la vegetación, los vecinos, la ciudad y el mar. Si te gusta lo que ves aquí, ven a pararte en el terreno.",
    play: "Reproducir el recorrido del terreno",
    pause: "Pausar el video",
  },
  plot: {
    eyebrow: "03 · Medidas",
    title: "Un lote que *se abre* en curva.",
    body: "Mide 10 metros en su lado más angosto y se ensancha hasta una curva de 20 metros, con unos 40 metros de largo. Esa forma permite separar la construcción, la terraza y el estacionamiento.",
    alt: "Plano a escala del terreno: lados de 10.00, 39.54 y 42.84 metros y una curva de 20.12 metros; 619 metros cuadrados",
    north: "N",
    scale: "10 m",
    caption: "Dibujo a escala con las medidas del plano del 30 de julio de 2025 (619.97 m²).",
    model: { title: "Modelo 3D ilustrativo del terreno", note: "Imagen ilustrativa. No representa un proyecto autorizado." },
  },
  clear: {
    eyebrow: "04 · Cuentas claras",
    title: "Lo bueno y lo que *debes saber*.",
    body: "Prefiero que lo sepas hoy y no el día de la firma.",
    good: {
      title: "A favor",
      items: ["Vista al mar", "Agua entubada, luz, drenaje y teléfono en la zona, según el plano", "619 m² medidos en un plano de 2025", "Un solo precio, de contado"],
    },
    know: {
      title: "Tómalo en cuenta",
      items: [
        "Es de régimen ejidal: se transmite por cesión de derechos, no con escritura pública",
        "Pasar a propiedad privada es un trámite aparte; depende del ejido y de las autoridades, y no está garantizado",
        "La calle no tiene pavimento ni banquetas",
        "El terreno está en pendiente: considera estudio de suelo y nivelación en tu presupuesto",
      ],
    },
    note: "Antes de dar cualquier pago, revisa la documentación con un notario o abogado agrario de tu confianza.",
  },
  gallery: {
    eyebrow: "Fotos",
    title: "El terreno, *tal como es*.",
    hint: "Fotos reales del lugar. Toca una para verla en grande.",
    photos: [
      { name: "vista-mar", alt: "Vista del océano Pacífico y las islas en el horizonte, con la ciudad y la playa al frente", caption: "El mar y las islas" },
      { name: "panorama", alt: "Vista amplia de la ciudad y el mar sobre el tejado rojo de una casa vecina", caption: "La ciudad y el mar" },
      { name: "terreno", alt: "Vegetación verde en la pendiente, con el mar en el horizonte", caption: "Vegetación y pendiente" },
      { name: "vista-tejado", alt: "Horizonte del mar y la ciudad vistos sobre el tejado rojo de la casa vecina", caption: "Hacia la costa" },
      { name: "explanada", alt: "Superficie de tierra y piedra frente a la vista de la ciudad y el mar", caption: "Suelo de tierra y piedra" },
      { name: "ladera", alt: "Ladera con pasto y arbustos, casas vecinas y el mar al fondo", caption: "La ladera y los vecinos" },
      { name: "camino", alt: "Camino de terracería que sube entre pasto y arbustos", caption: "Camino de terracería" },
      { name: "casas", alt: "Pendiente con vegetación, construcciones vecinas y el mar en el horizonte", caption: "Casas vecinas" },
      { name: "cerro", alt: "Pasto y arbustos con el cerro al lado y el sol de frente", caption: "Hacia el cerro" },
    ],
  },
  location: {
    eyebrow: "05 · Ubicación",
    title: "Arriba, con la ciudad *a la mano*.",
    body: "Ejido Chapultepec está al sur de Ensenada. Tienes la tranquilidad y la vista de la parte alta, con supermercados, escuela y Ayuntamiento a un trayecto corto en auto.",
    address: "Ejido Chapultepec, Ensenada, B.C. (zona aproximada; te comparto la ubicación exacta al agendar)",
    mapTitle: "Mapa de la zona aproximada del terreno en Ejido Chapultepec, Ensenada",
    openMaps: "Ver la zona en Google Maps",
    nearby: [
      { icon: "city", place: "Costco y Soriana Híper", time: "< 10 min", distance: "en auto", note: "Supermercado y compras" },
      { icon: "users", place: "CBTis 41", time: "< 10 min", distance: "en auto", note: "Preparatoria" },
      { icon: "bank", place: "Ayuntamiento de Ensenada", time: "< 10 min", distance: "en auto", note: "Trámites y servicios" },
      { icon: "car", place: "Macroplaza del Mar y Walmart", time: "12 min", distance: "en auto", note: "Tiendas, cine y restaurantes" },
    ],
    source: "Tiempos aproximados en auto; varían con el tráfico.",
  },
  audience: {
    eyebrow: "06 · Para quién es",
    title: "Este terreno es para ti si *piensas a futuro*.",
    items: [
      { icon: "house", title: "Quieres construir tu casa", text: "Buscas espacio y vista, y prefieres diseñar a tu gusto en vez de comprar algo ya hecho." },
      { icon: "key", title: "Inviertes para rentar", text: "Ves en 619 m² un proyecto de varias unidades y quieres revisar números y permisos con calma." },
      { icon: "coins", title: "Tienes el dinero listo", text: "Pagas de contado y quieres pasar parte de tu ahorro a tierra, sin deberle a un banco." },
      { icon: "bank", title: "Conoces el régimen ejidal", text: "O quieres entenderlo bien antes de decidir. Te explico cada paso y lo revisas con tu abogado." },
    ],
  },
  process: {
    eyebrow: "07 · Cómo comprarlo",
    title: "Primero revisas. *Después* decides.",
    intro:
      "Soy Fran Morishita, de Legacy Capital Real Estate. Te llevo al terreno, te enseño el plano y los papeles disponibles, y contesto de frente lo que se sabe y lo que falta por confirmar.",
    steps: [
      { title: "Visita", text: "Camina el terreno, mide con tus pasos y comprueba la vista. También puedo mostrártelo por videollamada." },
      { title: "Revisión", text: "Ves el plano y la documentación. Tu notario o abogado agrario confirma quién tiene los derechos y cómo se transmiten." },
      { title: "Acuerdo", text: "Solo si todo está en orden, se firma la cesión de derechos con asesoría legal y se hace el pago." },
    ],
    advisorRole: "CEO, Legacy Capital Real Estate",
  },
  visit: {
    eyebrow: "Agenda tu visita",
    title: "Ven a ver *el atardecer*.",
    body: "Déjame tus datos y te escribo por WhatsApp para acordar el día y la hora.",
    bullets: ["Visita presencial o por videollamada", "Trato directo con Fran", "Sin compromiso"],
  },
  form: {
    ...es.form,
    projects: [
      { value: "preventa", label: "Terreno en Ejido Chapultepec", wa: "el terreno con vista al mar en Ejido Chapultepec" },
      { value: "vinedos", label: "Terreno en Ejido Chapultepec", wa: "el terreno con vista al mar en Ejido Chapultepec" },
      { value: "general", label: "Terreno en Ejido Chapultepec", wa: "el terreno con vista al mar en Ejido Chapultepec" },
    ],
    messagePh: "¿Qué día te gustaría verlo? ¿Qué te gustaría construir?",
    visitMode: "¿Cómo quieres conocerlo?",
    visitModes: [
      { value: "presencial", label: "Visita al terreno" },
      { value: "videollamada", label: "Videollamada" },
    ],
    submit: "Agendar visita",
    submitVisit: "Agendar visita",
    reassurance: "Te respondo por WhatsApp.",
    success: {
      ...es.form.success,
      body: "Te escribiré por WhatsApp para coordinar tu visita al terreno en Ejido Chapultepec.",
      fallback: "Si prefieres, escríbeme ahora por WhatsApp con el botón de abajo.",
      whatsapp: "Escribir por WhatsApp",
    },
    waMessage:
      "Hola Fran, soy {name}. Me interesa el terreno de 619 m² con vista al mar en Ejido Chapultepec ($1,000,000 MXN). ¿Qué día lo puedo visitar?",
    waGeneric:
      "Hola Fran, me interesa el terreno de 619 m² con vista al mar en Ejido Chapultepec ($1,000,000 MXN). ¿Me das más información?",
  },
  footer: {
    legal:
      "Terreno en régimen ejidal; la operación es una cesión de derechos y no una compraventa con escritura pública. Precio de contado y disponibilidad sujetos a cambio sin previo aviso. Superficie según plano de julio de 2025. Servicios según la infraestructura de la zona; confirma la conexión al terreno. El uso de suelo, los permisos y cualquier regularización dependen del ejido y de las autoridades. La vista puede cambiar con construcciones futuras de terceros. Esta página es informativa y no sustituye la asesoría legal.",
    privacy: "Aviso de privacidad",
    rights: "Legacy Capital Real Estate · Ensenada, Baja California",
  },
  mobileBar: { visit: "Agendar visita", whatsapp: "WhatsApp" },
};

const enCopy: OppCopy = {
  meta: {
    title: "Ocean-view lot in Ensenada · 6,663 sq ft for $1,000,000 MXN | Legacy Capital",
    description:
      "A 619 m² (6,663 sq ft) lot with Pacific views in Ejido Chapultepec, Ensenada. $1,000,000 MXN cash. Water, power and sewer in the area. Ejido land. Book a visit with Fran Morishita.",
  },
  card: { title: "Ocean-view lot", place: "Ejido Chapultepec · Ensenada", specs: "6,663 sq ft · cash price" },
  a11y: {
    skip: "Skip to content",
    close: "Close",
    prev: "Previous photo",
    next: "Next photo",
    gallery: "Photo gallery of the lot",
    quick: "Quick actions",
  },
  langSwitch: { label: "Español", href: "/terreno-vista-al-mar" },
  topbar: { badge: "One lot only", whatsapp: "Ask Fran" },
  hero: {
    eyebrow: "Ejido Chapultepec · Ensenada, B.C.",
    title: "Wake up to *the ocean*.",
    subtitle:
      "6,663 sq ft (619 m²) in the upper part of Ejido Chapultepec, with the Pacific on the horizon. Room for a home with a terrace, for rental units, or to keep your money in land, for one million pesos.",
    priceLabel: "Cash price",
    priceNote: "≈ {usd} USD at our reference exchange rate",
    specs: [
      { icon: "lot", label: "6,663 sq ft (619 m²)" },
      { icon: "waves", label: "Pacific Ocean view" },
      { icon: "coins", label: "$1,616 MXN per m²" },
      { icon: "bank", label: "Ejido land" },
    ],
    ctaPrimary: "Book a visit",
    ctaSecondary: "WhatsApp",
    photosBadge: "9 photos",
    placeTag: "The view, no filters",
    badge: { value: "619 m²", label: "with an ocean view" },
  },
  facts: [
    { value: 6663, suffix: " sq ft", label: "lot (619 m²), per a 2025 survey" },
    { value: 1616, prefix: "$", suffix: " MXN", label: "per square meter" },
    { value: 10, prefix: "< ", suffix: " min", label: "to Costco and Soriana" },
    { value: 66, suffix: " ft", label: "along its widest side" },
  ],
  land: {
    eyebrow: "01 · The opportunity",
    title: "The view is here. The rest is *yours to build*.",
    body: [
      "You can remodel a house or replace a kitchen. You can't add a view to a lot that doesn't have one. From here you see the city, the beach and the ocean, with the Todos Santos islands in the distance.",
      "The price is simple: $1,000,000 MXN in cash for 619 m². That's $1,616 MXN per square meter, with stores, schools and public offices a short drive away.",
    ],
    ideasTitle: "What you could do here",
    ideas: [
      { icon: "house", title: "A home with an ocean terrace", text: "Put the living room or terrace on the second floor and give the view the best spot in the house." },
      { icon: "key", title: "Rental units", text: "With 6,663 sq ft you can plan more than one unit and still leave room for parking." },
      { icon: "stack", title: "Build in stages", text: "Start with what you need today and keep the rest of the lot for later." },
      { icon: "coins", title: "Savings in land", text: "Pay cash, with no monthly payments, and decide later when to build." },
    ],
    disclaimer:
      "These are ideas, not approved projects. What can be built depends on zoning, topography and municipal permits; I'll help you check before you buy.",
    photoTag: "The Pacific on the horizon",
  },
  tour: {
    eyebrow: "02 · Walkthrough",
    title: "What it looks like *in person*.",
    body: "Filmed on site, with no effects: the vegetation, the neighbors, the city and the ocean. If you like what you see, come and stand on the lot.",
    play: "Play the video of the lot",
    pause: "Pause the video",
  },
  plot: {
    eyebrow: "03 · Dimensions",
    title: "A lot that *opens up*.",
    body: "It measures 33 ft on its narrow side and widens to a 66 ft curve, about 130 ft long. That shape lets you separate the building, the terrace and the parking.",
    alt: "Scale drawing of the lot: sides of 10.00, 39.54 and 42.84 meters and a 20.12 meter curve; 619 square meters",
    north: "N",
    scale: "10 m",
    caption: "Drawn to scale from the survey dated July 30, 2025 (619.97 m²). Dimensions in meters.",
    model: { title: "Illustrative 3D model of the lot", note: "For illustration only. Not an approved project." },
  },
  clear: {
    eyebrow: "04 · Straight talk",
    title: "The good, and what you *should know*.",
    body: "I'd rather you know today than on signing day.",
    good: {
      title: "In its favor",
      items: ["Ocean view", "Piped water, power, sewer and phone in the area, per the survey", "619 m² measured in a 2025 survey", "One price, in cash"],
    },
    know: {
      title: "Keep in mind",
      items: [
        "This is ejido land: it changes hands through an assignment of rights, not a public deed",
        "Converting it to private property is a separate process that depends on the ejido and the authorities, and is not guaranteed",
        "Foreign nationals face specific restrictions on ejido land: speak to a Mexican agrarian attorney first",
        "The street has no pavement or sidewalks, and the lot is sloped: budget for a soil study and grading",
      ],
    },
    note: "Before making any payment, review the documents with a notary or agrarian attorney you trust.",
  },
  gallery: {
    eyebrow: "Photos",
    title: "The lot, *as it is*.",
    hint: "Real photos of the place. Tap one to see it full size.",
    photos: [
      { name: "vista-mar", alt: "View of the Pacific Ocean and islands on the horizon, with the city and beach in front", caption: "The ocean and islands" },
      { name: "panorama", alt: "Wide view of the city and ocean over a neighbor's red roof", caption: "The city and the ocean" },
      { name: "terreno", alt: "Green vegetation on the slope, with the ocean on the horizon", caption: "Vegetation and slope" },
      { name: "vista-tejado", alt: "Ocean horizon and city seen over the neighbor's red roof", caption: "Toward the coast" },
      { name: "explanada", alt: "Dirt and stone surface facing the city and ocean view", caption: "Dirt and stone ground" },
      { name: "ladera", alt: "Hillside with grass and shrubs, neighboring houses and the ocean behind", caption: "Hillside and neighbors" },
      { name: "camino", alt: "Dirt road climbing between grass and shrubs", caption: "Dirt road" },
      { name: "casas", alt: "Slope with vegetation, neighboring buildings and the ocean on the horizon", caption: "Neighboring homes" },
      { name: "cerro", alt: "Grass and shrubs with the hill to one side and the sun ahead", caption: "Toward the hill" },
    ],
  },
  location: {
    eyebrow: "05 · Location",
    title: "Up high, with the city *close by*.",
    body: "Ejido Chapultepec is on the south side of Ensenada. You get the calm and the view of the upper area, with supermarkets, a high school and City Hall a short drive away.",
    address: "Ejido Chapultepec, Ensenada, B.C., Mexico (approximate area; exact location shared when you book)",
    mapTitle: "Map of the approximate area of the lot in Ejido Chapultepec, Ensenada",
    openMaps: "See the area in Google Maps",
    nearby: [
      { icon: "city", place: "Costco and Soriana Híper", time: "< 10 min", distance: "by car", note: "Groceries and shopping" },
      { icon: "users", place: "CBTis 41", time: "< 10 min", distance: "by car", note: "High school" },
      { icon: "bank", place: "Ensenada City Hall", time: "< 10 min", distance: "by car", note: "Permits and services" },
      { icon: "car", place: "Macroplaza del Mar and Walmart", time: "12 min", distance: "by car", note: "Stores, movies and restaurants" },
    ],
    source: "Approximate drive times; they vary with traffic.",
  },
  audience: {
    eyebrow: "06 · Who it's for",
    title: "This lot is for you if you *think ahead*.",
    items: [
      { icon: "house", title: "You want to build your home", text: "You want space and a view, and would rather design your own place than buy one already built." },
      { icon: "key", title: "You invest for rent", text: "You see a multi-unit project in 6,663 sq ft and want to go over numbers and permits carefully." },
      { icon: "coins", title: "You have cash ready", text: "You want to move part of your savings into land without owing a bank." },
      { icon: "bank", title: "You know ejido land", text: "Or want to understand it before deciding. I'll explain each step and your attorney can review it." },
    ],
  },
  process: {
    eyebrow: "07 · How to buy it",
    title: "Review first. Decide *after*.",
    intro:
      "I'm Fran Morishita, with Legacy Capital Real Estate. I'll take you to the lot, show you the survey and the available documents, and tell you plainly what is known and what still needs confirming, in English or Spanish.",
    steps: [
      { title: "Visit", text: "Walk the lot, pace it out and see the view for yourself. I can also show it to you on a video call." },
      { title: "Review", text: "You see the survey and documents. Your notary or agrarian attorney confirms who holds the rights and how they are transferred." },
      { title: "Agreement", text: "Only if everything is in order, the assignment of rights is signed with legal advice and payment is made." },
    ],
    advisorRole: "CEO, Legacy Capital Real Estate",
  },
  visit: {
    eyebrow: "Book your visit",
    title: "Come see *the sunset*.",
    body: "Leave your details and I'll message you on WhatsApp to set a day and time.",
    bullets: ["In person or by video call", "Deal directly with Fran", "No obligation"],
  },
  form: {
    ...en.form,
    projects: [
      { value: "preventa", label: "Lot in Ejido Chapultepec", wa: "the ocean-view lot in Ejido Chapultepec" },
      { value: "vinedos", label: "Lot in Ejido Chapultepec", wa: "the ocean-view lot in Ejido Chapultepec" },
      { value: "general", label: "Lot in Ejido Chapultepec", wa: "the ocean-view lot in Ejido Chapultepec" },
    ],
    messagePh: "Which day works for you? What would you like to build?",
    visitMode: "How would you like to see it?",
    visitModes: [
      { value: "presencial", label: "Visit the lot" },
      { value: "videollamada", label: "Video call" },
    ],
    submit: "Book a visit",
    submitVisit: "Book a visit",
    reassurance: "I'll reply on WhatsApp.",
    success: {
      ...en.form.success,
      body: "I'll message you on WhatsApp to set up your visit to the lot in Ejido Chapultepec.",
      fallback: "If you prefer, message me now on WhatsApp with the button below.",
      whatsapp: "Message on WhatsApp",
    },
    waMessage:
      "Hi Fran, I'm {name}. I'm interested in the 619 m² ocean-view lot in Ejido Chapultepec ($1,000,000 MXN). What day can I visit?",
    waGeneric:
      "Hi Fran, I'm interested in the 619 m² ocean-view lot in Ejido Chapultepec ($1,000,000 MXN). Could you send me more information?",
  },
  footer: {
    legal:
      "Ejido land; the transaction is an assignment of rights, not a sale with a public deed. Cash price and availability subject to change without notice. Area per a July 2025 survey. Utilities reflect the area's infrastructure; confirm the connection to the lot. Zoning, permits and any regularization depend on the ejido and the authorities. Future construction by others may change the view. This page is informational and does not replace legal advice.",
    privacy: "Privacy notice",
    rights: "Legacy Capital Real Estate · Ensenada, Baja California",
  },
  mobileBar: { visit: "Book a visit", whatsapp: "WhatsApp" },
};

export const terrenoChapultepec: Opportunity = {
  data,
  copy: { es: esCopy, en: enCopy },
  path: { es: "/terreno-vista-al-mar", en: "/en/ocean-view-lot" },
  // La ruta ya es corta: no necesita redirección en next.config.ts
  short: { es: "/terreno-vista-al-mar", en: "/en/ocean-view-lot" },
};
