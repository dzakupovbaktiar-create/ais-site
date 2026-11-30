"use client";

import { m, type HTMLMotionProps, type Variants } from "motion/react";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Появление блока при скролле. Сдвиг небольшой — заметно, но спокойно.
 * При prefers-reduced-motion MotionConfig (см. Providers) отключает
 * трансформации, остаётся только мягкое проявление.
 */
export function Reveal({ delay = 0, y = 24, ...props }: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, ease, delay }}
      {...props}
    />
  );
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

/** Контейнер для поочерёдного появления карточек. */
export function Stagger({ as = "div", ...props }: HTMLMotionProps<"div"> & { as?: "div" | "ul" | "ol" }) {
  // Варианты разметки различаются только тегом, пропсы совместимы.
  const Comp = (as === "ul" ? m.ul : as === "ol" ? m.ol : m.div) as typeof m.div;
  return (
    <Comp
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      {...props}
    />
  );
}

export function StaggerItem({ as = "div", ...props }: HTMLMotionProps<"div"> & { as?: "div" | "li" }) {
  const Comp = (as === "li" ? m.li : m.div) as typeof m.div;
  return <Comp variants={item} {...props} />;
}
