"use client";

import { useEffect, useRef, useState } from "react";
import Image, { getImageProps } from "next/image";
import { Buildings, Cube, House } from "@phosphor-icons/react";
import { trackEvent } from "@/lib/track";
import type { Lang } from "@/lib/site";
import { terreno } from "@/lib/terreno/data";
import { BEFORE_AFTER, CONCEPTS, renders, type BeforeAfterImages, type BuildCopy } from "@/lib/terreno/renders";
import type { Concept } from "@/lib/terreno/types";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { Reveal } from "@/components/ui/Reveal";
import { Em } from "@/components/showcase/primitives";
import { BeforeAfter } from "./BeforeAfter";
import { Massing, SitePlan } from "./BuildDrawings";
import { Viewer3D } from "./Viewer3D";

const DIR = "/img/terreno/renders";
const src = (name: string) => `${DIR}/${name}.jpg`;

type View = "hero" | "terrace" | "top";
const VIEWS: View[] = ["hero", "terrace", "top"];

type Props = {
  lang: Lang;
  /** Número de sección, para la etiqueta ("03 · …") */
  num?: string;
  concepts?: Concept[];
  beforeAfter?: BeforeAfterImages | null;
};

/** "Lo que puedes construir": renders, planta sobre el lote, modelo 3D y comparador de hoy contra la propuesta. */
export function Build({ lang, num, concepts = CONCEPTS, beforeAfter = BEFORE_AFTER }: Props) {
  const t = renders[lang];
  return (
    <section id="construir" className="section-dark on-dark relative overflow-hidden py-20 md:py-32" aria-labelledby="build-title">
      {concepts.length > 0 ? <Concepts t={t} lang={lang} num={num} concepts={concepts} /> : <Ideas t={t} num={num} />}

      {beforeAfter && (
        <div className="container-x mt-20 grid items-center gap-10 md:mt-28 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <Reveal>
            <h3 className="display text-[2.3rem] md:text-5xl">
              <Em text={t.compare.title} />
            </h3>
            <p className="lead mt-5 max-w-[40ch]">{t.compare.body}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <BeforeAfter {...beforeAfter} alt={t.compare.note} illustrative={t.illustrative} t={t.compare} className="aspect-[4/5] w-full md:aspect-[5/4]" />
          </Reveal>
        </div>
      )}

      <div className="container-x">
        <p className="mt-12 max-w-[86ch] text-sm leading-relaxed text-cream-100/60">{t.note}</p>
      </div>
    </section>
  );
}

