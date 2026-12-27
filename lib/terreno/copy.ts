import { es as esDict } from "@/lib/i18n/es";
import { en as enDict } from "@/lib/i18n/en";
import type { FormCopy } from "./types";

/**
 * Textos de la landing del terreno (los del comparador de precio están en precio.ts y los de renders en renders.ts).
 * - Servicios, tiempos y precio: solo lo que dice la descripción publicada por Fran. No hay agua ni drenaje (dic. 2026).
 * - Régimen ejidal: no prometer escritura ni aumento de valor; la regularización depende del ejido y de las autoridades.
 * - "$4,000 por m²" siempre va junto a "con escritura y servicios": los ejidales de la zona se anuncian en menos.
 */
export type TerrenoCopy = {
  meta: { title: string; description: string };
  a11y: { skip: string; close: string; prev: string; next: string; gallery: string; quick: string };
  langSwitch: { label: string; href: string };
  header: { whatsapp: string; visit: string };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    visit: string;
    whatsapp: string;
    alt: string;
    photoTag: string;
    card: { title: string; zone: string; zoneValue: string; own: string; ownValue: string; result: string; link: string };
  };
  facts: { value: string; label: string }[];
  bar: string;
  price: { eyebrow: string; title: string; body: string };
  why: {
    eyebrow: string;
    title: string;
    body: string;
    today: string;
    chance: string;
    rows: { icon: "ejidal" | "agua" | "calle" | "terreno" | "contado"; today: string; chance: string }[];
    note: string;
    cta: string;
    wa: string;
  };
  lot: {
    eyebrow: string;
    title: string;
    body: string[];
    alt: string;
    sea: string;
    seaSide: string;
    street: string;
    north: string;
    scale: string;
    caption: string;
    sides: { label: string; value: string }[];
  };
  place: { eyebrow: string; title: string; body: string; play: string; pause: string; gallery: string; hint: string; photos: { name: string; alt: string; caption: string }[] };
  location: {
    eyebrow: string;
    title: string;
    body: string;
    address: string;
    mapTitle: string;
    openMaps: string;
    nearby: { icon: "compras" | "escuela" | "gobierno" | "plaza"; place: string; note: string; time: string }[];
    source: string;
  };
  clear: {
    eyebrow: string;
    title: string;
    body: string;
    sheet: { label: string; value: string }[];
    note: string;
    stepsTitle: string;
    steps: { title: string; text: string }[];
    role: string;
    intro: string;
  };
  visit: { eyebrow: string; title: string; body: string; bullets: string[]; price: string };
  form: FormCopy;
  footer: { legal: string; privacy: string; rights: string };
};

const projects = (label: string, wa: string): FormCopy["projects"] =>
  (["preventa", "vinedos", "general"] as const).map((value) => ({ value, label, wa }));

