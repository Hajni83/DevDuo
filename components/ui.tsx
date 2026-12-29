"use client";

import { MotionConfig, motion } from "framer-motion";
import { Code2 } from "lucide-react";

/** Az oldal közös alapelemei: gombok, kártya, szekciócím, logó, megjelenés. */

const button =
  "group inline-flex items-center justify-center gap-3 rounded text-center uppercase tracking-wider transition-colors";

export const primaryButton = `${button} bg-accent text-black font-black shadow-glow hover:bg-accent-hover`;
export const secondaryButton = `${button} bg-background/60 text-white font-bold border border-line-strong hover:border-accent hover:text-accent`;
export const largeButton = "min-h-[60px] px-6 py-3 text-[15px]";

export const card = "bg-card border border-line rounded";
export const cardTitle = "font-black uppercase tracking-tight leading-tight text-balance";
export const container = "max-w-7xl mx-auto px-5 sm:px-6";

export function SectionHeading({
  badge,
  part1,
  accent,
}: {
  badge: string;
  part1: string;
  accent: string;
}) {
  return (
    <div>
      <p className="text-accent font-bold tracking-[0.22em] uppercase text-sm mb-3.5">{badge}</p>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tighter leading-[1.05] text-balance max-w-[20ch]">
        {part1}
        <span className="text-accent">{accent}</span>
      </h2>
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, delay }}
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

export function Logo() {
  return (
    <>
      <span className="bg-accent p-1.5 rounded">
        <Code2 className="w-6 h-6 text-black" aria-hidden="true" />
      </span>
      <span className="text-xl font-black uppercase tracking-tighter text-white">
        Dev<span className="text-accent">Duo</span>
      </span>
    </>
  );
}
