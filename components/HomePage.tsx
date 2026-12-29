import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Calculator from "@/components/Calculator";
import Audience from "@/components/Audience";
import Example from "@/components/Example";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Background from "@/components/Background";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { HomeProvider } from "@/lib/i18n/DictionaryProvider";
import { organizationJsonLd, serializeJsonLd } from "@/lib/i18n/jsonLd";
import type { Locale } from "@/lib/i18n/config";
import type { HomeDictionary } from "@/lib/i18n/types";

/**
 * A főoldal szekcióinak sorrendje. A szótár itt lép be egyszer, és csak ezen az
 * oldalon; a többi oldal nem viszi magával a főoldal szövegeit.
 */
export default function HomePage({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: HomeDictionary;
}) {
  return (
    <HomeProvider dictionary={dictionary}>
      <main className="relative min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationJsonLd(locale)) }}
        />
        <Navbar />
        <Hero />
        <Calculator />
        <Audience />
        <Services />
        <Example />
        <Process />
        <Portfolio />
        <About />
        <Background />
        <Contact />
        <Footer />
      </main>
    </HomeProvider>
  );
}
