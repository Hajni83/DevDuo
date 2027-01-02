"use client";

import { useEffect, useId, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useDictionary, useHome } from "@/lib/i18n/DictionaryProvider";
import type { Locale } from "@/lib/i18n/config";
import { Reveal, SectionHeading, container } from "@/components/ui";

const WORK_WEEKS = 48;
const WEEK_HOURS = 40;

// Az óradíj pénzneme és tartománya nyelvenként eltér, ezért adat, nem szöveg.
const rates: Record<
  Locale,
  { lang: string; min: number; max: number; step: number; start: number; format: (value: string) => string }
> = {
  hu: { lang: "hu-HU", min: 2500, max: 12000, step: 500, start: 4500, format: (v) => `${v} Ft` },
  en: { lang: "en-GB", min: 8, max: 60, step: 1, start: 20, format: (v) => `€${v}` },
};

function Slider({
  label,
  display,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  display: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  const id = useId();

  return (
    <div>
      <div className="flex justify-between items-baseline gap-3">
        <label htmlFor={id}>{label}</label>
        <span className="font-bold text-lg whitespace-nowrap">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-11 accent-accent cursor-pointer"
      />
    </div>
  );
}

/**
 * 0 és 1 közötti szorzó, amellyel az eredmények egyszer felszámolnak nulláról,
 * amikor a kalkulátor a képernyőre ér. A kiszolgált HTML-ben 1, így a végleges
 * számok JavaScript nélkül is ott vannak.
 */
function useCountUp(ref: React.RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(1);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    if (!inView) {
      const frame = requestAnimationFrame(() => setProgress(0));
      return () => cancelAnimationFrame(frame);
    }
    const controls = animate(0, 1, { duration: 1.8, ease: "easeOut", onUpdate: setProgress });
    return () => controls.stop();
  }, [inView, reducedMotion]);

  return reducedMotion ? 1 : progress;
}

export default function Calculator() {
  const { locale } = useDictionary();
  const t = useHome().calculator;
  const rate = rates[locale];

  const [requests, setRequests] = useState(40);
  const [minutes, setMinutes] = useState(15);
  const [hourlyCost, setHourlyCost] = useState(rate.start);
  const [share, setShare] = useState(50);

  const manual = (requests * minutes) / 60;
  const freed = (manual * share) / 100;
  const yearlyHours = Math.round(freed * WORK_WEEKS);

  const resultRef = useRef<HTMLDivElement>(null);
  const progress = useCountUp(resultRef);
  const shownHours = Math.round(yearlyHours * progress);

  const number = (value: number) =>
    value.toLocaleString(rate.lang, { maximumFractionDigits: 1, useGrouping: "always" });
  const hours = (value: number) => `${number(value)} ${t.unit_hours}`;

  const freedCells = Math.round(freed * progress);
  const manualCells = Math.round(manual * progress);
  const cellClass = (i: number) => {
    if (i < freedCells) return "bg-accent";
    if (i < manualCells) return "border-2 border-accent";
    return "bg-[#363636]";
  };

  const legend = [
    { label: t.freed, value: freed, animated: true, swatch: "bg-accent" },
    { label: t.remaining, value: manual - freed, animated: true, swatch: "border-2 border-accent" },
    { label: t.other, value: WEEK_HOURS - manual, animated: false, swatch: "bg-[#363636]" },
  ];

  return (
    <section id="calculator" className="py-16 lg:py-22">
      <div className={container}>
        <SectionHeading badge={t.badge} part1={t.title_part1} accent={t.title_accent} />

        <Reveal className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 rounded-md border border-line overflow-hidden">
          <div className="bg-card p-6 lg:p-9 flex flex-col gap-3">
            <h3 className="text-xl font-bold leading-snug mb-2 text-balance">{t.form_title}</h3>
            <Slider
              label={t.requests}
              display={`${requests} ${t.unit_requests}`.trim()}
              value={requests}
              min={5}
              max={60}
              step={1}
              onChange={setRequests}
            />
            <Slider
              label={t.minutes}
              display={`${minutes} ${t.unit_minutes}`}
              value={minutes}
              min={5}
              max={30}
              step={1}
              onChange={setMinutes}
            />
            <Slider
              label={t.hourly_cost}
              display={rate.format(number(hourlyCost))}
              value={hourlyCost}
              min={rate.min}
              max={rate.max}
              step={rate.step}
              onChange={setHourlyCost}
            />
            <Slider
              label={t.share}
              display={`${share}%`}
              value={share}
              min={10}
              max={80}
              step={5}
              onChange={setShare}
            />
          </div>

          <div className="bg-panel p-6 lg:p-9">
            <h3 className="text-lg font-bold mb-4">{t.week_title}</h3>
            {/* A rács a lenti, szöveges jelmagyarázat képi párja, ezért rejtett. */}
            <div className="grid grid-cols-5 gap-[7px]" aria-hidden="true">
              {t.days.map((day) => (
                <div key={day} className="text-center text-sm text-muted">
                  {day}
                </div>
              ))}
              {Array.from({ length: WEEK_HOURS }, (_, i) => (
                <div key={i} className={`h-7 rounded-[3px] transition-colors ${cellClass(i)}`} />
              ))}
            </div>
            <dl className="mt-5 space-y-2 text-[15px]">
              {legend.map((item) => (
                <div key={item.label} className="flex items-center gap-2.5">
                  <span className={`w-[18px] h-[18px] shrink-0 rounded-[3px] ${item.swatch}`} aria-hidden="true" />
                  <dt className="flex-1">{item.label}</dt>
                  <dd className="font-bold whitespace-nowrap">{hours(item.animated ? item.value * progress : item.value)}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div
            ref={resultRef}
            className="bg-accent text-black p-6 lg:p-9 flex flex-col gap-6 md:col-span-2 lg:col-span-1"
          >
            <h3 className="text-lg font-bold">{t.result_title}</h3>
            {/* A képernyőolvasó csak a végleges számokat kapja meg, a számlálást nem. */}
            <p className="sr-only" aria-live="polite">
              {hours(yearlyHours)}, {rate.format(number(yearlyHours * hourlyCost))}
            </p>
            <div>
              <p className="text-5xl lg:text-[3.4rem] font-black tracking-tighter leading-none tabular-nums" aria-hidden="true">
                {hours(shownHours)}
              </p>
              <p className="mt-2">{t.result_hours}</p>
            </div>
            <div>
              <p className="text-3xl lg:text-4xl font-black tracking-tighter leading-none whitespace-nowrap tabular-nums" aria-hidden="true">
                {rate.format(number(shownHours * hourlyCost))}
              </p>
              <p className="mt-2">{t.result_value}</p>
            </div>
            <p className="mt-auto text-sm leading-relaxed">{t.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
