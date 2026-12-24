"use client";

import { useId } from "react";
import { plot, plotOutline } from "@/lib/terreno/data";
import type { BuildCopy } from "@/lib/terreno/renders";
import type { Pt } from "@/lib/terreno/types";

const outline = plotOutline(24);
const [v1, , , v4] = plot.points;
const HEIGHT = Math.max(...plot.points.map((p) => p[1]));

/** Se redondea porque seno y coseno pueden variar en el último dígito entre el servidor y el navegador */
const r2 = (n: number) => Math.round(n * 100) / 100;
const path = (pts: Pt[]) => `M${pts.map((p) => `${r2(p[0])} ${r2(p[1])}`).join("L")}Z`;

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
