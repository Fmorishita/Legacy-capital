import { Oportunidad } from "@/components/oportunidad/Oportunidad";
import { terrenoChapultepec } from "@/lib/oportunidades";
import { opportunityMetadata } from "@/lib/metadata";

// Página sin enlaces desde el sitio, el índice ni el sitemap: solo la ve quien tiene el link.
export const metadata = opportunityMetadata(terrenoChapultepec.copy.es, terrenoChapultepec.path.es, "es");

export default function Page() {
  return <Oportunidad opp={terrenoChapultepec} lang="es" />;
}
