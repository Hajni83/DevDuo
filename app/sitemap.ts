import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/i18n/config";
import { alternatesFor, routes, type RouteKey } from "@/lib/i18n/routes";

const absolute = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

const priorities: Record<RouteKey, number> = {
  home: 1,
  agencies: 0.9,
  case_study_dikorn: 0.7,
  case_study_vibe_vaults: 0.7,
  case_study_tar_engineering: 0.7,
  privacy_policy: 0.5,
  terms_of_service: 0.5,
  imprint: 0.3,
};

const changeFrequency: Record<RouteKey, "monthly" | "yearly"> = {
  home: "monthly",
  agencies: "monthly",
  case_study_dikorn: "yearly",
  case_study_vibe_vaults: "yearly",
  case_study_tar_engineering: "yearly",
  privacy_policy: "yearly",
  terms_of_service: "yearly",
  imprint: "yearly",
};

/**
 * Minden útvonal mindkét nyelven szerepel, és a bejegyzések egymásra hivatkoznak
 * hreflang alternatívaként, hogy a keresők a nyelvi párokat összekapcsolják.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return (Object.keys(routes) as RouteKey[]).flatMap((key) => {
    const all = alternatesFor(key);
    const languages = {
      hu: absolute(all.hu),
      en: absolute(all.en),
    };

    return (Object.keys(all) as (keyof typeof all)[]).map((locale) => ({
      url: absolute(all[locale]),
      lastModified,
      changeFrequency: changeFrequency[key],
      priority: priorities[key],
      alternates: { languages },
    }));
  });
}
