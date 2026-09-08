import type { Locale } from "./config";
import type { Dictionary } from "./types";
import { huSite } from "./hu/site";
import { huLegal } from "./hu/legal";
import { enSite } from "./en/site";
import { enLegal } from "./en/legal";

/**
 * Minden oldal statikusan előre generálódik, ezért a szótárakat egyszerű
 * importtal töltjük be, dinamikus import nélkül.
 */
const dictionaries: Record<Locale, Dictionary> = {
  hu: { site: huSite, legal: huLegal },
  en: { site: enSite, legal: enLegal },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
