import { notFound } from "next/navigation";
import CaseStudyPage from "@/components/CaseStudyPage";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/i18n/metadata";
import { caseStudyRouteKey, caseStudySlugs, isCaseStudySlug, pathFor } from "@/lib/i18n/routes";
import { breadcrumbJsonLd, serializeJsonLd } from "@/lib/i18n/jsonLd";

const LOCALE = "hu" as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isCaseStudySlug(slug)) return {};

  const study = getDictionary(LOCALE).site.case_studies.items[slug];

  return pageMetadata(LOCALE, caseStudyRouteKey[slug], {
    title: study.title,
    description: study.summary,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isCaseStudySlug(slug)) notFound();

  const { site } = getDictionary(LOCALE);
  const { items, ...labels } = site.case_studies;
  const study = items[slug];

  // Két szint, mert nincs önálló referencia-gyűjtőoldal; a Google hibásnak
  // jelölné a nem létező köztes URL-t.
  const breadcrumb = breadcrumbJsonLd([
    { name: site.shell.nav.home, path: pathFor("home", LOCALE) },
    { name: study.title, path: pathFor(caseStudyRouteKey[slug], LOCALE) },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }}
      />
      <CaseStudyPage slug={slug} study={study} labels={labels} />
    </>
  );
}
