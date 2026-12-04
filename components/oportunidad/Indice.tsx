import Image from "next/image";
import { ArrowRight, MapPin, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { OPORTUNIDADES } from "@/lib/oportunidades";
import { site, waLink, type Lang } from "@/lib/site";
import { href } from "@/lib/projects";
import { Logo } from "@/components/ui/Logo";
import { Em } from "@/components/showcase/primitives";

/** Tarjetas que llevan a páginas del sitio (no a una landing de lib/oportunidades) */
const EXTRA = [
  {
    key: "entrega-inmediata",
    href: { es: "/entrega-inmediata", en: "/en/move-in-ready" },
    image: "/img/vdm/pool-pergola.jpg",
    badge: { es: "Entrega inmediata", en: "Move-in ready" },
    alt: { es: "Alberca con pérgola y casa club de la comunidad", en: "Pool with pergola and clubhouse in the community" },
    place: { es: "El Sauzal · Ensenada", en: "El Sauzal · Ensenada" },
    title: { es: "Estrena hoy entre el mar y el Valle", en: "Move in today between the ocean and wine country" },
    specs: {
      es: "Casas y departamentos terminados · casa club y alberca",
      en: "Finished homes and condos · clubhouse and pool",
    },
    priceLabel: { es: "Desde", en: "From" },
    price: "$3,640,000 MXN",
  },
] as const;

type Card = {
  key: string;
  href: string;
  image: string;
  alt: string;
  badge: string;
  gold?: boolean;
  place: string;
  title: string;
  specs: string;
  priceLabel: string;
  price: string;
};

/** Orden del índice y de "Otras oportunidades" (de mayor a menor precio, según Fran). */
const ORDER = ["entrega-inmediata", "terrenos-vista-al-mar", "casa-san-carlos", "lote-valle-de-guadalupe"];

function allCards(lang: Lang): Card[] {
  const opps: Card[] = OPORTUNIDADES.map((o) => {
    const t = o.copy[lang];
    const main = o.data.pics.hero[0];
    return {
      key: o.data.slug,
      href: o.path[lang],
      image: `/img/oportunidades/${o.data.slug}/${main}.jpg`,
      alt: t.gallery.photos.find((p) => p.name === main)?.alt ?? "",
      badge: t.hero.badge.value,
      place: t.card.place,
      title: t.card.title,
      specs: t.card.specs,
      priceLabel: t.hero.priceLabel,
      price: o.data.priceMxn ? `$${o.data.priceMxn.toLocaleString("en-US")} MXN` : `$${o.data.priceUsd.toLocaleString("en-US")} USD`,
    };
  });
  const extra: Card[] = EXTRA.map((x) => ({
    key: x.key,
    href: x.href[lang],
    image: x.image,
    alt: x.alt[lang],
    badge: x.badge[lang],
    gold: true,
    place: x.place[lang],
    title: x.title[lang],
    specs: x.specs[lang],
    priceLabel: x.priceLabel[lang],
    price: x.price,
  }));
  const rank = (k: string) => (ORDER.indexOf(k) + 1 || 99);
  return [...extra, ...opps].sort((a, b) => rank(a.key) - rank(b.key));
}

/** Tarjetas del índice; `exclude` quita la propiedad de la página actual. */
export function CardGrid({ lang, exclude }: { lang: Lang; exclude?: string }) {
  const cta = COPY[lang].cta;
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {allCards(lang)
        .filter((x) => x.key !== exclude)
        .map((x) => (
          <li key={x.key}>
            <a
              href={x.href}
              className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-surface text-ink shadow-[0_30px_80px_-40px_rgb(var(--shadow)/0.5)] transition hover:-translate-y-1"
            >
              <span className="relative block aspect-[16/10] overflow-hidden bg-bg-alt">
                <Image src={x.image} alt={x.alt} fill quality={72} sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" />
                <span
                  className={
                    x.gold
                      ? "absolute left-4 top-4 rounded-full bg-gold-400 px-3.5 py-1.5 text-sm font-semibold text-navy-950"
                      : "absolute left-4 top-4 rounded-full bg-navy-950/75 px-3.5 py-1.5 text-sm font-medium text-cream-100 backdrop-blur"
                  }
                >
                  {x.badge}
                </span>
              </span>
              <span className="flex flex-1 flex-col p-6 md:p-8">
                <span className="flex items-center gap-2 text-sm text-ink-soft">
                  <MapPin className="size-4 text-gold-ink" weight="fill" aria-hidden />
                  {x.place}
                </span>
                <span className="mt-3 font-display text-[1.9rem] leading-tight">{x.title}</span>
                <span className="mt-2 text-ink-soft">{x.specs}</span>
                <span className="mt-auto flex items-end justify-between gap-4 pt-6">
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">{x.priceLabel}</span>
                    <span className="display mt-1 block text-3xl">{x.price}</span>
                  </span>
                  <span className="inline-flex items-center gap-2 font-medium text-ink">
                    {cta}
                    <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
                  </span>
                </span>
              </span>
            </a>
          </li>
        ))}
    </ul>
  );
}

