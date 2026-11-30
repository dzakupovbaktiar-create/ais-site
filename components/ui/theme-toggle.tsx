"use client";

import { useTheme } from "next-themes";
import { Glyph } from "./glyph";

/**
 * Переключатель темы. Иконки показываются через CSS по классу .dark,
 * поэтому не нужен «mounted»-хак и нет рассинхрона при гидрации.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={
        "group relative grid size-11 place-items-center rounded-full border border-line text-fg transition-colors duration-300 hover:border-fg " +
        (className ?? "")
      }
    >
      <span className="sr-only">Переключить тему</span>
      <Glyph
        name="moon"
        size={20}
        className="transition-transform duration-500 ease-out-expo group-hover:-rotate-12 dark:hidden"
      />
      <Glyph
        name="sun"
        size={20}
        className="hidden transition-transform duration-700 ease-out-expo group-hover:rotate-90 dark:block"
      />
    </button>
  );
}
