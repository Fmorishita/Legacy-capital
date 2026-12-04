import { CasaSanCarlos } from "@/components/oportunidad/CasaSanCarlos";
import { casaSanCarlos } from "@/lib/i18n/casaSanCarlos";
import { opportunityMetadata } from "@/lib/metadata";

// Página sin enlaces desde el sitio ni sitemap: solo la ve quien tiene el link.
export const metadata = opportunityMetadata(casaSanCarlos.es, "/oportunidades/casa-san-carlos", "es");

export default function Page() {
  return <CasaSanCarlos t={casaSanCarlos.es} lang="es" />;
}
