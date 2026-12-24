"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, Buildings, Cube, House } from "@phosphor-icons/react";
import { trackEvent } from "@/lib/track";
import type { Lang } from "@/lib/site";
import { terreno } from "@/lib/terreno/data";
import { CONCEPTS as concepts, renders, type BuildCopy } from "@/lib/terreno/renders";
import type { Concept } from "@/lib/terreno/types";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { Reveal } from "@/components/ui/Reveal";
import { Em } from "@/components/showcase/primitives";
import { ArtImage, type Shot } from "./ArtImage";
import { BeforeAfter } from "./BeforeAfter";
import { SitePlan } from "./BuildDrawings";
import { Viewer3D } from "./Viewer3D";

const DIR = "/img/terreno/renders";
const src = (name: string) => `${DIR}/${name}.jpg`;
const shot = (wide: string, tall?: string): Shot => ({ wide: src(wide), tall: tall && src(tall) });

type View = "hero" | "terrace" | "top";
// La terraza va primero: es la que enseña el mar
const VIEWS: View[] = ["terrace", "hero", "top"];
const firstView = (c: Concept) => VIEWS.find((v) => c.images[v]) ?? "hero";
const shotOf = ({ images: i }: Concept, v: View) => (v === "terrace" && i.terrace ? shot(i.terrace, i.terraceTall) : v === "top" && i.top ? shot(i.top, i.topTall) : shot(i.hero, i.heroTall));

/** "Lo que puedes construir": renders, planta sobre el lote, modelo 3D y comparador de hoy contra la propuesta. */
export function Build({ lang, num }: { lang: Lang; num: string }) {
  const t = renders[lang];
  return (
    <section id="construir" className="section-dark on-dark relative overflow-hidden py-20 md:py-32" aria-labelledby="build-title">
      <Concepts t={t} lang={lang} num={num} />

      <div className="container-x">
        <p className="mt-12 max-w-[86ch] text-sm leading-relaxed text-cream-100/60">{t.note}</p>
      </div>
    </section>
  );
}

function Heading({ t, num }: { t: BuildCopy; num: string }) {
  return (
    <Reveal>
      <p className="eyebrow">{`${num} · ${t.eyebrow}`}</p>
      <h2 id="build-title" className="display mt-5 max-w-[16ch] text-[2.6rem] md:text-6xl">
        <Em text={t.title} />
      </h2>
      <p className="lead mt-6 max-w-[54ch]">{t.body}</p>
    </Reveal>
  );
}

/** Flechas, Inicio y Fin para listas de pestañas */
function tabKeys(e: React.KeyboardEvent<HTMLElement>, index: number, count: number, select: (i: number) => void) {
  const next = { ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: count - 1 }[e.key];
  if (next === undefined) return;
  e.preventDefault();
  const i = (next + count) % count;
  select(i);
  e.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')[i]?.focus();
}

const TAB_ICON = { casa: House, departamentos: Buildings } as const;

