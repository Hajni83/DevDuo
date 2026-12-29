"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useDictionary, useHome } from "@/lib/i18n/DictionaryProvider";
import { caseStudyRouteKey, pathFor, type CaseStudySlug } from "@/lib/i18n/routes";

/**
 * A szótár projektjeivel azonos sorrendben. Akinek nincs slugja, annak még nincs
 * case study oldala: a kártya nem kattintható, és kép helyett jelölést kap.
 */
const assets: { slug?: CaseStudySlug; image?: string; tags: string[] }[] = [
  { tags: [] },
  { slug: "vibe-vaults", image: "/portfolio/vibevaults.png", tags: ["Next.js", "TypeScript", "Tailwind CSS"] },
  { slug: "tar-engineering", image: "/portfolio/tar.png", tags: ["Nuxt.js"] },
];

export default function Portfolio() {
  const { locale } = useDictionary();
  const t = useHome();

  // A kártyák a saját case study oldalra visznek, nem közvetlenül a külső oldalra.
  const projects = t.portfolio.projects.map((project, i) => {
    const { slug, image, tags } = assets[i];
    return {
      ...project,
      image,
      tags,
      link: slug ? pathFor(caseStudyRouteKey[slug], locale) : undefined,
    };
  });

  return (
    <section id="portfolio" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start md:items-center lg:items-end mb-16 gap-8">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-accent-secondary-text font-bold tracking-widest uppercase text-sm mb-4 md:text-center lg:text-left"
            >
              {t.portfolio.badge}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-black text-slate-900 md:text-center lg:text-left"
            >
              {t.portfolio.title_part1} <span className="text-slate-500">{t.portfolio.title_accent}</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-md text-slate-600 text-lg"
          >
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group relative"
            >
              {project.link && project.image ? (
                <Link
                  href={project.link}
                  className="block relative aspect-[16/10] overflow-hidden rounded-3xl bg-white border border-black/5 mb-6 group-hover:border-accent-primary/20 transition-all shadow-md group-hover:shadow-xl cursor-pointer"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
  
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-900 border border-white/50">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ) : (
                <div className="flex flex-col items-center justify-center gap-4 aspect-[16/10] rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-100 border border-black/5 mb-6 shadow-md">
                  <span className="text-3xl font-black tracking-tight text-slate-900">{project.title}</span>
                  <span className="px-3 py-1 bg-white rounded-full text-xs font-bold uppercase tracking-wider text-accent-primary-text">
                    {t.portfolio.in_progress}
                  </span>
                </div>
              )}

              <div className="flex justify-between items-start">
                <div>
                  <span className={`text-xs font-bold uppercase tracking-widest mb-2 block ${i % 2 === 0 ? 'text-accent-primary-text' : 'text-accent-secondary-text'}`}>
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold mb-3 text-slate-900">
                    {project.link ? (
                      <Link
                        href={project.link}
                        className="group-hover:text-accent-primary-text transition-colors"
                      >
                        {project.title}
                      </Link>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed max-w-sm">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
