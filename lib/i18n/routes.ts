import type { Locale } from "./config";

/**
 * Nyelvenként eltérő útvonalnevek. A magyar oldal prefix nélkül él a gyökéren,
 * így a meglévő, már indexelt URL-ek változatlanok maradnak.
 *
 * Új oldal felvételekor ide is fel kell venni, különben a nyelvváltó nem találja
 * meg a párját, és a sitemap sem tartalmazza.
 */
export const routes = {
  home: { hu: "/", en: "/en" },
  agencies: { hu: "/ugynoksegeknek", en: "/en/for-agencies" },
  case_study_dikorn: {
    hu: "/referenciak/dikorn",
    en: "/en/case-studies/dikorn",
  },
  case_study_vibe_vaults: {
    hu: "/referenciak/vibe-vaults",
    en: "/en/case-studies/vibe-vaults",
  },
  case_study_tar_engineering: {
    hu: "/referenciak/tar-engineering",
    en: "/en/case-studies/tar-engineering",
  },
  privacy_policy: { hu: "/privacy-policy", en: "/en/privacy-policy" },
  terms_of_service: { hu: "/terms-of-service", en: "/en/terms-of-service" },
  imprint: { hu: "/imprint", en: "/en/imprint" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;

/** A case study oldalak slugja mindkét nyelven azonos, csak a szülő szegmens tér el. */
export const caseStudySlugs = ["dikorn", "vibe-vaults", "tar-engineering"] as const;

export type CaseStudySlug = (typeof caseStudySlugs)[number];

export const caseStudyRouteKey = {
  dikorn: "case_study_dikorn",
  "vibe-vaults": "case_study_vibe_vaults",
  "tar-engineering": "case_study_tar_engineering",
} as const satisfies Record<CaseStudySlug, RouteKey>;

export function isCaseStudySlug(value: string): value is CaseStudySlug {
  return (caseStudySlugs as readonly string[]).includes(value);
}

export function pathFor(key: RouteKey, locale: Locale): string {
  return routes[key][locale];
}

/** Egy útvonal minden nyelvi változata, hreflang és sitemap generálásához. */
export function alternatesFor(key: RouteKey): Record<Locale, string> {
  return routes[key];
}

/**
 * Az aktuális útvonal megfelelője a másik nyelven. Ha az útvonal nem szerepel a
 * táblában (például egy jövőbeli dinamikus oldal), a prefix hozzáadására vagy
 * levágására esik vissza, hogy a váltó soha ne dobja a főoldalra a felhasználót.
 */
export function switchLocalePath(pathname: string, target: Locale): string {
  const normalized = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;

  const pair = Object.values(routes).find(
    (entry) => entry.hu === normalized || entry.en === normalized
  );
  if (pair) return pair[target];

  if (target === "en") {
    return normalized === "/" ? "/en" : `/en${normalized}`;
  }
  return normalized.replace(/^\/en/, "") || "/";
}
