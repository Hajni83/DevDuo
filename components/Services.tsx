"use client";

import {
  Clock,
  GitBranch,
  Layers,
  Mail,
  PanelsTopLeft,
  Plug,
  Server,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { useHome } from "@/lib/i18n/DictionaryProvider";
import { Reveal, SectionHeading, card, cardTitle, container } from "@/components/ui";

const icons = [Mail, Plug, Layers, PanelsTopLeft, GitBranch, Server];

// Az előnyök sorrendje a szótáré; a `services` a szolgáltatások sorszámai.
const groups = [
  { icon: Clock, services: [0, 1] },
  { icon: TrendingUp, services: [3, 2] },
  { icon: ShieldCheck, services: [4, 5] },
];

export default function Services() {
  const t = useHome().services;

  return (
    <section id="services" className="py-16 lg:py-22">
      <div className={container}>
        <SectionHeading badge={t.badge} part1={t.title_part1} accent={t.title_accent} />

        <div className="mt-11 grid lg:grid-cols-3 gap-4">
          {groups.map((group, g) => (
            <Reveal key={t.groups[g].title} delay={g * 0.1} className="flex flex-col gap-3.5">
              <div className="bg-accent text-black rounded p-7 lg:min-h-52">
                <group.icon className="w-11 h-11" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="mt-4 mb-1 text-[1.75rem] font-black uppercase tracking-tighter leading-tight">
                  {t.groups[g].title}
                </h3>
                <p className="font-medium">{t.groups[g].desc}</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-1 gap-3.5 flex-1">
                {group.services.map((index) => {
                  const Icon = icons[index];
                  return (
                    <div key={index} className={`${card} p-7 hover:border-accent transition-colors`}>
                      <span className="w-13 h-13 rounded bg-accent-soft grid place-items-center">
                        <Icon className="w-6 h-6 text-accent" aria-hidden="true" />
                      </span>
                      <h4 className={`${cardTitle} text-lg mt-5 mb-2.5`}>{t.items[index].title}</h4>
                      <p className="text-muted leading-relaxed">{t.items[index].desc}</p>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
