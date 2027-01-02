"use client";

import { useHome } from "@/lib/i18n/DictionaryProvider";
import { Reveal, SectionHeading, card, cardTitle, container } from "@/components/ui";

/**
 * Szakmai háttér. A felsorolás a két alapító korábbi munkaviszonyaira hivatkozik,
 * ezt a bevezető szöveg mondja ki, ezért az nem hagyható el mellőle.
 */
export default function Background() {
  const t = useHome().background;

  return (
    <section id="background" className="py-20 lg:py-28 bg-panel">
      <div className={`${container} grid lg:grid-cols-2 gap-10 lg:gap-12`}>
        <div>
          <SectionHeading badge={t.badge} part1={t.title_part1} accent={t.title_accent} />
          <p className="mt-6 text-lg text-neutral-300 leading-relaxed max-w-prose">{t.description}</p>
        </div>
        <Reveal>
          <ul className="flex flex-wrap gap-3">
            {t.items.map((item) => (
              <li key={item} className={`${card} ${cardTitle} px-5 py-4 text-lg sm:text-xl`}>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
