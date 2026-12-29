"use client";

import { useHome } from "@/lib/i18n/DictionaryProvider";
import { Reveal, SectionHeading, card, cardTitle, container } from "@/components/ui";

export default function Process() {
  const t = useHome().process;

  return (
    <section id="process" className="py-20 lg:py-28">
      <div className={container}>
        <SectionHeading badge={t.badge} part1={t.title_part1} accent={t.title_accent} />

        <ol className="mt-11 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.steps.map((step, i) => (
            <li key={step.number}>
              <Reveal delay={i * 0.08} className={`${card} h-full p-7`}>
                <span
                  className="block text-6xl font-black tracking-tighter leading-none text-accent"
                  aria-hidden="true"
                >
                  {step.number}
                </span>
                <h3 className={`${cardTitle} text-lg mt-4.5 mb-2.5`}>{step.title}</h3>
                <p className="text-muted leading-relaxed">{step.desc}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
