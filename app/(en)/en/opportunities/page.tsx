import { Indice } from "@/components/oportunidad/Indice";
import { opportunityMetadata } from "@/lib/metadata";

// Índice de oportunidades: sin enlaces desde el sitio ni sitemap, solo con link.
export const metadata = opportunityMetadata(
  { meta: { title: "Hand-picked opportunities · Legacy Capital", description: "Properties hand-picked by Legacy Capital Real Estate in Ensenada and Valle de Guadalupe." } },
  "/en/opportunities",
  "en",
);

export default function Page() {
  return <Indice lang="en" />;
}
