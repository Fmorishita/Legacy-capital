import { Terreno } from "@/components/terreno/Terreno";
import { opportunityMetadata } from "@/lib/metadata";
import { copy } from "@/lib/terreno/copy";
import { terreno } from "@/lib/terreno/data";

// Página sin enlaces desde el sitio, el índice ni el sitemap: solo la ve quien tiene el link.
export const metadata = opportunityMetadata(copy.es, terreno.path.es, "es");

export default function Page() {
  return <Terreno lang="es" />;
}