const MORE = {
  es: { eyebrow: "Sigue explorando", title: "Otras oportunidades *disponibles*.", all: "Ver el índice completo" },
  en: { eyebrow: "Keep exploring", title: "More *available* opportunities.", all: "See the full index" },
} as const;

/** Bloque al final de cada landing: las demás oportunidades, para no tener que regresar al índice. */
export function OtherOpportunities({ lang, exclude }: { lang: Lang; exclude: string }) {
  const m = MORE[lang];
  return (
    <section className="bg-bg-alt py-20 md:py-28" aria-labelledby="otras-oportunidades">
      <div className="container-x">
        <p className="text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-gold-ink">{m.eyebrow}</p>
        <h2 id="otras-oportunidades" className="display mt-4 text-4xl md:text-5xl">
          <Em text={m.title} />
        </h2>
        <div className="mt-10">
          <CardGrid lang={lang} exclude={exclude} />
        </div>
        <div className="mt-10 flex justify-center">
          <a href={lang === "es" ? "/indice-propiedades" : "/en/properties-index"} className="inline-flex items-center gap-2 font-medium text-ink hover:underline">
            {m.all}
            <ArrowRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

const COPY = {
  es: {
    eyebrow: "Legacy Capital · Selección privada",
    title: "Oportunidades *seleccionadas*.",
    body: "Terrenos, casas y departamentos en Ensenada y el Valle, elegidos por su precio y su potencial. Cada una tiene su propia página con fotos, ubicación y forma de agendar tu visita.",
    cta: "Ver propiedad",
    priceLabel: "Precio",
    wa: "¿Buscas algo en especial? Escríbele a Fran",
    waMsg: "Hola Fran, vi las oportunidades seleccionadas de Legacy Capital y me gustaría más información.",
    langLabel: "English",
    langHref: "/en/opportunities",
    privacy: "Aviso de privacidad",
    rights: "Legacy Capital Real Estate · Ensenada, Baja California",
  },
  en: {
    eyebrow: "Legacy Capital · Private selection",
    title: "Hand-picked *opportunities*.",
    body: "Lots, homes and condos in Ensenada and wine country, chosen for their price and potential. Each one has its own page with photos, location and a way to book your tour.",
    cta: "See property",
    priceLabel: "Price",
    wa: "Looking for something specific? Message Fran",
    waMsg: "Hi Fran, I saw Legacy Capital's hand-picked opportunities and would like more information.",
    langLabel: "Español",
    langHref: "/oportunidades",
    privacy: "Privacy notice",
    rights: "Legacy Capital Real Estate · Ensenada, Baja California",
  },
} as const;

/** Índice de oportunidades fuera del portafolio (solo con link, noindex). */
export function Indice({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <>
      <main className="min-h-[100dvh] bg-bg">
        <section className="section-dark on-dark relative isolate overflow-hidden pb-24 pt-8 md:pb-32">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_0%_0%,#1a2b4c_0%,#0a1a2e_60%)]" />
          <div className="container-x">
            <div className="flex items-center justify-between gap-4">
              <Logo tone="light" />
              <a href={c.langHref} hrefLang={lang === "es" ? "en" : "es"} className="rounded-full px-3 py-2 text-sm font-medium text-cream-100/80 hover:text-cream-100">
                {c.langLabel}
              </a>
            </div>
            <p className="mt-16 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-gold-300 md:mt-24">{c.eyebrow}</p>
            <h1 className="display mt-5 max-w-[14ch] text-[3rem] leading-[1.02] md:text-7xl">
              <Em text={c.title} />
            </h1>
            <span aria-hidden className="mt-7 block h-px w-28 bg-gold-500" />
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-cream-100/80">{c.body}</p>
          </div>
        </section>

        <section className="container-x -mt-14 pb-20 md:-mt-20 md:pb-28">
          <CardGrid lang={lang} />
          <div className="mt-12 flex justify-center">
            <a href={waLink(c.waMsg)} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
              <WhatsappLogo className="size-5" weight="fill" aria-hidden />
              {c.wa}
            </a>
          </div>
        </section>
      </main>
      <footer className="on-dark bg-navy-950 py-10 text-cream-100">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 text-xs text-cream-100/60">
          <p>
            © {new Date().getFullYear()} {c.rights} · {site.advisor.phoneDisplay}
          </p>
          <a href={href("privacy", lang)} className="hover:text-cream-100 hover:underline">
            {c.privacy}
          </a>
        </div>
      </footer>
    </>
  );
}
