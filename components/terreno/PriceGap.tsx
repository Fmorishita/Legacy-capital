"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { ArrowsHorizontal, CaretDown } from "@phosphor-icons/react";
import type { Lang } from "@/lib/site";
import type { Comp, Pt } from "@/lib/terreno/types";
import { plotOutline, terreno } from "@/lib/terreno/data";
import { COMPS, precio } from "@/lib/terreno/precio";

const MIN = 1_700;
const MAX = 6_500;
const STEP = 50;
/** Un solo eje (MXN por m²) para las barras, el control y los anuncios */
const AXIS = Math.max(7_000, Math.ceil(Math.max(...COMPS.map((c) => c.perM2)) / 1_000) * 1_000);
const TICKS = [0, 2_000, 4_000, 6_000];
const OWN = terreno.priceMxn / terreno.m2;
const SQFT = 10.7639;

const at = (perM2: number) => `${((perM2 / AXIS) * 100).toFixed(3)}%`;
const nf = (n: number) => Math.round(n).toLocaleString("en-US");
const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? "");

/** En inglés los montos van en dólares aproximados; el precio se fija en pesos. */
const units = {
  es: {
    money: (mxn: number) => `$${nf(mxn)}`,
    perM2: (mxn: number) => `$${nf(mxn)}`,
  },
  en: {
    money: (mxn: number) => `US$${nf(Math.round(mxn / terreno.usdRate / 100) * 100)}`,
    perM2: (mxn: number) => `US$${nf(mxn / terreno.usdRate)}`,
  },
};
const perSqft = (mxn: number) => `US$${(mxn / terreno.usdRate / SQFT).toFixed(2)}`;

/* ——— Lote a escala: el corte se calcula por área, no por altura ——— */
const outline = plotOutline(24);
const LOT_W = Math.max(...outline.map((p) => p[0]));
const LOT_H = Math.max(...outline.map((p) => p[1]));

const area = (poly: Pt[]) =>
  Math.abs(poly.reduce((s, [x, y], i) => {
    const [x2, y2] = poly[(i + 1) % poly.length];
    return s + x * y2 - x2 * y;
  }, 0)) / 2;

/** Parte del polígono al sur (keep = 1) o al norte (keep = -1) de la línea y = cut. */
function clip(poly: Pt[], cut: number, keep: 1 | -1): Pt[] {
  const inside = (p: Pt) => (cut - p[1]) * keep >= 0;
  return poly.flatMap((a, i) => {
    const b = poly[(i + 1) % poly.length];
    const cross: Pt[] =
      inside(a) !== inside(b) ? [[a[0] + ((b[0] - a[0]) * (cut - a[1])) / (b[1] - a[1]), cut]] : [];
    return inside(a) ? [a, ...cross] : cross;
  });
}

const LOT_AREA = area(outline);

/** Divide el lote con una línea este-oeste que deja al sur la fracción pedida de su superficie. */
function splitLot(share: number) {
  let lo = 0;
  let hi = LOT_H;
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2;
    if (area(clip(outline, mid, 1)) < share * LOT_AREA) lo = mid;
    else hi = mid;
  }
  return { south: clip(outline, lo, 1), north: clip(outline, lo, -1) };
}

const toPath = (poly: Pt[]) => `M${poly.map(([x, y]) => `${x.toFixed(2)} ${(LOT_H - y).toFixed(2)}`).join("L")}Z`;
const center = (poly: Pt[]) => {
  const ys = poly.map((p) => p[1]);
  const y = (Math.min(...ys) + Math.max(...ys)) / 2;
  const xs = clip(poly, y, 1).filter((p) => Math.abs(p[1] - y) < 1e-6).map((p) => p[0]);
  const [west, east] = [Math.min(...xs), Math.max(...xs)];
  return { x: ((west + east) / 2).toFixed(2), y: (LOT_H - y).toFixed(2), width: east - west };
};

/* ——— Anuncios: los que casi coinciden pasan a otro carril para que no se encimen ——— */
type Placed = Comp & { lane: number };
const LANE_H = 16;
const LANE_GAP = 270;

const rows = (["ejidal", "servicios"] as const).map((kind) => {
  const ends: number[] = [];
  const points: Placed[] = COMPS.filter((c) => c.kind === kind)
    .sort((a, b) => a.perM2 - b.perM2)
    .map((c) => {
      const free = ends.findIndex((v) => c.perM2 - v >= LANE_GAP);
      const lane = free < 0 ? ends.length : free;
      ends[lane] = c.perM2;
      return { ...c, lane };
    });
  return { kind, points, height: Math.max(1, ends.length) * LANE_H + 14 };
});
/** Anuncios con escritura o servicios por encima del precio de referencia */
const above = COMPS.filter((c) => c.kind === "servicios" && c.perM2 > terreno.refPerM2).length;
const order = rows.flatMap((r) => r.points.map((p) => p.id));

