import type { Metadata } from "next";
import { SITE_URL, type Locale } from "./config";
import { alternatesFor, pathFor, type RouteKey } from "./routes";
import { getDictionary } from "./dictionaries";

const ogLocale: Record<Locale, string> = {
  hu: "hu_HU",
  en: "en_US",
};

/** Megosztási előnézet nyelvenként, 1200x630 képpontban. */
const ogImage: Record<Locale, string> = {
  hu: "/og-image.jpg",
  en: "/og-image-en.jpg",
};

const absolute = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

/**
 * Egy útvonal nyelvi változatai hreflang alternatívaként. Az x-default a magyar
 * változatra mutat, mert az a kiszolgálás alapértelmezett nyelve.
 */
function languageAlternates(key: RouteKey) {
  const all = alternatesFor(key);
  return {
    hu: absolute(all.hu),
    en: absolute(all.en),
    "x-default": absolute(all.hu),
  };
}

/** A gyökér layoutok közös metadata-ja nyelvenként. */
export function rootMetadata(locale: Locale): Metadata {
  const { site } = getDictionary(locale);
  const meta = site.meta;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: meta.default_title,
      template: meta.title_template,
    },
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: "DEV DUO" }],
    creator: "DEV DUO",
    alternates: {
      canonical: absolute(pathFor("home", locale)),
      languages: languageAlternates("home"),
    },
    openGraph: {
      type: "website",
      locale: ogLocale[locale],
      alternateLocale: ogLocale[locale === "hu" ? "en" : "hu"],
      url: absolute(pathFor("home", locale)),
      title: meta.default_title,
      description: meta.short_description,
      siteName: "DEV DUO",
      images: [{ url: ogImage[locale], width: 1200, height: 630, alt: "DEV DUO" }],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.twitter_title,
      description: meta.short_description,
      images: [ogImage[locale]],
    },
    icons: {
      icon: "/icon.svg",
      shortcut: "/icon.svg",
      apple: "/icon.svg",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

/** Aloldalak metadata-ja: saját cím, leírás és a helyes hreflang pár. */
export function pageMetadata(
  locale: Locale,
  key: RouteKey,
  { title, description }: { title: string; description: string }
): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: absolute(pathFor(key, locale)),
      languages: languageAlternates(key),
    },
    openGraph: {
      type: "article",
      locale: ogLocale[locale],
      url: absolute(pathFor(key, locale)),
      title,
      description,
      siteName: "DEV DUO",
    },
  };
}
