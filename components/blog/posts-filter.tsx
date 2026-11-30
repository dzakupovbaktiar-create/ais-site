"use client";

import { AnimatePresence, m } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Item = { slug: string; tags: string[]; card: ReactNode };

/**
 * Фильтр по тегам на клиенте: страница остаётся статической, а выбранный тег
 * пишется в ?tag= через history.replaceState, чтобы ссылкой можно было поделиться.
 */
export function PostsFilter({ items, tags, extra }: { items: Item[]; tags: string[]; extra?: ReactNode }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const tag = new URLSearchParams(window.location.search).get("tag");
    // Синхронизация с URL после монтирования: на сервере search-параметров нет.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (tag && tags.includes(tag)) setActive(tag);
  }, [tags]);

  const select = (tag: string | null) => {
    setActive(tag);
    const url = new URL(window.location.href);
    if (tag) url.searchParams.set("tag", tag);
    else url.searchParams.delete("tag");
    window.history.replaceState(null, "", url);
  };

  const visible = active ? items.filter((i) => i.tags.includes(active)) : items;

  return (
    <>
      <div role="group" aria-label="Фильтр по темам" className="flex flex-wrap gap-2">
        {[null, ...tags].map((tag) => {
          const isActive = active === tag;
          return (
            <button
              key={tag ?? "all"}
              type="button"
              aria-pressed={isActive}
              onClick={() => select(tag)}
              className={cn(
                "min-h-11 rounded-full border px-4 text-sm font-medium transition-[background-color,color,border-color] duration-300",
                isActive ? "border-fg bg-fg text-bg" : "border-line-strong text-fg hover:border-fg",
              )}
            >
              {tag ?? "Все статьи"}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Показано статей: {visible.length}
      </p>

      <ul className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((item) => (
            <m.li
              key={item.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {item.card}
            </m.li>
          ))}
          {/* Дополнительная карточка — только в общем списке, чтобы заполнить сетку */}
          {extra && active === null && visible.length % 3 !== 0 ? (
            <m.li
              key="extra"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={visible.length % 2 === 0 ? "sm:col-span-2 lg:col-span-1" : undefined}
            >
              {extra}
            </m.li>
          ) : null}
        </AnimatePresence>
      </ul>
    </>
  );
}