/** Halo del color de fondo: las líneas de la gráfica no tachan el texto que cruzan */
const halo = "[text-shadow:0_0_2px_#0a1a2e,0_0_2px_#0a1a2e,0_0_3px_#0a1a2e]";

/**
 * Ventaja de precio: compara este terreno con el precio por m² que elija el visitante.
 * Va sobre fondo navy (`section-dark on-dark`) y no trae título propio.
 */
export function PriceGap({ lang, className = "" }: { lang: Lang; className?: string }) {
  const t = precio[lang];
  const u = units[lang];
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const ads = useRef<HTMLDivElement>(null);
  const dots = useRef<Record<string, HTMLButtonElement | null>>({});
  const reduce = useReducedMotion();
  const inView = useInView(root, { once: true, amount: 0.12 });
  const intro = useRef<"idle" | "armed" | "done">("idle");
  const running = useRef<{ stop: () => void } | null>(null);

  const [price, setPrice] = useState<number>(terreno.refPerM2);
  const [active, setActive] = useState<string | null>(null);
  const [tab, setTab] = useState(order[0]);

  // Al llegar, el precio de la zona sube hasta la referencia y enseña cómo funciona el control. Solo se prepara
  // si la pieza aún no está en pantalla, para que nadie vea el salto al punto de partida.
  useEffect(() => {
    if (reduce || intro.current !== "idle") return;
    const below = (root.current?.getBoundingClientRect().top ?? 0) > window.innerHeight;
    intro.current = below ? "armed" : "done";
    if (below) setPrice(MIN);
  }, [reduce]);

  useEffect(() => {
    if (!inView || intro.current !== "armed") return;
    intro.current = "done";
    running.current = animate(MIN, terreno.refPerM2, { duration: 2.1, delay: 0.3, ease: [0.45, 0, 0.15, 1], onUpdate: setPrice });
  }, [inView]);

  useEffect(() => () => running.current?.stop(), []);

  useEffect(() => {
    if (!active) return;
    const close = (e: PointerEvent) => {
      if (!ads.current?.contains(e.target as Node)) setActive(null);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [active]);

  const choose = (v: number) => {
    running.current?.stop();
    intro.current = "done";
    setPrice(v);
  };

  // Las cifras avanzan de 50 en 50, como el control; las barras y el lote siguen el movimiento completo
  const p = Math.round(price / STEP) * STEP;
  const total = terreno.m2 * p;
  const gap = total - terreno.priceMxn;
  const exact = (gap / total) * 100;
  const rounded = Math.round(exact);
  const pct = `${rounded - exact > 0.05 ? t.almost : ""}${rounded}%`;
  const bought = Math.round(terreno.priceMxn / p);
  const extra = terreno.m2 - bought;
  const atP = u.perM2(p);

  const lot = useMemo(() => {
    const { south, north } = splitLot(terreno.priceMxn / price / terreno.m2);
    return { south: toPath(south), north: toPath(north), southAt: center(south), northAt: center(north) };
  }, [price]);

  const nearest = (e: React.PointerEvent<HTMLDivElement>, points: Placed[]) => {
    const box = e.currentTarget.getBoundingClientRect();
    let best: string | null = null;
    let min = 28;
    for (const c of points) {
      const d = Math.hypot((c.perM2 / AXIS) * box.width - (e.clientX - box.left), laneY(c) - (e.clientY - box.top));
      if (d < min) [min, best] = [d, c.id];
    }
    setActive(best);
  };

  const onKey = (e: React.KeyboardEvent) => {
    const i = order.indexOf(tab);
    const step: Record<string, number> = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: order.length - 1 };
    if (e.key === "Escape") return setActive(null);
    if (!(e.key in step)) return;
    e.preventDefault();
    dots.current[order[Math.min(order.length - 1, Math.max(0, step[e.key]))]]?.focus();
  };

  return (
    <div ref={root} className={`grid gap-x-16 gap-y-12 text-cream-100 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] ${className}`}>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">{t.gap}</p>
        <p className="display mt-3 whitespace-nowrap text-[3.3rem] leading-none text-gold-300 md:text-7xl xl:text-[5.6rem]">{u.money(gap)}</p>
        <p className="mt-4 text-xl font-light text-cream-100/90 md:text-2xl">{fill(t.less, { pct })}</p>

        <div className="relative mt-9">
          {/* Cuadrícula y, entre los dos precios, el margen */}
          <div aria-hidden className="absolute inset-x-0 bottom-7 top-0">
            {TICKS.map((v) => (
              <span key={v} className="absolute inset-y-0 w-px bg-cream-100/[0.08]" style={{ left: at(v) }} />
            ))}
            <span className="absolute inset-y-0 bg-gold-400/[0.08]" style={{ left: at(OWN), width: at(price - OWN) }} />
            <span className="absolute inset-y-0 w-px -translate-x-1/2 bg-gold-400/70" style={{ left: at(OWN) }} />
            <span className="absolute inset-y-0 w-px -translate-x-1/2 bg-cream-100/45" style={{ left: at(price) }} />
          </div>

          <div className="relative">
            <Bar value={u.money(total)} label={fill(t.bars.zone, { p: atP })}>
              <span className="absolute inset-y-0 left-0 rounded-r-[4px] bg-[#7189a6]" style={{ width: at(price) }} />
            </Bar>
            <Bar value={u.money(terreno.priceMxn)} label={t.bars.own} className="mt-6">
              <span className="absolute inset-y-0 left-0 rounded-r-[4px] bg-[#d9b673]" style={{ width: at(OWN) }} />
              <span aria-hidden className="absolute inset-y-0 grid place-items-center" style={{ left: at(OWN), width: at(price - OWN) }}>
                {price - OWN > 300 && (
                  <span className="absolute inset-x-1 top-1/2 h-px bg-gold-300/70 before:absolute before:-top-1 before:left-0 before:h-[9px] before:w-px before:bg-gold-300/70 after:absolute after:-top-1 after:right-0 after:h-[9px] after:w-px after:bg-gold-300/70" />
                )}
                {price - OWN > 1_650 && (
                  <span className="relative bg-[#1a2734] px-1.5 text-[0.82rem] font-medium leading-none tabular-nums">{u.money(gap)}</span>
                )}
              </span>
            </Bar>

            <div className="mt-9 flex items-baseline gap-4">
              <label htmlFor={id} className={`font-medium ${halo}`}>
                {t.slider.label}
              </label>
              <span aria-hidden className={`display text-[1.7rem] leading-none ${halo}`}>
                {atP}
              </span>
            </div>
            <div className="relative mt-2 h-12">
              <span aria-hidden className="absolute top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-cream-100/25" style={{ left: at(MIN), width: at(MAX - MIN) }} />
              <span aria-hidden className="absolute top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-cream-100/70" style={{ left: at(MIN), width: at(price - MIN) }} />
              <span aria-hidden className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[2px] bg-[#d9b673] ring-2 ring-[#0a1a2e]" style={{ left: at(OWN) }} />
              {/* El control nativo queda transparente (44 px para el dedo); la perilla visible lo sigue */}
              <input
                id={id}
                type="range"
                min={MIN}
                max={MAX}
                step={STEP}
                value={p}
                onChange={(e) => choose(Number(e.target.value))}
                aria-valuetext={fill(t.slider.aria, { p: atP, gap: u.money(gap) })}
                className="peer absolute inset-y-0 z-10 m-0 h-full cursor-grab touch-pan-y appearance-none bg-transparent outline-none active:cursor-grabbing [&::-moz-range-thumb]:size-11 [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-transparent [&::-webkit-slider-thumb]:size-11 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-transparent"
                style={{ left: `calc(${at(MIN)} - 22px)`, width: `calc(${at(MAX - MIN)} + 44px)` }}
              />
              <span
                aria-hidden
                className="pointer-events-none absolute top-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cream-100 text-navy-900 shadow-[0_6px_18px_-4px_rgb(0_0_0/0.7)] ring-4 ring-[#0a1a2e] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-gold-300"
                style={{ left: at(price) }}
              >
                <ArrowsHorizontal className="size-5" weight="bold" />
              </span>
            </div>
            <div className="flex min-h-10 items-start text-sm leading-tight">
              <p className={`shrink-0 whitespace-nowrap pr-2.5 text-right text-[0.78rem] sm:text-sm ${halo}`} style={{ width: at(OWN) }}>
                <span className="block font-medium">{t.ads.own}</span>
                <span className="block tabular-nums text-cream-100/75">{u.perM2(terreno.perM2)}</span>
              </p>
              {p === terreno.refPerM2 ? (
                <p className={`pl-3 text-cream-100/75 ${halo}`}>{t.slider.hint}</p>
              ) : (
                <button
                  type="button"
                  onClick={() => choose(terreno.refPerM2)}
                  className={`relative ml-3 font-medium text-gold-300 underline-offset-4 before:absolute before:-inset-x-2 before:-inset-y-3 hover:underline ${halo}`}
                >
                  {fill(t.slider.reset, { p: u.perM2(terreno.refPerM2) })}
                </button>
              )}
            </div>

            <div ref={ads} role="group" aria-label={t.ads.title} className="mt-7" onKeyDown={onKey}>
              <p className={`font-medium ${halo}`}>{t.ads.title}</p>
              {rows.map((row) => (
                <div key={row.kind} className="mt-4">
                  <p className={`flex flex-wrap items-baseline gap-x-3 text-[0.86rem] leading-snug text-cream-100/75 ${halo}`}>
                    {t.ads[row.kind]}
                    {row.kind === "servicios" && (
                      <span className="font-medium text-gold-300">
                        {fill(t.ads.count, { n: nf(above), total: nf(row.points.length), p: u.perM2(terreno.refPerM2) })}
                      </span>
                    )}
                  </p>
                  <div
                    className="relative cursor-default"
                    style={{ height: row.height }}
                    onPointerMove={(e) => nearest(e, row.points)}
                    onPointerDown={(e) => nearest(e, row.points)}
                    onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
                  >
                    {row.points.map((c) => (
                      <button
                        key={c.id}
                        ref={(el) => {
                          dots.current[c.id] = el;
                        }}
                        type="button"
                        tabIndex={tab === c.id ? 0 : -1}
                        aria-label={describe(c, lang)}
                        onFocus={() => {
                          setTab(c.id);
                          setActive(c.id);
                        }}
                        onBlur={() => setActive(null)}
                        onClick={() => setActive(c.id)}
                        className={`pointer-events-none absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-[#0a1a2e] focus-visible:outline-offset-4 focus-visible:outline-gold-300 motion-safe:transition-colors ${active === c.id ? "z-10 bg-cream-100" : "bg-[#8ba0ba]"}`}
                        style={{ left: at(c.perM2), top: laneY(c) }}
                      />
                    ))}
                    {row.points.map(
                      (c) =>
                        active === c.id && (
                          <span
                            key={c.id}
                            aria-hidden
                            className="pointer-events-none absolute z-20 w-max max-w-[16rem] rounded-xl border border-cream-100/20 bg-navy-950 px-3.5 py-2.5 text-sm leading-snug shadow-[0_18px_40px_-12px_rgb(0_0_0/0.9)]"
                            style={{ left: at(c.perM2), bottom: row.height - laneY(c) + 12, transform: `translateX(-${at(c.perM2)})` }}
                          >
                            <span className="block font-semibold tabular-nums">{fill(t.ads.point, { p: u.perM2(c.perM2), f: perSqft(c.perM2) })}</span>
                            <span className="block text-cream-100/75">
                              {c.zone}, {nf(c.m2)} m²{c.view ? `, ${t.ads.view}` : ""}
                            </span>
                          </span>
                        ),
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div aria-hidden className="relative mt-2 h-5 text-xs tabular-nums text-cream-100/65">
            {TICKS.map((v) => (
              <span key={v} className={`absolute bottom-0 ${v ? "-translate-x-1/2" : ""}`} style={{ left: at(v) }}>
                {u.perM2(v)}
              </span>
            ))}
          </div>
        </div>
      </div>

      <figure className="flex flex-col rounded-[22px] border border-cream-100/12 bg-white/[0.03] p-5 md:p-7">
        <figcaption className="text-xs font-semibold uppercase leading-relaxed tracking-[0.18em] text-gold-400">{t.lot.title}</figcaption>
        <div className="mt-5 grid flex-1 grid-cols-[auto_minmax(0,1fr)] items-center gap-6 md:gap-10 lg:grid-cols-1 lg:content-around lg:gap-8">
          <svg
            viewBox={`-0.6 -0.6 ${(LOT_W + 1.2).toFixed(2)} ${(LOT_H + 1.2).toFixed(2)}`}
            role="img"
            aria-label={fill(t.lot.alt, { p: atP, a: nf(bought) })}
            className="h-[17rem] w-auto lg:mx-auto lg:h-[27rem]"
          >
            <path d={lot.north} className="fill-[#d9b673]" />
            <path d={lot.south} className="fill-[#7189a6]" stroke="#0a1a2e" strokeWidth={0.35} />
            <g className="fill-navy-950 font-medium" textAnchor="middle" fontSize={2.8} aria-hidden>
              {lot.northAt.width > 12.4 && (
                <text x={lot.northAt.x} y={lot.northAt.y} dy="0.35em">
                  +{extra} m²
                </text>
              )}
              <text x={lot.southAt.x} y={lot.southAt.y} dy="0.35em">
                {bought} m²
              </text>
            </g>
          </svg>
          <ul className="grid gap-7 lg:grid-cols-2 lg:gap-5">
            <Key color="bg-[#d9b673]" value={fill(t.lot.extra, { a: nf(extra) })} text={fill(t.lot.extraText, { f: nf(extra * SQFT) })} />
            <Key color="bg-[#7189a6]" value={fill(t.lot.bought, { a: nf(bought) })} text={fill(t.lot.boughtText, { p: atP, f: nf(bought * SQFT) })} />
          </ul>
        </div>
      </figure>

      <div className="border-t border-cream-100/12 pt-5 lg:col-span-2">
        <details className="group">
          <summary className="inline-flex cursor-pointer list-none items-center gap-2 py-1.5 font-medium text-gold-300 underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
            {t.table.open}
            <CaretDown className="size-4 transition-transform group-open:rotate-180" weight="bold" aria-hidden />
          </summary>
          <table className="mt-4 w-full max-w-3xl text-left text-[0.95rem]">
            <caption className="sr-only">{t.table.caption}</caption>
            <thead className="text-sm text-cream-100/70">
              <tr>
                <th scope="col" className="py-2 pr-3 font-medium">{t.table.zone}</th>
                <th scope="col" className="whitespace-nowrap py-2 pr-3 text-right font-medium">{t.table.area}</th>
                <th scope="col" className="py-2 text-right font-medium">{t.table.price}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-cream-100/12 font-medium text-gold-300">
                <th scope="row" className="py-2.5 pr-3 font-medium">{t.ads.own}</th>
                <td className="whitespace-nowrap py-2.5 pr-3 text-right tabular-nums">{terreno.m2} m²</td>
                <td className="py-2.5 text-right tabular-nums">{u.perM2(terreno.perM2)}</td>
              </tr>
            </tbody>
            {rows.map((row) => (
              <tbody key={row.kind}>
                <tr>
                  <th scope="rowgroup" colSpan={3} className="pb-1.5 pt-6 text-sm font-medium text-cream-100/70">{t.ads[row.kind]}</th>
                </tr>
                {row.points.map((c) => (
                  <tr key={c.id} className="border-t border-cream-100/12">
                    <th scope="row" className="py-2.5 pr-3 font-normal">
                      {c.zone}
                      {c.view && <span className="text-cream-100/70">, {t.ads.view}</span>}
                    </th>
                    <td className="whitespace-nowrap py-2.5 pr-3 text-right tabular-nums">{nf(c.m2)} m²</td>
                    <td className="py-2.5 text-right tabular-nums">{u.perM2(c.perM2)}</td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </details>
        <p className="mt-4 max-w-[95ch] text-xs leading-relaxed text-cream-100/65">{t.note}</p>
      </div>
    </div>
  );
}

const laneY = (c: Placed) => 12 + c.lane * LANE_H;

function describe(c: Comp, lang: Lang) {
  const t = precio[lang].ads;
  const price = fill(t.point, { p: units[lang].perM2(c.perM2), f: perSqft(c.perM2) });
  return `${c.zone}, ${nf(c.m2)} m²${c.view ? `, ${t.view}` : ""}: ${price}`;
}

function Bar({ value, label, className = "", children }: { value: string; label: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <p className={`flex flex-wrap items-baseline gap-x-2.5 leading-snug ${halo}`}>
        <span className="text-lg font-semibold tabular-nums">{value}</span>
        <span className="text-[0.95rem] tabular-nums text-cream-100/75">{label}</span>
      </p>
      <div className="relative mt-1.5 h-[22px]">{children}</div>
    </div>
  );
}

function Key({ color, value, text }: { color: string; value: string; text: string }) {
  return (
    <li>
      <span className={`block size-3 rounded-[3px] ${color}`} aria-hidden />
      <span className="display mt-2.5 block text-[1.75rem] leading-none">{value}</span>
      <span className="mt-2 block text-[0.95rem] leading-snug tabular-nums text-cream-100/75">{text}</span>
    </li>
  );
}
