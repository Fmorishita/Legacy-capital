import { Oportunidad } from "@/components/oportunidad/Oportunidad";
import { loteValle } from "@/lib/oportunidades";
import { opportunityMetadata } from "@/lib/metadata";

// Página sin enlaces desde el sitio ni sitemap: solo la ve quien tiene el link.
export const metadata = opportunityMetadata(loteValle.copy.es, loteValle.path.es, "es");

export default function Page() {
  return <Oportunidad opp={loteValle} lang="es" />;
}
