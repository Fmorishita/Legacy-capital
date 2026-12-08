"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { ObraError, PANEL_COOKIE, obraRpc, panelCookieValue, panelOk } from "@/lib/obra/server";

export type Res<T = undefined> = { ok: true; data?: T } | { ok: false; error: string };

const MSG: Record<string, string> = {
  codigo: "Código incorrecto.",
  token: "La sesión de subida venció. Vuelve a intentarlo.",
  sin_sesion: "Tu sesión terminó. Vuelve a entrar.",
  sin_configurar: "Falta configurar el servidor (OBRA_RPC_SECRET).",
  datos: "Revisa los datos del formulario.",
};
const fail = (e: unknown): { ok: false; error: string } => ({
  ok: false,
  error: (e instanceof ObraError && MSG[e.code]) || "No se pudo guardar. Intenta de nuevo.",
});

async function guard() {
  if (!(await panelOk())) throw new ObraError("sin_sesion");
}

let intentos: { t: number; n: number } = { t: 0, n: 0 };
export async function entrar(codigo: string): Promise<Res> {
  const now = Date.now();
  if (now - intentos.t > 15 * 60e3) intentos = { t: now, n: 0 };
  if (++intentos.n > 20) return { ok: false, error: "Demasiados intentos. Espera unos minutos." };
  try {
    await obraRpc("login", { codigo: String(codigo).trim().slice(0, 40) });
    const c = panelCookieValue();
    (await cookies()).set(PANEL_COOKIE, c.value, { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: c.maxAge });
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function salir() {
  (await cookies()).delete(PANEL_COOKIE);
}

export async function tokenSubida(): Promise<Res<string>> {
  try {
    await guard();
    const r = await obraRpc<{ token: string }>("token_subida");
    return { ok: true, data: r.token };
  } catch (e) {
    return fail(e);
  }
}

const etapaSchema = z.object({ proyecto: z.string().min(1).max(60), etapa: z.number().int().min(1).max(30), pct: z.number().int().min(0).max(100) });
export async function guardarEtapa(input: z.infer<typeof etapaSchema>): Promise<Res> {
  try {
    await guard();
    const v = etapaSchema.safeParse(input);
    if (!v.success) throw new ObraError("datos");
    await obraRpc("set_etapa", v.data);
    revalidatePath("/obra");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

const avanceSchema = z.object({
  proyecto: z.string().min(1).max(60),
  etapa: z.number().int().min(1).max(30),
  titulo: z.string().trim().min(3).max(140),
  texto: z.string().trim().max(1200),
  fecha: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  publicado: z.boolean(),
  autor: z.string().trim().max(80),
  token: z.string().regex(/^[a-f0-9]{36}$/),
  media: z.array(z.object({ tipo: z.enum(["foto", "video"]), ruta: z.string().max(200) })).max(30),
});
export async function crearAvance(input: z.infer<typeof avanceSchema>): Promise<Res> {
  try {
    await guard();
    const v = avanceSchema.safeParse(input);
    if (!v.success) throw new ObraError("datos");
    await obraRpc("crear_avance", v.data);
    revalidatePath("/obra");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function publicar(id: string, publicado: boolean): Promise<Res> {
  try {
    await guard();
    if (!z.string().uuid().safeParse(id).success) throw new ObraError("datos");
    await obraRpc("publicar", { id, publicado });
    revalidatePath("/obra");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function borrar(id: string): Promise<Res> {
  try {
    await guard();
    if (!z.string().uuid().safeParse(id).success) throw new ObraError("datos");
    await obraRpc("borrar", { id });
    revalidatePath("/obra");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}
