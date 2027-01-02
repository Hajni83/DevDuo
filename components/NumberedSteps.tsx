"use client";

import { motion } from "framer-motion";

export type NumberedStep = {
  number: string;
  title: string;
  desc: string;
};

/**
 * Számozott folyamatlépések. A számok `<ol>` elemben állnak, hogy a sorrend a
 * képernyőolvasó számára is egyértelmű legyen; a látható sorszám dekoratív,
 * ezért el van rejtve a kisegítő technológiák elől.
 */
export default function NumberedSteps({ steps }: { steps: NumberedStep[] }) {
  return (
    <ol className="grid md:grid-cols-2 gap-6 items-stretch">
      {steps.map((step, i) => (
        <motion.li
          key={step.number}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          className="h-full p-8 rounded bg-card border border-line flex gap-5 items-start"
        >
          <span
            aria-hidden="true"
            className="flex-shrink-0 w-11 h-11 rounded bg-accent text-black font-black flex items-center justify-center text-lg"
          >
            {step.number}
          </span>
          <div className="min-w-0">
            <h3 className="text-lg font-bold text-white mb-2 text-balance">
              {step.title}
            </h3>
            <p className="text-muted leading-relaxed max-w-prose">{step.desc}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
