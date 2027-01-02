"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, ShieldCheck } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SplitColumns from "@/components/SplitColumns";
import NumberedSteps from "@/components/NumberedSteps";
import Accordion from "@/components/Accordion";
import { useDictionary } from "@/lib/i18n/DictionaryProvider";
import { pathFor } from "@/lib/i18n/routes";
import type { AgenciesDictionary } from "@/lib/i18n/types";

// A profilképek és a LinkedIn címek adatok, nem fordítandó szövegek.
const profiles = [
  { avatar: "/avatars/avatar.png", linkedin: "https://www.linkedin.com/in/hajnalka-maro/" },
  { avatar: "/avatars/Jocó.png", linkedin: "https://www.linkedin.com/in/jozseftar/" },
];

function SectionHeading({
  badge,
  titlePart1,
  titleAccent,
}: {
  badge: string;
  titlePart1: string;
  titleAccent: string;
}) {
  return (
    <div className="mb-10">
      <p className="text-accent font-bold tracking-[0.22em] uppercase text-sm mb-4">
        {badge}
      </p>
      <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-white text-balance">
        {titlePart1}
        <span className="text-accent">{titleAccent}</span>
      </h2>
    </div>
  );
}

export default function AgenciesPage({ dictionary }: { dictionary: AgenciesDictionary }) {
  const { locale } = useDictionary();
  const a = dictionary;

  const home = pathFor("home", locale);
  const contactHref = home === "/" ? "/#contact" : `${home}#contact`;

  return (
    <main className="relative min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-36 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent font-bold tracking-[0.22em] uppercase text-sm mb-4">
              {a.hero.badge}
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-[1.1] mb-6 text-white text-balance">
              {a.hero.title_part1}
              <span className="text-accent">{a.hero.title_accent}</span>
            </h1>
            <p className="text-lg md:text-xl text-muted leading-relaxed max-w-prose mb-10">
              {a.hero.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={contactHref}
                className="group px-7 py-4 bg-accent text-black font-black uppercase tracking-wider text-sm rounded flex items-center justify-center gap-2 hover:bg-accent-hover transition-all duration-300 shadow-glow"
              >
                <span>{a.hero.cta_primary}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
              <a
                href="#faq"
                className="group px-7 py-4 bg-background/60 border border-line-strong text-white font-bold uppercase tracking-wider text-sm rounded flex items-center justify-center gap-2 hover:border-accent transition-all duration-300"
              >
                <span>{a.hero.cta_secondary}</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Szerepmegosztás */}
      <section className="py-20 bg-panel">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeading
            badge={a.split.badge}
            titlePart1={a.split.title_part1}
            titleAccent={a.split.title_accent}
          />
          <SplitColumns
            left={{ title: a.split.yours_title, items: a.split.yours, tone: "neutral" }}
            right={{ title: a.split.ours_title, items: a.split.ours, tone: "neutral" }}
          />
        </div>
      </section>

      {/* Mit vállalunk, mit nem */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeading
            badge={a.scope.badge}
            titlePart1={a.scope.title_part1}
            titleAccent={a.scope.title_accent}
          />
          <SplitColumns
            left={{ title: a.scope.yes_title, items: a.scope.yes, tone: "yes" }}
            right={{ title: a.scope.no_title, items: a.scope.no, tone: "no" }}
            note={a.scope.note}
          />
        </div>
      </section>

      {/* White label működés */}
      <section className="py-20 bg-panel">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeading
            badge={a.whitelabel.badge}
            titlePart1={a.whitelabel.title_part1}
            titleAccent={a.whitelabel.title_accent}
          />
          <div className="grid md:grid-cols-2 gap-6 items-stretch">
            {a.whitelabel.items.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="h-full p-8 rounded bg-card border border-line"
              >
                <ShieldCheck className="w-7 h-7 text-accent mb-5" aria-hidden="true" />
                <h3 className="text-lg font-bold text-white mb-2 text-balance">
                  {item.title}
                </h3>
                <p className="text-muted leading-relaxed max-w-prose">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hogyan indul egy projekt */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeading
            badge={a.process.badge}
            titlePart1={a.process.title_part1}
            titleAccent={a.process.title_accent}
          />
          <NumberedSteps steps={a.process.steps} />

          <div className="mt-8 p-6 sm:p-8 rounded bg-accent text-black">
            <p className="text-lg font-bold leading-relaxed text-balance">
              {a.process.highlight}
            </p>
            <p className="mt-3 text-black/80 leading-relaxed">{a.process.lead_time}</p>
          </div>
        </div>
      </section>

      {/* Kód- és fióktulajdon */}
      <section className="py-20 bg-panel">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeading
            badge={a.ownership.badge}
            titlePart1={a.ownership.title_part1}
            titleAccent={a.ownership.title_accent}
          />
          <ul className="space-y-4 max-w-prose">
            {a.ownership.items.map((item) => (
              <li
                key={item}
                className="flex gap-4 items-start text-lg text-muted leading-relaxed"
              >
                <span
                  aria-hidden="true"
                  className="flex-shrink-0 mt-2.5 w-2 h-2 rounded-full bg-accent"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Kik vagyunk */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeading
            badge={a.team.badge}
            titlePart1={a.team.title_part1}
            titleAccent={a.team.title_accent}
          />
          <div className="grid sm:grid-cols-2 gap-6 items-stretch">
            {a.team.members.map((member, i) => (
              <div
                key={member.name}
                className="h-full p-6 rounded bg-card border border-line flex items-center gap-5"
              >
                <div className="w-20 h-24 flex-shrink-0 rounded overflow-hidden border-2 border-line">
                  <Image
                    src={profiles[i].avatar}
                    alt={member.alt}
                    width={160}
                    height={200}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-white">{member.name}</h3>
                  <p className="text-muted mb-2">{member.role}</p>
                  <a
                    href={profiles[i].linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
                  >
                    <FaLinkedin className="w-4 h-4" aria-hidden="true" />
                    <span>{a.team.linkedin_label}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GYIK */}
      <section id="faq" className="py-20 bg-panel scroll-mt-28">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeading
            badge={a.faq.badge}
            titlePart1={a.faq.title_part1}
            titleAccent={a.faq.title_accent}
          />
          <Accordion items={a.faq.items} />
        </div>
      </section>

      {/* Záró CTA */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-white mb-5 text-balance">
            {a.cta.title}
          </h2>
          <p className="text-lg text-muted leading-relaxed mb-10 max-w-prose mx-auto">
            {a.cta.description}
          </p>
          <Link
            href={contactHref}
            className="group inline-flex px-7 py-4 bg-accent text-black font-black uppercase tracking-wider text-sm rounded items-center justify-center gap-2 hover:bg-accent-hover transition-all duration-300 shadow-glow"
          >
            <span>{a.cta.primary}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
          <p className="mt-6 text-muted">
            {/* {a.cta.secondary_before} */}
            {/* <a
              href="mailto:jozsef@devduo.eu"
              className="font-semibold text-accent hover:underline"
            >
              jozsef@devduo.eu
            </a> */}
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
