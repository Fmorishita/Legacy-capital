import { es } from "@/lib/i18n/es";
import { en } from "@/lib/i18n/en";
import type { Opportunity, OppCopy, OppData } from "./types";

/**
 * Terrenos con vista al mar en fraccionamiento privado, Zona Playitas (norte de Ensenada).
 * Datos del sitio del desarrollo y su plano de precios (nov. 2026, etapa 2.5). No se menciona el nombre
 * del desarrollo ni sus contactos: todo va al WhatsApp de Fran. Precios en pesos.
 */

const data: OppData = {
  slug: "terrenos-vista-al-mar",
  /** Precio "desde" convertido al tipo de cambio de referencia (para el aviso en dólares) */
  priceUsd: 78_000,
  priceMxn: 1_445_000,
  lotM2: 275,
  lat: 31.8799,
  lng: -116.6471,
  origin: "terrenos-vista-mar",
  interes: "inversion",
  pics: { hero: ["vista-mar", "juegos", "padel"], land: "ciclismo", location: "costera", visit: "familia" },
};

const esCopy: OppCopy = {
  meta: {
    title: "Terrenos con vista al mar en Ensenada desde $1,445,000 MXN | Legacy Capital",
    description:
      "Lotes de 237 a 422 m² en fraccionamiento privado con acceso controlado, seguridad 24/7 y más de 40 hectáreas de áreas verdes, a 19 minutos del malecón. Financiamiento directo sin banco. Agenda tu visita con Legacy Capital.",
  },
  card: { title: "Terrenos con vista al mar", place: "Zona Playitas · Ensenada", specs: "Lotes de 237 a 422 m² · financiamiento directo" },
  a11y: {
    skip: "Saltar al contenido",
    close: "Cerrar",
    prev: "Foto anterior",
    next: "Foto siguiente",
    gallery: "Galería de fotos del fraccionamiento",
    quick: "Acciones rápidas",
  },
  langSwitch: { label: "English", href: "/en/opportunities/ocean-view-lots" },
  topbar: { badge: "Oportunidad seleccionada", whatsapp: "Pregúntale a Fran" },
  hero: {
    eyebrow: "Zona Playitas · Ensenada, B.C.",
    title: "Tu terreno con *vista al mar*.",
    subtitle:
      "Lotes en un fraccionamiento privado con acceso controlado, seguridad 24/7 y más de 40 hectáreas de áreas verdes y parques. Vistas al Pacífico, a 19 minutos del malecón y con financiamiento directo, sin banco.",
    priceLabel: "Desde",
    priceNote: "≈ {usd} USD al tipo de cambio de referencia",
    specs: [
      { icon: "lot", label: "Lotes de 237 a 422 m²" },
      { icon: "waves", label: "Vistas al Pacífico" },
      { icon: "key", label: "Acceso controlado 24/7" },
      { icon: "coins", label: "Financiamiento directo" },
    ],
    ctaPrimary: "Agendar visita",
    ctaSecondary: "WhatsApp",
    photosBadge: "8 fotos",
    placeTag: "Ensenada, B.C.",
    badge: { value: "40+ ha", label: "de áreas verdes" },
  },
  facts: [
    { value: 40, prefix: "+", suffix: " ha", label: "de áreas verdes y parques" },
    { value: 237, suffix: " m²", label: "lote más chico; hasta 422 m²" },
    { value: 20, suffix: " %", label: "de enganche" },
    { value: 19, suffix: " min", label: "al malecón de Ensenada" },
  ],
  land: {
    eyebrow: "01 · La oportunidad",
    title: "Tu patrimonio frente al *Pacífico*, pagado a tu ritmo.",
    body: [
      "Es una comunidad planeada y cerrada: calles urbanizadas, servicios completos, acceso controlado y seguridad monitoreada las 24 horas. Muchos lotes tienen vista al mar directa o desde un segundo piso o rooftop.",
      "Apartas con $20,000 MXN reembolsables, das 20 % de enganche y el resto lo pagas directo con el desarrollo, sin banco: en 12 o 24 pagos, o pregunta por plazos de hasta 60 meses.",
    ],
    ideasTitle: "Por qué aquí",
    ideas: [
      { icon: "waves", title: "Vista al mar", text: "Lotes con vista directa y permanente al Pacífico, o desde un segundo nivel." },
      { icon: "key", title: "Seguridad", text: "Fraccionamiento privado y delimitado, con acceso controlado 24/7." },
      { icon: "tree", title: "Naturaleza", text: "Más de 40 hectáreas de áreas verdes, parques y juegos infantiles." },
      { icon: "trend", title: "Plusvalía", text: "Zona norte de Ensenada en crecimiento, con infraestructura nueva." },
      { icon: "users", title: "Vida en familia", text: "Calles tranquilas, cancha de pádel y espacios para convivir." },
      { icon: "coins", title: "Sin banco", text: "Financiamiento directo; no necesitas crédito hipotecario." },
    ],
    disclaimer: "Los precios no incluyen gastos de escrituración. Precios y disponibilidad de la etapa 2.5, sujetos a cambio sin previo aviso.",
    photoTag: "Calles y vistas del fraccionamiento",
  },
  lots: {
    eyebrow: "02 · Lotes y precios",
    title: "Elige tu lote en el *plano*.",
    body: "Hay dos zonas: Montaña, con lotes residenciales, de vista y plus; y Mar, con lotes premium, plus y residencial grande. En el plano ves cuáles siguen disponibles y cuáles ya se vendieron.",
    planAlt: "Plano de la etapa 2.5 con los lotes disponibles y vendidos en la zona Montaña (calle Cordillera) y la zona Mar (calle Ladera), por tipo de lote",
    planHint: "Toca el plano para verlo en grande. Los lotes marcados como «Vendido» ya no están disponibles.",
    head: { type: "Tipo", m2: "Superficie", price: "Precio (MXN)", down: "20 % enganche", p12: "12 pagos de", p24: "24 pagos de" },
    zones: [
      {
        name: "Zona Montaña",
        rows: [
        { type: "Residencial", color: "#f5c518", m2: "269–283 m²", price: "$1,445,000", down: "$289,000", p12: "$96,333", p24: "$48,167" },
        { type: "Residencial Select", color: "#6d28d9", m2: "271–275 m²", price: "$1,699,000", down: "$339,800", p12: "$113,267", p24: "$56,633" },
        { type: "Vista", color: "#e11d2e", m2: "259–282 m²", price: "$1,899,000", down: "$379,800", p12: "$126,600", p24: "$63,300" },
        { type: "Plus", color: "#16a34a", m2: "237–308 m²", price: "$1,999,000", down: "$399,800", p12: "$133,267", p24: "$66,633" },
        { type: "Plus Grande", color: "#f97316", m2: "340–390 m²", price: "$2,383,000", down: "$476,600", p12: "$158,867", p24: "$79,433" },
        { type: "Plus Esquina", color: "#ec4899", m2: "404–422 m²", price: "$2,599,000", down: "$519,800", p12: "$173,267", p24: "$86,633" },
        ],
      },
      {
        name: "Zona Mar",
        rows: [
        { type: "Plus", color: "#16a34a", m2: "272–313 m²", price: "$1,999,000", down: "$399,800", p12: "$133,267", p24: "$66,633" },
        { type: "Residencial Grande", color: "#f97316", m2: "339 m²", price: "$2,383,000", down: "$476,600", p12: "$158,867", p24: "$79,433" },
        { type: "Premium", color: "#4f63e8", m2: "274–289 m²", price: "$2,999,000", down: "$599,800", p12: "$199,933", p24: "$99,967" },
        ],
      },
    ],
    footnote:
      "Precios en pesos mexicanos de la etapa 2.5 (noviembre de 2026). Apartado de $20,000 MXN reembolsable. No incluyen gastos de escrituración. Sujetos a cambio y a disponibilidad sin previo aviso.",
  },
  features: {
    title: "El fraccionamiento",
    items: [
      { icon: "key", label: "Acceso controlado" },
      { icon: "users", label: "Seguridad monitoreada 24/7" },
      { icon: "tree", label: "40+ ha de áreas verdes" },
      { icon: "waves", label: "Lotes con vista al mar" },
      { icon: "road", label: "Calles urbanizadas" },
      { icon: "city", label: "Servicios urbanos completos" },
      { icon: "sun", label: "Cancha de pádel" },
      { icon: "plant", label: "Parques y juegos infantiles" },
    ],
  },
  gallery: {
    eyebrow: "Recorrido",
    title: "Vive frente al *mar*.",
    hint: "Toca una foto para verla en grande.",
    photos: [
      { name: "vista-mar", alt: "Vista desde el fraccionamiento hacia la bahía de Ensenada y el océano Pacífico", caption: "Vista a la bahía" },
      { name: "familia", alt: "Familia caminando por una calle del fraccionamiento con vista al mar", caption: "Calles del fraccionamiento" },
      { name: "juegos", alt: "Área de juegos infantiles con resbaladillas y columpios sobre pasto", caption: "Juegos infantiles" },
      { name: "padel", alt: "Persona jugando en la cancha de pádel con barandal de vidrio", caption: "Cancha de pádel" },
      { name: "ciclismo", alt: "Ciclista recorriendo las calles con el cerro y el mar al fondo", caption: "Espacio para moverte" },
      { name: "construccion", alt: "Casas en construcción dentro del fraccionamiento", caption: "Casas en construcción" },
      { name: "costera", alt: "Carretera costera de Ensenada con palmeras, playa y el puerto al fondo", caption: "Ensenada a minutos" },
      { name: "centro-ensenada", alt: "Arco del Distrito Centro Histórico de Ensenada", caption: "Centro de Ensenada" },
    ],
  },
  location: {
    eyebrow: "03 · Ubicación",
    title: "Arriba de la *bahía*, cerca de todo.",
    body:
      "El fraccionamiento está en la Zona Playitas, al norte de Ensenada, en lo alto de la bahía. Estás a minutos del malecón, del puerto y de las playas de El Sauzal, y a menos de una hora de la Ruta del Vino.",
    address: "Calle De La Paz, Zona Playitas, Ensenada, B.C. 22820",
    mapTitle: "Mapa de la ubicación de los terrenos en Zona Playitas, Ensenada",
    openMaps: "Abrir en Google Maps",
    nearby: [
      { icon: "city", place: "Malecón de Ensenada", time: "19 min", distance: "7 km", note: "Centro, puerto y servicios" },
      { icon: "waves", place: "El Sauzal", time: "21 min", distance: "8 km", note: "Playas y costa norte" },
      { icon: "wine", place: "Valle de Guadalupe", time: "45 min", distance: "43 km", note: "Ruta del Vino" },
      { icon: "border", place: "Garita de San Ysidro", time: "2 h", distance: "115 km", note: "Frontera con San Diego" },
    ],
    source: "Tiempos aproximados en auto según Google Maps; varían con el tráfico.",
  },
  audience: {
    eyebrow: "04 · Para quién es",
    title: "Un terreno, *cuatro* maneras de aprovecharlo.",
    items: [
      { icon: "house", title: "Construir tu casa", text: "Un lote urbanizado en una comunidad segura para hacer la casa de tu familia." },
      { icon: "waves", title: "Casa con vista al mar", text: "Para quien quiere despertar viendo el Pacífico sin pagar precio de primera línea." },
      { icon: "coins", title: "Comprar sin banco", text: "Enganche del 20 % y pagos directos con el desarrollo, sin crédito hipotecario." },
      { icon: "trend", title: "Inversión", text: "Compra en etapa 2.5 y aprovecha la plusvalía de una zona que sigue creciendo." },
    ],
  },
  process: {
    eyebrow: "05 · Cómo comprarlo",
    title: "Te acompaño en *cada paso*.",
    intro:
      "Soy Fran Morishita, de Legacy Capital Real Estate. Te muestro los lotes disponibles en persona o por videollamada, te ayudo a elegir el que mejor va con tu presupuesto y te acompaño en todo el proceso de compra.",
    steps: [
      { title: "Visita", text: "Recorremos el fraccionamiento y los lotes disponibles, o te los muestro por videollamada." },
      { title: "Apartado", text: "Eliges tu lote y lo apartas con $20,000 MXN reembolsables." },
      { title: "Enganche y pagos", text: "Das 20 % de enganche y pagas el resto directo, en el plazo que más te convenga." },
    ],
    advisorRole: "CEO, Legacy Capital Real Estate",
  },
  visit: {
    eyebrow: "Agenda tu visita",
    title: "Elige tu lote *antes* de que se venda.",
    body: "Déjame tus datos y te escribo hoy mismo por WhatsApp con la disponibilidad actualizada y para coordinar tu visita.",
    bullets: ["Visita presencial o por videollamada", "Respuesta el mismo día", "Sin compromiso"],
  },
  form: {
    ...es.form,
    projects: [
      { value: "preventa", label: "Terrenos con vista al mar", wa: "los terrenos con vista al mar en Ensenada" },
      { value: "vinedos", label: "Terrenos con vista al mar", wa: "los terrenos con vista al mar en Ensenada" },
      { value: "general", label: "Terrenos con vista al mar", wa: "los terrenos con vista al mar en Ensenada" },
    ],
    messagePh: "¿Qué tipo de lote te interesa? ¿Qué día te gustaría verlos?",
    visitMode: "¿Cómo quieres conocerlos?",
    visitModes: [
      { value: "presencial", label: "Visita en Ensenada" },
      { value: "videollamada", label: "Videollamada" },
    ],
    submit: "Agendar visita",
    submitVisit: "Agendar visita",
    reassurance: "Te respondo el mismo día.",
    success: {
      ...es.form.success,
      body: "Te escribiré por WhatsApp hoy mismo con la disponibilidad de lotes y para coordinar tu visita.",
      fallback: "Si prefieres, escríbeme ahora por WhatsApp con el botón de abajo.",
      whatsapp: "Escribir por WhatsApp",
    },
    waMessage:
      "Hola Fran, soy {name}. Me interesan los terrenos con vista al mar en Ensenada (desde $1,445,000 MXN). ¿Me compartes la disponibilidad y horarios para visitarlos?",
    waGeneric:
      "Hola Fran, me interesan los terrenos con vista al mar en Ensenada (desde $1,445,000 MXN). ¿Me das más información y la disponibilidad?",
  },
  footer: {
    legal:
      "Precios en pesos mexicanos, sujetos a cambio y a disponibilidad sin previo aviso. No incluyen gastos de escrituración. El financiamiento es directo con el desarrollador y está sujeto a sus condiciones. Superficies aproximadas. Fotografías del fraccionamiento y de Ensenada.",
    privacy: "Aviso de privacidad",
    rights: "Legacy Capital Real Estate · Ensenada, Baja California",
  },
  mobileBar: { visit: "Agendar visita", whatsapp: "WhatsApp" },
};

