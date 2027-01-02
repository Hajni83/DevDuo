"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useDictionary } from "@/lib/i18n/DictionaryProvider";
import { pathFor } from "@/lib/i18n/routes";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import { Logo, container, largeButton, primaryButton } from "@/components/ui";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { locale, shell } = useDictionary();

  const home = pathFor("home", locale);
  const anchor = (hash: string) => (home === "/" ? `/#${hash}` : `${home}#${hash}`);

  const navLinks = [
    { name: shell.nav.services, href: anchor("services") },
    { name: shell.nav.portfolio, href: anchor("portfolio") },
    { name: shell.nav.about, href: anchor("about") },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 border-b transition-all duration-300 ${
        scrolled || isOpen ? "bg-background border-line py-3" : "border-transparent py-4.5"
      }`}
    >
      <div className={`${container} flex justify-between items-center gap-5`}>
        <Link href={home} className="flex items-center gap-3 min-h-11">
          <Logo />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="py-3 text-sm font-medium uppercase tracking-wider text-white hover:text-accent transition-colors"
            >
              {link.name}
            </Link>
          ))}

          <LocaleSwitcher className="flex items-center gap-1.5 py-3 text-sm font-bold text-white hover:text-accent transition-colors" />

          <Link href={anchor("contact")} className={`${primaryButton} min-h-11 px-5.5 text-sm`}>
            {shell.nav.cta}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <LocaleSwitcher
            className="min-h-11 min-w-11 grid place-items-center text-sm font-bold text-white"
            showIcon={false}
          />
          <button
            className="min-h-11 min-w-11 grid place-items-center text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            aria-label={isOpen ? shell.nav.menu_close : shell.nav.menu_open}
          >
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden"
          >
            <div className="flex flex-col px-5 sm:px-6 pt-4 pb-6 gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="py-3 font-bold uppercase tracking-wider text-white"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href={anchor("contact")}
                className={`${primaryButton} ${largeButton} mt-2`}
                onClick={() => setIsOpen(false)}
              >
                {shell.nav.cta}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
