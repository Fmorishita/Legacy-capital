import Image from "next/image";
import {
  ArrowUpRight,
  Bathtub,
  Bed,
  Buildings,
  CheckCircle,
  Car,
  CookingPot,
  Fire,
  FlagCheckered,
  Garage,
  Golf,
  House,
  Info,
  Key,
  MapPin,
  Phone,
  Plant,
  Ruler,
  Stack,
  Sun,
  SwimmingPool,
  TrendUp,
  Users,
  Van,
  Waves,
  BoundingBox,
  Wine,
  Tree,
  RoadHorizon,
  Bank,
  Tent,
  Mountains,
  Coins,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import type { IconKey, Opportunity } from "@/lib/oportunidades/types";
import { es } from "@/lib/i18n/es";
import { en } from "@/lib/i18n/en";
import { USD_RATE } from "@/lib/money";
import { site, type Lang } from "@/lib/site";
import { href } from "@/lib/projects";
import { LeadProvider } from "@/components/lead/LeadProvider";
import { LeadForm } from "@/components/lead/LeadForm";
import { AdvisorAvatar } from "@/components/sections/Advisor";
import { Logo } from "@/components/ui/Logo";
import { Reveal, HorizonLine } from "@/components/ui/Reveal";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { Em } from "@/components/showcase/primitives";
import { InViewVideo } from "@/components/ui/InViewVideo";
import { LotPlan } from "./LotPlan";
import { OtherOpportunities } from "./Indice";
import { Enter, Facts, Gallery, LandBar, MobileBar, OppProvider, VisitButton, WaButton } from "./client";

const ICONS: Record<IconKey, Icon> = {
  bed: Bed,
  bath: Bathtub,
  ruler: Ruler,
  lot: BoundingBox,
  golf: Golf,
  waves: Waves,
  pool: SwimmingPool,
  fire: Fire,
  house: House,
  van: Van,
  plant: Plant,
  stack: Stack,
  garage: Garage,
  cooking: CookingPot,
  sun: Sun,
  car: Car,
  city: Buildings,
  border: FlagCheckered,
  key: Key,
  users: Users,
  trend: TrendUp,
  wine: Wine,
  tree: Tree,
  road: RoadHorizon,
  bank: Bank,
  tent: Tent,
  mountain: Mountains,
  coins: Coins,
};

function Ico({ k, className = "size-5" }: { k: IconKey; className?: string }) {
  const C = ICONS[k];
  return <C className={className} weight="duotone" aria-hidden />;
}

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={`eyebrow ${dark ? "text-[#ddbb84]" : ""}`}>{children}</p>;
}

