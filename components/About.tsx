"use client";

import Image from "next/image";
import { CalendarCheck, KeyRound, LifeBuoy, MessagesSquare } from "lucide-react";
import { useHome } from "@/lib/i18n/DictionaryProvider";
import { Reveal, SectionHeading, card, cardTitle, container } from "@/components/ui";

const icons = [CalendarCheck, MessagesSquare, KeyRound, LifeBuoy];

export default function About() {
  const { about: t, hero } = useHome();

  const people = [
    { src: "/avatars/avatar.png", alt: hero.avatar_alt_first, name: hero.first_name, role: hero.first_role },
    { src: "/avatars/Jocó.png", alt: hero.avatar_alt_second, name: hero.second_name, role: hero.second_role },
  ];

  return (
    <section id="about" className="py-20 lg:py-28">
      <div className={`${container} grid lg:grid-cols-2 gap-12 lg:gap-14 items-start`}>
        <div>
          <SectionHeading badge={t.badge} part1={t.title_part1} accent={t.title_accent} />
          <div className="mt-6 space-y-3.5 text-lg text-neutral-300 leading-relaxed max-w-prose">
            <p>{t.description1}</p>
            <p>{t.description2}</p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3.5">
            {people.map((person) => (
              <figure key={person.src}>
                <div className="relative aspect-[4/5] rounded overflow-hidden">
                  <Image
                    src={person.src}
                    alt={person.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 300px"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="pt-3.5">
                  <span className={`${cardTitle} block`}>{person.name}</span>
                  <span className="text-[15px] text-accent">{person.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div>
          <h3 className={`${cardTitle} text-xl mb-5`}>{t.reasons_title}</h3>
          <div className="space-y-3.5">
            {t.reasons.map((reason, i) => {
              const Icon = icons[i % icons.length];
              return (
                <Reveal key={reason.title} delay={i * 0.06} className={`${card} p-6 flex gap-4.5`}>
                  <Icon className="w-7 h-7 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <h4 className="text-lg font-bold mb-1.5 leading-snug">{reason.title}</h4>
                    <p className="text-muted leading-relaxed">{reason.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