const es: TerrenoCopy = {
  meta: {
    title: "Terreno con vista al mar en Ensenada a $1,616 por m² | Legacy Capital",
    description:
      "619 m² en la parte alta de Ejido Chapultepec por $1,000,000 MXN de contado. En la zona, los terrenos con escritura y servicios se anuncian en $4,000 por m² o más. Régimen ejidal. Agenda tu visita con Fran Morishita.",
  },
  a11y: {
    skip: "Saltar al contenido",
    close: "Cerrar",
    prev: "Foto anterior",
    next: "Foto siguiente",
    gallery: "Galería de fotos del terreno",
    quick: "Acciones rápidas",
  },
  langSwitch: { label: "English", href: "/en/ocean-view-lot" },
  header: { whatsapp: "Pregúntale a Fran", visit: "Agendar visita" },
  hero: {
    eyebrow: "Ejido Chapultepec · Ensenada, B.C.",
    title: "Vista al mar a *$1,616* el metro cuadrado",
    subtitle: "619 m² en zona alta por $1,000,000 MXN, precio cerrado y de contado. Para tu casa, un proyecto familiar o tu inversión.",
    visit: "Agendar visita",
    whatsapp: "WhatsApp",
    alt: "Vista real desde el terreno: la ciudad de Ensenada, la playa, el mar y las islas de Todos Santos en el horizonte",
    photoTag: "Foto real, tomada desde el terreno",
    card: {
      title: "Precio por m²",
      zone: "Con escritura y servicios, en la zona",
      zoneValue: "$4,000 o más",
      own: "Este terreno, ejidal",
      ownValue: "$1,616",
      result: "$1,000,000 de contado",
      link: "Ver la cuenta completa",
    },
  },
  facts: [
    { value: "$1,000,000", label: "MXN, precio cerrado y de contado" },
    { value: "619 m²", label: "según plano de julio de 2025" },
    { value: "43 m", label: "mide el lado que mira al mar" },
    { value: "< 10 min", label: "en auto a Costco y Soriana Híper" },
  ],
  bar: "619 m² con vista al mar · $1,000,000 MXN · $1,616 por m²",
  price: {
    eyebrow: "01 · Lo que ganas al comprar",
    title: "Un millón compra 250\u00a0m² con escritura y servicios. *Aquí compra 619.*",
    body: "En la zona, los terrenos con escritura y servicios se anuncian en $4,000 por\u00a0m² o más. A ese precio, 619\u00a0m² costarían $2,476,000. Este es ejidal, no tiene agua ni drenaje, y cuesta $1,000,000. Esa diferencia es tu margen para ponerle servicios y, si te conviene, regularizarlo.",
  },
  why: {
    eyebrow: "02 · Por qué cuesta menos",
    title: "El precio bajo tiene razones claras. *Algunas las cambias tú.*",
    body: "Ese es el margen de esta inversión: entras a precio de terreno ejidal y decides cuánto trabajo le quieres sumar.",
    today: "Hoy",
    chance: "Tu oportunidad",
    rows: [
      {
        icon: "ejidal",
        today: "Es régimen ejidal",
        chance: "Puedes gestionar, si te conviene, el trámite para convertirlo en propiedad privada. Si se logra, puede aumentar todavía más su valor.",
      },
      {
        icon: "agua",
        today: "No tiene agua ni drenaje",
        chance: "Puedes resolverlo con cisterna y pipas, y con fosa séptica o biodigestor. Ya hay postes de luz para conectar la energía eléctrica.",
      },
      {
        icon: "calle",
        today: "La calle no tiene pavimento ni banquetas",
        chance: "Pagas precio de calle de tierra, no de fraccionamiento urbanizado.",
      },
      {
        icon: "terreno",
        today: "Es terreno rústico y con pendiente",
        chance: "Baja hacia el mar. Con una terraza o un segundo nivel, la vista queda por encima de los techos de abajo.",
      },
      {
        icon: "contado",
        today: "Se paga de contado",
        chance: "Pocos compradores pueden hacerlo. Si tienes el dinero listo, compras sin banco, sin intereses y sin mensualidades.",
      },
    ],
    note: "La regularización depende del ejido y de las autoridades, tiene costos y tiempos propios, y no está garantizada. El agua, el drenaje y la conexión de luz van por cuenta del comprador.",
    cta: "Hablar de los números con Fran",
    wa: "Hola Fran, vi el terreno con vista al mar en Ejido Chapultepec y quiero revisar los números y el régimen ejidal contigo.",
  },
  lot: {
    eyebrow: "04 · El lote",
    title: "El lado más largo *mira al mar*.",
    body: [
      "Son 43 metros hacia el poniente, donde están el mar y la puesta de sol. Ahí caben la sala, las recámaras y la terraza con la misma vista.",
      "Hacia el sur, el lote se abre en una curva de 20 metros del lado de la calle, con espacio para la entrada y el estacionamiento.",
    ],
    alt: "Plano a escala del terreno de 619 m²: 10.00 m al norte, 39.54 m al oriente, 20.12 m en curva hacia la calle y 42.84 m al poniente, hacia el mar",
    sea: "Al mar",
    seaSide: "42.84 m hacia el mar",
    street: "Calle",
    north: "N",
    scale: "10 m",
    caption: "Dibujo a escala con las medidas del plano del 30 de julio de 2025 (619.97 m²).",
    sides: [
      { label: "Poniente, hacia el mar", value: "42.84 m" },
      { label: "Oriente", value: "39.54 m" },
      { label: "Sur, curva hacia la calle", value: "20.12 m" },
      { label: "Norte", value: "10.00 m" },
    ],
  },
  place: {
    eyebrow: "05 · El lugar",
    title: "El terreno, *tal como es*.",
    body: "Video y fotos grabados ahí mismo, sin efectos: la vegetación, los vecinos, la ciudad y el mar. Si te gusta lo que ves, ven a pararte en el terreno.",
    play: "Reproducir el recorrido del terreno",
    pause: "Pausar el video",
    gallery: "Fotos",
    hint: "Toca una foto para verla en grande.",
    photos: [
      { name: "vista-mar", alt: "Vista del océano Pacífico y las islas en el horizonte, con la ciudad y la playa al frente", caption: "El mar y las islas, con zoom" },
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
    eyebrow: "06 · Ubicación",
    title: "Arriba, con la ciudad *a la mano*.",
    body: "Ejido Chapultepec está al sur de Ensenada. Tienes la vista de la parte alta y tus compras, la escuela y el Ayuntamiento cerca.",
    address: "Ejido Chapultepec, Ensenada, Baja California",
    mapTitle: "Mapa del terreno en Ejido Chapultepec, Ensenada",
    openMaps: "Abrir la ubicación en Google Maps",
    nearby: [
      { icon: "compras", place: "Costco y Soriana Híper", note: "Supermercado y compras", time: "< 10 min" },
      { icon: "plaza", place: "Macroplaza del Mar y Walmart", note: "Tiendas y restaurantes", time: "12 min" },
      { icon: "escuela", place: "CBTis 41", note: "Preparatoria", time: "Cerca" },
      { icon: "gobierno", place: "Ayuntamiento de Ensenada", note: "Trámites y servicios", time: "Cerca" },
    ],
    source: "Tiempos aproximados en auto; varían con el tráfico.",
  },
  clear: {
    eyebrow: "07 · Cuentas claras",
    title: "Primero revisas. *Después* pagas.",
    body: "Todo lo que conviene saber antes de decidir, en un solo lugar.",
    sheet: [
      { label: "Precio", value: "$1,000,000 MXN, cerrado y de contado. Unos US$50,000 a 20 pesos por dólar." },
      { label: "Superficie", value: "619 m², según el plano del 30 de julio de 2025." },
      { label: "Régimen", value: "Ejidal. Se transmite por cesión de derechos, no con escritura pública." },
      { label: "Documentación", value: "Disponible para que la revises con tu notario o abogado agrario." },
      { label: "Servicios", value: "Hay postes de luz para conectar la energía eléctrica. No hay agua ni drenaje: suma cisterna y fosa séptica o biodigestor a tu presupuesto." },
      { label: "Calle y terreno", value: "Sin pavimento ni banquetas. Es rústico y con pendiente: considera estudio de suelo y nivelación en tu presupuesto." },
      { label: "Regularización", value: "Opcional y por tu cuenta. Puede aumentar el valor; no está garantizada." },
    ],
    note: "Antes de dar cualquier pago, confirma con un notario o abogado agrario quién tiene los derechos y cómo se transmiten.",
    stepsTitle: "Así se compra",
    steps: [
      { title: "Visita", text: "Camina el terreno y comprueba la vista. También te lo puedo mostrar por videollamada." },
      { title: "Revisión", text: "Ves el plano y la documentación disponible, y tu notario o abogado agrario la revisa." },
      { title: "Acuerdo", text: "Si todo está en orden, se firma la cesión de derechos con asesoría legal y se hace el pago." },
    ],
    role: "CEO, Legacy Capital Real Estate",
    intro: "Te llevo al terreno, te enseño los papeles disponibles y te digo de frente lo que se sabe y lo que falta por confirmar.",
  },
  visit: {
    eyebrow: "Agenda tu visita",
    title: "Ven a ver *el atardecer*.",
    body: "Déjame tus datos y te escribo por WhatsApp para acordar el día y la hora.",
    bullets: ["Visita presencial o por videollamada", "Trato directo con Fran", "Sin compromiso"],
    price: "$1,000,000 MXN",
  },
  form: {
    ...esDict.form,
    projects: projects("Terreno en Ejido Chapultepec", "el terreno con vista al mar en Ejido Chapultepec"),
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
      ...esDict.form.success,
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
      "Terreno en régimen ejidal, sin servicio de agua ni drenaje; la operación es una cesión de derechos y no una compraventa con escritura pública. Precio de contado y disponibilidad sujetos a cambio sin previo aviso. Superficie según plano de julio de 2025. Las comparaciones usan precios de anuncios de diciembre de 2026: no son un avalúo ni una promesa de ganancia. El uso de suelo, los permisos, los servicios y cualquier regularización dependen del ejido y de las autoridades. La vista puede cambiar con construcciones futuras de terceros. Las imágenes de proyectos son ilustrativas. Esta página es informativa y no sustituye la asesoría legal.",
    privacy: "Aviso de privacidad",
    rights: "Legacy Capital Real Estate · Ensenada, Baja California",
  },
};

const en: TerrenoCopy = {
  meta: {
    title: "Ocean-view lot in Ensenada for about US$50,000 | Legacy Capital",
    description:
      "619 m² (6,663 sq ft) in the upper part of Ejido Chapultepec for $1,000,000 MXN in cash. Nearby lots with a deed and utilities are listed at about US$200 per m² or more. Ejido land. Book a visit with Fran Morishita.",
  },
  a11y: {
    skip: "Skip to content",
    close: "Close",
    prev: "Previous photo",
    next: "Next photo",
    gallery: "Photo gallery of the lot",
    quick: "Quick actions",
  },
  langSwitch: { label: "Español", href: "/terreno-vista-al-mar" },
  header: { whatsapp: "Ask Fran", visit: "Book a visit" },
  hero: {
    eyebrow: "Ejido Chapultepec · Ensenada, B.C.",
    title: "An ocean-view lot for about *US$50,000*",
    subtitle: "6,663 sq ft (619 m²) on high ground for $1,000,000 MXN, one firm price in cash. For your home, a family project or an investment.",
    visit: "Book a visit",
    whatsapp: "WhatsApp",
    alt: "Actual view from the lot: the city of Ensenada, the beach, the ocean and the Todos Santos islands on the horizon",
    photoTag: "Actual photo, taken from the lot",
    card: {
      title: "Price per m²",
      zone: "With a deed and utilities, nearby",
      zoneValue: "US$200 or more",
      own: "This lot, ejido land",
      ownValue: "US$81",
      result: "$1,000,000 MXN cash",
      link: "See the full math",
    },
  },
  facts: [
    { value: "$1,000,000", label: "MXN, one firm price in cash" },
    { value: "6,663 sq ft", label: "619 m², per a July 2025 survey" },
    { value: "141 ft", label: "along the side that faces the ocean" },
    { value: "< 10 min", label: "by car to Costco and Soriana" },
  ],
  bar: "6,663 sq ft with an ocean view · $1,000,000 MXN · about US$50,000",
  price: {
    eyebrow: "01 · What you gain going in",
    title: "A million pesos buys 250\u00a0m² with a deed and utilities. *Here it buys 619.*",
    body: "Nearby lots with a deed and utilities are listed at about US$200 per\u00a0m² or more ($4,000 MXN). At that price, 619\u00a0m² would cost about US$123,800. This one is ejido land with no water or sewer service, and costs about US$50,000. That difference is your margin to add services and, if it suits you, convert it to private property.",
  },
  why: {
    eyebrow: "02 · Why it costs less",
    title: "The low price has clear reasons. *Some you can change.*",
    body: "That is the margin in this investment: you come in at the price of ejido land and decide how much work you want to put into it.",
    today: "Today",
    chance: "Your opportunity",
    rows: [
      {
        icon: "ejidal",
        today: "It is ejido land",
        chance: "If it suits you, you can apply to convert it to private property. If that goes through, its value may rise further.",
      },
      {
        icon: "agua",
        today: "It has no water or sewer service",
        chance: "You can solve it with a cistern and water deliveries, and a septic tank or biodigester. Power poles are already there to connect electricity.",
      },
      {
        icon: "calle",
        today: "The street has no pavement or sidewalks",
        chance: "You pay a dirt-road price, not the price of a finished development.",
      },
      {
        icon: "terreno",
        today: "It is raw, sloped land",
        chance: "It slopes down toward the ocean. From a terrace or a second floor, the view clears the roofs below.",
      },
      {
        icon: "contado",
        today: "It is a cash sale",
        chance: "Few buyers can do that. If your money is ready, you buy with no bank, no interest and no monthly payments.",
      },
    ],
    note: "Conversion depends on the ejido and the authorities, has its own costs and timeline, and is not guaranteed. Water, sewage and the electrical hookup are at the buyer's cost. Foreign nationals face specific restrictions on ejido land: speak to a Mexican agrarian attorney first.",
    cta: "Go over the numbers with Fran",
    wa: "Hi Fran, I saw the ocean-view lot in Ejido Chapultepec and would like to go over the numbers and the ejido process with you.",
  },
  lot: {
    eyebrow: "04 · The lot",
    title: "The longest side *faces the ocean*.",
    body: [
      "It runs 141 feet along the west, where the ocean and the sunset are. The living room, bedrooms and terrace can all share the same view.",
      "To the south, the lot opens into a 66-foot curve on the street side, with room for the entrance and parking.",
    ],
    alt: "Scale drawing of the 619 m² lot: 10.00 m on the north, 39.54 m on the east, a 20.12 m curve toward the street and 42.84 m on the west, toward the ocean",
    sea: "To the ocean",
    seaSide: "42.84 m toward the ocean",
    street: "Street",
    north: "N",
    scale: "10 m",
    caption: "Drawn to scale from the survey dated July 30, 2025 (619.97 m²).",
    sides: [
      { label: "West, toward the ocean", value: "141 ft (42.84 m)" },
      { label: "East", value: "130 ft (39.54 m)" },
      { label: "South, curve on the street", value: "66 ft (20.12 m)" },
      { label: "North", value: "33 ft (10.00 m)" },
    ],
  },
  place: {
    eyebrow: "05 · The place",
    title: "The lot, *as it is*.",
    body: "Video and photos taken on site, with no effects: the vegetation, the neighbors, the city and the ocean. If you like what you see, come and stand on the lot.",
    play: "Play the video of the lot",
    pause: "Pause the video",
    gallery: "Photos",
    hint: "Tap a photo to see it full size.",
    photos: [
      { name: "vista-mar", alt: "View of the Pacific Ocean and islands on the horizon, with the city and beach in front", caption: "The ocean and islands, zoomed in" },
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
    eyebrow: "06 · Location",
    title: "Up high, with the city *close by*.",
    body: "Ejido Chapultepec is on the south side of Ensenada. You get the view from high ground, with shopping, a high school and City Hall nearby.",
    address: "Ejido Chapultepec, Ensenada, Baja California, Mexico",
    mapTitle: "Map of the lot in Ejido Chapultepec, Ensenada",
    openMaps: "Open the location in Google Maps",
    nearby: [
      { icon: "compras", place: "Costco and Soriana Híper", note: "Groceries and shopping", time: "< 10 min" },
      { icon: "plaza", place: "Macroplaza del Mar and Walmart", note: "Stores and restaurants", time: "12 min" },
      { icon: "escuela", place: "CBTis 41", note: "High school", time: "Nearby" },
      { icon: "gobierno", place: "Ensenada City Hall", note: "Permits and services", time: "Nearby" },
    ],
    source: "Approximate drive times; they vary with traffic.",
  },
  clear: {
    eyebrow: "07 · Straight talk",
    title: "Review first. *Then* pay.",
    body: "Everything worth knowing before you decide, in one place.",
    sheet: [
      { label: "Price", value: "$1,000,000 MXN, firm and in cash. About US$50,000 at 20 pesos per dollar." },
      { label: "Size", value: "619 m² (6,663 sq ft), per the survey dated July 30, 2025." },
      { label: "Tenure", value: "Ejido land. It changes hands through an assignment of rights, not a public deed." },
      { label: "Documents", value: "Available for your notary or agrarian attorney to review." },
      { label: "Utilities", value: "There are power poles to connect electricity. There is no water or sewer service: budget for a cistern and a septic tank or biodigester." },
      { label: "Street and land", value: "No pavement or sidewalks. It is raw, sloped land: budget for a soil study and grading." },
      { label: "Conversion", value: "Optional and at your own cost. It may raise the value; it is not guaranteed." },
    ],
    note: "Before making any payment, confirm with a notary or agrarian attorney who holds the rights and how they are transferred. Foreign nationals face specific restrictions on ejido land.",
    stepsTitle: "How to buy it",
    steps: [
      { title: "Visit", text: "Walk the lot and see the view for yourself. I can also show it to you on a video call." },
      { title: "Review", text: "You see the survey and the available documents, and your notary or agrarian attorney reviews them." },
      { title: "Agreement", text: "If everything is in order, the assignment of rights is signed with legal advice and payment is made." },
    ],
    role: "CEO, Legacy Capital Real Estate",
    intro: "I'll take you to the lot, show you the available documents and tell you plainly what is known and what still needs confirming, in English or Spanish.",
  },
  visit: {
    eyebrow: "Book your visit",
    title: "Come see *the sunset*.",
    body: "Leave your details and I'll message you on WhatsApp to set a day and time.",
    bullets: ["In person or by video call", "Deal directly with Fran", "No obligation"],
    price: "$1,000,000 MXN",
  },
  form: {
    ...enDict.form,
    projects: projects("Lot in Ejido Chapultepec", "the ocean-view lot in Ejido Chapultepec"),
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
      ...enDict.form.success,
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
      "Ejido land with no water or sewer service; the transaction is an assignment of rights, not a sale with a public deed. The price is set in Mexican pesos; dollar amounts are approximate, at 20 pesos per dollar. Cash price and availability subject to change without notice. Area per a July 2025 survey. Comparisons use asking prices from December 2026: they are not an appraisal or a promise of profit. Zoning, permits, utilities and any conversion depend on the ejido and the authorities. Future construction by others may change the view. Project images are illustrative. This page is informational and does not replace legal advice.",
    privacy: "Privacy notice",
    rights: "Legacy Capital Real Estate · Ensenada, Baja California",
  },
};

export const copy: { es: TerrenoCopy; en: TerrenoCopy } = { es, en };
