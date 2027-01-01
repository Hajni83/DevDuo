"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useHome } from "@/lib/i18n/DictionaryProvider";
import { container, largeButton, primaryButton, secondaryButton } from "@/components/ui";

export default function Hero() {
  const t = useHome();

  return (
    <section className="relative overflow-hidden">
      {/* Díszítőkép: az üzenetet a szöveg hordozza, ezért üres az alt. */}
      <Image
        src="/home/zold-gyartelep.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover object-[78%_40%]"
      />
      <div className="hero-veil absolute inset-0" />

      <div className={`${container} relative pt-32 pb-24 sm:pt-40 lg:pt-44 lg:pb-36`}>
        <div className="max-w-3xl min-[1101px]:max-w-[53%]">
          <p className="text-accent font-bold tracking-[0.22em] uppercase text-sm mb-4">
            {t.hero.badge}
          </p>
          <h1 className="text-[clamp(2.05rem,5.1vw,4.4rem)] font-black uppercase tracking-[-0.05em] leading-[1.02] text-balance">
            {t.hero.title_part1}
            <span className="text-accent">{t.hero.title_gradient}</span>
            {t.hero.title_part2}
          </h1>
          <p className="mt-6 mb-9 text-lg lg:text-xl leading-relaxed text-neutral-200 max-w-xl">
            {t.hero.description}
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a href="#contact" className={`${primaryButton} ${largeButton}`}>
              <span>{t.hero.cta_primary}</span>
              <ArrowRight
                className="hidden sm:block w-5 h-5 group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </a>
            <a href="#portfolio" className={`${secondaryButton} ${largeButton}`}>
              {t.hero.cta_secondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
