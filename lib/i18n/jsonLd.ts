import { SITE_URL, type Locale } from "./config";
import { pathFor } from "./routes";
import { getDictionary } from "./dictionaries";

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

/** A `<` escape-elése megakadályozza, hogy a JSON kitörjön a script elemből. */
export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
