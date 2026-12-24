"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { plot, plotOutline, terreno } from "@/lib/terreno/data";
import type { TerrenoCopy } from "@/lib/terreno/copy";
import type { Pt } from "@/lib/terreno/types";

const outline = plotOutline(24);
const H = Math.max(...plot.points.map((p) => p[1]));
/** SVG crece hacia abajo; el norte del plano va hacia arriba */
const flip = ([x, y]: Pt): Pt => [Math.round(x * 100) / 100, Math.round((H - y) * 100) / 100];
const pts = outline.map(flip);
const [a, b, c, d] = plot.points.map(flip);
const lot = `M${pts.map((p) => p.join(" ")).join("L")}Z`;

/** Texto centrado sobre un lado, girado con él y separado `off` metros hacia afuera */
function Side({ from, to, off, children, className = "", size = 1.9 }: { from: Pt; to: Pt; off: number; children: React.ReactNode; className?: string; size?: number }) {
  const deg = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
  return (
    <text
      transform={`translate(${((from[0] + to[0]) / 2).toFixed(2)} ${((from[1] + to[1]) / 2).toFixed(2)}) rotate(${deg.toFixed(2)})`}
      dy={off}
      textAnchor="middle"
      fontSize={size}
      className={className}
    >
      {children}
    </text>
  );
}

/** Plano del lote a escala, con el lado del mar resaltado. Se dibuja al entrar en pantalla. */
export function LotDrawing({ t, className = "" }: { t: TerrenoCopy["lot"]; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();
  const on = seen || Boolean(reduce);
  const ease = [0.16, 1, 0.3, 1] as const;
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0 },
    animate: { opacity: on ? 1 : 0 },
    transition: { duration: 0.8, delay: reduce ? 0 : delay },
  });

  return (
    <svg ref={ref} viewBox="-19 -5 50 58" role="img" aria-label={t.alt} className={`block h-auto w-full ${className}`}>
      <defs>
        <linearGradient id="lote-mar" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#2b5a7d" stopOpacity="0.55" />
          <stop offset="1" stopColor="#2b5a7d" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lote-velo" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="lote-mascara">
          <rect x="-19" y="-5" width="16" height="58" fill="url(#lote-velo)" />
        </mask>
        <pattern id="lote-olas" width="5" height="2.6" patternUnits="userSpaceOnUse">
          <path d="M0 1.3q1.25 -.9 2.5 0t2.5 0" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="0.13" />
        </pattern>
      </defs>

      <rect x="-19" y="-5" width="16" height="58" fill="url(#lote-mar)" />
      <rect x="-19" y="-5" width="16" height="58" fill="url(#lote-olas)" mask="url(#lote-mascara)" />

      <motion.path d={lot} className="fill-gold-500" initial={reduce ? false : { fillOpacity: 0 }} animate={{ fillOpacity: on ? 0.22 : 0 }} transition={{ duration: 1, delay: 0.9 }} />
      <motion.path
        d={lot}
        fill="none"
        className="stroke-gold-500"
        strokeWidth={0.32}
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: on ? 1 : 0 }}
        transition={{ duration: 1.6, ease }}
      />
      {/* El lado del mar */}
      <motion.path
        d={`M${d.join(" ")}L${a.join(" ")}`}
        fill="none"
        className="stroke-gold-400"
        strokeWidth={0.95}
        strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: on ? 1 : 0 }}
        transition={{ duration: 1, delay: 1.1, ease }}
      />
      {[0.2, 0.5, 0.8].map((f, i) => {
        const x = d[0] + (a[0] - d[0]) * f;
        const y = d[1] + (a[1] - d[1]) * f;
        return (
          <motion.path
            key={f}
            d={`M${(x - 4.4).toFixed(2)} ${y.toFixed(2)}h-5.6m1.5 -1.25l-1.5 1.25l1.5 1.25`}
            fill="none"
            className="stroke-gold-300"
            strokeWidth={0.36}
            strokeLinecap="round"
            strokeLinejoin="round"
            {...fade(1.5 + i * 0.12)}
          />
        );
      })}

      <g className="fill-current">
        <Side from={d} to={a} off={-1.5} size={2.05} className="font-medium">
          {t.seaSide}
        </Side>
        <Side from={a} to={b} off={-1.3}>
          {plot.sides[0]} m
        </Side>
        <Side from={b} to={c} off={-1.3}>
          {plot.sides[1]} m
        </Side>
        <Side from={d} to={c} off={6.3}>
          {plot.sides[2]} m
        </Side>
        <text x={25.4} y={44.4} fontSize={1.9} textAnchor="middle" fillOpacity={0.7}>
          {t.street}
        </text>
        <text x={(a[0] + b[0] + c[0] + d[0]) / 4 + 0.6} y={H * 0.56} textAnchor="middle" fontSize={3.9} className="font-display">
          {terreno.m2} m²
        </text>
        <text x={-17.2} y={-1.6} fontSize={2.05} className="font-medium">
          {t.sea}
        </text>
        {/* Norte y escala */}
        <path d="M27.4 -3l1.3 3.7l-1.3 -.9l-1.3 .9z" />
        <text x={27.4} y={3.4} fontSize={2} textAnchor="middle">
          {t.north}
        </text>
        <text x={23.7} y={49.6} fontSize={1.7} textAnchor="middle" fillOpacity={0.7}>
          {t.scale}
        </text>
      </g>
      <path d="M18.7 50.8h10m0 -.7v1.4m-10 -1.4v1.4" stroke="currentColor" strokeOpacity={0.7} strokeWidth={0.22} fill="none" />
    </svg>
  );
}
