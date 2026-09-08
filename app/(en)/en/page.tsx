import HomePage from "@/components/HomePage";
import { getDictionary } from "@/lib/i18n/dictionaries";

const LOCALE = "en" as const;

export default function Page() {
  return <HomePage locale={LOCALE} dictionary={getDictionary(LOCALE).site.home} />;
}