import { notFound } from "next/navigation";
import { Portal } from "@/components/obra/Portal";
import { ObraError, obraRpc } from "@/lib/obra/server";
import type { DatosObra } from "@/lib/obra/types";
import { programa } from "@/lib/obra/programas";
import type { Metadata } from "next";


export async function generateMetadata({ params }: { params: Promise<{ token: string }> }): Promise<Metadata> {
  const { token } = await params;
  if (!/^[a-f0-9]{16,64}$/.test(token)) return {};
  try {
    const d = await obraRpc<DatosObra>("portal", { token });
    return { title: programa(d.programa).titulo };
  } catch {
    return { title: "Avance de tu casa" };
  }
}

export default async function MiInversionPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!/^[a-f0-9]{16,64}$/.test(token)) notFound();
  let data: DatosObra;
  try {
    data = await obraRpc<DatosObra>("portal", { token });
  } catch (e) {
    if (e instanceof ObraError && e.code === "no_existe") notFound();
    throw e;
  }
  return <Portal data={data} />;
}
