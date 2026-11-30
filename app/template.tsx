"use client";

import { m } from "motion/react";
import { useEffect } from "react";

/** Первый заход на сайт не анимируем: HTML из SSR должен быть виден сразу (LCP). */
let isFirstMount = true;

/**
 * template.tsx перемонтируется при каждой навигации — так получаем плавный
 * вход страниц при клиентских переходах. Только opacity + небольшой сдвиг.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const animate = !isFirstMount;

  useEffect(() => {
    isFirstMount = false;
  }, []);

  return (
    <m.div
      initial={animate ? { opacity: 0, y: 14 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </m.div>
  );
}
