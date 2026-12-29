"use client";

import Link from "next/link";
import { useDictionary } from "@/lib/i18n/DictionaryProvider";
import { pathFor } from "@/lib/i18n/routes";
import { Logo, container } from "@/components/ui";

export default function Footer() {
  const { locale, shell } = useDictionary();

  const home = pathFor("home", locale);
  const anchor = (hash: string) => (home === "/" ? `/#${hash}` : `${home}#${hash}`);

  return (
    <footer className="pt-16 pb-10 border-t border-line">
      <div className={container}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href={home} className="inline-flex items-center gap-3 mb-5">
              <Logo />
            </Link>
            <p className="text-muted text-sm max-w-xs leading-relaxed">
              {shell.footer.description}
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">{shell.footer.nav_title}</h3>
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              <li><Link href={pathFor("agencies", locale)} className="text-neutral-300 hover:text-accent text-sm transition-colors">{shell.nav.agencies}</Link></li>
              <li><Link href={anchor("services")} className="text-neutral-300 hover:text-accent text-sm transition-colors">{shell.nav.services}</Link></li>
              <li><Link href={anchor("about")} className="text-neutral-300 hover:text-accent text-sm transition-colors">{shell.nav.about}</Link></li>
              <li><Link href={anchor("portfolio")} className="text-neutral-300 hover:text-accent text-sm transition-colors">{shell.nav.portfolio}</Link></li>
              <li><Link href={anchor("contact")} className="text-neutral-300 hover:text-accent text-sm transition-colors">{shell.nav.contact}</Link></li>
              <li><Link href={pathFor("privacy_policy", locale)} className="text-neutral-300 hover:text-accent text-sm transition-colors">{shell.nav.privacy_policy}</Link></li>
              <li><Link href={pathFor("terms_of_service", locale)} className="text-neutral-300 hover:text-accent text-sm transition-colors">{shell.nav.terms_of_service}</Link></li>
              <li><Link href={pathFor("imprint", locale)} className="text-neutral-300 hover:text-accent text-sm transition-colors">{shell.nav.imprint}</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-line flex flex-col md:flex-row justify-center items-center gap-6 text-center">
          <p className="text-muted text-sm">
            © {new Date().getFullYear()} {shell.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
