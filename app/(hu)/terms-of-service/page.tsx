import LegalPageLayout from "@/components/LegalPageLayout";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/i18n/metadata";

const LOCALE = "hu" as const;
const { site, legal } = getDictionary(LOCALE);
const doc = legal.terms_of_service;

export const metadata = pageMetadata(LOCALE, "terms_of_service", {
  title: doc.title,
  description: site.meta.terms_description,
});

export default function Page() {
  return (
    <LegalPageLayout
      title={doc.title}
      lastUpdated={doc.last_updated}
      sections={doc.sections}
    />
  );
}