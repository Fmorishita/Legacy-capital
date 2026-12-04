import { CasaSanCarlos } from "@/components/oportunidad/CasaSanCarlos";
import { casaSanCarlos } from "@/lib/i18n/casaSanCarlos";
import { opportunityMetadata } from "@/lib/metadata";

// Unlisted page: not linked from the site or the sitemap. Only people with the link can see it.
export const metadata = opportunityMetadata(casaSanCarlos.en, "/en/opportunities/san-carlos-home", "en");

export default function Page() {
  return <CasaSanCarlos t={casaSanCarlos.en} lang="en" />;
}
