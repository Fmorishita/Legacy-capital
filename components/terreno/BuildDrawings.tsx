"use client";

import { useEffect, useId, useState } from "react";
import { animate, useReducedMotion } from "motion/react";
import { plot, plotOutline } from "@/lib/terreno/data";
import type { Block, BuildCopy } from "@/lib/terreno/renders";
import type { Pt } from "@/lib/terreno/types";

const outline = plotOutline(24);
const [v1, , , v4] = plot.points;
const HEIGHT = Math.max(...plot.points.map((p) => p[1]));

/* ——— Volúmenes a escala, vistos desde la calle hacia el mar ——— */

/** Ejes del lado poniente (el más largo): `along` va hacia el norte e `inward` hacia adentro del lote */
const westLen = Math.hypot(v1[0] - v4[0], v1[1] - v4[1]);
const along: Pt = [(v1[0] - v4[0]) / westLen, (v1[1] - v4[1]) / westLen];
const inward: Pt = [along[1], -along[0]];

/** Rumbo de la mirada (la foto de la vista está a 287°) y altura del punto de vista */
const HEADING = (298 * Math.PI) / 180;
const TILT = (33 * Math.PI) / 180;
const fwd: Pt = [Math.sin(HEADING), Math.cos(HEADING)];
const right: Pt = [Math.cos(HEADING), -Math.sin(HEADING)];

/** Se redondea porque seno y coseno pueden variar en el último dígito entre el servidor y el navegador */
const r2 = (n: number) => Math.round(n * 100) / 100;

/** Punto [este, norte, altura] en metros a coordenadas del dibujo (proyección paralela) */
const project = ([e, n]: Pt, z = 0): Pt => [
  r2(e * right[0] + n * right[1]),
  r2(-(e * fwd[0] + n * fwd[1]) * Math.sin(TILT) - z * Math.cos(TILT)),
];
const path = (pts: Pt[]) => `M${pts.map((p) => `${r2(p[0])} ${r2(p[1])}`).join("L")}Z`;

/** Esquinas de la huella de un bloque, en metros locales, en sentido contrario a las manecillas */
export function blockCorners({ at: [a, b], w, d }: Pick<Block, "at" | "w" | "d">): Pt[] {
  const p = (x: number, y: number): Pt => [v4[0] + along[0] * y + inward[0] * x, v4[1] + along[1] * y + inward[1] * x];
  return [p(a, b), p(a + w, b), p(a + w, b + d), p(a, b + d)];
}

