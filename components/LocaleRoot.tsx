import { Inter } from "next/font/google";
import { DictionaryProvider } from "@/lib/i18n/DictionaryProvider";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { htmlLang, type Locale } from "@/lib/i18n/config";

// A latin-ext alkészlet nélkül az ő és ű karakterek rendszerbetűtípusra esnének vissza.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

/**
 * Közös gyökérváz mindkét nyelvhez. A `<html>` és `<body>` elemeket minden
 * gyökér layoutnak magának kell megadnia, ezért a két layout ezt a komponenst
 * rendereli, csak a nyelvet átadva.
 */
export default function LocaleRoot({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const { site } = getDictionary(locale);

  return (
    <html lang={htmlLang[locale]} suppressHydrationWarning>
      <body suppressHydrationWarning className={`${inter.variable} font-sans antialiased`}>
        <DictionaryProvider locale={locale} shell={site.shell}>
          {children}
        </DictionaryProvider>
      </body>
    </html>
  );
}
