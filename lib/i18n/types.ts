import { huSite } from "./hu/site";

/**
 * A magyar szótár a szerkezet egyetlen forrása. Az angol szótár ezt a típust
 * kapja, így fordítási hibát kapunk, ha bármelyik nyelvből kimarad egy kulcs.
 */
export type SiteDictionary = typeof huSite;

/** Minden oldalon kell: a fejléc és a lábléc szövegei. */
export type ShellDictionary = SiteDictionary["shell"];

/** Csak a főoldalnak kell. */
export type HomeDictionary = SiteDictionary["home"];

/** Csak az ügynökségi oldalnak kell. */
export type AgenciesDictionary = SiteDictionary["agencies"];

export type CaseStudiesDictionary = SiteDictionary["case_studies"];

export type CaseStudyContent =
  CaseStudiesDictionary["items"][keyof CaseStudiesDictionary["items"]];

export type LegalSection = {
  title: string;
  content?: string[];
  /** A felsorolás a bekezdések után jelenik meg. */
  list?: string[];
  /** Záró bekezdés a felsorolás alatt, például kivételek megfogalmazására. */
  note?: string;
};

export type LegalDocument = {
  title: string;
  last_updated: string;
  sections: LegalSection[];
};

export type LegalDictionary = {
  imprint: LegalDocument;
  terms_of_service: LegalDocument;
  privacy_policy: LegalDocument;
};

export type Dictionary = {
  site: SiteDictionary;
  legal: LegalDictionary;
};
