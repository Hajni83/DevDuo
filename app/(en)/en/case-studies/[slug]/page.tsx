import { notFound } from "next/navigation";
import CaseStudyPage from "@/components/CaseStudyPage";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/i18n/metadata";
import { caseStudyRouteKey, caseStudySlugs, isCaseStudySlug } from "@/lib/i18n/routes";

const LOCALE = "en" as const;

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

  const { items, ...labels } = getDictionary(LOCALE).site.case_studies;

  return <CaseStudyPage slug={slug} study={items[slug]} labels={labels} />;
}
