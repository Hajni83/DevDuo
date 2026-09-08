"use client";

import { motion } from "framer-motion";
import { useHome } from "@/lib/i18n/DictionaryProvider";

/**
 * Szakmai háttér. A blokk kizárólag a két alapító korábbi munkaviszonyaira
 * hivatkozik, ezért a felsorolás alatt a magyarázat ugyanabban a szövegméretben
 * áll, nem apró betűs lábjegyzetként.
 */
export default function Background() {
  const t = useHome();

  return (
    <section id="background" className="py-24 bg-white/50">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent-primary-text font-bold tracking-widest uppercase text-sm mb-4">
            {t.background.badge}
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 text-balance">
            {t.background.title_part1}
            <span className="text-slate-500">{t.background.title_accent}</span>
          </h2>

          <p className="text-lg text-slate-600 leading-relaxed max-w-prose mb-10">
            {t.background.description}
          </p>

          <ul className="flex flex-wrap gap-3 mb-10">
            {t.background.items.map((item) => (
              <li
                key={item}
                className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-800 font-semibold text-sm shadow-sm"
              >
                {item}
              </li>
            ))}
          </ul>

          <p className="text-base text-slate-600 leading-relaxed max-w-prose border-l-2 border-slate-300 pl-5">
            {t.background.disclaimer}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