const base = outline.map((p) => project(p));
const SLAB = 1.1;
const slab = outline.map((p) => project(p, -SLAB));
const xs = base.map((p) => p[0]);
const ys = [...base, ...slab].map((p) => p[1]);
const box = { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
const VIEW = { x: r2(box.x0 - 5), y: r2(box.y0 - 16), w: r2(box.x1 - box.x0 + 10), h: r2(box.y1 - box.y0 + 20.5) };

/** Retícula de 5 m sobre el lote */
const grid = (() => {
  const lines: string[] = [];
  const seg = (p: Pt, q: Pt) => lines.push(`M${project(p).join(" ")}L${project(q).join(" ")}`);
  for (let i = -5; i <= 30; i += 5) seg([i, -5], [i, 50]);
  for (let j = -5; j <= 50; j += 5) seg([-5, j], [30, j]);
  return lines.join("");
})();

const TONES = {
  casa: { top: "#fbf8f2", east: "#d8ccb4", south: "#b9a984" },
  terraza: { top: "#ddbb84", east: "#c5a564", south: "#a98848" },
} as const;

/** El lote a escala con volúmenes de ejemplo que se levantan al cambiar de idea. */
export function Massing({ blocks, alt, t }: { blocks: Block[]; alt: string; t: BuildCopy["plan"] }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const reduce = useReducedMotion();
  const [k, setK] = useState(1);
  const [last, setLast] = useState(blocks);
  if (last !== blocks) {
    setLast(blocks);
    if (!reduce) setK(0);
  }
  useEffect(() => {
    if (k !== 0) return;
    const c = animate(0, 1, { duration: 0.9, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setK(Math.max(v, 0.001)) });
    return () => c.stop();
    // Solo depende de la idea elegida: los demás cuadros los produce la animación
  }, [blocks]);

  const horizon = r2(VIEW.y + 7);
  const sea = r2(VIEW.y + 12.4);
  const mid = (a: Pt, b: Pt): Pt => [r2((a[0] + b[0]) / 2), r2((a[1] + b[1]) / 2)];
  const [p1, p2, p3] = plot.points.map((p) => project(p));
  const street = project([outline[14][0], outline[14][1]], -SLAB);
  const small = "text-[2.05px] sm:text-[1.45px]";

  return (
    <svg viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} role="img" aria-label={alt} className="block h-auto w-full font-sans">
      <defs>
        <linearGradient id={`${uid}sky`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1d3d63" />
          <stop offset="1" stopColor="#7fa3bd" />
        </linearGradient>
        <linearGradient id={`${uid}sea`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2b5a7d" />
          <stop offset="1" stopColor="#17395a" />
        </linearGradient>
        <linearGradient id={`${uid}land`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#566a54" />
          <stop offset="0.3" stopColor="#34483c" />
          <stop offset="1" stopColor="#1c2c2b" />
        </linearGradient>
        <pattern id={`${uid}town`} width="13" height="6" patternUnits="userSpaceOnUse" patternTransform={`translate(${VIEW.x} ${sea}) scale(0.62)`}>
          <path d="M.5 .8h1v.45h-1zM3 1.7h.7v.45h-.7zM4.6 .7h1.3v.45h-1.3zM8 1.4h.8v.45h-.8zM10.2 .8h1.1v.45h-1.1zM1.5 2.8h1.2v.5h-1.2zM5 3h.8v.5h-.8zM9.4 2.9h1.3v.5h-1.3zM11.9 1.9h.7v.4h-.7zM3.2 4.5h1.1v.55h-1.1zM7.3 4.4h.9v.5h-.9zM11 4.6h1.1v.5h-1.1z" fill="#f5f0e6" fillOpacity="0.42" />
          <path d="M6.7 2.2h1v.4h-1zM.3 4.2h.9v.45h-.9zM9.2 4.2h.8v.4h-.8zM12 3.2h.7v.4h-.7z" fill="#c1664d" fillOpacity="0.55" />
          <path d="M2 1.4a.4 .4 0 1 0 .8 0a.4 .4 0 1 0 -.8 0M6.2 3.7a.45 .45 0 1 0 .9 0a.45 .45 0 1 0 -.9 0M8.9 2.2a.35 .35 0 1 0 .7 0a.35 .35 0 1 0 -.7 0M4.4 2.4a.35 .35 0 1 0 .7 0a.35 .35 0 1 0 -.7 0M5.2 5a.45 .45 0 1 0 .9 0a.45 .45 0 1 0 -.9 0" fill="#2a3d31" />
        </pattern>
        <linearGradient id={`${uid}far`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${uid}mask`}>
          <rect x={VIEW.x} y={sea} width={VIEW.w} height={13} fill={`url(#${uid}far)`} />
        </mask>
        <clipPath id={`${uid}lot`}>
          <path d={path(base)} />
        </clipPath>
      </defs>

      {/* Cielo, islas y mar al fondo */}
      <rect x={VIEW.x} y={VIEW.y} width={VIEW.w} height={r2(horizon - VIEW.y + 0.1)} fill={`url(#${uid}sky)`} />
      <path
        d={`M${r2(VIEW.x + VIEW.w * 0.27)} ${horizon}l1 -.5l.8 .15l.6 .35zM${r2(VIEW.x + VIEW.w * 0.32)} ${horizon}q2.4 -1.25 5 -.95q2.6 .1 5.6 .95z`}
        fill="#2c4a63"
      />
      <rect x={VIEW.x} y={horizon} width={VIEW.w} height={r2(sea - horizon + 0.1)} fill={`url(#${uid}sea)`} />
      <path
        d={[0.28, 0.5, 0.74].map((f, i) => `M${r2(VIEW.x + 3 + i * 5)} ${r2(horizon + (sea - horizon) * f)}h${r2(VIEW.w * (0.3 + i * 0.12))}`).join("")}
        stroke="#f5f0e6"
        strokeOpacity={0.14}
        strokeWidth={0.12}
      />
      <rect x={VIEW.x} y={sea} width={VIEW.w} height={r2(VIEW.y + VIEW.h - sea)} fill={`url(#${uid}land)`} />
      <path d={`M${VIEW.x} ${sea}h${VIEW.w}`} stroke="#f5f0e6" strokeOpacity={0.8} strokeWidth={0.3} />
      <rect x={VIEW.x} y={sea} width={VIEW.w} height={13} fill={`url(#${uid}town)`} mask={`url(#${uid}mask)`} />

      {/* Lote con espesor, retícula de 5 m y contorno */}
      <path d={path(slab)} fill="#6d5a34" />
      {outline.map((p, i) => {
        const q = outline[(i + 1) % outline.length];
        return <path key={i} d={path([project(p), project(q), project(q, -SLAB), project(p, -SLAB)])} fill="#8a713f" />;
      })}
      <path d={path(base)} fill="#8d8a58" />
      <path d={grid} clipPath={`url(#${uid}lot)`} stroke="#f5f0e6" strokeOpacity={0.22} strokeWidth={0.09} fill="none" />
      <path d={path(base)} fill="none" stroke="#e3cfa0" strokeWidth={0.32} strokeLinejoin="round" />

      {/* Medidas de los lados que se ven completos */}
      {(
        [
          [p2, p3, plot.sides[1], 2.7],
          [p1, p2, plot.sides[0], -1],
        ] as const
      ).map(([a, b, label, dy]) => {
        const [l, r] = a[0] < b[0] ? [a, b] : [b, a];
        const m = mid(l, r);
        return (
          <text
            key={label}
            transform={`translate(${m[0]} ${r2(m[1] + (dy > 0 ? SLAB * Math.cos(TILT) : 0))}) rotate(${r2((Math.atan2(r[1] - l[1], r[0] - l[0]) * 180) / Math.PI)})`}
            dy={dy}
            textAnchor="middle"
            className={small}
            fill="#f5f0e6"
            fillOpacity={0.9}
          >
            {label} m
          </text>
        );
      })}

      {/* Volúmenes, de atrás hacia adelante */}
      {[...blocks]
        .sort((a, b) => (a.base ?? 0) - (b.base ?? 0) || b.at[1] - a.at[1])
        .map((b, i) => {
          const c = blockCorners(b);
          const z0 = (b.base ?? 0) * k;
          const z1 = z0 + b.h * k;
          const east = path([project(c[1], z0), project(c[2], z0), project(c[2], z1), project(c[1], z1)]);
          const south = path([project(c[0], z0), project(c[1], z0), project(c[1], z1), project(c[0], z1)]);
          const top = path(c.map((p) => project(p, z1)));
          if (b.tone === "despues") {
            return (
              <g key={i} fill="#f5f0e6" fillOpacity={0.12} stroke="#f5f0e6" strokeOpacity={0.75} strokeWidth={0.16} strokeDasharray="0.7 0.5" strokeLinejoin="round">
                <path d={east} />
                <path d={south} />
                <path d={top} />
              </g>
            );
          }
          const tone = TONES[b.tone];
          return (
            <g key={i} strokeLinejoin="round" strokeWidth={0.08}>
              <path d={east} fill={tone.east} stroke={tone.east} />
              <path d={south} fill={tone.south} stroke={tone.south} />
              <path d={top} fill={tone.top} stroke={tone.top} />
            </g>
          );
        })}

      {/* Rumbo al mar (libre de los volúmenes) y calle */}
      <path
        d={`M${r2(VIEW.x + 4.6)} ${r2(sea + 9.4)}v-5.4m-.95 1.25l.95 -1.25l.95 1.25`}
        stroke="#e3cfa0"
        strokeWidth={0.36}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x={r2(VIEW.x + 6.6)} y={r2(sea + 7.4)} className="text-[2.4px] sm:text-[1.9px]" fill="#fff" fontWeight={500} stroke="#24352f" strokeWidth={0.5} strokeLinejoin="round" paintOrder="stroke">
        {t.sea}
      </text>
      <text x={street[0]} y={r2(street[1] + 2.7)} className={small} textAnchor="middle" fill="#f5f0e6" fillOpacity={0.9}>
        {t.street}
      </text>
    </svg>
  );
}

/* ——— Planta: huella de la propuesta sobre el lote, con el norte arriba ——— */

const flip = ([x, y]: Pt): Pt => [r2(x), r2(HEIGHT - y)];

export function SitePlan({ footprints, t, area }: { footprints: Pt[][]; t: BuildCopy["plan"]; area: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const lot = path(outline.map(flip));
  const west = flip([(v1[0] + v4[0]) / 2, (v1[1] + v4[1]) / 2]);
  const [labelX] = flip(plot.points[1]);
  const curb = flip(outline[14]);
  return (
    <svg viewBox="-15 -3.5 43.5 55" role="img" aria-label={t.alt} className="block h-auto w-full font-sans">
      <defs>
        <linearGradient id={`${uid}sea`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#2b5a7d" stopOpacity="0.34" />
          <stop offset="1" stopColor="#2b5a7d" stopOpacity="0" />
        </linearGradient>
        <pattern id={`${uid}wave`} width="5" height="2.6" patternUnits="userSpaceOnUse">
          <path d="M0 1.3q1.25 -.9 2.5 0t2.5 0" fill="none" stroke="#2b5a7d" strokeOpacity="0.32" strokeWidth="0.14" />
        </pattern>
        <linearGradient id={`${uid}fade`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${uid}mask`}>
          <rect x="-15" y="-3.5" width="12" height="55" fill={`url(#${uid}fade)`} />
        </mask>
      </defs>
      <rect x="-15" y="-3.5" width="12" height="55" fill={`url(#${uid}sea)`} />
      <rect x="-15" y="-3.5" width="12" height="55" fill={`url(#${uid}wave)`} mask={`url(#${uid}mask)`} />

      <path d={lot} fill="#c5a564" fillOpacity={0.22} stroke="#a98848" strokeWidth={0.4} strokeLinejoin="round" />
      {footprints.map((f, i) => (
        <path key={i} d={path(f.map(flip))} fill="#1a2b4c" stroke="#fbf8f2" strokeWidth={0.25} strokeLinejoin="round" />
      ))}
      <text x={r2(labelX + 4.4)} y={6} fontSize={2.5} fill="#1a2b4c" fontWeight={500}>
        {area}
      </text>

      {/* Al mar */}
      <path d={`M${r2(west[0] - 1.2)} ${west[1]}H-13m1.5 -1.3l-1.5 1.3l1.5 1.3`} stroke="#1a2b4c" strokeWidth={0.42} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x={-13.2} y={r2(west[1] - 2.6)} fontSize={2.3} fill="#1a2b4c" fontWeight={500}>
        {t.sea}
      </text>

      <text x={r2(curb[0] + 1.2)} y={r2(curb[1] + 4)} fontSize={2} fill="#4a5670" textAnchor="middle">
        {t.street}
      </text>
      {/* Norte y escala */}
      <path d="M25.4 -1.4l1.3 3.7l-1.3 -.9l-1.3 .9z" fill="#1a2b4c" />
      <text x={25.4} y={5} fontSize={2.1} fill="#1a2b4c" textAnchor="middle">
        {t.north}
      </text>
      <path d="M-13 48.6h10m0 -.7v1.4m-10 -1.4v1.4" stroke="#1a2b4c" strokeWidth={0.25} fill="none" />
      <text x={-8} y={47.4} fontSize={1.9} fill="#4a5670" textAnchor="middle">
        {t.scale}
      </text>
    </svg>
  );
}