const enCopy: OppCopy = {
  meta: {
    title: "Ocean-view lots in Ensenada from $1,445,000 MXN | Legacy Capital",
    description:
      "2,550 to 4,540 sq ft lots in a gated community with controlled access, 24/7 security and nearly 100 acres of green space, 19 minutes from the Ensenada waterfront. In-house financing. Book a tour with Legacy Capital.",
  },
  card: { title: "Ocean-view lots", place: "Zona Playitas · Ensenada", specs: "2,550–4,540 sq ft lots · in-house financing" },
  a11y: {
    skip: "Skip to content",
    close: "Close",
    prev: "Previous photo",
    next: "Next photo",
    gallery: "Photo gallery of the community",
    quick: "Quick actions",
  },
  langSwitch: { label: "Español", href: "/oportunidades/terrenos-vista-al-mar" },
  topbar: { badge: "Hand-picked opportunity", whatsapp: "Ask Fran" },
  hero: {
    eyebrow: "Zona Playitas · Ensenada, Baja California",
    title: "Your lot with an *ocean view*.",
    subtitle:
      "Lots in a gated, master-planned community with controlled access, 24/7 security and nearly 100 acres of green space and parks. Pacific views, 19 minutes from the waterfront, with in-house financing — no bank needed.",
    priceLabel: "From",
    priceNote: "≈ {usd} USD at the reference exchange rate",
    specs: [
      { icon: "lot", label: "2,550–4,540 sq ft lots" },
      { icon: "waves", label: "Pacific views" },
      { icon: "key", label: "Gated, 24/7 security" },
      { icon: "coins", label: "In-house financing" },
    ],
    ctaPrimary: "Book a tour",
    ctaSecondary: "WhatsApp",
    photosBadge: "8 photos",
    placeTag: "Ensenada, B.C.",
    badge: { value: "99+ ac", label: "of green space" },
  },
  facts: [
    { value: 99, prefix: "+", suffix: " ac", label: "of green space and parks" },
    { value: 2550, suffix: " sq ft", label: "smallest lot; up to 4,540 sq ft" },
    { value: 20, suffix: "%", label: "down payment" },
    { value: 19, suffix: " min", label: "to the Ensenada waterfront" },
  ],
  land: {
    eyebrow: "01 · The opportunity",
    title: "Your own piece of the *Pacific*, paid at your pace.",
    body: [
      "It's a planned, gated community: paved streets, full utilities, controlled access and 24/7 monitored security. Many lots have a direct ocean view, or one from a second floor or rooftop.",
      "Reserve with a refundable $20,000 MXN deposit, put 20% down and pay the rest directly to the developer, no bank involved: in 12 or 24 payments, or ask about terms of up to 60 months.",
    ],
    ideasTitle: "Why here",
    ideas: [
      { icon: "waves", title: "Ocean views", text: "Lots with a direct, permanent Pacific view, or from a second level." },
      { icon: "key", title: "Security", text: "Private, enclosed community with 24/7 controlled access." },
      { icon: "tree", title: "Nature", text: "Nearly 100 acres of green space, parks and playgrounds." },
      { icon: "trend", title: "Appreciation", text: "A growing part of north Ensenada with brand-new infrastructure." },
      { icon: "users", title: "Family life", text: "Quiet streets, a padel court and places to get together." },
      { icon: "coins", title: "No bank", text: "In-house financing; no mortgage needed." },
    ],
    disclaimer: "Prices don't include closing costs. Phase 2.5 prices and availability, subject to change without notice.",
    photoTag: "Streets and views of the community",
  },
  lots: {
    eyebrow: "02 · Lots and prices",
    title: "Pick your lot on the *map*.",
    body: "There are two zones: Mountain, with residential, view and plus lots; and Ocean, with premium, plus and large residential lots. The map shows which are still available and which are sold.",
    planAlt: "Phase 2.5 site map showing available and sold lots in the Mountain zone (Cordillera street) and the Ocean zone (Ladera street), by lot type",
    planHint: "Tap the map to see it full size. Lots marked “Vendido” are sold.",
    head: { type: "Type", m2: "Size", price: "Price (MXN)", down: "20% down", p12: "12 payments of", p24: "24 payments of" },
    zones: [
      {
        name: "Mountain zone",
        rows: [
        { type: "Residential", color: "#f5c518", m2: "269–283 m²", price: "$1,445,000", down: "$289,000", p12: "$96,333", p24: "$48,167" },
        { type: "Residential Select", color: "#6d28d9", m2: "271–275 m²", price: "$1,699,000", down: "$339,800", p12: "$113,267", p24: "$56,633" },
        { type: "View", color: "#e11d2e", m2: "259–282 m²", price: "$1,899,000", down: "$379,800", p12: "$126,600", p24: "$63,300" },
        { type: "Plus", color: "#16a34a", m2: "237–308 m²", price: "$1,999,000", down: "$399,800", p12: "$133,267", p24: "$66,633" },
        { type: "Plus Large", color: "#f97316", m2: "340–390 m²", price: "$2,383,000", down: "$476,600", p12: "$158,867", p24: "$79,433" },
        { type: "Plus Corner", color: "#ec4899", m2: "404–422 m²", price: "$2,599,000", down: "$519,800", p12: "$173,267", p24: "$86,633" },
        ],
      },
      {
        name: "Ocean zone",
        rows: [
        { type: "Plus", color: "#16a34a", m2: "272–313 m²", price: "$1,999,000", down: "$399,800", p12: "$133,267", p24: "$66,633" },
        { type: "Residential Large", color: "#f97316", m2: "339 m²", price: "$2,383,000", down: "$476,600", p12: "$158,867", p24: "$79,433" },
        { type: "Premium", color: "#4f63e8", m2: "274–289 m²", price: "$2,999,000", down: "$599,800", p12: "$199,933", p24: "$99,967" },
        ],
      },
    ],
    footnote:
      "Prices in Mexican pesos for phase 2.5 (November 2026); 1 m² ≈ 10.76 sq ft. Refundable $20,000 MXN reservation. Closing costs not included. Subject to change and availability without notice.",
  },
  features: {
    title: "The community",
    items: [
      { icon: "key", label: "Controlled access" },
      { icon: "users", label: "24/7 monitored security" },
      { icon: "tree", label: "99+ acres of green space" },
      { icon: "waves", label: "Ocean-view lots" },
      { icon: "road", label: "Paved streets" },
      { icon: "city", label: "Full utilities" },
      { icon: "sun", label: "Padel court" },
      { icon: "plant", label: "Parks and playgrounds" },
    ],
  },
  gallery: {
    eyebrow: "Tour",
    title: "Live by the *ocean*.",
    hint: "Tap a photo to see it full size.",
    photos: [
      { name: "vista-mar", alt: "View from the community over Ensenada bay and the Pacific Ocean", caption: "Bay view" },
      { name: "familia", alt: "Family walking along a street in the community with the ocean behind", caption: "Community streets" },
      { name: "juegos", alt: "Playground with slides and swings on grass", caption: "Playground" },
      { name: "padel", alt: "Person playing on the padel court with glass walls", caption: "Padel court" },
      { name: "ciclismo", alt: "Cyclist riding through the streets with the hills and the ocean behind", caption: "Room to move" },
      { name: "construccion", alt: "Homes under construction in the community", caption: "Homes going up" },
      { name: "costera", alt: "Ensenada coastal road with palm trees, beach and the port", caption: "Ensenada minutes away" },
      { name: "centro-ensenada", alt: "Arch of Ensenada's historic downtown district", caption: "Downtown Ensenada" },
    ],
  },
  location: {
    eyebrow: "03 · Location",
    title: "Above the *bay*, close to everything.",
    body:
      "The community sits in Zona Playitas, in north Ensenada, high above the bay. You're minutes from the waterfront, the cruise port and the beaches of El Sauzal, and under an hour from the wine route.",
    address: "De La Paz street, Zona Playitas, Ensenada, B.C. 22820, Mexico",
    mapTitle: "Map of the lots' location in Zona Playitas, Ensenada",
    openMaps: "Open in Google Maps",
    nearby: [
      { icon: "city", place: "Ensenada waterfront", time: "19 min", distance: "4.3 mi", note: "Downtown, port and services" },
      { icon: "waves", place: "El Sauzal", time: "21 min", distance: "5 mi", note: "Beaches and north coast" },
      { icon: "wine", place: "Valle de Guadalupe", time: "45 min", distance: "27 mi", note: "Wine country" },
      { icon: "border", place: "San Ysidro border crossing", time: "2 h", distance: "71 mi", note: "Border with San Diego" },
    ],
    source: "Approximate drive times from Google Maps; they vary with traffic.",
  },
  audience: {
    eyebrow: "04 · Who it's for",
    title: "One lot, *four* ways to make the most of it.",
    items: [
      { icon: "house", title: "Build your home", text: "A lot with full utilities in a safe community to build your family's home." },
      { icon: "waves", title: "An ocean-view retreat", text: "Wake up to the Pacific without paying beachfront prices." },
      { icon: "coins", title: "Buy without a bank", text: "20% down and direct payments to the developer, no mortgage." },
      { icon: "trend", title: "Investment", text: "Buy in phase 2.5 and ride the appreciation of a growing area." },
    ],
  },
  process: {
    eyebrow: "05 · How to buy",
    title: "With you at *every step*.",
    intro:
      "I'm Fran Morishita, with Legacy Capital Real Estate. I'll show you the available lots in person or on a video call, help you pick the one that fits your budget and walk you through the whole purchase, in English or Spanish, including the options for foreign buyers.",
    steps: [
      { title: "Tour", text: "We walk the community and the available lots, or I show them to you on a video call." },
      { title: "Reserve", text: "Pick your lot and hold it with a refundable $20,000 MXN deposit." },
      { title: "Down payment and terms", text: "Put 20% down and pay the rest directly, on the terms that suit you best." },
    ],
    advisorRole: "CEO, Legacy Capital Real Estate",
  },
  visit: {
    eyebrow: "Book your tour",
    title: "Pick your lot *before* it's sold.",
    body: "Leave your details and I'll message you on WhatsApp today with current availability and to set up your tour.",
    bullets: ["In person or by video call", "Same-day reply", "No obligation"],
  },
  form: {
    ...en.form,
    projects: [
      { value: "preventa", label: "Ocean-view lots", wa: "the ocean-view lots in Ensenada" },
      { value: "vinedos", label: "Ocean-view lots", wa: "the ocean-view lots in Ensenada" },
      { value: "general", label: "Ocean-view lots", wa: "the ocean-view lots in Ensenada" },
    ],
    messagePh: "Which lot type interests you? Which day works for a tour?",
    visitMode: "How would you like to see them?",
    visitModes: [
      { value: "presencial", label: "In-person tour" },
      { value: "videollamada", label: "Video call" },
    ],
    submit: "Book a tour",
    submitVisit: "Book a tour",
    reassurance: "Same-day reply.",
    success: {
      ...en.form.success,
      body: "I'll message you on WhatsApp today with lot availability and to set up your tour.",
      fallback: "If you prefer, message me now on WhatsApp with the button below.",
      whatsapp: "Message on WhatsApp",
    },
    waMessage:
      "Hi Fran, I'm {name}. I'm interested in the ocean-view lots in Ensenada (from $1,445,000 MXN). Could you share availability and times for a tour?",
    waGeneric: "Hi Fran, I'm interested in the ocean-view lots in Ensenada (from $1,445,000 MXN). Could you send me more information and availability?",
  },
  footer: {
    legal:
      "Prices in Mexican pesos, subject to change and availability without notice. Closing costs not included. Financing is provided directly by the developer and subject to its terms. Areas are approximate. Photos of the community and of Ensenada.",
    privacy: "Privacy notice",
    rights: "Legacy Capital Real Estate · Ensenada, Baja California",
  },
  mobileBar: { visit: "Book a tour", whatsapp: "WhatsApp" },
};

export const terrenosVistaMar: Opportunity = {
  data,
  copy: { es: esCopy, en: enCopy },
  path: { es: "/oportunidades/terrenos-vista-al-mar", en: "/en/opportunities/ocean-view-lots" },
  short: { es: "/vistamar", en: "/en/vistamar" },
};
