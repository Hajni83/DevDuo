"use client";

import { motion } from "framer-motion";
import { Check, X, Dot } from "lucide-react";

export type SplitTone = "neutral" | "yes" | "no";

export type SplitColumn = {
  title: string;
  items: string[];
  tone: SplitTone;
};

const markers: Record<SplitTone, { Icon: typeof Check; className: string }> = {
  neutral: { Icon: Dot, className: "text-muted" },
  yes: { Icon: Check, className: "text-accent" },
  no: { Icon: X, className: "text-muted" },
};

function Column({ column, delay }: { column: SplitColumn; delay: number }) {
  const { Icon, className } = markers[column.tone];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="h-full p-8 rounded bg-card border border-line"
    >
      <h3 className="text-xl font-bold mb-6 text-white text-balance">{column.title}</h3>
      <ul className="space-y-3">
        {column.items.map((item) => (
          <li key={item} className="flex gap-3 items-start text-muted leading-relaxed">
            <Icon
              className={`w-5 h-5 flex-shrink-0 mt-0.5 ${className}`}
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

/**
 * Kétoszlopos szembeállítás. A rács `items-stretch`, ezért a két kártya magassága
 * akkor is egyezik, ha az angol szöveg hosszabb, mint a magyar.
 */
export default function SplitColumns({
  left,
  right,
  note,
}: {
  left: SplitColumn;
  right: SplitColumn;
  note?: string;
}) {
  return (
    <div>
      <div className="grid md:grid-cols-2 gap-6 items-stretch">
        <Column column={left} delay={0} />
        <Column column={right} delay={0.1} />
      </div>
      {note && (
        <p className="mt-6 text-muted leading-relaxed max-w-prose border-l-2 border-accent pl-5">
          {note}
        </p>
      )}
    </div>
  );
}
