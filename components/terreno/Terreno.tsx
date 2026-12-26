import Image, { getImageProps } from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bank,
  Drop,
  GraduationCap,
  HandCoins,
  MapPin,
  Mountains,
  Phone,
  RoadHorizon,
  Scroll,
  ShoppingCart,
  Storefront,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { en } from "@/lib/i18n/en";
import { es } from "@/lib/i18n/es";
import { href } from "@/lib/projects";
import { site, type Lang } from "@/lib/site";
import { copy, type TerrenoCopy } from "@/lib/terreno/copy";
import { terreno } from "@/lib/terreno/data";
import { LeadForm } from "@/components/lead/LeadForm";
import { LeadProvider } from "@/components/lead/LeadProvider";
import { Enter, Gallery, MobileBar, OppProvider, VisitButton, WaButton } from "@/components/oportunidad/client";
import { AdvisorAvatar } from "@/components/sections/Advisor";
import { Em } from "@/components/showcase/primitives";
import { InViewVideo } from "@/components/ui/InViewVideo";
import { Logo } from "@/components/ui/Logo";
import { HorizonLine, Reveal } from "@/components/ui/Reveal";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { Build } from "./Build";
import { LotDrawing } from "./LotDrawing";
import { PriceGap } from "./PriceGap";
import { StickyBar } from "./StickyBar";

const WHY_ICONS: Record<TerrenoCopy["why"]["rows"][number]["icon"], Icon> = {
  ejidal: Scroll,
  agua: Drop,
  calle: RoadHorizon,
  terreno: Mountains,
  contado: HandCoins,
};
const PLACE_ICONS: Record<TerrenoCopy["location"]["nearby"][number]["icon"], Icon> = {
  compras: ShoppingCart,
  escuela: GraduationCap,
  gobierno: Bank,
  plaza: Storefront,
};

/** Foto de portada: encuadre horizontal en escritorio y vertical en celular, con el horizonte bajo el texto. */
function HeroPhoto({ alt }: { alt: string }) {
  const common = { alt, fill: true, quality: 85, sizes: "100vw", priority: true } as const;
  const tall = getImageProps({ ...common, src: "/img/terreno/hero-movil.jpg" }).props;
  const wide = getImageProps({ ...common, src: "/img/terreno/hero.jpg" }).props;
  return (
    <picture>
      <source media="(max-width: 1023px)" srcSet={tall.srcSet} sizes="100vw" />
      <img {...wide} alt={alt} className="kenburns origin-[50%_72%] object-cover object-bottom" />
    </picture>
  );
}

