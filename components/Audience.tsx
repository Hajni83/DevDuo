"use client";

import Image from "next/image";
import { useHome } from "@/lib/i18n/DictionaryProvider";
import { RevealInRow, SectionHeading, cardTitle, container } from "@/components/ui";

// A szótár elemeivel azonos sorrendben.
const images = [
  "/home/gyartas.svg",
  "/home/tervezoiroda.svg",
  "/home/tarsashaz.svg",
  "/home/rendelo.svg",
];

export default function Audience() {
  const t = useHome().audience;

  return (
    <section id="audience" className="py-16 lg:py-22">
      <div className={container}>
        <SectionHeading badge={t.badge} part1={t.title_part1} accent={t.title_accent} />

        <div data-row className="mt-11 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.items.map((item, i) => (
            <RevealInRow key={item.title} className="h-full">
              <article className="relative h-full min-h-[430px] rounded overflow-hidden flex flex-col justify-end">
                <Image src={images[i]} alt="" fill unoptimized className="object-cover object-top" />
                <div className="relative px-5 pt-14 pb-6 bg-gradient-to-t from-background from-78% to-transparent">
                  <h3 className={`${cardTitle} text-lg mb-2`}>{item.title}</h3>
                  <p className="text-[15px] leading-normal text-neutral-300">{item.desc}</p>
                  <p className="mt-3 pt-3 border-t-[3px] border-accent text-accent font-bold leading-snug">
                    {item.result}
                  </p>
                </div>
              </article>
            </RevealInRow>
          ))}
        </div>
      </div>
    </section>
  );
}
