import AgenciesPage from "@/components/AgenciesPage";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/i18n/metadata";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serializeJsonLd,
  serviceJsonLd,
} from "@/lib/i18n/jsonLd";
import { pathFor } from "@/lib/i18n/routes";

const LOCALE = "hu" as const;
const { site } = getDictionary(LOCALE);

export const metadata = pageMetadata(LOCALE, "agencies", {
  title: site.meta.agencies_title,
  description: site.meta.agencies_description,
});

export default function Page() {
  return (
    <>
      {/* A GYIK kérdései az oldalon is láthatók, ezért jogosultak a FAQPage sémára. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([
            breadcrumbJsonLd([
              { name: site.shell.nav.home, path: pathFor("home", LOCALE) },
              { name: site.meta.agencies_title, path: pathFor("agencies", LOCALE) },
            ]),
            serviceJsonLd(LOCALE),
            faqPageJsonLd(site.agencies.faq.items),
          ]),
        }}
      />
      <AgenciesPage dictionary={site.agencies} />
    </>
  );
}
