"use client";

import Link from "next/link";
import { Code2 } from "lucide-react";
import { useDictionary } from "@/lib/i18n/DictionaryProvider";
import { pathFor } from "@/lib/i18n/routes";

export default function Footer() {
  const { locale, shell } = useDictionary();

  const home = pathFor("home", locale);
  const anchor = (hash: string) => (home === "/" ? `/#${hash}` : `${home}#${hash}`);

  return (
    <footer className="py-20 bg-white border-t border-black/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href={home} className="flex items-center space-x-2 mb-6">
              <div className="bg-accent-primary p-1.5 rounded-lg shadow-lg shadow-accent-primary/20">
                <Code2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                Dev<span className="text-accent-primary-text">Duo</span>
              </span>
            </Link>
            <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
              {shell.footer.description}
            </p>
          </div>

          <div>
            <h3 className="text-slate-900 font-bold mb-6 text-sm uppercase tracking-widest">{shell.footer.nav_title}</h3>
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              <li><Link href={pathFor("agencies", locale)} className="text-slate-600 hover:text-accent-primary-text text-sm transition-colors">{shell.nav.agencies}</Link></li>
              <li><Link href={anchor("services")} className="text-slate-600 hover:text-accent-primary-text text-sm transition-colors">{shell.nav.services}</Link></li>
              <li><Link href={anchor("about")} className="text-slate-600 hover:text-accent-primary-text text-sm transition-colors">{shell.nav.about}</Link></li>
              <li><Link href={anchor("portfolio")} className="text-slate-600 hover:text-accent-primary-text text-sm transition-colors">{shell.nav.portfolio}</Link></li>
              <li><Link href={anchor("contact")} className="text-slate-600 hover:text-accent-primary-text text-sm transition-colors">{shell.nav.contact}</Link></li>
              <li><Link href={pathFor("privacy_policy", locale)} className="text-slate-600 hover:text-accent-primary-text text-sm transition-colors">{shell.nav.privacy_policy}</Link></li>
              <li><Link href={pathFor("terms_of_service", locale)} className="text-slate-600 hover:text-accent-primary-text text-sm transition-colors">{shell.nav.terms_of_service}</Link></li>
              <li><Link href={pathFor("imprint", locale)} className="text-slate-600 hover:text-accent-primary-text text-sm transition-colors">{shell.nav.imprint}</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-black/5 flex flex-col md:flex-row justify-center items-center gap-6 text-center">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} {shell.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
