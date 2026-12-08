// Acceso al portal de obra desde el servidor. Nunca importar en componentes cliente:
// usa el secreto OBRA_RPC_SECRET, que no debe llegar al navegador.
import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const PANEL_COOKIE = "lc_obra";

export class ObraError extends Error {
  constructor(public code: string) {
    super(code);
  }
}

let client: SupabaseClient | null = null;
function db() {
  if (!client) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) throw new ObraError("sin_configurar");
    client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  }
  return client;
}

/** Llama a public.obra_rpc. Los errores esperados vuelven como { error } y se lanzan como ObraError. */
export async function obraRpc<T = Record<string, unknown>>(fn: string, params: Record<string, unknown> = {}): Promise<T> {
  const secret = process.env.OBRA_RPC_SECRET;
  if (!secret) throw new ObraError("sin_configurar");
  const { data, error } = await db().rpc("obra_rpc", { payload: { ...params, fn, secret } });
  if (error) {
    console.error(`[obra] ${fn}:`, error.message);
    throw new ObraError("servidor");
  }
  if (data && typeof data === "object" && !Array.isArray(data) && "error" in data) throw new ObraError(String((data as { error: string }).error));
  return data as T;
}

/** Llave pública para que el navegador suba archivos al bucket (solo con token de subida vigente). */
export function publicStorageConfig() {
  return { url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "", key: process.env.SUPABASE_PUBLISHABLE_KEY ?? "" };
}

// Sesión del panel: cookie firmada con el secreto del servidor (sin tabla de sesiones).
function firma(exp: number) {
  return createHmac("sha256", process.env.OBRA_RPC_SECRET ?? "").update(`obra-panel:${exp}`).digest("hex");
}
export function panelCookieValue(days = 30) {
  const exp = Date.now() + days * 864e5;
  return { value: `${exp}.${firma(exp)}`, maxAge: days * 86400 };
}
export async function panelOk() {
  if (!process.env.OBRA_RPC_SECRET) return false;
  const raw = (await cookies()).get(PANEL_COOKIE)?.value ?? "";
  const [expStr, sig] = raw.split(".");
  const exp = Number(expStr);
  if (!exp || !sig || exp < Date.now()) return false;
  const a = Buffer.from(sig), b = Buffer.from(firma(exp));
  return a.length === b.length && timingSafeEqual(a, b);
}
