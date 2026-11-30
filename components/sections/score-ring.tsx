"use client";

import { m } from "motion/react";

/** Кольцо оценки в стиле Lighthouse; дуга дорисовывается при появлении на экране. */
export function ScoreRing({ value, label }: { value: number; label: string }) {
  return (
    <figure className="flex flex-col items-center gap-3">
      <div className="relative size-20 sm:size-24">
        <svg viewBox="0 0 64 64" className="size-full -rotate-90" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="none" stroke="var(--line)" strokeWidth="4" />
          <m.circle
            cx="32"
            cy="32"
            r="28"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: value / 100 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
        <span className="absolute inset-0 grid place-items-center font-display text-xl font-semibold sm:text-2xl">
          {value}
        </span>
      </div>
      <figcaption className="text-sm text-muted">{label}</figcaption>
    </figure>
  );
}
