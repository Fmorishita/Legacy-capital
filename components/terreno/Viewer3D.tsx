"use client";

import { useEffect, useRef, useState } from "react";
import type { ModelViewerElement } from "@google/model-viewer";
import { ArrowLeft, Cube, Minus, Plus, X } from "@phosphor-icons/react";
import type { BuildCopy } from "@/lib/terreno/renders";

/** Realidad aumentada (ver el modelo a escala sobre el terreno). Apagada hasta probarla en un teléfono. */
const AR = false;

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & Record<string, unknown>;
    }
  }
}

function hasWebGL() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

type Status = "loading" | "ready" | "error";

/**
 * Visor del modelo 3D. El paquete (unos 290 KB comprimido) y el GLB se descargan al montarlo, es decir,
 * cuando la persona toca "Ver en 3D". En el celular el gesto vertical sigue moviendo la página; la rueda del
 * mouse tampoco se captura (se acerca con los botones o pellizcando).
 */
export function Viewer3D({ src, alt, t, onClose }: { src: string; alt: string; t: BuildCopy["viewer"]; onClose: () => void }) {
  const ref = useRef<ModelViewerElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [defined, setDefined] = useState(false);
  const [progress, setProgress] = useState(0);
  const [touched, setTouched] = useState(false);
  const [seaAt, setSeaAt] = useState<string | null>(null);
  const [env, setEnv] = useState({ fine: true, still: false, wide: true });

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    setEnv({
      fine: window.matchMedia("(pointer: fine)").matches,
      still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      wide: window.innerWidth >= 768,
    });
    if (!hasWebGL()) {
      setStatus("error");
      return;
    }
    let alive = true;
    import("@google/model-viewer").then(
      () => alive && setDefined(true),
      () => alive && setStatus("error"),
    );
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const mv = ref.current;
    if (!defined || !mv) return;
    const onLoad = () => {
      // El mar queda al poniente (-X): la etiqueta va a la orilla de ese lado y se esconde al ver el modelo por atrás
      const c = mv.getBoundingBoxCenter();
      const d = mv.getDimensions();
      setSeaAt(`${(c.x - d.x / 2).toFixed(2)} ${(c.y - d.y / 2 + 0.6).toFixed(2)} ${c.z.toFixed(2)}`);
      setStatus("ready");
    };
    const onError = () => setStatus("error");
    const onProgress = (e: Event) => setProgress((e as CustomEvent<{ totalProgress: number }>).detail.totalProgress);
    const onCamera = (e: Event) => {
      if ((e as CustomEvent<{ source: string }>).detail.source === "user-interaction") setTouched(true);
    };
    mv.addEventListener("load", onLoad);
    mv.addEventListener("error", onError);
    mv.addEventListener("progress", onProgress);
    mv.addEventListener("camera-change", onCamera);
    return () => {
      mv.removeEventListener("load", onLoad);
      mv.removeEventListener("error", onError);
      mv.removeEventListener("progress", onProgress);
      mv.removeEventListener("camera-change", onCamera);
    };
  }, [defined]);

  const zoom = (factor: number) => {
    const mv = ref.current;
    if (!mv) return;
    setTouched(true);
    mv.fieldOfView = `${Math.min(45, Math.max(9, mv.getFieldOfView() * factor)).toFixed(2)}deg`;
  };

  const round =
    "pointer-events-auto grid size-11 place-items-center rounded-full bg-navy-950/80 text-cream-100 ring-1 ring-white/15 backdrop-blur transition hover:bg-navy-800 focus-visible:outline-gold-400";

  return (
    <div
      className="absolute inset-0 z-20 bg-[linear-gradient(180deg,#a9c6dc_0%,#dfe8ea_52%,#efe7d8_100%)]"
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      {defined && status !== "error" && (
        <model-viewer
          ref={ref as React.Ref<HTMLElement>}
          src={src}
          alt={alt}
          camera-controls
          disable-pan
          disable-tap
          disable-zoom={env.fine || undefined}
          touch-action="pan-y"
          camera-target="auto 1.5m auto"
          camera-orbit={`-48deg 66deg ${env.wide ? 70 : 88}%`}
          min-camera-orbit="auto 18deg auto"
          max-camera-orbit="auto 86deg auto"
          field-of-view="28deg"
          min-field-of-view="9deg"
          max-field-of-view="45deg"
          auto-rotate={env.still ? undefined : true}
          auto-rotate-delay="2500"
          rotation-per-second="7deg"
          interaction-prompt="none"
          environment-image="neutral"
          tone-mapping="neutral"
          exposure="1.05"
          shadow-intensity="0.85"
          shadow-softness="0.75"
          loading="eager"
          ar={AR || undefined}
          ar-scale={AR ? "fixed" : undefined}
          ar-modes={AR ? "webxr scene-viewer quick-look" : undefined}
          class="block h-full w-full outline-offset-[-4px] [--poster-color:transparent] [--min-hotspot-opacity:0] [--progress-bar-color:transparent]"
        >
          {seaAt && (
            <span
              slot="hotspot-mar"
              data-position={seaAt}
              data-normal="-1 0.35 0"
              className="pointer-events-none flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-navy-950/80 px-3 py-1.5 text-xs font-medium text-cream-100"
            >
              <span className="size-1.5 rounded-full bg-gold-400" aria-hidden />
              {t.sea}
            </span>
          )}
          {AR && (
            <button slot="ar-button" type="button" className="btn btn-gold absolute bottom-4 left-4 px-4 py-3 text-sm">
              {t.ar}
            </button>
          )}
        </model-viewer>
      )}

      {status === "loading" && (
        <div className="absolute inset-0 grid place-items-center" role="status">
          <div className="grid justify-items-center gap-4 text-navy-900">
            <Cube className="size-9 animate-pulse" weight="duotone" aria-hidden />
            <p className="text-sm font-medium">{t.loading}</p>
            <span className="block h-1 w-40 overflow-hidden rounded-full bg-navy-900/15">
              <span className="block h-full origin-left bg-navy-900 transition-transform duration-300" style={{ transform: `scaleX(${Math.max(0.06, progress)})` }} />
            </span>
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="absolute inset-0 grid place-items-center p-6" role="alert">
          <div className="grid max-w-sm justify-items-center gap-5 text-center text-navy-900">
            <p className="text-lg leading-relaxed">{t.error}</p>
            <button type="button" onClick={onClose} className="btn bg-navy-900 text-cream-100">
              <ArrowLeft className="size-4" weight="bold" aria-hidden />
              {t.close}
            </button>
          </div>
        </div>
      )}

      <div className="container-x pointer-events-none absolute inset-0 flex flex-col items-end justify-between py-4 md:py-8">
        <button ref={closeRef} type="button" onClick={onClose} aria-label={t.close} className={round}>
          <X className="size-5" aria-hidden />
        </button>
        {status === "ready" && (
          <div className="grid gap-2">
            <button type="button" onClick={() => zoom(0.8)} aria-label={t.zoomIn} className={round}>
              <Plus className="size-5" aria-hidden />
            </button>
            <button type="button" onClick={() => zoom(1.25)} aria-label={t.zoomOut} className={round}>
              <Minus className="size-5" aria-hidden />
            </button>
          </div>
        )}
      </div>
      {status === "ready" && (
        <p
          aria-hidden={touched}
          className={`pointer-events-none absolute inset-x-0 bottom-6 mx-auto w-max rounded-full bg-navy-950/80 px-4 py-2 text-sm text-cream-100 transition-opacity duration-500 md:bottom-10 ${touched ? "opacity-0" : "opacity-100"}`}
        >
          {t.hint}
        </p>
      )}
    </div>
  );
}
