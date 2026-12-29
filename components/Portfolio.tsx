"use client";

import Image from "next/image";
import Link from "next/link";
import { useDictionary, useHome } from "@/lib/i18n/DictionaryProvider";
import { caseStudyRouteKey, pathFor, type CaseStudySlug } from "@/lib/i18n/routes";
import { Reveal, SectionHeading, card, cardTitle, container } from "@/components/ui";

/**
 * A szótár projektjeivel azonos sorrendben. Akinek nincs slugja, annak még nincs
 * case study oldala: a kártya nem kattintható, és kép helyett jelölést kap.
 */
const assets: { slug?: CaseStudySlug; image?: string }[] = [
  {},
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
            const { slug, image } = assets[i];
            // A kártyák a saját case study oldalra visznek, nem közvetlenül a külső oldalra.
            const href = slug ? pathFor(caseStudyRouteKey[slug], locale) : undefined;

            return (
              <Reveal key={project.title} delay={i * 0.1} className="h-full">
                <article
                  className={`${card} group relative h-full overflow-hidden transition-colors ${href ? "hover:border-accent" : ""}`}
                >
                  <div className="relative h-58 overflow-hidden bg-accent-soft grid place-items-center">
                    {image ? (
                      <Image
                        src={image}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <span
                        className="text-5xl font-black uppercase tracking-tighter text-accent"
                        aria-hidden="true"
                      >
                        {project.title}
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <p className="text-accent text-sm font-bold uppercase tracking-wider mb-1.5">
                      {project.category}
                      {!href && `, ${t.in_progress.toLowerCase()}`}
                    </p>
                    <h3 className={`${cardTitle} text-xl`}>
                      {href ? (
                        // A link a teljes kártyát lefedi, de a neve csak a projekt címe.
                        <Link
                          href={href}
                          className="after:absolute after:inset-0 group-hover:text-accent transition-colors"
                        >
                          {project.title}
                        </Link>
                      ) : (
                        project.title
                      )}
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
