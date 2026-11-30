"use client";

import { AnimatePresence, m } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mainNav } from "@/content/navigation";
import { cn } from "@/lib/cn";
import { phoneHref, telegramHref, whatsappHref } from "@/lib/links";
import { siteConfig } from "@/site.config";
import { ButtonLink } from "../ui/button";
import { ThemeToggle } from "../ui/theme-toggle";
import { isActivePath } from "./nav-link";

const ease = [0.16, 1, 0.3, 1] as const;

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Закрываем меню при переходе на другую страницу.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const button = buttonRef.current;
    document.documentElement.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      // Простая ловушка фокуса внутри меню.
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>("a, button");
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="relative z-50 grid size-11 place-items-center rounded-full bg-fg text-bg"
      >
        <span className="sr-only">{open ? "Закрыть меню" : "Открыть меню"}</span>
        <span aria-hidden="true" className="relative block h-3 w-5">
          <span
            className={cn(
              "absolute left-0 h-0.5 w-5 bg-current transition-transform duration-500 ease-out-expo",
              open ? "top-[5px] rotate-45" : "top-0",
            )}
          />
          <span
            className={cn(
              "absolute left-0 h-0.5 bg-current transition-all duration-500 ease-out-expo",
              open ? "top-[5px] w-5 -rotate-45" : "top-2.5 w-3",
            )}
          />
        </span>
      </button>

      <AnimatePresence>
        {open ? (
          <m.div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Меню"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-bg px-4 pt-24 pb-8 sm:px-6"
          >
            <nav aria-label="Мобильная навигация">
              <ul className="border-t border-line">
                {mainNav.map((item, i) => {
                  const active = isActivePath(pathname, item.href);
                  return (
                    <m.li
                      key={item.href}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.06 }}
                      className="border-b border-line"
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className="flex items-center justify-between py-5 font-display text-[1.75rem] font-semibold tracking-tight"
                      >
                        <span className={active ? "text-accent" : undefined}>{item.label}</span>
                        <span className="eyebrow" aria-hidden="true">
                          0{i + 1}
                        </span>
                      </Link>
                    </m.li>
                  );
                })}
              </ul>
            </nav>

            <m.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.45 }}
              className="mt-auto flex flex-col gap-3 pt-10"
            >
              <ButtonLink href={whatsappHref()} size="lg" icon="whatsapp">
                Написать в WhatsApp
              </ButtonLink>
              <ButtonLink href={phoneHref} size="lg" variant="outline" icon="phone">
                {siteConfig.contacts.phoneDisplay}
              </ButtonLink>
              <div className="mt-4 flex items-center justify-between">
                {telegramHref ? (
                  <a
                    href={telegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-muted"
                  >
                    Telegram @{siteConfig.contacts.telegram}
                  </a>
                ) : (
                  <span />
                )}
                <ThemeToggle />
              </div>
            </m.div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
