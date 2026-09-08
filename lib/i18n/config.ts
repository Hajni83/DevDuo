export const locales = ["hu", "en"] as const;

export type Locale = (typeof locales)[number];

/** A magyar az alapértelmezett nyelv, ezért prefix nélkül, a gyökéren szolgáljuk ki. */
export const defaultLocale: Locale = "hu";

/** A `<html lang>` attribútum értéke nyelvenként. */
export const htmlLang: Record<Locale, string> = {
  hu: "hu",
  en: "en",
};

/** A nyelvváltó gombon megjelenő rövid kód. */
export const localeLabel: Record<Locale, string> = {
  hu: "HU",
  en: "EN",
};

/** Az a nyelv, amelyre az adott nyelvről a váltó vezet. */
export const otherLocale: Record<Locale, Locale> = {
  hu: "en",
  en: "hu",
};

export const SITE_URL = "https://devduo.eu";
