"use client";

import { useEffect, useState } from "react";
import { VisitButton, WaButton } from "@/components/oportunidad/client";

/** Barra superior de escritorio: aparece al pasar la portada y se quita al llegar al formulario. */
export function StickyBar({ text, visit, whatsapp, title, message, label }: { text: string; visit: string; whatsapp: string; title: string; message: string; label: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const update = () => {
      const form = document.getElementById("visita")?.getBoundingClientRect();
      setOn(window.scrollY > window.innerHeight * 0.9 && !(form && form.top < window.innerHeight * 0.6));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <div
      role="region"
      aria-label={label}
      inert={!on}
      className={`on-dark fixed inset-x-0 top-0 z-[65] hidden border-b border-cream-100/12 bg-navy-950/92 text-cream-100 backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] lg:block ${on ? "translate-y-0" : "-translate-y-full"}`}
    >
      <div className="container-x flex items-center justify-between gap-6 py-3">
        <p className="font-medium text-cream-100/90">{text}</p>
        <div className="flex shrink-0 gap-2.5">
          <WaButton label={whatsapp} message={message} origin="barra" className="btn btn-glass px-4 py-2.5 text-sm" />
          <VisitButton label={visit} title={title} origin="barra" className="btn btn-gold px-4 py-2.5 text-sm" />
        </div>
      </div>
    </div>
  );
}
