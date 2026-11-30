"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Липкий хедер: после начала скролла получает фон с размытием и линию снизу. */
export function HeaderShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300",
        // Без backdrop-filter: он сделал бы хедер containing block для fixed-меню.
        scrolled ? "border-line bg-bg" : "border-transparent bg-bg",
      )}
    >
      {children}
    </header>
  );
}
