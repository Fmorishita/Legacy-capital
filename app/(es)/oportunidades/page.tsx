import { Indice } from "@/components/oportunidad/Indice";
import { opportunityMetadata } from "@/lib/metadata";

// Índice de oportunidades: sin enlaces desde el sitio ni sitemap, solo con link.
export const metadata = opportunityMetadata(
  { meta: { title: "Oportunidades seleccionadas · Legacy Capital", description: "Propiedades seleccionadas por Legacy Capital Real Estate en Ensenada y Valle de Guadalupe." } },
  "/oportunidades",
  "es",
);

export default function Page() {
  return <Indice lang="es" />;
}
