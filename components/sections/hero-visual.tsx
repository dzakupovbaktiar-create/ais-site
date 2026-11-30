"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const ease = [0.16, 1, 0.3, 1] as const;
const tabs = ["Макет", "Код"] as const;

/**
 * Иллюстрация «дизайн и код в одних руках»: карточка сама переключается
 * между макетом лендинга и его кодом. Без картинок — чистый HTML/CSS.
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
      {/* Навигация макета */}
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1">
          <Bar className="h-2 w-8 bg-fg" />
          <span className="size-1.5 bg-accent" />
        </span>
        <span className="flex items-center gap-2">
          <Bar className="hidden h-1.5 w-6 sm:block" />
          <Bar className="hidden h-1.5 w-6 sm:block" />
          <span className="h-4 w-10 rounded-full bg-accent" />
        </span>
      </div>

      {/* Первый экран: текст слева, иллюстрация справа */}
      <div className="mt-[7%] grid flex-1 grid-cols-[1.15fr_1fr] gap-3 sm:gap-5">
        <div className="flex flex-col">
          {/* Выделение заголовка, как в Figma */}
          <div className="relative -m-1.5 border border-accent p-1.5">
            {[
              "-top-[3px] -left-[3px]",
              "-top-[3px] -right-[3px]",
              "-bottom-[3px] -left-[3px]",
              "-right-[3px] -bottom-[3px]",
            ].map((pos) => (
              <span key={pos} className={`absolute size-1.5 border border-accent bg-surface ${pos}`} />
            ))}
            <span className="absolute -top-5 left-0 rounded-sm bg-accent px-1.5 py-px font-mono text-[9px] leading-4 text-accent-fg">
              H1 · Unbounded
            </span>
            <div className="space-y-1.5 sm:space-y-2">
              <Bar className="h-2.5 w-full bg-fg sm:h-3.5" />
              <Bar className="h-2.5 w-4/5 bg-fg sm:h-3.5" />
              <Bar className="h-2.5 w-1/2 bg-accent sm:h-3.5" />
            </div>
          </div>
          <div className="mt-4 space-y-1.5">
            <Bar className="h-1.5 w-full" />
            <Bar className="h-1.5 w-3/4" />
          </div>
          <div className="mt-4 flex gap-1.5">
            <span className="h-5 w-16 rounded-full bg-accent sm:h-6 sm:w-20" />
            <span className="h-5 w-10 rounded-full border border-line-strong sm:h-6 sm:w-14" />
          </div>
        </div>

        <div className="relative overflow-hidden rounded-lg bg-accent">
          <span className="absolute -right-6 -bottom-6 size-24 rounded-full border-[10px] border-accent-fg/25 sm:size-32 sm:border-[14px]" />
          <span className="absolute top-[18%] left-[18%] size-8 rounded-full bg-accent-fg sm:size-11" />
          <span className="absolute top-[22%] left-[44%] h-[46%] w-[26%] rounded-md bg-fg/80" />
        </div>
      </div>

      {/* Карточки преимуществ */}
      <div className="mt-4 grid grid-cols-3 gap-2 sm:mt-5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-lg border border-line bg-surface p-2 sm:p-2.5">
            <span className={cn("block size-3", i === 1 ? "rounded-full bg-accent" : "border border-fg")} />
            <Bar className="mt-2.5 h-1.5 w-4/5 bg-fg/70" />
            <Bar className="mt-1.5 h-1 w-3/5" />
          </div>
        ))}
      </div>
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
