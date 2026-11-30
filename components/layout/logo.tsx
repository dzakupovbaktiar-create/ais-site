import Link from "next/link";
import { siteConfig } from "@/site.config";

/** Логотип: имя + квадрат-«курсор» акцентного цвета, который мигает при наведении. */
export function Logo() {
  return (
    <Link
      href="/"
      className="group inline-flex items-baseline gap-1 font-display text-xl font-semibold tracking-tight"
      aria-label={`${siteConfig.name} — на главную`}
    >
      <span>{siteConfig.brand}</span>
      <span
        aria-hidden="true"
        className="inline-block size-2.5 bg-accent transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:rotate-45"
      />
    </Link>
  );
}
