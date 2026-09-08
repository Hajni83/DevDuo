"use client";

import { motion } from "framer-motion";
import { CalendarCheck, MessagesSquare, KeyRound, LifeBuoy } from "lucide-react";
import { useHome } from "@/lib/i18n/DictionaryProvider";

const icons = [CalendarCheck, MessagesSquare, KeyRound, LifeBuoy];

const accents = [
  "text-accent-primary-text group-hover:bg-accent-primary group-hover:text-white",
  "text-accent-secondary-text group-hover:bg-accent-secondary group-hover:text-white",
  "text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white",
  "text-violet-500 group-hover:bg-violet-500 group-hover:text-white",
];

export default function About() {
  const t = useHome();

  const reasons = t.about.reasons.map((reason, i) => ({
    ...reason,
    icon: icons[i % icons.length],
    accent: accents[i % accents.length],
  }));

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:sticky lg:top-32"
          >
            <p className="text-accent-secondary-text font-bold tracking-widest uppercase text-sm mb-4 md:text-center lg:text-left">
              {t.about.badge}
            </p>
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight text-slate-900 md:text-center lg:text-left text-balance">
              {t.about.title_part1} <br />
              <span className="text-slate-500">{t.about.title_accent}</span>
            </h2>
            {/* Olvasásra optimalizált sorhossz: a szövegoszlop nem feszül ki teljes szélességre. */}
            <div className="max-w-prose md:mx-auto lg:mx-0">
              <p className="text-lg text-slate-600 mb-4 leading-relaxed md:text-center lg:text-left">
                {t.about.description1}
              </p>
              <p className="text-lg text-slate-600 leading-relaxed md:text-center lg:text-left">
                {t.about.description2}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-6 flex items-center justify-center lg:justify-start space-x-2">
              <span className="w-1.5 h-6 bg-gradient-to-b from-accent-primary to-accent-secondary rounded-full inline-block" />
              <span>{t.about.reasons_title}</span>
            </h3>

            <div className="flex flex-col gap-5">
              {reasons.map((reason, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: 6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-100 hover:border-accent-primary/30 transition-all duration-300 shadow-sm hover:shadow-xl group relative overflow-hidden flex gap-4 sm:gap-5 items-start min-w-0"
                >
                  <div className="absolute top-0 left-0 w-1 h-0 bg-accent-primary group-hover:h-full transition-all duration-500" />

                  <div
                    className={`flex-shrink-0 p-3 rounded-xl bg-slate-50 border border-slate-100 transition-all duration-500 group-hover:scale-110 shadow-sm ${reason.accent}`}
                  >
                    <reason.icon className="w-6 h-6 transition-transform duration-300" aria-hidden="true" />
                  </div>

                  <div className="flex-grow min-w-0">
                    <h4 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug break-words">
                      {reason.title}
                    </h4>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {reason.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
