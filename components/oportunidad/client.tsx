"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowsOut, CalendarCheck, CaretLeft, CaretRight, WhatsappLogo, X } from "@phosphor-icons/react";
import type { OppCopy } from "@/lib/oportunidades/types";
import { waLink } from "@/lib/site";
import { trackEvent } from "@/lib/track";
import { useLead } from "@/components/lead/LeadProvider";
import { CountUp } from "@/components/showcase/primitives";

const ease = [0.16, 1, 0.3, 1] as const;

type Opp = { origin: string; interes: "casa" | "inversion"; dir: string; lotM2: number; builtM2?: number };
const OppCtx = createContext<Opp>({ origin: "oportunidad", interes: "casa", dir: "", lotM2: 0 });
const useOpp = () => useContext(OppCtx);

/** Datos de la propiedad para los componentes interactivos (origen de leads, fotos, superficies). */
export function OppProvider({ value, children }: { value: Opp; children: React.ReactNode }) {
  return <OppCtx.Provider value={value}>{children}</OppCtx.Provider>;
}

/** Abre el formulario de visita (modal) con el interés y el origen de esta casa. */
export function VisitButton({
  label,
  title,
  origin,
  className = "btn btn-gold btn-glow",
}: {
  label: string;
  title: string;
  origin: string;
  className?: string;
}) {
  const { openLead } = useLead();
  const opp = useOpp();
  return (
    <button
      type="button"
      className={className}
      onClick={() => openLead({ kind: "visit", origin: `${opp.origin}-${origin}`, interes: opp.interes, proyecto: "general", title })}
    >
      <CalendarCheck className="size-5" weight="duotone" aria-hidden />
      {label}
    </button>
  );
}

export function WaButton({ label, message, origin, className = "btn btn-glass" }: { label: string; message: string; origin: string; className?: string }) {
  const opp = useOpp();
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => trackEvent("whatsapp_click", { origin: `${opp.origin}-${origin}` })}
    >
      <WhatsappLogo className="size-5 wiggle" weight="fill" aria-hidden />
      {label}
    </a>
  );
}

