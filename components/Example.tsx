"use client";

import { ArrowRight } from "lucide-react";
import { useHome } from "@/lib/i18n/DictionaryProvider";
import { Reveal, SectionHeading, container } from "@/components/ui";

const panel = "w-full max-w-md lg:flex-1 rounded p-5.5 text-[15px] leading-normal";

function Arrow() {
  return (
    <ArrowRight className="w-10 h-10 shrink-0 text-accent rotate-90 lg:rotate-0" aria-hidden="true" />
  );
}

/** Egy ajánlatkérés útja kézzel és automatizálva. A gombok csak a rajz részei. */
export default function Example() {
  const t = useHome().example;

  return (
    <section id="example" className="py-20 lg:py-28 bg-panel">
      <div className={container}>
        <SectionHeading badge={t.badge} part1={t.title_part1} accent={t.title_accent} />

        <h3 className="mt-9 mb-3.5 text-xl font-bold">{t.manual_title}</h3>
        <ol className="flex flex-wrap gap-2.5">
          {t.manual_steps.map((step) => (
            <li key={step} className="bg-field rounded px-4 py-2.5 text-neutral-300">
              {step}
            </li>
          ))}
        </ol>

        <h3 className="mt-9 mb-3.5 text-xl font-bold">{t.automated_title}</h3>
        <Reveal className="bg-card border border-line rounded-md p-5 sm:p-8 lg:p-12">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-4">
            <div className={`${panel} bg-[#222]`}>
              <h4 className="text-[17px] font-bold mb-3">{t.email_title}</h4>
              <p className="text-muted mb-2.5">{t.email_subject}</p>
              <p>{t.email_body}</p>
              <p className="mt-3.5 inline-block bg-[#363636] rounded px-3 py-1.5">{t.email_file}</p>
            </div>
            <Arrow />
            <div className={`${panel} bg-[#222]`}>
              <h4 className="text-[17px] font-bold mb-3">{t.sheet_title}</h4>
              <dl>
                {t.sheet_rows.map((row) => (
                  <div key={row.label} className="flex justify-between gap-3.5 py-2.5 border-t border-[#3a3a3a]">
                    <dt className="text-muted">{row.label}</dt>
                    <dd className="font-bold text-right">{row.value}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-3.5 pt-2.5 border-t border-[#3a3a3a]">
                  <dt className="text-muted">{t.sheet_missing.label}</dt>
                  <dd className="font-bold bg-accent text-black rounded px-2">{t.sheet_missing.value}</dd>
                </div>
              </dl>
            </div>
            <Arrow />
            <div className={`${panel} bg-accent text-black`}>
              <h4 className="text-[17px] font-bold mb-3">{t.reply_title}</h4>
              <p>{t.reply_body}</p>
              <div className="flex flex-wrap gap-2 mt-4.5 font-bold" aria-hidden="true">
                <span className="bg-background text-white rounded px-4 py-2">{t.reply_approve}</span>
                <span className="border border-background rounded px-4 py-2">{t.reply_edit}</span>
              </div>
            </div>
          </div>
          <p className="mt-6 text-center text-sm text-muted">{t.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