function Concepts({ t, lang, num }: { t: BuildCopy; lang: Lang; num: string }) {
  const [index, setIndex] = useState(0);
  const [view, setView] = useState<View>(() => firstView(concepts[0]));
  const [viewer, setViewer] = useState(false);
  const openRef = useRef<HTMLButtonElement>(null);
  const c = concepts[index];
  const copy = t.concepts[c.id];
  const views = VIEWS.filter((v) => c.images[v]);
  const { today, todayTall } = c.images;
  const comparing = view === "terrace" && today !== undefined;
  // Debajo del comparador ya va cargando el exterior, que es lo siguiente que se abre
  const stage = comparing ? "hero" : view;
  const hasPlan = Boolean(c.footprints?.length);

  const select = (i: number) => {
    if (i === index) return;
    setIndex(i);
    setView(firstView(concepts[i]));
    setViewer(false);
    trackEvent("concept_view", { origin: terreno.origin, concept: concepts[i].id });
  };
  const openViewer = () => {
    setViewer(true);
    trackEvent("model_open", { origin: terreno.origin, concept: c.id });
  };

  const stats = (
    [
      [c.builtM2, t.stats.built],
      [c.levels, t.stats.levels],
      [c.units, t.stats.units],
      [c.bedrooms, t.stats.bedrooms],
      [c.parking, t.stats.parking],
    ] as const
  ).flatMap(([value, label]) => (value ? [{ value, label: typeof label === "string" ? label : label[value === 1 ? 0 : 1] }] : []));

  return (
    <>
      <div className="container-x flex flex-col gap-9 lg:flex-row lg:items-end lg:justify-between">
        <Heading t={t} num={num} />
        {concepts.length > 1 && (
          <Reveal delay={0.1} className="shrink-0">
            <div
              role="tablist"
              aria-label={t.a11y.concepts}
              onKeyDown={(e) => tabKeys(e, index, concepts.length, select)}
              className="grid grid-cols-2 gap-1 rounded-full border border-cream-100/20 bg-white/[0.04] p-1 sm:inline-grid"
            >
              {concepts.map((o, i) => {
                const TabIcon = TAB_ICON[o.id];
                return (
                  <button
                    key={o.id}
                    type="button"
                    role="tab"
                    id={`tab-${o.id}`}
                    aria-selected={i === index}
                    aria-controls="build-panel"
                    tabIndex={i === index ? 0 : -1}
                    onClick={() => select(i)}
                    className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 py-3 text-[0.94rem] font-medium transition-colors duration-300 focus-visible:outline-gold-400 sm:px-6 ${
                      i === index ? "bg-gold-500 text-navy-950" : "text-cream-100/75 hover:text-cream-100"
                    }`}
                  >
                    <TabIcon className="size-5" weight="duotone" aria-hidden />
                    {t.concepts[o.id].tab}
                  </button>
                );
              })}
            </div>
          </Reveal>
        )}
      </div>

      <div id="build-panel" role="tabpanel" aria-labelledby={concepts.length > 1 ? `tab-${c.id}` : "build-title"} className="mt-10 md:mt-14">
        {/* Imagen a todo lo ancho; el visor 3D ocupa el mismo marco */}
        <div className="relative isolate aspect-[4/5] w-full overflow-hidden bg-navy-900 sm:aspect-[4/3] md:aspect-auto md:h-[min(84vh,58vw)] md:min-h-[32rem]">
          <div aria-hidden={comparing || undefined}>
            <Stage id={`${c.id}-${stage}`} {...shotOf(c, stage)} alt={copy.alt[stage]} />
          </div>
          {comparing && <BeforeAfter before={shot(today, todayTall)} after={shotOf(c, "terrace")} alt={copy.alt.terrace} t={t.compare} />}
          {!viewer && (
            <>
              {view === "top" && (
                <span className="pointer-events-none absolute left-4 top-1/2 z-10 flex items-center gap-2 rounded-full bg-cream-50 px-3.5 py-1.5 text-sm font-medium text-navy-900 sm:left-1/2 sm:top-8 sm:-translate-x-1/2">
                  <ArrowLeft className="size-4 sm:rotate-90" weight="bold" aria-hidden />
                  {t.plan.sea}
                </span>
              )}
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/4 bg-gradient-to-t from-[#0a1a2e] to-transparent" />
              <div className={`container-x pointer-events-none absolute inset-0 z-10 flex flex-col items-start gap-4 py-5 md:py-8 ${comparing ? "justify-end" : "justify-between"}`}>
                <span className="rounded-full bg-navy-950/75 px-3.5 py-1.5 text-xs font-medium text-cream-100 backdrop-blur md:text-sm">
                  {view === "terrace" ? t.illustrativeOnPhoto : t.illustrative}
                </span>
                {c.model && (
                  <button ref={openRef} type="button" onClick={openViewer} className="btn btn-gold btn-glow pointer-events-auto md:btn-lg">
                    <Cube className="size-5" weight="duotone" aria-hidden />
                    {t.viewer.open}
                  </button>
                )}
              </div>
            </>
          )}
          {viewer && c.model && (
            <Viewer3D
              key={c.model}
              src={c.model}
              alt={t.viewer.alt}
              t={t.viewer}
              onClose={() => {
                setViewer(false);
                requestAnimationFrame(() => openRef.current?.focus({ preventScroll: true }));
              }}
            />
          )}
        </div>

        <div className={`container-x relative z-20 grid gap-10 lg:gap-16 ${hasPlan ? "lg:grid-cols-[1fr_22rem]" : ""}`}>
          <div className="pt-4 md:pt-6">
            {views.length > 1 && (
              <div role="group" aria-label={t.a11y.views} className="grid grid-cols-3 gap-2.5 md:gap-4">
                {views.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={v === view && !viewer}
                    onClick={() => {
                      setView(v);
                      setViewer(false);
                    }}
                    className="group text-left focus-visible:outline-gold-400"
                  >
                    <span
                      className={`relative block aspect-[3/2] overflow-hidden rounded-[14px] ring-2 ring-offset-2 ring-offset-[#0a1a2e] transition duration-300 ${
                        v === view && !viewer ? "ring-gold-400" : "opacity-65 ring-transparent group-hover:opacity-100"
                      }`}
                    >
                      <Image src={src(c.images[v]!)} alt="" fill quality={60} sizes="(min-width: 1024px) 18vw, 32vw" className="object-cover" />
                    </span>
                    <span className="mt-2.5 block text-sm text-cream-100/80">{t.views[v]}</span>
                  </button>
                ))}
              </div>
            )}
            <div className={`grid gap-x-12 gap-y-4 md:grid-cols-[1.1fr_1fr] md:items-end ${views.length > 1 ? "mt-9 md:mt-12" : "mt-4"}`}>
              <h3 className="display text-[2.1rem] md:text-5xl">{copy.title}</h3>
              <p className="leading-relaxed text-cream-100/75">{copy.text}</p>
            </div>
            {stats.length > 0 && (
              <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-cream-100/12 pt-8 sm:flex sm:flex-wrap sm:gap-x-14">
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse">
                    <dt className="mt-1.5 text-sm text-cream-100/70">{s.label}</dt>
                    <dd className="display text-[2.7rem] leading-none text-gold-300 md:text-6xl">
                      <AnimatedNumber value={s.value} format={(n) => Math.round(n).toLocaleString(lang === "es" ? "es-MX" : "en-US")} />
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {c.footprints && hasPlan && (
            // Se monta sobre la imagen, salvo que tape el modelo 3D, el comparador o la vista desde arriba
            <figure
              className={`rounded-[22px] bg-cream-50 p-5 text-navy-900 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] transition-[margin] duration-700 ease-[cubic-bezier(.16,1,.3,1)] md:p-6 lg:self-start ${viewer || view !== "hero" ? "lg:mt-6" : "lg:-mt-56"}`}
            >
              <figcaption className="flex items-baseline justify-between gap-4">
                <span className="font-display text-xl">{t.plan.title}</span>
                {c.footprintM2 ? (
                  <span className="text-sm text-[#4a5670]">
                    {c.footprintM2} {t.stats.footprint}
                  </span>
                ) : null}
              </figcaption>
              <div className="mx-auto mt-3 max-w-[20rem]">
                <SitePlan footprints={c.footprints} t={t.plan} area={`${terreno.m2} m²`} />
              </div>
              <ul className="mt-3 flex gap-5 text-sm text-[#4a5670]">
                <li className="flex items-center gap-2">
                  <span className="size-3 rounded-[3px] bg-navy-800" aria-hidden />
                  {t.plan.building}
                </li>
                <li className="flex items-center gap-2">
                  <span className="size-3 rounded-[3px] border border-[#a98848] bg-gold-500/25" aria-hidden />
                  {t.plan.lot}
                </li>
              </ul>
            </figure>
          )}
        </div>
      </div>
    </>
  );
}

type Layer = Shot & { id: string; alt: string };

/** Imagen grande con fundido: la anterior se queda hasta que la nueva termina de cargar. */
function Stage(next: Layer) {
  const [shown, setShown] = useState<Layer>(next);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(false);
  }, [next.id]);

  const layers = shown.id === next.id ? [next] : [shown, next];
  return layers.map((l, i) => {
    const entering = i === 1;
    return (
      <ArtImage
        key={l.id}
        wide={l.wide}
        tall={l.tall}
        alt={l.alt}
        hidden={!entering && layers.length > 1}
        onLoad={() => entering && setReady(true)}
        onTransitionEnd={(e) => e.propertyName === "opacity" && entering && ready && setShown(next)}
        className={`object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-opacity ${
          entering ? (ready ? "scale-100 opacity-100" : "scale-[1.04] opacity-0") : ""
        }`}
      />
    );
  });
}
