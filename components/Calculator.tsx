"use client";

import { useId, useState } from "react";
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

  const number = (value: number) =>
    value.toLocaleString(rate.lang, { maximumFractionDigits: 1, useGrouping: "always" });
  const hours = (value: number) => `${number(value)} ${t.unit_hours}`;

  const freedCells = Math.round(freed);
  const manualCells = Math.round(manual);
  const cellClass = (i: number) => {
    if (i < freedCells) return "bg-accent";
    if (i < manualCells) return "border-2 border-accent";
    return "bg-[#363636]";
  };

  const legend = [
    { label: t.freed, value: freed, swatch: "bg-accent" },
    { label: t.remaining, value: manual - freed, swatch: "border-2 border-accent" },
    { label: t.other, value: WEEK_HOURS - manual, swatch: "bg-[#363636]" },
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
                  <dd className="font-bold whitespace-nowrap">{hours(item.value)}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div
            className="bg-accent text-black p-6 lg:p-9 flex flex-col gap-6 md:col-span-2 lg:col-span-1"
            aria-live="polite"
          >
            <h3 className="text-lg font-bold">{t.result_title}</h3>
            <div>
              <p className="text-5xl lg:text-[3.4rem] font-black tracking-tighter leading-none">
                {hours(yearlyHours)}
              </p>
              <p className="mt-2">{t.result_hours}</p>
            </div>
            <div>
              <p className="text-3xl lg:text-4xl font-black tracking-tighter leading-none whitespace-nowrap">
                {rate.format(number(yearlyHours * hourlyCost))}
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
