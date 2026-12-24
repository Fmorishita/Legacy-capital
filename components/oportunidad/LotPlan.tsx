import type { OppCopy, OppData } from "@/lib/oportunidades/types";

/** Plano del lote a escala, con el norte arriba. El tercer lado (punto 3 a 4) es un arco. */
export function LotPlan({ plot, t, area }: { plot: NonNullable<OppData["plot"]>; t: NonNullable<OppCopy["plot"]>; area: string }) {
  const pad = 9;
  const xs = plot.points.map((p) => p[0]);
  const ys = plot.points.map((p) => p[1]);
  const w = Math.max(...xs);
  const h = Math.max(...ys);
  // SVG crece hacia abajo; el norte del plano va hacia arriba
  const pts = plot.points.map(([x, y]) => [x, h - y] as const);
  const [a, b, c, e] = pts;
  const path = `M${a} L${b} L${c} A${plot.radius} ${plot.radius} 0 0 1 ${e} Z`;
  const mid = (p: readonly [number, number], q: readonly [number, number]) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const angle = (p: readonly [number, number], q: readonly [number, number]) => (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI;
  const labels = [
    { at: mid(a, b), rot: angle(a, b), dy: -1.4 },
    { at: mid(b, c), rot: angle(b, c), dy: -1.4 },
    { at: mid(c, e), rot: angle(e, c), dy: 5.6 },
    { at: mid(e, a), rot: angle(e, a), dy: -1.4 },
  ];
  return (
    <svg viewBox={`${-pad} ${-pad} ${w + pad * 2} ${h + pad * 2}`} role="img" aria-label={t.alt} className="mx-auto h-auto max-h-[38rem] w-full">
      <path d={path} className="fill-gold-500/20 stroke-gold-500" strokeWidth={0.45} strokeLinejoin="round" />
      {plot.points.map((_, i) => (
        <circle key={i} cx={pts[i][0]} cy={pts[i][1]} r={0.7} className="fill-navy-900" />
      ))}
      {labels.map((l, i) => (
        <text key={i} transform={`translate(${l.at[0]} ${l.at[1]}) rotate(${l.rot})`} dy={l.dy} textAnchor="middle" fontSize={2} className="fill-ink font-medium">
          {plot.sides[i]}
        </text>
      ))}
      <text x={(a[0] + b[0] + c[0] + e[0]) / 4} y={h * 0.58} textAnchor="middle" fontSize={3.4} className="fill-ink font-display">
        {area}
      </text>
      <g className="fill-ink stroke-ink" strokeWidth={0.25}>
        <path d={`M${w + 4} 5 l1.3 3.6 l-1.3 -0.9 l-1.3 0.9 Z`} />
        <text x={w + 4} y={4} textAnchor="middle" fontSize={2.2} stroke="none">
          {t.north}
        </text>
        <path d={`M${-pad + 2} ${h + 7} h10 m0 -0.7 v1.4 m-10 -1.4 v1.4`} fill="none" />
        <text x={-pad + 7} y={h + 5.8} textAnchor="middle" fontSize={1.8} stroke="none">
          {t.scale}
        </text>
      </g>
    </svg>
  );
}