function Heading({ t, num }: { t: BuildCopy; num?: string }) {
  return (
    <Reveal>
      <p className="eyebrow">{num ? `${num} · ${t.eyebrow}` : t.eyebrow}</p>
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

/* ——— Con renders ——— */

const TAB_ICON = { casa: House, departamentos: Buildings } as const;

function Concepts({ t, lang, num, concepts }: { t: BuildCopy; lang: Lang; num?: string; concepts: Concept[] }) {
  const [index, setIndex] = useState(0);
  const [view, setView] = useState<View>("hero");
  const [viewer, setViewer] = useState(false);
  const openRef = useRef<HTMLButtonElement>(null);
  const c = concepts[index];
  const copy = t.concepts[c.id];
  const views = VIEWS.filter((v) => c.images[v]);

  const select = (i: number) => {
    if (i === index) return;
    setIndex(i);
    setView("hero");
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
          <Stage id={`${c.id}-${view}`} wide={src(c.images[view] ?? c.images.hero)} tall={view === "hero" && c.images.tall ? src(c.images.tall) : undefined} alt={copy.alt[view]} contain={view === "top"} />
          {!viewer && (
            <>
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/4 bg-gradient-to-t from-[#0a1a2e] to-transparent" />
              <div className="container-x pointer-events-none absolute inset-0 z-10 flex flex-col items-start justify-between py-5 md:py-8">
                <span className="rounded-full bg-navy-950/75 px-3.5 py-1.5 text-xs font-medium text-cream-100 backdrop-blur md:text-sm">{t.illustrative}</span>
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

        <div className="container-x relative z-20 grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-16">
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

          {c.footprints && c.footprints.length > 0 && (
            // Se monta sobre la imagen; con el 3D abierto baja para no tapar el modelo
            <figure
              className={`rounded-[22px] bg-cream-50 p-5 text-navy-900 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] transition-[margin] duration-700 ease-[cubic-bezier(.16,1,.3,1)] md:p-6 lg:self-start ${viewer ? "lg:mt-6" : "lg:-mt-56"}`}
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

type Layer = { id: string; wide: string; tall?: string; alt: string; contain: boolean };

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
      <Picture
        key={l.id}
        layer={l}
        hidden={!entering && layers.length > 1}
        onLoad={() => entering && setReady(true)}
        onShown={() => entering && ready && setShown(next)}
        className={entering ? (ready ? "scale-100 opacity-100" : "scale-[1.04] opacity-0") : ""}
      />
    );
  });
}

function Picture({ layer, className, hidden, onLoad, onShown }: { layer: Layer; className: string; hidden: boolean; onLoad: () => void; onShown: () => void }) {
  const common = { alt: layer.alt, fill: true, quality: 75, sizes: "100vw" } as const;
  const wide = getImageProps({ ...common, src: layer.wide }).props;
  const tall = layer.tall ? getImageProps({ ...common, src: layer.tall }).props : null;
  return (
    <picture aria-hidden={hidden || undefined}>
      {tall && <source media="(max-width: 639px)" srcSet={tall.srcSet} sizes="100vw" />}
      <img
        {...wide}
        alt={layer.alt}
        onLoad={onLoad}
        onTransitionEnd={(e) => e.propertyName === "opacity" && onShown()}
        className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-opacity ${layer.contain ? "bg-navy-900 object-contain" : "object-cover"} ${className}`}
      />
    </picture>
  );
}

/* ——— Sin renders: ideas con volúmenes a escala sobre el lote ——— */

function Ideas({ t, num }: { t: BuildCopy; num?: string }) {
  const [index, setIndex] = useState(0);
  const idea = t.ideas[index];
  return (
    <div className="container-x grid gap-x-14 gap-y-10 lg:grid-cols-[0.7fr_1fr] lg:gap-x-16">
      <Heading t={t} num={num} />
      <Reveal delay={0.1} className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
        <figure>
          <div className="overflow-hidden rounded-[22px] bg-navy-900 shadow-[0_50px_100px_-50px_rgb(0_0_0/0.9)] ring-1 ring-white/10">
            <Massing blocks={idea.blocks} alt={t.ideasAlt.replace("{idea}", idea.title.toLowerCase())} t={t.plan} />
          </div>
          <figcaption className="mt-3 text-sm text-cream-100/60">{t.ideasNote}</figcaption>
        </figure>
      </Reveal>
      <Reveal>
        <ul aria-label={t.a11y.ideas} className="border-t border-cream-100/15">
          {t.ideas.map((o, i) => (
            <li key={o.title} className="border-b border-cream-100/15">
              <button
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className="group relative block w-full py-5 pl-6 text-left focus-visible:outline-gold-400 md:py-6"
              >
                <span
                  aria-hidden
                  className={`absolute inset-y-5 left-0 w-0.5 rounded-full bg-gold-400 transition-transform duration-500 md:inset-y-6 ${i === index ? "scale-y-100" : "scale-y-0"}`}
                />
                <span className={`display block text-[1.6rem] leading-tight transition-colors duration-300 md:text-[1.9rem] ${i === index ? "text-cream-100" : "text-cream-100/65 group-hover:text-cream-100"}`}>
                  {o.title}
                </span>
                <span className="mt-1.5 block max-w-[42ch] leading-relaxed text-cream-100/70">{o.text}</span>
              </button>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
