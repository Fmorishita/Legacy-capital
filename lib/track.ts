import { track } from "@vercel/analytics";

type Fbq = (...args: unknown[]) => void;
type Gtag = (...args: unknown[]) => void;

/** Id único por envío: el mismo valor viaja al píxel (eventID) y a la API de conversiones (event_id) para que Meta cuente un solo Lead. */
export function newEventId() {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
  }
}

/** Cookies _fbp/_fbc que el píxel crea en el navegador; mejoran la coincidencia del evento del servidor. */
export function readMetaCookies(): { fbp?: string; fbc?: string } {
  try {
    const get = (n: string) => document.cookie.match(new RegExp(`(?:^|; )${n}=([^;]+)`))?.[1];
    return { fbp: get("_fbp"), fbc: get("_fbc") };
  } catch {
    return {};
  }
}

export function trackEvent(
  name: string,
  props: Record<string, string | number | undefined> = {},
  opts: { eventId?: string } = {},
) {
  const clean = Object.fromEntries(Object.entries(props).filter(([, v]) => v !== undefined)) as Record<
    string,
    string | number
  >;
  try {
    track(name, clean);
  } catch {
    /* noop */
  }
  const w = window as unknown as { fbq?: Fbq; gtag?: Gtag; dataLayer?: unknown[]; clarity?: Fbq };
  w.dataLayer?.push({ event: name, ...clean });
  // Clarity: permite filtrar mapas de calor y grabaciones por quien dejó sus datos o completó el formulario
  try {
    w.clarity?.("event", name);
  } catch {
    /* noop */
  }
  if (name === "lead") {
    w.fbq?.(
      "track",
      "Lead",
      { content_name: clean.origin, content_category: clean.interest },
      opts.eventId ? { eventID: opts.eventId } : undefined,
    );
    w.gtag?.("event", "generate_lead", clean);
  } else if (name === "lead_complete") {
    w.fbq?.("trackCustom", "LeadCompleto", { content_name: clean.origin, use: clean.use, timeline: clean.timeline, payment: clean.payment });
    w.gtag?.("event", name, clean);
  } else if (name === "lead_step2") {
    // Solo cuenta como cita si eligió cómo visitar (el paso 2 también aparece solo con interés o mensaje)
    if (clean.visit) {
      w.fbq?.("track", "Schedule", { content_name: clean.origin, content_category: clean.interest });
    }
    w.gtag?.("event", name, clean);
  } else if (name === "vsl_progress") {
    // El 50 % del VSL con sonido alimenta el público de retargeting en Meta
    if (clean.pct === 50) w.fbq?.("track", "ViewContent", { content_name: `vsl_50_${clean.persona}`, content_category: "vsl" });
    w.gtag?.("event", name, clean);
  } else if (name === "whatsapp_click" || name === "phone_click") {
    const channel = name === "whatsapp_click" ? "whatsapp" : "phone";
    w.fbq?.("track", "Contact", { content_name: clean.origin, content_category: channel });
    w.gtag?.("event", name === "whatsapp_click" ? "contact_whatsapp" : "contact_phone", clean);
  } else {
    w.gtag?.("event", name, clean);
  }
}
