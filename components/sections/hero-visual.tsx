"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const ease = [0.16, 1, 0.3, 1] as const;
const tabs = ["Макет", "Код"] as const;

/**
 * Иллюстрация «дизайн и код в одних руках»: карточка сама переключается
 * между макетом лендинга и его кодом. Без картинок — чистый HTML/CSS.
 */
export function HeroVisual() {
  const [tab, setTab] = useState<0 | 1>(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setInterval(() => setTab((t) => (t === 0 ? 1 : 0)), 3800);
    return () => window.clearInterval(id);
  }, [reduce, paused]);

  return (
    <div
      className="relative rounded-[var(--radius-card)] border border-line bg-surface p-2 shadow-[0_40px_80px_-48px_rgba(18,18,17,0.35)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex items-center justify-between gap-3 px-3 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-accent" />
        </div>
        <div role="tablist" aria-label="Вид проекта" className="flex rounded-full bg-surface-2 p-1">
          {tabs.map((label, i) => (
            <button
              key={label}
              role="tab"
              type="button"
              aria-selected={tab === i}
              onClick={() => {
                setTab(i as 0 | 1);
                setPaused(true);
              }}
              className={cn(
                "rounded-full px-3.5 py-1 font-mono text-xs transition-colors duration-300",
                tab === i ? "bg-fg text-bg" : "text-muted hover:text-fg",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div
        role="tabpanel"
        aria-label={tabs[tab]}
        className="relative aspect-[4/3.4] overflow-hidden rounded-[calc(var(--radius-card)-0.5rem)] bg-bg sm:aspect-[4/3]"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {tab === 0 ? (
            <m.div
              key="design"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.6, ease }}
              className="absolute inset-0"
            >
              <DesignMock />
            </m.div>
          ) : (
            <m.div
              key="code"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.6, ease }}
              className="absolute inset-0"
            >
              <CodeMock />
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Bar({ className }: { className?: string }) {
  return <span className={cn("block rounded-full bg-line-strong", className)} />;
}

function DesignMock() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col p-4 sm:p-6">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1">
          <Bar className="h-2 w-8 bg-fg" />
          <span className="size-1.5 bg-accent" />
        </span>
        <span className="flex gap-2">
          <Bar className="h-1.5 w-6" />
          <Bar className="h-1.5 w-6" />
          <Bar className="h-1.5 w-6" />
        </span>
      </div>

      <div className="mt-[9%] space-y-2">
        <Bar className="h-3 w-[78%] bg-fg sm:h-4" />
        <Bar className="h-3 w-[60%] bg-fg sm:h-4" />
        <Bar className="h-3 w-[38%] bg-accent sm:h-4" />
      </div>
      <div className="mt-4 space-y-1.5">
        <Bar className="h-1.5 w-[64%]" />
        <Bar className="h-1.5 w-[52%]" />
      </div>
      <div className="mt-5 flex gap-2">
        <span className="h-6 w-24 rounded-full bg-accent sm:h-7 sm:w-28" />
        <span className="h-6 w-16 rounded-full border border-line-strong sm:h-7 sm:w-20" />
      </div>

      <div className="mt-auto grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-lg border border-line bg-surface p-2.5">
            <span className="block size-3 border border-fg" />
            <Bar className="mt-3 h-1.5 w-4/5 bg-fg/70" />
            <Bar className="mt-1.5 h-1 w-3/5" />
          </div>
        ))}
      </div>

      {/* Направляющие сетки и замер отступа, как в Figma */}
      <span className="pointer-events-none absolute inset-y-0 left-[6%] w-px bg-accent/25 sm:left-6" />
      <span className="pointer-events-none absolute inset-y-0 right-[6%] w-px bg-accent/25 sm:right-6" />
      <span className="absolute top-[38%] right-[8%] rounded bg-accent px-1.5 py-0.5 font-mono text-[10px] text-accent-fg">
        24
      </span>
    </div>
  );
}

const codeLines: { indent: number; parts: [string, string][] }[] = [
  {
    indent: 0,
    parts: [
      ["k", "export default "],
      ["f", "function "],
      ["n", "Hero"],
      ["p", "() {"],
    ],
  },
  {
    indent: 1,
    parts: [
      ["k", "return "],
      ["p", "("],
    ],
  },
  {
    indent: 2,
    parts: [
      ["t", "<section "],
      ["a", "className"],
      ["p", "="],
      ["s", '"grid gap-6"'],
      ["t", ">"],
    ],
  },
  {
    indent: 3,
    parts: [
      ["t", "<h1>"],
      ["p", "Сайты, которые"],
      ["t", "</h1>"],
    ],
  },
  {
    indent: 3,
    parts: [
      ["t", "<Mark>"],
      ["p", "приводят клиентов"],
      ["t", "</Mark>"],
    ],
  },
  {
    indent: 3,
    parts: [
      ["t", "<Button "],
      ["a", "href"],
      ["p", "={"],
      ["n", "whatsapp"],
      ["p", "}>"],
    ],
  },
  { indent: 4, parts: [["p", "Написать"]] },
  { indent: 3, parts: [["t", "</Button>"]] },
  { indent: 2, parts: [["t", "</section>"]] },
  { indent: 1, parts: [["p", ")"]] },
  { indent: 0, parts: [["p", "}"]] },
];

const tone: Record<string, string> = {
  k: "text-accent",
  f: "text-accent",
  n: "text-fg font-semibold",
  t: "text-muted",
  a: "text-fg",
  s: "text-[#1f7a4d] dark:text-[#7fd6a4]",
  p: "text-fg",
};

function CodeMock() {
  return (
    <div
      aria-hidden="true"
      className="h-full overflow-hidden p-4 font-mono text-[10.5px] leading-[1.85] sm:p-6 sm:text-[12.5px]"
    >
      <div className="mb-3 flex items-center gap-2 text-muted">
        <span className="text-accent">●</span> components/hero.tsx
      </div>
      {codeLines.map((line, i) => (
        <div key={i} className="flex whitespace-pre">
          <span className="w-6 shrink-0 text-line-strong select-none">{i + 1}</span>
          <span style={{ paddingLeft: `${line.indent * 1.1}em` }}>
            {line.parts.map(([kind, text], j) => (
              <span key={j} className={tone[kind]}>
                {text}
              </span>
            ))}
          </span>
        </div>
      ))}
      <div className="mt-4 inline-flex items-center gap-2 rounded-md bg-accent-soft px-2 py-1 text-fg">
        <span className="size-1.5 rounded-full bg-[#1f9d5c]" /> Lighthouse · Performance 98
      </div>
    </div>
  );
}
