import { Panel, PanelLogin } from "@/components/obra/Panel";
import { obraRpc, panelOk, publicStorageConfig } from "@/lib/obra/server";
import type { DatosObra } from "@/lib/obra/types";

export const metadata = { title: "Panel de obra" };

export default async function PanelObraPage() {
  if (!(await panelOk())) return <PanelLogin />;
  const proyectos = await obraRpc<{ id: string; nombre: string }[]>("proyectos");
  const id = proyectos[0]?.id;
  const data = id ? await obraRpc<DatosObra & { acceso_token: string }>("panel", { proyecto: id }) : null;
  return <Panel data={data} storage={publicStorageConfig()} />;
}
