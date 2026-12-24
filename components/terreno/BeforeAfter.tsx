"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, useInView, useMotionValue, useReducedMotion } from "motion/react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import type { BuildCopy } from "@/lib/terreno/renders";

const clamp = (n: number) => Math.min(100, Math.max(0, n));

/**
 * Foto de hoy y render con el mismo encuadre: se arrastra la línea para comparar. En el celular el gesto
 * vertical sigue moviendo la página, y con teclado se usa como un control deslizante normal.
 */
export function BeforeAfter({
  before,
  after,
  position = "50% 58%",
  alt,
  illustrative,
  t,
  className = "",
}: {
  before: string;
  after: string;
  /** object-position compartido por las dos imágenes */
  position?: string;
  alt: string;
  illustrative: string;
  t: BuildCopy["compare"];
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const demo = useRef<{ stop: () => void } | null>(null);
  const [x, setX] = useState(50);
  const sway = useMotionValue(50);
  const inView = useInView(box, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();

  // Un vaivén al entrar en pantalla muestra que la línea se mueve
  useEffect(() => {
    if (!inView || reduce) return;
    demo.current = animate(sway, [50, 32, 64, 50], { duration: 2.2, ease: "easeInOut", onUpdate: setX });
    return () => demo.current?.stop();
  }, [inView, reduce, sway]);

  const move = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (r) setX(clamp(((clientX - r.left) / r.width) * 100));
  };

  return (
    <div
      ref={box}
      className={`relative cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-[22px] bg-navy-900 ${className}`}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        demo.current?.stop();
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        // Con el dedo se espera a que arrastre: un toque para seguir bajando no mueve la línea
        if (e.pointerType === "mouse") move(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && move(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <Image src={before} alt="" fill quality={75} sizes="(min-width: 1024px) 52vw, 100vw" draggable={false} className="object-cover" style={{ objectPosition: position }} />
      <Image
        src={after}
        alt={alt}
        fill
        quality={75}
        sizes="(min-width: 1024px) 52vw, 100vw"
        draggable={false}
        className="object-cover"
        style={{ objectPosition: position, clipPath: `inset(0 0 0 ${x}%)` }}
      />
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(x)}
        onChange={(e) => {
          demo.current?.stop();
          setX(Number(e.target.value));
        }}
        aria-label={t.control}
        aria-valuetext={t.value.replace("{n}", String(Math.round(x)))}
        className="peer sr-only"
      />
      <span aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-cream-100 shadow-[0_0_18px_rgb(0_0_0/0.45)]" style={{ left: `${x}%` }} />
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream-100 text-navy-900 shadow-[0_10px_30px_-8px_rgb(0_0_0/0.6)] ring-gold-400 peer-focus-visible:ring-4"
        style={{ left: `${x}%` }}
      >
        <CaretLeft className="size-5" weight="bold" />
        <CaretRight className="size-5" weight="bold" />
      </span>
      <span className={`pointer-events-none absolute left-4 top-4 rounded-full bg-navy-950/80 px-3.5 py-1.5 text-sm font-medium text-cream-100 transition-opacity duration-300 ${x < 16 ? "opacity-0" : ""}`}>
        {t.before}
      </span>
      <span className={`pointer-events-none absolute right-4 top-4 rounded-full bg-gold-500 px-3.5 py-1.5 text-sm font-semibold text-navy-950 transition-opacity duration-300 ${x > 80 ? "opacity-0" : ""}`}>
        {t.after}
      </span>
      <span className={`pointer-events-none absolute bottom-4 right-4 rounded-full bg-navy-950/75 px-3 py-1.5 text-xs text-cream-100 transition-opacity duration-300 ${x > 80 ? "opacity-0" : ""}`}>{illustrative}</span>
    </div>
  );
}
