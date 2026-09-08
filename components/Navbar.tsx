"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Code2 } from "lucide-react";
import { useDictionary } from "@/lib/i18n/DictionaryProvider";
import { pathFor } from "@/lib/i18n/routes";
import LocaleSwitcher from "@/components/LocaleSwitcher";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { locale, shell } = useDictionary();

  const home = pathFor("home", locale);
  const anchor = (hash: string) => (home === "/" ? `/#${hash}` : `${home}#${hash}`);

  const navLinks = [
    { name: shell.nav.agencies, href: pathFor("agencies", locale) },
    { name: shell.nav.services, href: anchor("services") },
    { name: shell.nav.about, href: anchor("about") },
    { name: shell.nav.portfolio, href: anchor("portfolio") },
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
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "glass py-4 shadow-xl" : "bg-transparent py-6"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link href={home} className="flex items-center space-x-2 group">
          <div className="bg-gradient-duo p-1.5 rounded-lg group-hover:scale-110 transition-transform shadow-lg shadow-accent-primary/20">
            <Code2 className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Dev<span className="text-accent-primary-text">Duo</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-accent-primary-text transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-primary transition-all group-hover:w-full"></span>
            </Link>
          ))}

          {/* Language Switcher */}
          <LocaleSwitcher className="flex items-center space-x-1 text-sm font-bold text-slate-600 hover:text-accent-primary-text transition-colors glass px-3 py-1.5 rounded-full border-black/5" />

          <Link
            href={anchor("contact")}
            className="px-5 py-2.5 bg-slate-900 text-white text-sm font-semibold rounded-full hover:bg-accent-primary transition-all duration-300 transform hover:-translate-y-0.5 shadow-md shadow-accent-primary/20"
          >
            {shell.nav.cta}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center space-x-4 md:hidden">
          <LocaleSwitcher
            className="text-xs font-bold text-slate-600 glass px-2 py-1 rounded-md"
            showIcon={false}
          />
          <button
            className="text-slate-600"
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
            className="md:hidden glass border-t border-white/10"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-slate-800"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href={anchor("contact")}
                className="w-full py-3 bg-slate-900 text-white text-center font-bold rounded-xl"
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