/** Landing del terreno con vista al mar. Página independiente: sin menú del sitio y sin enlaces desde otras páginas. */
export function Terreno({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const dict = lang === "es" ? es : en;
  const privacyHref = href("privacy", lang);
  const visitTitle = t.visit.title.replace(/\*/g, "");
  const mapsEmbed = `https://www.google.com/maps?q=${terreno.lat},${terreno.lng}&z=15&hl=${lang}&output=embed`;

  return (
    <LeadProvider
      t={{ form: t.form, dialog: dict.dialog, a11y: dict.a11y, quickForm: { subtitle: t.visit.body } }}
      lang={lang}
      privacyHref={privacyHref}
      project="general"
    >
      <OppProvider value={{ origin: terreno.origin, interes: "inversion", dir: terreno.img, lotM2: terreno.m2 }}>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-bg"
        >
          {t.a11y.skip}
        </a>

        <header className="absolute inset-x-0 top-0 z-30">
          <div className="container-x flex items-center justify-between gap-4 py-5">
            <Logo tone="light" />
            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href={t.langSwitch.href}
                hrefLang={lang === "es" ? "en" : "es"}
                className="rounded-full px-3 py-2 text-sm font-medium text-cream-100/90 transition hover:text-white"
              >
                {t.langSwitch.label}
              </a>
              <WaButton label={t.header.whatsapp} message={t.form.waGeneric} origin="header" className="btn btn-glass hidden px-4 py-2.5 text-sm sm:inline-flex" />
            </div>
          </div>
        </header>
        <StickyBar text={t.bar} visit={t.header.visit} whatsapp="WhatsApp" title={visitTitle} message={t.form.waGeneric} label={t.a11y.quick} />

        <main id="contenido">
          {/* ——— Portada: el cielo lleva el texto y el mar queda a la vista ——— */}
          <section className="on-dark relative bg-[#0a1a2e] text-cream-100" aria-labelledby="terreno-title">
            <div className="relative isolate overflow-hidden">
              <div className="absolute inset-0 -z-10">
                <HeroPhoto alt={t.hero.alt} />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_22_42/0.86)_0%,rgb(12_28_54/0.6)_52%,rgb(12_28_54/0)_70%,rgb(10_26_46/0.1)_84%,#0a1a2e_100%)] lg:bg-[linear-gradient(180deg,rgb(10_22_42/0.8)_0%,rgb(12_28_54/0.55)_48%,rgb(12_28_54/0)_70%,rgb(10_26_46/0.2)_86%,#0a1a2e_100%)]"
                />
              </div>
              <div className="container-x flex flex-col pb-20 pt-28 lg:min-h-[min(100svh,64rem)] lg:pb-14 lg:pt-32">
                <Enter delay={0.05}>
                  <p className="text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-gold-300">{t.hero.eyebrow}</p>
                </Enter>
                <Enter delay={0.15}>
                  <h1 id="terreno-title" className="display mt-5 max-w-[15ch] text-[2.9rem] leading-[1.02] xs:text-[3.3rem] md:text-7xl xl:text-[5.6rem]">
                    <Em text={t.hero.title} />
                  </h1>
                </Enter>
                <Enter delay={0.28}>
                  <p className="mt-6 max-w-[46ch] text-[1.08rem] leading-relaxed text-cream-100/95 md:text-xl md:leading-relaxed">{t.hero.subtitle}</p>
                </Enter>
                <Enter delay={0.4}>
                  <div className="mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:gap-3">
                    <VisitButton label={t.hero.visit} title={visitTitle} origin="hero" className="btn btn-gold btn-glow px-3 sm:btn-lg sm:px-8" />
                    <WaButton label={t.hero.whatsapp} message={t.form.waGeneric} origin="hero" className="btn btn-glass px-3 sm:btn-lg sm:px-8" />
                  </div>
                </Enter>
                <p className="mt-52 flex items-center gap-2 self-start rounded-full bg-navy-950/65 px-3.5 py-2 text-sm text-cream-100 backdrop-blur md:mt-72 lg:mt-auto">
                  <MapPin className="size-4 text-gold-400" weight="fill" aria-hidden />
                  {t.hero.photoTag}
                </p>
              </div>
            </div>

            {/* Tarjeta de precio: en celular va debajo de la foto para no tapar el mar */}
            <div className="container-x relative z-10 -mt-12 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-14 lg:mt-0">
              <Enter delay={0.55} y={36} className="lg:pointer-events-auto lg:ml-auto lg:w-[27rem]">
                <aside className="rounded-[22px] border border-white/20 bg-navy-950/80 p-5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] backdrop-blur-xl md:p-6 lg:bg-navy-950/70" aria-label={t.hero.card.title}>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">{t.hero.card.title}</p>
                  <HeroBar label={t.hero.card.zone} value={t.hero.card.zoneValue} share={1} tone="bg-[#8ba0ba]" />
                  <HeroBar label={t.hero.card.own} value={t.hero.card.ownValue} share={terreno.perM2 / terreno.refPerM2} tone="bg-gold-400" strong />
                  <div className="mt-5 flex flex-wrap items-end justify-between gap-x-5 gap-y-3 border-t border-cream-100/15 pt-4">
                    <p className="display text-[2.1rem] leading-none text-gold-300">{t.hero.card.result}</p>
                    <a href="#precio" className="inline-flex items-center gap-1.5 text-sm font-medium text-cream-100 underline-offset-4 hover:underline">
                      {t.hero.card.link}
                      <ArrowDown className="size-4" weight="bold" aria-hidden />
                    </a>
                  </div>
                </aside>
              </Enter>
            </div>
          </section>

          {/* ——— Cifras ——— */}
          <section className="section-dark on-dark pt-6 lg:pt-0" aria-label={t.hero.eyebrow}>
            <dl className="container-x grid grid-cols-2 border-cream-100/12 lg:grid-cols-4 lg:border-t">
              {t.facts.map((f, i) => (
                <div
                  key={f.label}
                  className={`flex flex-col-reverse justify-end border-cream-100/12 py-7 pr-4 md:py-9 ${i % 2 ? "border-l pl-5 md:pl-8" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-8" : ""}`}
                >
                  <dt className="mt-2 text-[0.92rem] leading-snug text-cream-100/70">{f.label}</dt>
                  <dd className="display whitespace-nowrap text-[1.75rem] leading-none xs:text-[2rem] md:text-[2.9rem]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* ——— 01 · Ventaja de precio ——— */}
          <section id="precio" className="section-dark on-dark border-t border-cream-100/12 pb-20 pt-20 md:pb-32 md:pt-28" aria-labelledby="price-title">
            <div className="container-x">
              <Reveal>
                <p className="eyebrow">{t.price.eyebrow}</p>
                <h2 id="price-title" className="display mt-5 max-w-[22ch] text-[2.6rem] md:text-6xl xl:text-7xl">
                  <Em text={t.price.title} />
                </h2>
                <p className="lead mt-6 max-w-[64ch]">{t.price.body}</p>
              </Reveal>
              <PriceGap lang={lang} className="mt-14 md:mt-20" />
            </div>
          </section>

          {/* ——— 02 · Por qué cuesta menos ——— */}
          <section className="bg-bg py-20 md:py-32" aria-labelledby="why-title">
            <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <Reveal className="lg:sticky lg:top-28 lg:self-start">
                <p className="eyebrow">{t.why.eyebrow}</p>
                <h2 id="why-title" className="display mt-5 text-[2.6rem] md:text-6xl">
                  <Em text={t.why.title} />
                </h2>
                <p className="lead mt-6 max-w-[48ch]">{t.why.body}</p>
                <WaButton label={t.why.cta} message={t.why.wa} origin="numeros" className="btn btn-wa mt-9" />
              </Reveal>
              <div>
                <ul className="border-t border-line-strong">
                  {t.why.rows.map((r, i) => {
                    const RowIcon = WHY_ICONS[r.icon];
                    return (
                      <Reveal as="li" key={r.icon} delay={i * 0.05} className="grid gap-x-8 gap-y-5 border-b border-line-strong py-8 md:grid-cols-[0.85fr_1.15fr] md:py-10">
                        <div className="flex gap-4">
                          <RowIcon className="mt-0.5 size-8 shrink-0 text-ink-soft" weight="duotone" aria-hidden />
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">{t.why.today}</p>
                            <h3 className="mt-1.5 text-lg font-medium leading-snug">{r.today}</h3>
                          </div>
                        </div>
                        <div className="flex gap-4 pl-12 md:pl-0">
                          <ArrowRight className="mt-1 hidden size-6 shrink-0 text-gold-ink md:block" weight="bold" aria-hidden />
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink">{t.why.chance}</p>
                            <p className="mt-1.5 text-lg leading-relaxed">{r.chance}</p>
                          </div>
                        </div>
                      </Reveal>
                    );
                  })}
                </ul>
                <p className="mt-6 max-w-[80ch] text-sm leading-relaxed text-ink-soft">{t.why.note}</p>
              </div>
            </div>
          </section>

          {/* ——— 03 · Lo que se puede construir ——— */}
          <Build lang={lang} num="03" />

          {/* ——— 04 · El lote ——— */}
          <section id="medidas" className="section-sand py-20 md:py-32" aria-labelledby="lot-title">
            <div className="container-x grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
              <Reveal>
                <p className="eyebrow">{t.lot.eyebrow}</p>
                <h2 id="lot-title" className="display mt-5 text-[2.6rem] md:text-6xl">
                  <Em text={t.lot.title} />
                </h2>
                {t.lot.body.map((p) => (
                  <p key={p.slice(0, 20)} className="lead mt-6 max-w-[50ch]">
                    {p}
                  </p>
                ))}
                <dl className="mt-9 border-t border-line-strong">
                  {t.lot.sides.map((s, i) => (
                    <div key={s.label} className={`flex items-baseline justify-between gap-6 border-b border-line-strong py-3.5 ${i ? "" : "font-medium text-gold-ink"}`}>
                      <dt>{s.label}</dt>
                      <dd className="display whitespace-nowrap text-2xl leading-none">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
              <figure>
                <div className="overflow-hidden rounded-[26px] bg-navy-900 text-cream-100 shadow-[0_50px_100px_-50px_rgb(var(--shadow)/0.8)]">
                  <LotDrawing t={t.lot} />
                </div>
                <figcaption className="mt-4 text-sm leading-relaxed text-ink-soft">{t.lot.caption}</figcaption>
              </figure>
            </div>
          </section>

          {/* ——— 05 · El lugar ——— */}
          <section id="fotos" className="bg-bg py-20 md:py-32" aria-labelledby="place-title">
            <div className="container-x">
              <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
                <Reveal>
                  <p className="eyebrow">{t.place.eyebrow}</p>
                  <h2 id="place-title" className="display mt-5 text-[2.6rem] md:text-7xl">
                    <Em text={t.place.title} />
                  </h2>
                  <p className="lead mt-6 max-w-[50ch]">{t.place.body}</p>
                  <VisitButton label={t.hero.visit} title={visitTitle} origin="video" className="btn btn-gold btn-glow mt-9" />
                </Reveal>
                <Reveal delay={0.1}>
                  <InViewVideo
                    src={`${terreno.video}.mp4`}
                    poster={`${terreno.video}-poster.jpg`}
                    label={t.place.play}
                    pauseLabel={t.place.pause}
                    className="mx-auto aspect-[3/4] w-full max-w-[32rem] rounded-[26px] shadow-[0_50px_100px_-50px_rgb(var(--shadow)/0.8)]"
                  />
                </Reveal>
              </div>
              <h3 className="mt-20 font-display text-3xl md:mt-28 md:text-4xl">{t.place.gallery}</h3>
              <Gallery photos={t.place.photos} a11y={t.a11y} hint={t.place.hint} />
            </div>
          </section>

          {/* ——— 06 · Ubicación ——— */}
          <section id="ubicacion" className="section-dark on-dark py-20 md:py-32" aria-labelledby="location-title">
            <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div>
                <Reveal>
                  <p className="eyebrow">{t.location.eyebrow}</p>
                  <h2 id="location-title" className="display mt-5 text-[2.6rem] md:text-6xl">
                    <Em text={t.location.title} />
                  </h2>
                  <p className="lead mt-6 max-w-[50ch]">{t.location.body}</p>
                </Reveal>
                <Reveal delay={0.1}>
                  <ul className="mt-10 border-t border-cream-100/15">
                    {t.location.nearby.map((n) => {
                      const PlaceIcon = PLACE_ICONS[n.icon];
                      return (
                        <li key={n.place} className="flex items-center gap-4 border-b border-cream-100/15 py-4">
                          <PlaceIcon className="size-7 shrink-0 text-gold-300" weight="duotone" aria-hidden />
                          <span className="min-w-0 flex-1">
                            <span className="block font-medium">{n.place}</span>
                            <span className="block text-sm text-cream-100/65">{n.note}</span>
                          </span>
                          <span className="display whitespace-nowrap text-2xl text-gold-300">{n.time}</span>
                        </li>
                      );
                    })}
                  </ul>
                  <p className="mt-3 text-xs text-cream-100/60">{t.location.source}</p>
                </Reveal>
              </div>
              <Reveal delay={0.15} className="flex flex-col">
                <div className="relative min-h-[24rem] flex-1 overflow-hidden rounded-[26px] bg-navy-900 ring-1 ring-white/10 lg:min-h-[34rem]">
                  <iframe
                    title={t.location.mapTitle}
                    src={mapsEmbed}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 h-full w-full border-0"
                    allowFullScreen
                  />
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                  <p className="flex items-center gap-2 text-[0.95rem] text-cream-100/85">
                    <MapPin className="size-5 shrink-0 text-gold-400" weight="fill" aria-hidden />
                    {t.location.address}
                  </p>
                  <a href={terreno.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-gold-300 underline-offset-4 hover:underline">
                    {t.location.openMaps}
                    <ArrowUpRight className="size-4" weight="bold" aria-hidden />
                  </a>
                </div>
              </Reveal>
            </div>
          </section>

          {/* ——— 07 · Cuentas claras y cómo comprar ——— */}
          <section id="cuentas" className="bg-bg py-20 md:py-32" aria-labelledby="clear-title">
            <div className="container-x">
              <Reveal>
                <p className="eyebrow">{t.clear.eyebrow}</p>
                <h2 id="clear-title" className="display mt-5 text-[2.6rem] md:text-7xl">
                  <Em text={t.clear.title} />
                </h2>
                <p className="lead mt-6 max-w-[56ch]">{t.clear.body}</p>
              </Reveal>
              <div className="mt-12 grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
                <Reveal>
                  <dl className="border-t border-line-strong">
                    {t.clear.sheet.map((r) => (
                      <div key={r.label} className="grid gap-x-8 gap-y-1 border-b border-line-strong py-4 sm:grid-cols-[10rem_1fr] md:py-5">
                        <dt className="font-medium text-gold-ink">{r.label}</dt>
                        <dd className="leading-relaxed">{r.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-6 max-w-[74ch] text-sm leading-relaxed text-ink-soft">{t.clear.note}</p>
                </Reveal>
                <Reveal delay={0.1} className="on-dark rounded-[26px] bg-navy-950 p-7 text-cream-100 md:p-9 lg:self-start">
                  <h3 className="font-display text-3xl">{t.clear.stepsTitle}</h3>
                  <ol className="mt-7 grid gap-7">
                    {t.clear.steps.map((s, i) => (
                      <li key={s.title} className="flex gap-5">
                        <span className="display w-7 shrink-0 text-4xl leading-none text-gold-400">{i + 1}</span>
                        <span>
                          <span className="block text-lg font-medium">{s.title}</span>
                          <span className="mt-1 block leading-relaxed text-cream-100/75">{s.text}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-9 flex items-center gap-4 border-t border-cream-100/15 pt-7">
                    <AdvisorAvatar name={site.advisor.name} className="size-16 shrink-0" />
                    <div>
                      <p className="font-caps text-xl font-semibold">{site.advisor.name}</p>
                      <p className="mt-0.5 text-sm text-cream-100/70">{t.clear.role}</p>
                    </div>
                  </div>
                  <p className="mt-5 leading-relaxed text-cream-100/80">{t.clear.intro}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <WaButton label="WhatsApp" message={t.form.waGeneric} origin="fran" className="btn btn-wa" />
                    <TrackedLink href={site.advisor.phoneHref} event="phone_click" origin={`${terreno.origin}-fran`} className="btn btn-glass">
                      <Phone className="size-5" weight="duotone" aria-hidden />
                      {site.advisor.phoneDisplay}
                    </TrackedLink>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* ——— Agenda tu visita ——— */}
          <section id="visita" className="section-sand relative overflow-hidden py-20 md:py-28" aria-labelledby="visit-title">
            <div className="container-x grid items-stretch gap-10 lg:grid-cols-[1fr_27rem] lg:gap-14">
              <Reveal className="on-dark relative min-h-[30rem] overflow-hidden rounded-[26px] text-cream-100">
                <Image src="/img/terreno/hero.jpg" alt={t.hero.alt} fill quality={75} sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover object-[22%_100%]" />
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_22_42/0.88)_0%,rgb(12_28_54/0.62)_50%,rgb(12_28_54/0)_78%)]" />
                <div className="relative p-6 md:p-10">
                  <p className="eyebrow">{t.visit.eyebrow}</p>
                  <h2 id="visit-title" className="display mt-4 max-w-[14ch] text-[2.6rem] md:text-7xl">
                    <Em text={t.visit.title} />
                  </h2>
                  <HorizonLine className="mt-6 w-24" />
                  <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-cream-100/95">
                    {t.visit.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-gold-400" aria-hidden />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.1} className="rounded-[26px] border border-line bg-surface p-6 shadow-[0_30px_80px_-30px_rgb(var(--shadow)/0.45)] sm:p-8">
                <div className="mb-5 flex items-center gap-3 border-b border-line pb-5">
                  <AdvisorAvatar name={site.advisor.name} className="size-11 shrink-0" />
                  <p className="text-sm leading-tight">
                    <span className="font-semibold">{site.advisor.name}</span>
                    <span className="block text-ink-soft">{t.clear.role}</span>
                  </p>
                </div>
                <p className="display text-[1.8rem] leading-tight">{t.visit.price}</p>
                <p className="mb-5 mt-2 text-sm leading-relaxed text-ink-soft">{t.visit.body}</p>
                <LeadForm
                  t={t.form}
                  lang={lang}
                  origin={`${terreno.origin}-visita`}
                  submitLabel={t.form.submitVisit}
                  defaults={{ proyecto: "general", interes: "inversion" }}
                  fields={{ visit: true, message: true }}
                  privacyHref={privacyHref}
                />
              </Reveal>
            </div>
          </section>
        </main>

        <footer className="on-dark bg-navy-950 pb-28 pt-14 text-cream-100 lg:pb-14">
          <div className="container-x">
            <div className="flex flex-col gap-8 border-b border-cream-100/10 pb-10 md:flex-row md:items-center md:justify-between">
              <Logo tone="light" />
              <div className="flex flex-wrap gap-3">
                <WaButton label={t.header.whatsapp} message={t.form.waGeneric} origin="footer" className="btn btn-wa px-5 py-3 text-sm" />
                <TrackedLink href={site.advisor.phoneHref} event="phone_click" origin={`${terreno.origin}-footer`} className="btn btn-glass px-5 py-3 text-sm">
                  <Phone className="size-4" weight="duotone" aria-hidden />
                  {site.advisor.phoneDisplay}
                </TrackedLink>
              </div>
            </div>
            <p className="mt-8 max-w-[100ch] text-xs leading-relaxed text-cream-100/60">{t.footer.legal}</p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-cream-100/60">
              <p>
                © {new Date().getFullYear()} {t.footer.rights}
              </p>
              <a href={privacyHref} className="underline-offset-4 hover:text-cream-100 hover:underline">
                {t.footer.privacy}
              </a>
            </div>
          </div>
        </footer>

        <MobileBar t={{ visit: t.header.visit, whatsapp: "WhatsApp" }} title={visitTitle} waMessage={t.form.waGeneric} label={t.a11y.quick} />
      </OppProvider>
    </LeadProvider>
  );
}

/** Barra de la tarjeta de portada: largo proporcional al precio por m² */
function HeroBar({ label, value, share, tone, strong = false }: { label: string; value: string; share: number; tone: string; strong?: boolean }) {
  return (
    <div className="mt-4">
      <p className="flex items-baseline justify-between gap-4 text-[0.95rem]">
        <span className={strong ? "font-medium" : "text-cream-100/85"}>{label}</span>
        <span className={`whitespace-nowrap ${strong ? "text-lg font-semibold text-gold-300" : "font-medium"}`}>{value}</span>
      </p>
      <span aria-hidden className="mt-2 block h-2.5">
        <span className={`block h-full rounded-r-[4px] ${tone}`} style={{ width: `${(share * 100).toFixed(1)}%` }} />
      </span>
    </div>
  );
}
