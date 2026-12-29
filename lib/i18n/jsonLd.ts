import { SITE_URL, type Locale } from "./config";
import { pathFor } from "./routes";
import { getDictionary } from "./dictionaries";
import { PHONE_E164 } from "../contact";

const absolute = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

const linkedin = [
  "https://www.linkedin.com/in/hajnalka-maro/",
  "https://www.linkedin.com/in/jozseftar/",
];

/**
 * Organization séma a főoldalra. A cég adatai megegyeznek az impresszumban és az
 * adatvédelmi tájékoztatóban szereplőkkel, az alapítók neve és szerepe pedig a
 * szótárból jön, hogy ne kelljen két helyen karbantartani.
 *
 * Ez a függvény kizárólag a szerveren fut, a visszaadott objektumból csak a
 * kész JSON string kerül a HTML-be.
 */
export function organizationJsonLd(locale: Locale) {
  const { site } = getDictionary(locale);
  const founders = site.agencies.team.members;

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "DEV DUO",
    legalName: "Tar József e.v.",
    url: absolute(pathFor("home", locale)),
    logo: `${SITE_URL}/icon.svg`,
    image: `${SITE_URL}/og-image.jpg`,
    description: site.meta.short_description,
    email: "hajnalka@devduo.eu",
    telephone: PHONE_E164,
    taxID: "91621728-1-33",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Zápolya utca 16. 1. a.",
      addressLocality: "Dunakeszi",
      postalCode: "2120",
      addressCountry: "HU",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "hajnalka@devduo.eu",
      telephone: PHONE_E164,
      availableLanguage: ["hu", "en"],
    },
    founder: founders.map((member, i) => ({
      "@type": "Person",
      name: member.name,
      jobTitle: member.role,
      sameAs: linkedin[i],
    })),
    sameAs: linkedin,
  };
}

/**
 * Morzsamenü. Csak létező, megnyitható URL-eket veszünk fel, mert a Google
 * hibásnak jelöli a nem elérhető hivatkozásokat.
 */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

/**
 * Service séma az ügynökségi oldalhoz. Szándékosan nem tartalmaz `offers`
 * mezőt: az árazás külön dokumentum, ami a megkeresés után megy ki, ezért az
 * oldalon és a strukturált adatban sem szerepel ár.
 */
export function serviceJsonLd(locale: Locale) {
  const { site } = getDictionary(locale);
  const meta = site.meta;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: meta.agencies_title,
    serviceType: meta.service_type,
    description: meta.agencies_description,
    url: absolute(pathFor("agencies", locale)),
    provider: {
      "@type": "Organization",
      name: "DEV DUO",
      legalName: "Tar József e.v.",
      url: absolute(pathFor("home", locale)),
    },
    areaServed: [
      { "@type": "Country", name: "Magyarország" },
      { "@type": "AdministrativeArea", name: "Európai Unió" },
    ],
    audience: {
      "@type": "BusinessAudience",
      audienceType: meta.service_audience,
    },
  };
}

/**
 * FAQPage séma az ügynökségi oldal GYIK-jéhez. Feltétele, hogy a kérdések és a
 * válaszok az oldalon is láthatók legyenek, ezért ugyanabból a szótárból jönnek,
 * mint a megjelenített accordion.
 */
export function faqPageJsonLd(items: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

/** A `<` escape-elése megakadályozza, hogy a JSON kitörjön a script elemből. */
export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
