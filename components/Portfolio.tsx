"use client";

import Image from "next/image";
import Link from "next/link";
import { useDictionary, useHome } from "@/lib/i18n/DictionaryProvider";
import type { Locale } from "@/lib/i18n/config";
import { caseStudyRouteKey, pathFor, type CaseStudySlug } from "@/lib/i18n/routes";
import { Reveal, SectionHeading, card, cardTitle, container } from "@/components/ui";

/**
 * A szótár projektjeivel azonos sorrendben. A kártya a saját case study oldalra
 * visz; akinek még nincs ilyen, annál az élő oldalra, új lapon.
 */
const assets: ({ image: string } & (
  | { slug: CaseStudySlug }
  | { url: Record<Locale, string> }
))[] = [
  {
    url: { hu: "https://dikorn.hu/hu/", en: "https://dikorn.hu/en/" },
    image: "/portfolio/dikorn.jpg",
  },
  { slug: "vibe-vaults", image: "/portfolio/vibevaults.png" },
  { slug: "tar-engineering", image: "/portfolio/tar.png" },
];

export default function Portfolio() {
  const { locale } = useDictionary();
  const t = useHome().portfolio;

  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-panel">
      <div className={container}>
        <SectionHeading badge={t.badge} part1={t.title_part1} accent={t.title_accent} />

        <div className="mt-11 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {t.projects.map((project, i) => {
            const asset = assets[i];
            const external = "url" in asset;
            const href = external
              ? asset.url[locale]
              : pathFor(caseStudyRouteKey[asset.slug], locale);

            return (
              <Reveal key={project.title} delay={i * 0.1} className="h-full">
                <article
                  className={`${card} group relative h-full overflow-hidden transition-colors hover:border-accent`}
                >
                  <div className="relative h-58 overflow-hidden bg-accent-soft grid place-items-center">
                    <Image
                      src={asset.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-accent text-sm font-bold uppercase tracking-wider mb-1.5">
                      {project.category}
                    </p>
                    <h3 className={`${cardTitle} text-xl`}>
                      {/* A link a teljes kártyát lefedi, de a neve csak a projekt címe. */}
                      <Link
                        href={href}
                        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                        className="after:absolute after:inset-0 group-hover:text-accent transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-muted leading-relaxed">{project.description}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
