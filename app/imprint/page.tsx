"use client";

import { useLanguage } from "@/lib/LanguageContext";
import LegalPageLayout from "@/components/LegalPageLayout";

export default function ImprintPage() {
  const { t } = useLanguage();

  return (
    <LegalPageLayout
      title={t.imprint.title}
      lastUpdated={t.imprint.last_updated}
      sections={t.imprint.sections}
    />
  );
}
