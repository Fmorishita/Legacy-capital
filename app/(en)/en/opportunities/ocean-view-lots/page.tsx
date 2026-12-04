import { Oportunidad } from "@/components/oportunidad/Oportunidad";
import { terrenosVistaMar } from "@/lib/oportunidades";
import { opportunityMetadata } from "@/lib/metadata";

// Página sin enlaces desde el sitio ni sitemap: solo la ve quien tiene el link.
export const metadata = opportunityMetadata(terrenosVistaMar.copy.en, terrenosVistaMar.path.en, "en");

export default function Page() {
  return <Oportunidad opp={terrenosVistaMar} lang="en" />;
}
