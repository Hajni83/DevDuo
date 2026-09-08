import AgenciesPage from "@/components/AgenciesPage";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/i18n/metadata";

const LOCALE = "en" as const;
const { site } = getDictionary(LOCALE);

export const metadata = pageMetadata(LOCALE, "agencies", {
  title: site.meta.agencies_title,
  description: site.meta.agencies_description,
});

export default function Page() {
  return <AgenciesPage dictionary={site.agencies} />;
}
