"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { useDictionary } from "@/lib/i18n/DictionaryProvider";
import { localeLabel, otherLocale } from "@/lib/i18n/config";
import { switchLocalePath } from "@/lib/i18n/routes";

/**
 * A váltó az aktuális útvonal másik nyelvű párjára visz, nem a főoldalra.
 * A gomb felirata a jelenlegi nyelvet mutatja, a művelet irányát az aria-label
 * mondja ki a képernyőolvasóknak.
 */
export default function LocaleSwitcher({
  className,
  showIcon = true,
}: {
  className?: string;
  showIcon?: boolean;
}) {
  const { locale, shell } = useDictionary();
  const pathname = usePathname();
  const target = otherLocale[locale];

  return (
    <Link
      href={switchLocalePath(pathname ?? "/", target)}
      hrefLang={target}
      aria-label={shell.nav.language_switch}
      className={className}
    >
      {showIcon && <Globe className="w-4 h-4" aria-hidden="true" />}
      <span>{localeLabel[locale]}</span>
    </Link>
  );
}