/** Entrada del hero: texto escalonado y fotos que suben. */
export function Enter({ children, delay = 0, className, y = 26 }: { children: React.ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function Facts({ items, lang }: { items: OppCopy["facts"]; lang: "es" | "en" }) {
  const locale = lang === "es" ? "es-MX" : "en-US";
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
      {items.map((f, i) => (
        <div key={f.label} className="bg-surface px-5 py-6 md:px-8 md:py-8">
          <dt className="sr-only">{f.label}</dt>
          <dd>
            <span className="display block text-[2.1rem] leading-none md:text-5xl">
              {f.prefix && <span className="text-[0.55em] text-gold-ink">{f.prefix}</span>}
              <CountUp
                value={f.value}
                delay={i * 0.12}
                format={(n) =>
                  n.toLocaleString(locale, { minimumFractionDigits: f.decimals ?? 0, maximumFractionDigits: f.decimals ?? 0 })
                }
              />
              <span className="text-[0.55em] text-gold-ink">{f.suffix}</span>
            </span>
            <span className="mt-2 block text-sm text-ink-soft md:text-base">{f.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Barra del terreno: lo construido contra el espacio libre, a escala. */
export function LandBar({ t }: { t: NonNullable<OppCopy["land"]["bar"]> }) {
  const opp = useOpp();
  const builtM2 = opp.builtM2 ?? 0;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const built = (builtM2 / opp.lotM2) * 100;
  const free = opp.lotM2 - builtM2;
  const show = inView || reduce;
  return (
    <figure ref={ref} className="mt-10">
      <div className="flex items-end justify-between gap-4 text-sm">
        <span className="font-medium">{t.total}</span>
      </div>
      <div className="relative mt-3 flex h-16 overflow-hidden rounded-xl border border-line-strong bg-surface" role="img" aria-label={`${t.built}: ${builtM2} m². ${t.free}: ${free.toFixed(0)} m².`}>
        <motion.div
          className="flex h-full items-center justify-center bg-navy-800 px-2 text-center text-[0.8rem] font-medium leading-tight text-cream-100"
          initial={{ width: reduce ? `${built}%` : "0%" }}
          animate={{ width: show ? `${built}%` : "0%" }}
          transition={{ duration: 1.4, ease }}
        >
          <span>
            {builtM2} m²
            <span className="hidden font-normal text-cream-100/75 sm:block">{t.built}</span>
          </span>
        </motion.div>
        <div className="flex flex-1 items-center justify-center bg-[repeating-linear-gradient(135deg,rgb(197_165_100/0.16)_0_10px,rgb(197_165_100/0.05)_10px_20px)] text-center text-sm font-semibold text-gold-ink">
          <motion.span initial={reduce ? false : { opacity: 0 }} animate={{ opacity: show ? 1 : 0 }} transition={{ duration: 0.8, delay: 1 }}>
            ≈ {free.toFixed(0)} m²
            <span className="block text-[0.8rem] font-medium">{t.free}</span>
          </motion.span>
        </div>
      </div>
      <figcaption className="mt-3 text-xs leading-relaxed text-ink-soft">{t.note}</figcaption>
    </figure>
  );
}

type Photo = { name: string; alt: string; caption: string };

/** Cuadrícula de fotos con visor a pantalla completa (teclado, flechas y deslizar). */
export function Gallery({ photos, a11y, hint }: { photos: Photo[]; a11y: OppCopy["a11y"]; hint: string }) {
  const opp = useOpp();
  // La primera ocupa 2×2; si queda un número impar de celdas, la última ocupa 2 columnas para cerrar la cuadrícula
  const wideLast = (photos.length + 3) % 2 === 1;
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const show = (i: number) => {
    opener.current = document.activeElement as HTMLElement | null;
    setOpen(i);
    trackEvent("gallery_open", { origin: opp.origin, photo: photos[i].name });
  };

  return (
    <>
      <p className="mt-3 text-sm text-ink-soft">{hint}</p>
      <ul className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:gap-3 lg:grid-cols-4" aria-label={a11y.gallery}>
        {photos.map((p, i) => (
          <li key={p.name} className={i === 0 ? "col-span-2 row-span-2" : wideLast && i === photos.length - 1 ? "col-span-2" : ""}>
            <button
              type="button"
              onClick={() => show(i)}
              className="group relative block h-full w-full overflow-hidden rounded-[14px] bg-bg-alt text-left focus-visible:outline-offset-4"
            >
                            <span className={`relative block ${i === 0 ? "aspect-[3/4] h-full sm:aspect-auto" : wideLast && i === photos.length - 1 ? "aspect-[3/2] h-full" : "aspect-[3/4]"}`}>
                <Image
                  src={`${opp.dir}/${p.name}.jpg`}
                  alt={p.alt}
                  fill
                  quality={70}
                  sizes={i === 0 ? "(min-width: 1024px) 50vw, (min-width: 640px) 66vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"}
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]"
                />
              </span>
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-navy-950/80 via-navy-950/25 to-transparent p-3 pt-10 text-[0.82rem] font-medium text-cream-100">
                {p.caption}
                <ArrowsOut className="size-4 shrink-0 opacity-70 transition-opacity group-hover:opacity-100" aria-hidden />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <AnimatePresence>
        {open !== null && (
          <Lightbox
            photos={photos}
            index={open}
            setIndex={setOpen}
            a11y={a11y}
            onClose={() => {
              setOpen(null);
              requestAnimationFrame(() => opener.current?.focus?.());
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function Lightbox({
  photos,
  index,
  setIndex,
  a11y,
  onClose,
}: {
  photos: Photo[];
  index: number;
  setIndex: (i: number) => void;
  a11y: OppCopy["a11y"];
  onClose: () => void;
}) {
  const opp = useOpp();
  const n = photos.length;
  const go = useCallback((d: number) => setIndex((index + d + n) % n), [index, n, setIndex]);
  const touchX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const p = photos[index];

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [go, onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={a11y.gallery}
      className="fixed inset-0 z-[85] flex flex-col bg-navy-950/96 text-cream-100 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
        <p className="text-sm tabular-nums text-cream-100/75">
          {index + 1} / {n}
          <span className="ml-3 text-cream-100">{p.caption}</span>
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={a11y.close}
          className="grid size-11 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
        >
          <X className="size-5" aria-hidden />
        </button>
      </div>
      <div className="relative min-h-0 flex-1">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={p.name}
            className="absolute inset-0 px-2 pb-2 md:px-20"
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease }}
          >
            <Image src={`${opp.dir}/${p.name}.jpg`} alt={p.alt} fill quality={85} sizes="100vw" className="object-contain" priority />
          </motion.div>
        </AnimatePresence>
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={a11y.prev}
          className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-navy-900/70 ring-1 ring-white/15 transition hover:bg-navy-800 md:left-5"
        >
          <CaretLeft className="size-6" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label={a11y.next}
          className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-navy-900/70 ring-1 ring-white/15 transition hover:bg-navy-800 md:right-5"
        >
          <CaretRight className="size-6" aria-hidden />
        </button>
      </div>
      <ul className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-3 md:justify-center" aria-hidden>
        {photos.map((ph, i) => (
          <li key={ph.name} className="shrink-0">
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setIndex(i)}
              className={`relative block h-14 w-11 overflow-hidden rounded-md transition ${i === index ? "ring-2 ring-gold-400" : "opacity-50 hover:opacity-90"}`}
            >
              <Image src={`${opp.dir}/${ph.name}.jpg`} alt="" fill sizes="44px" quality={50} className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

/** Barra fija en celular: agendar visita y WhatsApp. Se oculta mientras el formulario está a la vista. */
export function MobileBar({ t, title, waMessage, label }: { t: OppCopy["mobileBar"]; title: string; waMessage: string; label: string }) {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const onScroll = () => {
      const visit = document.getElementById("visita");
      const r = visit?.getBoundingClientRect();
      const formVisible = r ? r.top < window.innerHeight * 0.85 && r.bottom > 0 : false;
      setHidden(window.scrollY < 420 || formVisible);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      role="region"
      aria-label={label}
      className={`fixed inset-x-0 bottom-0 z-[70] border-t border-line bg-surface/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-500 lg:hidden ${hidden ? "translate-y-full" : "translate-y-0"}`}
    >
      <div className="grid grid-cols-2 gap-2">
        <VisitButton label={t.visit} title={title} origin="barra-movil" className="btn btn-gold px-3" />
        <WaButton label={t.whatsapp} message={waMessage} origin="barra-movil" className="btn btn-wa px-3" />
      </div>
    </div>
  );
}