/** Oportunidad fuera del portafolio. Página aislada, sin menú del sitio. */
export function Oportunidad({ opp, lang }: { opp: Opportunity; lang: Lang }) {
  const t = opp.copy[lang];
  const d = opp.data;
  const dir = `/img/oportunidades/${d.slug}`;
  const img = (name: string) => `${dir}/${name}.jpg`;
  const alt = (name: string) => t.gallery.photos.find((p) => p.name === name)?.alt ?? "";
  const [heroMain, heroA, heroB] = d.pics.hero;
  const dict = lang === "es" ? es : en;
  const privacyHref = href("privacy", lang);
  const locale = lang === "es" ? "es-MX" : "en-US";
  const mxn = `$${(Math.round((d.priceUsd * USD_RATE) / 1000) * 1000).toLocaleString("es-MX")}`;
  // Precio principal: en pesos si la propiedad se publica en MXN, si no en dólares
  const usd = d.priceMxn ? `$${d.priceMxn.toLocaleString("en-US")} MXN` : `$${d.priceUsd.toLocaleString("en-US")} USD`;
  const usdApprox = `$${(Math.round(d.priceUsd / 1000) * 1000).toLocaleString("en-US")}`;
  const visitTitle = t.visit.title.replace(/\*/g, "");
  const mapsQuery = `${d.lat},${d.lng}`;
  const mapsEmbed = `https://www.google.com/maps?q=${mapsQuery}&z=14&hl=${lang}&output=embed`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

  return (
    <LeadProvider
      t={{ form: t.form, dialog: dict.dialog, a11y: dict.a11y, quickForm: { subtitle: t.visit.body } }}
      lang={lang}
      privacyHref={privacyHref}
      project="general"
    >
      <OppProvider value={{ origin: d.origin, interes: d.interes, dir, lotM2: d.lotM2, builtM2: d.builtM2 }}>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-bg"
      >
        {t.a11y.skip}
      </a>

      {/* Barra superior: solo la marca, idioma y WhatsApp (sin menú hacia el resto del sitio) */}
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="container-x flex items-center justify-between gap-4 py-5">
          <Logo tone="light" />
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={t.langSwitch.href}
              hrefLang={lang === "es" ? "en" : "es"}
              className="rounded-full px-3 py-2 text-sm font-medium text-cream-100/80 transition hover:text-cream-100"
            >
              {t.langSwitch.label}
            </a>
            <WaButton label={t.topbar.whatsapp} message={t.form.waGeneric} origin="header" className="btn btn-glass hidden px-4 py-2.5 text-sm sm:inline-flex" />
          </div>
        </div>
      </header>

      <main id="contenido">
        {/* ——— Hero ——— */}
        <section className="section-dark on-dark relative isolate overflow-hidden" aria-labelledby="casa-title">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_0%_0%,#1a2b4c_0%,#0a1a2e_60%)]" />
          <div className="container-x grid items-center gap-12 pb-16 pt-28 md:pt-32 lg:min-h-[100dvh] lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:pb-20">
            <div>
              <Enter delay={0.1}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-3.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold-300">
                    <span className="size-1.5 rounded-full bg-gold-400" aria-hidden />
                    {t.topbar.badge}
                  </span>
                  <span className="text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-cream-100/70">{t.hero.eyebrow}</span>
                </div>
              </Enter>
              <Enter delay={0.22}>
                <h1 id="casa-title" className="display mt-6 max-w-[13ch] text-[3rem] leading-[1.02] xs:text-[3.4rem] md:text-7xl xl:text-[5.2rem]">
                  <Em text={t.hero.title} />
                </h1>
              </Enter>
              <Enter delay={0.34}>
                <span aria-hidden className="mt-7 block h-px w-28 bg-gold-500" />
                <p className="mt-6 max-w-[48ch] text-[1.05rem] leading-relaxed text-cream-100/80 md:text-lg">{t.hero.subtitle}</p>
              </Enter>
              <Enter delay={0.46}>
                <div className="mt-8 flex flex-wrap items-end gap-x-8 gap-y-4 border-y border-cream-100/12 py-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">{t.hero.priceLabel}</p>
                    <p className="display mt-1 text-[2.6rem] leading-none md:text-5xl">{usd}</p>
                    <p className="mt-2 text-sm text-cream-100/60">{t.hero.priceNote.replace("{mxn}", mxn).replace("{usd}", usdApprox)}</p>
                  </div>
                  <ul className="grid flex-1 grid-cols-2 gap-x-5 gap-y-2.5 text-[0.95rem] text-cream-100/85 min-w-[min(100%,19rem)]">
                    {t.hero.specs.map((s) => (
                      <li key={s.label} className="flex items-center gap-2.5">
                        <span className="text-gold-400">
                          <Ico k={s.icon} />
                        </span>
                        {s.label}
                      </li>
                    ))}
                  </ul>
                </div>
              </Enter>
              <Enter delay={0.58}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <VisitButton label={t.hero.ctaPrimary} title={visitTitle} origin="hero" className="btn btn-gold btn-lg btn-glow" />
                  <WaButton label={t.hero.ctaSecondary} message={t.form.waGeneric} origin="hero" className="btn btn-glass btn-lg" />
                </div>
              </Enter>
            </div>

            {/* Collage: la vista aérea manda, interiores al costado */}
            <Enter delay={0.3} y={40} className="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
              <div className="grid grid-cols-[1.55fr_1fr] gap-3">
                <a href="#galeria" className="group relative row-span-2 block overflow-hidden rounded-[22px] bg-navy-900 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)]">
                  <span className="relative block aspect-[9/14]">
                    <Image
                      src={img(heroMain)}
                      alt={alt(heroMain)}
                      fill
                      priority
                      quality={78}
                      sizes="(min-width: 1024px) 32vw, 60vw"
                      className="kenburns object-cover object-[50%_60%]"
                    />
                  </span>
                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-navy-950/75 px-3.5 py-2 text-xs font-medium text-cream-100 ring-1 ring-white/15 backdrop-blur">
                    <MapPin className="size-4 text-gold-400" weight="fill" aria-hidden />
                    {t.hero.placeTag}
                  </span>
                </a>
                <span className="relative block overflow-hidden rounded-[18px] bg-navy-900">
                  <Image src={img(heroA)} alt={alt(heroA)} fill quality={70} sizes="(min-width: 1024px) 20vw, 38vw" className="object-cover" />
                </span>
                <a href="#galeria" className="group relative block overflow-hidden rounded-[18px] bg-navy-900">
                  <Image src={img(heroB)} alt={alt(heroB)} fill quality={70} sizes="(min-width: 1024px) 20vw, 38vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 grid place-items-center bg-navy-950/45 text-sm font-semibold tracking-wide text-cream-100 transition group-hover:bg-navy-950/30">
                    + {t.hero.photosBadge}
                  </span>
                </a>
              </div>
              <div aria-hidden className="bob absolute -left-5 top-10 hidden rounded-2xl border border-gold-400/30 bg-navy-950/85 px-5 py-4 shadow-2xl backdrop-blur md:block">
                <p className="display text-4xl leading-none text-gold-300">{t.hero.badge.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-cream-100/70">{t.hero.badge.label}</p>
              </div>
            </Enter>
          </div>
        </section>

        {/* ——— Cifras ——— */}
        <section className="relative z-10 -mt-px bg-bg pt-10 md:pt-14" aria-label={t.hero.eyebrow}>
          <div className="container-x">
            <Facts items={t.facts} lang={lang} />
          </div>
        </section>

        {/* ——— 01 · El terreno ——— */}
        <section className="bg-bg py-20 md:py-32" aria-labelledby="land-title">
          <div className="container-x grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <div>
              <Reveal>
                <Eyebrow>{t.land.eyebrow}</Eyebrow>
                <h2 id="land-title" className="display mt-5 text-[2.6rem] md:text-6xl">
                  <Em text={t.land.title} />
                </h2>
                {t.land.body.map((p) => (
                  <p key={p.slice(0, 20)} className="lead mt-6 max-w-[58ch]">
                    {p}
                  </p>
                ))}
              </Reveal>
              {t.land.bar && <LandBar t={t.land.bar} />}
              {t.land.equity && (
                <Reveal className="mt-10">
                  <aside className="relative overflow-hidden rounded-2xl bg-navy-900 p-6 text-cream-100 md:p-8">
                    <div aria-hidden className="absolute -right-16 -top-16 size-48 rounded-full bg-gold-400/15 blur-2xl" />
                    <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
                      <div className="shrink-0">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">{t.land.equity.eyebrow}</p>
                        <p className="display mt-1 whitespace-nowrap text-5xl leading-none text-gold-300 md:text-6xl">{t.land.equity.value}</p>
                      </div>
                      <div>
                        <p className="font-display text-2xl leading-tight">{t.land.equity.title}</p>
                        <p className="mt-2 leading-relaxed text-cream-100/80">{t.land.equity.text}</p>
                      </div>
                    </div>
                    <p className="relative mt-5 border-t border-cream-100/10 pt-4 text-xs leading-relaxed text-cream-100/55">{t.land.equity.note}</p>
                  </aside>
                </Reveal>
              )}
              <Reveal className="mt-14">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">{t.land.ideasTitle}</h3>
                <ul className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                  {t.land.ideas.map((idea) => (
                    <li key={idea.title} className="flex gap-4 border-t border-line pt-5">
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-500/14 text-gold-ink">
                        <Ico k={idea.icon} className="size-[1.35rem]" />
                      </span>
                      <span>
                        <span className="block font-semibold">{idea.title}</span>
                        <span className="mt-1 block text-[0.95rem] leading-relaxed text-ink-soft">{idea.text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-8 text-xs text-ink-soft">{t.land.disclaimer}</p>
              </Reveal>
            </div>
            <Reveal className="lg:sticky lg:top-10 lg:self-start">
              <figure className="relative overflow-hidden rounded-[22px] bg-bg-alt shadow-[0_40px_80px_-50px_rgb(var(--shadow)/0.6)]">
                <span className="relative block aspect-[9/14] max-h-[86vh] w-full">
                  <Image
                    src={img(d.pics.land)}
                    alt={alt(d.pics.land)}
                    fill
                    quality={75}
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    className="object-cover"
                  />
                </span>
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 to-transparent p-6 pt-20 text-cream-100">
                  <span className="font-display text-2xl italic text-gold-300">{t.land.photoTag}</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </section>

        {/* ——— 02 · La casa (solo con construcción) ——— */}
        {t.house && (
        <section className="section-sand py-20 md:py-32" aria-labelledby="house-title">
          <div className="container-x">
            <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-20">
              <Reveal>
                <Eyebrow>{t.house.eyebrow}</Eyebrow>
                <h2 id="house-title" className="display mt-5 text-[2.6rem] md:text-6xl">
                  <Em text={t.house.title} />
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="lead max-w-[56ch]">{t.house.body}</p>
              </Reveal>
            </div>

            <Reveal className="mt-12">
              <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
                {t.house.features.map((f) => (
                  <li key={f.label} className="flex items-center gap-3 bg-surface px-4 py-4 text-[0.95rem] md:px-5">
                    <span className="text-gold-ink">
                      <Ico k={f.icon} className="size-6" />
                    </span>
                    {f.label}
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3 md:grid-rows-2">
              {t.house.tiles.map((tile, i) => (
                <Reveal key={tile.name} delay={i * 0.06} className={i === 0 ? "sm:col-span-2 md:col-span-1 md:row-span-2" : ""}>
                  <figure className="group relative h-full overflow-hidden rounded-[18px] bg-bg">
                    <span className={`relative block ${i === 0 ? "aspect-[4/5] md:aspect-auto md:h-full md:min-h-[36rem]" : "aspect-[4/3] md:aspect-[5/4]"}`}>
                      <Image
                        src={img(tile.name)}
                        alt={tile.alt}
                        fill
                        quality={72}
                        sizes={i === 0 ? "(min-width: 768px) 33vw, 100vw" : "(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"}
                        className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
                      />
                    </span>
                    <figcaption className="absolute bottom-3 left-3 rounded-full bg-navy-950/75 px-3.5 py-1.5 text-[0.8rem] font-medium text-cream-100 backdrop-blur">
                      {tile.caption}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        )}

        {/* ——— Plano y precios por tipo de lote ——— */}
        {t.lots && (
          <section id="lotes" className="bg-bg py-20 md:py-28" aria-labelledby="lots-title">
            <div className="container-x">
              <Reveal>
                <Eyebrow>{t.lots.eyebrow}</Eyebrow>
                <h2 id="lots-title" className="display mt-5 max-w-[22ch] text-[2.6rem] md:text-6xl">
                  <Em text={t.lots.title} />
                </h2>
                <p className="lead mt-6 max-w-[62ch]">{t.lots.body}</p>
              </Reveal>
              <Reveal className="mt-10">
                <a href={img("plano")} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-[22px] border border-line bg-surface">
                  <span className="relative block aspect-[8/3]">
                    <Image src={img("plano")} alt={t.lots.planAlt} fill quality={85} sizes="(min-width: 1280px) 1200px, 100vw" className="object-contain" />
                  </span>
                </a>
                <p className="mt-3 text-sm text-ink-soft">{t.lots.planHint}</p>
              </Reveal>
              <div className="mt-12 grid gap-8 xl:grid-cols-[1.35fr_1fr]">
                {t.lots.zones.map((z) => (
                  <Reveal key={z.name} className="min-w-0">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">{z.name}</h3>
                    <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-surface">
                      <table className="w-full min-w-[40rem] text-left text-sm">
                        <thead className="bg-navy-900 text-cream-100">
                          <tr>
                            {[t.lots!.head.type, t.lots!.head.m2, t.lots!.head.price, t.lots!.head.down, t.lots!.head.p12, t.lots!.head.p24].map((h) => (
                              <th key={h} scope="col" className="px-4 py-3 font-medium">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-line">
                          {z.rows.map((r) => (
                            <tr key={r.type}>
                              <th scope="row" className="px-4 py-3 font-semibold">
                                <span className="flex items-center gap-2">
                                  <span className="size-3 shrink-0 rounded-full" style={{ background: r.color }} aria-hidden />
                                  {r.type}
                                </span>
                              </th>
                              <td className="whitespace-nowrap px-4 py-3">{r.m2}</td>
                              <td className="whitespace-nowrap px-4 py-3 font-semibold">{r.price}</td>
                              <td className="whitespace-nowrap px-4 py-3">{r.down}</td>
                              <td className="whitespace-nowrap px-4 py-3">{r.p12}</td>
                              <td className="whitespace-nowrap px-4 py-3">{r.p24}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </Reveal>
                ))}
              </div>
              <p className="mt-6 max-w-[90ch] text-xs leading-relaxed text-ink-soft">{t.lots.footnote}</p>
            </div>
          </section>
        )}

        {/* ——— Características (propiedades sin casa) ——— */}
        {!t.house && t.features && (
          <section className="section-sand py-16 md:py-24" aria-labelledby="features-title">
            <div className="container-x">
              <Reveal>
                <h2 id="features-title" className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
                  {t.features.title}
                </h2>
                <ul className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
                  {t.features.items.map((f) => (
                    <li key={f.label} className="flex items-center gap-3 bg-surface px-4 py-5 text-[0.95rem] md:px-5">
                      <span className="text-gold-ink">
                        <Ico k={f.icon} className="size-6" />
                      </span>
                      {f.label}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>
        )}

        {/* ——— Recorrido en video ——— */}
        {t.tour && d.video && (
          <section className="section-dark on-dark py-20 md:py-32" aria-labelledby="tour-title">
            <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
              <Reveal>
                <Eyebrow>{t.tour.eyebrow}</Eyebrow>
                <h2 id="tour-title" className="display mt-5 text-[2.6rem] md:text-6xl">
                  <Em text={t.tour.title} />
                </h2>
                <p className="lead mt-6 max-w-[50ch]">{t.tour.body}</p>
                <VisitButton label={t.hero.ctaPrimary} title={visitTitle} origin="video" className="btn btn-gold btn-glow mt-9" />
              </Reveal>
              <Reveal delay={0.1}>
                <InViewVideo
                  src={`${d.video}.mp4`}
                  poster={`${d.video}-poster.jpg`}
                  label={t.tour.play}
                  pauseLabel={t.tour.pause}
                  className="mx-auto aspect-[3/4] w-full max-w-[30rem] rounded-[22px] ring-1 ring-white/10"
                />
              </Reveal>
            </div>
          </section>
        )}

        {/* ——— Medidas del lote, y modelo 3D cuando exista ——— */}
        {t.plot && d.plot && (
          <section id="medidas" className="bg-bg py-20 md:py-32" aria-labelledby="plot-title">
            <div className="container-x grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
              <Reveal>
                <Eyebrow>{t.plot.eyebrow}</Eyebrow>
                <h2 id="plot-title" className="display mt-5 text-[2.6rem] md:text-6xl">
                  <Em text={t.plot.title} />
                </h2>
                <p className="lead mt-6 max-w-[50ch]">{t.plot.body}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <figure className="rounded-[22px] border border-line bg-surface p-4 md:p-8">
                  <LotPlan plot={d.plot} t={t.plot} area={`${d.lotM2} m²`} />
                  <figcaption className="mt-4 text-xs leading-relaxed text-ink-soft">{t.plot.caption}</figcaption>
                </figure>
              </Reveal>
            </div>
            {d.model3d && (
              <Reveal className="container-x mt-12">
                <iframe title={t.plot.model.title} src={d.model3d} loading="lazy" allowFullScreen className="aspect-[4/5] w-full rounded-[22px] border border-line bg-surface md:aspect-[16/9]" />
                <p className="mt-3 text-xs text-ink-soft">{t.plot.model.note}</p>
              </Reveal>
            )}
          </section>
        )}

        {/* ——— Ventajas y advertencias ——— */}
        {t.clear && (
          <section className="section-sand py-20 md:py-32" aria-labelledby="clear-title">
            <div className="container-x">
              <Reveal>
                <Eyebrow>{t.clear.eyebrow}</Eyebrow>
                <h2 id="clear-title" className="display mt-5 max-w-[20ch] text-[2.6rem] md:text-6xl">
                  <Em text={t.clear.title} />
                </h2>
                <p className="lead mt-6 max-w-[56ch]">{t.clear.body}</p>
              </Reveal>
              <div className="mt-12 grid gap-4 lg:grid-cols-2">
                {[
                  { ...t.clear.good, Mark: CheckCircle },
                  { ...t.clear.know, Mark: Info },
                ].map(({ title, items, Mark }) => (
                  <Reveal key={title} className="rounded-[18px] border border-line bg-surface p-6 md:p-8">
                    <h3 className="font-display text-[1.7rem] leading-tight">{title}</h3>
                    <ul className="mt-5 grid gap-4">
                      {items.map((item) => (
                        <li key={item} className="flex gap-3 leading-relaxed">
                          <Mark className="mt-0.5 size-6 shrink-0 text-gold-ink" weight="duotone" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>
              <p className="mt-6 max-w-[80ch] text-sm leading-relaxed text-ink-soft">{t.clear.note}</p>
            </div>
          </section>
        )}

        {/* ——— Galería ——— */}
        <section id="galeria" className="bg-bg py-20 md:py-28" aria-labelledby="gallery-title">
          <div className="container-x">
            <Reveal>
              <Eyebrow>{t.gallery.eyebrow}</Eyebrow>
              <h2 id="gallery-title" className="display mt-5 text-[2.4rem] md:text-5xl">
                <Em text={t.gallery.title} />
              </h2>
            </Reveal>
            <Gallery photos={t.gallery.photos} a11y={t.a11y} hint={t.gallery.hint} />
          </div>
        </section>

        {/* ——— 03 · Ubicación ——— */}
        <section className="section-dark on-dark py-20 md:py-32" aria-labelledby="location-title">
          <div className="container-x grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div>
              <Reveal>
                <Eyebrow>{t.location.eyebrow}</Eyebrow>
                <h2 id="location-title" className="display mt-5 text-[2.6rem] md:text-6xl">
                  <Em text={t.location.title} />
                </h2>
                <p className="lead mt-6 max-w-[54ch]">{t.location.body}</p>
                <p className="mt-6 flex items-start gap-2.5 text-[0.95rem] text-cream-100/85">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-gold-400" weight="fill" aria-hidden />
                  {t.location.address}
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
                  {t.location.nearby.map((n) => (
                    <li key={n.place} className="flex items-center gap-4 bg-[#0d2036] px-5 py-4">
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-400/12 text-gold-300">
                        <Ico k={n.icon} className="size-[1.35rem]" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-cream-100">{n.place}</span>
                        <span className="block text-sm text-cream-100/60">{n.note}</span>
                      </span>
                      <span className="text-right">
                        <span className="display block whitespace-nowrap text-2xl text-gold-300">{n.time}</span>
                        <span className="block text-xs text-cream-100/55">{n.distance}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-cream-100/50">{t.location.source}</p>
              </Reveal>
            </div>
            <Reveal delay={0.15} className="flex flex-col">
              <div className="relative min-h-[24rem] flex-1 overflow-hidden rounded-[22px] bg-navy-900 ring-1 ring-white/10 lg:min-h-[34rem]">
                <iframe
                  title={t.location.mapTitle}
                  src={mapsEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0 grayscale-[35%] contrast-[1.05]"
                  allowFullScreen
                />
              </div>
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 self-start text-sm font-medium text-gold-300 underline-offset-4 hover:underline"
              >
                {t.location.openMaps}
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
              {d.pics.location && (
              <figure className="relative mt-6 hidden overflow-hidden rounded-[22px] lg:block">
                <span className="relative block aspect-[16/7]">
                  <Image
                    src={img(d.pics.location)}
                    alt={alt(d.pics.location)}
                    fill
                    quality={70}
                    sizes="40vw"
                    className="object-cover object-[50%_28%]"
                  />
                </span>
              </figure>
              )}
            </Reveal>
          </div>
        </section>

        {/* ——— 04 · Para quién ——— */}
        <section className="bg-bg py-20 md:py-32" aria-labelledby="audience-title">
          <div className="container-x">
            <Reveal>
              <Eyebrow>{t.audience.eyebrow}</Eyebrow>
              <h2 id="audience-title" className="display mt-5 max-w-[20ch] text-[2.6rem] md:text-6xl">
                <Em text={t.audience.title} />
              </h2>
            </Reveal>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {t.audience.items.map((a, i) => (
                <Reveal as="li" key={a.title} delay={i * 0.08} className="flex flex-col rounded-[18px] border border-line bg-surface p-6 md:p-7">
                  <span className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-full bg-navy-800 text-gold-300">
                      <Ico k={a.icon} className="size-6" />
                    </span>
                    <span className="font-display text-3xl text-gold-ink/60 tabular-nums">0{i + 1}</span>
                  </span>
                  <h3 className="mt-6 font-display text-[1.55rem] leading-tight">{a.title}</h3>
                  <p className="mt-3 text-[0.97rem] leading-relaxed text-ink-soft">{a.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ——— 05 · Cómo comprar, con Fran ——— */}
        <section className="on-dark bg-navy-950 py-20 text-cream-100 md:py-32" aria-labelledby="process-title">
          <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <Reveal>
              <Eyebrow dark>{t.process.eyebrow}</Eyebrow>
              <h2 id="process-title" className="display mt-5 text-[2.6rem] md:text-6xl">
                <Em text={t.process.title} />
              </h2>
              <div className="mt-10 flex items-center gap-5 border-y border-cream-100/15 py-6">
                <AdvisorAvatar name={site.advisor.name} className="size-16 shrink-0" />
                <div>
                  <p className="font-caps text-2xl font-semibold">{site.advisor.name}</p>
                  <p className="mt-1 text-cream-100/70">{t.process.advisorRole}</p>
                </div>
              </div>
              <p className="mt-7 max-w-[54ch] text-lg leading-relaxed text-cream-100/80">{t.process.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <WaButton label={t.topbar.whatsapp} message={t.form.waGeneric} origin="fran" className="btn btn-wa btn-glow" />
                <TrackedLink href={site.advisor.phoneHref} event="phone_click" origin={`${d.origin}-fran`} className="btn btn-glass">
                  <Phone className="size-5" weight="duotone" aria-hidden />
                  {site.advisor.phoneDisplay}
                </TrackedLink>
              </div>
            </Reveal>
            <ol className="grid content-start gap-4">
              {t.process.steps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 0.1} className="relative flex gap-6 rounded-[18px] border border-cream-100/12 bg-white/[0.03] p-6 md:p-8">
                  <span className="display text-5xl leading-none text-gold-400 tabular-nums">0{i + 1}</span>
                  <span>
                    <span className="block font-display text-2xl">{s.title}</span>
                    <span className="mt-2 block leading-relaxed text-cream-100/70">{s.text}</span>
                  </span>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ——— Agenda tu visita ——— */}
        <section id="visita" className="relative isolate overflow-hidden bg-bg py-20 md:py-28" aria-labelledby="visit-title">
          <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_27rem] lg:gap-16">
            <Reveal className="relative overflow-hidden rounded-[22px]">
              <span className="relative block aspect-[4/5] sm:aspect-[16/11] lg:aspect-[5/4]">
                <Image src={img(d.pics.visit)} alt={alt(d.pics.visit)} fill quality={75} sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-[50%_70%]" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent" />
              <div className="on-dark absolute inset-x-0 bottom-0 p-6 text-cream-100 md:p-10">
                <Eyebrow dark>{t.visit.eyebrow}</Eyebrow>
                <h2 id="visit-title" className="display mt-4 max-w-[16ch] text-[2.4rem] md:text-6xl">
                  <Em text={t.visit.title} />
                </h2>
                <HorizonLine className="mt-6 w-24" />
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream-100/85">
                  {t.visit.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-gold-400" aria-hidden />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="rounded-2xl border border-line bg-surface p-6 shadow-[0_30px_80px_-30px_rgb(var(--shadow)/0.45)] sm:p-8">
              <div className="mb-5 flex items-center gap-3 border-b border-line pb-5">
                <AdvisorAvatar name={site.advisor.name} className="size-11 shrink-0" />
                <p className="text-sm leading-tight">
                  <span className="font-semibold">{site.advisor.name}</span>
                  <span className="block text-ink-soft">{t.process.advisorRole}</span>
                </p>
              </div>
              <p className="display text-[1.7rem] leading-tight">{usd}</p>
              <p className="mb-5 mt-2 text-sm leading-relaxed text-ink-soft">{t.visit.body}</p>
              <LeadForm
                t={t.form}
                lang={lang}
                origin={`${d.origin}-visita`}
                submitLabel={t.form.submitVisit}
                defaults={{ proyecto: "general", interes: d.interes }}
                fields={{ visit: true, message: true }}
                privacyHref={privacyHref}
              />
            </Reveal>
          </div>
        </section>
        {!d.standalone && <OtherOpportunities lang={lang} exclude={d.slug} />}
      </main>

      <footer className="on-dark bg-navy-950 pb-28 pt-14 text-cream-100 lg:pb-14">
        <div className="container-x">
          <div className="flex flex-col gap-8 border-b border-cream-100/10 pb-10 md:flex-row md:items-center md:justify-between">
            <Logo tone="light" />
            <div className="flex flex-wrap gap-3">
              <WaButton label={t.topbar.whatsapp} message={t.form.waGeneric} origin="footer" className="btn btn-wa px-5 py-3 text-sm" />
              <TrackedLink href={site.advisor.phoneHref} event="phone_click" origin={`${d.origin}-footer`} className="btn btn-glass px-5 py-3 text-sm">
                <Phone className="size-4" weight="duotone" aria-hidden />
                {site.advisor.phoneDisplay}
              </TrackedLink>
            </div>
          </div>
          <p className="mt-8 max-w-[90ch] text-xs leading-relaxed text-cream-100/50">{t.footer.legal}</p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-cream-100/60">
            <p>
              © {new Date().getFullYear().toLocaleString(locale, { useGrouping: false })} {t.footer.rights}
            </p>
            <a href={privacyHref} className="underline-offset-4 hover:text-cream-100 hover:underline">
              {t.footer.privacy}
            </a>
          </div>
        </div>
      </footer>

      <MobileBar t={t.mobileBar} title={visitTitle} waMessage={t.form.waGeneric} label={t.a11y.quick} />
      </OppProvider>
    </LeadProvider>
  );
}
