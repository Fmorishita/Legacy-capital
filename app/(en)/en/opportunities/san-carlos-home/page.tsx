import { Oportunidad } from "@/components/oportunidad/Oportunidad";
import { casaSanCarlos } from "@/lib/oportunidades";
import { opportunityMetadata } from "@/lib/metadata";

// Página sin enlaces desde el sitio ni sitemap: solo la ve quien tiene el link.
export const metadata = opportunityMetadata(casaSanCarlos.copy.en, casaSanCarlos.path.en, "en");

export default function Page() {
  return <Oportunidad opp={casaSanCarlos} lang="en" />;
}
