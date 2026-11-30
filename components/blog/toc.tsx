"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/posts";
import { cn } from "@/lib/cn";

/** Оглавление с подсветкой текущего раздела (IntersectionObserver). */
export function Toc({ items, hideLabel }: { items: TocItem[]; hideLabel?: boolean }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const headings = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => Boolean(el));
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -65% 0px" },
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav aria-label="Содержание статьи">
      {hideLabel ? null : <p className="eyebrow">Содержание</p>}
      <ol className={cn("space-y-1 border-l border-line", !hideLabel && "mt-4")}>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={activeId === item.id ? "location" : undefined}
              className={cn(
                "-ml-px block border-l py-1.5 text-sm leading-snug transition-colors",
                item.level === 3 ? "pl-7" : "pl-4",
                activeId === item.id ? "border-accent text-fg" : "border-transparent text-muted hover:text-fg",
              )}
            >
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
