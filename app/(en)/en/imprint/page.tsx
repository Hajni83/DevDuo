import LegalPageLayout from "@/components/LegalPageLayout";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/i18n/metadata";

const LOCALE = "en" as const;
const { site, legal } = getDictionary(LOCALE);
const doc = legal.imprint;

export const metadata = pageMetadata(LOCALE, "imprint", {
  title: doc.title,
  description: site.meta.imprint_description,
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