"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useDictionary } from "@/lib/i18n/DictionaryProvider";
import { pathFor, type CaseStudySlug } from "@/lib/i18n/routes";
import type { CaseStudiesDictionary, CaseStudyContent } from "@/lib/i18n/types";

// Kép és külső cím: adat, nem fordítandó szöveg.
const assets: Record<CaseStudySlug, { image: string; url: string }> = {
  "vibe-vaults": {
    image: "/portfolio/vibevaults.png",
    url: "https://www.vibe-vaults.com/",
  },
  "tar-engineering": {
    image: "/portfolio/tar.png",
    url: "https://www.tarengineering.hu/",
  },
};

function Prose({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  if (paragraphs.length === 0) return null;

  return (
    <section className="mb-14">
      <h2 className="text-2xl font-black text-slate-900 mb-5">{title}</h2>
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="text-lg text-slate-600 leading-relaxed mb-4 last:mb-0">
          {paragraph}
        </p>
      ))}
    </section>
  );
}

export default function CaseStudyPage({
  slug,
  study,
  labels,
}: {
  slug: CaseStudySlug;
  study: CaseStudyContent;
  labels: Omit<CaseStudiesDictionary, "items">;
}) {
  const { locale } = useDictionary();
  const asset = assets[slug];

  const home = pathFor("home", locale);
  const backHref = home === "/" ? "/#portfolio" : `${home}#portfolio`;

  return (
    <main className="relative min-h-screen bg-white">
      <Navbar />

      <article className="pt-36 pb-24">
        <div className="max-w-3xl mx-auto px-6">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-accent-primary-text transition-colors mb-10"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{labels.back_label}</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent-primary-text font-bold tracking-widest uppercase text-sm mb-4">
              {study.category}
            </p>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-6 text-balance">
              {study.title}
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-8">
              {study.summary}
            </p>

            <a
              href={asset.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-accent-primary-text hover:underline mb-12"
            >
              <span>{labels.visit_label}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>

            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-black/5 shadow-md mb-14">
              <Image
                src={asset.image}
                alt={study.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>
          </motion.div>

          <Prose title={labels.task_title} paragraphs={study.task} />

          {study.features.length > 0 && (
            <section className="mb-14">
              <h2 className="text-2xl font-black text-slate-900 mb-5">
                {labels.features_title}
              </h2>
              <dl className="grid sm:grid-cols-2 gap-5">
                {study.features.map((feature) => (
                  <div
                    key={feature.title}
                    className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm"
                  >
                    <dt className="font-bold text-slate-900 mb-2 text-balance">
                      {feature.title}
                    </dt>
                    <dd className="text-slate-600 leading-relaxed">{feature.desc}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <Prose title={labels.result_title} paragraphs={study.result} />

          {/* A technikai lista addig nem jelenik meg, amíg nincs kitöltve. */}
          {study.tech.length > 0 && (
            <section className="mb-14">
              <h2 className="text-2xl font-black text-slate-900 mb-5">
                {labels.tech_title}
              </h2>
              <ul className="space-y-3">
                {study.tech.map((item) => (
                  <li
                    key={item}
                    className="flex gap-4 items-start text-lg text-slate-600 leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="flex-shrink-0 mt-2.5 w-2 h-2 rounded-full bg-accent-primary"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>

      <Footer />
    </main>
  );
}
