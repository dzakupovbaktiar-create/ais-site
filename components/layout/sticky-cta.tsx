"use client";

import { AnimatePresence, m } from "motion/react";
import { useEffect, useState } from "react";
import { phoneHref, whatsappHref } from "@/lib/links";
import { Glyph } from "../ui/glyph";

/**
 * Плавающая панель на мобильных: WhatsApp + звонок.
 * Появляется после первого экрана, чтобы не дублировать CTA в hero.
 */
export function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <m.div
          initial={{ y: 96, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 96, opacity: 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
          className="fixed inset-x-3 bottom-3 z-30 flex gap-2 pb-[env(safe-area-inset-bottom)] lg:hidden"
        >
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-14 flex-1 items-center justify-center gap-2.5 rounded-full bg-[#128c4b] font-semibold text-white shadow-[0_12px_32px_-12px_rgba(18,140,75,0.8)] active:scale-[0.98]"
          >
            <Glyph name="whatsapp" size={22} />
            Написать в WhatsApp
          </a>
          <a
            href={phoneHref}
            className="grid size-14 shrink-0 place-items-center rounded-full bg-fg text-bg shadow-lg active:scale-[0.96]"
          >
            <Glyph name="phone" size={22} />
            <span className="sr-only">Позвонить</span>
          </a>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
