"use client";

import { createContext, useContext } from "react";
import type { Locale } from "./config";
import type { HomeDictionary, ShellDictionary } from "./types";

type ShellValue = {
  locale: Locale;
  shell: ShellDictionary;
};

const ShellContext = createContext<ShellValue | null>(null);
const HomeContext = createContext<HomeDictionary | null>(null);

/**
 * A nyelvet az URL határozza meg, ezért itt nincs állapot és nincs böngészőbeli
 * tárolás. A gyökér layout csak a fejléc és a lábléc szövegeit adja le, mert
 * ezekre minden oldalon szükség van. Az oldalspecifikus tartalom nem ide kerül,
 * különben minden oldal magával vinné az összes többi oldal szövegét.
 */
export function DictionaryProvider({
  locale,
  shell,
  children,
}: {
  locale: Locale;
  shell: ShellDictionary;
  children: React.ReactNode;
}) {
  return (
    <ShellContext.Provider value={{ locale, shell }}>{children}</ShellContext.Provider>
  );
}

export function useDictionary(): ShellValue {
  const context = useContext(ShellContext);
  if (!context) {
    throw new Error("useDictionary csak DictionaryProvider-en belül használható");
  }
  return context;
}

/** A főoldal szekciói ezen keresztül kapják a szövegeiket, egyetlen példányban. */
export function HomeProvider({
  dictionary,
  children,
}: {
  dictionary: HomeDictionary;
  children: React.ReactNode;
}) {
  return <HomeContext.Provider value={dictionary}>{children}</HomeContext.Provider>;
}

export function useHome(): HomeDictionary {
  const context = useContext(HomeContext);
  if (!context) {
    throw new Error("useHome csak HomeProvider-en belül használható");
  }
  return context;
}
